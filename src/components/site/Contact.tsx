import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { propertyIds, serviceIds, type PropertyId, type ServiceId } from "@/i18n/content";
import { BrandMark } from "./BrandMark";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type FormState = { name: string; phone: string; service: ServiceId | ""; area: string; property: PropertyId | ""; surface: string; message: string };
const initial: FormState = { name: "", phone: "", service: "", area: "", property: "", surface: "", message: "" };

export function Contact() {
  const { t, selectedService, selectService } = useSite();
  const [form, setForm] = useState<FormState>({ ...initial, service: selectedService });
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState("");
  const [preparedUrl, setPreparedUrl] = useState("");
  useEffect(() => { if (selectedService) setForm((v) => ({ ...v, service: selectedService })); }, [selectedService]);
  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((v) => ({ ...v, [key]: value })); setError("");
    if (key === "service") selectService(value as ServiceId | "");
  };
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = form.phone.replace(/[\s().-]/g, "");
    if (!form.name.trim() || !digits || !form.service || !form.area.trim() || !form.property) { setError(t.contact.form.errorSummary); return; }
    if (!/^\+?[0-9]{8,15}$/.test(digits)) { setError(t.contact.errors.invalidPhone); return; }
    if (form.surface && !/^\d{1,6}$/.test(form.surface.trim())) { setError(t.contact.errors.invalidSurface); return; }
    const lines = [
      t.contact.message.greeting, "",
      `${t.contact.message.name}: ${form.name.trim()}`,
      `${t.contact.message.phone}: ${form.phone.trim()}`,
      `${t.contact.message.service}: ${t.serviceNames[form.service]}`,
      `${t.contact.message.area}: ${form.area.trim()}`,
      `${t.contact.message.propertyType}: ${t.propertyNames[form.property]}`,
      ...(form.surface ? [`${t.contact.message.surface}: ${form.surface} ${t.contact.form.surfaceUnit}`] : []),
      ...(form.message.trim() ? [`${t.contact.message.message}: ${form.message.trim()}`] : []),
    ];
    const message = lines.join("\n"); setPrepared(message);
    const number = business.contact.whatsapp.replace(/\D/g, "");
    if (number) {
      const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      setPreparedUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }
  const number = business.contact.whatsapp.replace(/\D/g, "");
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-muted py-24 lg:py-36">
      <div className="site-container">
        <Reveal><SectionHeading id="contact-title" label={t.contact.label} title={t.contact.title} text={t.contact.text} /></Reveal>
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 text-primary"><MessageCircle className="size-5" /><h3 className="text-xl">{t.contact.channelsTitle}</h3></div>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{t.contact.areaLine}</p>
            <div className="mt-8 border-y border-border">
              <a href={`https://wa.me/${number}`} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-5">
                <span><span className="block text-sm text-muted-foreground">WhatsApp</span><span className="mt-1 block font-medium">{business.contact.whatsapp}</span></span>
                <ArrowUpRight className="size-5 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
            <p className="mt-7 text-sm text-muted-foreground">{t.contact.form.privacy}</p>
            <BrandMark className="mt-8 text-primary" />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={100}>
            <form onSubmit={submit} className="bg-background p-6 sm:p-9 lg:p-10">
              <h3 className="display-md">{t.contact.form.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{t.contact.form.hint}</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">{t.contact.form.name} *
                  <input required maxLength={100} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder={t.contact.form.namePlaceholder} className="h-12 min-w-0 border border-input bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </label>
                <label className="grid gap-2 text-sm font-medium">{t.contact.form.phone} *
                  <input required type="tel" maxLength={24} value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder={t.contact.form.phonePlaceholder} className="h-12 min-w-0 border border-input bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </label>
                <label className="grid gap-2 text-sm font-medium">{t.contact.form.service} *
                  <select required value={form.service} onChange={(e) => update("service", e.target.value as ServiceId | "")} className="h-12 min-w-0 border border-input bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option value="">{t.contact.form.servicePlaceholder}</option>
                    {serviceIds.map((id) => <option key={id} value={id}>{t.serviceNames[id]}</option>)}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium">{t.contact.form.area} *
                  <input required maxLength={120} value={form.area} onChange={(e) => update("area", e.target.value)} placeholder={t.contact.form.areaPlaceholder} className="h-12 min-w-0 border border-input bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </label>
                <label className="grid gap-2 text-sm font-medium">{t.contact.form.propertyType} *
                  <select required value={form.property} onChange={(e) => update("property", e.target.value as PropertyId | "")} className="h-12 min-w-0 border border-input bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option value="">{t.contact.form.propertyPlaceholder}</option>
                    {propertyIds.map((id) => <option key={id} value={id}>{t.propertyNames[id]}</option>)}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium">{t.contact.form.surface} <span className="font-normal text-muted-foreground">({t.contact.form.optional})</span>
                  <input inputMode="numeric" value={form.surface} onChange={(e) => update("surface", e.target.value)} placeholder={t.contact.form.surfacePlaceholder} className="h-12 min-w-0 border border-input bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </label>
                <label className="grid gap-2 text-sm font-medium sm:col-span-2">{t.contact.form.message} <span className="font-normal text-muted-foreground">({t.contact.form.optional})</span>
                  <textarea rows={4} maxLength={1000} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder={t.contact.form.messagePlaceholder} className="min-w-0 resize-y border border-input bg-background px-3 py-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </label>
              </div>
              {error ? <p role="alert" className="mt-5 text-sm text-destructive">{error}</p> : null}
              {prepared ? <div role="status" className="mt-5 flex gap-3 border border-border p-4 text-sm"><CheckCircle2 className="size-5 shrink-0 text-primary" /><div><p>{t.contact.result.readyText}</p>{preparedUrl ? <a href={preparedUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex font-medium text-primary underline underline-offset-4">WhatsApp</a> : null}</div></div> : null}
              <Button type="submit" size="xl" className="mt-7 w-full">{t.contact.form.submit}<ArrowUpRight className="size-4" /></Button>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{t.contact.form.privacy}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
