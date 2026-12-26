import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Use",
  description: "Terms of use for the Prime Market Solutions website and packages.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of use"
      description="By using this website or purchasing a package, you agree to these terms."
    >
      <p>
        The website is provided for information and education. Package descriptions,
        prices, and availability may be updated. Current published prices are in USD.
      </p>
      <p>
        Signal and learning packages are personal-use services. You may not resell,
        redistribute, or publicly share paid material without written permission.
      </p>
      <p>
        You agree not to misuse the website, attempt unauthorised access, or use the
        service for unlawful activity.
      </p>
      <p>
        Prime Market Solutions is not liable for trading losses, missed opportunities,
        or decisions made after reading educational material or receiving signals.
      </p>
    </LegalPage>
  );
}
