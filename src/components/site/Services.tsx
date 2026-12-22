import { useSite } from "@/i18n/site-context";
import type { ServiceId } from "@/i18n/content";

import { images, type SiteImage } from "./images";
import { Photo } from "./Photo";

const photos: Partial<Record<ServiceId, SiteImage>> = {
  residential: images.residential,
  commercial: images.commercial,
  deep: images.deep,
  postConstruction: images.postConstruction,
  maintenance: images.maintenance,
  eco: images.eco,
};

export function Services() {
  const { t, selectService } = useSite();

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="site-container">
        <h2 id="services-title" className="display-lg">
          {t.services.title}
        </h2>
        <p className="mt-3 text-muted-foreground">{t.services.text}</p>

        <ul className="mt-8 grid gap-x-10 border-t-2 border-foreground md:grid-cols-2">
          {t.services.items.map((item) => {
            const photo = photos[item.id];
            return (
              <li key={item.id} className="border-b border-border">
                <a
                  href="#contact"
                  onClick={() => selectService(item.id)}
                  className="group flex items-center gap-4 py-4 sm:gap-6 sm:py-5"
                >
                  {photo ? (
                    <span className="size-24 shrink-0 overflow-hidden rounded-md bg-muted sm:size-32">
                      <Photo image={photo} alt={item.alt} sizes="128px" />
                    </span>
                  ) : null}
                  <span className="min-w-0">
                    <span className="display-md block">{item.title}</span>
                    <span className="mt-1 block leading-snug text-muted-foreground">
                      {item.text}
                    </span>
                    <span className="mt-2 inline-block font-semibold text-primary underline decoration-accent decoration-[3px] underline-offset-4 group-hover:decoration-primary">
                      {t.services.link}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
