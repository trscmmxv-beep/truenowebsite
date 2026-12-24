import { Link } from "react-router";
import { Picture } from "./Picture";
import { SPORT_HREF } from "../lib/nav";
import type { Programme } from "../lib/schemas";

// Photo-first discipline card. Index in red, name in thunder on hover, one line of copy.
export function SportCard({
  programme,
  index,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
}: {
  programme: Programme;
  index: number;
  sizes?: string;
}) {
  return (
    <Link
      to={SPORT_HREF[programme.slug] ?? `/programmes#${programme.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden bg-carbon text-white"
    >
      <Picture
        image={programme.image}
        alt={programme.slug === "skateboarding" ? "Skateboarding" : `${programme.name} skating`}
        sizes={sizes}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-carbon/95 via-carbon/30 to-transparent" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
        <span className="font-display text-sm font-bold tracking-[0.12em] text-red">
          {String(index).padStart(2, "0")}
        </span>
        <span className="h-[3px] w-10 -skew-x-[20deg] bg-red" aria-hidden="true" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="break-words font-display text-[clamp(2rem,2.6vw,2.75rem)] font-extrabold leading-none text-white transition-colors group-hover:text-thunder">
          {programme.name}
        </h3>
        <p className="mt-2 text-sm text-white/80">{programme.tagline}</p>
        <p className="mt-3 font-display text-sm font-bold uppercase tracking-[0.1em] text-thunder">
          Ages {programme.ageRange} →
        </p>
      </div>
    </Link>
  );
}
