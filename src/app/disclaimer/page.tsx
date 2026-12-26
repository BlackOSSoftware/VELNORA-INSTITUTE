import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Risk Disclaimer",
  description:
    "Risk disclaimer for Prime Market Solutions. Trading involves risk of loss. Education and research only.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Risk disclaimer"
      description="Please read this before using any signal, course, or market commentary from Prime Market Solutions."
    >
      <p>
        Trading foreign exchange, commodities, indices, and related instruments on
        margin carries a high level of risk and may not be suitable for every person.
        You could lose some or all of your invested capital.
      </p>
      <p>
        Prime Market Solutions provides educational material, research commentary, and
        signal communication. We do not manage funds, hold client money, or trade on
        behalf of clients.
      </p>
      <p>
        Past discussion, examples, testimonials, or historical analysis do not
        guarantee future results. Nothing on this website is financial, investment, or
        trading advice.
      </p>
      <p>
        You are solely responsible for your own decisions. Consider your objectives,
        experience, and risk tolerance, and consult a registered advisor if needed.
      </p>
    </LegalPage>
  );
}
