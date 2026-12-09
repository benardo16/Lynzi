# Lynzi

Landing page for [lynzi.io](https://lynzi.io), a Nairobi-based physical metals desk for copper cathode and 3T minerals (tin, tantalum, tungsten).

Built with [React Router 8](https://reactrouter.com/) in framework mode, with server-side rendering.

## Getting started

Requires Node 22 or later.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Project structure

```
app/
  root.tsx                 HTML shell, fonts, error page
  routes/home.tsx          Landing page: meta tags, form action, section layout
  components/
    nav.tsx                Header (solid on scroll, hides on scroll down)
    hero.tsx               Hero, compact access form, market clocks
    sections.tsx           Why Lynzi, Pit to port, Commodities, Process,
                           Compliance, Nairobi, Access, Footer
    access-form.tsx        "Request access" form (both variants)
  lib/
    content.ts             All copy, specs and image URLs — edit text here
    hooks.ts               Scroll reveals, scroll-linked effects, clocks
    waitlist.server.ts     Validates and forwards access requests (server only)
  app.css                  All styles (plain CSS, no framework)
```

Most copy changes only touch `app/lib/content.ts`.

## Access requests

Both "Request access" forms post to the home route's `action`, which validates the submission on the server and forwards it as JSON to `WAITLIST_WEBHOOK_URL`. The forms also work with JavaScript disabled.

```bash
cp .env.example .env
# then set WAITLIST_WEBHOOK_URL, e.g. a Formspree endpoint, a Zapier/Make webhook
# or a Google Apps Script web app that appends rows to a sheet
```

If `WAITLIST_WEBHOOK_URL` is not set, submissions are logged to the server console instead. A hidden honeypot field filters out simple spam bots.

Payload:

```json
{
  "email": "buyer@example.com",
  "company": "Acme Metals",
  "role": "buyer",
  "interest": ["copper", "tin"],
  "source": "hero",
  "submittedAt": "2026-12-08T16:00:00.000Z"
}
```

## Building for production

```bash
npm run build
npm start
```

Deploy the output of `npm run build` (`build/client` and `build/server`) to any Node host, or use the included `Dockerfile`:

```bash
docker build -t lynzi .
docker run -p 3000:3000 -e WAITLIST_WEBHOOK_URL=... lynzi
```

## Images and credits

Photos are loaded from Unsplash, Wikimedia Commons and the USGS; credits are in the page footer. The copper cathode photo is licensed CC BY-SA 3.0 and **requires** the attribution kept in the footer. Before launch, consider downloading the images into `public/` and serving them from lynzi.io.
