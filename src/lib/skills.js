import { skillGroups } from "../data/skills";
import { experience } from "../data/experience";
import { featuredProject, projects } from "../data/projects";

export const skillsById = Object.fromEntries(
  skillGroups.flatMap((group) => group.skills.map((skill) => [skill.id, skill])),
);

/** Display name for a tech entry: a skill id or a plain label. */
export function techLabel(entry) {
  return skillsById[entry]?.name ?? entry;
}

/**
 * Where each skill has been used, in page order:
 * { [skillId]: [{ kind: "experience" | "project", name }] }
 */
export function buildSkillUsage(
  roles = experience,
  projectList = [featuredProject, ...projects],
) {
  const usage = {};
  const add = (id, entry) => {
    if (!skillsById[id]) return;
    (usage[id] ??= []).push(entry);
  };
  roles.forEach((role) =>
    role.tech.forEach((id) => add(id, { kind: "experience", name: role.company })),
  );
  projectList.forEach((project) =>
    project.tech.forEach((id) => add(id, { kind: "project", name: project.name })),
  );
  return usage;
}

/** "A", "A and B", "A, B and C" */
export function joinNames(names) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

export function describeUsage(skillName, entries = []) {
  if (entries.length === 0) {
    return `${skillName} is part of my toolkit outside the work listed here.`;
  }
  const work = entries.filter((e) => e.kind === "experience").map((e) => e.name);
  const built = entries.filter((e) => e.kind === "project").map((e) => e.name);
  const parts = [];
  if (work.length) parts.push(`at ${joinNames(work)}`);
  if (built.length) parts.push(`in ${joinNames(built)}`);
  return `I've used ${skillName} ${parts.join(", and ")}.`;
}
