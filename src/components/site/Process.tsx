import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSite } from "@/i18n/site-context";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  const { t } = useSite();
  return (
    <section
      aria-labelledby="process-title"
      className="bg-primary py-24 text-primary-foreground lg:py-36"
    >
      <div className="site-container">
        <Reveal>
          <SectionHeading
            id="process-title"
            label={t.process.label}
            title={t.process.title}
            tone="inverse"
          />
        </Reveal>

        <ol className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-3 lg:gap-0">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="relative lg:pr-12">
              <Reveal delay={index * 140}>
                {/* connector: a hairline with a node, running to the next step */}
                <div aria-hidden="true" className="flex items-center">
                  <span className="size-2 shrink-0 rounded-full bg-secondary" />
                  <span className="h-px flex-1 bg-primary-foreground/20" />
                </div>
                <p className="mt-9 text-[4.5rem] font-normal leading-none tracking-[-0.05em] text-secondary lg:text-[6rem]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="display-md mt-7">{step.title}</h3>
                <p className="mt-4 max-w-sm leading-relaxed text-primary-foreground/72">
                  {step.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-16 lg:mt-24">
          <Button asChild variant="light" size="xl" className="w-full sm:w-auto">
            <a href="#contact">
              {t.process.cta}
              <ArrowRight strokeWidth={1.5} />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
