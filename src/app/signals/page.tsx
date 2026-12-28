import type { Metadata } from "next";
import { Check } from "lucide-react";
import { DisclaimerBand } from "@/components/home/DisclaimerBand";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { PlansPersona } from "@/components/packages/PlansPersona";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { signalPackages } from "@/lib/packages";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Signal Service Packages",
  description:
    "Choose a Prime Market Solutions signal package: 1 month $499, 3 months $1,200, 6 months $1,900, or 1 year $2,999.",
  path: "/signals",
});

const included = [
  "Professional trading signals",
  "Market guidance to support your trading journey",
  "A clearer structure around ideas and follow-through",
  "Education-first communication, never profit guarantees",
];

export default function SignalsPage() {
  return (
    <>
      <PageHero
        eyebrow="Signal service packages"
        title="Choose the package that best suits your trading goals"
        description="Get professional trading signals and market guidance to support your trading journey."
      />
      <section className="pb-16">
        <Container>
          <Reveal>
            <div className="card-surface mb-10 grid gap-4 rounded-[28px] p-6 md:grid-cols-2">
              {included.map((item) => (
                <p key={item} className="flex items-start gap-2 text-sm text-navy">
                  <Check size={16} className="mt-0.5 text-teal" />
                  {item}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mb-8">
              <PlansPersona />
            </div>
          </Reveal>
          <PackageGrid items={signalPackages} />
          <p className="mt-6 text-sm text-muted">
            Prices are in USD. 1 Month $499 · 3 Months $1,200 · 6 Months $1,900 · 1 Year
            $2,999.
          </p>
        </Container>
      </section>
      <section className="pb-8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How signals are framed"
              title="Guidance with context, not random alerts"
              description="The signal service is built to help you follow a more organised process. Every membership is time-based, with no promise of results."
            />
          </Reveal>
        </Container>
      </section>
      <DisclaimerBand />
    </>
  );
}
