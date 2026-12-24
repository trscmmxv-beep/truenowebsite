import { Link } from "react-router";
import type { Route } from "./+types/programmes";
import { Reveal } from "../components/Reveal";
import { Picture } from "../components/Picture";
import { Button } from "../components/Button";
import { PageTitle } from "../components/PageTitle";
import { SectionLabel } from "../components/SectionLabel";
import { CTABand } from "../components/CTABand";
import { getProgrammes } from "../lib/content";
import { FORMATS } from "../lib/formats";
import { PROPOSAL_CTA, SPORT_HREF } from "../lib/nav";
import { seo } from "../lib/site";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/programmes",
    title: "Skating Coaching: Speed, Artistic, Skateboarding | Trueno",
    description:
      "Skating coaching in four sports: speed, artistic, skateboarding and slalom. Levels from beginner to squad, evening batches, clinics and holiday camps.",
  });
}

const LEVELS = [
  {
    name: "Learn to skate",
    age: "3+",
    duration: "3–4 months",
    body: "Gear fitting, falling safely, balance, pushing, gliding and a controlled stop. Leaves able to move and stop without help.",
  },
  {
    name: "Intermediate",
    age: "6+",
    duration: "6–12 months",
    body: "Striding, crossovers, turns and transitions. First entries at school and club level.",
  },
  {
    name: "Advanced",
    age: "8+",
    duration: "Ongoing",
    body: "Discipline-specific technique, conditioning, competition routine. District and state entries.",
  },
  {
    name: "Competitive squad",
    age: "By selection",
    duration: "Season by season",
    body: "Planned event calendar, performance tracking, race or programme strategy. State and national starts.",
  },
];

export default function Programmes() {
  const programmes = getProgrammes();

  return (
    <main>
      <section className="bg-carbon px-6 pt-16 pb-12 text-white md:pt-24 md:pb-16">
        <div className="mx-auto max-w-[1200px]">
          <PageTitle label="Skating coaching: sports and programmes">
            Pick a <span className="text-thunder">lane.</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/80">
            Four disciplines, one coaching standard. Every skater starts with the same basics —
            balance, stopping, falling safely — then follows the sport that suits them. Below each
            sport: who it is for, what you practise, how you move up, and where you can do it.
          </p>
          <nav aria-label="Jump to a sport" className="mt-8 flex flex-wrap gap-2">
            {programmes.map((programme, i) => (
              <a
                key={programme.slug}
                href={`#${programme.slug}`}
                className="border border-white/30 px-4 py-2 font-display text-lg font-bold uppercase tracking-[0.06em] text-white hover:border-thunder hover:text-thunder"
              >
                <span className="mr-2 text-red">{String(i + 1).padStart(2, "0")}</span>
                {programme.name}
              </a>
            ))}
            <a
              href="#formats"
              className="border border-white/30 px-4 py-2 font-display text-lg font-bold uppercase tracking-[0.06em] text-white hover:border-thunder hover:text-thunder"
            >
              Formats
            </a>
          </nav>
        </div>
      </section>

      {programmes.map((programme, i) => {
        const flip = i % 2 === 1;
        return (
          <Reveal key={programme.slug}>
            <section
              id={programme.slug}
              className={`scroll-mt-20 px-6 py-16 md:py-24 ${flip ? "bg-mist" : ""}`}
            >
              <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2">
                <div className={`relative aspect-[4/5] overflow-hidden bg-carbon ${flip ? "lg:order-2" : ""}`}>
                  <Picture
                    image={programme.image}
                    alt={programme.slug === "skateboarding" ? "Skateboarding" : `${programme.name} skating`}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-5 top-5 font-display text-7xl font-extrabold leading-none text-white/90 drop-shadow">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <SectionLabel index={String(i + 1).padStart(2, "0")}>Discipline</SectionLabel>
                  <h2 className="font-display text-h2 font-extrabold text-carbon">{programme.name}</h2>
                  <p className="mt-2 font-display text-2xl font-bold text-red">{programme.tagline}</p>
                  <p className="mt-5 text-body text-carbon">{programme.audience}</p>
                  <p className="mt-3 text-body text-ash">{programme.description}</p>

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ash">
                        What you practise
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {programme.practises.map((item) => (
                          <li key={item} className="flex gap-3 text-body text-carbon">
                            <span aria-hidden="true" className="mt-2.5 h-[3px] w-4 shrink-0 -skew-x-[20deg] bg-red" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ash">
                          How you move up
                        </h3>
                        <p className="mt-3 text-body text-carbon">{programme.progression}</p>
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ash">
                          Ages
                        </h3>
                        <p className="mt-2 font-display text-3xl font-extrabold text-carbon">{programme.ageRange}</p>
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ash">
                          Available as
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {programme.formats.map((slug) => {
                            const format = FORMATS.find((f) => f.slug === slug);
                            return (
                              <a
                                key={slug}
                                href="#formats"
                                className="border border-carbon px-3 py-1 font-display text-sm font-bold uppercase tracking-[0.08em] text-carbon hover:bg-carbon hover:text-thunder"
                              >
                                {format?.name ?? slug}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href="/centres">Find a centre</Button>
                    <Button href={PROPOSAL_CTA.href} variant="secondary">
                      Bring it to my school
                    </Button>
                    <Button href={SPORT_HREF[programme.slug]} variant="ghost" className="sm:ml-3">
                      {programme.slug === "skateboarding" ? "Skateboarding classes" : `${programme.name} skating classes`}
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        );
      })}

      {/* Levels */}
      <Reveal>
        <section className="bg-carbon px-6 py-16 text-white md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel onDark>Levels</SectionLabel>
            <h2 className="max-w-3xl font-display text-h2 font-extrabold text-white">
              Four levels. You move up on a <span className="text-thunder">skill test.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-body text-white/75">
              Same ladder in every discipline. Ages are a guide, not a gate — a coach decides
              readiness on the floor. New to skates? Read what happens in{" "}
              <Link
                to="/programmes/learn-to-skate"
                className="font-semibold text-white underline decoration-thunder decoration-2 underline-offset-4 hover:text-thunder"
              >
                the beginners' class
              </Link>
              .
            </p>
            <div className="mt-12 grid gap-8 md:grid-cols-4">
              {LEVELS.map((level, index) => (
                <div key={level.name} className="border-t-2 border-red pt-5">
                  <p className="font-display text-sm font-bold tracking-[0.12em] text-red">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-extrabold leading-none text-white">{level.name}</h3>
                  <p className="mt-3 font-display text-lg font-bold text-thunder">
                    Ages {level.age} · {level.duration}
                  </p>
                  <p className="mt-3 text-body text-white/75">{level.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Formats */}
      <Reveal>
        <section id="formats" className="scroll-mt-20 px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel>Formats</SectionLabel>
            <h2 className="max-w-3xl font-display text-h2 font-extrabold text-carbon">
              Four ways to train with Trueno
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FORMATS.map((format, i) => (
                <div key={format.slug} className="group flex flex-col border border-line bg-white hover:border-red">
                  <div className="relative aspect-[4/3] overflow-hidden bg-carbon">
                    <Picture
                      image={format.image}
                      alt={format.name}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 -skew-x-[12deg] bg-red px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
                      <span className="inline-block skew-x-[12deg]">{format.who}</span>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-display text-sm font-bold tracking-[0.12em] text-red">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-extrabold leading-none text-carbon">{format.name}</h3>
                    <p className="mt-3 flex-1 text-body text-ash">{format.body}</p>
                    <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.1em] text-carbon">
                      {format.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-sm text-ash">
              Camp and clinic dates are announced on Instagram and WhatsApp a month ahead. Ask us
              to add you to the list.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Start here"
          heading="Not sure which sport? Start with Learn to Skate."
          body="Every discipline begins on the same four wheels. A coach will see where a child's balance and temperament point within a few sessions."
          primary={{ label: "Find a centre", href: "/centres" }}
          secondary={{ label: "Bring it to my school", href: PROPOSAL_CTA.href }}
          image="ph-learn"
          imageAlt="A child on inline skates learning to balance"
        />
      </Reveal>
    </main>
  );
}
