import { useSite } from "@/i18n/site-context";

export function Faq() {
  const { t } = useSite();
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="site-container max-w-3xl">
        <h2 id="faq-title" className="display-lg">
          {t.faq.title}
        </h2>
        <div className="mt-8 border-t-2 border-foreground">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="text-2xl font-normal group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
