# Masih Uddin — Personal Portfolio

An editorial, paper-and-ink portfolio for **Masih Uddin**, a third-year B.Tech Computer Science Engineering student, Full Stack Developer, and AI/LLM enthusiast.

Built with Next.js (App Router), React, TypeScript, and handcrafted CSS. No UI kit, no tracking scripts, no exposed secrets.

---

## Highlights

- **One deliberate visual direction** — a reviewer’s desk: warm paper, dark ink, a single vermilion accent, Newsreader display type over Instrument Sans, and code-built profile/review sheets instead of decorative gradients or glows.
- **Hand-inked icon family** — every UI icon is a custom inline SVG drawn on a 24px grid, with a single vermilion detail on selected icons and a matching M-and-tick monogram used in the header, footer, favicon, and OG images.

- **Single-page portfolio** — Home, About, Skills, Experience, Projects, Achievements, and Contact, plus a downloadable resume.
- **Honest content model** — every claim is grounded in supplied resume/experience details. Skills are labelled as *Working knowledge*, *Familiar — developing*, or *Learning*, and unverified HackerRank stats/badges are not invented.
- **Project case studies** — five filterable project cards, each with a dedicated detail page (`/projects/[slug]`) and custom inline SVG artwork.
- **Secure contact form** — client + server validation via one shared schema, honeypot field, human-timing check, in-memory IP rate limiting, request-size guard, HTML escaping for email, and Resend delivery (with a local-file fallback for development).
- **SEO ready** — unique titles/descriptions, canonical URLs, Open Graph and Twitter cards, dynamic OG images, JSON-LD Person/WebSite schema, `sitemap.xml`, `robots.txt`, and web app manifest.
- **Accessible & responsive** — semantic landmarks, skip link, keyboard-friendly navigation, visible focus rings, `prefers-reduced-motion` support, and layouts tuned from 360px phones to wide desktops.
- **Hardened defaults** — security headers (`nosniff`, frame denial, referrer policy, permissions policy, COOP, HSTS), `poweredByHeader` disabled, `noindex` on the resume PDF, and no API keys in client code.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, handcrafted CSS (`src/app/globals.css`) |
| Language | TypeScript |
| Icons | Custom hand-inked inline SVG icon family + brand icons (no icon library) |
| Fonts | Newsreader (display), Instrument Sans (body and labels) via `next/font/google` |
| Email | Resend REST API (optional for local dev) |
| OG images | `next/og` (`ImageResponse`) |

**Requires Node.js 20.9+** (Node 20.18 LTS was used for development and verification).

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure environment variables
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run TypeScript with `--noEmit` |

---

## Content Editing Map

All copy and data live in typed files under `src/content/`. Edit these — not the components — to update the site.

| File | What it controls |
| --- | --- |
| `src/content/profile.ts` | Name, role, availability, location, email, site URL, resume path, SEO keywords, social links, nav items |
| `src/content/skills.ts` | Skill categories, skills, and honest proficiency levels (`working`, `familiar`, `learning`), plus tools strip |
| `src/content/experience.ts` | Experience timeline cards, focus tags, and confidentiality note |
| `src/content/projects.ts` | Project case studies (overview, contributions, highlights, tech, evidence note, optional links), filters, and accents |
| `src/content/achievements.ts` | Education details, certifications, HackerRank copy, verified achievements list, GitHub card data |

Supporting files:

- `src/app/globals.css` — design tokens (colors, fonts, radii, spacing) and every component style, including responsive and reduced-motion rules.
- `src/app/layout.tsx` — root metadata, fonts, skip link, header/footer composition.
- `src/app/page.tsx` — home page composition and JSON-LD.
- `src/app/projects/[slug]/page.tsx` — case-study template.
- `public/Masih-Uddin-Resume.pdf` — the downloadable resume. Replace this file to update it (keep the same filename, or update `resumePath` in `profile.ts`).

### Adding a project

Add a new object to `projects` in `src/content/projects.ts` using an existing `art` variant (`llm`, `web`, `vision`, `frames`, `chart`) and `accent` (`violet`, `cyan`, `emerald`, `sky`, `amber`). The `accent` value is kept as content metadata; the visual system uses one vermilion accent across every card. The home grid, filters, detail page, next-project link, sitemap, and OG image all pick it up automatically.

Project entries include optional `githubUrl` and `demoUrl` fields. They are intentionally unset where no public repository or live demo exists — the UI shows an honest "case study only" note instead.

---

## Contact Form Setup

The form posts to `POST /api/contact` ([`src/app/api/contact/route.ts`](src/app/api/contact/route.ts)).

### Validation & anti-spam

- Shared validation in `src/lib/contact.ts` runs in the browser and again on the server (never trust the client).
- Limits: name 2–80 chars, valid email, subject 3–120 chars, message 20–1,200 chars, max 2 URLs.
- Honeypot field (`website`) — hidden from people, silently dropped when filled.
- Minimum fill time (`startedAt`, 2.5 s) — rejects instant bot submissions.
- Rate limit — 5 requests per 10 minutes per IP (`src/lib/rate-limit.ts`, in-memory, suitable for a single region).
- Requests over 16 KB are rejected with `413`.

### Email delivery with Resend

1. Create a [Resend](https://resend.com) account and API key.
2. Verify your sending domain (e.g. `masihuddin.dev`).
3. Set the variables in `.env.local` (and in your hosting provider's dashboard):

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=uddinmasih882@gmail.com
CONTACT_FROM_EMAIL=Portfolio <hello@masihuddin.dev>
```

When `RESEND_API_KEY` is set, the route sends the enquiry through Resend with the visitor's address set as `reply_to`.

### Behavior without Resend

| Environment | Behavior |
| --- | --- |
| `npm run dev` | Valid messages are appended to `.data/contact-messages.jsonl` (gitignored, permissions `0600`) |
| Production, no `RESEND_API_KEY` | Returns `503` with a message asking the visitor to email directly |
| Production + `CONTACT_FILE_FALLBACK=true` | Appends to `.data/contact-messages.jsonl` (self-hosted setups with a persistent disk only) |

> On serverless platforms (Vercel, Cloudflare), local files are ephemeral — always configure Resend in production.

---

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public origin used for canonical URLs, Open Graph, sitemap, robots, JSON-LD. Defaults to `https://masihuddin.dev` |
| `RESEND_API_KEY` | Production | Resend API key for contact-form email delivery |
| `CONTACT_TO_EMAIL` | No | Recipient inbox. Defaults to `uddinmasih882@gmail.com` |
| `CONTACT_FROM_EMAIL` | With Resend | Verified sender, e.g. `Portfolio <hello@masihuddin.dev>` |
| `CONTACT_FILE_FALLBACK` | No | Set to `true` to allow file-based storage in production |

Only `NEXT_PUBLIC_SITE_URL` is exposed to the browser. Never prefix secrets with `NEXT_PUBLIC_`.

---

## Deployment

### Vercel (recommended)

1. Push this folder to a Git repository.
2. Import the repo in Vercel — framework is auto-detected as Next.js (no build settings needed).
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
4. Add `masihuddin.dev` (or your domain) in **Project → Settings → Domains** and point DNS as instructed.
5. Deploy; Vercel serves HTTPS automatically.

### Cloudflare

Cloudflare does not run a stock Next.js server directly on Pages. Use the **OpenNext Cloudflare adapter** (`@opennextjs/cloudflare`) to deploy to Cloudflare Workers, or host the frontend on Cloudflare Pages with a Node server elsewhere.

When deploying to Cloudflare:

- Set the same environment variables (especially `RESEND_API_KEY`).
- Rely on Resend email delivery rather than the local-file fallback.
- The API route uses `runtime = "nodejs"` for Resend/`fetch` and optional filesystem fallback; enable Node compatibility if your adapter requires it.

### Self-hosting (VPS / Docker)

```bash
npm ci
npm run build
RESEND_API_KEY=... CONTACT_FROM_EMAIL="..." NEXT_PUBLIC_SITE_URL=https://masihuddin.dev npm run start
```

Run behind HTTPS (reverse proxy such as Caddy/Nginx) so the HSTS header and secure cookies/headers behave correctly.

### HTTPS & security headers

`next.config.ts` applies the following to every route:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`

PDF files additionally receive `X-Robots-Tag: noindex` and a one-day cache policy.

---

## SEO Checklist

- [x] Unique home title/description; per-project titles, descriptions, and canonicals
- [x] Open Graph + Twitter cards with dynamically generated 1200×630 images (`/opengraph-image`, `/projects/[slug]/opengraph-image`)
- [x] JSON-LD `Person` + `WebSite` on the home page
- [x] `sitemap.xml` including all project case studies
- [x] `robots.txt` allowing the site and blocking `/api/`, referencing the sitemap
- [x] Web app manifest and `/icon.svg`
- [x] `lang="en"`, semantic headings, landmarks, and descriptive link labels
- [x] `prefers-reduced-motion` and no-script fallbacks for reveal animations

After the first production deploy, submit `https://masihuddin.dev/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

---

## Verification Notes & Items to Confirm

These are intentional placeholders or open checks — update them when the details are confirmed:

1. **HackerRank profile URL** — no handle could be verified from the supplied materials. `socialLinks.hackerrank` in `src/content/profile.ts` currently points to `https://www.hackerrank.com/` with a `TODO(verify)` comment. Replace it with the real profile URL, and add confirmed rank/badges/certifications to `verifiedAchievements` in `src/content/achievements.ts` (the UI renders verified items only).
2. **Resume file** — `public/Masih-Uddin-Resume.pdf` is copied from the supplied resume. Replace it if the resume changes, and confirm the phone number/other personal details in it are intended to be public.
3. **Project links** — `githubUrl` / `demoUrl` are only set where public evidence exists. Add real repository or demo URLs to the relevant entries in `src/content/projects.ts` when available, and update the status/evidence wording at the same time.
4. **Production email** — verify a sending domain in Resend, set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`, then send one real test message from the deployed site.
5. **Domain** — `https://masihuddin.dev` is used as the default canonical origin. Update `NEXT_PUBLIC_SITE_URL` if a different domain is used.
6. **OG/verification assets** — optionally add a real profile photo to `src/content`/`public` and reference it in `about` or the hero, and add a Google Search Console verification meta tag if desired.
7. **Contact form on Vercel** — the in-memory rate limiter resets per serverless instance; for stronger abuse protection add a durable store (e.g. Upstash Redis) or Vercel WAF rules.

---

## Project Structure

```text
masih-uddin-portfolio/
├─ public/
│  └─ Masih-Uddin-Resume.pdf
├─ src/
│  ├─ app/
│  │  ├─ api/contact/route.ts        # Contact form handler
│  │  ├─ projects/[slug]/            # Case study page + per-project OG image
│  │  │  ├─ opengraph-image.tsx
│  │  │  └─ page.tsx
│  │  ├─ globals.css                 # Design tokens + all styles
│  │  ├─ icon.svg
│  │  ├─ layout.tsx                  # Root layout, metadata, fonts
│  │  ├─ manifest.ts
│  │  ├─ not-found.tsx
│  │  ├─ opengraph-image.tsx
│  │  ├─ page.tsx                    # Home page + JSON-LD
│  │  ├─ robots.ts
│  │  └─ sitemap.ts
│  ├─ components/                    # Header, footer, sections, project art, icons
│  ├─ content/                       # Typed content: profile, skills, experience, projects, achievements
│  └─ lib/
│     ├─ contact.ts                  # Shared validation + HTML escaping
│     └─ rate-limit.ts               # In-memory IP rate limiter
├─ .env.example
├─ next.config.ts                    # Security + caching headers
├─ package.json
└─ tsconfig.json
```
