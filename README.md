# Dr. Amrit Koirala — Personal Branding Website

A premium, editorial personal branding website for **Dr. Amrit Koirala** (MBBS, MD, FBIR) — Consultant Diagnostic and Interventional Radiologist, Program Director of the Interventional Oncology Unit at Nepal Cancer Hospital and Research Center.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Design System

- **Background:** warm ivory (`#fdfcf9`) — fine-paper warmth, not stark hospital white
- **Primary accent:** deep editorial navy (`#0e1d3a` → `#070f22`) — refined, never the clichéd "clinic blue"
- **Highlight:** restrained museum gold (`#b88a32`) — used as hairlines, serials and underlines only
- **Display type:** Cormorant Garamond — a distinctive editorial serif
- **Body type:** Inter — refined, neutral sans
- **Motion:** Framer Motion with `cubic-bezier(0.16, 1, 0.3, 1)` easing for cinematic, restrained transitions

The aesthetic is **museum / editorial / luxury journal** — deliberately avoiding the generic medical-clinic look.

---

## Quick Start

```bash
npm install
npm run dev
```

Open **http://localhost:3000**. To build for production: `npm run build && npm start`.

Build output is fully static-generated where possible — the project produces ~87 kB of First Load JS shared across all routes.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, SEO metadata, JSON-LD
│   ├── globals.css             # Tailwind + custom utilities
│   ├── page.tsx                # Home
│   ├── opengraph-image.tsx     # Dynamic OG image (1200x630)
│   ├── loading.tsx             # Global loading state
│   ├── error.tsx               # Global error boundary
│   ├── not-found.tsx           # 404
│   ├── sitemap.ts              # XML sitemap
│   ├── robots.ts               # robots.txt
│   ├── about/page.tsx
│   ├── expertise/page.tsx
│   ├── achievements/page.tsx
│   ├── publications/page.tsx
│   ├── media/page.tsx
│   ├── patient-education/
│   │   ├── page.tsx                  # Article listing
│   │   └── [slug]/page.tsx           # Dynamic article page (SSG)
│   ├── contact/page.tsx
│   └── api/
│       └── contact/route.ts          # Contact form API
├── components/
│   ├── layout/
│   │   ├── Header.tsx                # Sticky nav with mobile menu
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── PageHeader.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── FadeIn.tsx                # Scroll-triggered wrapper
│   │   ├── StatCard.tsx
│   │   ├── ContactForm.tsx           # With API + honeypot + errors
│   │   ├── RevealText.tsx            # Word-by-word headline animation
│   │   └── ScrollIndicator.tsx       # Hero scroll cue
│   └── sections/                     # Home-page sections
│       ├── Hero.tsx
│       ├── CredentialsMarquee.tsx
│       ├── AboutPreview.tsx
│       ├── ExpertisePreview.tsx
│       ├── Philosophy.tsx
│       ├── PatientEducationPreview.tsx
│       └── CTASection.tsx
├── data/
│   ├── doctor.ts                     # Doctor info, expertise, achievements
│   └── articles.ts                   # Long-form patient-education articles
└── lib/
    └── utils.ts                      # cn() helper
```

---

## Editing Content

All content is centralised in two files:

- **`src/data/doctor.ts`** — biography, education, expertise procedures, achievements, publications, memberships, etc.
- **`src/data/articles.ts`** — long-form patient-education article bodies

Update these and every page that consumes them updates automatically.

To **add a new article**: append a new entry to `articles` in `src/data/articles.ts` and a matching summary entry to `patientEducation` in `src/data/doctor.ts` with the same `slug`. The route is generated automatically.

---

## Contact Form

The form posts to `/api/contact` (see `src/app/api/contact/route.ts`). Validation, a honeypot field for spam, and graceful error UI are all in place. To send real email, set up a transactional email provider:

1. Add `RESEND_API_KEY` (or your provider's key) to `.env.local` — see `.env.example`
2. Uncomment the Resend block in `src/app/api/contact/route.ts`

Alternative providers (SendGrid, Postmark, Mailgun, AWS SES) work with minimal changes.

---

## SEO Features

- Per-page `Metadata` exports with title template, descriptions, keywords
- Open Graph & Twitter cards on root layout
- Dynamic OpenGraph image generated at `/opengraph-image` (1200x630, on-brand)
- `Physician` schema.org JSON-LD on every page
- `sitemap.ts` and `robots.ts` for search engines
- Semantic HTML throughout (`<article>`, `<section>`, `<nav>`, `<ol>`, etc.)
- Optimised fonts via `next/font/google` (no FOUT)
- Static generation of all article pages

Before deploying, replace `https://www.dramritkoirala.com` in `src/app/layout.tsx`, `sitemap.ts`, `robots.ts`, and `opengraph-image.tsx` with the actual domain.

---

## Deployment (Vercel)

This project is built for Vercel and deploys with zero configuration:

1. Push to a Git repo (GitHub, GitLab, Bitbucket)
2. Import into Vercel
3. Add env vars from `.env.example`
4. Deploy

A custom domain takes a single DNS A or CNAME record.

For other hosts (Netlify, Cloudflare Pages, Coolify, self-hosted), `npm run build && npm start` works on any Node 18+ environment.

---

## Adding a Portrait Photo

When a professional portrait is available, add it as `public/images/dr-koirala-portrait.jpg` (or `.webp`) and use `next/image`:

```tsx
import Image from 'next/image';
<Image
  src="/images/dr-koirala-portrait.jpg"
  alt="Dr. Amrit Koirala"
  width={800} height={1000}
  priority
  className="object-cover"
/>
```

A good place to add it: in `src/components/sections/Hero.tsx`, replacing the credential card with a portrait + a smaller credential strip below.

---

## License

© Dr. Amrit Koirala — All rights reserved.
