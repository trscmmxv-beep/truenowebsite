import type { MetaDescriptor } from "react-router";

// ---------------------------------------------------------------------------
// What search engines and link previews read about a page. Every route builds
// its meta() with seo(), so title, description, canonical address and share
// picture always travel together.
// ---------------------------------------------------------------------------
export const SITE = {
  url: "https://truenosports.com",
  host: "truenosports.com",
  name: "Trueno Sports",
  shareImage: {
    path: "/share/trueno-sports.jpg",
    width: 1200,
    height: 630,
    alt: "Trueno Sports — roller skating academy from Durg, Chhattisgarh",
  },
  logo: "/share/trueno-crest-512.png",
} as const;

/** Full address of a page or file on the site: absolute("/centres") → https://truenosports.com/centres */
export function absolute(path: string): string {
  return path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
}

type Seo = {
  /** Path without a trailing slash, e.g. "/centres". */
  path: string;
  title: string;
  description: string;
  /** false keeps the page out of Google (thank-you pages, errors). */
  index?: boolean;
  type?: "website" | "article";
  published?: string;
  modified?: string;
  /** Structured data (schema.org), one object per entry. */
  jsonLd?: object[];
};

export function seo({
  path,
  title,
  description,
  index = true,
  type = "website",
  published,
  modified,
  jsonLd = [],
}: Seo): MetaDescriptor[] {
  const url = absolute(path);
  const image = absolute(SITE.shareImage.path);
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: index ? "index, follow, max-image-preview:large" : "noindex, follow" },
    ...(index ? [{ tagName: "link", rel: "canonical", href: url }] : []),
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE.name },
    { property: "og:locale", content: "en_IN" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: String(SITE.shareImage.width) },
    { property: "og:image:height", content: String(SITE.shareImage.height) },
    { property: "og:image:alt", content: SITE.shareImage.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    ...(published ? [{ property: "article:published_time", content: published }] : []),
    ...(modified ? [{ property: "article:modified_time", content: modified }] : []),
    ...jsonLd.map((data) => ({ "script:ld+json": data }) as MetaDescriptor),
  ];
}
