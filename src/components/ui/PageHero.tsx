import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 mesh-grid opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-teal/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
      <Container className="relative">
        <Reveal>
          <p className="mb-4 inline-flex rounded-full border border-gold/30 bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-teal-dark uppercase">
            {eyebrow}
          </p>
          <h1 className="font-display max-w-4xl text-4xl leading-tight text-navy sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{description}</p>
        </Reveal>
      </Container>
    </section>
  );
}
