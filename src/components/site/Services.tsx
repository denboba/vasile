import { ArrowUpRight } from "lucide-react";

import { useSite } from "@/i18n/site-context";
import { cn } from "@/lib/utils";

import { images, type SiteImage } from "./images";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const layout: readonly { image: SiteImage; wrapper: string; frame: string; sizes: string }[] = [
  {
    image: images.residential,
    wrapper: "lg:col-span-7",
    frame: "aspect-[4/5] sm:aspect-[5/4]",
    sizes: "(min-width: 1024px) 56vw, 100vw",
  },
  {
    image: images.office,
    wrapper: "lg:col-span-5 lg:mt-28",
    frame: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 40vw, 100vw",
  },
  {
    image: images.deep,
    wrapper: "lg:col-span-5",
    frame: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 40vw, 100vw",
  },
  {
    image: images.construction,
    wrapper: "lg:col-span-7 lg:mt-28",
    frame: "aspect-[4/5] sm:aspect-[5/4]",
    sizes: "(min-width: 1024px) 56vw, 100vw",
  },
];

export function Services() {
  const { t, selectService } = useSite();
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 py-24 lg:py-36">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            id="services-title"
            label={t.services.label}
            title={t.services.title}
            text={t.services.text}
          />
        </Reveal>

        <ul className="mt-16 grid gap-x-10 gap-y-16 lg:mt-24 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-24">
          {t.services.items.map((item, index) => {
            const slot = layout[index];
            if (!slot) return null;
            return (
              <li key={item.id} className={slot.wrapper}>
                <Reveal>
                  <a
                    href="#contact"
                    onClick={() => selectService(item.id)}
                    className="group block"
                    aria-label={`${item.title} — ${t.services.link}`}
                  >
                    <div className={cn("overflow-hidden rounded-lg bg-muted", slot.frame)}>
                      <Photo
                        image={slot.image}
                        alt={item.alt}
                        sizes={slot.sizes}
                        className="transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-7 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 border-t border-border pt-6">
                      <span className="pt-1.5 text-xs tracking-[0.18em] text-leaf">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <h3 className="display-md">{item.title}</h3>
                        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                          {item.text}
                        </p>
                        <span className="mt-6 inline-flex items-center gap-2 border-b border-primary/30 pb-1 text-sm font-medium text-primary transition-colors duration-300 group-hover:border-primary">
                          {t.services.link}
                          <ArrowUpRight
                            className="size-4 transition-transform duration-500 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-20 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-28">
          <p className="max-w-xl text-lg text-foreground">{t.services.also}</p>
          <a
            href="#contact"
            onClick={() => selectService("maintenance")}
            className="group inline-flex shrink-0 items-center gap-2 border-b border-primary/30 pb-1 text-sm font-medium text-primary transition-colors duration-300 hover:border-primary"
          >
            {t.services.alsoLink}
            <ArrowUpRight
              className="size-4 transition-transform duration-500 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
