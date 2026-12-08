import { queryOptions } from "@tanstack/react-query";

import { BIBLE_BOOKS, type BibleBook } from "@/data/bible-books";

/** One book: chapters, each a list of verse texts. */
export type BookText = string[][];

export interface BibleRef {
  book: BibleBook;
  chapter: number;
  /** First and last verse, or null for the whole chapter. */
  from: number | null;
  to: number | null;
}

export interface Verse {
  number: number;
  text: string;
}

const ALIASES: Record<string, string> = {
  psalm: "psalms",
  "song of songs": "song of solomon",
  revelations: "revelation",
};

export function findBook(name: string): BibleBook | undefined {
  const key = name.trim().toLowerCase().replace(/\s+/g, " ");
  const wanted = ALIASES[key] ?? key;
  return BIBLE_BOOKS.find((b) => b.name.toLowerCase() === wanted || b.id === wanted);
}

/** Reads references such as "John 3", "John 3:16" and "1 John 4:7-8". */
export function parseRef(input: string): BibleRef | null {
  const m = /^(.+?)\s+(\d+)(?:\s*:\s*(\d+)(?:\s*-\s*(\d+))?)?$/.exec(input.trim());
  if (!m) return null;
  const book = findBook(m[1] ?? "");
  if (!book) return null;
  const chapter = Number(m[2]);
  if (chapter < 1 || chapter > book.chapters) return null;
  const from = m[3] ? Number(m[3]) : null;
  const to = m[4] ? Number(m[4]) : from;
  if (from !== null && to !== null && (from < 1 || to < from)) return null;
  return { book, chapter, from, to };
}

export function formatRef(ref: BibleRef): string {
  const base = `${ref.book.name} ${ref.chapter}`;
  if (ref.from === null) return base;
  return ref.to !== null && ref.to !== ref.from
    ? `${base}:${ref.from}-${ref.to}`
    : `${base}:${ref.from}`;
}

export function versesOf(text: BookText, ref: BibleRef): Verse[] {
  const chapter = text[ref.chapter - 1] ?? [];
  const from = ref.from ?? 1;
  const to = ref.to ?? chapter.length;
  return chapter
    .map((verse, i) => ({ number: i + 1, text: verse }))
    .filter((v) => v.number >= from && v.number <= to);
}

// Bible text is static files under public/bible, fetched by the browser and kept for the session.
export const bookQuery = (bookId: string) =>
  queryOptions({
    queryKey: ["bible", bookId],
    queryFn: async (): Promise<BookText> => {
      const res = await fetch(`/bible/${bookId}.json`);
      if (!res.ok) throw new Error(`Could not load ${bookId}`);
      return (await res.json()) as BookText;
    },
    staleTime: Infinity,
    gcTime: Infinity,
  });
