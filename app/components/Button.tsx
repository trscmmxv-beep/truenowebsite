import type { ReactNode } from "react";
import { Link } from "react-router";

type Variant = "primary" | "secondary" | "ghost";

// Square corners, condensed uppercase label — matches the display type.
const base =
  "inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-[1.0625rem] font-bold uppercase tracking-[0.06em] transition-colors duration-200 border-2";

const light: Record<Variant, string> = {
  primary: "bg-thunder text-carbon border-thunder hover:bg-carbon hover:border-carbon hover:text-thunder",
  secondary: "bg-transparent text-carbon border-carbon hover:bg-carbon hover:text-thunder",
  ghost: "bg-transparent text-carbon border-transparent underline decoration-red decoration-2 underline-offset-4 hover:text-red px-0",
};

const dark: Record<Variant, string> = {
  primary: light.primary,
  secondary: "bg-transparent text-white border-white hover:bg-white hover:text-carbon",
  ghost: "bg-transparent text-white border-transparent underline decoration-thunder decoration-2 underline-offset-4 hover:text-thunder px-0",
};

type Props = {
  variant?: Variant;
  onDark?: boolean;
  href?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({
  variant = "primary",
  onDark = false,
  href,
  external = false,
  className = "",
  children,
  onClick,
  type = "button",
  disabled = false,
}: Props) {
  const classes = `${base} ${(onDark ? dark : light)[variant]} ${
    disabled ? "cursor-not-allowed opacity-50" : ""
  } ${className}`;

  if (href && external) {
    return (
      <a href={href} className={classes} onClick={onClick} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link to={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
