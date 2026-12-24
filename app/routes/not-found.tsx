import { data } from "react-router";
import type { Route } from "./+types/not-found";
import { NotFound } from "../components/NotFound";
import { NOT_FOUND_META } from "../lib/not-found";

// Catches every address no other route knows. Real 404 status, but with menu and footer.
export function loader() {
  return data(null, { status: 404 });
}

export function meta({}: Route.MetaArgs) {
  return NOT_FOUND_META;
}

export default function NotFoundRoute() {
  return <NotFound />;
}
