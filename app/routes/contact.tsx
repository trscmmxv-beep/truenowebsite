import type { Route } from "./+types/contact";
import { Reveal } from "../components/Reveal";
import { ContactForm } from "../components/ContactForm";
import { PageTitle } from "../components/PageTitle";
import { SectionLabel } from "../components/SectionLabel";
import { SOCIAL_LINKS, CONTACT } from "../lib/nav";
import { officeSchema } from "../lib/schema";
import { seo } from "../lib/site";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/contact",
    title: "Contact Trueno Sports, Durg: Phone, WhatsApp, Address",
    description:
      "Call or WhatsApp Trueno Sports on +91 93264 79137. Office in Santrabadi, Durg, Chhattisgarh, open Monday to Saturday, 10 am to 7 pm. Map and contact form.",
    jsonLd: [officeSchema],
  });
}

const CHANNELS = [
  {
    label: "WhatsApp",
    value: CONTACT.phoneDisplay,
    href: CONTACT.whatsappHref,
    note: "Fastest. Replies within office hours.",
    external: true,
  },
  {
    label: "Call",
    value: CONTACT.phoneDisplay,
    href: CONTACT.phoneHref,
    note: CONTACT.hours,
    external: false,
  },
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    note: "For proposals, documents and anything long.",
    external: false,
  },
];

export default function Contact() {
  return (
    <main>
      <section className="bg-carbon px-6 pt-16 pb-12 text-white md:pt-24 md:pb-16">
        <div className="mx-auto max-w-[1200px]">
          <PageTitle label="Contact Trueno Sports, Durg">
            Talk to a <span className="text-thunder">coach.</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/80">
            Not a call centre. The number below is answered by someone who skates.
          </p>
        </div>
      </section>

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="grid gap-3">
                {CHANNELS.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group border border-line p-5 hover:border-red"
                  >
                    <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-red">
                      {channel.label}
                    </p>
                    <p className="mt-1 break-all font-display text-2xl font-extrabold leading-none text-carbon group-hover:text-red sm:text-3xl">
                      {channel.value}
                    </p>
                    <p className="mt-2 text-sm text-ash">{channel.note}</p>
                  </a>
                ))}
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ash">
                  Registered office
                </p>
                <p className="mt-2 text-body text-carbon">{CONTACT.address}</p>
                <p className="mt-1 text-sm text-ash">{CONTACT.hours}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Trueno Sports on ${social.label}`}
                    className="border-2 border-carbon px-4 py-2 font-display text-lg font-bold uppercase tracking-[0.06em] text-carbon hover:bg-carbon hover:text-thunder"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <SectionLabel>Write to us</SectionLabel>
              <h2 className="font-display text-h2 font-extrabold text-carbon">Short form. Real reply.</h2>
              <p className="mt-3 text-body text-ash">
                We reply within two working days. Schools looking for a programme should use the{" "}
                <a href="/schools#enquiry" className="font-semibold text-carbon underline decoration-red decoration-2 underline-offset-4">
                  proposal form
                </a>{" "}
                instead — it asks the questions we need to quote.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel>Find us</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Durg, Chhattisgarh</h2>
            <div className="mt-8 overflow-hidden border border-line">
              <iframe
                title="Trueno Sports — Durg office"
                src="https://maps.google.com/maps?q=21.1960797,81.2864476&z=17&output=embed"
                className="h-96 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=21.1960797,81.2864476"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-display text-base font-bold uppercase tracking-[0.08em] text-carbon underline decoration-red decoration-2 underline-offset-4 hover:text-red"
            >
              Get directions →
            </a>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
