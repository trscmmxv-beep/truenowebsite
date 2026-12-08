import type { ReactNode } from "react";

// Section marker: red slash + uppercase label, optional two-digit index.
// The red is the crest's third colour — it is used for marks like this, never for buttons.
export function SectionLabel({
  children,
  index,
  onDark = false,
  className = "",
}: {
  children: ReactNode;
  index?: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-5 flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="h-[3px] w-10 shrink-0 -skew-x-[20deg] bg-red" />
      {index && (
        <span className="font-display text-sm font-bold tracking-[0.1em] text-red">{index}</span>
      )}
      <span
        className={`font-sans text-eyebrow font-semibold uppercase tracking-[0.14em] ${
          onDark ? "text-white/70" : "text-ash"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
