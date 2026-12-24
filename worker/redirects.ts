import { SITE } from "../app/lib/site";

// ---------------------------------------------------------------------------
// One address per page. Search engines count /Centres, /centres/ and /centres
// as three pages, so every spelling is sent on to the one real address.
// ---------------------------------------------------------------------------

/** Addresses people type or older versions of the site used. */
const MOVED: Record<string, string> = {
  "/home": "/",
  "/index.html": "/",
  "/index.php": "/",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/services": "/sports-management",
  "/sports": "/programmes",
  "/programs": "/programmes",
  "/academy": "/centres",
  "/locations": "/centres",
  "/school": "/schools",
  "/blog": "/guides",
  "/skating-classes": "/centres",
  "/skating-classes/navi-mumbai": "/skating-classes/mumbai",
  "/skating-classes/maharashtra": "/skating-classes/mumbai",
  "/privacy-policy": "/privacy",
  "/terms-and-conditions": "/terms",
  "/programmes/speed": "/programmes/speed-skating",
  "/programmes/artistic": "/programmes/artistic-skating",
  "/programmes/slalom": "/programmes/slalom-skating",
};

/**
 * Left over from the WordPress demo that used to run on this domain. Google still
 * lists one of these pages. "410 Gone" tells it to forget them for good.
 */
const GONE = [
  /^\/(tag|category|author|product|product-category|shop|cart|checkout|my-account)(\/|$)/,
  /^\/(feed|comments|xmlrpc\.php)(\/|$)/,
  /^\/wp-/,
  /^\/20\d\d\/\d\d(\/|$)/,
];

/** The address to send the visitor on to, or null when the address is already right. */
export function redirectTarget(url: URL): string | null {
  let host = url.host;
  let path = url.pathname;

  if (host === `www.${SITE.host}`) host = SITE.host;

  // Files (…/photo.JPG) and React Router's own data requests keep their spelling.
  const isFile = /\.[a-z0-9]+$/i.test(path) && !path.endsWith(".html") && !path.endsWith(".php");
  if (!isFile) {
    path = path.replace(/\/{2,}/g, "/").toLowerCase();
    if (path.length > 1) path = path.replace(/\/+$/, "");
    path = MOVED[path] ?? path;
  }

  if (host === url.host && path === url.pathname) return null;
  return `${url.protocol}//${host}${path}${url.search}`;
}

/** Old WordPress address, or a "?p=123" link to one. */
export function isGone(url: URL): boolean {
  if (url.pathname === "/" && /^\d+$/.test(url.searchParams.get("p") ?? url.searchParams.get("page_id") ?? "")) return true;
  return GONE.some((pattern) => pattern.test(url.pathname));
}

/** Copies of the site on Cloudflare's own address must not compete with the real one in Google. */
export function isTestHost(url: URL): boolean {
  return url.hostname.endsWith(".workers.dev");
}
