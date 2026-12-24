import type { Route } from "./+types/schools";
import { Link } from "react-router";
import { PageTitle } from "../components/PageTitle";
import { SectionLabel } from "../components/SectionLabel";
import { Reveal } from "../components/Reveal";
import { Picture } from "../components/Picture";
import { Button } from "../components/Button";
import { EnquiryForm } from "../components/EnquiryForm";
import { getProgrammes, getActiveCentres, STATE_ORDER } from "../lib/content";
import { cityHref } from "../lib/nav";
import { serviceSchema } from "../lib/schema";
import { seo } from "../lib/site";
import mpowerLogo from "../assets/logos/mpower-logo-168.webp";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/schools",
    title: "Skating Programme & Coach for Schools | Trueno Sports",
    description:
      "A skating programme your PE department does not have to run: certified coach, curriculum, skates, safety rules and event entries. Ask for a written proposal.",
    jsonLd: [
      serviceSchema({
        path: "/schools",
        name: "Skating programme for schools",
        serviceType: "School sports programme",
        description:
          "Roller skating coaching on the school campus: coach, level-based curriculum, skates and protective gear, safety protocol, event entries and termly progress reports.",
        areaServed: STATE_ORDER.map((name) => ({ type: "State", name })),
      }),
    ],
  });
}

const TRUENO_PROVIDES = [
  "Certified coaches on your campus, every session",
  "A written, level-based curriculum with skill tests",
  "Session plans per batch and a term calendar",
  "Protective-gear protocol, enforced without exception",
  "Skates and protective gear for every skater, in all four sports",
  "Entry and preparation for district, state and national events",
  "A written progress report to the school each term",
];

const SCHOOL_PROVIDES = [
  "A flat, swept surface — a basketball or volleyball court is ideal",
  "A fixed slot in the timetable or after school",
  "A lockable store for skates and gear",
  "One staff contact for scheduling and parent communication",
  "Permission to speak to parents about sessions and events",
];

const STEPS = [
  { title: "Enquire", body: "Tell us student numbers, available surface and the slot you have in mind." },
  { title: "Site visit", body: "A coach measures the surface, checks safety and confirms batch sizes. No charge." },
  { title: "Proposal", body: "A written programme — sessions per week, coach allocation, equipment list, fees and term dates — within three working days." },
  { title: "Start", body: "Coaching begins. The school gets a written progress report at the end of each term." },
];

const FORMAT_ROWS = [
  {
    format: "In-timetable PE",
    bestFor: "Whole classes, ages 4–12",
    frequency: "1–2 periods a week",
    batch: "Up to 30 per coach",
    needs: "Court, 40-minute slot, gear store",
  },
  {
    format: "After-school batch",
    bestFor: "Keen skaters, any age",
    frequency: "5 evenings a week",
    batch: "30+ per coach",
    needs: "Court, 60–90 minutes, lighting for winter",
  },
  {
    format: "Weekend academy",
    bestFor: "Competitive squads",
    frequency: "Sat and Sun, 2 hours",
    batch: "35+ per coach",
    needs: "Court or track, parent transport",
  },
  {
    format: "Holiday camp",
    bestFor: "Beginners and level jumps",
    frequency: "1–2 weeks, daily",
    batch: "50+ per coach",
    needs: "Court, 2–3 hour mornings",
  },
];

const FAQS = [
  {
    question: "Who are the coaches and how are they verified?",
    answer:
      "Every Trueno coach is certified and registered with the state roller skating association, and most have raced at state or national level. Names, credentials and the coach allocated to your school are listed in the proposal.",
  },
  {
    question: "What is the safety protocol?",
    answer:
      "Helmet, knee, elbow and wrist guards are compulsory for every skater, every session. We inspect the surface before the programme starts and will not coach on one we have not checked. A first-aid kit and a coach trained in first response are at every session. Accident-cover arrangements are set out in the proposal.",
  },
  {
    question: "Who provides the equipment?",
    answer:
      "Trueno provides skates and protective gear for all four sports: speed, artistic, skateboarding and slalom.",
  },
  {
    question: "Will this fit our timetable?",
    answer:
      "Yes. We run in-timetable PE periods, after-school batches, weekend academies and holiday camps. Most schools start with one after-school batch and add a PE period once the first batch is established.",
  },
  {
    question: "Who collects fees from parents?",
    answer:
      "Parents pay Trueno directly through our app, monthly or yearly. The school handles no money and carries no collection burden. Fee levels are set out in the proposal.",
  },
  {
    question: "Do we get updates on student progress?",
    answer:
      "A written progress report goes to the school every term, with each skater's level, attendance and any event entries.",
  },
  {
    question: "Is there a minimum number of students?",
    answer:
      "A batch needs at least 30 skaters to run. Below that a coach cannot be allocated full-time, and the economics do not work for the school or for us.",
  },
  {
    question: "How soon can we start?",
    answer:
      "Enquiry to proposal is typically two weeks including the site visit. Most programmes start at the beginning of the next term; a mid-term start is possible if the surface and slot are ready.",
  },
];

export default function Schools() {
  const programmes = getProgrammes();
  const centres = getActiveCentres();
  const proof = centres.filter((centre) => centre.image).slice(0, 3);

  return (
    <main>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-carbon text-white">
        <Picture
          image="ph-school"
          alt="A group of young skaters training together on a school court"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/60 to-carbon/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-16 pt-32 md:pb-24">
          <PageTitle label="Skating programme for schools" className="text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.95]">
            A roller sports programme your PE department <span className="text-thunder">does not have to run</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/85">
            Trueno brings the coach, the curriculum, the gear rule and the event entries. The
            school brings a surface, a slot and one staff contact. Running at {centres.length}{" "}
            campuses across four states.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#enquiry" onDark>
              Request a proposal
            </Button>
            <Button href="#how" onDark variant="secondary">
              How it works
            </Button>
          </div>
        </div>
      </section>

      <Reveal>
        <section id="how" className="scroll-mt-20 px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="01">The problem we solve</SectionLabel>
            <div className="grid gap-10 lg:grid-cols-2">
              <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[0.95] text-carbon">
                Schools want skating. Running it is the hard part.
              </h2>
              <div className="space-y-4 text-body text-ash">
                <p>
                  Three things stop most schools: no qualified coach on staff, no safety protocol
                  for a wheeled sport, and no route from a school session to an actual
                  competition. Interest is never the problem.
                </p>
                <p>
                  Trueno runs the programme from the first session to the state meet, inside your
                  timetable, with your name on the team sheet. Your PE department keeps doing what
                  it does; we add a sport to it.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-carbon px-6 py-16 text-white md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="02" onDark>
              Who does what
            </SectionLabel>
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-extrabold text-thunder">Trueno brings</h2>
                <ul className="mt-6 space-y-3">
                  {TRUENO_PROVIDES.map((item) => (
                    <li key={item} className="flex gap-3 text-body text-white/85">
                      <span aria-hidden="true" className="mt-2.5 h-[3px] w-4 shrink-0 -skew-x-[20deg] bg-thunder" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-4xl font-extrabold text-white">The school brings</h2>
                <ul className="mt-6 space-y-3">
                  {SCHOOL_PROVIDES.map((item) => (
                    <li key={item} className="flex gap-3 text-body text-white/85">
                      <span aria-hidden="true" className="mt-2.5 h-[3px] w-4 shrink-0 -skew-x-[20deg] bg-red" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-l-4 border-red pl-5 text-sm text-white/70">
                  <p className="font-display text-base font-bold uppercase tracking-[0.1em] text-white">
                    What we do not do
                  </p>
                  <p className="mt-2">
                    We do not promise selection at any level, and we do not run a batch below 30
                    skaters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="03">From enquiry to first session</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Four steps. Two weeks.</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-4">
              {STEPS.map((step, index) => (
                <div key={step.title} className="rule-tick pt-5">
                  <p className="font-display text-5xl font-extrabold leading-none text-red">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-h3 font-bold text-carbon">{step.title}</h3>
                  <p className="mt-2 text-body text-ash">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="04">Formats</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Pick the slot that fits</h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-carbon">
                    {["Format", "Best for", "Frequency", "Batch size", "What it needs"].map((column) => (
                      <th
                        key={column}
                        className="py-3 pr-4 font-display text-sm font-bold uppercase tracking-[0.1em] text-carbon"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FORMAT_ROWS.map((row) => (
                    <tr key={row.format} className="border-b border-line">
                      <td className="py-4 pr-4 font-display text-xl font-bold text-carbon">{row.format}</td>
                      <td className="py-4 pr-4 text-body text-ash">{row.bestFor}</td>
                      <td className="py-4 pr-4 text-body text-ash">{row.frequency}</td>
                      <td className="py-4 pr-4 text-body text-ash">{row.batch}</td>
                      <td className="py-4 pr-4 text-body text-ash">{row.needs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="05">Proof</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">
              {centres.length} campuses. 4 states. <span className="text-red">Since 2015.</span>
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {proof.map((centre) => (
                <div key={centre.id} className="relative aspect-[4/3] overflow-hidden bg-carbon">
                  <Picture
                    image={centre.image!}
                    alt={`Trueno skaters training at ${centre.name}, ${centre.city}`}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-display text-2xl font-bold leading-none text-white">{centre.name}</p>
                    <p className="mt-1 text-sm text-white/75">
                      <Link to={cityHref(centre.city)} className="underline-offset-4 hover:text-thunder hover:underline">
                        {centre.city}, {centre.state}
                      </Link>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/centres" variant="ghost">
                See every campus
              </Button>
            </div>

            <div className="mt-16 flex flex-col items-start gap-6 border border-line bg-mist p-8 sm:flex-row sm:items-center">
              <img src={mpowerLogo} alt="M-Power" width={224} height={168} loading="lazy" className="h-14 w-auto shrink-0 object-contain" />
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-red">
                  Strategic partner
                </p>
                <p className="mt-1 text-body text-ash">
                  M-Power introduces Trueno to schools across Central India and co-hosts the
                  M-Power Roller Skating Championship. If M-Power brought you here, say so in the
                  form.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <SectionLabel index="06">Questions principals ask</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Straight answers</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-2xl font-bold leading-tight text-carbon">
                    {faq.question}
                    <span aria-hidden="true" className="mt-1 shrink-0 text-red transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-body text-ash">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="enquiry" className="scroll-mt-20 px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <SectionLabel index="07">Request a proposal</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Tell us about your school</h2>
            <p className="mt-4 text-body text-ash">
              Takes three minutes. We reply within two working days to fix a site visit, then send
              a written proposal.
            </p>
            <EnquiryForm programmes={programmes} />
          </div>
        </section>
      </Reveal>
    </main>
  );
}
