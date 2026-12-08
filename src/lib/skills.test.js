import { describe, expect, it } from "vitest";
import { buildSkillUsage, describeUsage, joinNames, skillsById, techLabel } from "./skills";
import { skillGroups } from "../data/skills";
import { experience } from "../data/experience";
import { featuredProject, projects } from "../data/projects";

describe("skill data", () => {
  it("has unique skill ids", () => {
    const ids = skillGroups.flatMap((group) => group.skills.map((skill) => skill.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("only references real skills from experience entries", () => {
    experience.forEach((role) => role.tech.forEach((id) => expect(skillsById[id], `${role.id}: ${id}`).toBeDefined()));
  });

  it("gives every project a GitHub repository link", () => {
    [featuredProject, ...projects].forEach((project) => {
      expect(project.repo).toMatch(/^https:\/\/github\.com\/Senjeev\//);
    });
  });
});

describe("skill usage", () => {
  const usage = buildSkillUsage();

  it("maps a skill to the roles and projects that used it", () => {
    const names = usage.typescript.map((entry) => entry.name);
    expect(names).toContain("Foxsense Innovations");
    expect(names).toContain(featuredProject.name);
  });

  it("labels plain technologies that are not resume skills", () => {
    expect(techLabel("Socket.io")).toBe("Socket.io");
    expect(techLabel("nestjs")).toBe("NestJS");
  });

  it("writes a readable sentence", () => {
    expect(joinNames(["A", "B", "C"])).toBe("A, B and C");
    expect(describeUsage("Docker", [{ kind: "experience", name: "Adapt.io" }])).toBe("I've used Docker at Adapt.io.");
    expect(describeUsage("Java", undefined)).toMatch(/toolkit/);
  });
});
