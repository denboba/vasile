import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSite } from "@/i18n/site-context";

import { images } from "./images";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

export function About() {
  const { t } = useSite();
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 bg-muted py-24 lg:py-36"
    >
      <div className="site-container grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden rounded-lg bg-secondary">
            <Photo
              image={images.about}
              alt={t.about.imageAlt}
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <p className="eyebrow text-leaf">{t.about.label}</p>
          <h2 id="about-title" className="display-lg mt-5">
            {t.about.title}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-10 border-t border-foreground/12">
            {t.about.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-4 border-b border-foreground/12 py-4"
              >
                <Check className="size-4 shrink-0 text-leaf" strokeWidth={1.5} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Button asChild size="xl" className="mt-10 w-full sm:w-auto">
            <a href="#contact">
              {t.about.cta}
              <ArrowRight strokeWidth={1.5} />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
