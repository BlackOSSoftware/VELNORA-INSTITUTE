import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "How Prime Market Solutions handles enquiry and contact information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      description="This policy explains what information we collect when you contact the desk."
    >
      <p>
        When you submit a form, we may collect your name, email address, phone number,
        preferred contact time, selected package, and message. We use this information
        only to respond to your enquiry and provide the service you asked about.
      </p>
      <p>
        We do not sell personal information. We may use trusted service providers to
        operate the website or communicate with you, and only as needed to run the
        desk.
      </p>
      <p>
        You may request access, correction, or deletion of your enquiry details by
        writing to {siteConfig.email}.
      </p>
      <p>
        This website may use essential technical logs required for security and
        performance. We do not use contact details for unrelated marketing without a
        clear reason to do so.
      </p>
    </LegalPage>
  );
}
