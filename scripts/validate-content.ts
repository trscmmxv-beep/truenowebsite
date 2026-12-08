// Runs before every build — fails with a non-zero exit if any file in
// content/ violates its schema, or if any content references an image key
// that exists in neither content/images.json nor content/placeholders.json.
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

const loaders: Record<string, () => unknown> = {
  "centres.json": getCentres,
  "programmes.json": getProgrammes,
  "events.json": getEvents,
  "gallery.json": getGallery,
  "placeholders.json": getPlaceholders,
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
