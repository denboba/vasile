import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { buildWhatsappUrl } from "@/lib/quote";

import { images } from "./images";
import { Photo } from "./Photo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  const { t } = useSite();
  const whatsapp = buildWhatsappUrl(business.contact.whatsapp, t.contact.directGreeting);

  return (
    <section id="top" aria-labelledby="hero-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <div className="h-52 sm:h-80 lg:order-last lg:h-auto lg:min-h-[34rem]">
          <Photo
            image={images.hero}
            alt={t.hero.imageAlt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-8 sm:px-10 lg:px-16 lg:py-20">
          <h1 id="hero-title" className="display-xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-primary-foreground/85">
            {t.hero.text}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn btn-accent">
              {t.hero.primary}
            </a>
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost-light">
                <WhatsAppIcon className="size-5" />
                {t.hero.secondary}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
