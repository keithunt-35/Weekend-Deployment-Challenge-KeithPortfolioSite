# Keith Tugume — Personal Portfolio

> Personal portfolio for Keith Tugume — Software Engineering student at Makerere University building Android and Flutter apps, Bitcoin tools, and AI for East African languages in Kampala, Uganda.

**Live site → [https://main.d1h2b4dsagja3r.amplifyapp.com/](https://main.d1h2b4dsagja3r.amplifyapp.com/)**

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 14](https://nextjs.org) (App Router) |
| Language | TypeScript 5.5 |
| Styling | Tailwind CSS 3.4 |
| Icons | [Lucide React](https://lucide.dev) |
| Fonts | Fraunces (display) · IBM Plex Mono · Inter, self-hosted via `next/font` |
| Deployment | [AWS Amplify](https://aws.amazon.com/amplify/) |

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout, fonts, SEO metadata, JSON-LD
│   ├── page.tsx          # Homepage — composes all sections
│   ├── globals.css       # Design tokens, Tailwind components
│   ├── icon.svg          # Favicon
│   ├── opengraph-image.tsx # Social preview card, generated at build
│   ├── robots.ts         # /robots.txt
│   └── sitemap.ts        # /sitemap.xml
├── sections/
│   ├── Hero.tsx          # Full-screen intro with typewriter
│   ├── About.tsx         # Story, facts table, stats strip
│   ├── Skills.tsx        # Three-group skill breakdown
│   ├── Projects.tsx      # Filterable project case studies
│   ├── Timeline.tsx      # Experience & education
│   ├── Achievements.tsx  # Awards with links to public proof
│   ├── ImpossibleList.tsx# Living goals tracker with progress bar
│   └── Contact.tsx       # Validated contact form (Formspree or mailto)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx    # Sticky nav with active section tracking
│   │   └── Footer.tsx    # Links + copyright
│   └── ui/
│       ├── PhotoFrame.tsx # Image with graceful missing-file fallback
│       ├── EmptyState.tsx # Empty filter state
│       └── Skeleton.tsx  # Loading skeleton components
└── data/
    └── index.ts          # Single source of truth for all site content
```

---

## Getting started

**Prerequisites:** Node.js 18+, npm 9+

```bash
# Clone
git clone https://github.com/keithunt-35/Weekend-Deployment-Challenge-KeithPortfolioSite.git
cd Weekend-Deployment-Challenge-KeithPortfolioSite

# Install
npm install

# Run dev server
npm run dev
# → http://localhost:3000
```

```bash
# Production build
npm run build
npm start
```

---

## Adding your photos

Two image slots are wired up and waiting. Drop files into `public/` — no code changes needed.

| Slot | File | Crop | Where it appears |
|---|---|---|---|
| Hero headshot | `public/keith.jpg` | Portrait 4:5, face near top | Right of headline on desktop |
| About photo | `public/keith-about.jpg` | Landscape 4:3, candid | Above the facts table |

Both render greyscale by default and shift to full colour on hover. While either file is missing a dashed placeholder is shown instead — nothing breaks.

---

## Updating content

All site content lives in one file: **`src/data/index.ts`**

| Export | What it controls |
|---|---|
| `siteConfig` | Name, tagline, pitch, social links |
| `socials` | Social profiles with brand icons (empty `href` = hidden) |
| `skillGroups` | All three skill columns |
| `projects` | Project case studies (title, stack, problem, solution, outcome, links) |
| `timeline` | Experience and education entries |
| `achievements` | Awards and social proof rows |
| `impossibleList` | Goal categories and items |
| `stats` | Numbers in the About stats strip |

Edit that file and the whole site updates — no hunting through components.

---

## Design system

The site uses a warm editorial palette with a strict 4 px / 8 px spacing grid.

| Token | Value | Usage |
|---|---|---|
| `paper` | `#f4f0e6` | Page background |
| `ink` | `#12110f` | Primary text, borders |
| `mute` | `#6b655c` | Secondary text, labels |
| `line` | `#d8d1c3` | Dividers |
| `clay` | `#c45c26` | Accent — labels, hover states, CTAs |

Tokens are defined as raw RGB channels in `globals.css` so Tailwind's opacity modifiers (`text-ink/70`, `bg-paper/50`) work correctly throughout.

---

## Contact form

By default the form opens the visitor's email app with the note pre-filled, so no message is lost.
To receive messages directly instead, create a free form at [Formspree](https://formspree.io) and set
this environment variable in Amplify (App settings → Environment variables), then redeploy:

```
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

---

## Deployment

The repo is connected to AWS Amplify. Every push to `main` triggers a production deploy.
The canonical URL used for SEO and social cards is `siteConfig.url` in `src/data/index.ts`;
change it there if you add a custom domain.

---

## What's not committed

`.next/` (build output) and `node_modules/` are excluded via `.gitignore`. Never commit them — `.next/` contains auto-generated encryption keys that will trigger secret scanners.

---

## Roadmap

- [x] Wire contact form to a real email API (Formspree, with mailto fallback)
- [ ] Add `/blog` route with MDX post support
- [ ] Add `/projects/[slug]` individual case study pages
- [ ] Dark mode toggle

---

## Author

**Keith Tugume** — BSc Software Engineering, Makerere University  
Kampala, Uganda 🇺🇬

[GitHub](https://github.com/keithunt-35) · [LinkedIn](https://www.linkedin.com/in/keithunt35) · [X / Twitter](https://x.com/keithunt_35) · [keithunt35@duck.com](mailto:keithunt35@duck.com)
