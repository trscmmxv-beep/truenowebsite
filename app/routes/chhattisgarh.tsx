import { Link } from "react-router";
import type { Route } from "./+types/chhattisgarh";
import { Button } from "../components/Button";
import { CTABand } from "../components/CTABand";
import { IntroBand } from "../components/IntroBand";
import { Reveal } from "../components/Reveal";
import { Questions } from "../components/Sections";
import { getActiveCentres } from "../lib/content";
import { cityHref, CONTACT, PROPOSAL_CTA } from "../lib/nav";
import { getDivisions } from "../lib/pages.server";
import { breadcrumbSchema } from "../lib/schema";
import { seo } from "../lib/site";

const PATH = "/skating-classes/chhattisgarh";
const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Centres", href: "/centres" },
  { label: "Chhattisgarh", href: PATH },
];

export function loader() {
  const centres = getActiveCentres().filter((centre) => centre.state === "Chhattisgarh");
  const cities = [...new Set(centres.map((centre) => centre.city))].map((city) => ({
    city,
    centres: centres
      .filter((centre) => centre.city === city)
      .map(({ id, name, timings, sports }) => ({ id, name, timings, sports })),
  }));
  const label = new Map(cities.map(({ city }) => [city.toLowerCase(), city]));
  const link = (slug: string) => ({ href: cityHref(slug), label: label.get(slug) ?? slug });
  return {
    cities,
    centreCount: centres.length,
    divisions: getDivisions().map((division) => ({
      name: division.division,
      districts: division.districts.map((district) => ({
        name: district.name,
        here: (district.cities ?? []).map(link),
        near: (district.next ?? []).map(link),
      })),
    })),
  };
}

export function meta({}: Route.MetaArgs) {
  return seo({
    path: PATH,
    title: "Skating Classes in Chhattisgarh by District | Trueno Sports",
    description:
      "Roller skating classes in Durg, Bhilai, Raipur, Rajnandgaon, Mahasamund, Dhamtari and Kanker, and all 33 districts: where a centre is and how to start one.",
    jsonLd: [breadcrumbSchema(CRUMBS)],
  });
}

const QUESTIONS = [
  {
    question: "Are there skating classes in Bilaspur, Korba, Raigarh or Ambikapur?",
    answer:
      "Not from Trueno yet. We have no centre in Bilaspur or Surguja division. A school there can invite us: one flat court, one evening slot and thirty skaters are enough for a batch.",
  },
  {
    question: "What about Jagdalpur?",
    answer:
      "Our only centre in Bastar division is in [Kanker](/skating-classes/kanker). For an evening class that is too far from Jagdalpur, so the way there is a batch at a local school.",
  },
  {
    question: "Which sports can I learn in Chhattisgarh?",
    answer:
      "Speed skating at all our centres, and slalom at Khalsa Public School in [Durg](/skating-classes/durg). Artistic skating and skateboarding have a weekly batch in [Raipur](/skating-classes/raipur) and come to other cities as clinics or holiday camps.",
  },
  {
    question: "Who organises state championships?",
    answer:
      "The Chhattisgarh Roller Skating Association, to which Trueno is affiliated. Our guide explains [how a skater gets from a school meet to the nationals](/guides/skating-competitions-india).",
  },
];

const linkClass =
  "font-semibold text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red";

export default function Chhattisgarh({ loaderData }: Route.ComponentProps) {
  const { cities, centreCount, divisions } = loaderData;
  const districtCount = divisions.reduce((sum, division) => sum + division.districts.length, 0);
  const whatsapp = `${CONTACT.whatsappHref}?text=${encodeURIComponent("Hi Trueno, is there a skating class near me in Chhattisgarh? I live in ")}`;

  return (
    <main>
      <IntroBand
        crumbs={CRUMBS}
        label="Roller skating classes in Chhattisgarh"
        headline={`${centreCount} centres. {${districtCount} districts.}`}
        intro={`Trueno trains in ${cities.length} cities of Chhattisgarh. This page lists every district of the state, so you can see at once whether there is a centre near you, and what to do if there is none.`}
      >
        <Button href="#districts" onDark>
          Find my district
        </Button>
        <Button href={whatsapp} external onDark variant="secondary">
          Ask on WhatsApp
        </Button>
      </IntroBand>

      <Reveal>
        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">Cities with a centre</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {cities.map(({ city, centres }) => (
                <li key={city} className="border-t-2 border-red pt-4">
                  <Link
                    to={cityHref(city)}
                    className="font-display text-3xl font-extrabold leading-none text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red"
                  >
                    {city}
                  </Link>
                  <ul className="mt-3 space-y-2 text-sm text-ash">
                    {centres.map((centre) => (
                      <li key={centre.id}>
                        <span className="block font-semibold text-carbon">{centre.name}</span>
                        {centre.timings}. {centre.sports.join(", ")}.
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      <section id="districts" className="scroll-mt-20 bg-mist px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-h2 font-extrabold text-carbon">All {districtCount} districts</h2>
          <p className="mt-5 max-w-2xl text-body text-ash">
            “Next door” means that the district has a common border with one where we train.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => (
              <div key={division.name}>
                <h3 className="font-display text-h3 font-bold text-carbon">{division.name}</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {division.districts.map((district) => (
                    <li key={district.name} className="py-3 text-sm text-ash">
                      <span className="block text-body font-semibold text-carbon">{district.name}</span>
                      {district.here.length > 0 ? (
                        <>
                          Trueno centre in{" "}
                          {district.here.map((city, i) => (
                            <span key={city.href}>
                              {i > 0 && " and "}
                              <Link to={city.href} className={linkClass}>
                                {city.label}
                              </Link>
                            </span>
                          ))}
                        </>
                      ) : district.near.length > 0 ? (
                        <>
                          No centre yet. Next door:{" "}
                          {district.near.map((city, i) => (
                            <span key={city.href}>
                              {i > 0 && ", "}
                              <Link to={city.href} className="underline decoration-line decoration-2 underline-offset-4 hover:text-red">
                                {city.label}
                              </Link>
                            </span>
                          ))}
                        </>
                      ) : (
                        "No centre yet"
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="max-w-3xl font-display text-h2 font-extrabold text-carbon">
              No centre in your district? It takes three things
            </h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                { title: "A flat court", body: "A basketball or volleyball court is ideal. It has to be flat and swept. A coach checks it before anything starts." },
                { title: "A slot", body: "An hour in the evening on weekdays, or periods inside the school timetable." },
                { title: "Thirty skaters", body: "That is the smallest batch that keeps a coach on site. They can come from several schools." },
              ].map((item, i) => (
                <li key={item.title} className="rule-tick pt-5">
                  <p className="font-display text-5xl font-extrabold leading-none text-red">{i + 1}</p>
                  <h3 className="mt-3 font-display text-h3 font-bold text-carbon">{item.title}</h3>
                  <p className="mt-2 text-body text-ash">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">Questions from across the state</h2>
            <div className="mt-8">
              <Questions questions={QUESTIONS} />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Start a centre"
          heading="Your district. Our coach."
          body="Principals, parent groups and sports facilities: tell us where you are, how many children want to skate and what ground you have."
          primary={{ label: "Request a proposal", href: PROPOSAL_CTA.href }}
          secondary={{ label: "Talk to us", href: "/contact" }}
          image="ph-about"
        />
      </Reveal>
    </main>
  );
}
