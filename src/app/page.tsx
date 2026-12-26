import { ContactCTA } from "@/components/home/ContactCTA";
import { DisclaimerBand } from "@/components/home/DisclaimerBand";
import { FAQ } from "@/components/home/FAQ";
import { Hero } from "@/components/home/Hero";
import { MarketMarquee } from "@/components/home/MarketMarquee";
import { Markets } from "@/components/home/Markets";
import { Mission } from "@/components/home/Mission";
import { PackagesPreview } from "@/components/home/PackagesPreview";
import { Process } from "@/components/home/Process";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUs } from "@/components/home/WhyUs";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs } from "@/lib/content";
import { learningPackages, signalPackages } from "@/lib/packages";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const offerLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${siteConfig.name} packages`,
    itemListElement: [...signalPackages, ...learningPackages].map((item) => ({
      "@type": "Offer",
      name: item.name,
      price: item.price,
      priceCurrency: "USD",
      description: item.summary,
    })),
  };

  return (
    <>
      <JsonLd data={[faqLd, offerLd]} />
      <Hero />
      <MarketMarquee />
      <Stats />
      <Mission />
      <ServicesGrid />
      <WhyUs />
      <Process />
      <Markets />
      <PackagesPreview />
      <Testimonials />
      <FAQ />
      <DisclaimerBand />
      <ContactCTA />
    </>
  );
}
