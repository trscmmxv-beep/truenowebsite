import { SITE } from "./site";

/** Head of an error page: a title for people, "noindex" for Google. */
export const NOT_FOUND_META = [
  { title: `Page not found | ${SITE.name}` },
  { name: "robots", content: "noindex, follow" },
];
