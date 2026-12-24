import { Link } from "react-router";
import type { Route } from "./+types/sports-management";
import { Button } from "../components/Button";
import { CTABand } from "../components/CTABand";
import { IntroBand } from "../components/IntroBand";
import { Reveal } from "../components/Reveal";
import { Questions, SplitSections } from "../components/Sections";
import { getActiveCentres, STATE_ORDER } from "../lib/content";
import { CONTACT, PROPOSAL_CTA } from "../lib/nav";
import { breadcrumbSchema, serviceSchema } from "../lib/schema";
import { seo } from "../lib/site";
import type { Section } from "../lib/page-schemas";

const PATH = "/sports-management";
const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Sports management", href: PATH },
];

const SERVICES = [
  {
    title: "Sports programmes for schools",
    body: "Skating inside the timetable or after school. We bring the coach, the lesson plan, the safety rules and the event entries.",
    href: "/schools",
    link: "How it works for schools",
  },
  {
    title: "Running an academy on your campus",
    body: "Evening batches open to your people and to families from outside. We handle coaching, enrolment and fees. You keep the ground and one contact person.",
    href: "/centres",
    link: "Where we do this today",
  },
  {
    title: "Event management",
    body: "Skating championships and school meets from start to finish: categories, officials, timing, results, medals and photos.",
    href: "/events#host",
    link: "Host an event",
  },
  {
    title: "Camps and clinics",
    body: "Holiday camps of one to two weeks, and clinics of seven to ten days on one skill. Speed, artistic, skateboarding or slalom.",
    href: "/programmes#formats",
    link: "All formats",
  },
];

export function meta({}: Route.MetaArgs) {
  return seo({
    path: PATH,
    title: "Sports Management Company in Chhattisgarh | Trueno Sports",
    description:
      "Trueno Sports Management, Durg: we set up and run skating programmes, academies, camps and championships for schools, institutes and townships.",
    jsonLd: [
      breadcrumbSchema(CRUMBS),
      ...SERVICES.map((service) => ({
        ...serviceSchema({
          path: PATH,
          name: service.title,
          serviceType: service.title,
          description: service.body,
          areaServed: STATE_ORDER.map((name) => ({ type: "State" as const, name })),
        }),
        "@id": `https://truenosports.com${PATH}#${service.title.toLowerCase().replace(/[^a-z]+/g, "-")}`,
      })),
    ],
  });
}

const SECTIONS: Section[] = [
  {
    heading: "What makes it easy for the host",
    blocks: [
      {
        type: "list",
        items: [
          "Parents pay Trueno directly in our app, monthly or yearly. You handle no money.",
          "A coach checks the surface before the first session. If it is not safe, we say so.",
          "Every batch follows a written plan, and children move up on skill tests.",
          "Schools get a written progress report every term.",
          "One contact person on your side is enough.",
        ],
      },
    ],
  },
  {
    heading: "Who we work with",
    blocks: [
      {
        type: "p",
        text: "Schools such as Khalsa Public School in Durg and Riverdale World School in three cities, an institute, IIT Bhilai, and a residential township, NSPCL in Bhilai. M-Power is our strategic partner and co-hosts the M-Power Roller Skating Championship.",
      },
    ],
  },
  {
    heading: "Our field is roller sports",
    blocks: [
      {
        type: "p",
        text: "Speed skating, artistic skating, skateboarding and slalom are what we know, so they are what we offer. Founder Anurag Bhandari is an international speed skater and a technical official of the Roller Skating Federation of India. [More about the team](/about).",
      },
    ],
  },
];

const QUESTIONS = [
  {
    question: "What does a sports management company do for a school?",
    answer:
      "It runs a sport that the school cannot staff itself. In our case that means the coach, the plan, the safety rules, the fee collection and the entries for competitions. The school gives the ground, a slot and a contact person.",
  },
  {
    question: "How many participants do you need?",
    answer: "A regular batch starts with thirty skaters. For events, tell us what you expect and we plan around it.",
  },
  {
    question: "Is Trueno a registered company?",
    answer: `Yes. ${CONTACT.legalName}, CIN ${CONTACT.cin}, incorporated on 24 May 2022, with its registered office in Durg.`,
  },
  {
    question: "Where do you work?",
    answer:
      "In Chhattisgarh, Madhya Pradesh, Maharashtra and Odisha. For [Mumbai](/skating-classes/mumbai) and other cities without a centre, schools can invite us.",
  },
];

export default function SportsManagement() {
  const centres = getActiveCentres();

  return (
    <main>
      <IntroBand
        crumbs={CRUMBS}
        label="Sports management company in Chhattisgarh"
        headline="You have the ground. {We run the sport.}"
        intro={`${CONTACT.legalName} is a company from Durg. We set up and run roller sports for schools, institutes, townships and event hosts, today at ${centres.length} centres in four states.`}
      >
        <Button href={PROPOSAL_CTA.href} onDark>
          Request a proposal
        </Button>
        <Button href="/events#host" onDark variant="secondary">
          Host an event
        </Button>
      </IntroBand>

      <Reveal>
        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">What we take care of</h2>
            <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <div key={service.title} className="rule-tick pt-5">
                  <h3 className="font-display text-3xl font-extrabold leading-none text-carbon">{service.title}</h3>
                  <p className="mt-3 text-body text-ash">{service.body}</p>
                  <Link
                    to={service.href}
                    className="mt-4 inline-block font-semibold text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red"
                  >
                    {service.link}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <section className="px-6 pb-16 md:pb-24">
        <SplitSections sections={SECTIONS} />
      </section>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">Questions from hosts</h2>
            <div className="mt-8">
              <Questions questions={QUESTIONS} />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Work with us"
          heading="Tell us about your ground"
          body="A few lines are enough: the place, the surface, the number of people. We reply within two working days."
          primary={{ label: "Request a proposal", href: PROPOSAL_CTA.href }}
          secondary={{ label: "Talk to us", href: "/contact" }}
          image="ph-clinic"
        />
      </Reveal>
    </main>
  );
}
