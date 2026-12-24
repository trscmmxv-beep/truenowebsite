import type { Route } from "./+types/terms";
import { Reveal } from "../components/Reveal";
import { seo } from "../lib/site";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/terms",
    title: "Terms and Conditions | Trueno Sports",
    description:
      "Terms for using the Trueno Sports website, enquiries, programmes and events. Trueno Sports Management Private Limited, Durg, Chhattisgarh.",
  });
}

export default function Terms() {
  return (
    <main>
      <Reveal>
        <section className="px-6 py-16 md:py-24 pb-[88px]">
          <div className="mx-auto max-w-[800px]">
            <h1 className="font-display text-h1 font-extrabold text-carbon">
              Terms and Conditions
            </h1>
            <p className="mt-6 text-sm text-ash">Last updated: November 2026.</p>

            <div className="mt-10 space-y-10">
              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  1. Acceptance of these terms
                </h2>
                <p className="mt-3 text-body text-ash">
                  By using this website, you agree to these terms. If you do not agree, please do
                  not use the site.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  2. About Trueno Sports
                </h2>
                <p className="mt-3 text-body text-ash">
                  This website is operated by Trueno Sports Management Private Limited, a company
                  incorporated in India (CIN U92410CT2022PTC013244), with its registered office at
                  House No. 176, Gayatri Mandir, Ward No. 25, Santrabadi, Durg, Chhattisgarh.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">3. Our services</h2>
                <p className="mt-3 text-body text-ash">
                  Trueno provides roller sports coaching delivered in schools and at its own
                  centres, along with camps, clinics and competitions. The details of a specific
                  programme — sessions, fees, equipment and term dates — are set out in a written
                  proposal agreed separately with the school, institution or parent concerned, not
                  by this website.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  4. Enquiries and proposals
                </h2>
                <p className="mt-3 text-body text-ash">
                  Submitting an enquiry, contact or host-an-event form on this website does not by
                  itself create a contract between you and Trueno. A programme or event begins
                  only once both parties agree a written proposal.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  5. No guarantee of selection
                </h2>
                <p className="mt-3 text-body text-ash">
                  Trueno does not guarantee selection to any district, state or national level.
                  Selection is decided by the relevant sports federation, not by Trueno. Our role
                  is preparation, entry and race-day support.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  6. Safety and assumption of risk
                </h2>
                <p className="mt-3 text-body text-ash">
                  Roller sports carry an inherent risk of injury. Protective gear — helmet, knee,
                  elbow and wrist guards — is compulsory for every skater, every session. By
                  enrolling a skater in a Trueno programme, a parent or guardian acknowledges this
                  risk and confirms the skater will use the required protective gear at all times.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  7. Fees and payment
                </h2>
                <p className="mt-3 text-body text-ash">
                  Fees, invoicing and refund terms for a specific programme or event are set out in
                  the written proposal for that programme or event. Term fees are payable in advance;
                  a skater who withdraws in the first two days of a term receives a full refund of
                  that term's fee, and no refund is due after that point except where Trueno cancels
                  the programme.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  8. Intellectual property
                </h2>
                <p className="mt-3 text-body text-ash">
                  The text, photographs, logos and other content on this website belong to Trueno
                  Sports Management Private Limited or its licensors and may not be copied or
                  reused without written permission.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">9. Acceptable use</h2>
                <p className="mt-3 text-body text-ash">
                  You agree not to misuse this website — including attempting to access it by
                  unauthorised means, submitting false information through its forms, or using it
                  to transmit unlawful content.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  10. Limitation of liability
                </h2>
                <p className="mt-3 text-body text-ash">
                  To the extent permitted by law, Trueno is not liable for indirect or
                  consequential loss arising from use of this website. Nothing in these terms
                  limits liability that cannot be limited under Indian law.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  11. Termination
                </h2>
                <p className="mt-3 text-body text-ash">
                  Trueno may suspend or end a programme or event where safety, non-payment or a
                  material breach of an agreed proposal requires it, as set out in that proposal.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  12. Governing law and jurisdiction
                </h2>
                <p className="mt-3 text-body text-ash">
                  These terms are governed by the laws of India. Courts at Durg, Chhattisgarh have
                  exclusive jurisdiction over any dispute arising from them.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  13. Changes to these terms
                </h2>
                <p className="mt-3 text-body text-ash">
                  We may update these terms from time to time. The "Last updated" date above shows
                  when they were last revised.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">14. Contact us</h2>
                <p className="mt-3 text-body text-ash">
                  Trueno Sports Management Private Limited, House No. 176, Gayatri Mandir, Ward
                  No. 25, Santrabadi, Durg, Chhattisgarh.{" "}
                  <a href="mailto:hola@truenosports.com" className="font-semibold text-carbon hover:text-ash">
                    hola@truenosports.com
                  </a>{" "}
                  ·{" "}
                  <a href="tel:+919326479137" className="font-semibold text-carbon hover:text-ash">
                    +91 93264 79137
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
