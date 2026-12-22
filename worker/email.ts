import type { Contact, Enquiry, HostEvent } from "../app/lib/schemas";
import { OFFICE_EMAIL, OWNER_EMAIL, STATE_COORDINATOR_EMAIL } from "./config";

const FROM = "Trueno Sports <hola@truenosports.com>";

// What a visitor types is shown as plain text. It can never become a link, a picture or code in the email.
function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim().slice(0, 120);

function teamInbox(state: string): string[] {
  return [...new Set([OWNER_EMAIL, OFFICE_EMAIL, STATE_COORDINATOR_EMAIL[state]].filter(Boolean))];
}

async function sendEmail(
  env: Env,
  payload: { to: string[]; subject: string; html: string; reply_to?: string },
): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: FROM, ...payload }),
  });
  if (!res.ok) {
    throw new Error(`Resend send failed: ${res.status} ${await res.text()}`);
  }
}

// BUILD-SPEC.md §7.3 step 4 — notify the owner, hola@ and the state coordinator.
export async function sendEnquiryNotification(env: Env, enquiry: Enquiry): Promise<void> {
  const to = teamInbox(enquiry.state);

  const html = `
    <h2>New enquiry: ${esc(enquiry.institutionName)}</h2>
    <ul>
      <li><strong>Institution type:</strong> ${esc(enquiry.institutionType)}</li>
      <li><strong>Contact:</strong> ${esc(enquiry.contactName)} (${esc(enquiry.designation)})</li>
      <li><strong>Phone:</strong> ${esc(enquiry.phone)}</li>
      <li><strong>Email:</strong> ${esc(enquiry.email)}</li>
      <li><strong>City / State:</strong> ${esc(enquiry.city)}, ${esc(enquiry.state)}</li>
      <li><strong>Student count:</strong> ${esc(enquiry.studentCount)}</li>
      <li><strong>Surface available:</strong> ${esc(enquiry.surfaceAvailable)}${enquiry.surfaceType ? ` (${esc(enquiry.surfaceType)})` : ""}</li>
      <li><strong>Programme:</strong> ${esc(enquiry.programme)}</li>
      <li><strong>Preferred start:</strong> ${esc(enquiry.preferredStart)}</li>
      ${enquiry.message ? `<li><strong>Message:</strong> ${esc(enquiry.message)}</li>` : ""}
    </ul>
  `;

  await sendEmail(env, { to, subject: `New enquiry: ${oneLine(enquiry.institutionName)}`, html, reply_to: enquiry.email });
}

// BUILD-SPEC.md §7.3 step 5 — auto-reply to the enquirer.
// [TK: PDF not yet supplied] — attach the company profile PDF here once it exists.
export async function sendEnquiryAutoReply(env: Env, enquiry: Enquiry): Promise<void> {
  const html = `
    <p>Hi ${esc(enquiry.contactName)},</p>
    <p>Thanks for reaching out to Trueno Sports about ${esc(enquiry.programme)}. We've received your
    enquiry and someone from our team will get back to you shortly.</p>
    <p>— Trueno Sports</p>
  `;

  await sendEmail(env, {
    to: [enquiry.email],
    subject: "Thanks for your enquiry — Trueno Sports",
    html,
  });
}

// §7.3 "POST /api/host-event — same pattern, different fields and sheet tab."
export async function sendHostEventNotification(env: Env, hostEvent: HostEvent): Promise<void> {
  const to = teamInbox(hostEvent.state);

  const html = `
    <h2>New host-event request: ${esc(hostEvent.organisation)}</h2>
    <ul>
      <li><strong>Contact:</strong> ${esc(hostEvent.organiserName)}</li>
      <li><strong>Phone:</strong> ${esc(hostEvent.phone)}</li>
      <li><strong>Email:</strong> ${esc(hostEvent.email)}</li>
      <li><strong>City / State:</strong> ${esc(hostEvent.city)}, ${esc(hostEvent.state)}</li>
      <li><strong>Event type:</strong> ${esc(hostEvent.eventType)}</li>
      <li><strong>Preferred date:</strong> ${esc(hostEvent.preferredDate)}</li>
      <li><strong>Expected participants:</strong> ${esc(hostEvent.expectedParticipants)}</li>
      ${hostEvent.message ? `<li><strong>Message:</strong> ${esc(hostEvent.message)}</li>` : ""}
    </ul>
  `;

  await sendEmail(env, {
    to,
    subject: `New host-event request: ${oneLine(hostEvent.organisation)}`,
    html,
    reply_to: hostEvent.email,
  });
}

// The short "Write to us" form on /contact. Replying to this email answers the visitor.
export async function sendContactNotification(env: Env, contact: Contact): Promise<void> {
  const html = `
    <h2>New message from ${esc(contact.name)}</h2>
    <ul>
      ${contact.institution ? `<li><strong>School or organisation:</strong> ${esc(contact.institution)}</li>` : ""}
      <li><strong>Phone:</strong> ${esc(contact.phone)}</li>
      <li><strong>Email:</strong> ${esc(contact.email)}</li>
      <li><strong>State:</strong> ${esc(contact.state)}</li>
    </ul>
    <p style="white-space:pre-line">${esc(contact.message)}</p>
  `;

  await sendEmail(env, {
    to: teamInbox(contact.state),
    subject: `New website message: ${oneLine(contact.name)}`,
    html,
    reply_to: contact.email,
  });
}
