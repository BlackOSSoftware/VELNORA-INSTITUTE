import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactCTA() {
  return (
    <section className="py-16">
      <Container className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Start a conversation"
            title="Ask about signals, learning, or how support works"
            description="No obligation. Tell us what you want to understand and we will reply with information and education only."
          />
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
