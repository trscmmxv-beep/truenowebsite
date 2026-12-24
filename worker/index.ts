import { createRequestHandler } from "react-router";
import { ContactSchema, EnquirySchema, HostEventSchema, type Enquiry, type HostEvent } from "../app/lib/schemas";
import { isGone, isTestHost, redirectTarget } from "./redirects";
import { refuse } from "./guard";
import { appendEnquiryRow, appendHostEventRow } from "./google-sheets";
import {
  sendContactNotification,
  sendEnquiryNotification,
  sendHostEventNotification,
} from "./email";

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

// The email to the owner is what counts, so the visitor is told "sent" only after it was accepted.
// The Google Sheet is a second copy, written in the background once it has been set up.
function alsoInSheet(ctx: ExecutionContext, env: Env, write: () => Promise<void>) {
  if (!env.GOOGLE_SA_KEY || !env.SHEET_ID) return;
  ctx.waitUntil(write().catch((err) => console.error("Sheets append failed", err)));
}

async function handleEnquiry(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
): Promise<Response> {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return new Response(null, { status: 400 });
  }
  const { guard, ...fields } = body as Record<string, unknown>;

  const reason = await refuse(request, env, guard);
  if (reason) {
    console.warn("Form refused:", reason);
    return new Response(null, { status: 400 });
  }

  // 2. Validate with the same Zod schema the client uses.
  const result = EnquirySchema.safeParse(fields);
  if (!result.success) {
    return new Response(null, { status: 400 });
  }
  const enquiry = result.data;

  // 3. Copy in the sheet, email to the owner.
  alsoInSheet(ctx, env, () => appendEnquiryRow(env, enquiry));
  try {
    await sendEnquiryNotification(env, enquiry);
  } catch (err) {
    console.error("Enquiry email failed", err);
    return new Response(null, { status: 502 });
  }

  // 4. Done — client redirects to /thank-you/proposal.
  return Response.json({ ok: true });
}

async function handleHostEvent(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
): Promise<Response> {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return new Response(null, { status: 400 });
  }
  const { guard, ...fields } = body as Record<string, unknown>;

  const reason = await refuse(request, env, guard);
  if (reason) {
    console.warn("Form refused:", reason);
    return new Response(null, { status: 400 });
  }

  const result = HostEventSchema.safeParse(fields);
  if (!result.success) {
    return new Response(null, { status: 400 });
  }

  alsoInSheet(ctx, env, () => appendHostEventRow(env, result.data));
  try {
    await sendHostEventNotification(env, result.data);
  } catch (err) {
    console.error("Host-event email failed", err);
    return new Response(null, { status: 502 });
  }

  return Response.json({ ok: true });
}

// The short form on /contact. Email is the only place this message goes, so the visitor
// is told "sent" only after the email was accepted. Otherwise the form points to WhatsApp.
async function handleContact(request: Request, env: Env): Promise<Response> {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return new Response(null, { status: 400 });
  }
  const { guard, ...fields } = body as Record<string, unknown>;

  const reason = await refuse(request, env, guard);
  if (reason) {
    console.warn("Form refused:", reason);
    return new Response(null, { status: 400 });
  }

  const result = ContactSchema.safeParse(fields);
  if (!result.success) {
    return new Response(null, { status: 400 });
  }

  try {
    await sendContactNotification(env, result.data);
  } catch (err) {
    console.error("Contact email failed", err);
    return new Response(null, { status: 502 });
  }
  return Response.json({ ok: true });
}

// Page protection: no other site may show ours inside its own page, and browsers always use https.
// Static files get the same headers from public/_headers.
const PROTECT = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000",
  "Permissions-Policy": "geolocation=(), microphone=(), camera=()",
  "Content-Security-Policy": "frame-ancestors 'none'",
};

function protect(res: Response, url: URL): Response {
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(PROTECT)) out.headers.set(k, v);
  // Test copies, and the raw data files behind page changes, stay out of Google.
  if (isTestHost(url) || url.pathname.endsWith(".data")) out.headers.set("X-Robots-Tag", "noindex");
  return out;
}

async function page(request: Request, url: URL): Promise<Response> {
  if (request.method === "GET" || request.method === "HEAD") {
    if (isGone(url)) {
      // Same helpful page as for a wrong address, with the status "gone for good".
      const res = await requestHandler(new Request(new URL("/page-is-gone", url), { headers: request.headers }));
      return protect(new Response(res.body, { status: 410, headers: res.headers }), url);
    }
    const target = redirectTarget(url);
    if (target) return protect(new Response(null, { status: 301, headers: { Location: target } }), url);
  }
  return protect(await requestHandler(request), url);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/api/enquiry") {
      return handleEnquiry(request, env, ctx);
    }
    if (request.method === "POST" && url.pathname === "/api/contact") {
      return handleContact(request, env);
    }
    if (request.method === "POST" && url.pathname === "/api/host-event") {
      return handleHostEvent(request, env, ctx);
    }
    return page(request, url);
  },
} satisfies ExportedHandler<Env>;
