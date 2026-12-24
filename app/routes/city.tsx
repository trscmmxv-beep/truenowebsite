import { data, Link } from "react-router";
import type { Route } from "./+types/city";
import { Button } from "../components/Button";
import { CentreCard } from "../components/CentreCard";
import { CTABand } from "../components/CTABand";
import { IntroBand } from "../components/IntroBand";
import { Reveal } from "../components/Reveal";
import { Questions, SplitSections } from "../components/Sections";
import { getActiveCentres } from "../lib/content";
import { CONTACT, PROPOSAL_CTA } from "../lib/nav";
import { NOT_FOUND_META } from "../lib/not-found";
import { getCityPages } from "../lib/pages.server";
import { breadcrumbSchema, centreSchema } from "../lib/schema";
import { seo } from "../lib/site";

export function loader({ params }: Route.LoaderArgs) {
  const pages = getCityPages();
  const page = pages.find((entry) => entry.slug === params.city);
  if (!page) throw data(null, { status: 404 });
  const centres = getActiveCentres();
  return {
    page,
    centres: centres.filter((centre) => centre.city === page.city),
    others: page.nearby.flatMap((slug) => {
      const other = pages.find((entry) => entry.slug === slug);
      if (!other) return [];
      const there = centres.filter((centre) => centre.city === other.city);
      return [
        {
          href: `/skating-classes/${slug}`,
          city: other.city,
          state: other.state,
          places: there.map((centre) => ({ name: centre.name, timings: centre.timings })),
        },
      ];
    }),
  };
}

function crumbsFor(page: { slug: string; city: string }) {
  return [
    { label: "Home", href: "/" },
    { label: "Centres", href: "/centres" },
    { label: page.city, href: `/skating-classes/${page.slug}` },
  ];
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return NOT_FOUND_META;
  const { page, centres } = loaderData;
  const path = `/skating-classes/${page.slug}`;
  return seo({
    path,
    title: page.title,
    description: page.description,
    jsonLd: [breadcrumbSchema(crumbsFor(page)), ...centres.map((centre) => centreSchema(centre, path))],
  });
}

const GOOD_TO_KNOW = [
  { title: "Age", body: "The first level is for age 4 and up." },
  { title: "Gear", body: "Helmet, knee pads, elbow pads and wrist guards, in every session." },
  { title: "Fee", body: "Paid monthly or yearly in our app. Ask on WhatsApp for the current fee." },
];

export default function City({ loaderData }: Route.ComponentProps) {
  const { page, centres, others } = loaderData;
  const whatsapp = `${CONTACT.whatsappHref}?text=${encodeURIComponent(`Hi Trueno, I'd like to know more about skating classes in ${page.city}.`)}`;

  return (
    <main>
      <IntroBand crumbs={crumbsFor(page)} label={page.label} headline={page.headline} intro={page.intro}>
        <Button href={whatsapp} external onDark>
          Ask on WhatsApp
        </Button>
        <Button href="#timings" onDark variant="secondary">
          See timings
        </Button>
      </IntroBand>

      <Reveal>
        <section id="timings" className="scroll-mt-20 px-6 py-12 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">
              {centres.length === 1 ? "Centre and timings" : "Centres and timings"}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {centres.map((centre) => (
                <CentreCard key={centre.id} centre={centre} heading="h3" linkCity={false} />
              ))}
              <dl
                className={`grid content-center gap-6 bg-mist p-6 md:p-8 ${
                  centres.length === 1 ? "lg:col-span-2" : "sm:col-span-2 lg:col-span-1"
                }`}
              >
                {GOOD_TO_KNOW.map((item) => (
                  <div key={item.title} className="border-l-4 border-thunder pl-4">
                    <dt className="font-display text-2xl font-bold leading-none text-carbon">{item.title}</dt>
                    <dd className="mt-1 text-body text-ash">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="px-6 pb-16 md:pb-24">
        <SplitSections sections={page.sections} />
      </section>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">Questions from parents</h2>
            <div className="mt-8">
              <Questions questions={page.questions} />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">Other Trueno cities</h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <li key={other.href} className="border-t-2 border-red pt-4">
                  <Link
                    to={other.href}
                    className="font-display text-3xl font-extrabold leading-none text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red"
                  >
                    {other.city}
                  </Link>
                  <ul className="mt-3 space-y-1 text-sm text-ash">
                    {other.places.map((place) => (
                      <li key={place.name}>
                        {place.name}
                        {place.timings ? `: ${place.timings}` : ""}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-body text-ash">
              <Link to="/centres" className="font-semibold text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red">
                All centres and timings
              </Link>
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="For schools"
          heading={`Skating at your school in ${page.city}`}
          body="A Trueno coach, a written plan and the safety rules come to your campus. You bring a flat court and an evening or timetable slot."
          primary={{ label: "Request a proposal", href: PROPOSAL_CTA.href }}
          secondary={{ label: "How it works", href: "/schools" }}
          image="ph-about"
        />
      </Reveal>
    </main>
  );
}
