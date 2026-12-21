import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { business } from "@/config/business";
import { content, type Lang } from "@/i18n/content";
import { SiteProvider } from "@/i18n/site-provider";
import { useSite } from "@/i18n/site-context";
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

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    lang: search.lang === "en" ? "en" as const : "ro" as const,
  }),
  head: ({ search }) => {
    const lang: Lang = search.lang === "en" ? "en" : "ro";
    return {
      meta: [
        { title: content[lang].meta.title },
        { name: "description", content: content[lang].meta.description },
        { name: "author", content: business.name },
        { property: "og:title", content: content[lang].meta.title },
        { property: "og:description", content: content[lang].meta.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: Index,
});

function LanguageFromUrl() {
  const { lang, setLang } = useSite();
  const search = Route.useSearch();
  useEffect(() => { const next = search.lang === "en" ? "en" : "ro"; if (lang !== next) setLang(next); }, [search.lang, lang, setLang]);
  return null;
}

function Index() {
  return (
    <SiteProvider>
      <LanguageFromUrl />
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
      </main>
    </SiteProvider>
  );
}
