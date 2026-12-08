import { Link } from "react-router";
import crest from "../assets/logos/trueno-crest.png";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <Link to="/" className="flex items-center" aria-label="Trueno Sports — home">
      <img src={crest} alt="Trueno Sports" className={className} />
    </Link>
  );
}
