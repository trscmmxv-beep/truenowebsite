import type { ReactNode } from "react";

// Square card, hairline border. Hover: border turns red, no shadow, no lift.
export function Card({
  children,
  className = "",
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={`border border-line bg-white transition-colors duration-200 hover:border-red ${
        padded ? "p-6" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
