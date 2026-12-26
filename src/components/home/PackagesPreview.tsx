import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { PlansPersona } from "@/components/packages/PlansPersona";
import { learningPackages, signalPackages } from "@/lib/packages";

export function PackagesPreview() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Signal service packages"
              title="Choose the package that best suits your trading goals"
              description="Get professional trading signals and market guidance to support your trading journey."
            />
            <Button href="/signals" variant="ghost">
              See signal details
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-8">
            <PlansPersona />
          </div>
        </Reveal>
        <div className="mt-8">
          <PackageGrid items={signalPackages} />
        </div>
        <p className="mt-5 text-sm text-muted">
          Prices are in USD. Research and education only — we do not manage funds or
          trade on behalf of clients.
        </p>

        <div className="mt-20">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Learning packages"
                title="20 days of learning, then 1 year of continued support"
                description="Two clear education paths: Basic, and Basic to Advanced."
              />
              <Button href="/learning" variant="ghost">
                See learning details
              </Button>
            </div>
          </Reveal>
          <div className="mt-10">
            <PackageGrid items={learningPackages} columns={2} />
          </div>
        </div>
      </Container>
    </section>
  );
}
