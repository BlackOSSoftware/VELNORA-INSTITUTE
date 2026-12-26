import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Member notes"
            title="What members say about the process"
            description="Experiences describe communication and education. They are not performance claims and do not indicate future results."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08}>
              <figure className="card-surface h-full rounded-[28px] p-6">
                <Quote className="text-gold" size={22} />
                <div className="mt-4 flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={14} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-7 text-navy/80">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5">
                  <p className="font-semibold text-navy">{item.name}</p>
                  <p className="text-sm text-muted">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
