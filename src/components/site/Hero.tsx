import { ArrowDown, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSite } from "@/i18n/site-context";

import { images } from "./images";
import { Photo } from "./Photo";

export function Hero() {
  const { t } = useSite();
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-primary text-primary-foreground"
    >
      <Photo
        image={images.hero}
        alt={t.hero.imageAlt}
        sizes="100vw"
        priority
        className="absolute inset-0 -z-20 object-[63%_center] sm:object-[66%_center] lg:object-center"
      />
      <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />

      <div className="site-container pb-10 pt-32 lg:pb-14">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-4 text-primary-foreground/85">
            <span aria-hidden="true" className="h-px w-10 bg-current" />
            {t.hero.label}
          </p>
          <h1 id="hero-title" className="display-xl mt-7">
            {t.hero.title}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            {t.hero.text}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild variant="light" size="xl">
              <a href="#contact">
                {t.hero.primary}
                <ArrowRight strokeWidth={1.5} />
              </a>
            </Button>
            <Button asChild variant="outline-light" size="xl">
              <a href="#services">
                {t.hero.secondary}
                <ArrowDown strokeWidth={1.5} />
              </a>
            </Button>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-3 border-t border-primary-foreground/25 pt-6 text-sm text-primary-foreground/85 sm:grid-cols-3 lg:mt-20">
          {t.hero.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-3">
              <span aria-hidden="true" className="size-1 rounded-full bg-secondary" />
              {fact}
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[calc(100%-4.5rem)] text-xs leading-relaxed text-primary-foreground/75 sm:max-w-3xl">
          {t.hero.imageNote}
        </p>
      </div>
    </section>
  );
}
