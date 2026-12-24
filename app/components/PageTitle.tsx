import type { ReactNode } from "react";

// The page's one <h1>: the small label with the red slash says what the page is
// about in plain words, the big line below is the brand's own voice. Looks the
// same as SectionLabel + headline, but both parts are read as one heading.
export function PageTitle({
  label,
  children,
  className = "text-h1",
  onDark = true,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <h1>
      <span className="mb-5 flex items-center gap-3">
        <span aria-hidden="true" className="h-[3px] w-10 shrink-0 -skew-x-[20deg] bg-red" />
        <span
          className={`font-sans text-eyebrow font-semibold uppercase tracking-[0.14em] ${
            onDark ? "text-white/70" : "text-ash"
          }`}
        >
          {label}
        </span>
      </span>
      <span className="sr-only">: </span>
      <span
        className={`block max-w-4xl font-display font-extrabold ${className} ${onDark ? "text-white" : "text-carbon"}`}
      >
        {children}
      </span>
    </h1>
  );
}
