import type { Contact, Enquiry, HostEvent } from "../app/lib/schemas";
import { OWNER_EMAIL } from "./config";

const FROM = { name: "Trueno website", email: "hola@truenosports.com" };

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

// Cloudflare Email Service. Free, because it writes only to the owner's confirmed address.
async function sendToOwner(env: Env, mail: { subject: string; html: string; replyTo: string }): Promise<void> {
  await env.EMAIL.send({ from: FROM, to: OWNER_EMAIL, ...mail });
}

// From the school form. Replying to the email answers the school.
export async function sendEnquiryNotification(env: Env, enquiry: Enquiry): Promise<void> {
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

  await sendToOwner(env, { subject: `New enquiry: ${oneLine(enquiry.institutionName)}`, html, replyTo: enquiry.email });
}

// §7.3 "POST /api/host-event — same pattern, different fields and sheet tab."
export async function sendHostEventNotification(env: Env, hostEvent: HostEvent): Promise<void> {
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

  await sendToOwner(env, {
    subject: `New host-event request: ${oneLine(hostEvent.organisation)}`,
    html,
    replyTo: hostEvent.email,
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

  await sendToOwner(env, {
    subject: `New website message: ${oneLine(contact.name)}`,
    html,
    replyTo: contact.email,
  });
}
