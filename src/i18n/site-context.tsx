import { createContext, useContext } from "react";

import type { Content, Lang, ServiceId } from "./content";

export interface SiteContextValue {
  lang: Lang;
  t: Content;
  setLang: (lang: Lang) => void;
  /** Service chosen from a service link; pre-fills the quote form. */
  selectedService: ServiceId | "";
  selectService: (service: ServiceId | "") => void;
}

export const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside SiteContext.Provider");
  return value;
}
