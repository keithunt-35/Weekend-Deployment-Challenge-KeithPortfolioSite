import { skillGroups } from "@/data";
import type { Skill, SkillGroup } from "@/data";

const LEVEL_DOTS: Record<Skill["level"], number> = { Advanced: 3, Intermediate: 2, Familiar: 1 };

function Level({ level, labelled = true }: { level: Skill["level"]; labelled?: boolean }) {
  const dots = LEVEL_DOTS[level] ?? 1;
  return (
    <span
      className="inline-flex shrink-0 items-center gap-2"
      role={labelled ? "img" : undefined}
      aria-label={labelled ? `${level} proficiency` : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      <span className="flex gap-[3px]" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`inline-block h-[5px] w-3 ${n <= dots ? "bg-clay" : "bg-line"}`}
          />
        ))}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-mute" aria-hidden>
        {level}
      </span>
    </span>
  );
}

function SkillItem({ skill }: { skill: Skill }) {
  return (
    <li
      className="group border-t border-line pt-5 first:border-t-0 first:pt-0
                 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(2)]:pt-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h4
          className="text-base font-semibold text-ink transition-colors duration-120
                     group-hover:text-clay"
        >
          {skill.name}
        </h4>
        <Level level={skill.level} />
      </div>
      <p className="mt-2.5 text-sm leading-[1.7] text-mute">{skill.notes}</p>
    </li>
  );
}

/* Each group is a full-width band: title and intro on the left (sticky on
   desktop), skills in a roomy two-column grid on the right. */
function Group({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <div className="grid gap-8 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-10">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-24">
          <p className="font-mono text-[11px] text-clay" aria-hidden>
            {String(index + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-[1.625rem] font-semibold leading-tight text-ink">
            {group.label}
          </h3>
          <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-mute">{group.blurb}</p>
        </div>
      </div>

      <ul role="list" className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
        {group.skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-container border-t border-line">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-label">02 — Tools</p>
          <h2 className="section-heading">What I reach for</h2>
          <p className="section-sub">
            Not a laundry list. The stack I actually ship with — and why.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:items-end" aria-hidden>
          {(["Advanced", "Intermediate", "Familiar"] as const).map((l) => (
            <Level key={l} level={l} labelled={false} />
          ))}
        </div>
      </div>

      <div className="mt-14 space-y-16 lg:space-y-20">
        {skillGroups.map((group, i) => (
          <Group key={group.label} group={group} index={i} />
        ))}
      </div>
    </section>
  );
}
