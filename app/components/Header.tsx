import { useState } from "react";
import { Link } from "react-router";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { NAV_ITEMS, PROPOSAL_CTA, LOGIN_CTA, CONTACT } from "../lib/nav";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-3">
        <Logo className="h-11 w-auto shrink-0" />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="font-display text-[1.0625rem] font-bold uppercase tracking-[0.06em] text-carbon underline-offset-[6px] decoration-red decoration-2 hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap font-sans text-sm font-semibold text-carbon hover:text-red xl:inline"
          >
            {CONTACT.phoneDisplay}
          </a>
          <Button href={LOGIN_CTA.href} variant="secondary" className="whitespace-nowrap">
            {LOGIN_CTA.label}
          </Button>
          <Button href={PROPOSAL_CTA.href} className="whitespace-nowrap">
            {PROPOSAL_CTA.label}
          </Button>
        </div>

        <div className="flex items-center gap-5 lg:hidden">
          <a href={CONTACT.phoneHref} aria-label="Call Trueno Sports" className="text-red">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
            </svg>
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="text-carbon"
          >
            {open ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-7 w-7" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-7 w-7" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-carbon px-6 py-8 text-white lg:hidden" aria-label="Main">
          <div className="flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-bold uppercase text-white"
              >
                {item.label}
              </Link>
            ))}
            <Button href={PROPOSAL_CTA.href} onClick={() => setOpen(false)} className="mt-4 self-start">
              {PROPOSAL_CTA.label}
            </Button>
            <Button href={LOGIN_CTA.href} variant="secondary" onDark onClick={() => setOpen(false)} className="self-start">
              {LOGIN_CTA.label}
            </Button>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm text-white/70"
            >
              WhatsApp {CONTACT.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
