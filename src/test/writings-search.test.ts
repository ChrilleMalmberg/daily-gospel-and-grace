import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BIBLE_BOOKS } from "@/data/bible-books";
import type { BookText } from "@/lib/bible";
import type { EnochText } from "@/lib/enoch";
import type { ThomasText } from "@/lib/thomas";
import { buildMatchers } from "@/lib/search";
import { parseSaying, searchWritings } from "@/lib/writings-search";

const books = BIBLE_BOOKS.map((book) => ({ book, text: JSON.parse(readFileSync(`public/bible/${book.id}.json`, "utf8")) as BookText }));
const enoch = JSON.parse(readFileSync("public/enoch.json", "utf8")) as EnochText;
const thomas = JSON.parse(readFileSync("public/thomas.json", "utf8")) as ThomasText;

describe("Shared writings search", () => {
  it("finds a phrase in all three writings with distinct sources", () => {
    const query = '"kingdom"';
    const hits = searchWritings(books, enoch, thomas, buildMatchers(query), "all", query);
    expect(new Set(hits.map((hit) => hit.source))).toEqual(new Set(["kjv", "enoch", "thomas"]));
  });
  it("finds the KJV phrase at John 3:16 without splitting the phrase", () => {
    const query = '"God so loved the world"';
    const hits = searchWritings(books, enoch, thomas, buildMatchers(query), "all", query);
    expect(hits).toEqual(expect.arrayContaining([expect.objectContaining({ source: "kjv", chapter: 3, verse: 16, book: expect.objectContaining({ id: "john" }) })]));
    expect(searchWritings(books, enoch, thomas, buildMatchers('"world so loved"'), "all", '"world so loved"')).toHaveLength(0);
  });
  it("finds Thomas by saying number and by saying title", () => {
    const hits = searchWritings(books, enoch, thomas, buildMatchers("Thomas 114"), "all", "Thomas 114");
    expect(hits).toEqual([expect.objectContaining({ source: "thomas", saying: 114, title: "Peter and Mary" })]);
    expect(searchWritings(books, enoch, thomas, buildMatchers('"True Meaning"'), "thomas", '"True Meaning"')).toEqual([expect.objectContaining({ source: "thomas", saying: 1 })]);
    expect(parseSaying("saying 1")).toBe(1);
    expect(parseSaying("Gospel of Thomas saying 114")).toBe(114);
    expect(parseSaying("Thomas 115")).toBeNull();
    expect(parseSaying("Thomas 0")).toBeNull();
  });
  it("limits each source filter to its chosen writing", () => {
    for (const scope of ["kjv", "enoch", "thomas"] as const) {
      const hits = searchWritings(books, enoch, thomas, buildMatchers("kingdom"), scope, "kingdom");
      expect(hits.length).toBeGreaterThan(0);
      expect(hits.every((hit) => hit.source === scope)).toBe(true);
    }
    for (const scope of ["old", "new"] as const) {
      const hits = searchWritings(books, enoch, thomas, buildMatchers("kingdom"), scope, "kingdom");
      expect(hits.length).toBeGreaterThan(0);
      expect(hits.every((hit) => hit.source === "kjv" && hit.book.testament === scope)).toBe(true);
    }
  });
  it("keeps available results when one source is missing", () => {
    expect(searchWritings([], undefined, thomas, buildMatchers("Thomas 114"), "all", "Thomas 114")).toEqual([expect.objectContaining({ source: "thomas", saying: 114 })]);
  });
});