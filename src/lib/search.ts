import type { BibleBook, Testament } from "@/data/bible-books";
import type { BookText } from "@/lib/bible";

export interface LoadedBook {
  book: BibleBook;
  text: BookText;
}

export interface SearchHit {
  book: BibleBook;
  chapter: number;
  verse: number;
  text: string;
}

export type SearchScope = "all" | Testament;

function escapeRegExp(value: string): string {
  return value.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Turns what the reader typed into whole-word matchers.
 * Plain words must all appear in the verse; "quoted words" must appear together;
 * a trailing * matches any ending (lov* finds love, loved, loveth).
 */
export function buildMatchers(query: string): RegExp[] {
  const parts = query.match(/"[^"]+"|\S+/g) ?? [];
  const matchers: RegExp[] = [];
  for (const part of parts) {
    const cleaned = part.replace(/"/g, "").trim();
    if (!/[A-Za-z0-9]/.test(cleaned)) continue;
    const pattern = cleaned
      .split(/\s+/)
      .map((word) => escapeRegExp(word).replace(/\*/g, "\\w*"))
      .join("\\W+");
    matchers.push(new RegExp(`(?<![A-Za-z0-9])${pattern}(?![A-Za-z0-9])`, "i"));
  }
  return matchers;
}

export function searchBible(
  books: LoadedBook[],
  matchers: RegExp[],
  scope: SearchScope = "all",
): SearchHit[] {
  if (matchers.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const { book, text } of books) {
    if (scope !== "all" && book.testament !== scope) continue;
    text.forEach((chapter, c) => {
      chapter.forEach((verse, v) => {
        if (matchers.every((m) => m.test(verse))) {
          hits.push({ book, chapter: c + 1, verse: v + 1, text: verse });
        }
      });
    });
  }
  return hits;
}

/** Splits a verse into plain and matched pieces, for highlighting. */
export function highlightParts(
  text: string,
  matchers: RegExp[],
): { text: string; match: boolean }[] {
  if (matchers.length === 0) return [{ text, match: false }];
  const combined = new RegExp(matchers.map((m) => `(?:${m.source})`).join("|"), "gi");
  const parts: { text: string; match: boolean }[] = [];
  let last = 0;
  for (const found of text.matchAll(combined)) {
    const start = found.index;
    if (found[0].length === 0) continue;
    if (start > last) parts.push({ text: text.slice(last, start), match: false });
    parts.push({ text: found[0], match: true });
    last = start + found[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), match: false });
  return parts;
}
