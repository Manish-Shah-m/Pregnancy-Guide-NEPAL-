# Pregnancy Guide Nepal

A maternal health and wellness platform for mothers in Nepal: week-by-week pregnancy guidance, Nepali nutrition planning, warning-sign education, appointments and reminders, a private encrypted diary with mood reflection, baby care (breastfeeding, newborn care, vaccination, development, postpartum recovery), an article library, a moderated community, a Nepal healthcare facility finder (OpenStreetMap + OpenRouteService) and an admin console.

> **Medical responsibility.** All content is educational and cites WHO, UNICEF and Nepal Government sources. It never diagnoses or prescribes. Seed articles show **"Editorial review — awaiting clinician sign-off"** until a real clinician reviews them and an admin marks them *Clinically reviewed* with the reviewer's name. Before public launch, have qualified professionals review all medical content, and re-verify the vaccination schedule and emergency numbers (see [Content maintenance](#content-maintenance)).

---

## 1. Project overview

**Objectives** — give mothers reliable, private, easy-to-use guidance from the first week of pregnancy to the baby's first year, designed for Nepal (Nepali food, provinces/districts, National Immunization Programme, Nepali language).

**Target audience** — expecting mothers, new mothers, and family members/caregivers across Nepal, on mid-range Android phones with variable connectivity.

### Key features

| Module | What it does |
| --- | --- |
| **Home** | Editorial landing page with journey overview, week explorer, diary preview, baby care, finder and trust sections. |
| **My Pregnancy** (`/my-pregnancy`) | Personalised dashboard (week/day, trimester, EDD, progress ring, baby development, appointments, reminders, nutrition ideas, saved articles, recent activity). After delivery it switches to a **postnatal dashboard** (baby age, next vaccines, development stage, recovery, warning signs). |
| **Pregnancy timeline** (`/pregnancy`, `/pregnancy/week/1–40`) | Public due-date calculator (Naegele's rule, Nepal-time date maths, boundary-safe), interactive 40-week explorer, per-week pages (development, size, organs, symptoms, nutrition, self-care, medical considerations, milestones, questions for your health worker, FAQ structured data). |
| **Nutrition** (`/health/nutrition`) | Trimester guidance, 18 Nepali meals (breakfast/lunch/snack/dinner; vegetarian, egg, non-vegetarian), ingredients, preparation, notes, a saved day planner with completed-meal ticking, key nutrients, foods to include/limit, food safety, hydration. No supplement or dose prescriptions. |
| **Warning signs** (`/health/safety`) | Ten warning signs, each with *what it may indicate / why it matters / what to do*, emergency call panel, postpartum and newborn danger signs, mental-health crisis numbers. No questionnaires, no automated diagnosis. |
| **Appointments** (`/health/appointments`) | Create/edit/delete/complete appointments, calendar, upcoming and history views, reminders, optional email notifications (Vercel Cron), user-entered daily reminders (no doses are suggested). |
| **Mental wellness diary** (`/health/wellness`) | Journal-first, paper-style experience: mood check-ins (10 moods, intensity, factors), distraction-free journal with optional prompts, searchable history (timeline + colour calendar), reflection views (week ribbon, month colour calendar, distribution, month-by-month comparison), breathing exercises, education, helplines, data export. Text is **AES-256-GCM encrypted at rest**. |
| **Baby care** (`/baby/*`) | Breastfeeding guide (with latch diagram), newborn care, Nepal NIP vaccination guide with personal tracker and due dates, infant development by stage (newborn → 12 months), postpartum recovery. |
| **Article library** (`/discover/articles`) | Search, category filters, pagination, read time, bookmarks, recently viewed (on-device), related articles, share, print stylesheet, references, review dates, `MedicalWebPage` JSON-LD. |
| **Healthcare finder** (`/discover/find-care`) | Geolocation (explicit button), manual place search (Nominatim), province/district/type/distance/service filters, Leaflet map, route distance & time (OpenRouteService), directions link, verified vs unverified labelling, mobile list/map switcher with bottom sheet. |
| **Community** (`/discover/community`) | Categories, discussions, replies, first-name-only authors, reporting, guidelines, moderation. |
| **Admin** (`/admin`) | Analytics, article CMS (publish/archive, references, review status), pregnancy-week content overrides, facility management & verification, user roles/status, community moderation. |
| **Localisation** | English and Nepali for navigation, home hero, dashboard labels, warning signs, mood names, footer and emergency text; province/district lists; Devanagari digits and NPR formatting helpers. |
| **PWA / SEO** | Manifest + icons, service worker (public pages only), offline page, sitemap, robots, Open Graph image, dynamic metadata, FAQ/article structured data. |

> **Translation scope (honest note):** the interface chrome and safety-critical pages are translated by hand. Long-form educational content (articles, week text, guides) is currently English-only. Contributions of reviewed Nepali translations are the top item in [Future improvements](#future-improvements).

---

## 2. Technology stack

- **Frontend:** Next.js 16 (App Router, React 19), TypeScript, Tailwind CSS v4, Motion (`motion/react`), Recharts, Lucide icons. Self-hosted fonts via Fontsource (Fraunces, Newsreader, Figtree, Caveat, Noto Devanagari).
- **Backend:** Next.js Server Actions and Route Handlers on Node.js, Zod validation.
- **Database:** MongoDB Atlas via Mongoose (cached connection for serverless).
- **Authentication:** custom, email + password — bcrypt (12 rounds), signed JWT (`jose`, HS256) in an HTTP-only, SameSite=Lax, Secure cookie; email verification and password reset via hashed single-use tokens; role-based access (`user`, `editor`, `admin`).
- **Mapping & routing:** Leaflet + OpenStreetMap tiles, Overpass API (facilities), Nominatim (geocoding), OpenRouteService (routing) — all external calls made server-side except tiles.
- **Email:** Resend REST API (optional).
- **Deployment:** Vercel (+ Vercel Cron), MongoDB Atlas.

Design system "Dusk & Paper": midnight navy, warm paper, dusty rose, lavender, soft coral and blue-grey; each product area re-maps accent colours (`.area-*` classes in `src/app/globals.css`); the diary uses ruled-paper styling with a handwriting face.

---

## 3. Project structure

```
src/
  app/
    (auth)/            login, register, forgot-password, reset-password, verify-email
    my-pregnancy/      protected dashboard + setup
    pregnancy/         public calculator, timeline, week/[week]
    health/            hub, nutrition, safety, appointments, wellness/{,pages,reflect,care}
    baby/              hub, breastfeeding, newborn-care, vaccination, development, postpartum
    discover/          hub, articles, articles/[slug], find-care, community, community/[id], guidelines
    admin/             analytics, articles, weeks, facilities, users, moderation
    account/  about/  privacy/  terms/  contact/  offline/
    api/               health, facilities, geocode, route, account/export, cron/reminders
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg error.tsx not-found.tsx
  actions/             Server Actions: auth, account, pregnancy, health, wellness, community, admin
  components/          UI building blocks (Chrome, WeekExplorer, NutritionPlanner, Diary*, FinderApp, Admin*, …)
  data/                Reviewed content: weeks, nutrition, safety, baby (incl. vaccination), wellness, articles, community
  lib/                 db, models, auth, crypto, ratelimit, email, i18n, pregnancy, content, queries, nepal, geo, images
  db/ + drizzle.config.json   leftovers from the starter template; NOT used by the app
public/                sw.js, icons/ (PWA)
scripts/seed-admin.mjs create the first administrator
vercel.json            cron schedule for reminder emails
.env.example
```

---

## 4. Prerequisites

- Node.js **20.9+** (22 recommended) and npm
- Git
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account (free M0 tier works)
- A [Vercel](https://vercel.com) account for deployment
- Optional: OpenRouteService and Resend accounts

---

## 5. Installation

```bash
git clone <your-repo-url> pregnancy-guide-nepal
cd pregnancy-guide-nepal
npm install
cp .env.example .env.local
```

Then configure MongoDB Atlas (section 6), edit `.env.local` (section 7), and run:

```bash
# create the first administrator (reads ADMIN_* and MONGODB_* from .env.local)
node --env-file=.env.local scripts/seed-admin.mjs

npm run dev            # http://localhost:3000
npm run build          # production build
npm run start          # serve the production build
```

Starter articles are imported automatically the first time the article library is read (and can be re-imported from **Admin → Analytics → Import starter articles**; existing articles are never overwritten).

---

## 6. MongoDB Atlas configuration

1. **Create an account** at mongodb.com/atlas and create a **project**.
2. **Create a cluster** (Shared / M0 is fine for development). Choose a region close to your users and to your Vercel region.
3. **Create a database user**: *Security → Database Access → Add New Database User* → password authentication → role **Read and write to any database** (or restrict to your database). Use a strong generated password; avoid `@ : / ?` or URL-encode them.
4. **Network access**: *Security → Network Access*. Vercel uses dynamic IP addresses, so for Vercel deployments you must allow `0.0.0.0/0` (anywhere) — this is safe **only** with a strong database password; consider Atlas Private Endpoints/VPC peering (paid tiers) or Vercel's Atlas integration for stricter setups. For local development you can instead add just your own IP.
5. **Connection string**: *Database → Connect → Drivers → Node.js* → copy `mongodb+srv://…`, replace `<password>`, and place it in `MONGODB_URI`.
6. **Database name**: set `MONGODB_DB` (e.g. `pregnancy_guide_nepal`). The database and collections are created automatically on first write.
7. **Initialisation & indexes**: nothing to run manually. Mongoose creates indexes on first connection: unique `users.email`; 2dsphere on `healthcarefacilities.location`; weighted text index and `status+publishedAt` on `articles`; `userId+date` on appointments/meal plans; `userId+at` on mood and journal entries; TTL indexes on `ratelimits` and `analyticsevents`.
8. **Connection management**: `src/lib/db.ts` caches the Mongoose connection on `globalThis`, so warm serverless invocations reuse one pooled connection (`maxPoolSize: 10`, `bufferCommands: false`).

### Collections

Mongoose pluralises model names. Per-user data is always filtered by `userId` from the verified session.

| Collection | Purpose |
| --- | --- |
| `users` | Account, role (`user`/`editor`/`admin`), persona, status, language, province/district. *(User profile and roles are embedded here rather than in separate `userProfiles`/`userRoles` collections.)* |
| `pregnancyprofiles` | LMP, EDD, status (pregnant/delivered), birth date, diet preference. |
| `pregnancyweekcontents` | Optional admin overrides for week text. Base 40-week content lives in `src/data/weeks.ts`. |
| `articles` | CMS articles with references, review status/date, views. |
| `bookmarks` | `userId + slug` (unique). |
| `appointments`, `reminders` | Appointments with reminder settings; daily user reminders. |
| `mealplans` | One document per user per day with `slot/mealId/done`. |
| `moodentries`, `journalentries` | Mood check-ins and diary pages. Titles, text and notes are encrypted. |
| `vaccinationrecords` | Vaccines marked as given. |
| `healthcarefacilities` | Admin-managed facilities with GeoJSON `location`, verification flag. |
| `communityposts`, `communitycomments`, `communityreports` | Community content and moderation queue. |
| `analyticsevents` | Aggregate-only events (week views, searches, finder searches), TTL 400 days. |
| `ratelimits`, `auditlogs` | Fixed-window rate limiting (TTL) and admin audit trail. |

The nutrition, breastfeeding, newborn, vaccination and infant-development guides are structured, reviewed content in `src/data/*` (versioned in git, with a verification date) rather than database documents; articles cover the editorial/CMS use case.

---

## 7. Environment variables

Copy `.env.example` to `.env.local`. **Never commit real values.**

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | ✔ | Atlas connection string. Server-only. |
| `MONGODB_DB` | recommended | Database name. |
| `AUTH_SECRET` | ✔ (prod) | Signs session JWTs. `openssl rand -base64 48`. |
| `NEXT_PUBLIC_APP_URL` | ✔ (prod) | Public site URL for emails, sitemap and metadata. |
| `JOURNAL_ENCRYPTION_KEY` | recommended | Key for diary encryption (falls back to `AUTH_SECRET`). **Do not change after launch** or existing entries become unreadable. |
| `ORS_API_KEY` | optional | OpenRouteService key for route distance/time. Without it the finder shows straight-line distance and an OpenStreetMap directions link. |
| `OVERPASS_URL`, `NOMINATIM_CONTACT` | optional | Override Overpass endpoint; contact string for Nominatim's User-Agent policy. |
| `RESEND_API_KEY`, `EMAIL_FROM` | optional | Transactional email (verification, reset, reminders). Without a key emails are only printed to the server log in development. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | optional | Shown on the contact page. |
| `CRON_SECRET` | optional | Bearer token Vercel Cron uses for `/api/cron/reminders`. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` | seed only | Used by `scripts/seed-admin.mjs`. |

The app boots without `MONGODB_URI` (public pages use built-in content and `/api/health` still passes), but accounts and personal features need the database.

---

## 8. External API configuration

- **OpenStreetMap tiles** — standard `tile.openstreetmap.org` tiles with attribution, loaded by the browser. Respect the [tile usage policy](https://operations.osmfoundation.org/policies/tiles/); for heavy traffic switch to a commercial/self-hosted tile provider in `src/components/FinderApp.tsx`.
- **Overpass API** (`/api/facilities`) — searches `amenity=hospital|clinic|doctors` and `healthcare=*` around the user's point server-side. Results are marked **Unverified (OpenStreetMap)**. Service filters and opening hours are never invented.
- **Nominatim** (`/api/geocode`) — manual place search restricted to Nepal; identifies the app, is rate-limited (20/10 min per IP) and cached for a day, in line with its usage policy.
- **OpenRouteService** (`/api/route`) — sign up at openrouteservice.org, create a token, set `ORS_API_KEY`. Uses `POST /v2/directions/driving-car/geojson`. The key never reaches the browser.
- **Resend** — create an API key, verify a sending domain, set `RESEND_API_KEY` and `EMAIL_FROM`.

Verified facilities are added by an admin (**Admin → Facilities**) and always appear first. We do not ship made-up facility data.

---

## 9. Deployment on Vercel

1. Push the repository to GitHub.
2. In Vercel: **Add New → Project →** import the repo (framework preset: Next.js).
3. Add the environment variables from section 7 (Production and Preview).
4. Deploy. After the first deploy run the admin seed **locally** against the production URI (or temporarily set the env vars locally): `node --env-file=.env.production.local scripts/seed-admin.mjs`.
5. **Custom domain:** Project → Settings → Domains → add your domain and follow the DNS instructions; update `NEXT_PUBLIC_APP_URL` and redeploy.
6. **Cron:** `vercel.json` schedules `/api/cron/reminders` daily at 01:00 UTC. Set `CRON_SECRET` so Vercel authenticates the call. (Hobby plans allow daily crons only.)
7. Verify `https://<your-domain>/api/health` returns `{"ok":true,…}`.

Always test with `npm run build && npm run start` before deploying.

---

## 10. Architecture notes

### Authentication
Register → bcrypt hash → `users` document → verification token (stored hashed, 48 h) emailed → signed JWT cookie (`pgn_session`, 30 days). `getSessionLite()` (JWT only) drives the header; `getSessionUser()`/`requireUser()` reload the user from MongoDB on every protected request so suspended or deleted accounts lose access immediately. Password resets use one-hour single-use hashed tokens and a response that never reveals whether an email exists. Layout-level guards protect `/my-pregnancy`, `/health/wellness`, `/admin`, etc.; every Server Action re-checks the session itself.

### Authorisation & privacy
- Every personal query filters by the session's `_id`; there is no endpoint that takes a user id from the client.
- Diary/mood text is encrypted (`src/lib/crypto.ts`). Admin pages query account fields only; there is no admin view of diary, mood or pregnancy data.
- Roles: `admin` (everything), `editor` (articles, week content, moderation), `user`.
- Account deletion removes all linked records; `/api/account/export` returns a user's own data (decrypted) as JSON.

### Security practices
Rate limiting (MongoDB-backed, works across serverless instances) on login, register, reset, finder, geocode, routing, posts, comments and reports; Zod validation on every action; secure cookies; security headers (`next.config.ts`); no raw HTML rendering (article bodies use a small safe renderer); external calls proxied server-side with timeouts; safe error messages; audit log of admin actions; service worker never caches private routes or API responses.

### API routes

| Route | Method | Notes |
| --- | --- | --- |
| `/api/health` | GET | Liveness; reports whether the DB is configured. |
| `/api/facilities` | GET | `lat, lon, radius, type, province, district, service`; merges verified DB listings (geospatial) and Overpass results. |
| `/api/geocode` | GET | `q` — Nominatim proxy limited to Nepal. |
| `/api/route` | GET | `fromLat, fromLon, toLat, toLon` — OpenRouteService proxy. 501 when no key. |
| `/api/account/export` | GET | Authenticated JSON export of the user's data. |
| `/api/cron/reminders` | GET | Bearer `CRON_SECRET`; sends appointment reminder emails. |

All other mutations are Server Actions in `src/actions/`.

### Admin setup
Run the seed script (section 5) with `ADMIN_EMAIL` / `ADMIN_PASSWORD` set in your private environment — credentials are never in the repo. Sign in, open **Admin**, promote editors from **Users**, add verified facilities, and (after clinician review) edit each article's *Medical review* panel.

### Content maintenance
- **Vaccination schedule** — `src/data/baby.ts` (`VACCINES`, `VACCINE_VERIFIED_ON`). Cross-checked against the MoHP National Immunization Programme schedule (including the 2025 revision: PCV 6/10 weeks + 9 months, fIPV 14 weeks + 9 months, MR 9 + 15 months, JE 12 months, typhoid conjugate 15 months, Td in pregnancy). Re-verify with MoHP/DoHS and update the date whenever the programme changes.
- **Emergency numbers** — `src/lib/nepal.ts` (`CONTACTS_VERIFIED_ON`): 102 ambulance, 100 police, 1145 women, 1098 child, 1166 Patan Mental Hospital crisis line, TPO Nepal 16600102005. Re-check periodically.
- **Articles** — managed in the admin console; **never** mark an article *Clinically reviewed* unless a named clinician actually reviewed it.

---

## 11. Testing performed

Before delivery the production build was run against a throw-away MongoDB and an automated HTTP script verified: all public pages return 200; protected/admin routes redirect anonymous users; registration, session cookie, pregnancy setup and dashboard week calculation; login failure/success and safe `next` redirects; duplicate email rejection; generic forgot-password response; role enforcement (user blocked from admin, admin allowed on all admin pages); data export; facilities API validation (outside-Nepal rejection, graceful Overpass failure) and routing fallback; index creation. The interactive map (Leaflet), charts and client-side flows should additionally be tested in a browser on real devices — including geolocation permission granted/denied — and on a Vercel preview deployment with your Atlas cluster.

---

## 12. Troubleshooting

| Problem | Fix |
| --- | --- |
| "The database is not configured yet" | Set `MONGODB_URI` (and redeploy on Vercel). |
| `MongoServerSelectionError` | Atlas Network Access does not include your IP / `0.0.0.0/0` for Vercel; or wrong password (URL-encode special characters). |
| Cannot sign in on production | `AUTH_SECRET` missing/changed; cookies need HTTPS. |
| No emails | `RESEND_API_KEY` unset or sender domain unverified. In development the email body is printed in the server log, and links are shown in the UI. |
| Route distance missing | `ORS_API_KEY` not set — the app falls back to straight-line distance and an OSM directions link. |
| "OpenStreetMap data could not be loaded" | Public Overpass server busy; retry, or set `OVERPASS_URL` to another instance. |
| Diary entries blank after a deploy | `JOURNAL_ENCRYPTION_KEY`/`AUTH_SECRET` changed — restore the old key. |
| Map tiles blocked | Ensure your CSP (if you add one) allows `tile.openstreetmap.org`. |

---

## 13. Screenshots

Screenshots are not committed to the repository. Run `npm run dev` and capture the home page, week page, dashboard, diary, finder and admin console, then add them to a `docs/` folder and link them here.

---

## Future improvements

- Reviewed Nepali translations of all articles, week pages and guides; Bikram Sambat (BS) calendar display for due dates and appointments.
- Clinician review workflow with named reviewers per article and review reminders.
- Push notifications for reminders and vaccination due dates; offline-first caching of public articles beyond visited pages.
- Admin-managed nutrition/vaccination datasets stored in MongoDB with versioning.
- Verified facility import tooling (CSV) and facility feedback reports.
- Automated end-to-end tests (Playwright) and accessibility audits with real assistive technology.
- Two-factor authentication for staff accounts.

© Pregnancy Guide Nepal. Photography via Pexels (credits on the About page). Map data © OpenStreetMap contributors.
