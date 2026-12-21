import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useSite } from "@/i18n/site-context";
import { cn } from "@/lib/utils";

import { BrandMark } from "./BrandMark";
import { LanguageSwitch } from "./LanguageSwitch";

export function Navigation() {
  const { t } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const links = [
    { href: "#top", label: t.nav.home },
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color,box-shadow] duration-500",
        scrolled
          ? "border-b border-border bg-background/95 text-foreground shadow-sm backdrop-blur-xl"
          : "border-b border-transparent text-primary-foreground",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
      >
        {t.nav.skip}
      </a>
      <div className="site-container flex h-18 items-center justify-between gap-6 lg:h-22">
        <a href="#top" aria-label="FirstVille Cleaning Services" className="shrink-0">
          <BrandMark
            className={cn(
              "transition-colors duration-500",
              scrolled ? "text-foreground" : "text-primary-foreground",
            )}
          />
        </a>

        <nav aria-label={t.nav.primary} className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[0.875rem] tracking-[0.01em]"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-soft group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-7 lg:flex">
          <LanguageSwitch />
          <Button asChild size="lg" variant={scrolled ? "default" : "light"} className="h-11 px-6">
            <a href="#contact">{t.nav.cta}</a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitch />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={t.nav.openMenu}
                className="-mr-2 flex size-11 cursor-pointer items-center justify-center"
              >
                <Menu className="size-6" strokeWidth={1.4} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full flex-col border-l-0 bg-primary p-0 text-primary-foreground sm:max-w-md"
            >
              <SheetTitle className="sr-only">{t.nav.menuTitle}</SheetTitle>
              <SheetDescription className="sr-only">{t.nav.primary}</SheetDescription>
              <div className="flex h-18 items-center px-6">
                <BrandMark />
              </div>
              <nav aria-label={t.nav.primary} className="flex flex-1 flex-col justify-center px-6">
                <ul className="border-t border-primary-foreground/15">
                  {links.map((link, index) => (
                    <li key={link.href} className="border-b border-primary-foreground/15">
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-5 py-5 text-[1.75rem] tracking-[-0.02em]"
                      >
                        <span className="w-6 text-xs tracking-[0.18em] text-secondary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="px-6 pb-8">
                <Button asChild variant="light" size="xl" className="w-full">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    {t.nav.cta}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
