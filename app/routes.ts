import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("programmes", "routes/programmes.tsx"),
  route("schools", "routes/schools.tsx"),
  route("centres", "routes/centres.tsx"),
  route("events", "routes/events.tsx"),
  route("gallery", "routes/gallery.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("thank-you/proposal", "routes/thank-you-proposal.tsx"),
  route("thank-you/event", "routes/thank-you-event.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("terms", "routes/terms.tsx"),
] satisfies RouteConfig;
