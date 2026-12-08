import { useQuery } from "@tanstack/react-query";
import {
  createFileRoute,
  Link,
  notFound,
  useLocation,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

import { BIBLE_BOOKS } from "@/data/bible-books";
import { bookQuery } from "@/lib/bible";
import { cn } from "@/lib/utils";

function locate(bookId: string, chapterParam: string) {
  const index = BIBLE_BOOKS.findIndex((b) => b.id === bookId);
  const book = BIBLE_BOOKS[index];
  const chapter = Number(chapterParam);
  if (!book || !Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) return null;
  return { index, book, chapter };
}

export const Route = createFileRoute("/bible/$book/$chapter")({
  loader: ({ params }) => {
    const found = locate(params.book, params.chapter);
    if (!found) throw notFound();
    return { title: `${found.book.name} ${found.chapter}` };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} (KJV) — My Faith` : "Bible — My Faith";
    const description = loaderData
      ? `Read ${loaderData.title} in the King James Version.`
      : "Read the King James Bible.";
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
      <h1 className="text-4xl">That chapter is not in the Bible</h1>
      <p className="mt-3 text-muted-foreground">Check the book and chapter number.</p>
      <Link to="/bible" className="label-caps mt-6 inline-block text-primary underline">
        All books
      </Link>
    </div>
  ),
  errorComponent: ChapterError,
  component: Chapter,
});

function ChapterError({ reset }: ErrorComponentProps) {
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

function Chapter() {
  const params = Route.useParams();
  const navigate = Route.useNavigate();
  const hash = useLocation({ select: (l) => l.hash });
  const found = locate(params.book, params.chapter);
  const { data, isError, refetch } = useQuery({
    ...bookQuery(params.book),
    enabled: found !== null,
  });

  const targetVerse = /^v\d+$/.test(hash) ? Number(hash.slice(1)) : null;
  const loaded = data !== undefined;
  useEffect(() => {
    if (!loaded || targetVerse === null) return;
    document.getElementById(`v${targetVerse}`)?.scrollIntoView({ block: "center" });
  }, [loaded, targetVerse, params.book, params.chapter]);

  if (!found) return null;
  const { book, chapter, index } = found;
  const verses = data?.[chapter - 1];

  const prevBook = BIBLE_BOOKS[index - 1];
  const nextBook = BIBLE_BOOKS[index + 1];
  const prev =
    chapter > 1
      ? { book, chapter: chapter - 1 }
      : prevBook
        ? { book: prevBook, chapter: prevBook.chapters }
        : null;
  const next =
    chapter < book.chapters
      ? { book, chapter: chapter + 1 }
      : nextBook
        ? { book: nextBook, chapter: 1 }
        : null;

  const selectClass =
    "rounded-md border border-input bg-card px-3 py-2 text-base focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";

  return (
    <article>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="book-select">
          Book
        </label>
        <select
          id="book-select"
          value={book.id}
          onChange={(e) =>
            void navigate({
              to: "/bible/$book/$chapter",
              params: { book: e.target.value, chapter: "1" },
            })
          }
          className={selectClass}
        >
          <optgroup label="Old Testament">
            {BIBLE_BOOKS.filter((b) => b.testament === "old").map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="New Testament">
            {BIBLE_BOOKS.filter((b) => b.testament === "new").map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </optgroup>
        </select>
        <label className="sr-only" htmlFor="chapter-select">
          Chapter
        </label>
        <select
          id="chapter-select"
          value={chapter}
          onChange={(e) =>
            void navigate({
              to: "/bible/$book/$chapter",
              params: { book: book.id, chapter: e.target.value },
            })
          }
          className={selectClass}
        >
          {Array.from({ length: book.chapters }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              Chapter {i + 1}
            </option>
          ))}
        </select>
        <Link to="/bible" className="label-caps ml-auto text-primary underline underline-offset-4">
          All books
        </Link>
      </div>

      <header className="mb-8 text-center">
        <p className="label-caps text-primary">
          {book.testament === "old" ? "Old Testament" : "New Testament"}
        </p>
        <h1 className="mt-2 text-5xl md:text-6xl">
          {book.name} <span className="text-gold italic">{chapter}</span>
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
          {verses.map((text, i) => {
            const number = i + 1;
            return (
              <p
                key={number}
                id={`v${number}`}
                className={cn(
                  "-mx-3 scroll-mt-24 rounded-sm px-3 py-1",
                  number === targetVerse && "bg-highlight",
                )}
              >
                <sup className="mr-1.5 font-serif text-[0.6em] font-medium text-gold">{number}</sup>
                {text}
              </p>
            );
          })}
        </div>
      )}

      <nav
        aria-label="Chapters"
        className="mt-12 grid grid-cols-2 gap-4 border-t border-border pt-6"
      >
        {prev ? (
          <Link
            to="/bible/$book/$chapter"
            params={{ book: prev.book.id, chapter: String(prev.chapter) }}
            className="flex items-center gap-2 text-primary hover:underline"
          >
            <ChevronLeft className="size-5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 truncate">
              {prev.book.name} {prev.chapter}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to="/bible/$book/$chapter"
            params={{ book: next.book.id, chapter: String(next.chapter) }}
            className="flex items-center justify-end gap-2 text-primary hover:underline"
          >
            <span className="min-w-0 truncate">
              {next.book.name} {next.chapter}
            </span>
            <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
