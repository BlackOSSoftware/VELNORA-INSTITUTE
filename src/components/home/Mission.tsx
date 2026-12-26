import { CallbackForm } from "@/components/forms/CallbackForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Mission() {
  return (
    <section className="py-16">
      <Container className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Our mission"
            title="Helping traders make more informed decisions with structure and guidance"
            description="Prime Market Solutions is built for individuals who want market education and signal support without unnecessary noise. We focus on process, communication, and a clearer way to approach Forex, Gold, and related markets."
          />
          <p className="mt-6 max-w-xl text-base leading-7 text-muted">
            Whether you want professional signals or a complete learning path, the goal
            is the same: give you a more organised way to study the market and manage
            your own decisions.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <CallbackForm />
        </Reveal>
      </Container>
    </section>
  );
}
