import { Button } from "./Button";
import { Picture } from "./Picture";

type Cta = { label: string; href: string };

// Full-bleed photo, headline stacked bottom-left, red tag for the brand line.
// Short mobile headline so the headline + one line + button fit the first screen.
export function Hero({
  eyebrow,
  kicker,
  heading,
  body,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
}: {
  eyebrow: string;
  kicker?: string;
  heading: string;
  body: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative flex min-h-[88svh] items-end overflow-hidden bg-carbon text-white">
      <Picture
        image={image}
        alt={imageAlt}
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Darker at the bottom where the type sits; the top of the photo stays readable. */}
      <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/55 to-carbon/10" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-24 pt-40">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-block -skew-x-[12deg] bg-red px-3 py-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-white">
              <span className="inline-block skew-x-[12deg]">{eyebrow}</span>
            </span>
            {kicker && (
              <span className="font-display text-xl font-bold text-thunder sm:text-2xl">{kicker}</span>
            )}
          </div>
          <h1 className="mt-5 font-display text-h1 font-extrabold text-white">{heading}</h1>
          <p className="mt-6 max-w-xl text-body text-white/85">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={primaryCta.href} onDark variant="primary">
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} onDark variant="secondary">
              {secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
