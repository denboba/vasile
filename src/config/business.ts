/**
 * Single source of truth for FirstVille's business and contact details.
 * Leave a value as an empty string until the owner confirms it: the site then
 * shows a clear "not configured" notice instead of a made-up detail.
 */
export const business = {
  /**
   * True while the site is only a proposal for the owner: shows a "demo" banner
   * and hides the page from search engines. Set to false once the owner agrees.
   */
  demo: true,
  name: "FirstVille Cleaning Services",
  shortName: "FirstVille",
  city: "București",
  cityEn: "Bucharest",
  countryCode: "RO",
  contact: {
    /** International format, e.g. "+40 7xx xxx xxx". Confirmed by the owner. */
    whatsapp: "+40 753 801 067",
    /** Not provided yet. */
    phone: "",
    /** Not provided yet. */
    email: "",
  },
  availability: {
    /** The WhatsApp Business profile advertises 24h availability. */
    advertised: "24h",
    /** Flip to true only after the owner confirms it; until then it is not shown. */
    confirmedByOwner: false,
  },
  location: {
    /** No verified street address: keep empty, never invent one. */
    streetAddress: "",
    /** Google Maps embed URL, only for a verified business location. */
    mapEmbedUrl: "",
  },
} as const;

export type ContactChannel = "whatsapp" | "phone" | "email";
