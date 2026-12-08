import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search as SearchIcon } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";

import { PageHeading } from "@/components/AppShell";
import { BIBLE_BOOKS } from "@/data/bible-books";
import { bookQuery, formatRef, parseRef } from "@/lib/bible";
import {
  buildMatchers,
  highlightParts,
  searchBible,
  type LoadedBook,
  type SearchScope,
} from "@/lib/search";
import { cn } from "@/lib/utils";

const SCOPES: { value: SearchScope; label: string }[] = [
  { value: "all", label: "Whole Bible" },
  { value: "old", label: "Old Testament" },
  { value: "new", label: "New Testament" },
];
const PAGE = 100;

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string; in?: "old" | "new" } => {
    const q = search["q"];
    const scope = search["in"];
    return {
      ...(typeof q === "string" && q !== "" ? { q } : {}),
      ...(scope === "old" || scope === "new" ? { in: scope } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Search the King James Bible — My Faith" },
      {
        name: "description",
        content:
          "Search every verse of the King James Bible by word or phrase, or jump straight to a reference such as John 3:16.",
      },
      { property: "og:title", content: "Search the King James Bible — My Faith" },
      {
        property: "og:description",
        content: "Find any word, phrase or reference in the King James Bible.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const query = search.q ?? "";
  const scope: SearchScope = search.in ?? "all";
  const [shown, setShown] = useState(PAGE);

  const hasQuery = query.trim().length >= 2;
  const reference = parseRef(query);

  // The whole Bible is fetched once, book by book, the first time the reader searches.
  const bible = useQuery({
    queryKey: ["bible-all"],
    queryFn: (): Promise<LoadedBook[]> =>
      Promise.all(
        BIBLE_BOOKS.map(async (book) => ({
          book,
          text: await queryClient.fetchQuery(bookQuery(book.id)),
        })),
      ),
    enabled: hasQuery,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const deferredQuery = useDeferredValue(query);
  const matchers = useMemo(
    () => (deferredQuery.trim().length >= 2 ? buildMatchers(deferredQuery) : []),
    [deferredQuery],
  );
  const hits = useMemo(
    () => (bible.data ? searchBible(bible.data, matchers, scope) : []),
    [bible.data, matchers, scope],
  );

  const setQuery = (value: string) => {
    setShown(PAGE);
    void navigate({
      to: ".",
      search: (prev) => {
        const { q: _q, ...rest } = prev;
        return value === "" ? rest : { ...rest, q: value };
      },
      replace: true,
    });
  };
  const setScope = (value: SearchScope) => {
    setShown(PAGE);
    void navigate({
      to: ".",
      search: (prev) => {
        const { in: _in, ...rest } = prev;
        return value === "all" ? rest : { ...rest, in: value };
      },
      replace: true,
    });
  };

  return (
    <>
      <PageHeading
        eyebrow="King James Version"
        title="Search the Scriptures"
        lede="Type words, a “quoted phrase”, or a reference such as John 3:16. Add * for any ending: lov* finds love, loved and loveth."
      />

      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="bible-search" className="sr-only">
          Search the Bible
        </label>
        <div className="relative">
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="bible-search"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="faith hope charity"
            className="w-full rounded-md border border-input bg-card py-4 pr-4 pl-12 text-xl placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          />
        </div>
        <div role="group" aria-label="Search in" className="mt-4 flex flex-wrap gap-2">
          {SCOPES.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={scope === option.value}
              onClick={() => setScope(option.value)}
              className={cn(
                "label-caps rounded-md border px-3 py-2 transition-colors",
                scope === option.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:bg-accent",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </form>

      {reference && (
        <Link
          to="/bible/$book/$chapter"
          params={{ book: reference.book.id, chapter: String(reference.chapter) }}
          {...(reference.from !== null ? { hash: `v${reference.from}` } : {})}
          className="mt-8 block rounded-md border border-gold-soft bg-card px-5 py-4 hover:border-primary"
        >
          <span className="label-caps text-muted-foreground">Go to</span>
          <span className="mt-1 block font-display text-3xl font-semibold text-primary">
            {formatRef(reference)}
          </span>
        </Link>
      )}

      <section className="mt-8" aria-live="polite">
        {!hasQuery && (
          <p className="text-muted-foreground italic">
            Search the scriptures; for in them ye think ye have eternal life: and they are they
            which testify of me. — John 5:39
          </p>
        )}
        {hasQuery && bible.isPending && <p className="text-muted-foreground">Opening the Bible…</p>}
        {hasQuery && bible.isError && (
          <div>
            <p className="text-muted-foreground">The Bible text could not be loaded.</p>
            <button
              type="button"
              onClick={() => void bible.refetch()}
              className="label-caps mt-3 rounded-md bg-primary px-4 py-3 text-primary-foreground"
            >
              Try again
            </button>
          </div>
        )}
        {hasQuery && bible.data && (
          <>
            <p className="label-caps text-muted-foreground" data-testid="result-count">
              {hits.length === 0
                ? "No verses found"
                : `${hits.length.toLocaleString("en-GB")} ${hits.length === 1 ? "verse" : "verses"} found`}
            </p>
            <ol className="mt-4 border-t border-border">
              {hits.slice(0, shown).map((hit) => (
                <li key={`${hit.book.id}-${hit.chapter}-${hit.verse}`} className="border-b border-border">
                  <Link
                    to="/bible/$book/$chapter"
                    params={{ book: hit.book.id, chapter: String(hit.chapter) }}
                    hash={`v${hit.verse}`}
                    className="block py-4 hover:bg-accent/40"
                  >
                    <span className="label-caps text-primary">
                      {hit.book.name} {hit.chapter}:{hit.verse}
                    </span>
                    <span className="mt-1 block">
                      {highlightParts(hit.text, matchers).map((part, i) =>
                        part.match ? (
                          <mark key={i} className="rounded-xs bg-highlight px-0.5 text-foreground">
                            {part.text}
                          </mark>
                        ) : (
                          <span key={i}>{part.text}</span>
                        ),
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            {hits.length > shown && (
              <button
                type="button"
                onClick={() => setShown((n) => n + PAGE)}
                className="label-caps mt-6 rounded-md border border-primary px-4 py-3 text-primary hover:bg-accent"
              >
                Show more verses
              </button>
            )}
          </>
        )}
      </section>
    </>
  );
}
