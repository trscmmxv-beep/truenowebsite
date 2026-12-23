import { Link } from "react-router";
import crest from "../assets/logos/trueno-crest-144.webp";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <Link to="/" className="flex items-center" aria-label="Trueno Sports — home">
      <img src={crest} alt="Trueno Sports" width={144} height={144} className={className} />
    </Link>
  );
}
