import { useEffect } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsApp";
import { NotFound } from "./components/NotFound";
import { ANALYTICS_SNIPPET, trackContactClicks } from "./lib/analytics";
import { NOT_FOUND_META } from "./lib/not-found";
import displayFont from "./assets/fonts/barlow-condensed-latin-800-normal.woff2?url";
import textFont from "./assets/fonts/inter-latin-variable.woff2?url";
import "./app.css";

export const links: Route.LinksFunction = () => [
  // The two fonts of the first screen, fetched together with the page.
  { rel: "preload", href: displayFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "preload", href: textFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
  { rel: "icon", href: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
  { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
];

// Pages set their own head with seo(). This one is used only when a page cannot be shown.
export function meta({ error }: Route.MetaArgs) {
  if (isRouteErrorResponse(error) && error.status === 404) return NOT_FOUND_META;
  return [{ title: "Trueno Sports" }, ...(error ? [{ name: "robots", content: "noindex" }] : [])];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#191512" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: ANALYTICS_SNIPPET }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useEffect(() => {
    document.addEventListener("click", trackContactClicks);
    return () => document.removeEventListener("click", trackContactClicks);
  }, []);

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something went wrong";
  let details = "An unexpected error occurred. Please load the page again, or use the menu above.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <>
        <Header />
        <NotFound />
        <Footer />
        <WhatsAppButton />
      </>
    );
  }

  if (isRouteErrorResponse(error)) {
    message = "Error";
    details = error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <>
      <Header />
      <main className="px-6 py-24">
        <div className="mx-auto max-w-[800px]">
          <h1 className="font-display text-h2 font-extrabold text-carbon">{message}</h1>
          <p className="mt-4 text-body text-ash">{details}</p>
          {stack && (
            <pre className="mt-6 w-full overflow-x-auto bg-mist p-4 text-sm">
              <code>{stack}</code>
            </pre>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
