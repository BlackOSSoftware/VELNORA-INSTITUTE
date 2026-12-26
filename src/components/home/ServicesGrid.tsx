import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChartCandlestick,
  ChartLine,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

const icons = {
  signals: ChartCandlestick,
  learning: BookOpen,
  research: ChartLine,
};

export function ServicesGrid() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Everything you need to learn, follow, and review the market"
            description="Choose a focused service or combine education with ongoing signal support."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.slug} delay={index * 0.08}>
                <Link
                  href={service.href}
                  className="card-surface group flex h-full flex-col rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(16,35,61,0.1)]"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                    <Icon size={22} />
                  </span>
                  <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                    {service.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-navy">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-dark">
                    View details
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
