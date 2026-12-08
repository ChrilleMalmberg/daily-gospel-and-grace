import { createFileRoute } from "@tanstack/react-router";

import { PageHeading } from "@/components/AppShell";
import { QUOTES } from "@/data/quotes";

export const Route = createFileRoute("/quotes")({
  head: () => ({
    meta: [
      { title: "Quotes from Martin Luther — My Faith" },
      {
        name: "description",
        content:
          "Words of Martin Luther on faith, grace, Scripture and the Christian life, each with its source.",
      },
      { property: "og:title", content: "Quotes from Martin Luther — My Faith" },
      {
        property: "og:description",
        content: "Martin Luther on faith, grace and Scripture, with sources.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotesPage,
});

function QuotesPage() {
  return (
    <>
      <PageHeading
        eyebrow="Voices of the Reformation"
        title="Quotes"
        lede="Words of Martin Luther, each with the work it comes from. English wording differs between translations."
      />
      <ul className="space-y-10">
        {QUOTES.map((quote) => (
          <li key={quote.text}>
            <blockquote className="border-l-2 border-gold pl-6">
              <p className="font-display text-3xl leading-snug font-medium italic">
                “{quote.text}”
              </p>
              <footer className="mt-3 text-base text-muted-foreground">
                {quote.author} · {quote.source}
              </footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </>
  );
}
