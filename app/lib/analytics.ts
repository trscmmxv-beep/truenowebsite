import { SITE } from "./site";

// ---------------------------------------------------------------------------
// Google Analytics 4, loaded through the Google tag container that GA4 made for
// this website (Analytics property "Trueno Sports website", G-750GZZ517G).
// Counts visits, taps on phone / WhatsApp / e-mail, and sent forms. No adverts:
// every advertising permission is switched off before the tag loads.
// ---------------------------------------------------------------------------
const CONTAINER_ID = "GTM-KQPJM5CB";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Runs in the page head. The Google file itself is requested only after the page
 * has finished loading, so it never slows the first screen, and only on the real
 * domain, so test copies are not counted.
 */
export const ANALYTICS_SNIPPET = `
window.dataLayer=window.dataLayer||[];
window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());
if(location.hostname==='${SITE.host}'){addEventListener('load',function(){setTimeout(function(){
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${CONTAINER_ID}';document.head.appendChild(s);
},0)})}
`.trim();

type EventName = "phone_click" | "whatsapp_click" | "email_click" | "generate_lead";

/** Never pass names, numbers or anything a visitor typed. */
export function track(event: EventName, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
}

/** One listener for the whole site: which contact link was tapped, and on which page. */
export function trackContactClicks(event: MouseEvent) {
  const link = (event.target as Element | null)?.closest?.("a[href]");
  const href = link?.getAttribute("href") ?? "";
  const page = window.location.pathname;
  if (href.startsWith("tel:")) track("phone_click", { page });
  else if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page });
  else if (href.startsWith("mailto:")) track("email_click", { page });
}
