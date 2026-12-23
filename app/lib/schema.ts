import { CONTACT, SOCIAL_LINKS } from "./nav";
import { absolute, SITE } from "./site";
import type { Centre, Event } from "./schemas";

// ---------------------------------------------------------------------------
// Structured data (schema.org, JSON-LD). Rule: only facts that a visitor can
// also read on the page. No ratings, no invented addresses, no FAQ markup
// (Google stopped showing FAQ results in May 2026).
// ---------------------------------------------------------------------------
const CONTEXT = "https://schema.org";
export const ORGANIZATION_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

const REGISTERED_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "House No. 176, Gayatri Mandir, Ward No. 25, Santrabadi",
  addressLocality: "Durg",
  addressRegion: "Chhattisgarh",
  postalCode: "491001",
  addressCountry: "IN",
};

const OFFICE_HOURS = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "10:00",
  closes: "19:00",
};

const PHONE = CONTACT.phoneHref.replace("tel:", "");

/** Short form, used wherever another entity points at the company. */
export const organizationRef = {
  "@type": "SportsOrganization",
  "@id": ORGANIZATION_ID,
  name: SITE.name,
  url: absolute("/"),
};

const founder = {
  "@type": "Person",
  "@id": `${SITE.url}/about#anurag-bhandari`,
  name: "Anurag Bhandari",
  jobTitle: "Founder and head coach",
  url: absolute("/about"),
};

export function organizationSchema(areaServed: string[]) {
  return {
    "@context": CONTEXT,
    ...organizationRef,
    legalName: CONTACT.legalName,
    description:
      "Roller sports company from Durg, Chhattisgarh. Coaches speed, artistic, skateboarding and slalom skating in schools and open academies, and organises skating championships.",
    logo: absolute(SITE.logo),
    image: absolute(SITE.shareImage.path),
    foundingDate: "2015",
    founder,
    sport: ["Roller skating", "Inline speed skating", "Artistic roller skating", "Skateboarding", "Inline freestyle slalom"],
    identifier: { "@type": "PropertyValue", propertyID: "CIN", value: CONTACT.cin },
    address: REGISTERED_ADDRESS,
    telephone: PHONE,
    email: CONTACT.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: PHONE,
      email: CONTACT.email,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
      hoursAvailable: OFFICE_HOURS,
    },
    areaServed: areaServed.map((name) => ({ "@type": "State", name })),
    memberOf: { "@type": "SportsOrganization", name: "Chhattisgarh Roller Skating Association" },
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  };
}

export const websiteSchema = {
  "@context": CONTEXT,
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE.name,
  alternateName: ["Trueno", "Trueno Sports Management"],
  url: absolute("/"),
  inLanguage: "en-IN",
  publisher: { "@id": ORGANIZATION_ID },
};

/** The Durg office, for the contact page. */
export const officeSchema = {
  "@context": CONTEXT,
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/contact#office`,
  name: CONTACT.legalName,
  url: absolute("/contact"),
  image: absolute(SITE.logo),
  telephone: PHONE,
  email: CONTACT.email,
  address: REGISTERED_ADDRESS,
  geo: { "@type": "GeoCoordinates", latitude: 21.1960797, longitude: 81.2864476 },
  openingHoursSpecification: OFFICE_HOURS,
  parentOrganization: { "@id": ORGANIZATION_ID },
};

export type Crumb = { label: string; href: string };

/** Must always match the breadcrumb a visitor sees (components/Breadcrumbs.tsx). */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: absolute(crumb.href),
    })),
  };
}

/** "Mon–Fri, 6:00–7:30 pm" → opening hours. Anything else returns undefined, never a guess. */
export function hoursFromTimings(timings?: string) {
  const match = timings?.match(/^Mon–Fri, (\d{1,2}):(\d{2})–(\d{1,2}):(\d{2}) pm$/);
  if (!match) return undefined;
  const [, h1, m1, h2, m2] = match;
  const pm = (h: string, m: string) => `${String((Number(h) % 12) + 12).padStart(2, "0")}:${m}`;
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: pm(h1, m1),
    closes: pm(h2, m2),
  };
}

/** One training ground. The school's street address is left out until Trueno has confirmed it. */
export function centreSchema(centre: Centre, cityPath: string) {
  const hours = hoursFromTimings(centre.timings);
  return {
    "@context": CONTEXT,
    "@type": "SportsActivityLocation",
    "@id": `${absolute(cityPath)}#${centre.id}`,
    name: `Trueno Sports at ${centre.name}, ${centre.city}`,
    url: `${absolute(cityPath)}#${centre.id}`,
    image: absolute(SITE.logo),
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: centre.city,
      addressRegion: centre.state,
      addressCountry: "IN",
    },
    ...(hours ? { openingHoursSpecification: hours } : {}),
    parentOrganization: organizationRef,
  };
}

export function serviceSchema({
  path,
  name,
  serviceType,
  description,
  areaServed,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areaServed: { type: "City" | "State" | "Country"; name: string }[];
}) {
  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${absolute(path)}#service`,
    name,
    serviceType,
    description,
    url: absolute(path),
    provider: organizationRef,
    areaServed: areaServed.map((area) => ({ "@type": area.type, name: area.name })),
  };
}

export function articleSchema({
  path,
  title,
  description,
  published,
  modified,
}: {
  path: string;
  title: string;
  description: string;
  published: string;
  modified: string;
}) {
  return {
    "@context": CONTEXT,
    "@type": "Article",
    "@id": `${absolute(path)}#article`,
    headline: title,
    description,
    inLanguage: "en-IN",
    mainEntityOfPage: absolute(path),
    image: absolute(SITE.shareImage.path),
    datePublished: published,
    dateModified: modified,
    author: organizationRef,
    publisher: { ...organizationRef, logo: absolute(SITE.logo) },
  };
}

export function personSchema(person: { name: string; role: string; image?: string; knowsAbout?: string[] }, id: string) {
  return {
    "@context": CONTEXT,
    "@type": "Person",
    "@id": `${SITE.url}/about#${id}`,
    name: person.name,
    jobTitle: person.role,
    ...(person.image ? { image: absolute(person.image) } : {}),
    ...(person.knowsAbout ? { knowsAbout: person.knowsAbout } : {}),
    worksFor: organizationRef,
    url: absolute("/about"),
  };
}

/**
 * Event markup needs a real start date and a venue, so it is created only for an
 * upcoming event whose entry in content/events.json has "startDate" (YYYY-MM-DD).
 */
export function eventSchemas(events: Event[]) {
  return events
    .filter((event) => event.status === "upcoming" && event.startDate)
    .map((event) => ({
      "@context": CONTEXT,
      "@type": "SportsEvent",
      name: event.name,
      description: event.description,
      sport: event.sport === "Skateboarding" ? event.sport : `${event.sport} skating`,
      startDate: event.startDate,
      ...(event.endDate ? { endDate: event.endDate } : {}),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      url: absolute("/events"),
      location: {
        "@type": "Place",
        name: event.venue,
        address: {
          "@type": "PostalAddress",
          addressLocality: event.city,
          addressRegion: event.state,
          addressCountry: "IN",
        },
      },
      ...(event.role === "organised" ? { organizer: organizationRef } : {}),
    }));
}
