/** Star trail maths, kept free of the DOM so it can be tested. */
export const TRAIL = { life: 650, max: 40, spacing: 22, burst: 6, scrollPause: 150 };

const between = (min, max, random) => min + random() * (max - min);

/** One star left behind the pointer, drifting down and to the side. */
export function trailStar(x, y, now, random = Math.random) {
  return {
    x: x + between(6, 14, random),
    y: y + between(10, 18, random),
    dx: between(-9, 9, random),
    dy: between(8, 22, random),
    size: between(5, 11, random),
    turn: between(0, 1.6, random),
    tone: random() < 0.67 ? "strong" : "soft",
    born: now,
  };
}

/** A ring of stars thrown outward from a click. */
export function burstStars(x, y, now, random = Math.random) {
  return Array.from({ length: TRAIL.burst }, (_, i) => {
    const angle = (i / TRAIL.burst) * Math.PI * 2 + between(0, 0.5, random);
    const distance = between(18, 36, random);
    return {
      ...trailStar(x, y, now, random),
      x,
      y,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
    };
  });
}

/** Where a star is at time `now`, or null once it has faded. */
export function starAt(star, now) {
  // A frame's timestamp can be slightly older than the event that made the star.
  const progress = Math.max(0, (now - star.born) / TRAIL.life);
  if (progress >= 1) return null;
  const eased = 1 - (1 - progress) ** 3;
  return {
    x: star.x + star.dx * eased,
    y: star.y + star.dy * eased,
    radius: star.size * Math.sin(Math.PI * (progress * 0.8 + 0.2)),
    rotation: star.turn + eased * 1.2,
    opacity: 1 - progress ** 2,
  };
}
