import { experience } from "../../data/experience";
import { RichText } from "../../lib/rich-text";
import { Reveal } from "../../motion/Reveal";
import { Disclosure } from "../ui/Disclosure";
import { Section } from "../ui/Section";
import { TechList } from "../ui/TechIcon";
import { VaultSketch } from "./VaultSketch";

const VISIBLE_POINTS = 3;

function Points({ points }) {
  return (
    <ul className="space-y-3 text-muted">
      {points.map((point) => (
        <li key={point.slice(0, 32)} className="relative pl-5 leading-[1.65]">
          <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-muted/60" />
          <RichText text={point} />
        </li>
      ))}
    </ul>
  );
}

function Role({ role, index }) {
  const first = role.points.slice(0, VISIBLE_POINTS);
  const rest = role.points.slice(VISIBLE_POINTS);
  const hasSketch = role.id === "foxsense";

  return (
    <Reveal as="li" variant="slide-x" index={index % 2} className="role group relative pl-8 sm:pl-10">
      <span
        aria-hidden="true"
        className={`role-dot absolute left-0 top-[0.5rem] h-[15px] w-[15px] rounded-full border-2 border-accent ${
          role.current ? "bg-accent" : "bg-paper"
        }`}
      />
      <div className="lg:grid lg:grid-cols-[9rem_minmax(0,1fr)] lg:gap-8">
        <p className="role-date t-small mb-2 text-muted lg:mb-0 lg:pt-2">
          <time>{role.start}</time> to <time>{role.end}</time>
          {role.current && (
            <span className="t-label ml-2 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-ink lg:ml-0 lg:mt-2 lg:block lg:w-fit">
              Current
            </span>
          )}
        </p>

        <div className={hasSketch ? "xl:grid xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-10" : ""}>
          <div className="min-w-0">
            <h3 className="t-h3">{role.role}</h3>
            <p className="mt-1 text-[1.05rem] font-medium">
              {role.company}
              {role.location && <span className="font-normal text-muted">, {role.location}</span>}
            </p>

            <div className="mt-5 max-w-[44rem]">
              <Points points={first} />
              {rest.length > 0 && (
                <Disclosure count={rest.length}>
                  <div className="pt-3">
                    <Points points={rest} />
                  </div>
                </Disclosure>
              )}
            </div>

            <div className="mt-6">
              <TechList entries={role.tech} label={`${role.company} stack`} />
            </div>
          </div>

          {hasSketch && (
            <Reveal variant="scale-in" index={1} className="mt-8 max-w-[25rem] xl:mt-1">
              <VaultSketch />
            </Reveal>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience" intro="Three teams, most recent first." layout="stacked">
      <ol className="relative space-y-16">
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-rule" />
        <span aria-hidden="true" className="spine-fill absolute bottom-2 left-[7px] top-2 w-0.5 -translate-x-px bg-accent" />
        {experience.map((role, index) => (
          <Role key={role.id} role={role} index={index} />
        ))}
      </ol>
    </Section>
  );
}
