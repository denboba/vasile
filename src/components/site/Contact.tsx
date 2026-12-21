import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { propertyIds, serviceIds, type PropertyId, type ServiceId } from "@/i18n/content";
import {
  buildQuoteMessage,
  buildWhatsappUrl,
  emptyQuote,
  validateQuote,
  type QuoteErrors,
  type QuoteValues,
} from "@/lib/quote";
import { BrandMark } from "./BrandMark";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const { t, selectedService, selectService } = useSite();
  const [form, setForm] = useState<QuoteValues>({ ...emptyQuote, service: selectedService });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [preparedUrl, setPreparedUrl] = useState("");

  useEffect(() => {
    if (selectedService) setForm((value) => ({ ...value, service: selectedService }));
  }, [selectedService]);

  const update = <K extends keyof QuoteValues>(key: K, value: QuoteValues[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (key === "service") selectService(value as ServiceId | "");
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateQuote(form);
    if (!validation.ok) {
      setErrors(validation.errors);
      setPreparedUrl("");
      const firstInvalid = Object.keys(validation.errors)[0];
      if (firstInvalid) document.getElementById(`quote-${firstInvalid}`)?.focus();
      return;
    }

    setErrors({});
    const values = validation.values;
    const message = buildQuoteMessage(values, t.contact.message, {
      service: t.serviceNames[values.service as ServiceId],
      propertyType: t.propertyNames[values.propertyType as PropertyId],
    });
    const url = buildWhatsappUrl(business.contact.whatsapp, message);
    if (!url) return;
    setPreparedUrl(url);
    // This is intentionally a WhatsApp hand-off, not a submission to a website backend.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const number = buildWhatsappUrl(business.contact.whatsapp);

  const fieldError = (field: keyof QuoteValues) => {
    const code = errors[field];
    return code ? t.contact.errors[code] : "";
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 bg-muted py-24 lg:py-36"
    >
      <div className="site-container">
        <Reveal>
          <SectionHeading
            id="contact-title"
            label={t.contact.label}
            title={t.contact.title}
            text={t.contact.text}
          />
        </Reveal>
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 text-primary">
              <MessageCircle className="size-5" aria-hidden="true" />
              <h3 className="text-xl">{t.contact.channelsTitle}</h3>
            </div>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              {t.contact.areaLine}
            </p>
            <div className="mt-8 rounded-xl border border-border bg-background px-5 py-4 shadow-sm">
              {number ? (
                <a
                  href={number}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-14 items-center justify-between gap-4"
                >
                  <span>
                    <span className="block text-sm text-muted-foreground">WhatsApp</span>
                    <span className="mt-1 block font-medium">{business.contact.whatsapp}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {t.contact.notConfiguredNotice.whatsapp}
                </p>
              )}
            </div>
            <p className="mt-7 text-sm text-muted-foreground">{t.contact.form.privacy}</p>
            <BrandMark className="mt-8 text-primary" />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={100}>
            <form
              noValidate
              onSubmit={submit}
              className="rounded-xl border border-border bg-background p-6 shadow-[0_18px_50px_-32px_rgba(23,63,53,0.38)] sm:p-9 lg:p-10"
            >
              <h3 className="display-md">{t.contact.form.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{t.contact.form.hint}</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label htmlFor="quote-name" className="grid gap-2 text-sm font-medium">
                  {t.contact.form.name} *
                  <input
                    id="quote-name"
                    autoComplete="name"
                    maxLength={80}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "quote-name-error" : undefined}
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    placeholder={t.contact.form.namePlaceholder}
                    className="h-12 min-w-0 rounded-md border border-input bg-background px-3 font-normal outline-none transition-colors placeholder:text-muted-foreground/65 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.name ? (
                    <span id="quote-name-error" className="text-xs font-normal text-destructive">
                      {fieldError("name")}
                    </span>
                  ) : null}
                </label>
                <label htmlFor="quote-phone" className="grid gap-2 text-sm font-medium">
                  {t.contact.form.phone} *
                  <input
                    id="quote-phone"
                    autoComplete="tel"
                    type="tel"
                    inputMode="tel"
                    maxLength={24}
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "quote-phone-error" : undefined}
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder={t.contact.form.phonePlaceholder}
                    className="h-12 min-w-0 rounded-md border border-input bg-background px-3 font-normal outline-none transition-colors placeholder:text-muted-foreground/65 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.phone ? (
                    <span id="quote-phone-error" className="text-xs font-normal text-destructive">
                      {fieldError("phone")}
                    </span>
                  ) : null}
                </label>
                <label htmlFor="quote-service" className="grid gap-2 text-sm font-medium">
                  {t.contact.form.service} *
                  <select
                    id="quote-service"
                    required
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? "quote-service-error" : undefined}
                    value={form.service}
                    onChange={(event) => update("service", event.target.value as ServiceId | "")}
                    className="h-12 min-w-0 rounded-md border border-input bg-background px-3 font-normal outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">{t.contact.form.servicePlaceholder}</option>
                    {serviceIds.map((id) => (
                      <option key={id} value={id}>
                        {t.serviceNames[id]}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <span id="quote-service-error" className="text-xs font-normal text-destructive">
                      {fieldError("service")}
                    </span>
                  ) : null}
                </label>
                <label htmlFor="quote-propertyType" className="grid gap-2 text-sm font-medium">
                  {t.contact.form.propertyType} *
                  <select
                    id="quote-propertyType"
                    required
                    aria-invalid={Boolean(errors.propertyType)}
                    aria-describedby={errors.propertyType ? "quote-propertyType-error" : undefined}
                    value={form.propertyType}
                    onChange={(event) =>
                      update("propertyType", event.target.value as PropertyId | "")
                    }
                    className="h-12 min-w-0 rounded-md border border-input bg-background px-3 font-normal outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">{t.contact.form.propertyPlaceholder}</option>
                    {propertyIds.map((id) => (
                      <option key={id} value={id}>
                        {t.propertyNames[id]}
                      </option>
                    ))}
                  </select>
                  {errors.propertyType ? (
                    <span
                      id="quote-propertyType-error"
                      className="text-xs font-normal text-destructive"
                    >
                      {fieldError("propertyType")}
                    </span>
                  ) : null}
                </label>
                <label htmlFor="quote-surface" className="grid gap-2 text-sm font-medium">
                  {t.contact.form.surface}{" "}
                  <span className="font-normal text-muted-foreground">
                    ({t.contact.form.optional})
                  </span>
                  <input
                    id="quote-surface"
                    inputMode="decimal"
                    aria-invalid={Boolean(errors.surface)}
                    aria-describedby={errors.surface ? "quote-surface-error" : undefined}
                    value={form.surface}
                    onChange={(event) => update("surface", event.target.value)}
                    placeholder={t.contact.form.surfacePlaceholder}
                    className="h-12 min-w-0 rounded-md border border-input bg-background px-3 font-normal outline-none transition-colors placeholder:text-muted-foreground/65 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.surface ? (
                    <span id="quote-surface-error" className="text-xs font-normal text-destructive">
                      {fieldError("surface")}
                    </span>
                  ) : null}
                </label>
                <label htmlFor="quote-location" className="grid gap-2 text-sm font-medium">
                  {t.contact.form.location}{" "}
                  <span className="font-normal text-muted-foreground">
                    ({t.contact.form.optional})
                  </span>
                  <input
                    id="quote-location"
                    autoComplete="address-level2"
                    maxLength={100}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? "quote-location-error" : undefined}
                    value={form.location}
                    onChange={(event) => update("location", event.target.value)}
                    placeholder={t.contact.form.locationPlaceholder}
                    className="h-12 min-w-0 rounded-md border border-input bg-background px-3 font-normal outline-none transition-colors placeholder:text-muted-foreground/65 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.location ? (
                    <span
                      id="quote-location-error"
                      className="text-xs font-normal text-destructive"
                    >
                      {fieldError("location")}
                    </span>
                  ) : null}
                </label>
                <label htmlFor="quote-preferredDate" className="grid gap-2 text-sm font-medium">
                  {t.contact.form.preferredDate}{" "}
                  <span className="font-normal text-muted-foreground">
                    ({t.contact.form.optional})
                  </span>
                  <input
                    id="quote-preferredDate"
                    type="date"
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={
                      errors.preferredDate ? "quote-preferredDate-error" : undefined
                    }
                    value={form.preferredDate}
                    onChange={(event) => update("preferredDate", event.target.value)}
                    className="h-12 min-w-0 rounded-md border border-input bg-background px-3 font-normal outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.preferredDate ? (
                    <span
                      id="quote-preferredDate-error"
                      className="text-xs font-normal text-destructive"
                    >
                      {fieldError("preferredDate")}
                    </span>
                  ) : null}
                </label>
                <label
                  htmlFor="quote-message"
                  className="grid gap-2 text-sm font-medium sm:col-span-2"
                >
                  {t.contact.form.message}{" "}
                  <span className="font-normal text-muted-foreground">
                    ({t.contact.form.optional})
                  </span>
                  <textarea
                    id="quote-message"
                    rows={4}
                    maxLength={800}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "quote-message-error" : undefined}
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="min-w-0 resize-y rounded-md border border-input bg-background px-3 py-3 font-normal outline-none transition-colors placeholder:text-muted-foreground/65 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.message ? (
                    <span id="quote-message-error" className="text-xs font-normal text-destructive">
                      {fieldError("message")}
                    </span>
                  ) : null}
                </label>
              </div>
              {Object.keys(errors).length ? (
                <p role="alert" className="mt-5 text-sm text-destructive">
                  {t.contact.form.errorSummary}
                </p>
              ) : null}
              {preparedUrl ? (
                <div role="status" className="mt-5 flex gap-3 border border-border p-4 text-sm">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-medium">{t.contact.result.readyTitle}</p>
                    <p className="mt-1">{t.contact.result.readyText}</p>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
                    >
                      {t.contact.result.open}
                    </a>
                  </div>
                </div>
              ) : null}
              <Button type="submit" size="xl" className="mt-7 w-full">
                {t.contact.form.submit}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {t.contact.form.privacy}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
