import { useRef } from "react";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";
import { profile } from "../../data/profile";
import { Magnetic } from "../../motion/Magnetic";
import { SplitText } from "../../motion/SplitText";
import { HeroPortrait } from "./HeroPortrait";

export function Hero() {
  const heroRef = useRef(null);

  return (
    <section ref={heroRef} id="top" aria-label="Introduction" className="hero pb-[var(--section-y)] pt-24 md:pt-32">
      <div className="page-x grid items-center gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:gap-16">
        <HeroPortrait hostRef={heroRef} className="order-1 md:order-2" />

        <div className="hero-copy order-2 md:order-1">
          <SplitText as="h1" text={profile.name} by="char" trigger="load" startDelay={150} stagger={28} className="t-display whitespace-nowrap" />

          <SplitText
            as="p"
            text={`${profile.role} at ${profile.company}.`}
            by="word"
            trigger="load"
            startDelay={420}
            stagger={30}
            className="t-h3 mt-6 block max-w-xl"
          />

          <p className="hero-in t-lead mt-4 max-w-[34rem] text-muted" style={{ "--d": "540ms" }}>
            {profile.summary}
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ "--d": "640ms" }}>
            <Magnetic href="#projects" className="btn-primary">
              View projects <FiArrowRight aria-hidden="true" className="nudge" />
            </Magnetic>
            <Magnetic href={profile.resume} download className="btn-quiet">
              <FiDownload aria-hidden="true" /> Download resume
            </Magnetic>
          </div>

          <div
            className="hero-in t-small mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted"
            style={{ "--d": "720ms" }}
          >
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
      </div>
    </section>
  );
}
