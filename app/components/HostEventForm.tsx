import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { useNavigate } from "react-router";
import { HostEventSchema, ENQUIRY_STATES } from "../lib/schemas";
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

// §5.6 Host an event fields — raw string state, parsed and coerced by HostEventSchema on submit.
const initialValues = {
  organiserName: "",
  organisation: "",
  phone: "",
  email: "",
  city: "",
  state: "",
  eventType: "",
  preferredDate: "",
  expectedParticipants: "",
  message: "",
};

export function HostEventForm() {
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  function set<K extends keyof typeof initialValues>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = HostEventSchema.safeParse({ ...values, consent });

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
      const response = await fetch("/api/host-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, turnstileToken }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      track("generate_lead", { form: "host_event" });
      navigate("/thank-you/event");
    } catch {
      setStatus("error");
      setSubmitError(
        "We couldn't submit the form right now. Please try again, or reach us directly on WhatsApp.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Your name" htmlFor="organiserName" error={errors.organiserName}>
          <input
            id="organiserName"
            className={inputClass}
            value={values.organiserName}
            onChange={(e) => set("organiserName", e.target.value)}
          />
        </Field>

        <Field label="Organisation" htmlFor="organisation" error={errors.organisation}>
          <input
            id="organisation"
            className={inputClass}
            value={values.organisation}
            onChange={(e) => set("organisation", e.target.value)}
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

        <Field label="City" htmlFor="city" error={errors.city}>
          <input
            id="city"
            className={inputClass}
            value={values.city}
            onChange={(e) => set("city", e.target.value)}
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

        <Field label="Event type" htmlFor="eventType" error={errors.eventType}>
          <input
            id="eventType"
            placeholder="e.g. State championship, school meet"
            className={inputClass}
            value={values.eventType}
            onChange={(e) => set("eventType", e.target.value)}
          />
        </Field>

        <Field label="Preferred date" htmlFor="preferredDate" error={errors.preferredDate}>
          <input
            id="preferredDate"
            placeholder="e.g. March 2027"
            className={inputClass}
            value={values.preferredDate}
            onChange={(e) => set("preferredDate", e.target.value)}
          />
        </Field>

        <Field
          label="Expected participants"
          htmlFor="expectedParticipants"
          error={errors.expectedParticipants}
        >
          <input
            id="expectedParticipants"
            type="number"
            min="1"
            className={inputClass}
            value={values.expectedParticipants}
            onChange={(e) => set("expectedParticipants", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Message (optional)" htmlFor="message" error={errors.message}>
        <textarea
          id="message"
          rows={4}
          className={inputClass}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm text-ash">
          <input
            type="checkbox"
            className="mt-1"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>I consent to Trueno Sports contacting me about this request.</span>
        </label>
        {errors.consent && <p className="mt-1 text-sm text-red">{errors.consent}</p>}
      </div>

      <Turnstile onVerify={setTurnstileToken} onExpire={() => setTurnstileToken(null)} />

      {status === "error" && submitError && <p className="text-sm text-red">{submitError}</p>}

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Request to host an event"}
      </Button>
    </form>
  );
}
