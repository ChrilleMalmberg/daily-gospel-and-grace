import { queryOptions } from "@tanstack/react-query";

/** Chapters of 1 Enoch, each a list of verse texts; poetry keeps its line breaks. */
export type EnochText = string[][];

export const ENOCH_CHAPTERS = 108;

export interface EnochSection {
  numeral: string;
  title: string;
  from: number;
  to: number;
}

// The five books of 1 Enoch as divided in R. H. Charles's edition.
export const ENOCH_SECTIONS: EnochSection[] = [
  { numeral: "I", title: "The Book of the Watchers", from: 1, to: 36 },
  { numeral: "II", title: "The Parables", from: 37, to: 71 },
  { numeral: "III", title: "The Book of the Heavenly Luminaries", from: 72, to: 82 },
  { numeral: "IV", title: "The Dream-Visions", from: 83, to: 90 },
  { numeral: "V", title: "The Epistle of Enoch", from: 91, to: 108 },
];

export function enochSectionOf(chapter: number): EnochSection | undefined {
  return ENOCH_SECTIONS.find((s) => chapter >= s.from && chapter <= s.to);
}

export function parseEnochChapter(value: string): number | null {
  const chapter = Number(value);
  return Number.isInteger(chapter) && chapter >= 1 && chapter <= ENOCH_CHAPTERS ? chapter : null;
}

// Static file public/enoch.json, fetched by the browser and kept for the session.
export const enochQuery = queryOptions({
  queryKey: ["enoch"],
  queryFn: async (): Promise<EnochText> => {
    const res = await fetch("/enoch.json");
    if (!res.ok) throw new Error("Could not load the Book of Enoch");
    return (await res.json()) as EnochText;
  },
  staleTime: Infinity,
  gcTime: Infinity,
});
