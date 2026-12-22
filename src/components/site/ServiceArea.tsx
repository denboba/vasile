import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { buildWhatsappUrl } from "@/lib/quote";

import { images } from "./images";
import { Photo } from "./Photo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ServiceArea() {
  const { t } = useSite();
  const url = buildWhatsappUrl(business.contact.whatsapp, t.area.whatsappGreeting);

  return (
    <section id="area" aria-labelledby="area-title" className="section bg-muted">
      <div className="site-container grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="area-title" className="display-lg">
            {t.area.title}
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed">{t.area.text}</p>
          <ul className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-border bg-border">
            {t.area.places.map((place) => (
              <li key={place} className="bg-background py-3 text-center font-semibold">
                {place}
              </li>
            ))}
          </ul>
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-6 w-full sm:w-auto"
            >
              <WhatsAppIcon className="size-5" />
              {t.area.cta}
            </a>
          ) : null}
        </div>
        <div className="aspect-[5/4] overflow-hidden rounded-md">
          <Photo
            image={images.area}
            alt={t.area.imageAlt}
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
