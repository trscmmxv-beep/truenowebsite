# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Previewing the Production Build

Preview the production build locally:

```bash
npm run preview
```

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

Deployment is done using the Wrangler CLI.

To build and deploy directly to production:

```sh
npm run deploy
```

To deploy a preview URL:

```sh
npx wrangler versions upload
```

You can then promote a version to production after verification or roll it out progressively.

```sh
npx wrangler versions deploy
```

## Secrets

`POST /api/enquiry` (BUILD-SPEC.md §7.3) needs four secrets, set per environment via
`wrangler secret put <NAME>` — never committed to the repo:

- `GOOGLE_SA_KEY` — the JSON key for a Google service account with edit access to the
  enquiries Sheet (shared with the service account's `client_email`). Used to sign a JWT
  and append rows to a tab named `Enquiries`, in this column order: timestamp,
  institutionName, institutionType, contactName, designation, phone, email, city, state,
  studentCount, surfaceAvailable, surfaceType, programme, preferredStart, message.
- `SHEET_ID` — the target Google Sheet's ID (from its URL).
- `RESEND_KEY` — a Resend API key. The sending domain (`truenosports.com`) must be verified
  in Resend first.
- `TURNSTILE_SECRET` — the Cloudflare Turnstile secret key, paired with the public
  `VITE_TURNSTILE_SITE_KEY` build variable.

For local development, copy `.dev.vars.example` to `.dev.vars` and fill in real values —
`.dev.vars` is gitignored.

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
