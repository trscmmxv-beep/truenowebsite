import { useState } from "react";
import type { Route } from "./+types/centres";
import { Link } from "react-router";
import { Reveal } from "../components/Reveal";
import { CentreCard } from "../components/CentreCard";
import { PageTitle } from "../components/PageTitle";
import { CTABand } from "../components/CTABand";
import { getActiveCentres, STATE_ORDER } from "../lib/content";
import { CITY_LINKS, PROPOSAL_CTA, REGION_LINKS } from "../lib/nav";
import { seo } from "../lib/site";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/centres",
    title: "Skating Classes Near You: Centres & Timings | Trueno Sports",
    description:
      "All 14 Trueno skating centres with timings: Durg, Bhilai, Raipur, Rajnandgaon, Dhamtari, Kanker, Mahasamund, Balaghat, Chhindwara, Gondia, Sambalpur.",
  });
}

const FILTERS = ["All", ...STATE_ORDER] as const;

export default function Centres() {
  const centres = getActiveCentres();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = filter === "All" ? centres : centres.filter((centre) => centre.state === filter);

  return (
    <main>
      <section className="bg-carbon px-6 pt-16 pb-12 text-white md:pt-24 md:pb-16">
        <div className="mx-auto max-w-[1200px]">
          <PageTitle label="Skating classes: centres and timings">
            {centres.length} training grounds. <span className="text-thunder">Open to all.</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/80">
            Trueno runs evening sessions on these campuses, Monday to Friday. A skater does not
            need to study at the host school to enrol — pick the nearest centre and message us.
            All times are evening (pm).
          </p>
        </div>
      </section>

      <Reveal>
        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter centres by state">
              {FILTERS.map((state) => {
                const count = state === "All" ? centres.length : centres.filter((c) => c.state === state).length;
                return (
                  <button
                    key={state}
                    type="button"
                    role="tab"
                    aria-selected={filter === state}
                    onClick={() => setFilter(state)}
                    className={`border-2 px-4 py-2 font-display text-lg font-bold uppercase tracking-[0.06em] transition-colors duration-200 ${
                      filter === state
                        ? "border-carbon bg-carbon text-thunder"
                        : "border-carbon bg-transparent text-carbon hover:bg-carbon hover:text-thunder"
                    }`}
                  >
                    {state} <span className={filter === state ? "text-white/60" : "text-red"}>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((centre) => (
                <CentreCard key={centre.id} centre={centre} />
              ))}
            </div>

            <div className="mt-12 border-t border-line pt-6">
              <h2 className="font-display text-h3 font-bold text-carbon">Skating classes by city</h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-body">
                {[...CITY_LINKS, ...REGION_LINKS].map((place) => (
                  <li key={place.href}>
                    <Link
                      to={place.href}
                      className="inline-block py-1 font-semibold text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red"
                    >
                      {place.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Not on the map yet?"
          heading="No centre in your city? Bring one."
          body="A centre starts with one school, one court and thirty skaters. If you are a principal, parent group or sports facility, tell us where you are."
          primary={{ label: "Request a proposal", href: PROPOSAL_CTA.href }}
          secondary={{ label: "Talk to us", href: "/contact" }}
          image="ph-camp"
          imageAlt="A group of inline skaters rolling together"
        />
      </Reveal>
    </main>
  );
}
