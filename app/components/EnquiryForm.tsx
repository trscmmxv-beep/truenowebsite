import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { useNavigate } from "react-router";
import { EnquirySchema, INSTITUTION_TYPES, ENQUIRY_STATES } from "../lib/schemas";
import type { Programme } from "../lib/schemas";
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
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1 text-sm text-red">{error}</p>}
    </div>
  );
}

// §7.3 fields, raw string state — parsed and coerced by EnquirySchema on submit.
const initialValues = {
  institutionName: "",
  institutionType: "",
  contactName: "",
  designation: "",
  phone: "",
  email: "",
  city: "",
  state: "",
  studentCount: "",
  surfaceAvailable: "",
  surfaceType: "",
  programme: "",
  preferredStart: "",
  message: "",
};

export function EnquiryForm({ programmes }: { programmes: Programme[] }) {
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

    const result = EnquirySchema.safeParse({ ...values, consent });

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
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, turnstileToken }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      track("generate_lead", { form: "school_proposal" });
      navigate("/thank-you/proposal");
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
        <Field label="Institution name" htmlFor="institutionName" error={errors.institutionName}>
          <input
            id="institutionName"
            className={inputClass}
            value={values.institutionName}
            onChange={(e) => set("institutionName", e.target.value)}
          />
        </Field>

        <Field label="Institution type" htmlFor="institutionType" error={errors.institutionType}>
          <select
            id="institutionType"
            className={inputClass}
            value={values.institutionType}
            onChange={(e) => set("institutionType", e.target.value)}
          >
            <option value="" disabled>
              Select one
            </option>
            {INSTITUTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Contact name" htmlFor="contactName" error={errors.contactName}>
          <input
            id="contactName"
            className={inputClass}
            value={values.contactName}
            onChange={(e) => set("contactName", e.target.value)}
          />
        </Field>

        <Field label="Designation" htmlFor="designation" error={errors.designation}>
          <input
            id="designation"
            className={inputClass}
            value={values.designation}
            onChange={(e) => set("designation", e.target.value)}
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

        <Field label="Number of students" htmlFor="studentCount" error={errors.studentCount}>
          <input
            id="studentCount"
            type="number"
            min="1"
            className={inputClass}
            value={values.studentCount}
            onChange={(e) => set("studentCount", e.target.value)}
          />
        </Field>

        <Field label="Sport or programme" htmlFor="programme" error={errors.programme}>
          <select
            id="programme"
            className={inputClass}
            value={values.programme}
            onChange={(e) => set("programme", e.target.value)}
          >
            <option value="" disabled>
              Select one
            </option>
            {programmes.map((programme) => (
              <option key={programme.slug} value={programme.name}>
                {programme.name}
              </option>
            ))}
            <option value="Learn to skate (beginners)">Learn to skate (beginners)</option>
            <option value="Not sure yet">Not sure yet — advise us</option>
          </select>
        </Field>

        <Field label="Surface available on campus?" htmlFor="surfaceAvailable" error={errors.surfaceAvailable}>
          <select
            id="surfaceAvailable"
            className={inputClass}
            value={values.surfaceAvailable}
            onChange={(e) => set("surfaceAvailable", e.target.value)}
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </Field>

        {values.surfaceAvailable === "yes" && (
          <Field label="Surface type" htmlFor="surfaceType" error={errors.surfaceType}>
            <input
              id="surfaceType"
              placeholder="e.g. basketball court, open ground"
              className={inputClass}
              value={values.surfaceType}
              onChange={(e) => set("surfaceType", e.target.value)}
            />
          </Field>
        )}

        <Field label="Preferred start" htmlFor="preferredStart" error={errors.preferredStart}>
          <input
            id="preferredStart"
            placeholder="e.g. January 2027"
            className={inputClass}
            value={values.preferredStart}
            onChange={(e) => set("preferredStart", e.target.value)}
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
          <span>I consent to Trueno Sports contacting me about this enquiry.</span>
        </label>
        {errors.consent && <p className="mt-1 text-sm text-red">{errors.consent}</p>}
      </div>

      <Turnstile onVerify={setTurnstileToken} onExpire={() => setTurnstileToken(null)} />

      {status === "error" && submitError && <p className="text-sm text-red">{submitError}</p>}

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Request a proposal"}
      </Button>
    </form>
  );
}
