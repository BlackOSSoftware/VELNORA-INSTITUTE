import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function DisclaimerBand() {
  return (
    <section className="py-10">
      <Container>
        <Reveal>
          <div className="rounded-[28px] border border-gold/25 bg-white/70 p-6 sm:p-8">
            <h2 className="font-display text-2xl text-navy">Risk disclaimer</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Trading foreign exchange, commodities, and related instruments can involve
              a high level of risk and may not be suitable for every person. You could
              lose some or all of your capital. Past discussion, examples, or historical
              analysis do not guarantee future results. Prime Market Solutions provides
              education and research support only. We do not manage funds or trade on
              behalf of clients.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
