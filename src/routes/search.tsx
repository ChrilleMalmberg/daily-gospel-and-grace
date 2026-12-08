import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search as SearchIcon, RotateCcw } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { BIBLE_BOOKS } from "@/data/bible-books";
import { bookQuery, formatRef, parseRef } from "@/lib/bible";
import { enochQuery } from "@/lib/enoch";
import { thomasQuery } from "@/lib/thomas";
import { buildMatchers, highlightParts, type LoadedBook } from "@/lib/search";
import { searchWritings, type PassageHit, type WritingsScope } from "@/lib/writings-search";

const SCOPES: { value: WritingsScope; label: string }[] = [
  { value: "all", label: "All writings" },
  { value: "kjv", label: "KJV Bible" },
  { value: "old", label: "Old Testament" },
  { value: "new", label: "New Testament" },
  { value: "enoch", label: "Enoch" },
  { value: "thomas", label: "Thomas" },
];
const PAGE = 100;

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string; in?: WritingsScope } => {
    const q = search["q"];
    const scope = SCOPES.find((option) => option.value === search["in"])?.value;
    return {
      ...(typeof q === "string" && q !== "" ? { q } : {}),
      ...(scope && scope !== "all" ? { in: scope } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Search KJV, Enoch & Thomas — My Faith" },
      { name: "description", content: "Find passages by word, phrase or saying in the King James Bible, Book of Enoch and Mark M. Mattison’s Gospel of Thomas, with clearly labeled sources." },
      { property: "og:title", content: "Search KJV, Enoch & Thomas — My Faith" },
      { property: "og:description", content: "Search the KJV Bible, Enoch and Thomas by phrase or saying, and open the matching passage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function HitLink({ hit, children }: { hit: PassageHit; children: React.ReactNode }) {
  const className = "block py-4 hover:bg-accent/40";
  if (hit.source === "kjv") return <Link to="/bible/$book/$chapter" params={{ book: hit.book.id, chapter: String(hit.chapter) }} hash={`v${hit.verse}`} className={className}>{children}</Link>;
  if (hit.source === "enoch") return <Link to="/enoch/$chapter" params={{ chapter: String(hit.chapter) }} hash={`v${hit.verse}`} className={className}>{children}</Link>;
  return <Link to="/enoch/thomas" hash={hit.saying === 0 ? "prologue" : `saying-${hit.saying}`} className={className}>{children}</Link>;
}

function SearchPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const query = search.q ?? "";
  const scope = search.in ?? "all";
  const [shown, setShown] = useState(PAGE);
  const hasQuery = query.trim().length >= 2;
  const includeBible = ["all", "kjv", "old", "new"].includes(scope);
  const includeEnoch = scope === "all" || scope === "enoch";
  const includeThomas = scope === "all" || scope === "thomas";
  const reference = includeBible ? parseRef(query) : null;

  const bible = useQuery({
    queryKey: ["bible-all"],
    queryFn: (): Promise<LoadedBook[]> => Promise.all(BIBLE_BOOKS.map(async (book) => ({ book, text: await queryClient.fetchQuery(bookQuery(book.id)) }))),
    enabled: hasQuery && includeBible,
    staleTime: Infinity,
    gcTime: Infinity,
  });
  const enoch = useQuery({ ...enochQuery, enabled: hasQuery && includeEnoch });
  const thomas = useQuery({ ...thomasQuery, enabled: hasQuery && includeThomas });
  const deferredQuery = useDeferredValue(query);
  const matchers = useMemo(() => deferredQuery.trim().length >= 2 ? buildMatchers(deferredQuery) : [], [deferredQuery]);
  const hits = useMemo(() => searchWritings(bible.data ?? [], enoch.data, thomas.data, matchers, scope, deferredQuery), [bible.data, enoch.data, thomas.data, matchers, scope, deferredQuery]);
  const sources = [
    { label: "KJV Bible", included: includeBible, result: bible },
    { label: "Enoch", included: includeEnoch, result: enoch },
    { label: "Thomas", included: includeThomas, result: thomas },
  ];
  const loading = hasQuery && sources.some((source) => source.included && source.result.isPending);
  const failed = sources.filter((source) => source.included && source.result.isError);
  const hasData = sources.some((source) => source.included && source.result.data);

  const setQuery = (value: string) => {
    setShown(PAGE);
    void navigate({ to: ".", search: (prev) => {
      const { q: _q, ...rest } = prev;
      return value === "" ? rest : { ...rest, q: value };
    }, replace: true });
  };
  const setScope = (value: WritingsScope) => {
    setShown(PAGE);
    void navigate({ to: ".", search: (prev) => {
      const { in: _in, ...rest } = prev;
      return value === "all" ? rest : { ...rest, in: value };
    }, replace: true });
  };

  return (
    <>
      <PageHeading eyebrow="KJV Bible · Enoch · Thomas" title="Search the writings" />
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="writings-search" className="sr-only">Search all writings</label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input id="writings-search" type="search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={'"kingdom of heaven" or Thomas 114'} className="w-full rounded-md border border-input bg-card py-4 pr-4 pl-12 text-xl placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden" />
        </div>
        <div role="group" aria-label="Search in" className="mt-4 flex flex-wrap gap-2">
          {SCOPES.map((option) => <Button key={option.value} type="button" variant={scope === option.value ? "default" : "outline"} aria-pressed={scope === option.value} onClick={() => setScope(option.value)}>{option.label}</Button>)}
        </div>
      </form>
      {reference && <Link to="/bible/$book/$chapter" params={{ book: reference.book.id, chapter: String(reference.chapter) }} {...(reference.from !== null ? { hash: `v${reference.from}` } : {})} className="mt-8 block rounded-md border border-gold-soft bg-card px-5 py-4 hover:border-primary">
        <span className="label-caps text-muted-foreground">Go to · KJV Bible</span>
        <span className="mt-1 block font-display text-3xl font-semibold text-primary">{formatRef(reference)}</span>
      </Link>}
      <section className="mt-8" aria-live="polite" aria-busy={loading}>
        {!hasQuery && <p className="text-muted-foreground italic">Search the scriptures; for in them ye think ye have eternal life: and they are they which testify of me. — John 5:39</p>}
        {loading && <p className="text-muted-foreground">Opening the writings…</p>}
        {hasQuery && failed.map((source) => <div key={source.label} role="alert" className="mb-4">
          <p className="text-muted-foreground">{source.label} could not be loaded. {hasData ? "Results from other available writings are shown below." : ""}</p>
          <Button variant="outline" className="mt-3" onClick={() => void source.result.refetch()}><RotateCcw aria-hidden="true" /> Retry {source.label}</Button>
        </div>)}
        {hasQuery && hasData && <>
          <p className="label-caps text-muted-foreground" data-testid="result-count">{hits.length.toLocaleString("en-GB")} {hits.length === 1 ? "passage" : "passages"} found{loading || failed.length ? " · partial results" : ""}</p>
          <ol className="mt-4 border-t border-border">
            {hits.slice(0, shown).map((hit) => <li key={hit.source === "thomas" ? `thomas-${hit.saying}` : `${hit.source}-${hit.source === "kjv" ? hit.book.id : "enoch"}-${hit.chapter}-${hit.verse}`} className="border-b border-border">
              <HitLink hit={hit}>
                <span className="label-caps block text-muted-foreground">{hit.source === "kjv" ? "KJV Bible" : hit.source === "enoch" ? "Enoch · R. H. Charles · non-canonical" : "Thomas · Mark M. Mattison · non-canonical"}</span>
                <span className="mt-1 block text-primary">{hit.source === "kjv" ? `${hit.book.name} ${hit.chapter}:${hit.verse}` : hit.source === "enoch" ? `Enoch ${hit.chapter}:${hit.verse}` : hit.saying === 0 ? "Thomas · Prologue" : `Thomas · Saying ${hit.saying}: ${hit.title}`}</span>
                <span className="mt-1 block whitespace-pre-line">{highlightParts(hit.text, matchers).map((part, i) => part.match ? <mark key={i} className="rounded-xs bg-highlight px-0.5 text-foreground">{part.text}</mark> : <span key={i}>{part.text}</span>)}</span>
              </HitLink>
            </li>)}
          </ol>
          {hits.length > shown && <Button variant="outline" className="mt-6" onClick={() => setShown((number) => number + PAGE)}>Show more passages</Button>}
        </>}
      </section>
    </>
  );
}
