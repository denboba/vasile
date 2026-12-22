import { Menu } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { buildWhatsappUrl } from "@/lib/quote";

import { BrandMark } from "./BrandMark";
import { LanguageSwitch } from "./LanguageSwitch";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Navigation() {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  const whatsapp = buildWhatsappUrl(business.contact.whatsapp, t.contact.directGreeting);

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#how", label: t.nav.how },
    { href: "#area", label: t.nav.area },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-background focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      {business.demo ? (
        <p className="bg-accent px-4 py-1.5 text-center text-sm font-semibold leading-tight text-accent-foreground">
          {t.demoNotice}
        </p>
      ) : null}
      <div className="site-container flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label="FirstVille Cleaning Services" className="shrink-0 text-primary">
          <BrandMark />
        </a>

        <nav aria-label={t.nav.primary} className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[0.95rem] hover:underline">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 lg:gap-5">
          <LanguageSwitch />
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 font-semibold text-primary lg:flex"
            >
              <WhatsAppIcon className="size-5" />
              {business.contact.whatsapp}
            </a>
          ) : null}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={t.nav.openMenu}
                className="-mr-2 flex size-11 cursor-pointer items-center justify-center lg:hidden"
              >
                <Menu className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-4/5 max-w-sm bg-background p-6">
              <SheetTitle className="sr-only">{t.nav.menuTitle}</SheetTitle>
              <SheetDescription className="sr-only">{t.nav.primary}</SheetDescription>
              <nav aria-label={t.nav.primary} className="mt-10">
                <ul>
                  {[...links, { href: "#contact", label: t.nav.cta }].map((link) => (
                    <li key={link.href} className="border-b border-border">
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block py-4 font-display text-xl font-bold"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
