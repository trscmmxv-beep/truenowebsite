import type { Enquiry, HostEvent } from "../app/lib/schemas";

// BUILD-SPEC.md §7.3 step 3 — append a row via a Google service account.
// The JWT is signed in the Worker with the service account's private key, so there's
// no OAuth refresh token to expire.

const SHEET_TAB = "Enquiries";
const HOST_EVENT_SHEET_TAB = "Host Event Requests";

interface ServiceAccountKey {
  client_email: string;
  private_key: string;
}

function base64url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function pemToKeyData(pem: string): ArrayBuffer {
  const base64 = pem
    .replace(/-----BEGIN PRIVATE KEY-----/, "")
    .replace(/-----END PRIVATE KEY-----/, "")
    .replace(/\s+/g, "");
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

async function getAccessToken(saKeyJson: string): Promise<string> {
  const key = JSON.parse(saKeyJson) as ServiceAccountKey;
  const now = Math.floor(Date.now() / 1000);

  const encoder = new TextEncoder();
  const header = base64url(encoder.encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const claims = base64url(
    encoder.encode(
      JSON.stringify({
        iss: key.client_email,
        scope: "https://www.googleapis.com/auth/spreadsheets",
        aud: "https://oauth2.googleapis.com/token",
        iat: now,
        exp: now + 3600,
      }),
    ),
  );
  const unsigned = `${header}.${claims}`;

  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    pemToKeyData(key.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    encoder.encode(unsigned),
  );
  const jwt = `${unsigned}.${base64url(new Uint8Array(signature))}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!res.ok) {
    throw new Error(`Google token exchange failed: ${res.status} ${await res.text()}`);
  }
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

export async function appendEnquiryRow(env: Env, enquiry: Enquiry): Promise<void> {
  const accessToken = await getAccessToken(env.GOOGLE_SA_KEY ?? "");

  const row = [
    new Date().toISOString(),
    enquiry.institutionName,
    enquiry.institutionType,
    enquiry.contactName,
    enquiry.designation,
    enquiry.phone,
    enquiry.email,
    enquiry.city,
    enquiry.state,
    enquiry.studentCount,
    enquiry.surfaceAvailable,
    enquiry.surfaceType ?? "",
    enquiry.programme,
    enquiry.preferredStart,
    enquiry.message ?? "",
  ];

  const range = encodeURIComponent(`${SHEET_TAB}!A1`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${env.SHEET_ID}/values/${range}:append?valueInputOption=USER_ENTERED`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [row] }),
  });
  if (!res.ok) {
    throw new Error(`Sheets append failed: ${res.status} ${await res.text()}`);
  }
}

// §7.3 "POST /api/host-event — same pattern, different fields and sheet tab."
export async function appendHostEventRow(env: Env, hostEvent: HostEvent): Promise<void> {
  const accessToken = await getAccessToken(env.GOOGLE_SA_KEY ?? "");

  const row = [
    new Date().toISOString(),
    hostEvent.organiserName,
    hostEvent.organisation,
    hostEvent.phone,
    hostEvent.email,
    hostEvent.city,
    hostEvent.state,
    hostEvent.eventType,
    hostEvent.preferredDate,
    hostEvent.expectedParticipants,
    hostEvent.message ?? "",
  ];

  const range = encodeURIComponent(`${HOST_EVENT_SHEET_TAB}!A1`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${env.SHEET_ID}/values/${range}:append?valueInputOption=USER_ENTERED`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [row] }),
  });
  if (!res.ok) {
    throw new Error(`Sheets append failed: ${res.status} ${await res.text()}`);
  }
}
