import { FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";
import { profile } from "../../data/profile";
import { VaultSketch } from "./VaultSketch";

const rise = (delay) => ({ animationDelay: `${delay}ms` });

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="pb-20 pt-28 sm:pt-36 lg:pb-28">
      <div className="page-x grid items-end gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12">
        <div>
          <h1 className="display animate-rise text-[clamp(4.25rem,15vw,12rem)]">{profile.name}</h1>
          <p
            className="heading mt-6 max-w-xl animate-rise text-[clamp(1.5rem,3.4vw,2.1rem)] font-semibold"
            style={rise(120)}
          >
            {profile.role} at {profile.company}.
          </p>
          <p className="mt-4 max-w-prose animate-rise text-[1.125rem] text-muted" style={rise(200)}>
            {profile.summary}
          </p>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-3" style={rise(280)}>
            <a href="#projects" className="btn-primary">
              View projects
            </a>
            <a href={profile.resume} download className="btn-quiet">
              Download resume
            </a>
          </div>

          <div className="mt-8 flex animate-rise flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem] text-muted" style={rise(340)}>
            <span className="flex items-center gap-1.5">
              <FiMapPin aria-hidden="true" />
              {profile.location}
            </span>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="link flex items-center gap-1.5">
              <FiGithub aria-hidden="true" />
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="link flex items-center gap-1.5">
              <FiLinkedin aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="flex animate-rise justify-center lg:justify-end" style={rise(360)}>
          <VaultSketch />
        </div>
      </div>
    </section>
  );
}
