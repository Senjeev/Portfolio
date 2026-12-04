import { useEffect, useRef } from "react";
import { FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { RichText } from "../../lib/rich-text";
import { techLabel } from "../../lib/skills";

/** Case study for one project in a native modal dialog. */
export function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (project && dialog && !dialog.open) dialog.showModal();
  }, [project]);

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
      className="m-auto w-[min(40rem,calc(100vw-2rem))] max-h-[min(44rem,calc(100dvh-2rem))] rounded-2xl border border-rule bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-muted">{project.kind}</p>
            <h3 id="project-dialog-title" className="heading mt-1 text-[2rem]">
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

        <p className="mt-6 text-[0.95rem] text-muted">
          <span className="font-medium text-ink">Stack: </span>
          {project.tech.map(techLabel).join(", ")}
        </p>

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
