import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { ENOCH_SECTIONS } from "@/lib/enoch";

export const Route = createFileRoute("/enoch/")({
  head: () => ({
    meta: [
      { title: "The Book of Enoch (R. H. Charles) — My Faith" },
      {
        name: "description",
        content:
          "Read the Book of Enoch (1 Enoch) in the standard English translation by R. H. Charles, all 108 chapters in five books.",
      },
      { property: "og:title", content: "The Book of Enoch (R. H. Charles) — My Faith" },
      {
        property: "og:description",
        content: "1 Enoch in R. H. Charles's English translation, 108 chapters.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnochIndex,
});

function EnochIndex() {
  return (
    <>
      <PageHeading
        eyebrow="Translated by R. H. Charles, 1917"
        title="The Book of Enoch"
        lede="An ancient Jewish writing in five books, also called 1 Enoch. Choose a chapter to begin reading."
      />

      <p className="mb-12 border-l-2 border-gold-soft pl-6 text-base text-muted-foreground">
        The Book of Enoch is not part of the King James Bible or the Protestant canon, and is kept
        here apart from Scripture. The Epistle of Jude quotes it:{" "}
        <Link
          to="/bible/$book/$chapter"
          params={{ book: "jude", chapter: "1" }}
          hash="v14"
          className="text-primary underline decoration-gold-soft underline-offset-4"
        >
          Jude 1:14-15
        </Link>
        .
      </p>

      <section className="mb-12 border-y border-border py-6">
        <p className="label-caps text-primary">Other writings</p>
        <h2 className="mt-2 text-3xl">The Gospel of Thomas</h2>
        <p className="mt-2 text-base text-muted-foreground">Mark M. Mattison’s public-domain translation · 114 sayings. Separate from the King James Bible.</p>
        <Button asChild variant="link" className="mt-3 px-0">
          <Link to="/enoch/thomas">Read Thomas <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </section>

      {ENOCH_SECTIONS.map((section) => (
        <section key={section.numeral} className="mb-12">
          <p className="label-caps text-primary">Book {section.numeral}</p>
          <h2 className="mt-1 text-3xl">{section.title}</h2>
          <p className="label-caps mt-1 text-muted-foreground">
            Chapters {section.from}–{section.to}
          </p>
          <ul className="mt-5 grid grid-cols-6 gap-2 sm:grid-cols-9">
            {Array.from({ length: section.to - section.from + 1 }, (_, i) => {
              const chapter = section.from + i;
              return (
                <li key={chapter}>
                  <Link
                    to="/enoch/$chapter"
                    params={{ chapter: String(chapter) }}
                    aria-label={`Enoch chapter ${chapter}`}
                    className="block rounded-md border border-border py-2 text-center hover:border-primary hover:bg-accent hover:text-primary"
                  >
                    {chapter}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
