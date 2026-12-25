import { organizing } from "@/data";

export default function Organizing() {
  return (
    <section id="organizing" className="section-container border-t border-line">
      <p className="section-label">05 — Organizing</p>
      <h2 className="section-heading">Behind the scenes</h2>
      <p className="section-sub">
        Most of my community work happens off stage: getting the room, the people and the
        plan ready so everyone else can build. Conferences, hack days and the smaller meetups
        in between.
      </p>

      <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {organizing.map((e) => {
          const body = (
            <>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-clay">
                  {e.role}
                </span>
                <span className="font-mono text-[11px] text-mute">{e.year}</span>
              </div>
              <h3
                className="mt-4 font-display text-xl font-semibold leading-snug text-ink
                           transition-colors duration-120 group-hover:text-clay"
              >
                {e.name}
                {e.url && (
                  <span aria-hidden className="ml-1 text-base text-mute">
                    ↗
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{e.host}</p>
            </>
          );
          return (
            <li key={e.name} className="bg-paper">
              {e.url ? (
                <a
                  href={e.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full p-6 transition-colors duration-120
                             hover:bg-ink/[0.025] focus-visible:outline-none
                             focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                >
                  {body}
                </a>
              ) : (
                <div className="group h-full p-6 transition-colors duration-120 hover:bg-ink/[0.025]">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
