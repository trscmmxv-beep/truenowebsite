import type { Route } from "./+types/privacy";
import { Reveal } from "../components/Reveal";
import { seo } from "../lib/site";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/privacy",
    title: "Privacy Policy | Trueno Sports",
    description:
      "What personal data Trueno Sports collects on this website, why, who can see it, how children's information is protected, and how to have data deleted.",
  });
}

export default function Privacy() {
  return (
    <main>
      <Reveal>
        <section className="px-6 py-16 md:py-24 pb-[88px]">
          <div className="mx-auto max-w-[800px]">
            <h1 className="font-display text-h1 font-extrabold text-carbon">
              Privacy Policy
            </h1>
            <p className="mt-6 text-sm text-ash">Last updated: December 2026.</p>

            <div className="mt-10 space-y-10">
              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">1. Who we are</h2>
                <p className="mt-3 text-body text-ash">
                  This website is operated by Trueno Sports Management Private Limited
                  ("Trueno", "we", "us"), a company incorporated in India (CIN
                  U92410CT2022PTC013244), with its registered office at House No. 176, Gayatri
                  Mandir, Ward No. 25, Santrabadi, Durg, Chhattisgarh. This policy explains what
                  personal data we collect through this website, why, and what you can do about
                  it.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  2. Information we collect
                </h2>
                <p className="mt-3 text-body text-ash">
                  We collect information you give us directly through our enquiry, contact and
                  host-an-event forms: name, institution or organisation, designation, phone
                  number, email address, city and state, and any message you choose to add. We
                  also collect standard technical information — pages visited, device and browser
                  type, and approximate location — through cookies and analytics tools.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  3. How we use this information
                </h2>
                <p className="mt-3 text-body text-ash">
                  We use the information you submit to respond to enquiries, arrange site visits,
                  prepare written programme proposals, manage events, and communicate with
                  schools and parents about sessions, camps and competitions. We use technical
                  and analytics information to understand how the site is used and to improve it.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  4. Children's information
                </h2>
                <p className="mt-3 text-body text-ash">
                  Trueno coaches children. Our website forms are intended to be completed by a
                  parent, guardian or school representative on behalf of a child, not by a child
                  directly. We do not knowingly collect personal data from a child through this
                  website without the involvement of a parent, guardian or school.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  5. Sharing of information
                </h2>
                <p className="mt-3 text-body text-ash">
                  We do not sell your information. Enquiry and form data is stored in a Google
                  Sheet accessible to Trueno staff, and notification emails are sent through our
                  email provider. The website itself is hosted on Cloudflare. We share information
                  with these providers only to operate the site and deliver our services, and with
                  the relevant state coordinator where your enquiry concerns a specific state.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  6. Cookies and analytics
                </h2>
                <p className="mt-3 text-body text-ash">
                  This site uses Google Analytics, loaded through Google Tag Manager, to count
                  visits and to see which pages and contact buttons are used. It sets cookies for
                  this purpose. Advertising functions are switched off, and we do not send names,
                  phone numbers or form messages to Google Analytics. You can disable cookies in
                  your browser settings; the site keeps working without them.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">7. Data retention</h2>
                <p className="mt-3 text-body text-ash">
                  We retain enquiry and form submissions for as long as reasonably necessary to
                  respond to them and maintain our business records, and delete or anonymise data
                  on request where we are not required by law to keep it.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">8. Your rights</h2>
                <p className="mt-3 text-body text-ash">
                  You can ask us what information we hold about you, ask us to correct it, or ask
                  us to delete it, by writing to{" "}
                  <a href="mailto:hola@truenosports.com" className="font-semibold text-carbon hover:text-ash">
                    hola@truenosports.com
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">9. Security</h2>
                <p className="mt-3 text-body text-ash">
                  We take reasonable technical and organisational measures to protect the
                  information you share with us, but no method of transmission or storage over
                  the internet is completely secure.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">10. Grievance officer</h2>
                <p className="mt-3 text-body text-ash">
                  In accordance with the Information Technology Act, 2000 and rules made under it,
                  the contact for grievances regarding this policy is the Grievance Officer, Trueno
                  Sports Management Private Limited, House No. 176, Gayatri Mandir, Ward No. 25,
                  Santrabadi, Durg, Chhattisgarh — hola@truenosports.com.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  11. Changes to this policy
                </h2>
                <p className="mt-3 text-body text-ash">
                  We may update this policy from time to time. The "Last updated" date above shows
                  when it was last revised.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">
                  12. Governing law
                </h2>
                <p className="mt-3 text-body text-ash">
                  This policy is governed by the laws of India. Courts at Durg, Chhattisgarh have
                  exclusive jurisdiction over any dispute arising from it.
                </p>
              </div>

              <div>
                <h2 className="font-display text-h3 font-bold text-carbon">13. Contact us</h2>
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
