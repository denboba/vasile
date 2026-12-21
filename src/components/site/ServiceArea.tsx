import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";

import { Reveal } from "./Reveal";

/** Stylised service-area drawing: used while no verified business address exists. */
function AreaDrawing({ city, surroundings, label }: { city: string; surroundings: string; label: string }) {
  return (
    <svg viewBox="0 0 600 600" role="img" aria-label={label} className="size-full">
      <g fill="none" className="stroke-primary" strokeLinecap="round">
        <circle cx="300" cy="300" r="255" strokeWidth="1" strokeDasharray="2 9" opacity="0.5" />
        <circle cx="300" cy="300" r="182" strokeWidth="1" opacity="0.35" />
        <circle cx="300" cy="300" r="108" strokeWidth="1" opacity="0.5" />
        {/* abstract main roads */}
        <path d="M300 22v556M22 300h556M104 104l392 392M496 104 104 496" strokeWidth="0.75" opacity="0.14" />
        {/* abstract river crossing the city */}
        <path
          d="M60 196c70 22 110 68 168 92s92 12 138 44 88 86 170 96"
          strokeWidth="1.5"
          opacity="0.45"
        />
      </g>
      <circle cx="300" cy="300" r="108" className="fill-primary" opacity="0.07" />
      <circle cx="300" cy="300" r="20" className="fill-primary" opacity="0.14" />
      <circle cx="300" cy="300" r="6" className="fill-primary" />
      <text
        x="300"
        y="350"
        textAnchor="middle"
        className="fill-primary"
        style={{ fontSize: 22, letterSpacing: "-0.01em", fontWeight: 500 }}
      >
        {city}
      </text>
      <text
        x="300"
        y="96"
        textAnchor="middle"
        className="fill-primary"
        opacity="0.75"
        style={{ fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase" }}
      >
        {surroundings}
      </text>
    </svg>
  );
}

export function ServiceArea() {
  const { t } = useSite();
  const mapUrl = business.location.mapEmbedUrl;
  return (
    <section aria-labelledby="area-title" className="bg-muted py-24 lg:py-36">
      <div className="site-container grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-leaf">{t.area.label}</p>
          <h2 id="area-title" className="display-lg mt-5">
            {t.area.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.area.text}</p>
          <p className="mt-8 flex items-center gap-3 border-y border-foreground/12 py-4">
            <MapPin className="size-4 shrink-0 text-leaf" strokeWidth={1.5} aria-hidden="true" />
            {t.contact.areaLine}
          </p>
          <Button asChild variant="outline" size="xl" className="mt-10 w-full sm:w-auto">
            <a href="#contact">
              {t.area.cta}
              <ArrowRight strokeWidth={1.5} />
            </a>
          </Button>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="aspect-square bg-background p-6 sm:p-10 lg:aspect-[5/4]">
            {mapUrl ? (
              <iframe
                src={mapUrl}
                title={t.area.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0"
              />
            ) : (
              <AreaDrawing city={t.area.city} surroundings={t.area.surroundings} label={t.area.mapAlt} />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
