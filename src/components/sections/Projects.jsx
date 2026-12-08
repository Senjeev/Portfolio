import { useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { featuredProject, projects } from "../../data/projects";
import { RichText } from "../../lib/rich-text";
import { techLabel } from "../../lib/skills";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ProjectDialog } from "./ProjectDialog";

function Featured() {
  const p = featuredProject;
  return (
    <article aria-labelledby="featured-title" className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] xl:gap-12">
      <Reveal>
        <p className="text-muted">
          Featured project, <time>{p.date}</time>
        </p>
        <h3 id="featured-title" className="heading mt-2 text-[clamp(2rem,4.5vw,2.75rem)]">
          {p.name}
        </h3>
        <p className="mt-4 text-[1.1rem]">{p.summary}</p>

        <h4 className="mt-8 font-semibold">The problem</h4>
        <p className="mt-2 text-muted">{p.problem}</p>

        <h4 className="mt-6 font-semibold">What I built</h4>
        <ul className="mt-2 space-y-2.5 text-muted">
          {p.contribution.map((item) => (
            <li key={item.slice(0, 32)} className="relative pl-5">
              <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-muted/60" />
              <RichText text={item} />
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[0.95rem] text-muted">
          <span className="font-medium text-ink">Stack: </span>
          {p.tech.map(techLabel).join(", ")}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary">
            <FiExternalLink aria-hidden="true" /> Open live demo
          </a>
          <a href={p.repo} target="_blank" rel="noreferrer" className="btn-quiet">
            <FiGithub aria-hidden="true" /> View code
          </a>
        </div>
      </Reveal>
      <ArchitectureDiagram />
    </article>
  );
}

export function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <Section id="projects" title="Projects" intro="Things I've built on my own time.">
      <Featured />

      <h3 className="heading mt-20 text-[1.6rem]">More projects</h3>
      <ul className="mt-5 border-t border-rule">
        {projects.map((project, index) => (
          <Reveal
            as="li"
            key={project.id}
            index={index}
            className="group grid gap-4 border-b border-rule py-6 transition-colors sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8 sm:px-3 sm:hover:bg-surface"
          >
            <div className="min-w-0">
              <h4 className="text-[1.3rem] font-semibold">
                {project.name}
                <span className="ml-2 text-base font-normal text-muted">{project.kind}</span>
              </h4>
              <p className="mt-1.5 max-w-[42rem] text-muted">{project.summary}</p>
              <p className="mt-2 text-sm text-muted">{project.tech.map(techLabel).join(", ")}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setOpen(project)} className="btn-quiet">
                Read details
                <span className="sr-only"> about {project.name}</span>
              </button>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label={`${project.name} code on GitHub`}
              >
                <FiGithub size={20} />
              </a>
            </div>
          </Reveal>
        ))}
      </ul>

      <ProjectDialog key={open?.id} project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
