import { useState } from "react";
import type { Route } from "./+types/centres";
import { Reveal } from "../components/Reveal";
import { Picture } from "../components/Picture";
import { SectionLabel } from "../components/SectionLabel";
import { CTABand } from "../components/CTABand";
import { getActiveCentres, hasImage, STATE_ORDER } from "../lib/content";
import { PROPOSAL_CTA, CONTACT } from "../lib/nav";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Centres and timings — Trueno Sports" },
    {
      name: "description",
      content:
        "Every Trueno training centre across Chhattisgarh, Madhya Pradesh, Maharashtra and Odisha, with sports, evening timings and who can enrol.",
    },
  ];
}

const FILTERS = ["All", ...STATE_ORDER] as const;

const TYPE_LABEL = {
  school: "School campus",
  institute: "Institute campus",
  community: "Community venue",
  centre: "Trueno centre",
} as const;

export default function Centres() {
  const centres = getActiveCentres();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = filter === "All" ? centres : centres.filter((centre) => centre.state === filter);

  return (
    <main>
      <section className="bg-carbon px-6 pt-16 pb-12 text-white md:pt-24 md:pb-16">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel onDark>Centres</SectionLabel>
          <h1 className="max-w-4xl font-display text-h1 font-extrabold text-white">
            {centres.length} training grounds. <span className="text-thunder">Open to all.</span>
          </h1>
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
                <article key={centre.id} className="flex flex-col border border-line bg-white hover:border-red">
                  <div className="relative aspect-[16/10] overflow-hidden bg-carbon">
                    {hasImage(centre.image) ? (
                      <Picture
                        image={centre.image}
                        alt={`Trueno skaters training at ${centre.name}, ${centre.city}`}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-cover"
                      />
                    ) : centre.logo ? (
                      // No session photo yet: the institution's crest on white, never an empty box.
                      <div className="flex h-full w-full items-center justify-center bg-white p-8">
                        <img
                          src={centre.logo}
                          alt={`${centre.name} logo`}
                          loading="lazy"
                          className="max-h-full max-w-[60%] object-contain"
                        />
                      </div>
                    ) : (
                      // No photo or logo yet: a typographic tile in the brand colours, never an empty box.
                      <div className="flex h-full w-full items-end bg-carbon p-5">
                        <span className="font-display text-[5rem] font-extrabold leading-none text-thunder/90">
                          {centre.name
                            .split(" ")
                            .filter((w) => /^[A-Z]/.test(w))
                            .map((w) => w[0])
                            .slice(0, 3)
                            .join("")}
                        </span>
                      </div>
                    )}
                    {hasImage(centre.image) && centre.logo && (
                      <img
                        src={centre.logo}
                        alt={`${centre.name} logo`}
                        loading="lazy"
                        className="absolute bottom-4 right-4 h-16 w-16 bg-white object-contain p-1.5"
                      />
                    )}
                    <span className="absolute left-4 top-4 -skew-x-[12deg] bg-red px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
                      <span className="inline-block skew-x-[12deg]">{centre.state}</span>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-3xl font-extrabold leading-none text-carbon">{centre.name}</h2>
                    <p className="mt-1 text-body text-ash">
                      {centre.city} · {TYPE_LABEL[centre.type]}
                    </p>
                    <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ash">Sports</dt>
                        <dd className="mt-1 font-semibold text-carbon">{centre.sports.join(", ")}</dd>
                      </div>
                      <div>
                        <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ash">Timings</dt>
                        <dd className="mt-1 font-semibold text-carbon">{centre.timings ?? "On request"}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ash">Open to</dt>
                        <dd className="mt-1 font-semibold text-carbon">
                          {centre.openTo === "both" ? "Students of the campus and outside skaters" : "Students of the campus"}
                        </dd>
                      </div>
                    </dl>
                    <a
                      href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(`Hi Trueno, I'd like to enrol at ${centre.name}, ${centre.city}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex self-start font-display text-base font-bold uppercase tracking-[0.08em] text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red"
                    >
                      Enquire on WhatsApp →
                    </a>
                  </div>
                </article>
              ))}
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
