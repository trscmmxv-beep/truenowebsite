import type { Route } from "./+types/home";
import { Link } from "react-router";
import { Hero } from "../components/Hero";
import { ProofStrip } from "../components/ProofStrip";
import { Button } from "../components/Button";
import { SectionLabel } from "../components/SectionLabel";
import { CTABand } from "../components/CTABand";
import { Picture } from "../components/Picture";
import { Reveal } from "../components/Reveal";
import { SportCard } from "../components/SportCard";
import { getActiveCentres, getProgrammes, getEvents, getStateCounts, STATE_ORDER } from "../lib/content";
import { cityHref, PROPOSAL_CTA } from "../lib/nav";
import { organizationSchema, websiteSchema } from "../lib/schema";
import { seo } from "../lib/site";
import mpowerLogo from "../assets/logos/mpower-logo-168.webp";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/",
    title: "Roller Skating Academy in Chhattisgarh | Trueno Sports",
    description:
      "Roller skating classes at 14 centres in Chhattisgarh, Madhya Pradesh, Maharashtra and Odisha: speed, artistic, skateboarding. Weekday evenings, from age 3.",
    jsonLd: [organizationSchema([...STATE_ORDER]), websiteSchema],
  });
}

const LADDER = ["Learn to skate", "School & club meets", "District", "State", "National"];

const STANDARDS = [
  {
    title: "Helmet first. Every session.",
    body: "Helmet, knee, elbow and wrist guards for every skater, beginner to national squad. Nobody rolls without them.",
  },
  {
    title: "We check the surface before we coach on it.",
    body: "Every court, rink and corridor is inspected before a programme starts. If it is not safe to skate on, we say so.",
  },
  {
    title: "Written session plans. Skill tests to move up.",
    body: "Each batch follows a level-based plan with defined progression criteria. A skater moves up on a skill test, not on age or fees.",
  },
  {
    title: "Certified coaches who have raced themselves.",
    body: "Every coach is certified and registered with the state roller skating association, and most have competed at state or national level.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Our school has been associated with Trueno for three years. The behaviour of the trainers, their punctuality, professional appearance and the way they execute activities with the skaters is noteworthy.",
    name: "Khalsa Public School",
    role: "Durg",
  },
  {
    quote:
      "Trueno has created more interest and awareness in children towards roller sports. Their programmes have built self-discipline, health awareness and sporting spirit among the children.",
    name: "Riverdale World School",
    role: "Mahasamund",
  },
  {
    quote:
      "Trueno recognises the learning ability of each child and drives them to their best with real confidence. From toddlers to advanced skaters, the team does absolute justice.",
    name: "Neha Tibrewal Mittal",
    role: "Parent",
  },
];

export default function Home() {
  const programmes = getProgrammes();
  const centres = getActiveCentres();
  const stateCounts = getStateCounts();
  const events = getEvents().slice(0, 2);

  return (
    <main>
      <Hero
        eyebrow="Born to roll"
        kicker="चलो खेलें"
        label="Roller skating academy in Chhattisgarh and Central India"
        heading="Four sports. One standard."
        body="Speed, artistic, skateboarding and slalom skating — coached in schools and open academies across Central India. Helmet first, skills in order, a start line at the end of it. Since 2015."
        primaryCta={{ label: "Partner with Trueno", href: PROPOSAL_CTA.href }}
        secondaryCta={{ label: "Find a class near you", href: "/centres" }}
        image="ph-hero"
        imageAlt="A pack of skaters in helmets pushing off the start line of a race"
      />

      <ProofStrip
        stats={[
          { value: "1,200+", label: "Skaters trained" },
          { value: "450+", label: "State-level starts" },
          { value: "68+", label: "National selections" },
          { value: String(centres.length), label: "Training centres across 4 states" },
        ]}
        caption="Cumulative figures since 2015. Updated November 2026."
      />

      {/* 01 — Four sports */}
      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="01">The sports</SectionLabel>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-2xl font-display text-h2 font-extrabold text-carbon">
                Four disciplines. <span className="text-red">Pick a lane.</span>
              </h2>
              <p className="max-w-md text-body text-ash">
                Every discipline starts the same way: balance, stopping, falling safely. After that
                they split — into speed, control, air or precision.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {programmes.map((programme, i) => (
                <SportCard key={programme.slug} programme={programme} index={i + 1} />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 02 — Two doors */}
      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="02">Two ways in</SectionLabel>
            <h2 className="max-w-3xl font-display text-h2 font-extrabold text-carbon">
              For schools. For families.
            </h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              <div className="relative overflow-hidden bg-carbon text-white">
                <Picture
                  image="ph-school"
                  alt="A group of young skaters training together on a school court"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/20" />
                <div className="relative flex min-h-[460px] flex-col justify-end p-8 md:p-10">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-thunder">
                    For principals and PE heads
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-extrabold leading-none sm:text-5xl">
                    A roller sports programme your PE department does not have to run
                  </h3>
                  <p className="mt-4 max-w-md text-body text-white/80">
                    We bring the coach, the curriculum, the safety rule and the event entries. You
                    bring a flat surface and a slot in the timetable.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button href={PROPOSAL_CTA.href} onDark>
                      Request a proposal
                    </Button>
                    <Button href="/schools" onDark variant="secondary">
                      How it works
                    </Button>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden bg-carbon text-white">
                <Picture
                  image="ph-parents"
                  alt="Three young skaters in Trueno kit on a podium with their mothers behind them"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_35%] opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/20" />
                <div className="relative flex min-h-[460px] flex-col justify-end p-8 md:p-10">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-thunder">
                    For parents and skaters
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-extrabold leading-none sm:text-5xl">
                    Open academy batches, five evenings a week, at {centres.length} centres
                  </h3>
                  <p className="mt-4 max-w-md text-body text-white/80">
                    Your child does not need to study at the host school to enrol. Pick the nearest
                    centre, start at Learn to Skate, and move up on skill tests.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button href="/centres" onDark>
                      Find a centre
                    </Button>
                    <Button href="/programmes#formats" onDark variant="secondary">
                      Camps and clinics
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 03 — The ladder */}
      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="03">The ladder</SectionLabel>
            <h2 className="max-w-3xl font-display text-h2 font-extrabold text-carbon">
              From a first push to a <span className="text-red">national start line</span>
            </h2>
            <p className="mt-5 max-w-2xl text-body text-ash">
              Roller sports has a real competitive ladder and selection at every rung is decided
              by the federation, on results. Our job is to get a skater technically ready for the
              next rung and entered into the right event at the right time.
            </p>

            <ol className="mt-10 grid gap-3 sm:grid-cols-5">
              {LADDER.map((step, index) => (
                <li
                  key={step}
                  className={`border-t-4 pt-4 ${index === LADDER.length - 1 ? "border-red" : "border-thunder"}`}
                >
                  <p className="font-display text-sm font-bold tracking-[0.12em] text-ash">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold leading-none text-carbon">{step}</p>
                </li>
              ))}
            </ol>

            <p className="mt-8 max-w-2xl text-body text-ash">
              450 of our skaters have started at state level. 68 have been selected for nationals.
              What we control is preparation, entry and race-day support.
            </p>
          </div>
        </section>
      </Reveal>

      {/* 04 — Where we train */}
      <Reveal>
        <section className="bg-carbon px-6 py-16 text-white md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="04" onDark>
              Training grounds
            </SectionLabel>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-2xl font-display text-h2 font-extrabold text-white">
                {centres.length} training grounds. <span className="text-thunder">4 states.</span>
              </h2>
              <p className="max-w-md text-body text-white/75">
                Trueno runs open evening sessions on these campuses. Any skater who wants to train
                can enrol — you do not have to be a student there.
              </p>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-4">
              {STATE_ORDER.map((state) => {
                const inState = centres.filter((centre) => centre.state === state);
                const count = stateCounts.find((s) => s.state === state)?.count ?? 0;
                return (
                  <div key={state} className="border-t-2 border-red pt-5">
                    <p className="font-display text-6xl font-extrabold leading-none text-thunder">
                      {String(count).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">{state}</h3>
                    <ul className="mt-4 text-sm text-white/75">
                      {inState.map((centre) => (
                        <li key={centre.id}>
                          <Link
                            to={cityHref(centre.city)}
                            className="inline-block py-[3px] underline-offset-4 hover:text-thunder hover:underline"
                          >
                            {centre.name}
                            <span className="text-white/60"> · {centre.city}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-12">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <Button href="/centres" onDark variant="secondary">
                  All centres and timings
                </Button>
                <Button href="/skating-classes/chhattisgarh" onDark variant="ghost">
                  Chhattisgarh by district
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 05 — How we coach */}
      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="05">How we coach</SectionLabel>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="font-display text-h2 font-extrabold text-carbon">Non-negotiables</h2>
              <p className="max-w-md text-body text-ash">
                Four rules that apply at every centre, in every discipline, to every skater.
              </p>
            </div>
            <div className="mt-10 grid gap-10 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <div className="aspect-[4/5] overflow-hidden bg-carbon">
                  <Picture
                    image="ph-gear"
                    alt="Inline skates and a helmet laid out on a rink"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-3">
                {STANDARDS.map((point, index) => (
                  <div key={point.title} className="rule-tick pt-5">
                    <p className="font-display text-sm font-bold tracking-[0.12em] text-red">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-h3 font-bold text-carbon">{point.title}</h3>
                    <p className="mt-2 text-body text-ash">{point.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 06 — Events */}
      {events.length > 0 && (
        <Reveal>
          <section className="bg-mist px-6 py-16 md:py-24">
            <div className="mx-auto max-w-[1200px]">
              <SectionLabel index="06">On the track</SectionLabel>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <h2 className="font-display text-h2 font-extrabold text-carbon">Recent events</h2>
                <Button href="/events" variant="ghost">
                  All events and albums
                </Button>
              </div>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {events.map((event) => (
                  <Link
                    key={event.slug}
                    to="/events"
                    className="group relative block aspect-[16/10] overflow-hidden bg-carbon text-white"
                  >
                    <Picture
                      image={event.poster}
                      alt={event.name}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="inline-block -skew-x-[12deg] bg-red px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
                        <span className="inline-block skew-x-[12deg]">
                          {event.role === "organised" ? "Organised by Trueno" : "Trueno skaters competed"} ·{" "}
                          {event.date}
                        </span>
                      </span>
                      <h3 className="mt-3 font-display text-3xl font-extrabold leading-none sm:text-4xl">
                        {event.name}
                      </h3>
                      <p className="mt-1 text-sm text-white/75">
                        {event.venue}, {event.state}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* 07 — Testimonials + partner */}
      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="07">In their words</SectionLabel>
            <div className="grid gap-8 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="border-l-4 border-thunder pl-6">
                  <blockquote className="text-body text-carbon">“{t.quote}”</blockquote>
                  <figcaption className="mt-4">
                    <p className="font-display text-lg font-bold text-carbon">{t.name}</p>
                    <p className="text-sm text-ash">{t.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-16 flex flex-col items-start gap-6 border border-line bg-mist p-8 sm:flex-row sm:items-center">
              <img src={mpowerLogo} alt="M-Power" width={224} height={168} loading="lazy" className="h-14 w-auto shrink-0 object-contain" />
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-red">
                  Strategic partner
                </p>
                <p className="mt-1 text-body text-ash">
                  M-Power opens doors to schools across Central India for Trueno and co-hosts the
                  M-Power Roller Skating Championship.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Next term starts soon"
          heading="Your campus. Our coaches. This term."
          body="Tell us your student numbers, your surface and your timetable. You get a no-charge site visit and a written proposal."
          primary={{ label: "Request a proposal", href: PROPOSAL_CTA.href }}
          secondary={{ label: "Talk to us", href: "/contact" }}
          image="ph-academy"
          imageAlt="Two skaters training on an open road"
        />
      </Reveal>
    </main>
  );
}
