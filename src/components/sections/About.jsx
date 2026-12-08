import { education } from "../../data/education";
import { journey, profile } from "../../data/profile";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";

const [degree] = education;

const facts = [
  { term: "Currently", detail: `${profile.role}, ${profile.company}` },
  { term: "Experience", detail: `${profile.experience} across three teams` },
  { term: "Education", detail: `MSc, ${degree.school} (${degree.grade} CGPA)` },
  { term: "Based in", detail: profile.location },
];

export function About() {
  const [lead] = profile.about;

  return (
    <Section id="about" title="About" intro="Who I am and what I work on.">
      <div className="grid gap-12 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:gap-14">
        <div>
          <Reveal as="p" className="t-lead max-w-[34rem]">
            {lead}
          </Reveal>

          <dl className="mt-10 grid gap-3 sm:grid-cols-2">
            {facts.map(({ term, detail }, index) => (
              <Reveal key={term} index={index} variant="scale-in" className="card px-5 py-4">
                <dt className="t-small text-muted">{term}</dt>
                <dd className="mt-1 font-medium">{detail}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="t-label text-muted">How I got here</h3>
          <Reveal as="ol" variant="fade" className="relative mt-5 space-y-6 pl-7">
            <span aria-hidden="true" className="line-draw absolute bottom-2 left-[5px] top-2 w-px bg-rule" />
            {journey.map((step, index) => (
              <Reveal as="li" key={step.title} index={index + 1} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-7 top-[0.55rem] h-[11px] w-[11px] rounded-full border-2 border-accent bg-paper"
                />
                <p className="t-h3 text-[1.25rem]">{step.title}</p>
                <p className="mt-1 text-muted">{step.text}</p>
              </Reveal>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
