import type { Route } from "./+types/thank-you-proposal";
import { Button } from "../components/Button";
import { SectionLabel } from "../components/SectionLabel";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Thank you — Trueno Sports" }];
}

export default function ThankYouProposal() {
  return (
    <main>
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[640px] text-center">
          <SectionLabel>ENQUIRY RECEIVED</SectionLabel>
          <h1 className="font-display text-h2 font-extrabold text-carbon">
            Thank you — we've received your enquiry
          </h1>
          <p className="mt-4 text-body text-ash">
            We'll be in touch to arrange a no-charge site visit, then send a written programme
            proposal — sessions per week, coach allocation, equipment list, fees and term dates.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/">Back to home</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
