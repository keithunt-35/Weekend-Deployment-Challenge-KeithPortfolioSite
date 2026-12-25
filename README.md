# Keith Tugume — Personal Portfolio

> Portfolio for Keith Tugume: co-founder and CEO of Nakai Technologies, IoT and C++ builder,
> lead of GDG on Campus Makerere University, co-organizer of BitDevs Kampala, and Software
> Engineering student at Makerere University in Kampala, Uganda.

**Live site → [https://main.d1h2b4dsagja3r.amplifyapp.com/](https://main.d1h2b4dsagja3r.amplifyapp.com/)**

**Taking over or helping out? Read [docs/HANDOVER.md](docs/HANDOVER.md).** It covers how the
site is built, how to change each part, the content rules, what has been done, and the open
questions.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 14](https://nextjs.org) (App Router) |
| Language | TypeScript 5.5 |
| Styling | Tailwind CSS 3.4 |
| Icons | [Lucide React](https://lucide.dev) and [Simple Icons](https://simpleicons.org) (brand marks, CC0) |
| Fonts | Fraunces · IBM Plex Mono · Inter, self-hosted via `next/font` |
| Hosting | [AWS Amplify](https://aws.amazon.com/amplify/), auto-deploys from `main` |

---

## Getting started

Needs Node.js 18+.

```bash
git clone https://github.com/keithunt-35/Weekend-Deployment-Challenge-KeithPortfolioSite.git
cd Weekend-Deployment-Challenge-KeithPortfolioSite
npm install
npm run dev            # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (what Amplify runs) |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run check:links` | Check every link in the content file |

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Fonts, SEO metadata, Person JSON-LD, navbar/footer
│   ├── page.tsx            # Section order
│   ├── globals.css         # Colour tokens, shared component classes
│   ├── icon.svg            # Favicon
│   ├── opengraph-image.tsx # Social preview card, generated at build
│   ├── robots.ts           # /robots.txt
│   └── sitemap.ts          # /sitemap.xml
├── sections/               # One file per page section
│   ├── Hero.tsx            # Intro, typewriter roles, socials
│   ├── About.tsx           # 01 Story: bio, facts, "right now", stats
│   ├── Skills.tsx          # 02 Tools
│   ├── Projects.tsx        # 03 Work: filterable projects
│   ├── Timeline.tsx        # 04 Path: roles and education
│   ├── Organizing.tsx      # 05 Organizing: events run behind the scenes
│   ├── Achievements.tsx    # 06 Proof: achievements and certifications
│   ├── ImpossibleList.tsx  # 07 Ambition: goals tracker
│   └── Contact.tsx         # 08 Contact: form and direct links
├── components/
│   ├── layout/             # Navbar, Footer
│   └── ui/                 # SocialLinks, PhotoFrame, EmptyState, Skeleton
└── data/
    └── index.ts            # Almost all site content
scripts/check-links.mjs     # Link checker
docs/HANDOVER.md            # Maintainer guide
```

---

## Updating content

Most content is in **`src/data/index.ts`**:

| Export | Controls |
|---|---|
| `siteConfig` | Name, pitch, email, main profile links, canonical URL |
| `socials` | Social icons everywhere (empty `href` = hidden) |
| `skillGroups` | Tools section |
| `projects` | Work section |
| `timeline` | Path section |
| `organizing` | Behind the scenes section |
| `achievements`, `certifications` | Proof section |
| `impossibleList` | Ambition section |
| `stats` | Numbers strip under the story |

A few strings live in section files (hero roles, bio paragraphs, contact topics). The full
list, and step-by-step recipes for common changes, are in
[docs/HANDOVER.md](docs/HANDOVER.md#4-common-changes).

Only publish what is true and checkable, and link to proof where it exists.

---

## Photos

| Slot | File | Crop |
|---|---|---|
| Hero headshot | `public/keith.jpg` | Portrait, face near the top |
| About photo | `public/keith-about.jpg` | Landscape 4:3 |

Replace the files with the same names. If one is missing, a placeholder shows instead.

---

## Contact form

By default the form opens the visitor's email app with the note pre-filled. To receive
messages directly, create a [Formspree](https://formspree.io) form and set
`NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/<form-id>` in Amplify (App settings →
Environment variables), then redeploy.

---

## Deployment

Push to `main`; Amplify builds and deploys. `siteConfig.url` in `src/data/index.ts` is the
canonical URL for SEO and social cards; change it if you add a custom domain.
`.next/`, `node_modules/` and `.env*` are never committed.

---

## Author

**Keith Tugume** — Co-founder & CEO, Nakai Technologies · Kampala, Uganda 🇺🇬

[GitHub](https://github.com/keithunt-35) · [LinkedIn](https://www.linkedin.com/in/keithunt35) · [X](https://x.com/keithunt_35) · [YouTube](https://www.youtube.com/@keithunt_35) · [keithunt35@duck.com](mailto:keithunt35@duck.com)
