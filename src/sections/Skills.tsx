import { skillGroups } from "@/data";
import type { Skill, SkillGroup } from "@/data";

const LEVEL_DOTS: Record<Skill["level"], number> = { Advanced: 3, Intermediate: 2, Familiar: 1 };

function Level({ level }: { level: Skill["level"] }) {
  const dots = LEVEL_DOTS[level] ?? 1;
  return (
    <span
      className="flex shrink-0 items-center gap-2"
      role="img"
      aria-label={`${level} proficiency`}
    >
      <span className="flex gap-[3px]" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`inline-block h-[5px] w-3 ${n <= dots ? "bg-ink" : "bg-line"}`}
          />
        ))}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-mute" aria-hidden>
        {level}
      </span>
    </span>
  );
}

function Group({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <h3 className="font-display text-xl font-semibold text-ink">{group.label}</h3>
        <span className="font-mono text-[11px] text-mute" aria-hidden>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <ul role="list">
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            className="group relative border-b border-line py-5 transition-colors duration-120
                       hover:bg-ink/[0.025]"
          >
            {/* Name on the left, level on the right; notes get the full width below */}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p
                className="text-[0.9375rem] font-semibold text-ink transition-colors
                           duration-120 group-hover:text-clay"
              >
                {skill.name}
              </p>
              <Level level={skill.level} />
            </div>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-mute">{skill.notes}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-container border-t border-line">
      <p className="section-label">02 — Tools</p>
      <h2 className="section-heading">What I reach for</h2>
      <p className="section-sub">
        Not a laundry list. The stack I actually ship with — and why.
      </p>

      {/* Legend */}
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-hidden>
        {(["Advanced", "Intermediate", "Familiar"] as const).map((l) => (
          <Level key={l} level={l} />
        ))}
      </div>

      <div className="mt-10 grid gap-14 md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Group key={group.label} group={group} index={i} />
        ))}
      </div>
    </section>
  );
}
