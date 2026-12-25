// ─── Site-wide data ───────────────────────────────────────────────────────────
// Single source of truth for all content rendered on the site.
// Projects, ranks and dates are taken from public sources (GitHub repos,
// pathways.btrust.tech). Keep them that way: link to proof where you can.

export const siteConfig = {
  name: "Keith Tugume",
  fullName: "Tugume Keith Kaganda",
  // Canonical URL of this deployment (AWS Amplify). Used for SEO metadata,
  // the sitemap, and social preview cards.
  url: "https://main.d1h2b4dsagja3r.amplifyapp.com",
  role: "Co-founder & CEO, Nakai Technologies",
  company: "Nakai Technologies",
  tagline: "Building the Tech Africa Deserves — One Line at a Time.",
  pitch:
    "IoT is my biggest interest: I build connected devices in C++, plus Android and Flutter apps, Bitcoin tools, and AI that understands Luganda and Swahili. Co-founder and CEO of Nakai Technologies, third-year Software Engineering student at Makerere University, lead of GDG on Campus Makerere, co-organizer of BitDevs Kampala and vice president of the Makerere Legal Tech Club. Off the keyboard: tennis and golf.",
  location: "Kampala, Uganda",
  email: "keithunt35@duck.com",
  github: "https://github.com/keithunt-35",
  twitter: "https://x.com/keithunt_35",
  linkedin: "https://www.linkedin.com/in/keithunt35",
  youtube: "https://www.youtube.com/@keithunt_35",
  university: "Makerere University",
  degree: "BSc Software Engineering",
};

// ─── Socials ──────────────────────────────────────────────────────────────────
// Rendered (with brand icons) in the hero, contact section and footer, and
// listed in the search-engine profile data. Entries with an empty href are
// hidden, so filling one in is all it takes to publish it.

export type SocialKey =
  | "github" | "linkedin" | "x" | "youtube" | "devto" | "discord"
  | "pinterest" | "reddit" | "instagram" | "tiktok" | "telegram" | "email";

export type Social = { key: SocialKey; label: string; handle: string; href: string };

export const socials: Social[] = [
  { key: "github",    label: "GitHub",    handle: "keithunt-35",   href: siteConfig.github },
  { key: "linkedin",  label: "LinkedIn",  handle: "keithunt35",    href: siteConfig.linkedin },
  { key: "x",         label: "X",         handle: "@keithunt_35",  href: siteConfig.twitter },
  { key: "youtube",   label: "YouTube",   handle: "@keithunt_35",  href: siteConfig.youtube },
  { key: "devto",     label: "DEV",       handle: "keithunt35",    href: "https://dev.to/keithunt35" },
  // Discord: use https://discord.com/users/<your numeric user ID> or a server invite
  { key: "discord",   label: "Discord",   handle: "Message me",    href: "https://discord.com/users/1203694228161429594" },
  { key: "pinterest", label: "Pinterest", handle: "",              href: "" },
  { key: "reddit",    label: "Reddit",    handle: "u/keithunt_35", href: "https://www.reddit.com/user/keithunt_35/" },
  { key: "instagram", label: "Instagram", handle: "@keithunt_35",  href: "https://www.instagram.com/keithunt_35/" },
  { key: "telegram",  label: "Telegram",  handle: "@keithunt_35",  href: "https://t.me/keithunt_35" },
  { key: "tiktok",    label: "TikTok",    handle: "",              href: "" },
  { key: "email",     label: "Email",     handle: siteConfig.email, href: `mailto:${siteConfig.email}` },
];

export const activeSocials = socials.filter((s) => s.href);

// ─── Skills ───────────────────────────────────────────────────────────────────

export type Skill = {
  name: string;
  level: "Advanced" | "Intermediate" | "Familiar";
  notes: string;
};

export type SkillGroup = {
  label: string;
  /** One line shown under the group title */
  blurb: string;
  icon: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Programming Languages",
    blurb: "What I write in most weeks, from C++ firmware to Android apps and AI scripts.",
    icon: "code",
    skills: [
      {
        name: "C++",
        level: "Advanced",
        notes: "Firmware for Arduino and ESP32, data structures and algorithms, the Exercism C++ track",
      },
      {
        name: "Kotlin",
        level: "Advanced",
        notes: "Native Android with Jetpack Compose, coroutines and StateFlow",
      },
      {
        name: "TypeScript / JavaScript",
        level: "Advanced",
        notes: "React, Next.js, TanStack Start, Express; TS for anything production-bound",
      },
      {
        name: "Python",
        level: "Advanced",
        notes: "AI apps with the Gemini API, Streamlit, data science notebooks, scripting",
      },
      {
        name: "Java",
        level: "Advanced",
        notes: "OOP and data structures coursework, software testing, desktop and web apps",
      },
      {
        name: "Dart",
        level: "Intermediate",
        notes: "Flutter apps for Android-first, cross-platform delivery",
      },
      {
        name: "PHP",
        level: "Intermediate",
        notes: "Laravel and plain-PHP web systems from Emerging Web Technologies coursework",
      },
      {
        name: "Rust",
        level: "Familiar",
        notes: "Learning through Rust School; first Stellar smart contracts",
      },
    ],
  },
  {
    label: "Specializations",
    blurb: "The kinds of problems I go looking for. IoT most of all.",
    icon: "layers",
    skills: [
      {
        name: "IoT & Embedded",
        level: "Intermediate",
        notes: "My biggest interest: ESP32 and Arduino sensor nodes in C++ and MicroPython, MQTT pipelines, and Africa's Talking SMS / USSD for devices in the field",
      },
      {
        name: "Android",
        level: "Advanced",
        notes: "Compose + Material 3, MVVM, Hilt, offline-first Firestore caching, push notifications",
      },
      {
        name: "Flutter & Firebase",
        level: "Intermediate",
        notes: "Server-enforced business rules in Cloud Functions, security rules, emulator testing, CI",
      },
      {
        name: "Bitcoin",
        level: "Intermediate",
        notes: "Btrust Mastering Bitcoin graduate; Merkle trees and SPV, sCrypt contracts, Lightning basics",
      },
      {
        name: "Applied AI",
        level: "Intermediate",
        notes: "Gemini and Gemma 4 for multimodal OCR, translation and chat in Luganda, Swahili and English",
      },
      {
        name: "Full-Stack Web",
        level: "Advanced",
        notes: "React and Next.js frontends, REST APIs, Laravel, PostgreSQL and MySQL, Vercel and Amplify",
      },
    ],
  },
  {
    label: "Tools & Platforms",
    blurb: "Where the code lives, runs and ships from.",
    icon: "wrench",
    skills: [
      {
        name: "Git / GitHub",
        level: "Advanced",
        notes: "90+ public repos, GitHub Actions CI, open-source workflow",
      },
      {
        name: "Firebase",
        level: "Advanced",
        notes: "Auth, Cloud Firestore, Cloud Functions, Cloud Messaging, Storage",
      },
      {
        name: "Linux",
        level: "Advanced",
        notes: "Primary development OS; shell scripting, cron, systemd",
      },
      {
        name: "Google AI Studio",
        level: "Intermediate",
        notes: "Prompt design, Gemini API keys and model selection, AI Studio deployments",
      },
      {
        name: "Vercel / AWS Amplify",
        level: "Intermediate",
        notes: "Deploying Next.js and static sites; this portfolio runs on Amplify",
      },
      {
        name: "Docker",
        level: "Intermediate",
        notes: "Containerised local environments and consistent deployments",
      },
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;
  year: string;
  status: string;
  stack: string[];
  /** Exact-match filter categories used by the chips in Projects.tsx */
  tags: string[];
  summary: string;
  problem: string;
  role: string;
  solution: string;
  outcome: string;
  repoUrl?: string;
  demoUrl?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "mukladder",
    title: "MUKLadder",
    year: "2026",
    status: "Capstone · Feature-complete demo",
    stack: ["Flutter", "Dart", "Firebase Cloud Functions", "Cloud Firestore", "FCM", "GitHub Actions"],
    tags: ["Mobile", "Full-Stack"],
    summary:
      "The Makerere University Tennis Ladder in your pocket: live standings, challenges, score reporting, automatic rankings, payments and disputes.",
    problem:
      "The club ran its ranking ladder by hand over WhatsApp and spreadsheets. Chasing scores and payments was slow, error-prone and impossible to audit.",
    role: "Co-developer in a team of 3 for the BSE 3106 Mobile Networks and Computing capstone.",
    solution:
      "Every rule-sensitive action (placing a challenge, recording a result, moving a player) runs in trusted Cloud Functions, never on the phone. Deadlines use server time in Africa/Kampala. Admins get queues, alerts and CSV exports; players get the app in English, Kiswahili or Luganda.",
    outcome:
      "Feature-complete for the demo with CI on every push. MIT-licensed and preparing for rollout to the club.",
    repoUrl: "https://github.com/keithunt-35/mukladder",
    featured: true,
  },
  {
    slug: "mukwano-rafiki",
    title: "Mukwano-Rafiki",
    year: "2026",
    status: "Hackathon · Live demo",
    stack: ["React", "TypeScript", "Express", "Gemini API", "Google AI Studio", "Vite"],
    tags: ["AI", "Hackathon"],
    summary:
      "A multilingual helper for East Africa that translates between Luganda, Swahili and English and chats the way people really speak.",
    problem:
      "Millions of people speak Luganda and Swahili, but most apps and AI tools handle these languages poorly. That makes clinics, markets and schools harder to navigate.",
    role: "Builder for MLH's Hack the Halls hackathon.",
    solution:
      "Context-aware translation (General, Health, Market, School) with confidence badges, a chatbot that understands mixed-language slang, a tap-to-talk voice translator, and a test mode where native speakers grade each translation.",
    outcome:
      "Shipped a working demo and video during the hackathon, with a feedback loop for users to correct bad translations.",
    repoUrl: "https://github.com/keithunt-35/hack_the_halls_cavendish",
    demoUrl: "https://mukwano-rafiki.ai.studio/",
    featured: true,
  },
  {
    slug: "label-reader",
    title: "Label & Package Reader Uganda",
    year: "2026",
    status: "Hackathon · Prototype",
    stack: ["Python", "Streamlit", "Gemma 4", "Gemini API"],
    tags: ["AI", "Hackathon"],
    summary:
      "Photograph a medicine box, fertiliser bag or food label and get it explained in structured English and simple, read-aloud Luganda.",
    problem:
      "Small print on medicine and agro-input packaging is hard to read for people with limited schooling, and getting a dosage or mix ratio wrong is dangerous.",
    role: "Solo developer.",
    solution:
      "Gemma 4 (gemma-4-26b-a4b-it) does multimodal OCR on the photo, then a constrained prompt rewrites the label into short, everyday Luganda sentences suitable for reading aloud.",
    outcome: "Built for a Gemma 4 hackathon. Runs on a free Gemini API key.",
    repoUrl: "https://github.com/keithunt-35/stunning-octo-carnival",
    featured: true,
  },
  {
    slug: "crisis-desk-mobile",
    title: "Crisis Desk",
    year: "2026",
    status: "Android + Web · In development",
    stack: ["Kotlin", "Jetpack Compose", "Next.js", "Hilt", "Cloud Firestore", "FCM"],
    tags: ["Mobile", "Full-Stack"],
    summary:
      "An incident command center for live events: field staff log problems on Android in under 20 seconds, and leads assign and track them on a live Next.js dashboard.",
    problem:
      "During live events, staff report problems over radio and chat. Incidents get lost, duplicated or stuck without an owner.",
    role: "Solo developer: Android app and web command center.",
    solution:
      "Category chips and colour-coded severity for fast logging, Firestore snapshot listeners for real-time sync, offline disk caching for basements and dead zones, role-aware task views, and FCM push alerts to lock screens.",
    outcome: "Android app plus a web command center for event leads and supervisors.",
    repoUrl: "https://github.com/keithunt-35/studious-funicular",
    featured: true,
  },
  {
    slug: "merkle-visualizer",
    title: "Merkle Tree Visualizer",
    year: "2026",
    status: "Live · BitDevs Kampala",
    stack: ["JavaScript", "Web Crypto API", "HTML", "CSS"],
    tags: ["Bitcoin"],
    summary:
      "An interactive demo of how Bitcoin builds Merkle trees, computes the Merkle root, and proves a transaction with SPV.",
    problem:
      "Merkle trees and SPV proofs are easy to recite and hard to picture. Slides don't show what happens when one transaction changes.",
    role: "Solo developer, built for the May 2026 BitDevs Kampala session.",
    solution:
      "Add or tamper with transactions and watch the tree rebuild step by step with real SHA-256 hashes. Changed nodes turn red, and the app walks through Merkle proofs and a simplified block header.",
    outcome: "Runs in any browser with no install. Based on Mastering Bitcoin, chapter 7.",
    repoUrl: "https://github.com/keithunt-35/bitdevs-may-presentation-simulation-2026",
    demoUrl: "https://bitdevs-may-presentation-simulation.vercel.app",
    featured: false,
  },
  {
    slug: "quizspark",
    title: "QuizSpark",
    year: "2026",
    status: "Demo",
    stack: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
    tags: ["Full-Stack"],
    summary: "A Kahoot-style live quiz: hosts get a 6-digit PIN, players join from any device and race the timer.",
    problem: "Classroom and community quizzes need something quick to set up that works without accounts.",
    role: "Solo developer.",
    solution:
      "Hosts create a game and open a lobby with a PIN; players join with /join?pin=. Room state syncs live across tabs through browser storage.",
    outcome: "Working host, lobby, join and play flows.",
    repoUrl: "https://github.com/keithunt-35/quiz-spark",
    featured: false,
  },
  {
    slug: "scrypt-voting",
    title: "On-chain Voting with sCrypt",
    year: "2025",
    status: "Talk demo · Blockchain DevFest Kampala",
    stack: ["sCrypt", "TypeScript", "Bitcoin testnet"],
    tags: ["Bitcoin"],
    summary: "A voting smart contract on Bitcoin, built to present at Blockchain DevFest Kampala.",
    problem: "Most developers assume smart contracts only exist on Ethereum.",
    role: "Developer and presenter.",
    solution:
      "Wrote the voting logic as an sCrypt contract, alongside a tic-tac-toe contract (tic-taChain) tested against the Bitcoin testnet.",
    outcome: "Presented at Blockchain DevFest Kampala 2025.",
    repoUrl: "https://github.com/keithunt-35/onchain_votting_app_on-sCrypt",
    featured: false,
  },
];

// ─── Experience & Education ───────────────────────────────────────────────────

export type TimelineItem = {
  id: string;
  type: "work" | "education" | "community";
  title: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
  /** Short topics shown as chips under the bullets */
  tags?: string[];
};

export const timeline: TimelineItem[] = [
  {
    id: "nakai",
    type: "work",
    title: "Co-founder & CEO",
    org: "Nakai Technologies",
    location: "Kampala, Uganda",
    period: "Present",
    bullets: ["Co-founded the company and lead it as CEO"],
  },
  {
    id: "gdg-lead",
    type: "community",
    title: "Lead",
    org: "GDG on Campus Makerere University",
    location: "Kampala, Uganda",
    period: "Jun 2026 – Present",
    bullets: [
      "Lead the chapter: its organising team, event calendar and partnerships at COCIS",
      "Ran the Pre-DevFest Kampala info session and Hacktoberfest HackDay Kampala with MLH (2026)",
    ],
    tags: ["Event planning", "Partnerships", "Team leadership"],
  },
  {
    id: "legal-tech",
    type: "community",
    title: "Vice President",
    org: "Makerere Legal Tech Club",
    location: "Makerere University",
    period: "Jul 2025 – Present",
    bullets: [
      "Help lead the club where law students and engineers build technology for justice",
      "Built a case-tracking project at the JLOS hackathon",
    ],
    tags: ["Legal technology", "Data privacy", "Internet security"],
  },
  {
    id: "bitdevs",
    type: "community",
    title: "Co-organizer",
    org: "BitDevs Kampala",
    location: "Kampala, Uganda",
    period: "2025 – Present",
    bullets: [
      "Help run Kampala's Bitcoin developer meetup, a Socratic seminar on Bitcoin research and open-source work",
      "Hosted sessions at Africa's Talking Uganda, including the June 2025 meetup",
      "Built the interactive Merkle tree and SPV visualizer for the May 2026 session",
    ],
  },
  {
    id: "gdg-cm",
    type: "community",
    title: "Community Manager",
    org: "GDG on Campus Makerere University",
    location: "Kampala, Uganda",
    period: "2025 – Aug 2026",
    bullets: [
      "Ran the chapter's talks, workshops and study jams, mostly behind the scenes",
      "Part of the team behind the Build with AI 2026 series and hackathon",
      "Handled event communications and the chapter's GitHub org",
    ],
  },
  {
    id: "makerere",
    type: "education",
    title: "BSc Software Engineering",
    org: "Makerere University — COCIS",
    location: "Kampala, Uganda",
    period: "2023 – Present",
    bullets: [
      "Expected to graduate in 2029",
      "Capstone: MUKLadder, the tennis ladder app for the university club (BSE 3106)",
      "Clubs: tennis, badminton, swimming and GDG on Campus",
    ],
    tags: [
      "Data Structures & Algorithms",
      "Mobile Programming",
      "Emerging Web Technologies",
      "Data Science",
      "Embedded Systems",
    ],
  },
  {
    id: "btrust",
    type: "education",
    title: "Mastering Bitcoin",
    org: "Btrust Builders",
    location: "Online",
    period: "2026",
    bullets: [
      "Graduated 11th of 18 in the April 2026 cohort, with developers from 9 countries",
      "Eight weeks on Bitcoin internals from Mastering Bitcoin (3rd ed.)",
    ],
    tags: ["Keys & wallets", "Transactions", "Script", "Merkle trees", "Lightning"],
  },
  {
    id: "web3club",
    type: "community",
    title: "Community Manager",
    org: "Web3 Club Makerere",
    location: "Kampala, Uganda",
    period: "2023 – Present",
    bullets: [
      "Curate and deliver weekly content on Bitcoin, blockchain and Web3 infrastructure",
      "Help students set up their first wallet and deploy their first contract",
    ],
  },
  {
    id: "iotra",
    type: "work",
    title: "Embedded Systems Intern",
    org: "IoT-ra Lab",
    location: "Kampala, Uganda",
    period: "2023 – 2024",
    bullets: [
      "Developed firmware for sensor nodes in MicroPython and C",
      "Built data pipelines from devices to dashboards over MQTT",
      "Completed the lab's machine learning training",
    ],
    tags: ["ESP32", "Arduino", "MicroPython", "C", "MQTT", "Machine learning"],
  },
  {
    id: "tennis-captain",
    type: "community",
    title: "Assistant Captain",
    org: "Makerere University Tennis Club",
    location: "Kampala, Uganda",
    period: "2023 – Present",
    bullets: [
      "Help run scheduling, rankings and match logistics for the club ladder",
      "Represent the club in inter-university competitions",
      "Building MUKLadder to replace the WhatsApp-and-spreadsheet ladder",
    ],
    tags: ["Tennis", "Golf", "Squash"],
  },
  {
    id: "mandela",
    type: "education",
    title: "A-Level: PEM / ICT",
    org: "Mandela Secondary School, Hoima",
    location: "Hoima, Uganda",
    period: "2021 – 2022",
    bullets: ["Physics, Economics and Mathematics with ICT; graded 80%", "Played volleyball"],
  },
];

// ─── Organizing (behind the scenes) ───────────────────────────────────────────

export type OrganizedEvent = {
  name: string;
  host: string;
  role: string;
  year: string;
  url?: string;
};

export const organizing: OrganizedEvent[] = [
  {
    name: "AI Fest 2026",
    host: "GDG on Campus Makerere University",
    role: "Co-organizer",
    year: "2026",
  },
  {
    name: "Hacktoberfest HackDay Kampala",
    host: "Major League Hacking · GDG on Campus Makerere",
    role: "Co-organizer and host",
    year: "2026",
  },
  {
    name: "Pre-DevFest Kampala info session",
    host: "GDG on Campus Makerere University",
    role: "Organizing team",
    year: "2026",
    url: "https://gdg.community.dev/events/details/google-gdg-on-campus-makerere-university-kampala-uganda-presents-pre-devfest-kampala-info-session/",
  },
  {
    name: "Build with AI 2026 series & hackathon",
    host: "GDG on Campus Makerere University",
    role: "Organizing team",
    year: "2026",
    url: "https://gdg.community.dev/events/details/google-gdg-on-campus-makerere-university-kampala-uganda-presents-build-with-ai-hackathon/",
  },
  {
    name: "BitDevs Kampala meetups",
    host: "BitDevs Kampala · Africa's Talking Uganda",
    role: "Co-organizer",
    year: "2025 – Present",
  },
  {
    name: "Web3 Club Makerere launch",
    host: "Web3 Club Makerere",
    role: "Community manager",
    year: "2023",
  },
];

// ─── Achievements ─────────────────────────────────────────────────────────────

export type Achievement = {
  title: string;
  detail: string;
  year: string;
  url?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Co-founder & CEO — Nakai Technologies",
    detail: "Building a technology company from Kampala",
    year: "Present",
  },
  {
    title: "Lead — GDG on Campus Makerere University",
    detail: "Running Google's developer community at COCIS since June 2026",
    year: "2026",
    url: "https://gdg.community.dev/gdg-on-campus-makerere-university-kampala-uganda/",
  },
  {
    title: "Vice President — Makerere Legal Tech Club",
    detail: "Technology for law and justice",
    year: "2025–Present",
  },
  {
    title: "Co-organizer — BitDevs Kampala",
    detail: "Bitcoin developer meetup in Kampala",
    year: "2025–Present",
  },
  {
    title: "10+ hackathons",
    detail: "Most of my GitHub repos started at one, many at Africa's Talking",
    year: "2024–2026",
    url: "https://github.com/keithunt-35?tab=repositories",
  },
  {
    title: "JLOS hackathon — case-tracking project",
    detail: "Justice, Law and Order Sector track",
    year: "2026",
  },
  {
    title: "MLH Hack the Halls — Mukwano-Rafiki",
    detail: "Luganda / Swahili / English translator and chatbot, shipped with a live demo",
    year: "2026",
    url: "https://mukwano-rafiki.ai.studio/",
  },
  {
    title: "Gemma 4 hackathon — Label & Package Reader",
    detail: "Multimodal OCR that explains labels in simple Luganda",
    year: "2026",
    url: "https://github.com/keithunt-35/stunning-octo-carnival",
  },
  {
    title: "Africa's Talking AI agents hackathon",
    detail: "AI agents over 2G channels",
    year: "2026",
    url: "https://github.com/keithunt-35/AI-2G-AGENTS-AT-hack-2026-",
  },
  {
    title: "Btrust Mastering Bitcoin — 11th of 18",
    detail: "April 2026 cohort, developers from 9 countries",
    year: "2026",
    url: "https://pathways.btrust.tech/graduates",
  },
  {
    title: "Blockbunch blockchain hackathon",
    detail: "Remote team build",
    year: "2025",
  },
  {
    title: "Space & Aerospace hackathon — Flight Wellness Companion",
    detail: "In-flight wellness app concept for Uganda Airlines",
    year: "2025",
    url: "https://github.com/keithunt-35/space-and-Aero-space-hackathon",
  },
  {
    title: "Africa's Talking IoT Hardware Hackathon",
    detail: "Hardware + SMS, USSD, Voice and Payments APIs, Kampala",
    year: "2025",
    url: "https://github.com/keithunt-35/iot-hardware-hack-at-AT",
  },
  {
    title: "Blockchain DevFest Kampala — speaker demo",
    detail: "On-chain voting with sCrypt on Bitcoin",
    year: "2025",
  },
  {
    title: "Makerere Tennis — Assistant Captain",
    detail: "Plus golf, and the Makerere independence squash tournament (2025)",
    year: "2023–Present",
  },
];

// ─── Certifications (from LinkedIn) ───────────────────────────────────────────

export type CertGroup = { label: string; items: { name: string; issuer: string; year: string }[] };

export const certificationsUrl = "https://www.linkedin.com/in/keithunt35/details/certifications/";

export const certifications: CertGroup[] = [
  {
    label: "Bitcoin",
    items: [
      { name: "Mastering Bitcoin (11th of 18)", issuer: "Btrust Builders", year: "2026" },
      { name: "Bitcoin Lightning Developer Bootcamp", issuer: "Hands-on: Lightning, Polar, Docker", year: "2026" },
      { name: "Bitcoin Diploma SOS-029", issuer: "School of Satoshi", year: "2025" },
    ],
  },
  {
    label: "Cloud",
    items: [
      { name: "AWS Cloud Club Core Team", issuer: "Amazon Web Services", year: "2025" },
      { name: "AWS Educate: Introduction to Generative AI", issuer: "Amazon Web Services", year: "2026" },
    ],
  },
  {
    label: "AI",
    items: [
      { name: "Claude 101 · Claude Code 101 · Claude Code in Action", issuer: "Anthropic", year: "2026" },
      { name: "Building with the Claude API", issuer: "Anthropic", year: "2026" },
      { name: "Model Context Protocol · Agent skills · Subagents", issuer: "Anthropic", year: "2026" },
      { name: "AI Fluency: Framework & Foundations, for students, for educators", issuer: "Anthropic", year: "2026" },
      { name: "Machine Learning training", issuer: "IoT-ra Lab", year: "2025" },
    ],
  },
  {
    label: "Security, robotics & hackathons",
    items: [
      { name: "ISC2 Candidate", issuer: "ISC2", year: "2026" },
      { name: "Future Innovators · MATRIX Future Innovators Set", issuer: "World Robot Olympiad", year: "2026" },
      { name: "Hacktoberfest HackDay 2026", issuer: "Major League Hacking", year: "2026" },
      { name: "Blockchain hackathon", issuer: "Blockbunch", year: "2025" },
    ],
  },
];

// ─── Impossible List ──────────────────────────────────────────────────────────

export type ImpossibleItem = {
  text: string;
  done: boolean;
};

export type ImpossibleCategory = {
  label: string;
  emoji: string;
  items: ImpossibleItem[];
};

export const impossibleList: ImpossibleCategory[] = [
  {
    label: "Already Done",
    emoji: "✅",
    items: [
      { text: "Finish a hardware hackathon (Africa's Talking IoT hack)", done: true },
      { text: "Deploy a smart contract to a live testnet", done: true },
      { text: "Graduate from Btrust Mastering Bitcoin (11th of 18)", done: true },
      { text: "Present a demo at a developer conference (Blockchain DevFest Kampala)", done: true },
      { text: "Build AI that speaks Luganda (Mukwano-Rafiki, Label Reader)", done: true },
      { text: "Complete an internship in a technical role (IoT-ra Lab)", done: true },
      { text: "Lead a developer community (GDG on Campus Makerere)", done: true },
      { text: "Co-organize a Bitcoin developer meetup (BitDevs Kampala)", done: true },
      { text: "Compete in 10+ hackathons", done: true },
    ],
  },
  {
    label: "In Progress",
    emoji: "🔄",
    items: [
      { text: "Launch MUKLadder to the whole Makerere tennis ladder", done: false },
      { text: "Ship 12 meaningful projects in 12 months", done: false },
      { text: "Contribute a merged PR to a major open-source project (1000+ stars)", done: false },
      { text: "Compete in a professional / semi-pro tennis tournament", done: false },
      { text: "Build a product that generates revenue — any amount", done: false },
    ],
  },
  {
    label: "Big Goals",
    emoji: "🏔️",
    items: [
      { text: "Launch a tech startup in Africa", done: false },
      { text: "Speak at a continental African tech conference", done: false },
      { text: "Build infrastructure used by 10,000+ people", done: false },
      { text: "Complete a graduate program or research fellowship in distributed systems / ML", done: false },
      { text: "Mentor 10 developers through their first deployed project", done: false },
      { text: "Win a national tennis singles tournament in Uganda", done: false },
    ],
  },
  {
    label: "Life Goals",
    emoji: "🌍",
    items: [
      { text: "Visit 20 African countries", done: false },
      { text: "Build a product with users in 5+ African countries", done: false },
      { text: "Run a hackathon focused on African infrastructure problems", done: false },
      { text: "Live and work abroad for at least 1 year — without losing Kampala roots", done: false },
    ],
  },
];

// ─── Stats strip ─────────────────────────────────────────────────────────────

export const stats = [
  { label: "Public repos", value: "90+" },
  { label: "Hackathons", value: "10+" },
  { label: "Certifications", value: "20+" },
  { label: "Btrust rank", value: "11th" },
  { label: "Apps in Luganda", value: "3" },
];
