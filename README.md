# Pukar Gautam — Portfolio

A single-page portfolio built with Next.js (App Router, TypeScript, Tailwind CSS) and MongoDB.
Recruiters can filter the page to their role type ("recruiter lens"), and download a tailored
one-page PDF CV for each category. Every piece of content — name, contact info, categories,
experience, skills, certifications, education, additional info, the default lens, and the Gmail
sender credentials — lives in MongoDB and is editable from a private `/admin` dashboard. There is
no public registration; a single admin account is created once by a seed script.

## 1. MongoDB

Point `MONGODB_URI` at either:

- **Local** — install MongoDB Community Edition (`brew install mongodb-community` on macOS,
  or see [mongodb.com/docs/manual/installation](https://www.mongodb.com/docs/manual/installation/))
  and use `mongodb://localhost:27017/portfolio`.
- **Atlas (free tier)** — create a free cluster at
  [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas), add a database user, allow your
  IP (or `0.0.0.0/0` for simplicity), and copy the connection string it gives you.

## 2. Environment variables

Copy `.env.local.example` to `.env.local` and fill in:

```bash
MONGODB_URI=mongodb://localhost:27017/portfolio   # or your Atlas connection string

# Signs the admin session cookie. Generate with: openssl rand -hex 32
AUTH_SECRET=

# Encrypts the Gmail app password at rest in the database. Generate with: openssl rand -hex 32
ENCRYPTION_KEY=

# Used ONCE by `npm run seed` to create the single admin account.
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=choose-a-strong-password

# Optional — if set, the seed script carries these into the database so you don't have to
# re-enter them in the dashboard. Not read at runtime after seeding.
GMAIL_USER=
GMAIL_APP_PASSWORD=
```

## 3. Install, seed, run

```bash
npm install
npm run seed   # creates the admin account + migrates the initial content into MongoDB
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site, and
[http://localhost:3000/admin/login](http://localhost:3000/admin/login) to sign in with the
`ADMIN_EMAIL` / `ADMIN_PASSWORD` you set above.

`npm run seed` is **idempotent** — it only fills in collections that are empty, so re-running it
later (e.g. after a fresh deploy) never overwrites content you've since edited from the dashboard.

## The admin dashboard

Everything on the public site is editable from `/admin`, with changes going live immediately:

- **Personal Info** — name, location, phone, email, LinkedIn
- **Categories / Tabs** — the recruiter lens tabs; add, rename, reorder, or delete (a category's
  slug is generated from its label and can't change afterwards, since experience/skills/
  certifications reference it — deleting a category that's still in use is blocked until you
  reassign or remove that content)
- **Profile Summaries** — the title line and paragraph shown for each lens, plus a combined "Full
  CV" version
- **Experience, Skills, Certifications, Education, Additional Info** — full CRUD, each with an
  explicit display order
- **Settings & Email** — the default lens on page load, and the Gmail sender address/app password
  used by the contact form (the app password is encrypted at rest and never displayed again after
  saving — there's a "Send Test Email" button to confirm it works)
- **Account** — change the admin password (requires the current one)

### Generating a Gmail App Password

1. Go to your [Google Account](https://myaccount.google.com/) → **Security**.
2. Turn on **2-Step Verification** if it isn't already enabled (required for App Passwords).
3. Go to **2-Step Verification → App passwords**.
4. Create a new app password (name it something like "Portfolio Contact Form").
5. Google generates a 16-character password — enter it in `/admin/settings`.

This is free and doesn't require any third-party email service.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository (the free Hobby plan
   is enough).
3. In the Vercel project's **Settings → Environment Variables**, add `MONGODB_URI`, `AUTH_SECRET`,
   and `ENCRYPTION_KEY` (an Atlas connection string is required in production — a local MongoDB
   instance won't be reachable from Vercel).
4. Deploy once, then run `npm run seed` **locally** with that same `MONGODB_URI` (plus
   `ADMIN_EMAIL`/`ADMIN_PASSWORD`) to create the admin account and seed content in the production
   database — the seed script is a one-off CLI step, not part of the deployed app.
5. Log in at `https://your-domain/admin/login` and fill in Gmail settings and any remaining
   content from the dashboard.

## Security notes

- Passwords are hashed with bcrypt; sessions are signed JWTs in an `httpOnly`, `secure`,
  `sameSite=lax` cookie, verified by `proxy.ts` (Next.js's Edge-runtime request gate) on every
  `/admin/*` request, with each Server Action re-verifying the session server-side too.
- The Gmail app password is encrypted (AES-256-GCM) before being stored, using `ENCRYPTION_KEY`.
- Login is rate-limited (5 attempts / 10 minutes per IP, in-memory) with a generic "invalid email
  or password" error — this resets on server restart/cold start, which is a reasonable deterrent
  for a single-admin personal site but not a substitute for a dedicated rate limiter at scale.
- There is no registration route anywhere — the only way to create an admin account is
  `npm run seed`, run locally with direct database access.

## Tech

- Next.js (App Router) + TypeScript + Tailwind CSS
- MongoDB (official `mongodb` driver, no ORM) for all content and settings
- `bcryptjs` + `jose` for auth (password hashing + signed session JWTs)
- `@react-pdf/renderer` for client-side, ATS-friendly PDF CV generation, sourced from the same
  data the page loaded — no separate PDF pipeline to keep in sync
- Nodemailer + Gmail SMTP for the contact form, credentials managed from `/admin/settings`
- Handwriting font (Caveat) for headings/accents, Inter for body text, on the public site — the
  admin dashboard is intentionally plain/functional, like the PDF output
