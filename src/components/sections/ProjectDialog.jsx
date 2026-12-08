import { useEffect, useRef } from "react";
import { FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { RichText } from "../../lib/rich-text";
import { TechList } from "../ui/TechIcon";

/**
 * Case study for one project in a native modal dialog. It stays mounted with
 * the last project so the close transition can play; `open` drives it.
 */
export function ProjectDialog({ project, open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, project]);

  if (!project) return null;

  const close = () => {
    ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && close()}
      aria-labelledby="project-dialog-title"
      className="project-dialog m-auto max-h-[min(44rem,calc(100dvh-2rem))] w-[min(40rem,calc(100vw-2rem))] rounded-lg border border-rule bg-paper p-0 text-ink"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-muted">{project.kind}</p>
            <h3 id="project-dialog-title" className="t-h2 mt-1 text-[2rem]">
              {project.name}
            </h3>
          </div>
          <button type="button" onClick={close} className="icon-btn -mr-2 -mt-1" aria-label="Close project details">
            <FiX size={22} />
          </button>
        </div>

        <p className="mt-4 text-[1.05rem]">{project.summary}</p>

        <h4 className="mt-7 font-semibold">The problem</h4>
        <p className="mt-2 text-muted">{project.problem}</p>

        <h4 className="mt-6 font-semibold">What I built</h4>
        <ul className="mt-2 space-y-2.5 text-muted">
          {project.contribution.map((item) => (
            <li key={item.slice(0, 32)} className="relative pl-5">
              <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-muted/60" />
              <RichText text={item} />
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <TechList entries={project.tech} label="Stack" />
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href={project.repo} target="_blank" rel="noreferrer" className="btn-primary">
            <FiGithub aria-hidden="true" /> View code on GitHub
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-quiet">
              <FiExternalLink aria-hidden="true" /> Open live demo
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
