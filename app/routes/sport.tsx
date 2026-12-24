import { data, Link } from "react-router";
import type { Route } from "./+types/sport";
import { Button } from "../components/Button";
import { CTABand } from "../components/CTABand";
import { IntroBand } from "../components/IntroBand";
import { Picture } from "../components/Picture";
import { Reveal } from "../components/Reveal";
import { Questions, SplitSections } from "../components/Sections";
import { getActiveCentres, getProgrammes, STATE_ORDER } from "../lib/content";
import { cityHref, CONTACT, PROPOSAL_CTA } from "../lib/nav";
import { NOT_FOUND_META } from "../lib/not-found";
import { getSportPages } from "../lib/pages.server";
import { breadcrumbSchema, serviceSchema } from "../lib/schema";
import { seo } from "../lib/site";

export function loader({ params }: Route.LoaderArgs) {
  const page = getSportPages().find((entry) => entry.slug === params.sport);
  if (!page) throw data(null, { status: 404 });
  const programme = page.programme ? getProgrammes().find((entry) => entry.slug === page.programme) : undefined;
  // Learn to skate runs wherever Trueno trains; a sport runs only where the centre lists it.
  const centres = getActiveCentres().filter((centre) => !page.sport || centre.sports.includes(page.sport));
  return {
    page,
    programme: programme && {
      practises: programme.practises,
      progression: programme.progression,
      ageRange: programme.ageRange,
    },
    centres: centres.map(({ id, name, city, state, timings }) => ({ id, name, city, state, timings })),
  };
}

function crumbsFor(page: { slug: string; name: string }) {
  return [
    { label: "Home", href: "/" },
    { label: "Sports", href: "/programmes" },
    { label: page.name, href: `/programmes/${page.slug}` },
  ];
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return NOT_FOUND_META;
  const { page, centres } = loaderData;
  const path = `/programmes/${page.slug}`;
  const cities = [...new Set(centres.map((centre) => centre.city))];
  return seo({
    path,
    title: page.title,
    description: page.description,
    jsonLd: [
      breadcrumbSchema(crumbsFor(page)),
      serviceSchema({
        path,
        name: page.name,
        serviceType: page.serviceType,
        description: page.intro,
        areaServed:
          cities.length > 0
            ? cities.map((name) => ({ type: "City" as const, name }))
            : STATE_ORDER.map((name) => ({ type: "State" as const, name })),
      }),
    ],
  });
}

const label = "font-display text-sm font-bold uppercase tracking-[0.14em] text-ash";

export default function Sport({ loaderData }: Route.ComponentProps) {
  const { page, programme, centres } = loaderData;
  const whatsapp = `${CONTACT.whatsappHref}?text=${encodeURIComponent(`Hi Trueno, I have a question about ${page.name.toLowerCase()}.`)}`;
  const states = STATE_ORDER.map((state) => ({
    state,
    centres: centres.filter((centre) => centre.state === state),
  })).filter((group) => group.centres.length > 0);

  return (
    <main>
      <IntroBand crumbs={crumbsFor(page)} label={page.label} headline={page.headline} intro={page.intro}>
        {centres.length > 0 && (
          <Button href="#where" onDark>
            Places and timings
          </Button>
        )}
        <Button href={whatsapp} external onDark variant={centres.length > 0 ? "secondary" : "primary"}>
          Ask on WhatsApp
        </Button>
      </IntroBand>

      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden bg-carbon">
            <Picture
              image={page.image}
              alt={page.imageAlt}
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          {programme ? (
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className={label}>What you practise</h2>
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
                  <h2 className={label}>Ages</h2>
                  <p className="mt-2 font-display text-3xl font-extrabold text-carbon">{programme.ageRange}</p>
                </div>
                <div>
                  <h2 className={label}>How you move up</h2>
                  <p className="mt-3 text-body text-carbon">{programme.progression}</p>
                </div>
              </div>
            </div>
          ) : (
            <dl className="grid gap-6">
              {[
                { term: "Age", detail: "3 and up" },
                { term: "Time", detail: "3 to 4 months" },
                { term: "Goal", detail: "Move and stop without help" },
              ].map((item) => (
                <div key={item.term} className="border-l-4 border-thunder pl-5">
                  <dt className={label}>{item.term}</dt>
                  <dd className="mt-1 font-display text-3xl font-extrabold leading-none text-carbon">{item.detail}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="px-6 pb-16 md:pb-24">
        <SplitSections sections={page.sections} />
      </section>

      {centres.length > 0 && (
        <Reveal>
          <section id="where" className="scroll-mt-20 bg-carbon px-6 py-16 text-white md:py-24">
            <div className="mx-auto max-w-[1200px]">
              <h2 className="font-display text-h2 font-extrabold text-white">
                Where and <span className="text-thunder">when</span>
              </h2>
              <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                {states.map((group) => (
                  <div key={group.state} className="border-t-2 border-red pt-5">
                    <h3 className="font-display text-2xl font-bold text-white">{group.state}</h3>
                    <ul className="mt-4 space-y-4 text-sm text-white/75">
                      {group.centres.map((centre) => (
                        <li key={centre.id}>
                          <Link
                            to={cityHref(centre.city)}
                            className="text-body font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-thunder"
                          >
                            {centre.city}
                          </Link>
                          <span className="block">{centre.name}</span>
                          <span className="block">{centre.timings}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <h2 className="font-display text-h2 font-extrabold text-carbon">Questions and answers</h2>
            <div className="mt-8">
              <Questions questions={page.questions} />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <CTABand
          eyebrow="Start here"
          heading="Find your centre. Or bring us to your school."
          primary={{ label: "Find a centre", href: "/centres" }}
          secondary={{ label: "Bring it to my school", href: PROPOSAL_CTA.href }}
          image="ph-clinic"
        />
      </Reveal>
    </main>
  );
}
