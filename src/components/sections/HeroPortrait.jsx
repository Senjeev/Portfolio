import { useRef } from "react";
import { useMagnetic } from "../../motion/useMagnetic";

const sizes = "(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 78vw";

/**
 * The real portrait in an arch-topped frame over an offset sage plate.
 * The plate follows the pointer slightly (fine pointers) and drifts on scroll.
 * Source images are public/img/portrait-{480,800,1200}.{avif,webp}.
 */
export function HeroPortrait({ hostRef, className = "" }) {
  const plateRef = useRef(null);
  useMagnetic(hostRef, { mode: "parallax", max: 8, target: plateRef });

  return (
    <div className={`hero-art ${className}`}>
      <div className="hero-outline" aria-hidden="true" />
      <div className="hero-plate-scroll" aria-hidden="true">
        <div ref={plateRef} className="hero-plate" />
      </div>
      <div className="hero-frame">
        <div className="hero-photo">
          <picture>
            <source
              type="image/avif"
              srcSet="/img/portrait-480.avif 480w, /img/portrait-800.avif 800w, /img/portrait-1200.avif 1200w"
              sizes={sizes}
            />
            <source
              type="image/webp"
              srcSet="/img/portrait-480.webp 480w, /img/portrait-800.webp 800w, /img/portrait-1200.webp 1200w"
              sizes={sizes}
            />
            <img
              src="/img/portrait-800.webp"
              width="800"
              height="1000"
              sizes={sizes}
              fetchPriority="high"
              decoding="async"
              alt="Senjeev G smiling, in a white t-shirt"
              className="hero-img"
            />
          </picture>
        </div>
      </div>
    </div>
  );
}
