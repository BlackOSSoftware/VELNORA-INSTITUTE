"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";
import { allPackages } from "@/lib/packages";

const initialState: ContactState = { ok: false, message: "" };

type ContactFormProps = {
  defaultPackage?: string;
};

const fieldClass =
  "mt-2 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10";

export function ContactForm({ defaultPackage }: ContactFormProps) {
  const [state, action, pending] = useActionState(submitContact, initialState);
  const selectedPackage = allPackages.find((item) => item.id === defaultPackage);

  return (
    <form action={action} className="card-surface rounded-[28px] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-navy">
          Name
          <input name="name" required placeholder="Your full name" className={fieldClass} />
        </label>
        <label className="text-sm font-medium text-navy">
          Email
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
        <label className="text-sm font-medium text-navy">
          Phone
          <input
            name="phone"
            placeholder="+1 000 000 0000"
            className={fieldClass}
          />
        </label>
        <label className="text-sm font-medium text-navy">
          Interest
          <select
            name="interest"
            required
            defaultValue={
              defaultPackage?.startsWith("signal")
                ? "signals"
                : defaultPackage?.startsWith("learn")
                  ? "learning"
                  : ""
            }
            className={fieldClass}
          >
            <option value="" disabled>
              Select
            </option>
            <option value="signals">Signal packages</option>
            <option value="learning">Learning packages</option>
            <option value="both">Signals and learning</option>
            <option value="general">General question</option>
          </select>
        </label>
      </div>
      {defaultPackage ? <input type="hidden" name="package" value={defaultPackage} /> : null}
      <label className="mt-4 block text-sm font-medium text-navy">
        Message
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us what you would like to know."
          defaultValue={
            selectedPackage
              ? `I would like to enquire about ${selectedPackage.name}.`
              : ""
          }
          className={fieldClass}
        />
      </label>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="gold" disabled={pending}>
          {pending ? "Sending..." : "Submit enquiry"}
        </Button>
        <p className="text-xs text-muted">
          We reply with information and education only — never guarantees.
        </p>
      </div>
      {state.message ? (
        <p
          className={`mt-4 text-sm ${state.ok ? "text-teal-dark" : "text-red-600"}`}
          role="status"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
