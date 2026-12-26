import type { Metadata } from "next";
import { Check } from "lucide-react";
import { DisclaimerBand } from "@/components/home/DisclaimerBand";
import { PackageGrid } from "@/components/packages/PackageGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { learningCurriculum } from "@/lib/content";
import { learningPackages } from "@/lib/packages";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Learning Packages",
  description:
    "Basic Learning Package $499 and Basic to Advanced Learning Package $1,100. 20 days of sessions plus 1 year of assistance.",
  path: "/learning",
});

export default function LearningPage() {
  return (
    <>
      <PageHero
        eyebrow="Learning packages"
        title="20 days of learning sessions and 1 year of continued support"
        description="Two education pathways for traders who want a complete foundation, or a full journey from basic to advanced."
      />
      <section className="pb-10">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="card-surface rounded-[28px] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                  Course duration
                </p>
                <h2 className="mt-2 font-display text-3xl text-navy">20 Days</h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Focused learning sessions designed to build a usable market process.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card-surface rounded-[28px] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                  Assistance
                </p>
                <h2 className="mt-2 font-display text-3xl text-navy">
                  1 Year of Continued Support
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  After the learning window, assistance continues so questions do not
                  stop when the sessions end.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <section className="pb-16">
        <Container>
          <PackageGrid items={learningPackages} columns={2} />
        </Container>
      </section>
      <section className="pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Curriculum"
              title="What the learning path is built to cover"
              description="The Basic package focuses on foundation skills. The Basic to Advanced package extends that path into a more complete trading education."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal>
              <article className="card-surface rounded-[28px] p-6">
                <h3 className="text-xl font-semibold text-navy">
                  Basic Learning Package
                </h3>
                <ul className="mt-5 space-y-3">
                  {learningCurriculum.basic.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <Check size={16} className="mt-0.5 text-teal" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="card-surface rounded-[28px] p-6">
                <h3 className="text-xl font-semibold text-navy">
                  Basic to Advanced Learning Package
                </h3>
                <ul className="mt-5 space-y-3">
                  {learningCurriculum.advanced.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <Check size={16} className="mt-0.5 text-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>
      <DisclaimerBand />
    </>
  );
}
