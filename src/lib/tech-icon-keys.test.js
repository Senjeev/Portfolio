import { describe, expect, it } from "vitest";
import { techIconKeys } from "./tech-icon-keys";
import { techIcons } from "./tech-icons";
import { skillGroups } from "../data/skills";
import { experience } from "../data/experience";
import { featuredProject, projects } from "../data/projects";

describe("tech icons", () => {
  it("lists exactly the entries that have an icon", () => {
    expect([...techIconKeys].sort()).toEqual(Object.keys(techIcons).sort());
  });

  it("gives every resume skill an icon", () => {
    skillGroups.flatMap((group) => group.skills).forEach((skill) => expect(techIconKeys.has(skill.id), skill.id).toBe(true));
  });

  it("only uses plain labels without an icon where none exists", () => {
    const used = new Set([...experience, featuredProject, ...projects].flatMap((item) => item.tech));
    const without = [...used].filter((entry) => !techIconKeys.has(entry));
    expect(without).toEqual(["Yjs (CRDT)", "Zustand"]);
  });
});
