import { useEffect, useState, type FormEvent, type ReactNode } from "react";

import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { propertyIds, type PropertyId, type ServiceId } from "@/i18n/content";
import {
  buildQuoteMessage,
  buildWhatsappUrl,
  emptyQuote,
  validateQuote,
  type QuoteErrors,
  type QuoteValues,
} from "@/lib/quote";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function Contact() {
  const { t, selectedService, selectService } = useSite();
  const [form, setForm] = useState<QuoteValues>({ ...emptyQuote, service: selectedService });
  const [focus, setFocus] = useState<number[]>([]);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [preparedUrl, setPreparedUrl] = useState("");

  useEffect(() => {
    if (!selectedService) return;
    setForm((value) => ({ ...value, service: selectedService }));
    setErrors(({ service: _cleared, ...rest }) => rest);
    setPreparedUrl("");
  }, [selectedService]);

  const f = t.contact.form;
  const messageFor = (values: QuoteValues) =>
    buildQuoteMessage(values, t.contact.message, {
      service: values.service ? t.serviceNames[values.service as ServiceId] : "…",
      propertyType: values.propertyType ? t.propertyNames[values.propertyType as PropertyId] : "…",
      focus: f.focusOptions.filter((_, index) => focus.includes(index)),
    });

  const update = (key: keyof QuoteValues, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setPreparedUrl("");
    if (key === "service") selectService(value as ServiceId);
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateQuote(form);
    if (!validation.ok) {
      setErrors(validation.errors);
      const firstInvalid = Object.keys(validation.errors)[0];
      if (firstInvalid) document.getElementById(`quote-${firstInvalid}`)?.focus();
      return;
    }
    setErrors({});
    const url = buildWhatsappUrl(business.contact.whatsapp, messageFor(validation.values));
    if (!url) return;
    setPreparedUrl(url);
    // A WhatsApp hand-off; the website has no backend and stores nothing.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const error = (field: keyof QuoteValues) => {
    const code = errors[field];
    return code ? (
      <p id={`quote-${field}-error`} className="mt-1 text-sm font-medium text-destructive">
        {t.contact.errors[code]}
      </p>
    ) : null;
  };

  const a11y = (field: keyof QuoteValues) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `quote-${field}-error` : undefined,
  });

  const optional = <span className="font-normal text-muted-foreground"> ({f.optional})</span>;

  const input = (
    field: keyof QuoteValues,
    label: ReactNode,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <div className="min-w-0">
      <label htmlFor={`quote-${field}`} className="block font-semibold">
        {label}
      </label>
      <input
        id={`quote-${field}`}
        value={form[field]}
        onChange={(event) => update(field, event.target.value)}
        className="field mt-2"
        {...a11y(field)}
        {...props}
      />
      {error(field)}
    </div>
  );

  const choices = (
    field: "service" | "propertyType",
    legend: string,
    options: readonly { id: string; label: string }[],
  ) => (
    <fieldset {...a11y(field)}>
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option, index) => (
          <label key={option.id} className="chip">
            <input
              id={index === 0 ? `quote-${field}` : undefined}
              type="radio"
              name={field}
              value={option.id}
              checked={form[field] === option.id}
              onChange={() => update(field, option.id)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
      {error(field)}
    </fieldset>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-primary">
      <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="text-primary-foreground">
          <h2 id="contact-title" className="display-lg">
            {t.contact.title}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-primary-foreground/85">
            {t.contact.text}
          </p>

          {/* The message exactly as it will arrive, updated while the visitor types. */}
          <div className="mt-8 hidden lg:sticky lg:top-24 lg:block">
            <p className="text-sm text-primary-foreground/75">{f.preview}</p>
            <p
              data-testid="message-preview"
              className="mt-2 whitespace-pre-line break-words rounded-lg rounded-tr-none bg-bubble p-4 text-[0.95rem] leading-relaxed text-foreground"
            >
              {messageFor(form)}
            </p>
          </div>
        </div>

        <form
          noValidate
          onSubmit={submit}
          className="space-y-6 rounded-lg bg-background p-5 sm:p-8"
        >
          {choices(
            "service",
            f.service,
            t.services.items.map((item) => ({ id: item.id, label: t.serviceNames[item.id] })),
          )}
          {choices(
            "propertyType",
            f.propertyType,
            propertyIds.map((id) => ({ id, label: t.propertyNames[id] })),
          )}

          <fieldset>
            <legend className="font-semibold">
              {f.focus}
              {optional}
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {f.focusOptions.map((option, index) => (
                <label key={option} className="chip">
                  <input
                    type="checkbox"
                    checked={focus.includes(index)}
                    onChange={() => {
                      setPreparedUrl("");
                      setFocus((current) =>
                        current.includes(index)
                          ? current.filter((value) => value !== index)
                          : [...current, index].sort(),
                      );
                    }}
                    className="sr-only"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-4">
            {input(
              "surface",
              <>
                {f.surface}
                <span className="sr-only"> ({f.optional})</span>
              </>,
              { inputMode: "decimal", placeholder: f.surfacePlaceholder },
            )}
            {input(
              "location",
              <>
                {f.location}
                <span className="sr-only"> ({f.optional})</span>
              </>,
              { maxLength: 100, placeholder: f.locationPlaceholder },
            )}
          </div>
          {input(
            "preferredDate",
            <>
              {f.preferredDate}
              {optional}
            </>,
            { type: "date" },
          )}
          <div>
            <label htmlFor="quote-message" className="block font-semibold">
              {f.message}
              {optional}
            </label>
            <textarea
              id="quote-message"
              rows={2}
              maxLength={800}
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
              placeholder={f.messagePlaceholder}
              className="field mt-2 h-auto py-3"
              {...a11y("message")}
            />
            {error("message")}
          </div>
          <div className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
            {input("name", f.name, { autoComplete: "name", maxLength: 80, required: true })}
            {input("phone", f.phone, {
              type: "tel",
              inputMode: "tel",
              autoComplete: "tel",
              maxLength: 24,
              required: true,
              placeholder: f.phonePlaceholder,
            })}
          </div>

          {Object.values(errors).some(Boolean) ? (
            <p role="alert" className="font-medium text-destructive">
              {f.errorSummary}
            </p>
          ) : null}
          {preparedUrl ? (
            <div role="status" className="rounded-md bg-bubble p-4">
              <p className="font-semibold">{t.contact.result.readyTitle}</p>
              <p className="mt-1">{t.contact.result.readyText}</p>
              <a
                href={preparedUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                {t.contact.result.open}
              </a>
            </div>
          ) : null}
          <div>
            <button type="submit" className="btn btn-primary w-full">
              <WhatsAppIcon className="size-5" />
              {f.submit}
            </button>
            <p className="mt-3 text-center text-sm text-muted-foreground">{f.privacy}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
