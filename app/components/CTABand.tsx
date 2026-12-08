import { Button } from "./Button";
import { Picture } from "./Picture";

type Cta = { label: string; href: string };

// Dark band with a photo behind it. Up to two actions: schools and parents each get a door.
export function CTABand({
  eyebrow,
  heading,
  body,
  primary,
  secondary,
  image,
  imageAlt,
  className = "",
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  primary: Cta;
  secondary?: Cta;
  image?: string;
  imageAlt?: string;
  className?: string;
}) {
  return (
    <section className={`relative overflow-hidden bg-carbon px-6 py-20 md:py-28 ${className}`}>
      {image && (
        <Picture
          image={image}
          alt={imageAlt ?? ""}
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/70 to-transparent" />
      <div className="relative z-10 mx-auto max-w-[1200px]">
        {eyebrow && (
          <p className="mb-4 inline-block -skew-x-[12deg] bg-red px-3 py-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-white">
            <span className="inline-block skew-x-[12deg]">{eyebrow}</span>
          </p>
        )}
        <h2 className="max-w-3xl font-display text-h2 font-extrabold text-white">{heading}</h2>
        {body && <p className="mt-5 max-w-xl text-body text-white/80">{body}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={primary.href} onDark variant="primary">
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} onDark variant="secondary">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
