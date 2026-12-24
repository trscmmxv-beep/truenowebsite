import type { Route } from "./+types/mumbai";
import { Button } from "../components/Button";
import { CTABand } from "../components/CTABand";
import { IntroBand } from "../components/IntroBand";
import { Reveal } from "../components/Reveal";
import { Questions, SplitSections } from "../components/Sections";
import { getActiveCentres } from "../lib/content";
import { CONTACT, PROPOSAL_CTA } from "../lib/nav";
import { breadcrumbSchema, serviceSchema } from "../lib/schema";
import { seo } from "../lib/site";
import type { Section } from "../lib/page-schemas";

// Trueno has no public centre in Mumbai. This page says so in the first sentence and
// speaks to schools, colleges and housing societies that can invite a programme.
const PATH = "/skating-classes/mumbai";
const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Centres", href: "/centres" },
  { label: "Mumbai", href: PATH },
];

export function meta({}: Route.MetaArgs) {
  return seo({
    path: PATH,
    title: "Skating Programme for Schools in Mumbai | Trueno Sports",
    description:
      "Bring a skating coach to your school, college or society in Mumbai and Maharashtra: camps and regular batches by Trueno. No public Mumbai centre yet.",
    jsonLd: [
      breadcrumbSchema(CRUMBS),
      serviceSchema({
        path: PATH,
        name: "Skating programme for schools and societies in Mumbai",
        serviceType: "School skating programme",
        description:
          "Skating camps and regular coached batches on the campus of a school, college or housing society in Mumbai and Maharashtra, on invitation.",
        areaServed: [
          { type: "City", name: "Mumbai" },
          { type: "State", name: "Maharashtra" },
        ],
      }),
    ],
  });
}

const SECTIONS: Section[] = [
  {
    heading: "Who can invite us",
    blocks: [
      {
        type: "list",
        items: [
          "Schools that want skating in the timetable, after school or in the holidays",
          "Colleges and institutes with a court that is free in the evening",
          "Housing societies and clubs with a flat, clean surface away from traffic",
        ],
      },
      { type: "p", text: "A batch needs about thirty skaters. They can come from several buildings or schools." },
    ],
  },
  {
    heading: "What we bring, what you bring",
    blocks: [
      {
        type: "table",
        head: ["Topic", "Trueno", "You"],
        rows: [
          ["Coaching", "A certified coach and a written plan with skill tests", "One contact person"],
          ["Place", "A check of the surface before we start", "A flat, swept court and a fixed slot"],
          ["Gear", "Skates and protective gear for school programmes", "A store that can be locked"],
          ["Safety", "Helmet and guards for every skater, every time", "Support when a child comes without gear"],
        ],
      },
    ],
  },
  {
    heading: "How it goes",
    blocks: [
      {
        type: "steps",
        items: [
          { title: "Tell us the basics", body: "Area, number of children, what kind of court, and the time you have in mind. [The school form](/schools#enquiry) asks for exactly that." },
          { title: "We answer honestly", body: "Mumbai is a long way from our home in Durg. We tell you whether we can serve your area, and from when." },
          { title: "Look at the ground, then a written proposal", body: "Sessions per week, coach, equipment, fees and dates. You decide after that." },
        ],
      },
    ],
  },
  {
    heading: "Speed, artistic or skateboarding?",
    blocks: [
      {
        type: "p",
        text: "All three can be taught as a camp. Most schools start with [the first level](/programmes/learn-to-skate) and add [speed skating](/programmes/speed-skating) or [skateboarding](/programmes/skateboarding) later.",
      },
    ],
  },
  {
    heading: "Our centre in Maharashtra",
    blocks: [
      {
        type: "p",
        text: "Our public batch in Maharashtra is in [Gondia](/skating-classes/gondia), at Riverdale World School, Monday to Friday, 6:30 to 7:30 pm. Schools in Nagpur, Pune, Thane or Navi Mumbai can invite us in the same way as schools in Mumbai.",
      },
    ],
  },
];

const QUESTIONS = [
  {
    question: "I am a parent in Mumbai. Can my child join a Trueno class?",
    answer:
      "Not today. We have no public class in Mumbai. Ask your child's school or your housing society to invite us. Thirty interested children are enough to start talking.",
  },
  {
    question: "Do you run holiday camps in Mumbai?",
    answer:
      "On invitation. A camp lasts one to two weeks and needs a court, two to three hours in the morning and enough children. Write to us early, so that a coach can be planned.",
  },
  {
    question: "What does a programme cost?",
    answer:
      "It depends on the number of children and sessions, so we put the fee in the written proposal. Parents pay Trueno directly in our app. The school handles no money.",
  },
];

export default function Mumbai() {
  const centres = getActiveCentres();
  const states = new Set(centres.map((centre) => centre.state)).size;
  const whatsapp = `${CONTACT.whatsappHref}?text=${encodeURIComponent("Hi Trueno, we would like a skating programme in Mumbai. Our area is ")}`;

  return (
    <main>
      <IntroBand
        crumbs={CRUMBS}
        label="Skating programme for schools in Mumbai and Maharashtra"
        headline="Invite us {to Mumbai.}"
        intro={`Trueno has no public skating centre in Mumbai yet. What we can do is bring a coached programme to your school, college or society: a holiday camp or a regular batch. We run skating at ${centres.length} centres in ${states} states and have been coaching since 2015.`}
      >
        <Button href={PROPOSAL_CTA.href} onDark>
          Request a proposal
        </Button>
        <Button href={whatsapp} external onDark variant="secondary">
          Ask on WhatsApp
        </Button>
      </IntroBand>

      <section className="px-6 py-12 md:py-20">
        <SplitSections sections={SECTIONS} />
      </section>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">Questions from Mumbai</h2>
            <div className="mt-8">
              <Questions questions={QUESTIONS} />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Mumbai and Maharashtra"
          heading="Thirty children and a flat court. That is a start."
          primary={{ label: "Request a proposal", href: PROPOSAL_CTA.href }}
          secondary={{ label: "What schools get", href: "/schools" }}
          image="ph-about"
        />
      </Reveal>
    </main>
  );
}
