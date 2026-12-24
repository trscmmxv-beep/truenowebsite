import { Link } from "react-router";
import { Picture } from "./Picture";
import { hasImage } from "../lib/content";
import { CONTACT, cityHref } from "../lib/nav";
import type { Centre } from "../lib/schemas";

const TYPE_LABEL = {
  school: "School campus",
  institute: "Institute campus",
  community: "Community venue",
  centre: "Trueno centre",
} as const;

// One training ground: photo or crest, name, sports, timings, who can join.
// Used on /centres and on every city page.
export function CentreCard({
  centre,
  heading: Heading = "h2",
  linkCity = true,
}: {
  centre: Centre;
  heading?: "h2" | "h3";
  /** false on the city's own page, where the link would lead nowhere new. */
  linkCity?: boolean;
}) {
  return (
    <article id={centre.id} className="flex scroll-mt-24 flex-col border border-line bg-white hover:border-red">
      <div className="relative aspect-[16/10] overflow-hidden bg-carbon">
        {hasImage(centre.image) ? (
          <Picture
            image={centre.image}
            alt={`Skating training at ${centre.name}, ${centre.city}`}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
        ) : centre.logo ? (
          // No session photo yet: the institution's crest on white, never an empty box.
          <div className="flex h-full w-full items-center justify-center bg-white p-8">
            <img
              src={centre.logo}
              alt={`${centre.name} logo`}
              loading="lazy"
              className="max-h-full max-w-[60%] object-contain"
            />
          </div>
        ) : (
          // No photo or logo yet: a typographic tile in the brand colours, never an empty box.
          <div className="flex h-full w-full items-end bg-carbon p-5">
            <span className="font-display text-[5rem] font-extrabold leading-none text-thunder/90">
              {centre.name
                .split(" ")
                .filter((w) => /^[A-Z]/.test(w))
                .map((w) => w[0])
                .slice(0, 3)
                .join("")}
            </span>
          </div>
        )}
        {hasImage(centre.image) && centre.logo && (
          <img
            src={centre.logo}
            alt={`${centre.name} logo`}
            loading="lazy"
            className="absolute bottom-4 right-4 h-16 w-16 bg-white object-contain p-1.5"
          />
        )}
        <span className="absolute left-4 top-4 -skew-x-[12deg] bg-red px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
          <span className="inline-block skew-x-[12deg]">{centre.state}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="font-display text-3xl font-extrabold leading-none text-carbon">{centre.name}</Heading>
        <p className="mt-1 text-body text-ash">
          {linkCity ? (
            <Link
              to={cityHref(centre.city)}
              className="underline decoration-line decoration-2 underline-offset-4 hover:text-red hover:decoration-red"
            >
              {centre.city}
            </Link>
          ) : (
            centre.city
          )}{" "}
          · {TYPE_LABEL[centre.type]}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ash">Sports</dt>
            <dd className="mt-1 font-semibold text-carbon">{centre.sports.join(", ")}</dd>
          </div>
          <div>
            <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ash">Timings</dt>
            <dd className="mt-1 font-semibold text-carbon">{centre.timings ?? "On request"}</dd>
          </div>
          <div className="col-span-2">
            <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ash">Open to</dt>
            <dd className="mt-1 font-semibold text-carbon">
              {centre.openTo === "both" ? "Students of the campus and outside skaters" : "Students of the campus"}
            </dd>
          </div>
        </dl>
        <a
          href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(`Hi Trueno, I'd like to enrol at ${centre.name}, ${centre.city}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex self-start font-display text-base font-bold uppercase tracking-[0.08em] text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red"
        >
          Enquire on WhatsApp →
        </a>
      </div>
    </article>
  );
}
