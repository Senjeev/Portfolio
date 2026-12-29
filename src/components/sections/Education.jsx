import { certifications, education } from "../../data/education";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";

export function Education() {
  return (
    <Section id="education" title="Education" intro="Degree and certifications." layout="stacked">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
        {education.map((item) => (
          <Reveal as="article" key={item.id} variant="scale-in" className="card card-lift p-6 sm:p-8">
            <h3 className="t-h3">{item.degree}</h3>
            <p className="mt-3 text-[1.05rem] font-medium">
              {item.school}
              <span className="font-normal text-muted">, {item.location}</span>
            </p>
            <p className="mt-1 text-muted">
              <time>{item.start}</time> to <time>{item.end}</time>
            </p>
            <p className="mt-8 flex items-baseline gap-3">
              <span className="t-h2 text-accent">{item.grade}</span>
              <span className="text-muted">out of {item.gradeScale} CGPA</span>
            </p>
          </Reveal>
        ))}

        <Reveal index={1} variant="scale-in" className="card card-lift p-6 sm:p-8">
          <h3 className="t-h3">Certifications</h3>
          <ul className="mt-4 divide-y divide-rule">
            {certifications.map((cert) => (
              <li key={cert.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
                <span className="font-medium">{cert.name}</span>
                <span className="text-muted">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
