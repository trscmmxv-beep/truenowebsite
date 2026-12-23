import { Link } from "react-router";
import { Button } from "./Button";
import { PageTitle } from "./PageTitle";
import { CITY_LINKS } from "../lib/nav";

/** Shown for every address that does not exist (status 404) or is gone for good (410). */
export function NotFound() {
  return (
    <main>
      <section className="bg-carbon px-6 pt-16 pb-16 text-white md:pt-24 md:pb-24">
        <div className="mx-auto max-w-[1200px]">
          <PageTitle label="Page not found">
            Wrong <span className="text-thunder">turn.</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/80">
            This page does not exist, or it has moved. These pages will help you on.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/centres" onDark>
              Centres and timings
            </Button>
            <Button href="/programmes" onDark variant="secondary">
              Sports
            </Button>
            <Button href="/contact" onDark variant="secondary">
              Contact
            </Button>
          </div>
          <p className="mt-12 text-sm text-white/70">Skating classes in</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-body">
            {CITY_LINKS.map((city) => (
              <li key={city.href}>
                <Link to={city.href} className="inline-block py-1 underline decoration-white/30 underline-offset-4 hover:text-thunder">
                  {city.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
