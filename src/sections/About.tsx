import PhotoFrame from "@/components/ui/PhotoFrame";
import { siteConfig, stats } from "@/data";

const FACTS = [
  ["Location",  "Kampala, Uganda"],
  ["Degree",    "BSc Software Engineering"],
  ["School",    "Makerere University"],
  ["Languages", "English · Runyoro · Luganda"],
  ["Company",   "Co-founder & CEO, Nakai Technologies"],
  ["Community", "Lead, GDG on Campus Makerere"],
  ["Club",      "VP, Makerere Legal Tech Club"],
  ["Sport",     "Tennis (assistant captain) · Golf · Squash"],
  ["Email",     "keithunt35@duck.com"],
] as const;

const NOW = [
  "Building IoT projects in C++ on ESP32 and Arduino",
  "Getting MUKLadder ready for the whole tennis club",
  "Learning Rust",
  "Going deeper on Bitcoin and Lightning",
  "Building AI tools that explain things in Luganda",
  "Leading GDG on Campus Makerere and co-organizing BitDevs Kampala",
  "Building tech for justice with the Makerere Legal Tech Club",
  "Playing tennis and golf",
];

export default function About() {
  return (
    <section id="about" className="section-container border-t border-line">
      <p className="section-label">01 — Story</p>
      <h2 className="section-heading">Tennis first. Then the debug.</h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Bio */}
        <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-mute lg:col-span-7">
          <p>
            I didn&apos;t plan to become a developer. I planned to beat everyone on the tennis
            court.
          </p>
          <p>
            Growing up in Uganda, competing and building turned out to use the same muscle:
            patience, strategy, and losing badly before you win cleanly.
          </p>
          <p>
            I&apos;m in my third year of a{" "}
            <span className="text-ink">BSc in Software Engineering at Makerere COCIS</span>,
            working the edges:{" "}
            <span className="text-ink">IoT</span> first, then{" "}
            <span className="text-ink">mobile</span>,{" "}
            <span className="text-ink">Bitcoin</span>, and{" "}
            <span className="text-ink">applied AI</span>. Hardware that talks to the cloud is
            what I get most excited about, and C++ is my home language for it. Lately that also
            means Android apps that
            keep working offline, a Flutter app that runs our tennis ladder, and AI that reads
            a medicine label back to you in Luganda. Most of my GitHub repos started at one of
            10+ hackathons, many of them at Africa&apos;s Talking, most recently the JLOS
            hackathon with a case-tracking project.
          </p>
          <p>
            Before that came the IoT-ra Lab internship: embedded hardware, hackathons, and more
            than one board that smelled like smoke. Then{" "}
            <span className="text-ink">Btrust Builders</span>, where I graduated 11th in the
            April 2026 Mastering Bitcoin cohort.
          </p>
          <p>
            I co-founded <span className="text-ink">Nakai Technologies</span>, where I&apos;m
            CEO. I also lead <span className="text-ink">GDG on Campus Makerere University</span> (after
            a year as its community manager), co-organize{" "}
            <span className="text-ink">BitDevs Kampala</span>, and serve as vice president of
            the <span className="text-ink">Makerere Legal Tech Club</span>. I&apos;ve helped
            put together some of Uganda&apos;s key tech conferences and plenty of smaller
            meetups, mostly from behind the scenes. Off the keyboard I&apos;m assistant captain of the Makerere tennis
            team, and you&apos;ll find me on the golf course too. Some of the swings are{" "}
            <a
              href={siteConfig.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline underline-offset-4 transition-colors duration-120
                         hover:text-clay"
            >
              on my YouTube
            </a>
            .
          </p>
          <p className="text-ink font-medium">
            If you&apos;re building something ambitious and need someone who likes hard
            problems — say hello.
          </p>
        </div>

        {/* Facts sidebar */}
        <aside className="lg:col-span-5" aria-label="Quick facts">
          {/*
           * ── PHOTO INSTRUCTIONS ────────────────────────────────────────────
           * Spot 2: About section photo — appears above the fact table.
           * Good choice: candid shot, hackathon, or at the tennis court.
           * File: public/keith-about.jpg  (landscape or square works well here)
           * Recommended: 800×600 px minimum.
           * ──────────────────────────────────────────────────────────────────
           */}
          <div className="mb-8">
            <PhotoFrame
              src="/keith-about.jpg"
              alt="Keith at work — hackathon, lab, or on the Makerere campus"
              hint="public/keith-about.jpg"
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 380px, 100vw"
            />
          </div>

          <dl className="divide-y divide-line border-y border-line">
            {FACTS.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[6rem_1fr] gap-4 py-3
                           transition-colors duration-120 hover:bg-ink/[0.025]"
              >
                <dt className="self-center font-mono text-[11px] uppercase tracking-wider text-mute">
                  {label}
                </dt>
                <dd className="self-center text-sm font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-clay">
            Right now
          </p>
          <ul className="mt-3 space-y-2" aria-label="Current focus">
            {NOW.map((item) => (
              <li key={item} className="flex items-baseline gap-2 text-sm text-mute">
                <span aria-hidden className="text-clay">—</span>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Stats strip — proper border logic with CSS grid */}
      <div
        className="mt-16 grid grid-cols-2 border-t border-ink sm:grid-cols-3 lg:grid-cols-5"
        role="list"
        aria-label="Key stats"
      >
        {stats.map(({ label, value }, i) => (
          <div
            key={label}
            role="listitem"
            className={[
              "px-6 py-7 transition-colors duration-120 hover:bg-ink/[0.025]",
              /* right border on every cell except last in each row */
              "border-b border-line sm:border-b-0 sm:border-r sm:border-line last:border-r-0",
              /* bottom border on first row of 2-col mobile layout */
              i < 2 ? "sm:border-b-0" : "",
            ]
              .join(" ")
              .trim()}
          >
            <p className="font-display text-[2rem] font-semibold leading-none text-ink">
              {value}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-mute">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
