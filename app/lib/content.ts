import centresData from "../../content/centres.json";
import programmesData from "../../content/programmes.json";
import eventsData from "../../content/events.json";
import galleryData from "../../content/gallery.json";
import imagesData from "../../content/images.json";
import placeholdersData from "../../content/placeholders.json";
import {
  CentresSchema,
  ProgrammesSchema,
  EventsSchema,
  GallerySchema,
  PlaceholdersSchema,
} from "./schemas";
import type { Centre } from "./schemas";

export const STATE_ORDER = ["Chhattisgarh", "Madhya Pradesh", "Maharashtra", "Odisha"] as const;
export type StateName = (typeof STATE_ORDER)[number];

export function getCentres() {
  return CentresSchema.parse(centresData);
}

/** Only centres that are live today — what every public page should render. */
export function getActiveCentres(): Centre[] {
  return getCentres().filter((centre) => centre.active);
}

/** Per-state counts, in the site's fixed state order. */
export function getStateCounts() {
  const centres = getActiveCentres();
  return STATE_ORDER.map((state) => ({
    state,
    count: centres.filter((centre) => centre.state === state).length,
  }));
}

export function getProgrammes() {
  return [...ProgrammesSchema.parse(programmesData)].sort((a, b) => a.order - b.order);
}

export function getEvents() {
  return EventsSchema.parse(eventsData);
}

export function getGallery() {
  return GallerySchema.parse(galleryData);
}

export function getPlaceholders() {
  return PlaceholdersSchema.parse(placeholdersData);
}

/**
 * True when a key resolves to either a processed photo (content/images.json,
 * written by scripts/process-images.mjs) or a remote placeholder
 * (content/placeholders.json). Picture.tsx throws on an unknown key, so
 * optional images are checked here first.
 */
export function hasImage(key?: string): key is string {
  return !!key && (key in imagesData || key in placeholdersData);
}
