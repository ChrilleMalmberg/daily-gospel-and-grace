import { readFileSync } from "node:fs";
import { describe, expect, it, vi, afterEach } from "vitest";

import { thomasQuery, type ThomasText } from "@/lib/thomas";

const text = JSON.parse(readFileSync("public/thomas.json", "utf8")) as ThomasText;

afterEach(() => vi.unstubAllGlobals());

describe("Mattison’s Gospel of Thomas", () => {
  it("contains the complete prologue and 114 consecutive sayings", () => {
    expect(text.translator).toBe("Mark M. Mattison");
    expect(text.license).toBe("Public domain");
    expect(text.prologue).toEqual(["These are the hidden sayings that the living Jesus spoke and Didymos Judas Thomas wrote down."]);
    expect(text.sayings.map((saying) => saying.number)).toEqual(Array.from({ length: 114 }, (_, i) => i + 1));
    for (const saying of text.sayings) {
      expect(saying.paragraphs.length).toBeGreaterThan(0);
      expect(saying.paragraphs.every((paragraph) => paragraph.trim().length > 0)).toBe(true);
    }
    expect(text.sayings.at(-1)?.paragraphs).toHaveLength(2);
    expect(text.notes).toHaveLength(6);
  });

  it("fetches the separate public text file", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(text)));
    vi.stubGlobal("fetch", fetchMock);
    const queryFn = thomasQuery.queryFn;
    if (typeof queryFn !== "function") throw new Error("Missing query function");
    const result = await queryFn({} as Parameters<typeof queryFn>[0]);
    expect(fetchMock).toHaveBeenCalledWith("/thomas.json");
    expect(result).toEqual(text);
  });
});