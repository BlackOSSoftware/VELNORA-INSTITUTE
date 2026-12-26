import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  description,
  children,
}: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <section className="pb-20">
        <Container>
          <Reveal>
            <article className="card-surface space-y-5 rounded-[28px] p-6 text-sm leading-7 text-muted sm:p-10">
              {children}
            </article>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
