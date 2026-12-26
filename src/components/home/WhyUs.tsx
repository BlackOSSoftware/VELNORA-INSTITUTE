import {
  BookOpen,
  Globe,
  Headphones,
  MessageSquare,
  Shield,
  Target,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/lib/content";

const icons = {
  target: Target,
  book: BookOpen,
  support: Headphones,
  globe: Globe,
  shield: Shield,
  chat: MessageSquare,
};

export function WhyUs() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why traders stay"
            title="A considered desk for people who prefer precision over volume"
            description="The service is designed around clarity: defined packages, a real learning path, and communication that respects risk."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {whyUs.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="card-surface h-full rounded-[28px] p-6 transition duration-300 hover:-translate-y-1">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-navy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
