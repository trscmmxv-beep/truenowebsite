import { Link } from "react-router";
import { Logo } from "./Logo";
import {
  NAV_ITEMS,
  SOCIAL_LINKS,
  CONTACT,
  CITY_LINKS,
  MORE_LINKS,
  REGION_LINKS,
  SPORT_LINKS,
} from "../lib/nav";

const LINK_GROUPS = [
  { title: "Skating classes in", links: [...CITY_LINKS, ...REGION_LINKS], wide: true },
  { title: "Sports", links: SPORT_LINKS, wide: false },
  { title: "More", links: MORE_LINKS, wide: false },
];

export function Footer() {
  return (
    <footer className="bg-carbon px-6 pt-16 pb-28 text-white md:pb-16">
      <div className="mx-auto max-w-[1200px]">
        <p aria-hidden="true" className="font-display text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-[0.9] text-white/10">
          Born to roll
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-[1200px] gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-white/70">
            Trueno Sports coaches speed, artistic, skateboarding and slalom skating at 14 centres
            across Chhattisgarh, Madhya Pradesh, Maharashtra and Odisha. Since 2015.
          </p>
        </div>

        <nav className="flex flex-col gap-3 md:col-span-1" aria-label="Footer">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="font-display text-lg font-bold uppercase tracking-[0.06em] text-white/85 hover:text-thunder"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3 text-sm text-white/80 md:col-span-1">
          <p>{CONTACT.address}</p>
          <a href={`mailto:${CONTACT.email}`} className="hover:text-thunder">
            {CONTACT.email}
          </a>
          <a href={CONTACT.phoneHref} className="hover:text-thunder">
            {CONTACT.phoneDisplay}
          </a>
          <p className="text-white/50">{CONTACT.hours}</p>
        </div>

        <div className="flex flex-col gap-4 text-sm text-white/80 md:col-span-1">
          <div className="flex flex-col gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-lg font-bold uppercase tracking-[0.06em] hover:text-thunder"
              >
                {social.label}
              </a>
            ))}
          </div>
          <p className="text-white/60">Strategic partner: M-Power</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-thunder">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-thunder">
              Terms
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-[1200px] gap-8 border-t border-white/10 pt-6 text-sm md:grid-cols-4">
        {LINK_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title} className={group.wide ? "md:col-span-2" : ""}>
            <p className="text-white/60">{group.title}</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="inline-block py-1 text-white/85 hover:text-thunder">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-[1200px] flex-col gap-1 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:justify-between">
        <p>
          {CONTACT.legalName} · CIN {CONTACT.cin}
        </p>
        <p>© {new Date().getFullYear()} Trueno Sports. All rights reserved.</p>
      </div>
    </footer>
  );
}
