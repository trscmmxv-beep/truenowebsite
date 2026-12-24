import { z } from "zod";

// ---------------------------------------------------------------------------
// content/centres.json — the single source of truth for every institution
// Trueno trains at. Home, Schools and Centres all read from this one file so
// counts and names never drift between pages.
// ---------------------------------------------------------------------------
export const CENTRE_TYPES = ["school", "institute", "community", "centre"] as const;
export const SPORTS = ["Speed", "Artistic", "Skateboarding", "Slalom"] as const;
export type Sport = (typeof SPORTS)[number];

export const CentreSchema = z.object({
  id: z.string(),
  name: z.string(),
  city: z.string(),
  state: z.string(),
  type: z.enum(CENTRE_TYPES),
  sports: z.array(z.enum(SPORTS)),
  // "both" = enrolled students and outside skaters; "students" = only that institution's students
  openTo: z.enum(["both", "students"]),
  timings: z.string().optional(),
  since: z.number().optional(),
  image: z.string().optional(),
  // Institution crest, a file under public/school-logos/. Centres of the same school share one file.
  logo: z.string().optional(),
  // Set false to hide a centre everywhere without deleting its record.
  active: z.boolean(),
});
export const CentresSchema = z.array(CentreSchema);
export type Centre = z.infer<typeof CentreSchema>;

// ---------------------------------------------------------------------------
// content/programmes.json — one entry per discipline (Speed, Artistic,
// Skateboarding, Slalom). Formats (academy, school programme, clinic, camp)
// are the same across disciplines and live in app/lib/formats.ts.
// ---------------------------------------------------------------------------
export const ProgrammeSchema = z.object({
  slug: z.string(),
  name: z.string(),
  tagline: z.string(),
  audience: z.string(),
  description: z.string(),
  practises: z.array(z.string()),
  progression: z.string(),
  ageRange: z.string(),
  formats: z.array(z.string()),
  image: z.string(),
  order: z.number(),
});
export const ProgrammesSchema = z.array(ProgrammeSchema);
export type Programme = z.infer<typeof ProgrammeSchema>;

// ---------------------------------------------------------------------------
// content/events.json — organised = Trueno ran it; attended = Trueno skaters
// competed in someone else's event.
// ---------------------------------------------------------------------------
export const EventSchema = z.object({
  slug: z.string(),
  name: z.string(),
  date: z.string(),
  // Exact days (YYYY-MM-DD). Needed only for upcoming events: they switch on the Event markup for Google.
  startDate: z.iso.date().optional(),
  endDate: z.iso.date().optional(),
  venue: z.string(),
  city: z.string(),
  state: z.string(),
  sport: z.string(),
  role: z.enum(["organised", "attended"]),
  description: z.string(),
  poster: z.string(),
  registrationUrl: z.string().optional(),
  status: z.enum(["upcoming", "past"]),
  albumSlug: z.string().optional(),
});
export const EventsSchema = z.array(EventSchema);
export type Event = z.infer<typeof EventSchema>;

// ---------------------------------------------------------------------------
// content/gallery.json — albums. kind drives the Gallery filter tabs.
// ---------------------------------------------------------------------------
export const GalleryAlbumSchema = z.object({
  slug: z.string(),
  title: z.string(),
  institution: z.string(),
  city: z.string(),
  date: z.string().optional(),
  kind: z.enum(["training", "event", "camp"]),
  cover: z.string(),
  images: z.array(z.string()),
});
export const GallerySchema = z.array(GalleryAlbumSchema);
export type GalleryAlbum = z.infer<typeof GalleryAlbumSchema>;

// ---------------------------------------------------------------------------
// content/placeholders.json — remote (Pexels) stand-in photos used until the
// owner supplies real ones. Same shape as an images.json entry, but the src
// fields are absolute URLs. Delete an entry here once the real photo lands in
// assets-src/ under the same key.
// ---------------------------------------------------------------------------
export const PlaceholderSchema = z.object({
  width: z.number(),
  height: z.number(),
  blurDataURL: z.string(),
  credit: z.string(),
  formats: z.object({
    avif: z.array(z.object({ width: z.number(), src: z.string() })),
    webp: z.array(z.object({ width: z.number(), src: z.string() })),
    jpeg: z.array(z.object({ width: z.number(), src: z.string() })),
  }),
});
export const PlaceholdersSchema = z.record(z.string(), PlaceholderSchema);

// ---------------------------------------------------------------------------
// Forms — POST /api/enquiry, /api/host-event, /api/contact (worker/index.ts)
// ---------------------------------------------------------------------------
export const INSTITUTION_TYPES = [
  "School",
  "College or institute",
  "Sports facility or club",
  "Parent or individual",
  "Other",
] as const;

export const ENQUIRY_STATES = [
  { value: "CG", label: "Chhattisgarh" },
  { value: "MP", label: "Madhya Pradesh" },
  { value: "MH", label: "Maharashtra" },
  { value: "OD", label: "Odisha" },
  { value: "Other", label: "Other" },
] as const;

export const EnquirySchema = z.object({
  institutionName: z.string().trim().min(1, "Enter an institution name"),
  institutionType: z.enum(INSTITUTION_TYPES, "Select an institution type"),
  contactName: z.string().trim().min(1, "Enter a contact name"),
  designation: z.string().trim().min(1, "Enter a designation"),
  phone: z.string().trim().min(10, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  city: z.string().trim().min(1, "Enter a city"),
  state: z.enum(
    ENQUIRY_STATES.map((s) => s.value) as [string, ...string[]],
    "Select a state",
  ),
  studentCount: z.coerce
    .number("Enter a number")
    .int("Enter a whole number")
    .positive("Enter a number greater than 0"),
  surfaceAvailable: z.enum(["yes", "no"], "Select yes or no"),
  surfaceType: z.string().trim().optional(),
  programme: z.string().trim().min(1, "Select a sport"),
  preferredStart: z.string().trim().min(1, "Enter a preferred start"),
  message: z.string().trim().optional(),
  consent: z.boolean().refine((v) => v === true, "You must give consent to continue"),
});
export type Enquiry = z.infer<typeof EnquirySchema>;

export const HostEventSchema = z.object({
  organiserName: z.string().trim().min(1, "Enter your name"),
  organisation: z.string().trim().min(1, "Enter an organisation name"),
  phone: z.string().trim().min(10, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  city: z.string().trim().min(1, "Enter a city"),
  state: z.enum(
    ENQUIRY_STATES.map((s) => s.value) as [string, ...string[]],
    "Select a state",
  ),
  eventType: z.string().trim().min(1, "Enter an event type"),
  preferredDate: z.string().trim().min(1, "Enter a preferred date"),
  expectedParticipants: z.coerce
    .number("Enter a number")
    .int("Enter a whole number")
    .positive("Enter a number greater than 0"),
  message: z.string().trim().optional(),
  consent: z.boolean().refine((v) => v === true, "You must give consent to continue"),
});
export type HostEvent = z.infer<typeof HostEventSchema>;

export const ContactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  institution: z.string().trim().optional(),
  phone: z.string().trim().min(10, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  state: z.enum(
    ENQUIRY_STATES.map((s) => s.value) as [string, ...string[]],
    "Select a state",
  ),
  message: z.string().trim().min(1, "Enter a message"),
});
export type Contact = z.infer<typeof ContactSchema>;
