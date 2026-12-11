# Chan Boonpituck — Portfolio

Scroll-driven personal portfolio built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**.
No animation library: every effect is plain CSS driven by a ~40-line scroll hook.

## Highlights

- **Pinned hero** with parallax orbs, cursor spotlight and staggered word reveal
- **Scroll-lit statement** — words light up one by one as you scroll (Apple-style)
- **Stacked project cards** that shrink and dim as the next one slides over, with pointer tilt
- **Playable mini-game** — a canvas space shooter where the enemies are my tech stack (no game engine)
- **Live GitHub stats** (repos, contributions) fetched server-side with 1h revalidation
- **Contact form** via a Route Handler + SendGrid, with honeypot and rate limiting
- Accessible by default: skip link, focus rings, semantic landmarks, `prefers-reduced-motion` support
- Auto-generated Open Graph image for link previews

## How the scroll effects work

`src/hooks/useScrollVar.ts` writes scroll progress (0 → 1) to a `--p` CSS variable on an element.
Everything visual is then `calc()` in `globals.css` — so React never re-renders while scrolling.

## Project structure

```
src/
├─ app/                 Next.js routes (page, layout, OG image, /api/contact)
├─ components/
│  ├─ layout/           Header, Footer, ScrollProgress
│  ├─ sections/         One file per page section (Hero, Statement, Stats, Projects, Skills, Game, OpenSource, Contact)
│  ├─ projects/         ProjectCard
│  ├─ contact/          ContactForm, ContactInfo, Field
│  ├─ game/             ArcadeGame, GameOverlay, SkillCollection (UI around the canvas game)
│  └─ ui/               Reusable primitives (Reveal, CountUp, Marquee)
├─ constants/           Content & config (site info, nav, projects, skills)
├─ hooks/               useScrollVar, useContactForm
├─ lib/                 github.ts (stats fetcher), cssVars.ts, game/ (canvas shooter engine, framework-agnostic)
└─ types/
```

To make it yours, edit the content in `src/constants/` — no component changes needed.

## Getting started

```bash
git clone https://github.com/chenferniixx/chan-portfolio.git
cd chan-portfolio
npm install
cp .env.example .env.local   # fill in values (the site runs without them; only the contact form needs SendGrid)
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command         | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | ESLint                     |

## Contact form setup

1. Create a SendGrid API key and verify a Sender Identity.
2. Set `SENDGRID_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (see `.env.example`).
3. On Vercel, add the same variables under *Settings → Environment Variables*.

## License & credit

Released under the [MIT License with Attribution](LICENSE). You're welcome to fork it, learn from it and
build on it — if you publish a site derived from this project, please keep a visible credit
(for example in your footer):

```html
Design &amp; code by <a href="https://github.com/chenferniixx/chan-portfolio">Chan Boonpituck</a>
```

A star on the repo is always appreciated ⭐
