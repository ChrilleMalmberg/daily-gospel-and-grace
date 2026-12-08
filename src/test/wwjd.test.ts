import { describe, expect, it } from "vitest";

import { WWJD, WWJD_CATEGORIES } from "@/data/wwjd";
import { parseRef } from "@/lib/bible";

const GOSPELS = ["Matthew", "Mark", "Luke", "John"];

describe("What Would Jesus Do answers", () => {
  it("covers the 52 questions in five groups, with twelve under relationships", () => {
    expect(WWJD).toHaveLength(52);
    expect(new Set(WWJD.map((e) => e.id)).size).toBe(52);
    expect(WWJD_CATEGORIES).toHaveLength(5);
    for (const category of WWJD_CATEGORIES) {
      const expected = category.id === "relationships" ? 12 : 10;
      expect(WWJD.filter((e) => e.category === category.id)).toHaveLength(expected);
    }
  });

  it("rests every answer on real passages from the four Gospels only", () => {
    for (const entry of WWJD) {
      expect(entry.refs.length, entry.id).toBeGreaterThanOrEqual(3);
      for (const refText of entry.refs) {
        const ref = parseRef(refText);
        expect(ref, refText).not.toBeNull();
        expect(GOSPELS, refText).toContain(ref?.book.name);
      }
    }
  });
});
