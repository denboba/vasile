import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/config/business";
import { content, type Lang } from "@/i18n/content";
import { SiteProvider } from "@/i18n/site-provider";
import { images } from "@/components/site/images";
import { Navigation } from "@/components/site/Navigation";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Process } from "@/components/site/Process";
import { Gallery } from "@/components/site/Gallery";
import { ServiceArea } from "@/components/site/ServiceArea";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

const siteOrigin = (import.meta.env["VITE_SITE_URL"] ?? "").replace(/\/$/, "");

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    lang: search["lang"] === "en" ? ("en" as const) : ("ro" as const),
  }),
  head: ({ match }) => {
    const lang: Lang = match.search.lang === "en" ? "en" : "ro";
    const canonical = siteOrigin ? `${siteOrigin}/?lang=${lang}` : undefined;
    const imageUrl = siteOrigin ? `${siteOrigin}${images.hero.src}` : undefined;
    return {
      meta: [
        { title: content[lang].meta.title },
        { name: "description", content: content[lang].meta.description },
        { name: "author", content: business.name },
        { property: "og:title", content: content[lang].meta.title },
        { property: "og:description", content: content[lang].meta.description },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: lang === "ro" ? "ro_RO" : "en_GB" },
        ...(imageUrl ? [{ property: "og:image", content: imageUrl }] : []),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: content[lang].meta.title },
        { name: "twitter:description", content: content[lang].meta.description },
        ...(imageUrl ? [{ name: "twitter:image", content: imageUrl }] : []),
      ],
      links: canonical ? [{ rel: "canonical", href: canonical }] : [],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CleaningService",
            name: business.name,
            ...(siteOrigin ? { url: siteOrigin } : {}),
            ...(imageUrl ? { image: imageUrl } : {}),
            areaServed: [{ "@type": "City", name: lang === "ro" ? "București" : "Bucharest" }],
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              telephone: business.contact.whatsapp,
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: lang === "ro" ? "Servicii de curățenie" : "Cleaning services",
              itemListElement: Object.values(content[lang].serviceNames).map((name) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
              })),
            },
          }),
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  const { lang } = Route.useSearch();
  return (
    <SiteProvider initialLang={lang}>
      <main id="main">
        <Navigation />
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <Process />
        <Gallery />
        <ServiceArea />
        <Faq />
        <Contact />
        <Footer />
        <WhatsAppFloat />
      </main>
    </SiteProvider>
  );
}
