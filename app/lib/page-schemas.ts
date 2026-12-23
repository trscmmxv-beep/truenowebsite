import { z } from "zod";
import { SPORTS } from "./schemas";

// ---------------------------------------------------------------------------
// Text pages: content/cities.json, content/sports.json, content/guides.json.
// Inside any text: [label](/path) becomes a link. In a headline, {words in
// braces} get the highlight colour.
// ---------------------------------------------------------------------------
const Text = z.string().min(1);

export const BlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("p"), text: Text }),
  z.object({ type: z.literal("list"), items: z.array(Text).min(1) }),
  z.object({ type: z.literal("steps"), items: z.array(z.object({ title: Text, body: Text })).min(1) }),
  z.object({ type: z.literal("table"), head: z.array(Text).min(2), rows: z.array(z.array(Text).min(2)).min(1) }),
  z.object({ type: z.literal("quote"), text: Text, by: Text }),
]);
export type Block = z.infer<typeof BlockSchema>;

export const SectionSchema = z.object({ heading: Text, blocks: z.array(BlockSchema).min(1) });
export type Section = z.infer<typeof SectionSchema>;

export const QuestionSchema = z.object({ question: Text, answer: Text });
export type Question = z.infer<typeof QuestionSchema>;

const PageBase = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  // Shown in Google: title up to about 60 characters, description up to about 155.
  title: Text.max(65),
  description: Text.max(160),
  // H1: the plain-words label, then the brand headline.
  label: Text,
  headline: Text,
  intro: Text,
  // Day of the last real change to the text (YYYY-MM-DD). Goes into sitemap.xml.
  updated: z.iso.date(),
  sections: z.array(SectionSchema).min(1),
  questions: z.array(QuestionSchema),
});

export const CityPageSchema = PageBase.extend({
  city: z.string(),
  state: z.string(),
  // Slugs of other city pages worth a look from here.
  nearby: z.array(z.string()),
});
export const CityPagesSchema = z.array(CityPageSchema);
export type CityPage = z.infer<typeof CityPageSchema>;

export const SportPageSchema = PageBase.extend({
  name: z.string(),
  // Slug in programmes.json and the matching name in centres.json; empty for Learn to skate.
  programme: z.string().optional(),
  sport: z.enum(SPORTS).optional(),
  image: z.string(),
  imageAlt: z.string(),
  serviceType: z.string(),
});
export const SportPagesSchema = z.array(SportPageSchema);
export type SportPage = z.infer<typeof SportPageSchema>;

export const GuideSchema = PageBase.extend({
  name: z.string(),
  summary: z.string(),
  published: z.iso.date(),
  sources: z.array(z.object({ label: z.string(), href: z.url() })),
  related: z.array(z.object({ label: z.string(), href: z.string() })),
});
export const GuidesSchema = z.array(GuideSchema);
export type Guide = z.infer<typeof GuideSchema>;

// content/districts.json: every district of Chhattisgarh, by division.
export const DivisionSchema = z.object({
  division: z.string(),
  districts: z.array(
    z.object({
      name: z.string(),
      // City pages with a Trueno centre in this district.
      cities: z.array(z.string()).optional(),
      // City pages in a neighbouring district (shared border).
      next: z.array(z.string()).optional(),
    }),
  ),
});
export const DivisionsSchema = z.array(DivisionSchema);
export type Division = z.infer<typeof DivisionSchema>;
