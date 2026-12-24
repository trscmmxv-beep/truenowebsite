// Six nav items plus one button. Home is reached via the logo.
// Camps and clinics live under Programmes; Gallery under Events — keeps the bar readable on a phone.
export const NAV_ITEMS = [
  { label: "Sports", href: "/programmes" },
  { label: "Schools", href: "/schools" },
  { label: "Centres", href: "/centres" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// The one persistent call to action. Schools get a proposal form; parents are
// routed to a programme from inside the pages.
export const PROPOSAL_CTA = { label: "Enquire now", href: "/schools#enquiry" } as const;

// Login for the office, coaches and parents. Opens the Trueno Academy app (same tab).
export const LOGIN_CTA = { label: "Login", href: "https://app.truenosports.com" } as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/thetruenosports" },
  { label: "Facebook", href: "https://www.facebook.com/trscmmxv/" },
  { label: "YouTube", href: "https://www.youtube.com/@truenorollerclub1970" },
] as const;

export const CONTACT = {
  phoneDisplay: "+91 93264 79137",
  phoneHref: "tel:+919326479137",
  whatsappHref: "https://wa.me/919326479137",
  email: "hola@truenosports.com",
  address: "House No. 176, Gayatri Mandir, Ward No. 25, Santrabadi, Durg, Chhattisgarh",
  hours: "Mon–Sat, 10:00 am – 7:00 pm",
  legalName: "Trueno Sports Management Private Limited",
  cin: "U92410CT2022PTC013244",
} as const;

/** Address of a city's own page. City names are the ones used in content/centres.json. */
export function cityHref(city: string): string {
  return `/skating-classes/${city.toLowerCase()}`;
}

// Text links in the footer. scripts/validate-content.ts checks that every one has a page.
export const CITY_LINKS = [
  "Durg",
  "Bhilai",
  "Raipur",
  "Rajnandgaon",
  "Mahasamund",
  "Dhamtari",
  "Kanker",
  "Balaghat",
  "Chhindwara",
  "Gondia",
  "Sambalpur",
].map((city) => ({ label: city, href: cityHref(city) }));

export const REGION_LINKS = [
  { label: "All Chhattisgarh districts", href: "/skating-classes/chhattisgarh" },
  { label: "Mumbai and Maharashtra", href: "/skating-classes/mumbai" },
] as const;

export const SPORT_LINKS = [
  { label: "Learn to skate", href: "/programmes/learn-to-skate" },
  { label: "Speed skating", href: "/programmes/speed-skating" },
  { label: "Artistic skating", href: "/programmes/artistic-skating" },
  { label: "Skateboarding", href: "/programmes/skateboarding" },
  { label: "Slalom skating", href: "/programmes/slalom-skating" },
] as const;

export const MORE_LINKS = [
  { label: "Guides for parents", href: "/guides" },
  { label: "Sports management", href: "/sports-management" },
] as const;

/** Sport page for a slug in content/programmes.json. */
export const SPORT_HREF: Record<string, string> = {
  speed: "/programmes/speed-skating",
  artistic: "/programmes/artistic-skating",
  skateboarding: "/programmes/skateboarding",
  slalom: "/programmes/slalom-skating",
};
