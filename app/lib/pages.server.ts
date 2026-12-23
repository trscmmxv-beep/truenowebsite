import citiesData from "../../content/cities.json";
import sportsData from "../../content/sports.json";
import guidesData from "../../content/guides.json";
import districtsData from "../../content/districts.json";
import { CityPagesSchema, DivisionsSchema, GuidesSchema, SportPagesSchema } from "./page-schemas";
import type { CityPage, Guide, SportPage } from "./page-schemas";

// ---------------------------------------------------------------------------
// Texts of the city, sport and guide pages. Server only (the file name ends in
// .server): a page sends the visitor its own text, not everybody else's.
// ---------------------------------------------------------------------------
export function getCityPages(): CityPage[] {
  return CityPagesSchema.parse(citiesData);
}

export function getSportPages(): SportPage[] {
  return SportPagesSchema.parse(sportsData);
}

export function getGuides(): Guide[] {
  return GuidesSchema.parse(guidesData);
}

export function getDivisions() {
  return DivisionsSchema.parse(districtsData);
}

/** Pages that are not in a content file, with the day their text last changed. */
const FIXED_PAGES: { path: string; updated?: string }[] = [
  { path: "/", updated: "2026-12-23" },
  { path: "/programmes", updated: "2026-12-23" },
  { path: "/schools", updated: "2026-12-23" },
  { path: "/centres", updated: "2026-12-23" },
  { path: "/skating-classes/chhattisgarh", updated: "2026-12-23" },
  { path: "/skating-classes/mumbai", updated: "2026-12-23" },
  { path: "/sports-management", updated: "2026-12-23" },
  { path: "/events", updated: "2026-12-23" },
  { path: "/gallery", updated: "2026-12-23" },
  { path: "/about", updated: "2026-12-23" },
  { path: "/contact", updated: "2026-12-23" },
  { path: "/guides", updated: "2026-12-23" },
  { path: "/privacy", updated: "2026-12-23" },
  { path: "/terms" },
];

/** Every page Google should know, for sitemap.xml. Thank-you pages are left out on purpose. */
export function getSitemapEntries(): { path: string; updated?: string }[] {
  return [
    ...FIXED_PAGES,
    ...getSportPages().map((page) => ({ path: `/programmes/${page.slug}`, updated: page.updated })),
    ...getCityPages().map((page) => ({ path: `/skating-classes/${page.slug}`, updated: page.updated })),
    ...getGuides().map((page) => ({ path: `/guides/${page.slug}`, updated: page.updated })),
  ];
}
