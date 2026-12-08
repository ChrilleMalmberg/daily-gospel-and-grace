import { useQuery } from "@tanstack/react-query";
import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { ENOCH_CHAPTERS, enochQuery, enochSectionOf, parseEnochChapter } from "@/lib/enoch";

export const Route = createFileRoute("/enoch/$chapter")({
  loader: ({ params }) => {
    const chapter = parseEnochChapter(params.chapter);
    if (chapter === null) throw notFound();
    return { title: `Enoch ${chapter}` };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title} (R. H. Charles) — My Faith`
      : "The Book of Enoch — My Faith";
    const description = loaderData
      ? `Read ${loaderData.title} from the Book of Enoch in R. H. Charles's English translation.`
      : "Read the Book of Enoch.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div>
      <h1 className="text-4xl">That chapter is not in the Book of Enoch</h1>
      <p className="mt-3 text-muted-foreground">The book has {ENOCH_CHAPTERS} chapters.</p>
      <Link to="/enoch" className="label-caps mt-6 inline-block text-primary underline">
        All chapters
      </Link>
    </div>
  ),
  errorComponent: EnochError,
  component: EnochChapter,
});

function EnochError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div>
      <h1 className="text-4xl">This chapter did not load</h1>
      <button
        type="button"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
        className="label-caps mt-6 rounded-md bg-primary px-4 py-3 text-primary-foreground"
      >
        Try again
      </button>
    </div>
  );
}

function EnochChapter() {
  const params = Route.useParams();
  const navigate = Route.useNavigate();
  const chapter = parseEnochChapter(params.chapter);
  const { data, isError, refetch } = useQuery(enochQuery);

  if (chapter === null) return null;
  const section = enochSectionOf(chapter);
  const verses = data?.[chapter - 1];

  return (
    <article>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="enoch-chapter-select">
          Chapter
        </label>
        <select
          id="enoch-chapter-select"
          value={chapter}
          onChange={(e) =>
            void navigate({ to: "/enoch/$chapter", params: { chapter: e.target.value } })
          }
          className="rounded-md border border-input bg-card px-3 py-2 text-base focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          {Array.from({ length: ENOCH_CHAPTERS }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              Chapter {i + 1}
            </option>
          ))}
        </select>
        <Link to="/enoch" className="label-caps ml-auto text-primary underline underline-offset-4">
          All chapters
        </Link>
      </div>

      <header className="mb-8 text-center">
        <p className="label-caps text-primary">
          {section ? `Book ${section.numeral} · ${section.title}` : "The Book of Enoch"}
        </p>
        <h1 className="mt-2 text-5xl md:text-6xl">
          Enoch <span className="text-gold italic">{chapter}</span>
        </h1>
      </header>

      {isError && (
        <div className="text-center">
          <p className="text-muted-foreground">This chapter could not be loaded.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="label-caps mt-4 rounded-md bg-primary px-4 py-3 text-primary-foreground"
          >
            Try again
          </button>
        </div>
      )}

      {!verses && !isError && (
        <div className="space-y-4" aria-busy="true" aria-label="Loading chapter">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="h-6 animate-pulse rounded-sm bg-muted" />
          ))}
        </div>
      )}

      {verses && (
        <div className="text-xl leading-relaxed">
          {verses.map((text, i) => (
            <p key={i} id={`v${i + 1}`} className="py-1 whitespace-pre-line">
              <sup className="mr-1.5 font-serif text-[0.6em] font-medium text-gold">{i + 1}</sup>
              {text}
            </p>
          ))}
        </div>
      )}

      <p className="mt-10 text-base text-muted-foreground italic">
        Translated by R. H. Charles (1917). Words in ( ) were supplied by the translator; words in
        [ ] he judged to be later additions. Not part of the Protestant canon.
      </p>

      <nav
        aria-label="Chapters"
        className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6"
      >
        {chapter > 1 ? (
          <Link
            to="/enoch/$chapter"
            params={{ chapter: String(chapter - 1) }}
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <ChevronLeft className="size-5 shrink-0" aria-hidden="true" />
            Enoch {chapter - 1}
          </Link>
        ) : (
          <span />
        )}
        {chapter < ENOCH_CHAPTERS && (
          <Link
            to="/enoch/$chapter"
            params={{ chapter: String(chapter + 1) }}
            className="flex items-center justify-end gap-2 text-primary hover:underline"
          >
            Enoch {chapter + 1}
            <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
