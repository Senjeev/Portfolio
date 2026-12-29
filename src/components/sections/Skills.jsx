import { useMemo, useState } from "react";
import { skillGroups } from "../../data/skills";
import { buildSkillUsage, describeUsage } from "../../lib/skills";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";
import { TechGlyph } from "../ui/TechIcon";

export function Skills() {
  const usage = useMemo(() => buildSkillUsage(), []);
  const [selected, setSelected] = useState(null);

  return (
    <Section id="skills" title="Skills" intro="Select any skill to see where I've used it.">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, groupIndex) => {
          const picked = group.skills.find((skill) => skill.id === selected);
          return (
            <Reveal
              key={group.title}
              as="section"
              aria-labelledby={`skills-${groupIndex}`}
              index={groupIndex % 3}
              className="card card-lift p-5 sm:p-6"
            >
              <h3 id={`skills-${groupIndex}`} className="t-h3 text-[1.25rem]">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill, i) => {
                  const isSelected = skill.id === selected;
                  return (
                    <Reveal as="li" key={skill.id} index={i} variant="scale-in">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelected(isSelected ? null : skill.id)}
                        className={`chip skill-chip text-left ${isSelected ? "skill-chip-selected" : ""}`}
                      >
                        <TechGlyph entry={skill.id} className="skill-chip-icon" />
                        {skill.name}
                      </button>
                    </Reveal>
                  );
                })}
              </ul>
              <p aria-live="polite" className={`t-small text-muted ${picked ? "mt-3" : ""}`}>
                {picked ? describeUsage(picked.name, usage[picked.id]) : ""}
              </p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
