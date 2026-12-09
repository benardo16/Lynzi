# Lynzi

Landing page for [lynzi.io](https://lynzi.io), a physical metals desk for copper cathode and 3T minerals (tin, tantalum, tungsten), headquartered in Nairobi and selling worldwide.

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
                           Compliance, Markets, Access, Footer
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

Requests are delivered by [Formspree](https://formspree.io), which emails each one to the address on the Formspree account:

1. Create a free Formspree account and a new form. Copy its endpoint (`https://formspree.io/f/...`).
2. Put it in `.env` for local use, and set the same variable on your host for production:

   ```bash
   cp .env.example .env
   # WAITLIST_WEBHOOK_URL=https://formspree.io/f/...
   ```

3. Send one test request. Formspree may ask you to confirm the form by email before it delivers anything.

Each email has the subject "Lynzi access request: Buyer, Acme Metals", and its reply-to is the person who made the request, so replying goes straight to them.

If `WAITLIST_WEBHOOK_URL` is not set, submissions are logged to the server console instead. A hidden honeypot field filters out simple spam bots. Any other service that accepts a JSON POST (Zapier, Make, a Google Apps Script) also works.

Payload:

```json
{
  "_subject": "Lynzi access request: Buyer, Acme Metals",
  "_replyto": "buyer@example.com",
  "email": "buyer@example.com",
  "company": "Acme Metals",
  "role": "Buyer (refiner, smelter, trader or manufacturer)",
  "interested_in": "Copper cathode, Tin",
  "form": "Request access section",
  "submitted_at": "2026-12-08T16:00:00.000Z"
}
```

The site shows no public email address until `CONTACT_EMAIL` in `app/lib/content.ts` is set; until then it points people to the form.

## Building for production

```bash
npm run build
npm start   # reads .env if present
```

Deploy the output of `npm run build` (`build/client` and `build/server`) to any Node host, or use the included `Dockerfile`:

```bash
docker build -t lynzi .
docker run -p 3000:3000 -e WAITLIST_WEBHOOK_URL=... lynzi
```

## Images and credits

Photos are loaded from Unsplash, Wikimedia Commons and the USGS; credits are in the page footer. The copper cathode photo is licensed CC BY-SA 3.0 and **requires** the attribution kept in the footer. Before launch, consider downloading the images into `public/` and serving them from lynzi.io.
