"use client";

import { useActionState } from "react";
import { submitCallback, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";

const initialState: ContactState = { ok: false, message: "" };

const fieldClass =
  "mt-2 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10";

export function CallbackForm() {
  const [state, action, pending] = useActionState(submitCallback, initialState);

  return (
    <form action={action} className="card-surface rounded-[28px] p-6 sm:p-8">
      <h3 className="text-xl font-semibold text-navy">Schedule a conversation</h3>
      <p className="mt-2 text-sm text-muted">
        Share your details and a preferred time. We will follow up about research,
        signals, or learning.
      </p>
      <div className="mt-5 grid gap-4">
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
          Phone with country code
          <input
            name="phone"
            required
            placeholder="+1 000 000 0000"
            className={fieldClass}
          />
        </label>
        <label className="text-sm font-medium text-navy">
          Preferred time
          <select name="slot" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select a time slot
            </option>
            <option>09:00 AM - 12:00 PM</option>
            <option>12:00 PM - 03:00 PM</option>
            <option>03:00 PM - 06:00 PM</option>
            <option>06:00 PM - 09:00 PM</option>
          </select>
        </label>
      </div>
      <Button type="submit" variant="primary" className="mt-5 w-full" disabled={pending}>
        {pending ? "Scheduling..." : "Schedule a meeting"}
      </Button>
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
