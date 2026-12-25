import { achievements } from "@/data";

export default function Achievements() {
  return (
    <section id="achievements" className="section-container border-t border-line">
      <p className="section-label">05 — Proof</p>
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
    </section>
  );
}
