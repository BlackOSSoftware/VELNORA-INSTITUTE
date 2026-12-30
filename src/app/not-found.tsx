import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export default function NotFound() {
  return (
    <section className="pt-36 pb-24">
      <Container className="text-center">
        <Reveal>
        <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
          404
        </p>
        <h1 className="font-display mt-4 text-4xl text-navy">Page not found</h1>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          The page you requested is not available. Return home or explore the current
          packages.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/services" variant="ghost">
            View services
          </Button>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
