import type { Metadata } from "next";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { WhyUs } from "@/components/home/WhyUs";
import { Process } from "@/components/home/Process";
import { DisclaimerBand } from "@/components/home/DisclaimerBand";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Services",
  description:
    "Explore Prime Market Solutions services: signal packages, trading education, and market research support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Signal support, structured learning, and clearer market context"
        description="Prime Market Solutions offers two core pathways: professional signal memberships and trading education packages, supported by research-led market commentary."
      />
      <ServicesGrid />
      <WhyUs />
      <Process />
      <DisclaimerBand />
    </>
  );
}
