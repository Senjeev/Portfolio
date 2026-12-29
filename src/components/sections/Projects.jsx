import { useRef, useState } from "react";
import { FiArrowRight, FiExternalLink, FiFilm, FiGithub, FiMessageCircle, FiPieChart, FiUsers } from "react-icons/fi";
import { featuredProject, projects } from "../../data/projects";
import { RichText } from "../../lib/rich-text";
import { CursorLabel } from "../../motion/CursorLabel";
import { Magnetic } from "../../motion/Magnetic";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";
import { TechList } from "../ui/TechIcon";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ProjectDialog } from "./ProjectDialog";

// One monochrome icon per project, chosen from its domain, for the row tile.
const projectIcons = {
  pingup: FiMessageCircle,
  postrest: FiUsers,
  "expense-tracker": FiPieChart,
  "imdb-clone": FiFilm,
};

function Featured() {
  const p = featuredProject;
  return (
    <article
      aria-labelledby="featured-title"
      className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] xl:gap-14"
    >
      <Reveal>
        <p className="text-muted">
          Featured project, <time>{p.date}</time>, rebuilt <time>{p.rebuilt}</time>
        </p>
        <h3 id="featured-title" className="t-h2 mt-2 text-[clamp(2rem,4.5vw,2.75rem)]">
          {p.name}
        </h3>
        <p className="t-lead mt-4">{p.summary}</p>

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

        <div className="mt-6">
          <TechList entries={p.tech} label="Stack" />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Magnetic href={p.demo} target="_blank" rel="noreferrer" className="btn-primary">
            Open live demo <FiExternalLink aria-hidden="true" className="nudge-up" />
          </Magnetic>
          <a href={p.repo} target="_blank" rel="noreferrer" className="btn-quiet">
            <FiGithub aria-hidden="true" /> View code
          </a>
        </div>
        <p className="t-small mt-3 text-muted">{p.demoNote}</p>
      </Reveal>
      <div className="grid content-start gap-6">
        <img
          src={`/img/${p.image.name}-1200.webp`}
          srcSet={p.image.widths.map((w) => `/img/${p.image.name}-${w}.webp ${w}w`).join(", ")}
          sizes="(min-width: 1280px) 560px, 92vw"
          width={p.image.width}
          height={p.image.height}
          alt={p.image.alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-2xl border border-rule"
        />
        <ArchitectureDiagram />
      </div>
    </article>
  );
}

function ProjectRow({ project, index, onOpen }) {
  const Icon = projectIcons[project.id] ?? FiArrowRight;
  return (
    <Reveal as="li" className="project-row card card-lift group" style={{ "--card": index }}>
      <div className="project-row-fill" aria-hidden="true" />
      <div
        data-cursor-label
        className="relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 gap-y-3 p-5 sm:p-7 lg:grid-cols-[auto_minmax(0,1fr)_auto]"
      >
        <span
          aria-hidden="true"
          className="grid h-12 w-12 place-items-center rounded-md bg-accent-soft text-ink transition-colors duration-short ease-out group-hover:bg-accent group-hover:text-on-accent"
        >
          <Icon size={22} />
        </span>

        <div className="project-row-body min-w-0">
          <h4 className="t-h3">
            <button type="button" onClick={() => onOpen(project)} className="project-open text-left">
              {project.name}
              <span className="sr-only">: read details</span>
            </button>
            <span className="t-small ml-3 inline-block font-normal text-muted">{project.kind}</span>
          </h4>
          <p className="mt-1.5 max-w-[42rem] text-muted">{project.summary}</p>
          <div className="mt-4">
            <TechList entries={project.tech} label={`${project.name} stack`} />
          </div>
        </div>

        <div className="col-start-2 flex items-center gap-2 lg:col-start-3 lg:self-center">
          <span aria-hidden="true" className="row-cta t-label inline-flex items-center gap-2 text-ink">
            Read details
            <FiArrowRight className="row-arrow" />
          </span>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            data-cursor-ignore
            className="icon-btn relative z-10"
            aria-label={`${project.name} code on GitHub`}
          >
            <FiGithub size={20} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const listRef = useRef(null);

  const openProject = (project) => {
    setSelected(project);
    setOpen(true);
  };

  return (
    <Section id="projects" title="Projects" intro="Things I've built on my own time." layout="stacked">
      <Featured />

      <h3 className="t-h3 mt-24">More projects</h3>
      <ul ref={listRef} className="project-list mt-5" style={{ "--cards": projects.length }}>
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} onOpen={openProject} />
        ))}
      </ul>
      <CursorLabel containerRef={listRef} label="Read details" />

      <ProjectDialog project={selected} open={open} onClose={() => setOpen(false)} />
    </Section>
  );
}
