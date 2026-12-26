import { ArrowRight, ShieldCheck } from "lucide-react";
import { HeroPersona } from "@/components/home/HeroPersona";
import { HeroTypewriter } from "@/components/home/HeroTypewriter";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pb-24">
      <div className="pointer-events-none absolute top-24 -left-16 h-72 w-72 rounded-full bg-teal/15 blur-3xl" />
      <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />

      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <p className="inline-flex items-center rounded-full border border-gold/30 bg-white/75 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-teal-dark uppercase">
                Market research desk
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <HeroTypewriter />
            </Reveal>
            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/signals" variant="gold">
                  View signal packages
                  <ArrowRight size={16} />
                </Button>
                <Button href="/learning" variant="ghost">
                  Explore learning
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.28}>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <ShieldCheck size={16} className="text-teal" />
                Educational research only. Trading involves risk of loss.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="relative">
            <HeroPersona />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
