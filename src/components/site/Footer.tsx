import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { buildWhatsappUrl } from "@/lib/quote";

import { BrandMark } from "./BrandMark";

export function Footer() {
  const { t } = useSite();
  const whatsapp = buildWhatsappUrl(business.contact.whatsapp);
  const phone: string = business.contact.phone;
  const email: string = business.contact.email;

  return (
    <footer className="border-t border-border pb-28 pt-10 lg:pb-10">
      <div className="site-container">
        <BrandMark className="text-primary" />
        <p className="mt-3 max-w-sm">{t.footer.description}</p>
        <ul className="mt-4 flex flex-col font-semibold text-primary sm:flex-row sm:gap-8">
          {whatsapp ? (
            <li>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2">
                WhatsApp {business.contact.whatsapp}
              </a>
            </li>
          ) : null}
          {phone ? (
            <li>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-block py-2">
                {phone}
              </a>
            </li>
          ) : null}
          {email ? (
            <li>
              <a href={`mailto:${email}`} className="inline-block py-2">
                {email}
              </a>
            </li>
          ) : null}
        </ul>
        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. {t.footer.rights}
          </p>
          <p>{t.footer.photos}</p>
          <a href="#top" className="underline">
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
