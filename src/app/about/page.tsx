import type { Metadata } from "next";
import Image from "next/image";
import { Process } from "@/components/home/Process";
import { DisclaimerBand } from "@/components/home/DisclaimerBand";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Learn about Prime Market Solutions, a market research and trading education desk focused on process, signals, and structured learning.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A market desk built around education, signals, and cleaner decisions"
        description="Prime Market Solutions helps people approach Forex, Gold, and related markets with more structure. The work is educational and research-led."
      />
      <section className="pb-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <ImageReveal>
            <div className="card-surface flex items-center justify-center rounded-[32px] p-10">
              <Image
                src="/logo-diamond.png"
                alt="Prime Market Solutions"
                width={1123}
                height={234}
                className="h-auto w-full max-w-sm"
              />
            </div>
          </ImageReveal>
          <Reveal delay={0.08}>
            <div className="space-y-5 text-base leading-8 text-muted">
              <p>
                The brand mark is a cut diamond, traced in gold: clarity, precision,
                and value built under pressure. That is the standard we aim for:
                professional, ambitious, and grounded.
              </p>
              <p>
                Some members want ongoing signal guidance. Others want to learn first.
                Prime Market Solutions supports both, with published packages and a
                clear support window after the 20-day learning programme.
              </p>
              <p>
                We do not manage client funds, and we do not present trading as a
                guaranteed path. The purpose of the desk is to make market education
                and signal communication more organised.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
      <Process />
      <DisclaimerBand />
    </>
  );
}
