import { data, Link } from "react-router";
import type { Route } from "./+types/guide";
import { CTABand } from "../components/CTABand";
import { IntroBand } from "../components/IntroBand";
import { ArticleSections, Questions } from "../components/Sections";
import { PROPOSAL_CTA } from "../lib/nav";
import { NOT_FOUND_META } from "../lib/not-found";
import { getGuides } from "../lib/pages.server";
import { articleSchema, breadcrumbSchema } from "../lib/schema";
import { seo } from "../lib/site";

export function loader({ params }: Route.LoaderArgs) {
  const guide = getGuides().find((entry) => entry.slug === params.guide);
  if (!guide) throw data(null, { status: 404 });
  return { guide };
}

function crumbsFor(guide: { slug: string; name: string }) {
  return [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: guide.name, href: `/guides/${guide.slug}` },
  ];
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return NOT_FOUND_META;
  const { guide } = loaderData;
  const path = `/guides/${guide.slug}`;
  return seo({
    path,
    title: guide.title,
    description: guide.description,
    type: "article",
    published: guide.published,
    modified: guide.updated,
    jsonLd: [
      breadcrumbSchema(crumbsFor(guide)),
      articleSchema({
        path,
        title: guide.name,
        description: guide.description,
        published: guide.published,
        modified: guide.updated,
      }),
    ],
  });
}

function longDate(day: string) {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const linkClass =
  "font-semibold text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red";

export default function GuidePage({ loaderData }: Route.ComponentProps) {
  const { guide } = loaderData;
  return (
    <main>
      <article>
        <IntroBand crumbs={crumbsFor(guide)} label={guide.label} headline={guide.headline} intro={guide.intro} />
        <div className="px-6 py-12 md:py-20">
          <div className="mx-auto max-w-[800px]">
            <p className="text-sm text-ash">
              Trueno Sports. Updated <time dateTime={guide.updated}>{longDate(guide.updated)}</time>.
            </p>
            <div className="mt-10">
              <ArticleSections sections={guide.sections} />
            </div>

            <h2 className="mt-16 font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[0.98] text-carbon">
              Short answers
            </h2>
            <div className="mt-6">
              <Questions questions={guide.questions} />
            </div>

            <div className="mt-16 grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">Read on</h2>
                <ul className="mt-4 space-y-3 text-body">
                  {guide.related.map((item) => (
                    <li key={item.href}>
                      <Link to={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">Sources</h2>
                <ul className="mt-4 space-y-3 text-sm text-ash">
                  {guide.sources.map((source) => (
                    <li key={source.href}>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-line decoration-2 underline-offset-4 hover:text-red"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>
      <CTABand
        eyebrow="Ready to try?"
        heading="Find an evening batch near you"
        primary={{ label: "Centres and timings", href: "/centres" }}
        secondary={{ label: "Bring it to my school", href: PROPOSAL_CTA.href }}
        image="ph-clinic"
      />
    </main>
  );
}
