import type { Enquiry, HostEvent } from "../app/lib/schemas";
import { STATE_COORDINATOR_EMAIL } from "./config";

const FROM = "Trueno Sports <hola@truenosports.com>";

async function sendEmail(
  env: Env,
  payload: { to: string[]; subject: string; html: string },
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

// BUILD-SPEC.md §7.3 step 4 — notify hola@ plus the state coordinator.
export async function sendEnquiryNotification(env: Env, enquiry: Enquiry): Promise<void> {
  const coordinator = STATE_COORDINATOR_EMAIL[enquiry.state];
  const to = coordinator
    ? [...new Set(["hola@truenosports.com", coordinator])]
    : ["hola@truenosports.com"];

  const html = `
    <h2>New enquiry: ${enquiry.institutionName}</h2>
    <ul>
      <li><strong>Institution type:</strong> ${enquiry.institutionType}</li>
      <li><strong>Contact:</strong> ${enquiry.contactName} (${enquiry.designation})</li>
      <li><strong>Phone:</strong> ${enquiry.phone}</li>
      <li><strong>Email:</strong> ${enquiry.email}</li>
      <li><strong>City / State:</strong> ${enquiry.city}, ${enquiry.state}</li>
      <li><strong>Student count:</strong> ${enquiry.studentCount}</li>
      <li><strong>Surface available:</strong> ${enquiry.surfaceAvailable}${enquiry.surfaceType ? ` (${enquiry.surfaceType})` : ""}</li>
      <li><strong>Programme:</strong> ${enquiry.programme}</li>
      <li><strong>Preferred start:</strong> ${enquiry.preferredStart}</li>
      ${enquiry.message ? `<li><strong>Message:</strong> ${enquiry.message}</li>` : ""}
    </ul>
  `;

  await sendEmail(env, { to, subject: `New enquiry: ${enquiry.institutionName}`, html });
}

// BUILD-SPEC.md §7.3 step 5 — auto-reply to the enquirer.
// [TK: PDF not yet supplied] — attach the company profile PDF here once it exists.
export async function sendEnquiryAutoReply(env: Env, enquiry: Enquiry): Promise<void> {
  const html = `
    <p>Hi ${enquiry.contactName},</p>
    <p>Thanks for reaching out to Trueno Sports about ${enquiry.programme}. We've received your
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
  const coordinator = STATE_COORDINATOR_EMAIL[hostEvent.state];
  const to = coordinator
    ? [...new Set(["hola@truenosports.com", coordinator])]
    : ["hola@truenosports.com"];

  const html = `
    <h2>New host-event request: ${hostEvent.organisation}</h2>
    <ul>
      <li><strong>Contact:</strong> ${hostEvent.organiserName}</li>
      <li><strong>Phone:</strong> ${hostEvent.phone}</li>
      <li><strong>Email:</strong> ${hostEvent.email}</li>
      <li><strong>City / State:</strong> ${hostEvent.city}, ${hostEvent.state}</li>
      <li><strong>Event type:</strong> ${hostEvent.eventType}</li>
      <li><strong>Preferred date:</strong> ${hostEvent.preferredDate}</li>
      <li><strong>Expected participants:</strong> ${hostEvent.expectedParticipants}</li>
      ${hostEvent.message ? `<li><strong>Message:</strong> ${hostEvent.message}</li>` : ""}
    </ul>
  `;

  await sendEmail(env, {
    to,
    subject: `New host-event request: ${hostEvent.organisation}`,
    html,
  });
}
