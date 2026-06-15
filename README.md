# selfkind — MERN Recreation

A production-quality **MERN** recreation of the [selfkind.app](https://selfkind.app) wellness
website — a calm, editorial single-page brand site for a *skin · mind · body* wellness space.
This project reproduces the reference site's **design and functionality** for study purposes; it
is **not affiliated with selfkind** and ships only assets that are legal to reuse (open-source
fonts + clearly-marked placeholders for the original's licensed stock photography).

---

## Overview

| | |
|---|---|
| **Frontend** | React 18, Vite, React Router, Tailwind CSS, Framer Motion, React Hook Form, Lucide, Axios |
| **Backend** | Node.js, Express, MongoDB, Mongoose, express-validator, Helmet, Nodemailer, Multer |
| **Tests** | Vitest + Testing Library (client), Vitest + Supertest + mongodb-memory-server (server) |
| **Pages** | Home, Privacy Policy, Journal post, 404 |

### What was reproduced
- Header with logo lockup, desktop nav + animated mobile slide-in menu, scroll-aware background
- Announcement bar, hero with staggered text reveal + floating decorative orbs
- The three pillars (**skin / mind / body**) with alternating image/text rows and the original CTAs
  (Book now → external booking, Find out more → email, Read journal → anchor)
- Journal grid (API-driven with skeleton loading, empty + error states) and journal detail pages
- Subscribe (newsletter) and Contact forms with full client + server validation and real states
- Cookie consent banner (reference wording), Footer (address, directions, privacy link, copyright)
- A brand-styled **chatbot** (the reference has none — added per brief) with FAQ backend
- 404 page, React error boundary, toasts, SEO meta per route, accessibility + reduced-motion support

---

## Project structure

```
project-root/
├── client/                 # React + Vite frontend
│   ├── public/             # favicon, robots.txt, sitemap.xml, manifest, _redirects
│   └── src/
│       ├── assets/images/  # placeholder SVGs (replace with authorized assets)
│       ├── components/     # common, layout, forms, chatbot, sections, animations
│       ├── context/        # CookieConsent, Toast
│       ├── data/           # siteConfig, content, assets, journal, faq  (centralized content)
│       ├── hooks/          # useJournal, useChat, useSEO, useMediaQuery, …
│       ├── pages/          # Home, PrivacyPolicy, JournalPost, NotFound
│       ├── services/       # api.js (axios client)
│       ├── utils/          # chatMatcher (offline fallback)
│       └── test/           # vitest setup + tests
├── server/                 # Express + MongoDB backend
│   ├── config/             # env.js, db.js
│   ├── controllers/        # journal, contact, newsletter, chat
│   ├── data/               # faq.js, journalSeed.js
│   ├── middleware/         # validate, error, rateLimit
│   ├── models/             # ContactMessage, NewsletterSubscriber, JournalPost, ChatConversation
│   ├── routes/             # index + per-resource routers
│   ├── services/           # chatbotService, emailService
│   ├── utils/seed.js       # journal seeder
│   ├── tests/              # supertest API tests
│   ├── app.js / server.js
├── .env.example
└── package.json            # root scripts (concurrently)
```

---

## Installation

Requires **Node 18+**. (MongoDB optional — see below.)

```bash
# from the project root
npm run install:all        # installs root + client + server dependencies
```

Then create env files from the example:

```bash
cp .env.example server/.env     # paste the SERVER block
cp .env.example client/.env     # keep only the VITE_API_URL line (optional)
```

---

## Development

```bash
npm run dev        # runs client (http://localhost:5173) + server (http://localhost:5000)
npm run client     # frontend only
npm run server     # backend only
```

The Vite dev server proxies `/api` → `http://localhost:5000`, so no CORS setup is needed locally.

### Production build

```bash
npm run build      # builds client → client/dist
npm start          # runs the Express server (serve client/dist behind your own static host/CDN)
```

---

## MongoDB setup

The server reads `MONGODB_URI` (default `mongodb://127.0.0.1:27017/selfkind`).

- **Have MongoDB?** Start it locally or point `MONGODB_URI` at Atlas.
- **No MongoDB?** Set `USE_MEMORY_DB=true` to spin up an in-memory database (data not persisted) —
  handy for demos/CI. The app also **degrades gracefully**: if no DB is reachable, the journal falls
  back to bundled seed data and write endpoints return clear errors instead of crashing.

### Seed data

```bash
npm run seed       # upserts the journal posts into MongoDB (idempotent)
```

---

## Chatbot configuration

The chatbot supports three modes via `CHATBOT_MODE`:

- **`faq`** (default) — rule-based keyword matching against `server/data/faq.js`. No external service,
  fully functional offline. The client also keeps a local copy as an offline fallback and labels
  offline answers honestly.
- **`ai`** — set `CHATBOT_MODE=ai` plus `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`. The integration point
  is `server/services/chatbotService.js → generateAiReply()` (a guarded stub). **The API key is read
  on the server only and never sent to the client.** Until you wire a provider SDK there, the server
  falls back to FAQ rather than pretending to be connected.
- **External service** — add an integration layer in the same file when you have credentials.

Conversations are stored in MongoDB only when `PERSIST_CHATS=true`, and auto-expire after 30 days.

---

## Email (contact form)

Contact messages are always persisted. Email notification is optional:

```env
EMAIL_ENABLED=true
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...
EMAIL_FROM=selfkind <no-reply@selfkind.app>
CONTACT_RECIPIENT=info@selfkind.app
```

If disabled or misconfigured, submission still succeeds (message saved) and the response reports
`emailed: false` — submissions are never faked.

---

## Replacing placeholder assets

The reference site uses **licensed Getty stock images** that cannot be redistributed, so every image
is a clearly-marked placeholder SVG.

1. Drop your authorized images into `client/src/assets/images/` (or `client/public/images/`).
2. Update the matching `src` in **`client/src/data/assets.js`** — keep the listed `aspect` ratio to
   avoid layout shift, and set `placeholder: false` to hide the ribbon.
3. Replace `client/public/og-image.png` (1200×630) and the favicon if desired.

All asset paths, navigation, contact details, copy and external URLs live in `client/src/data/`
(`assets.js`, `siteConfig.js`, `content.js`, `journal.js`, `faq.js`) — edit content there, not in
components.

---

## API summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/journal` | List published journal posts (seed fallback) |
| GET | `/api/journal/:slug` | Single journal post |
| POST | `/api/contact` | Submit contact message (validated, sanitized, rate-limited) |
| POST | `/api/newsletter` | Subscribe email (idempotent) |
| POST | `/api/chat` | Chatbot reply (`message`, optional `conversationId`) |

---

## Testing

```bash
npm test            # client + server suites
npm run test:client
npm run test:server
npm run lint
```

---

## Deployment guidance

- **Client**: `npm run build` → deploy `client/dist` to any static host/CDN (Netlify, Vercel,
  Cloudflare). SPA routing fallback is provided (`client/public/_redirects`); add an equivalent
  rewrite rule on other hosts. Set `VITE_API_URL` to your API origin at build time.
- **Server**: deploy `server/` to a Node host (Render, Railway, Fly, a VM). Set all `server/.env`
  vars, point `MONGODB_URI` at managed MongoDB (Atlas), and set `CLIENT_URL` for CORS.

---

## Known limitations

- **Images**: placeholders only — original Getty photography is licensed and not redistributable.
- **Privacy policy**: the reference shows "coming soon"; this recreation uses clearly-labeled
  boilerplate.
- **Booking**: the *Book now* button links to the third-party `facesconsent.com` system, as on the
  reference (no payment flow is reproduced).
- **reCAPTCHA**: the reference contact form uses Google reCAPTCHA; this recreation uses server-side
  validation + rate limiting instead (no proprietary keys). Wire reCAPTCHA in if you have keys.
- **AI chatbot mode** requires your own authorized provider credentials.
- File attachments on the contact form capture the **file name** via JSON; binary upload (Multer) is
  scaffolded server-side — switch the endpoint to `multipart/form-data` to store files.

---

*This is a design/engineering study. Replace all branding, copy and assets with content you are
authorized to use before any public deployment.*
