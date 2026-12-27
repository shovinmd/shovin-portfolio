# Shovin Michel David — Developer Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lucide React**, and **React Hook Form + Zod**. Designed around a centralized black-and-neon-green theme and ready for one-click deployment on **Vercel**.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Server Components by default)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/app/globals.css`)
- **Typography:** `next/font/google` (`Space Grotesk` & `JetBrains Mono`)
- **Images:** `next/image` with AVIF/WebP optimization
- **Animations:** Framer Motion (`MotionConfig reducedMotion="user"`) + GSAP ScrollTrigger (with reduced-motion support)
- **Icons:** Lucide React
- **Forms & Validation:** React Hook Form + Zod + Next.js Route Handler (`/api/contact`)

## Project Structure

```text
shovin-portfolio/
├── public/
│   ├── images/
│   │   ├── shovin-portrait.png
│   │   └── projects/
│   │       ├── arcular-plus.svg
│   │       ├── lac-r.svg
│   │       ├── gem-buddy.svg
│   │       └── junction-sense.svg
│   └── resume/
│       └── Shovin_Michel_David_Resume.docx
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── navigation/     # Sticky Navbar + Footer
│   │   ├── hero/           # Hero with portrait, role switcher, CTAs & stats
│   │   ├── background/     # ScrollTrigger parallax neon grid background
│   │   ├── about/          # Bio, engineering pillars, snapshot & languages
│   │   ├── skills/         # Filterable stack & animated proficiency bars
│   │   ├── projects/       # Filterable showcase & case-study modal
│   │   ├── experience/     # Experience timeline & Education cards
│   │   ├── certifications/ # IJIRT publication, awards & cloud credentials
│   │   ├── contact/        # React Hook Form + Zod contact form & direct channels
│   │   └── ui/             # Shared motion & heading primitives
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   └── achievements.ts
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   ├── lib/
│   │   ├── contact-schema.ts
│   │   └── utils.ts
│   └── types/
│       └── portfolio.ts
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Optional Environment Variables

Create a `.env.local` file if you want to configure custom metadata URLs or forward contact form submissions to a webhook/email provider:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
CONTACT_WEBHOOK_URL=https://formspree.io/f/your-form-id
```

Without `CONTACT_WEBHOOK_URL`, `/api/contact` still validates all submissions with Zod and returns a clean confirmation response.

## Deploying to Vercel

1. Push this repository to GitHub (e.g., `github.com/shovinmd/portfolio`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Select the repository — Vercel automatically detects **Next.js**.
4. (Optional) Add `NEXT_PUBLIC_SITE_URL` and `CONTACT_WEBHOOK_URL` under **Environment Variables**.
5. Click **Deploy**.
