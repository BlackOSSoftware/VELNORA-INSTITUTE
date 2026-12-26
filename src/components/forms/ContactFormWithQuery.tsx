"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactFormWithQuery() {
  const searchParams = useSearchParams();
  const selected = searchParams.get("package") ?? undefined;
  return <ContactForm defaultPackage={selected} />;
}
