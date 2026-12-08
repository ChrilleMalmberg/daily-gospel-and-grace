import { describe, expect, it } from "vitest";

import { DAILY_VERSES } from "@/data/daily-verses";
import { parseRef } from "@/lib/bible";
import { dailyVerseRef, dayIndex, easterDate, jesusOnThisDay, toIsoDate } from "@/lib/daily";
import { buildMatchers, searchBible } from "@/lib/search";

describe("daily verse", () => {
  it("is chosen by the day of the year, the same on that date every year", () => {
    expect(dayIndex(new Date(2026, 0, 1))).toBe(0);
    expect(dayIndex(new Date(2026, 11, 31))).toBe(365);
    for (const [month, day] of [
      [2, 1],
      [6, 15],
      [11, 25],
    ] as const) {
      expect(dailyVerseRef(new Date(2027, month, day))).toBe(
        dailyVerseRef(new Date(2028, month, day)),
      );
    }
    expect(dailyVerseRef(new Date(2026, 11, 8))).not.toBe(dailyVerseRef(new Date(2026, 11, 9)));
  });

  it("has a different, real King James reference for each of the 366 dates", () => {
    expect(DAILY_VERSES).toHaveLength(366);
    expect(new Set(DAILY_VERSES).size).toBe(366);
    for (const ref of DAILY_VERSES) expect(parseRef(ref), ref).not.toBeNull();
  });
});

describe("what Jesus did on this date", () => {
  it("finds Easter Day in the Western calendar", () => {
    expect(toIsoDate(easterDate(2024))).toBe("2024-03-31");
    expect(toIsoDate(easterDate(2025))).toBe("2025-04-20");
    expect(toIsoDate(easterDate(2026))).toBe("2026-04-05");
    expect(toIsoDate(easterDate(2027))).toBe("2027-03-28");
  });

  it("shows church-year stories on their dates", () => {
    expect(jesusOnThisDay(new Date(2026, 11, 25))).toMatchObject({
      title: "Jesus is born in Bethlehem",
      occasion: "Christmas Day",
      feast: true,
    });
    expect(jesusOnThisDay(new Date(2026, 3, 3))).toMatchObject({
      title: "Jesus is crucified",
      occasion: "Good Friday",
    });
    expect(jesusOnThisDay(new Date(2027, 2, 28))).toMatchObject({
      title: "Jesus is risen",
      occasion: "Easter Day",
    });
  });

  it("walks through the Gospels in order on every other day", () => {
    const first = jesusOnThisDay(new Date(2026, 0, 7));
    const last = jesusOnThisDay(new Date(2026, 11, 20));
    expect(first.feast).toBe(false);
    expect(first.title).toBe("John the Baptist prepares the way");
    expect(last.title).toBe("Jesus ascends into heaven");
    for (let d = 0; d < 366; d++) {
      const event = jesusOnThisDay(new Date(2028, 0, 1 + d));
      expect(parseRef(event.ref), event.ref).not.toBeNull();
    }
  });
});

describe("Bible search", () => {
  const john = parseRef("John 3:16");
  const books = john
    ? [
        {
          book: john.book,
          text: [["For God so loved the world.", "Beloved, let us love one another."]],
        },
      ]
    : [];

  it("matches whole words, every word, and * endings", () => {
    expect(searchBible(books, buildMatchers("love"))).toHaveLength(1);
    expect(searchBible(books, buildMatchers("lov*"))).toHaveLength(2);
    expect(searchBible(books, buildMatchers("god world"))).toHaveLength(1);
    expect(searchBible(books, buildMatchers('"loved the world"'))).toHaveLength(1);
    expect(searchBible(books, buildMatchers('"world loved"'))).toHaveLength(0);
    expect(searchBible(books, buildMatchers("love"), "old")).toHaveLength(0);
  });
});
