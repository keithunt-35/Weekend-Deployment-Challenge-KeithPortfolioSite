import { timeline } from "@/data";
import type { TimelineItem } from "@/data";

const TYPE_LABEL: Record<TimelineItem["type"], string> = {
  work:      "Work",
  education: "School",
  community: "Community",
};

function Meta({ item, align = "left" }: { item: TimelineItem; align?: "left" | "right" }) {
  return (
    <div className={align === "right" ? "text-right" : ""}>
      <p className="font-mono text-[11px] uppercase tracking-wider text-clay">
        {TYPE_LABEL[item.type]}
      </p>
      <p className="mt-1 font-mono text-xs leading-relaxed text-mute">{item.period}</p>
    </div>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="section-container border-t border-line">
      <p className="section-label">04 — Path</p>
      <h2 className="section-heading">Where I learned it</h2>
      <p className="section-sub">
        Lab bench, lecture hall, and the whiteboard after hours.
      </p>

      <ol className="mt-14" aria-label="Career and education timeline">
        {timeline.map((item, i) => {
          const current = /present/i.test(item.period);
          const last = i === timeline.length - 1;
          return (
            <li key={item.id} className="group md:grid md:grid-cols-[11rem_1fr] md:gap-x-10">
              {/* Desktop: meta sits left of the rail */}
              <div className="hidden pt-1 md:block">
                <Meta item={item} align="right" />
              </div>

              {/* Rail + content */}
              <div
                className={`relative border-l pl-8 sm:pl-10 ${
                  last ? "border-transparent" : "border-line"
                } ${last ? "" : "pb-14"}`}
              >
                {/* Node on the rail; filled clay while the role is ongoing */}
                <span
                  aria-hidden
                  className={`absolute -left-[6px] top-[0.55rem] h-[11px] w-[11px] rounded-full border-2
                              transition-transform duration-200 group-hover:scale-125 ${
                                current ? "border-clay bg-clay" : "border-ink bg-paper"
                              }`}
                />
                {/* Keep the rail visible up to the last node */}
                {last && (
                  <span aria-hidden className="absolute -left-px top-0 h-3 w-px bg-line" />
                )}

                {/* Mobile: meta above the title */}
                <div className="mb-3 md:hidden">
                  <Meta item={item} />
                </div>

                <h3 className="font-display text-[1.375rem] font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-mute">
                  <span className="font-medium text-ink/80">{item.org}</span>
                  <span aria-hidden className="mx-2 text-line">/</span>
                  {item.location}
                </p>

                <ul className="mt-5 max-w-prose space-y-3" aria-label="Highlights">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-mute">
                      <span aria-hidden className="mt-[0.6rem] h-0.5 w-3 shrink-0 bg-clay/70" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {item.tags && item.tags.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
                    {item.tags.map((t) => (
                      <li
                        key={t}
                        className="border border-line px-2.5 py-1 font-mono text-[11px] text-mute"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
