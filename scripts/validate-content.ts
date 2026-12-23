// Runs before every build — fails with a non-zero exit if any file in
// content/ violates its schema, or if any content references an image key
// that exists in neither content/images.json nor content/placeholders.json,
// or if a text links to a page of ours that does not exist.
import fs from "node:fs";
import path from "node:path";
import { ZodError } from "zod";
import {
  getCentres,
  getProgrammes,
  getEvents,
  getGallery,
  getPlaceholders,
  hasImage,
} from "../app/lib/content";
import { CITY_LINKS, cityHref, MORE_LINKS, NAV_ITEMS, REGION_LINKS, SPORT_HREF, SPORT_LINKS } from "../app/lib/nav";
import { getCityPages, getDivisions, getGuides, getSitemapEntries, getSportPages } from "../app/lib/pages.server";

const loaders: Record<string, () => unknown> = {
  "centres.json": getCentres,
  "programmes.json": getProgrammes,
  "events.json": getEvents,
  "gallery.json": getGallery,
  "placeholders.json": getPlaceholders,
  "cities.json": getCityPages,
  "sports.json": getSportPages,
  "guides.json": getGuides,
  "districts.json": getDivisions,
};

let failed = false;

for (const [file, load] of Object.entries(loaders)) {
  try {
    load();
  } catch (error) {
    failed = true;
    if (error instanceof ZodError) {
      console.error(`content/${file} failed schema validation:`);
      console.error(error.issues);
    } else {
      console.error(`content/${file} failed to load:`, error);
    }
  }
}

// Every image key referenced by content must resolve, otherwise Picture.tsx throws at render.
if (!failed) {
  const missing: string[] = [];
  for (const centre of getCentres()) {
    if (centre.image && !hasImage(centre.image)) missing.push(`centres.json ${centre.id} → ${centre.image}`);
    if (centre.logo && !fs.existsSync(path.resolve(import.meta.dirname, "../public", centre.logo.replace(/^\//, "")))) {
      missing.push(`centres.json ${centre.id} logo → public${centre.logo}`);
    }
  }
  for (const programme of getProgrammes()) {
    if (!hasImage(programme.image)) missing.push(`programmes.json ${programme.slug} → ${programme.image}`);
  }
  for (const event of getEvents()) {
    if (!hasImage(event.poster)) missing.push(`events.json ${event.slug} → ${event.poster}`);
  }
  for (const album of getGallery()) {
    if (!hasImage(album.cover)) missing.push(`gallery.json ${album.slug} cover → ${album.cover}`);
    for (const image of album.images) {
      if (!hasImage(image)) missing.push(`gallery.json ${album.slug} → ${image}`);
    }
  }
  // Image keys hard-coded in components and routes (image="…" / image: "…" / cover: "…").
  const appDir = path.resolve(import.meta.dirname, "../app");
  for (const file of walk(appDir)) {
    const source = fs.readFileSync(file, "utf8");
    for (const match of source.matchAll(/\b(?:image|poster|cover)(?:=|:\s*)"([a-z0-9-]+)"/g)) {
      if (!hasImage(match[1])) missing.push(`${path.relative(appDir, file)} → ${match[1]}`);
    }
  }

  if (missing.length > 0) {
    failed = true;
    console.error("Image keys not found in content/images.json or content/placeholders.json:");
    for (const line of missing) console.error(`  ${line}`);
  }
}

// Pages and links: every link must lead to a page, and every centre's city must have one.
if (!failed) {
  const problems: string[] = [];
  const pages = new Set(getSitemapEntries().map((entry) => entry.path));
  const checkLink = (where: string, href: string) => {
    const target = href.replace(/[#?].*$/, "") || "/";
    if (!pages.has(target)) problems.push(`${where} → ${href} is not a page`);
  };

  for (const link of [...CITY_LINKS, ...REGION_LINKS, ...SPORT_LINKS, ...MORE_LINKS, ...NAV_ITEMS]) checkLink("nav.ts", link.href);
  for (const href of Object.values(SPORT_HREF)) checkLink("nav.ts SPORT_HREF", href);
  for (const programme of getProgrammes()) {
    if (!SPORT_HREF[programme.slug]) problems.push(`nav.ts SPORT_HREF has no entry for "${programme.slug}"`);
  }

  const activeCities = new Set(getCentres().filter((c) => c.active).map((c) => c.city));
  const cityPages = getCityPages();
  for (const city of activeCities) checkLink(`centres.json city ${city}`, cityHref(city));
  for (const page of cityPages) {
    if (!activeCities.has(page.city)) problems.push(`cities.json ${page.slug}: no active centre in ${page.city}`);
    for (const slug of page.nearby) checkLink(`cities.json ${page.slug} nearby`, cityHref(slug));
  }
  for (const division of getDivisions()) {
    for (const district of division.districts) {
      for (const slug of [...(district.cities ?? []), ...(district.next ?? [])]) checkLink(`districts.json ${district.name}`, cityHref(slug));
    }
  }

  const texts = { "cities.json": cityPages, "sports.json": getSportPages(), "guides.json": getGuides() };
  const titles = new Map<string, string>();
  for (const [file, entries] of Object.entries(texts)) {
    for (const entry of entries) {
      const where = `${file} ${entry.slug}`;
      for (const match of JSON.stringify(entry).matchAll(/\]\((\/[^)]*)\)/g)) checkLink(where, match[1]);
      for (const field of [entry.title, entry.description]) {
        if (titles.has(field)) problems.push(`${where} has the same title or description as ${titles.get(field)}`);
        titles.set(field, where);
      }
    }
  }
  for (const guide of getGuides()) for (const link of guide.related) checkLink(`guides.json ${guide.slug}`, link.href);
  for (const sport of getSportPages()) {
    if (!hasImage(sport.image)) problems.push(`sports.json ${sport.slug} → ${sport.image}`);
    if (sport.programme && !getProgrammes().some((p) => p.slug === sport.programme)) {
      problems.push(`sports.json ${sport.slug}: no programme "${sport.programme}"`);
    }
  }

  if (problems.length > 0) {
    failed = true;
    console.error("Pages and links:");
    for (const line of problems) console.error(`  ${line}`);
  }
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(tsx?|ts)$/.test(entry.name) ? [full] : [];
  });
}

if (failed) {
  process.exit(1);
}

console.log("content/*.json: all files valid");
