import { certifications, education } from "../../data/education";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";

export function Education() {
  return (
    <Section id="education" title="Education" intro="Degree and certifications.">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-8">
          {education.map((item) => (
            <Reveal as="article" key={item.id} variant="scale-in">
              <h3 className="heading text-[1.6rem]">{item.degree}</h3>
              <p className="mt-2 text-[1.05rem] font-medium">
                {item.school}
                <span className="font-normal text-muted">, {item.location}</span>
              </p>
              <p className="mt-1 text-muted">
                <time>{item.start}</time> to <time>{item.end}</time>
              </p>
              <p className="mt-4 inline-flex items-baseline gap-2 rounded-lg bg-accent-soft px-4 py-2">
                <span className="heading text-[1.5rem]">{item.grade}</span>
                <span className="text-muted">out of {item.gradeScale} CGPA</span>
              </p>
            </Reveal>
          ))}
        </div>

        <div>
          <h3 className="font-semibold">Certifications</h3>
          <ul className="mt-3 divide-y divide-rule border-y border-rule">
            {certifications.map((cert, i) => (
              <Reveal as="li" key={cert.id} index={i + 1} className="flex items-baseline justify-between gap-4 py-4">
                <span className="font-medium">{cert.name}</span>
                <span className="shrink-0 text-muted">{cert.issuer}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
