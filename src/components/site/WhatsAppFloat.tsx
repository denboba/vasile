import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

import { business } from "@/config/business";
import { useSite } from "@/i18n/site-context";
import { buildWhatsappUrl } from "@/lib/quote";

export function WhatsAppFloat() {
  const { t } = useSite();
  const [contactIsVisible, setContactIsVisible] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setContactIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  const directUrl = buildWhatsappUrl(business.contact.whatsapp, t.contact.directGreeting);
  if (!directUrl) return null;

  return (
    <a
      href={directUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={t.contact.whatsappAction}
      aria-hidden={contactIsVisible}
      tabIndex={contactIsVisible ? -1 : undefined}
      className={`fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground shadow-lg ring-1 ring-primary/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none sm:h-12 sm:w-auto sm:px-5 ${contactIsVisible ? "pointer-events-none translate-y-2 opacity-0" : "opacity-100"}`}
    >
      <MessageCircle className="size-5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
      <span className="sr-only sm:not-sr-only">{t.contact.whatsappAction}</span>
    </a>
  );
}
