# Peak Mind Psychiatry — Website (Next.js)

Marketing site for [Peak Mind Psychiatry](https://www.peakmindclinic.com/), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Deployed on **Vercel**.

## Tech stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS 3

## Local development

```bash
npm install
npm run dev
# visit http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Project structure

```
app/
├── layout.tsx           # Root layout: <Header/> + <Footer/>, site metadata
├── globals.css          # Tailwind + brand tokens
├── page.tsx             # Home
├── about/page.tsx
├── child-adolescent/page.tsx
├── adults/page.tsx
├── athletes/page.tsx
├── contact/page.tsx
└── components/
    ├── Header.tsx       # Sticky nav (client component)
    ├── Footer.tsx
    └── ui.tsx           # Hero, Section, Split, Card, CTABand, FAQ, Checks
public/
└── logo.png
```

Brand colors live in `tailwind.config.ts` (`navy`, `brandgreen`, `brandblue`, `sun`).

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Next.js — accept defaults and deploy.
4. Every push to `main` redeploys automatically; pull requests get preview URLs.

## Notes

- Booking links point to the live IntakeQ page: `https://intakeq.com/booking/cmoama`
- Photography is represented by styled gradient blocks (`ImgBox`); replace with `next/image` `<Image>` tags and real assets in `public/` to finish.
- Do not add a web contact form that collects patient health information unless it is covered under a HIPAA BAA. Booking/PHI flows should stay in IntakeQ.
