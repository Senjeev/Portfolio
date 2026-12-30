import { useEffect, useRef } from "react";
import { queries } from "./tokens";
import { TRAIL, burstStars, starAt, trailStar } from "./trail";
import { useMediaQuery } from "./useMediaQuery";

const QUIET = "input, textarea, dialog";

function drawStar(context, { x, y, radius, rotation, opacity }, colour) {
  context.globalAlpha = opacity;
  context.fillStyle = colour;
  context.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const reach = i % 2 ? radius * 0.3 : radius;
    const angle = rotation + (i * Math.PI) / 4;
    context.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach);
  }
  context.fill();
}

/**
 * Small stars that follow the mouse and burst on click, in the theme's greens.
 * Mouse only: off for touch, for reduced motion, while scrolling, and over form
 * fields and the project dialog. The native cursor stays. One canvas, and no
 * frames are requested while nothing is moving.
 */
export function CursorTrail() {
  const finePointer = useMediaQuery(queries.finePointer);
  const reduced = useMediaQuery(queries.reducedMotion);
  const enabled = finePointer && !reduced;
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = enabled ? canvas?.getContext("2d") : null;
    if (!context) return undefined;

    let stars = [];
    let frame = 0;
    let last = null;
    let scrolledAt = -Infinity;
    let colours = {};

    const readColours = () => {
      const styles = getComputedStyle(document.documentElement);
      colours = {
        strong: `rgb(${styles.getPropertyValue("--accent")})`,
        soft: `rgb(${styles.getPropertyValue("--plate")})`,
      };
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const tick = (now) => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      stars = stars.filter((star) => {
        const state = starAt(star, now);
        if (state) drawStar(context, state, colours[star.tone]);
        return state;
      });
      frame = stars.length ? requestAnimationFrame(tick) : 0;
    };
    const add = (more) => {
      stars = [...stars, ...more].slice(-TRAIL.max);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const allowed = (event) =>
      event.pointerType === "mouse" &&
      performance.now() - scrolledAt >= TRAIL.scrollPause &&
      !event.target.closest?.(QUIET);

    const onMove = (event) => {
      if (!allowed(event)) return;
      const { clientX: x, clientY: y } = event;
      if (last && Math.hypot(x - last.x, y - last.y) < TRAIL.spacing) return;
      last = { x, y };
      add([trailStar(x, y, performance.now())]);
    };
    const onDown = (event) => {
      if (allowed(event)) add(burstStars(event.clientX, event.clientY, performance.now()));
    };
    const onScroll = () => {
      scrolledAt = performance.now();
      if (!stars.length) return;
      // Stars sit at fixed screen positions, so they would slide over the page.
      stars = [];
      cancelAnimationFrame(frame);
      frame = 0;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    const themeObserver = new MutationObserver(readColours);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    readColours();
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={canvasRef} aria-hidden="true" className="cursor-trail" />;
}
