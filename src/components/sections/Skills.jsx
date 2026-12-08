import { useMemo, useState } from "react";
import { skillGroups } from "../../data/skills";
import { buildSkillUsage, describeUsage } from "../../lib/skills";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";

export function Skills() {
  const usage = useMemo(() => buildSkillUsage(), []);
  const [selected, setSelected] = useState(null);

  return (
    <Section id="skills" title="Skills" intro="Select any skill to see where I've used it.">
      <dl className="divide-y divide-rule border-y border-rule">
        {skillGroups.map((group) => {
          const picked = group.skills.find((skill) => skill.id === selected);
          return (
            <div key={group.title} className="grid gap-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
              <Reveal as="dt" className="pt-1.5 font-semibold">{group.title}</Reveal>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill, i) => {
                    const isSelected = skill.id === selected;
                    return (
                      <Reveal as="li" key={skill.id} index={i} variant="scale-in">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelected(isSelected ? null : skill.id)}
                          className={`min-h-[2.5rem] rounded-md border px-3 text-[0.975rem] transition-colors ${
                            isSelected
                              ? "border-ink bg-ink text-paper"
                              : "border-rule bg-surface text-ink hover:border-ink"
                          }`}
                        >
                          {skill.name}
                        </button>
                      </Reveal>
                    );
                  })}
                </ul>
                <p aria-live="polite" className={`text-[0.975rem] text-muted ${picked ? "mt-3" : ""}`}>
                  {picked ? describeUsage(picked.name, usage[picked.id]) : ""}
                </p>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
