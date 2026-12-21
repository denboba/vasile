import { useMemo, useState, type ReactNode } from "react";

import { content, type Lang, type ServiceId } from "./content";
import { SiteContext } from "./site-context";

export function SiteProvider({
  children,
  initialLang = "ro",
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [selectedService, selectService] = useState<ServiceId | "">("");
  const value = useMemo(
    () => ({ lang, setLang, t: content[lang], selectedService, selectService }),
    [lang, selectedService],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
