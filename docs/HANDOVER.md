# Handover guide

This is the guide for anyone picking up Keith Tugume's portfolio site: Keith himself, a
friend helping out, or an AI assistant. It explains how the site is built, how to change it
safely, what has been done so far, and what is still open.

- **Live site:** https://main.d1h2b4dsagja3r.amplifyapp.com
- **Repo:** https://github.com/keithunt-35/Weekend-Deployment-Challenge-KeithPortfolioSite
- **Hosting:** AWS Amplify. Every push to `main` deploys automatically.

---

## 1. Quick start

Needs Node.js 18 or newer.

```bash
npm install
npm run dev          # http://localhost:3000, hot reload
```

Before every push:

```bash
npm run typecheck    # TypeScript errors
npm run build        # the same build Amplify runs
npm run check:links  # every link in src/data/index.ts still works
```

Then open the site on a phone-sized window and a desktop window and look at what you changed.

---

## 2. How the site is put together

It is a single-page Next.js 14 site (App Router, TypeScript, Tailwind CSS). There is no
database or CMS. **Almost all content lives in one file: `src/data/index.ts`.**

### Page order

| # | Section | File | Anchor | Data it reads |
|---|---|---|---|---|
| – | Hero | `src/sections/Hero.tsx` | – | `siteConfig.pitch`, `ROLES` (in the file) |
| 01 | Story | `src/sections/About.tsx` | `#about` | `stats`, plus `FACTS`, `NOW` and bio text in the file |
| 02 | Tools | `src/sections/Skills.tsx` | `#skills` | `skillGroups` |
| 03 | Work | `src/sections/Projects.tsx` | `#projects` | `projects` |
| 04 | Path | `src/sections/Timeline.tsx` | `#timeline` | `timeline` |
| 05 | Organizing | `src/sections/Organizing.tsx` | `#organizing` | `organizing` |
| 06 | Proof | `src/sections/Achievements.tsx` | `#achievements` | `achievements`, `certifications` |
| 07 | Ambition | `src/sections/ImpossibleList.tsx` | `#impossible-list` | `impossibleList` |
| 08 | Contact | `src/sections/Contact.tsx` | `#contact` | `siteConfig.email`, `socials`, `SUBJECTS` (in the file) |

The order is set in `src/app/page.tsx`. The navbar (`src/components/layout/Navbar.tsx`) links
to Story, Work, Path and Contact. The small orange label above each heading ("04 — Path")
is typed by hand in each section file, so **renumber the labels if you add, remove or
reorder a section.**

### Text that lives outside the data file

| What | Where |
|---|---|
| Typewriter roles under the hero pitch | `ROLES` in `src/sections/Hero.tsx` |
| Hero eyebrow ("Kampala · Makerere · Nakai Technologies") | `src/sections/Hero.tsx` |
| Bio paragraphs, facts panel, "Right now" list | `src/sections/About.tsx` |
| Contact topics, "Good reasons to write" list | `src/sections/Contact.tsx` |
| Search-engine title, description, keywords, Person data | `src/app/layout.tsx` |
| Social preview image text | `src/app/opengraph-image.tsx` |
| Navbar button ("Get in touch") | `src/components/layout/Navbar.tsx` |

### Other files

| File | Purpose |
|---|---|
| `src/components/ui/SocialLinks.tsx` | Social icons (hero, footer) and the labelled list (Contact) |
| `src/components/ui/PhotoFrame.tsx` | Photos with a placeholder if the file is missing |
| `src/app/icon.svg` | Favicon |
| `src/app/sitemap.ts`, `src/app/robots.ts` | `/sitemap.xml` and `/robots.txt` |
| `src/app/globals.css` | Colour tokens, buttons, form fields, reduced-motion rules |
| `tailwind.config.ts` | Maps the colour tokens and fonts into Tailwind |
| `scripts/check-links.mjs` | The link checker behind `npm run check:links` |
| `SITE_CONTENT.md` | **Archived.** Old draft copy with unverified claims. Do not reuse it. |

---

## 3. Content rules

1. **Only publish what is true and checkable.** In December 2026 the site had six projects
   whose repos did not exist and invented numbers ("60+ members", "40% less irrigation").
   They were removed. Keep it that way.
2. **Link to proof** when there is any: a repo, a live demo, an event page, a graduates list.
   Achievement rows and organizing cards become links when you set `url`.
3. **Ask Keith** before adding claims you can't verify yourself, and before changing dates.
   Where LinkedIn and Keith disagree, Keith's word wins (see section 10).
4. Keep the voice: short, plain, first person, a little dry. No buzzwords.
5. Don't publish Keith's personal Gmail (it is in his git config). The public address is
   `keithunt35@duck.com`.

---

## 4. Common changes

All of these are edits to `src/data/index.ts` unless stated otherwise.

**Add a project:** copy an entry in `projects`. `tags` drive the filter chips and must match
one of `FILTERS` in `src/sections/Projects.tsx` exactly (`Mobile`, `AI`, `Bitcoin`,
`Full-Stack`, `Hackathon`). Add a new filter there if you need one.

**Add a role or school:** add to `timeline`. `type` is `work`, `education` or `community`.
If `period` contains "Present", the timeline dot is filled orange. Put long lists in `tags`
(shown as chips) instead of one long bullet. The list is shown in the order written, most
important first.

**Add an event Keith organized:** add to `organizing` (name, host, role, year, optional `url`).

**Add a certification:** add to the right group in `certifications`.

**Add or fill a social profile:** set `href` and `handle` in `socials`. Entries with an empty
`href` are hidden. A new platform also needs:
1. a key added to `SocialKey`, and
2. its icon in `BRAND_PATHS` in `src/components/ui/SocialLinks.tsx`. Icons come from the
   `simple-icons` package (`import { siSomething } from "simple-icons"`). LinkedIn and email
   use Lucide because simple-icons dropped LinkedIn.

All socials automatically feed the footer, hero, Contact section and the search-engine
`sameAs` list.

**Change a skill level:** `level` is `Advanced`, `Intermediate` or `Familiar`.

**Change the numbers strip:** `stats` (keep it to five so the grid stays even).

**Change photos:** replace `public/keith.jpg` (portrait, face near the top) or
`public/keith-about.jpg` (landscape 4:3). Same file names, no code changes.

**Move to a custom domain:** set `siteConfig.url`. It drives canonical URLs, the sitemap,
social cards and the Person data.

**Keith's role changes** (new job, new title): update the timeline, then `siteConfig.pitch`,
the About bio and facts, `ROLES` in the hero, and `DESCRIPTION` / `jobTitle` / `worksFor` in
`src/app/layout.tsx`, so search results match.

---

## 5. Design and accessibility conventions

- **Colours** are tokens, not hex codes: `paper` (background), `ink` (text), `mute`
  (secondary text), `line` (dividers), `clay` (orange accent). Use them as Tailwind classes,
  e.g. `text-mute`, `border-line`, `bg-clay/20`.
- **Fonts:** Fraunces for headings (`font-display`), Inter for body, IBM Plex Mono for labels
  (`font-mono`). They are self-hosted through `next/font` in `layout.tsx`; don't add a Google
  Fonts `<link>`.
- **Reusable classes** in `globals.css`: `section-container`, `section-label`,
  `section-heading`, `section-sub`, `btn-primary`, `btn-secondary`, `field`, `chip`, `row`.
- **Links that scroll to a section are `<a href="#id">`**, not buttons with JavaScript.
- Every tap target is at least 44 px. Icons that carry meaning have an `aria-label`.
- Animations must respect `prefers-reduced-motion` (handled globally in `globals.css`; the
  hero typewriter also checks it).
- New sections: give the `<section>` an `id`, use `section-container border-t border-line`,
  and the next number in the label.

---

## 6. Search and social previews

- `src/app/layout.tsx`: page title, description, keywords, Open Graph and X card metadata,
  and a JSON-LD `Person` record (job title, company, school, memberships, profiles).
- `src/app/opengraph-image.tsx`: generates the 1200×630 preview card at build time. Check it
  at `/opengraph-image` after a build.
- `/sitemap.xml` and `/robots.txt` are generated from `siteConfig.url`.
- LinkedIn and WhatsApp cache previews. After changing the card, refresh it with
  https://www.linkedin.com/post-inspector/.

---

## 7. Contact form

Without configuration, submitting the form opens the visitor's email app with the message
pre-filled, addressed to `siteConfig.email`. Nothing is lost, but the visitor must press send.

To receive messages directly: create a free form at https://formspree.io, then in Amplify go
to **App settings → Environment variables**, add
`NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/<form-id>`, and redeploy. The form then
posts JSON there and shows an error with the direct email if it fails.

---

## 8. Deploying

Amplify watches `main`. Push and it builds and deploys in a few minutes. To confirm a deploy
went out, load the live site and look for your change, or check the Amplify console.

- Never commit `.next/`, `node_modules/`, `.env*` or `tsconfig.tsbuildinfo`
  (all in `.gitignore`).
- Commit in small, single-purpose commits with a clear message (`content: …`, `fix: …`,
  `style: …`, `feat: …`), as the history does.

### Optional: screenshots without a browser window

Useful for checking layouts from a terminal or an AI assistant. Outside the repo:

```bash
mkdir -p /tmp/shot && cd /tmp/shot && npm init -y && npm i puppeteer-core@23
```

Write a small script that launches a local Chrome or Brave with
`puppeteer.launch({ executablePath, headless: true })`, sets the viewport (1440 for desktop,
390 for a phone), opens `http://localhost:3000/`, hides the fixed navbar
(`body > header { display: none }`), and calls `element.screenshot()` on a section such as
`#skills`.

---

## 9. What has been done (December 2026)

In order, with the commit that made each change:

| Commit | Change |
|---|---|
| `c50f2ec` | Next.js 14.2.15 → 14.2.35 (security patch); stopped tracking `.DS_Store` and build cache |
| `15b874f` | Self-hosted fonts, favicon, generated social card, sitemap, robots, Person JSON-LD, skip link; canonical URL set to Amplify; LinkedIn URL fixed |
| `c53500b` | Contact form no longer fakes success; mailto fallback, optional Formspree |
| `4cb87a8` | Real anchor links; mobile menu close bug fixed; Escape closes menu; headings no longer hide under the navbar; reduced motion; photo on phones |
| `581ba11` | Replaced six invented projects with real, linked ones; corrected Btrust result; removed unattributed testimonials |
| `2d59793` | README updated for Amplify hosting and the contact form |
| `e02eb84`, `e2a05cb`, `8586578`, `b820719`, `88b44b8` | Social links with brand icons: GitHub, LinkedIn, X, YouTube, DEV, Discord, Reddit, Instagram, Telegram, email; footer keeps them on one row |
| `41f4cd0`, `2406d7b` | Tools and Path sections redesigned so they aren't cramped (skill bands, vertical timeline) |
| `e23221a`, `2cc4049` | GDG on Campus (community manager, then lead), BitDevs Kampala co-organizer, Makerere Legal Tech Club VP, 10+ hackathons, new "Behind the scenes" section, certifications, Mandela SS Hoima, sports |
| `54f93c7` | Expected graduation 2029 |
| `1d869fa` | IoT as the main interest; C++ (Advanced) and Rust (Familiar) |
| `0cb9cea` | Co-founder & CEO at Nakai Technologies; "Hire me" → "Get in touch"; contact copy about partnerships and events instead of internships |
| `5efa5a4` | This guide, a refreshed README, `npm run typecheck` and `npm run check:links`; `SITE_CONTENT.md` marked archived |

### Where the content came from

- Projects: Keith's public GitHub repos and their READMEs (`github.com/keithunt-35`).
- Btrust rank: https://pathways.btrust.tech/graduates (April 2026 cohort, 11th of 18).
- GDG events: https://gdg.community.dev/gdg-on-campus-makerere-university-kampala-uganda/
- Roles, certifications, education, sports: screenshots of Keith's LinkedIn, plus Keith's
  own messages.
- Socials: links Keith sent; YouTube and DEV were matched by handle (DEV names his GitHub).

---

## 10. Open questions for Keith

These are unresolved. Fix the site when they're answered.

1. **Nakai Technologies:** start date, a one-line description of what it does, and a
   website. The timeline currently just says "Present".
2. **Conferences co-organized:** which "key tech conferences" should be listed? The
   Organizing section has AI Fest 2026, Hacktoberfest HackDay Kampala, Pre-DevFest, Build
   with AI, BitDevs and the Web3 Club launch, partly inferred from LinkedIn posts. Was
   PyCon Africa 2026 one of them?
3. **JLOS hackathon:** repo or demo link for the case-tracking project, and the teammate's
   name to credit.
4. **GDG lead start date:** Keith said June 2026; LinkedIn says September 2026. The site uses June.
5. **IoT-ra Lab:** the site says the internship ran 2023–2024, but the ML training
   certificate is dated July 2025. Which dates are right?
6. **Socials still missing:** Pinterest, TikTok, and the Discord username (currently "Message me").
7. **Golf video** to feature from YouTube.
8. **Formspree:** set up the endpoint so messages arrive directly (section 7).
9. **GitHub profile:** the profile's website field still points to the old site
   (`keiths-site-gamma.vercel.app`). Change it at https://github.com/settings/profile. An
   assistant can't do this without Keith logged in.
10. **Testimonials:** the old ones were anonymous and were removed. Real quotes with a name
    and role could be added back to the Proof section.

---

## 11. Known limitations and ideas

- No automated tests and no ESLint config (`npm run lint` will ask to set ESLint up).
  `typecheck`, `build` and `check:links` are the safety net.
- The link checker skips LinkedIn, Instagram, Reddit, X, Discord and Telegram because they
  block automated requests. Open those by hand now and then.
- Photos are shown in greyscale until hovered (`PhotoFrame.tsx`).
- Next.js 15 is available; upgrading is a separate, bigger job.
- Ideas from the old roadmap: a `/blog` with MDX, a page per project (`/projects/[slug]`),
  dark mode.

---

## 12. Profile text for other platforms

Ready to paste when Keith updates his profiles (an assistant can't log in to do it):

- **GitHub bio:** `Co-founder & CEO, Nakai Technologies · IoT & C++ · Lead, GDG on Campus Makerere · BitDevs Kampala · tennis & golf 🎾⛳ Kampala 🇺🇬`
- **X bio:** `Co-founder & CEO @ Nakai Technologies. IoT, C++, Android, Bitcoin. Lead, GDG on Campus Makerere · co-organizer, BitDevs Kampala. Tennis & golf. Kampala 🇺🇬`
- **LinkedIn headline:** `Co-founder & CEO, Nakai Technologies | Lead, GDG on Campus Makerere University | IoT & C++ | Co-organizer, BitDevs Kampala | VP, Makerere Legal Tech Club`
