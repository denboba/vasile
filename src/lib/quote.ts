import { z } from "zod";

export type QuoteField =
  | "name"
  | "phone"
  | "service"
  | "propertyType"
  | "surface"
  | "location"
  | "preferredDate"
  | "message";
export type QuoteValues = Record<QuoteField, string>;

export const emptyQuote: QuoteValues = {
  name: "",
  phone: "",
  service: "",
  propertyType: "",
  surface: "",
  location: "",
  preferredDate: "",
  message: "",
};

/** Error codes; the UI maps them to localized text. */
export type QuoteErrorCode =
  "required" | "tooShort" | "tooLong" | "invalidPhone" | "invalidSurface" | "invalidDate";

const text = (min: number, max: number) =>
  z.string().trim().min(1, "required").min(min, "tooShort").max(max, "tooLong");

const quoteSchema = z.object({
  name: text(2, 80),
  phone: z
    .string()
    .trim()
    .min(1, "required")
    .refine(
      (value) =>
        /^\+?[\d\s().-]+$/.test(value) && countDigits(value) >= 7 && countDigits(value) <= 15,
      {
        message: "invalidPhone",
      },
    ),
  service: z.string().min(1, "required"),
  propertyType: z.string().min(1, "required"),
  surface: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        (/^\d{1,6}([.,]\d{1,2})?$/.test(value) && Number(value.replace(",", ".")) > 0),
      { message: "invalidSurface" },
    ),
  location: z.string().trim().max(100, "tooLong"),
  preferredDate: z
    .string()
    .trim()
    .max(10, "tooLong")
    .refine((value) => value === "" || isValidIsoDate(value), { message: "invalidDate" }),
  message: z.string().trim().max(800, "tooLong"),
});

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() + 1 === month &&
    parsed.getUTCDate() === day
  );
}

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
  propertyType: string;
  surface: string;
  location: string;
  preferredDate: string;
  message: string;
  focus?: string;
}

/** Build a WhatsApp message from a validated request; omit empty optional fields. */
export function buildQuoteMessage(
  values: QuoteValues,
  labels: QuoteMessageLabels,
  display: { service: string; propertyType: string; focus?: readonly string[] },
): string {
  const lines = [
    labels.greeting,
    "",
    `${labels.name}: ${values.name}`,
    `${labels.phone}: ${values.phone}`,
    `${labels.service}: ${display.service}`,
    `${labels.propertyType}: ${display.propertyType}`,
  ];
  if (values.surface) lines.push(`${labels.surface}: ${values.surface} m²`);
  if (display.focus?.length && labels.focus) {
    lines.push(`${labels.focus}: ${display.focus.join(", ")}`);
  }
  if (values.location) lines.push(`${labels.location}: ${values.location}`);
  if (values.preferredDate) lines.push(`${labels.preferredDate}: ${values.preferredDate}`);
  if (values.message) lines.push(`${labels.message}: ${values.message}`);
  return lines.join("\n");
}

/** Digits of a configured WhatsApp number, or null when none is configured. */
export function whatsappDigits(configured: string): string | null {
  const digits = configured.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

/** A wa.me link, or null when no number is configured. */
export function buildWhatsappUrl(configured: string, message?: string): string | null {
  const digits = whatsappDigits(configured);
  if (!digits) return null;
  return message
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${digits}`;
}
