import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { marketCards } from "@/lib/content";

export function Markets() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Markets"
            title="Coverage across the markets traders actually watch"
            description="Forex, Gold, commodities, and broader risk tone — presented with context instead of clutter."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {marketCards.map((market, index) => (
            <Reveal key={market.title} delay={index * 0.06}>
              <article className="card-surface rounded-[28px] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                  {market.pair}
                </p>
                <h3 className="mt-2 font-display text-3xl text-navy">{market.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{market.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
