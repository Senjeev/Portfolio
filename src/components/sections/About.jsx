import { profile } from "../../data/profile";
import { education } from "../../data/education";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";
import photo480 from "../../assets/profile-480.webp";
import photo800 from "../../assets/profile-800.webp";

const [degree] = education;

const facts = [
  { term: "Currently", detail: `${profile.role}, ${profile.company}` },
  { term: "Experience", detail: `${profile.experience} across three teams` },
  { term: "Education", detail: `MSc, ${degree.school} (${degree.grade} CGPA)` },
  { term: "Based in", detail: profile.location },
];

export function About() {
  return (
    <Section id="about" title="About" intro="Who I am and what I work on.">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-12">
        <div className="max-w-prose space-y-5 text-[1.1rem] leading-[1.7]">
          {profile.about.map((paragraph, i) => (
            <Reveal as="p" key={paragraph.slice(0, 24)} index={i}>
              {paragraph}
            </Reveal>
          ))}
        </div>

        <Reveal variant="mask" className="order-first md:order-none">
        <img
          src={photo480}
          srcSet={`${photo480} 480w, ${photo800} 800w`}
          sizes="(min-width: 768px) 15rem, 60vw"
          width="480"
          height="600"
          loading="lazy"
          decoding="async"
          alt="Senjeev smiling, wearing a white t-shirt"
          className="aspect-[4/5] w-48 rounded-xl object-cover sm:w-56 md:w-full"
        />
        </Reveal>
      </div>

      <dl className="mt-12 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
        {facts.map(({ term, detail }, i) => (
          <Reveal key={term} index={i} variant="scale-in" className="bg-paper px-5 py-4">
            <dt className="text-sm text-muted">{term}</dt>
            <dd className="mt-1 font-medium">{detail}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
