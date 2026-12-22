import { useEffect, useState } from "react";

import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { buildWhatsappUrl } from "@/lib/quote";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";

/** Thumb-reach actions on phones; steps aside while the quote form is on screen. */
export function MobileBar() {
  const { t } = useSite();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) =>
      setHidden(Boolean(entry?.isIntersecting)),
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  const url = buildWhatsappUrl(business.contact.whatsapp, t.contact.directGreeting);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-border bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden",
        hidden && "invisible",
      )}
    >
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={t.contact.whatsappAction}
          className="btn btn-outline flex-1"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
      ) : null}
      <a href="#contact" className="btn btn-primary flex-1">
        {t.nav.cta}
      </a>
    </div>
  );
}
