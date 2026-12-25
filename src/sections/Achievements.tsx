import { achievements, certifications, certificationsUrl } from "@/data";

export default function Achievements() {
  return (
    <section id="achievements" className="section-container border-t border-line">
      <p className="section-label">06 — Proof</p>
      <h2 className="section-heading">Worth mentioning</h2>
      <p className="section-sub">Where there&apos;s a public record, the row links to it.</p>

      <ul className="mt-10 border-t border-ink" aria-label="Achievements">
        {achievements.map((a) => (
          <li key={a.title} className="row grid gap-2 sm:grid-cols-12 sm:items-baseline">
            <span className="font-mono text-[11px] text-mute sm:col-span-2">{a.year}</span>
            <span className="font-medium text-ink sm:col-span-5">
              {a.url ? (
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors duration-120
                             hover:text-clay hover:underline focus-visible:underline"
                >
                  {a.title} <span aria-hidden className="text-mute">↗</span>
                </a>
              ) : (
                a.title
              )}
            </span>
            <span className="text-sm text-mute sm:col-span-5">{a.detail}</span>
          </li>
        ))}
      </ul>

      {/* Certifications */}
      <div className="mt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.625rem] font-semibold text-ink">Certifications</h3>
          <a
            href={certificationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink
                       underline-offset-4 hover:text-clay hover:underline"
          >
            All on LinkedIn ↗
          </a>
        </div>

        <div className="mt-6 grid gap-x-10 gap-y-10 border-t border-ink pt-8 md:grid-cols-2">
          {certifications.map((g) => (
            <div key={g.label}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">
                {g.label}
              </p>
              <ul className="mt-3 divide-y divide-line">
                {g.items.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-4 py-3">
                    <span>
                      <span className="block text-sm font-medium text-ink">{c.name}</span>
                      <span className="mt-0.5 block text-xs text-mute">{c.issuer}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-mute">{c.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
