import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { buildWhatsappUrl } from "@/lib/quote";

import { Reveal } from "./Reveal";

export function ServiceArea() {
  const { t } = useSite();
  const areaCheckUrl = buildWhatsappUrl(business.contact.whatsapp, t.area.whatsappGreeting);

  return (
    <section aria-labelledby="area-title" className="bg-muted py-24 lg:py-36">
      <div className="site-container grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-leaf">{t.area.label}</p>
          <h2 id="area-title" className="display-lg mt-5">
            {t.area.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.area.text}</p>
          <Button asChild variant="outline" size="xl" className="mt-10 w-full sm:w-auto">
            <a href="#contact">
              {t.area.cta}
              <ArrowUpRight strokeWidth={1.5} />
            </a>
          </Button>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="flex min-h-[26rem] flex-col justify-between gap-12 rounded-xl bg-primary p-8 text-primary-foreground shadow-sm sm:p-12 lg:min-h-[30rem]">
            <div>
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary-foreground/10 text-secondary">
                <MapPin className="size-7" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="eyebrow mt-8 text-secondary">{t.area.primaryLabel}</p>
              <p className="display-lg mt-4">{t.area.city}</p>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-primary-foreground/80">
                {t.area.surroundings}
              </p>
            </div>
            <div className="border-t border-primary-foreground/20 pt-6">
              <p className="mb-5 text-sm leading-relaxed text-primary-foreground/80">
                {t.area.availabilityNote}
              </p>
              <a
                href={areaCheckUrl ?? "#contact"}
                target={areaCheckUrl ? "_blank" : undefined}
                rel={areaCheckUrl ? "noreferrer" : undefined}
                className="group inline-flex min-h-12 items-center gap-3 rounded-md bg-primary-foreground px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:outline-primary-foreground motion-reduce:transition-none"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {t.area.whatsappCta}
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
