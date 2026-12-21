import { z } from "zod";

export type QuoteField =
  | "name"
  | "phone"
  | "service"
  | "area"
  | "propertyType"
  | "surface"
  | "message";

export type QuoteValues = Record<QuoteField, string>;

export const emptyQuote: QuoteValues = {
  name: "",
  phone: "",
  service: "",
  area: "",
  propertyType: "",
  surface: "",
  message: "",
};

/** Error codes; the UI maps them to localized text. */
export type QuoteErrorCode = "required" | "tooShort" | "tooLong" | "invalidPhone" | "invalidSurface";

const text = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(1, "required")
    .min(min, "tooShort")
    .max(max, "tooLong");

const quoteSchema = z.object({
  name: text(2, 80),
  phone: z
    .string()
    .trim()
    .min(1, "required")
    .refine((v) => /^\+?[\d\s().-]+$/.test(v) && countDigits(v) >= 7 && countDigits(v) <= 15, {
      message: "invalidPhone",
    }),
  service: z.string().min(1, "required"),
  area: text(2, 80),
  propertyType: z.string().min(1, "required"),
  surface: z
    .string()
    .trim()
    .refine((v) => v === "" || (/^\d{1,6}([.,]\d{1,2})?$/.test(v) && Number(v.replace(",", ".")) > 0), {
      message: "invalidSurface",
    }),
  message: z.string().trim().max(800, "tooLong"),
});

function countDigits(value: string): number {
  return value.replace(/\D/g, "").length;
}

export type QuoteErrors = Partial<Record<QuoteField, QuoteErrorCode>>;

export function validateQuote(
  values: QuoteValues,
): { ok: true; values: QuoteValues } | { ok: false; errors: QuoteErrors } {
  const result = quoteSchema.safeParse(values);
  if (result.success) return { ok: true, values: result.data };
  const errors: QuoteErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as QuoteField | undefined;
    if (field && !errors[field]) errors[field] = issue.message as QuoteErrorCode;
  }
  return { ok: false, errors };
}

export interface QuoteMessageLabels {
  greeting: string;
  name: string;
  phone: string;
  service: string;
  area: string;
  propertyType: string;
  surface: string;
  message: string;
}

/** The WhatsApp text for a validated request. Optional fields left empty are omitted. */
export function buildQuoteMessage(
  values: QuoteValues,
  labels: QuoteMessageLabels,
  display: { service: string; propertyType: string },
): string {
  const lines = [
    labels.greeting,
    "",
    `${labels.name}: ${values.name}`,
    `${labels.phone}: ${values.phone}`,
    `${labels.service}: ${display.service}`,
    `${labels.area}: ${values.area}`,
    `${labels.propertyType}: ${display.propertyType}`,
  ];
  if (values.surface) lines.push(`${labels.surface}: ${values.surface} m²`);
  if (values.message) lines.push(`${labels.message}: ${values.message}`);
  return lines.join("\n");
}

/** Digits of a configured WhatsApp number, or null when none is configured. */
export function whatsappDigits(configured: string): string | null {
  const digits = configured.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

/** A wa.me link, or null when no number is configured (never a made-up number). */
export function buildWhatsappUrl(configured: string, message?: string): string | null {
  const digits = whatsappDigits(configured);
  if (!digits) return null;
  return message
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${digits}`;
}
