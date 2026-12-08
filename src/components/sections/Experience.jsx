import { experience } from "../../data/experience";
import { RichText } from "../../lib/rich-text";
import { techLabel } from "../../lib/skills";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";
import { VaultSketch } from "./VaultSketch";

export function Experience() {
  return (
    <Section id="experience" title="Experience" intro="Three teams, most recent first.">
      <ol className="relative space-y-14">
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-rule" />
        <span aria-hidden="true" className="spine-fill absolute bottom-2 left-[7px] top-2 w-0.5 -translate-x-px bg-accent" />

        {experience.map((role, index) => (
          <Reveal as="li" key={role.id} variant="slide-x" index={index % 2} className="relative pl-9 sm:pl-12">
            <span
              aria-hidden="true"
              className={`role-dot absolute left-0 top-[0.55rem] h-[15px] w-[15px] rounded-full border-2 border-accent ${
                role.current ? "bg-accent" : "bg-paper"
              }`}
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <h3 className="heading text-[1.6rem]">{role.role}</h3>
                <p className="mt-1 text-[1.05rem] font-medium">
                  {role.company}
                  {role.location && <span className="font-normal text-muted">, {role.location}</span>}
                </p>
              </div>
              <p className="shrink-0 text-[0.95rem] text-muted">
                <time>{role.start}</time> to <time>{role.end}</time>
                {role.current && (
                  <span className="ml-2 rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.8rem] font-medium text-ink">
                    Current
                  </span>
                )}
              </p>
            </div>

            <ul className="mt-5 max-w-[44rem] space-y-3 text-muted">
              {role.points.map((point) => (
                <li key={point.slice(0, 32)} className="relative pl-5 leading-[1.65]">
                  <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-muted/60" />
                  <RichText text={point} />
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[0.95rem] text-muted">
              <span className="font-medium text-ink">Stack: </span>
              {role.tech.map(techLabel).join(", ")}
            </p>

            {role.id === "foxsense" && (
              <Reveal variant="scale-in" className="mt-8">
                <VaultSketch />
              </Reveal>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
