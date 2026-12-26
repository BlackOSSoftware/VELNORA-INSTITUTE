import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Refund Policy",
  description: "Refund and cancellation policy for Prime Market Solutions packages.",
  path: "/refund",
});

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Refund policy"
      description="Please review package details carefully before completing a purchase."
    >
      <p>
        All package purchases are final once payment has been successfully processed
        and access has been arranged, unless a different written agreement is provided
        at the time of purchase.
      </p>
      <p>
        By completing a purchase, you acknowledge that you have reviewed the package
        information, duration, pricing, features, and risk disclaimer.
      </p>
      <p>
        If a technical issue prevents access to a purchased package, contact{" "}
        {siteConfig.email}. We will make reasonable efforts to restore access.
      </p>
    </LegalPage>
  );
}
