import { Link } from "react-router";
import type { Route } from "./+types/guides";
import { CTABand } from "../components/CTABand";
import { IntroBand } from "../components/IntroBand";
import { Reveal } from "../components/Reveal";
import { PROPOSAL_CTA } from "../lib/nav";
import { getGuides } from "../lib/pages.server";
import { breadcrumbSchema } from "../lib/schema";
import { seo } from "../lib/site";

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Guides", href: "/guides" },
];

export function loader() {
  return { guides: getGuides().map(({ slug, name, summary }) => ({ slug, name, summary })) };
}

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/guides",
    title: "Skating Guides for Parents in India | Trueno Sports",
    description:
      "Plain answers for parents: the right age to start skating, which skates to buy, how competitions in India work, and what skating does for a child.",
    jsonLd: [breadcrumbSchema(CRUMBS)],
  });
}

export default function Guides({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <IntroBand
        crumbs={CRUMBS}
        label="Skating guides for parents"
        headline="Good questions. {Plain answers.}"
        intro="What parents want to know before the first class and before the first race. Short, with sources, and without selling skates."
      />
      <Reveal>
        <section className="px-6 py-12 md:py-20">
          <ul className="mx-auto grid max-w-[1200px] gap-x-10 gap-y-12 sm:grid-cols-2">
            {loaderData.guides.map((guide) => (
              <li key={guide.slug} className="rule-tick pt-5">
                <h2 className="font-display text-3xl font-extrabold leading-none">
                  <Link to={`/guides/${guide.slug}`} className="text-carbon underline-offset-4 decoration-red decoration-2 hover:text-red hover:underline">
                    {guide.name}
                  </Link>
                </h2>
                <p className="mt-3 text-body text-ash">{guide.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
      <Reveal>
        <CTABand
          eyebrow="Ready to try?"
          heading="The best answer is a first evening on skates"
          primary={{ label: "Find a centre", href: "/centres" }}
          secondary={{ label: "Bring it to my school", href: PROPOSAL_CTA.href }}
          image="ph-clinic"
        />
      </Reveal>
    </main>
  );
}
