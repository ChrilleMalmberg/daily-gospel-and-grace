import type { EnochText } from "@/lib/enoch";
import { searchBible, type LoadedBook, type SearchHit } from "@/lib/search";
import type { ThomasText } from "@/lib/thomas";

export type WritingsScope = "all" | "kjv" | "old" | "new" | "enoch" | "thomas";
export type PassageHit =
  | ({ source: "kjv" } & SearchHit)
  | { source: "enoch"; chapter: number; verse: number; text: string }
  | { source: "thomas"; saying: number; title: string; text: string };

export function parseSaying(query: string): number | null {
  const match = /^(?:(?:gospel\s+of\s+)?thomas\s+(?:saying\s+)?|saying\s+)(\d+)$/i.exec(query.trim());
  const number = Number(match?.[1]);
  return Number.isInteger(number) && number >= 1 && number <= 114 ? number : null;
}

export function searchWritings(
  books: LoadedBook[], enoch: EnochText | undefined, thomas: ThomasText | undefined,
  matchers: RegExp[], scope: WritingsScope, query: string,
): PassageHit[] {
  const hits: PassageHit[] = [];
  if (scope === "all" || scope === "kjv" || scope === "old" || scope === "new") {
    hits.push(...searchBible(books, matchers, scope === "old" || scope === "new" ? scope : "all").map((hit) => ({ ...hit, source: "kjv" as const })));
  }
  if (matchers.length && (scope === "all" || scope === "enoch")) {
    enoch?.forEach((chapter, c) => chapter.forEach((text, v) => {
      if (matchers.every((matcher) => matcher.test(text))) hits.push({ source: "enoch", chapter: c + 1, verse: v + 1, text });
    }));
  }
  if (scope === "all" || scope === "thomas") {
    const sayingNumber = parseSaying(query);
    for (const saying of thomas?.sayings ?? []) {
      const text = saying.paragraphs.join("\n\n");
      if (sayingNumber === saying.number || (sayingNumber === null && matchers.length > 0 && matchers.every((matcher) => matcher.test(`${saying.title}\n${text}`)))) {
        hits.push({ source: "thomas", saying: saying.number, title: saying.title, text });
      }
    }
    if (parseSaying(query) === null && matchers.length > 0) {
      const text = thomas?.prologue.join("\n\n") ?? "";
      if (text && matchers.every((matcher) => matcher.test(text))) hits.push({ source: "thomas", saying: 0, title: "Prologue", text });
    }
  }
  return hits;
}