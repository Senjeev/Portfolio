import { describe, expect, it } from "vitest";
import { TRAIL, burstStars, starAt, trailStar } from "./trail";

const half = () => 0.5;

describe("cursor trail", () => {
  it("starts a star near the pointer, moves it, then ends it", () => {
    const star = trailStar(100, 200, 1000, half);
    const start = starAt(star, 1000);
    const middle = starAt(star, 1000 + TRAIL.life / 2);

    expect(start).toMatchObject({ x: 110, y: 214, opacity: 1 });
    expect(middle.y).toBeGreaterThan(start.y);
    expect(middle.opacity).toBeLessThan(1);
    expect(starAt(star, 1000 + TRAIL.life)).toBeNull();
  });

  it("never draws a negative size, even when a frame is older than the star", () => {
    const star = trailStar(0, 0, 1000, half);
    for (let now = 990; now < 1000 + TRAIL.life; now += 10) {
      expect(starAt(star, now).radius).toBeGreaterThan(0);
    }
  });

  it("throws a click burst outward from the pointer in every direction", () => {
    const stars = burstStars(50, 60, 0, half);
    expect(stars).toHaveLength(TRAIL.burst);
    stars.forEach((star) => {
      expect([star.x, star.y]).toEqual([50, 60]);
      expect(Math.hypot(star.dx, star.dy)).toBeCloseTo(27);
    });
    expect(stars.some((s) => s.dx > 0) && stars.some((s) => s.dx < 0)).toBe(true);
    expect(stars.some((s) => s.dy > 0) && stars.some((s) => s.dy < 0)).toBe(true);
  });
});
