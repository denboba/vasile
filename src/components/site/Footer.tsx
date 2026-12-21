import { ArrowUp, ArrowUpRight } from "lucide-react";
import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const { t } = useSite();
  const number = business.contact.whatsapp.replace(/\D/g, "");
  return (
    <footer className="bg-primary py-12 text-primary-foreground">
      <div className="site-container">
        <div className="grid gap-10 border-b border-primary-foreground/20 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandMark />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              {t.footer.description}
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-secondary">{t.footer.servicesTitle}</h2>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
              {t.services.items.map((item) => (
                <li key={item.id}>
                  <a href="#services" className="hover:text-white">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-secondary">{t.footer.contactTitle}</h2>
            <a
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm hover:text-white"
            >
              {business.contact.whatsapp}
              <ArrowUpRight className="size-4" />
            </a>
            <p className="mt-3 text-sm text-primary-foreground/70">{t.footer.area}</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-7 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. {t.footer.rights}
          </p>
          <a href="#top" className="inline-flex items-center gap-2 hover:text-white">
            {t.footer.backToTop}
            <ArrowUp className="size-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
