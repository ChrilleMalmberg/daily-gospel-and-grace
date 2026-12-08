import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeading } from "@/components/AppShell";
import { BIBLE_BOOKS, type Testament } from "@/data/bible-books";

export const Route = createFileRoute("/bible/")({
  head: () => ({
    meta: [
      { title: "The Holy Bible, King James Version — My Faith" },
      {
        name: "description",
        content: "Read all 66 books of the King James Bible, Old and New Testament, chapter by chapter.",
      },
      { property: "og:title", content: "The Holy Bible, King James Version — My Faith" },
      {
        property: "og:description",
        content: "All 66 books of the King James Bible, chapter by chapter.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BibleIndex,
});

function BookList({ testament, title }: { testament: Testament; title: string }) {
  const books = BIBLE_BOOKS.filter((b) => b.testament === testament);
  return (
    <section className="mb-12">
      <h2 className="text-3xl">{title}</h2>
      <p className="label-caps mt-1 text-muted-foreground">{books.length} books</p>
      <ul className="mt-5 grid grid-cols-2 gap-x-6 border-t border-border sm:grid-cols-3">
        {books.map((book) => (
          <li key={book.id} className="border-b border-border">
            <Link
              to="/bible/$book/$chapter"
              params={{ book: book.id, chapter: "1" }}
              className="flex items-baseline justify-between gap-2 py-2.5 hover:text-primary"
            >
              <span className="min-w-0 truncate">{book.name}</span>
              <span className="shrink-0 text-sm text-muted-foreground">{book.chapters}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BibleIndex() {
  return (
    <>
      <PageHeading
        eyebrow="King James Version"
        title="The Holy Bible"
        lede="Choose a book to begin reading. The number beside each book is its count of chapters."
      />
      <BookList testament="old" title="The Old Testament" />
      <BookList testament="new" title="The New Testament" />
    </>
  );
}
