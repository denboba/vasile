import { Building2, FileText, Leaf, SlidersHorizontal, type LucideIcon } from "lucide-react";

import { useSite } from "@/i18n/site-context";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: readonly LucideIcon[] = [Building2, Leaf, SlidersHorizontal, FileText];

export function WhyChooseUs() {
  const { t } = useSite();
  return (
    <section aria-labelledby="why-title" className="py-24 lg:py-36">
      <div className="site-container">
        <Reveal>
          <SectionHeading id="why-title" label={t.why.label} title={t.why.title} />
        </Reveal>
        <ul className="mt-14 grid border-t border-border sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {t.why.items.map((item, index) => {
            const Icon = icons[index] ?? Leaf;
            return (
              <li
                key={item.title}
                className="border-b border-border py-9 sm:px-8 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0 lg:odd:pl-8 lg:even:pr-8 lg:first:odd:pl-0 lg:last:even:pr-0"
              >
                <Reveal delay={index * 90}>
                  <Icon className="size-7 text-primary" strokeWidth={1.2} aria-hidden="true" />
                  <h3 className="mt-8 text-xl leading-snug tracking-[-0.015em]">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{item.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
