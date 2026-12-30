import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormWithQuery } from "@/components/forms/ContactFormWithQuery";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { createMetadata } from "@/lib/seo";
import { siteConfig, whatsappHref } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Prime Market Solutions about signal packages, learning programmes, or general questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Start a conversation with the desk"
        description="Ask about signal packages, the learning path, or how support works. No obligation."
      />
      <section className="pb-20">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <Reveal>
              <a
                href={`mailto:${siteConfig.email}`}
                className="card-surface flex items-start gap-3 rounded-[24px] p-5"
              >
                <Mail className="mt-1 text-teal" size={18} />
                <span>
                  <span className="block font-semibold text-navy">Email</span>
                  <span className="text-sm text-muted">{siteConfig.email}</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.06}>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface flex items-start gap-3 rounded-[24px] p-5"
              >
                <Phone className="mt-1 text-teal" size={18} />
                <span>
                  <span className="block font-semibold text-navy">WhatsApp</span>
                  <span className="text-sm text-muted">{siteConfig.phone}</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.12}>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface flex items-start gap-3 rounded-[24px] p-5"
              >
                <MessageCircle className="mt-1 text-teal" size={18} />
                <span>
                  <span className="block font-semibold text-navy">Chat</span>
                  <span className="text-sm text-muted">
                    Message the desk about packages or learning.
                  </span>
                </span>
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithQuery />
            </Suspense>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
