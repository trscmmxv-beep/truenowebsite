import type { Route } from "./+types/thank-you-event";
import { Button } from "../components/Button";
import { SectionLabel } from "../components/SectionLabel";
import { seo } from "../lib/site";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/thank-you/event",
    title: "Thank you | Trueno Sports",
    description: "We have received your message and will be in touch.",
    index: false,
  });
}

export default function ThankYouEvent() {
  return (
    <main>
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[640px] text-center">
          <SectionLabel>REQUEST RECEIVED</SectionLabel>
          <h1 className="font-display text-h2 font-extrabold text-carbon">
            Thank you — we've received your request
          </h1>
          <p className="mt-4 text-body text-ash">
            We'll be in touch to confirm timing, categories and officials for your event.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/">Back to home</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
