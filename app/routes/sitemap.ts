import { getSitemapEntries } from "../lib/pages.server";
import { absolute } from "../lib/site";

// /sitemap.xml, built from the same files as the pages, so it can never list a page that does not exist.
export function loader() {
  const urls = getSitemapEntries()
    .map(({ path, updated }) =>
      [
        "  <url>",
        `    <loc>${absolute(path)}</loc>`,
        ...(updated ? [`    <lastmod>${updated}</lastmod>`] : []),
        "  </url>",
      ].join("\n"),
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
