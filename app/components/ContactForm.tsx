import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ContactSchema, ENQUIRY_STATES } from "../lib/schemas";
import { track } from "../lib/analytics";
import { Button } from "./Button";
import { Turnstile } from "./Turnstile";

const inputClass =
  "w-full rounded border border-[#E5E1DC] bg-white px-4 py-3 font-sans text-[0.9375rem] text-carbon focus:border-carbon focus:outline-none";
const labelClass = "block font-sans text-sm font-semibold text-carbon";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1 text-sm text-red">{error}</p>}
    </div>
  );
}

// §5.8 right column fields, raw string state — parsed by ContactSchema on submit.
const initialValues = {
  name: "",
  institution: "",
  phone: "",
  email: "",
  state: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "sent">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  function set<K extends keyof typeof initialValues>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = ContactSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    if (!turnstileToken) {
      setErrors({});
      setStatus("error");
      setSubmitError("Please complete the verification challenge.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, turnstileToken }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      track("generate_lead", { form: "contact" });
      setStatus("sent");
    } catch {
      setStatus("error");
      setSubmitError(
        "We couldn't submit the form right now. Please try again, or reach us directly on WhatsApp.",
      );
    }
  }

  if (status === "sent") {
    return (
      <p className="mt-10 text-body text-ash">
        Thank you — we've received your message and will be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
      <Field label="Name" htmlFor="name" error={errors.name}>
        <input
          id="name"
          className={inputClass}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>

      <Field label="Institution (optional)" htmlFor="institution" error={errors.institution}>
        <input
          id="institution"
          className={inputClass}
          value={values.institution}
          onChange={(e) => set("institution", e.target.value)}
        />
      </Field>

      <Field label="Phone" htmlFor="phone" error={errors.phone}>
        <input
          id="phone"
          type="tel"
          className={inputClass}
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
      </Field>

      <Field label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          type="email"
          className={inputClass}
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
        />
      </Field>

      <Field label="State" htmlFor="state" error={errors.state}>
        <select
          id="state"
          className={inputClass}
          value={values.state}
          onChange={(e) => set("state", e.target.value)}
        >
          <option value="" disabled>
            Select one
          </option>
          {ENQUIRY_STATES.map((state) => (
            <option key={state.value} value={state.value}>
              {state.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message" htmlFor="message" error={errors.message}>
        <textarea
          id="message"
          rows={4}
          className={inputClass}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
        />
      </Field>

      <Turnstile onVerify={setTurnstileToken} onExpire={() => setTurnstileToken(null)} />

      {status === "error" && submitError && <p className="text-sm text-red">{submitError}</p>}

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
