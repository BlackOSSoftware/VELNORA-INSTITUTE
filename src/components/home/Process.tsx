import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section className="bg-navy py-20 text-white">
      <Container>
        <Reveal>
          <SectionHeading
            light
            eyebrow="How it works"
            title="Disciplined. Research-driven. Built around a process."
            description="A simple path from first conversation to a more structured way of working with the market."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.08}>
              <article className="h-full rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="font-display text-4xl text-gold">{item.step}</p>
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
