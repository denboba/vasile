import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSite } from "@/i18n/site-context";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  const { t } = useSite();
  return (
    <section aria-labelledby="faq-title" className="py-24 lg:py-36">
      <div className="site-container grid gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="faq-title" label={t.faq.label} title={t.faq.title} />
            <p className="mt-8 text-muted-foreground">
              {t.faq.more}{" "}
              <a
                href="#contact"
                className="border-b border-primary/30 pb-0.5 font-medium text-primary transition-colors duration-300 hover:border-primary"
              >
                {t.faq.moreLink}
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <Accordion type="single" collapsible className="border-t border-border">
            {t.faq.items.map((item, index) => (
              <AccordionItem key={item.q} value={`faq-${index}`} className="border-border">
                <AccordionTrigger className="gap-6 py-6 text-lg font-normal tracking-[-0.01em] hover:no-underline md:text-xl [&>svg]:size-5 [&>svg]:text-primary">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-7 text-base leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
