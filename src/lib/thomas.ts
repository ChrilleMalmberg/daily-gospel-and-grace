import { queryOptions } from "@tanstack/react-query";

export interface ThomasText {
  translator: string;
  source: string;
  license: string;
  prologue: string[];
  sayings: { number: number; title: string; paragraphs: string[] }[];
  notes: string[];
}

// Keep this non-canonical text out of the Bible and the server bundle.
export const thomasQuery = queryOptions({
  queryKey: ["thomas"],
  queryFn: async (): Promise<ThomasText> => {
    const response = await fetch("/thomas.json");
    if (!response.ok) throw new Error("Could not load the Gospel of Thomas");
    return (await response.json()) as ThomasText;
  },
  staleTime: Infinity,
  gcTime: Infinity,
});