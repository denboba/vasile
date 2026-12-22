import { useSite } from "@/i18n/site-context";

export function Process() {
  const { t } = useSite();
  return (
    <section id="how" aria-labelledby="how-title" className="section">
      <div className="site-container">
        <h2 id="how-title" className="display-lg">
          {t.how.title}
        </h2>
        <ol className="mt-8 grid gap-7 md:grid-cols-3 md:gap-10">
          {t.how.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 border-t-2 border-foreground pt-4">
              <span aria-hidden="true" className="display-md">
                {index + 1}.
              </span>
              <div>
                <h3 className="display-md">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
