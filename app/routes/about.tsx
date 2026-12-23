import type { Route } from "./+types/about";
import { Reveal } from "../components/Reveal";
import { Picture } from "../components/Picture";
import { PageTitle } from "../components/PageTitle";
import { SectionLabel } from "../components/SectionLabel";
import { CTABand } from "../components/CTABand";
import { getActiveCentres } from "../lib/content";
import { PROPOSAL_CTA, CONTACT } from "../lib/nav";
import { personSchema } from "../lib/schema";
import { seo } from "../lib/site";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/about",
    title: "About Trueno Sports | Skating Coaches from Durg Since 2015",
    description:
      "Trueno Sports Management from Durg, Chhattisgarh: founder and coach Anurag Bhandari, the coaching team, our story since 2015, and the company details.",
    jsonLd: [
      personSchema(
        {
          name: LEADERSHIP[0].name,
          role: LEADERSHIP[0].role,
          image: "/images/coaches-anurag-bhandari-800.jpg",
          knowsAbout: ["Speed skating", "Roller skating coaching", "Technical officiating in speed skating"],
        },
        "anurag-bhandari",
      ),
    ],
  });
}

const VALUES = [
  { title: "Helmet first", body: "Safety is a rule, not a reminder. No gear, no session." },
  { title: "Skills in order", body: "Stop before you sprint. Fall before you jump. Every level earned on a test." },
  { title: "A start line for everyone", body: "Every skater gets entered into an event at their level. Competing is part of training." },
  { title: "Coaches who skated", body: "We hire people who have stood on a start line and know what the nerves feel like." },
  { title: "Straight with parents", body: "Progress reports say what a child can do today, not what we hope they will do." },
  { title: "Central India first", body: "Durg, Raipur, Balaghat, Sambalpur. Talent is everywhere; coaching has not been. We change that." },
];

const LEADERSHIP = [
  {
    name: "Anurag Bhandari",
    role: "Founder and head coach",
    bio: "International speed skater. RSFI Speed Technical Official and Chhattisgarh certified coach. Roller Skating Federation of India technical official since 2017; Chairman, Speed Technical Committee, Chhattisgarh. Started the Trueno club in Durg in 2015 and has coached every national-selected Trueno skater since.",
    initials: "AB",
    image: "coaches-anurag-bhandari",
  },
];

const COACHES = [
  { name: "Sumit Chourasiya", discipline: "Speed", image: "coaches-sumit-chourasiya" },
  { name: "Shreshtha Das", discipline: "Speed", image: "coaches-shreshtha-das" },
  { name: "Indra Kumar Sahu", discipline: "Speed", image: "coaches-indra-kumar-sahu" },
  { name: "Sanmay Swain", discipline: "Speed", image: undefined },
  { name: "Devyani Asrani", discipline: "Artistic", image: "coaches-devyani-asrani" },
  { name: "Kamran Ahmed", discipline: "Skateboarding", image: "coaches-kamran-ahmed" },
];

export default function About() {
  const centres = getActiveCentres();

  const details = [
    { label: "Legal name", value: CONTACT.legalName },
    { label: "Brand", value: "Trueno Sports" },
    { label: "CIN", value: CONTACT.cin },
    { label: "Incorporated", value: "24 May 2022, RoC Chhattisgarh" },
    { label: "Registered office", value: CONTACT.address },
    {
      label: "Affiliation",
      value: "Chhattisgarh Roller Skating Association",
      logo: "/school-logos/crsa.webp",
    },
  ];

  return (
    <main>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-carbon text-white">
        <Picture
          image="ph-about"
          alt="Young skaters in helmets leaning through a bend on a blue skating track"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/60 to-carbon/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-16 pt-32 md:pb-24">
          <PageTitle label="About Trueno Sports, Durg">
            Trueno means <span className="text-thunder">thunder.</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/85">
            A roller sports company from Durg, Chhattisgarh. We build skating programmes in
            schools, run open academies, deliver camps and clinics, and organise championships —
            in speed, artistic, skateboarding and slalom.
          </p>
        </div>
      </section>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2">
            <div>
              <SectionLabel index="01">The story</SectionLabel>
              <h2 className="font-display text-h2 font-extrabold text-carbon">
                Ten years. Four states. One rule book.
              </h2>
            </div>
            <div className="space-y-5 text-body text-ash">
              <p>
                It started in 2015 as a skating club in Durg with a simple aim: teach children in
                Central India to skate properly, and give the ones who took to it somewhere to go
                next. The club put skaters through district and state meets and into national
                selection, and schools across four states began asking whether the same programme
                could run on their campus.
              </p>
              <p>
                Trueno Sports Management Private Limited was incorporated in May 2022 to do that
                work at scale. Today Trueno coaches at {centres.length} campuses across
                Chhattisgarh, Madhya Pradesh, Maharashtra and Odisha, has trained more than 1,200
                skaters, and has put 68 of them into national selection.
              </p>
              <p>
                The coaching has not changed since the first session on a school court in Durg:
                helmet on, skills in order, a start line at the end of it.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-carbon px-6 py-16 text-white md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="02" onDark>
              Mission
            </SectionLabel>
            <p className="max-w-4xl font-display text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[0.98] text-white">
              Make roller sports a <span className="text-thunder">properly coached</span> sport in
              every school and town in Central India — and give every skater who wants one a{" "}
              <span className="text-thunder">start line.</span>
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="03">What we stand for</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Six things we do not bend on</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {VALUES.map((value, index) => (
                <div key={value.title} className="rule-tick pt-5">
                  <p className="font-display text-sm font-bold tracking-[0.12em] text-red">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-h3 font-bold text-carbon">{value.title}</h3>
                  <p className="mt-2 text-body text-ash">{value.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="04">Leadership</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Run by people who raced</h2>
            <div className="mt-10 grid gap-6">
              {LEADERSHIP.map((person) => (
                <div
                  key={person.name}
                  id={person.name.toLowerCase().replace(/ /g, "-")}
                  className="flex scroll-mt-24 flex-col gap-6 border border-line bg-white p-6 sm:flex-row"
                >
                  <div className="relative h-72 w-full shrink-0 overflow-hidden bg-carbon sm:h-56 sm:w-56">
                    <Picture
                      image={person.image}
                      alt={`${person.name}, ${person.role}`}
                      sizes="(min-width: 640px) 224px, 100vw"
                      className="h-full w-full object-cover object-[45%_20%]"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-3xl font-extrabold leading-none text-carbon">{person.name}</h3>
                    <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-red">
                      {person.role}
                    </p>
                    <p className="mt-3 text-body text-ash">{person.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-16 font-display text-h3 font-bold text-carbon">Senior coaches</h3>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              {COACHES.map((coach) => (
                <div key={coach.name} className="border border-line bg-white hover:border-red">
                  <div className="relative aspect-square overflow-hidden bg-carbon">
                    {coach.image ? (
                      <Picture
                        image={coach.image}
                        alt={`${coach.name}, ${coach.discipline} coach`}
                        sizes="(min-width: 1200px) 390px, (min-width: 768px) 33vw, 50vw"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center font-display text-7xl font-extrabold text-thunder"
                      >
                        {coach.name
                          .split(" ")
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-display text-xl font-bold leading-none text-carbon sm:text-2xl">{coach.name}</p>
                    <p className="mt-1 text-sm text-ash">{coach.discipline}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-ash">
              All coaches are certified and registered with the state roller skating association.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index="05">Company</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">On the record</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {details.map((detail) => (
                <div key={detail.label} className="border-t border-line pt-3">
                  <dt className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ash">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 flex items-center gap-4 text-body text-carbon">
                    {"logo" in detail && detail.logo && (
                      <img
                        src={detail.logo}
                        alt=""
                        loading="lazy"
                        className="h-16 w-16 shrink-0 object-contain"
                      />
                    )}
                    <span>{detail.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Work with us"
          heading="A school, a parent, a partner — there is a door for you."
          primary={{ label: "Request a proposal", href: PROPOSAL_CTA.href }}
          secondary={{ label: "Find a centre", href: "/centres" }}
          image="ph-events"
          imageAlt="Skaters mid-race"
        />
      </Reveal>
    </main>
  );
}
