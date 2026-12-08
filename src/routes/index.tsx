import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Passage } from "@/components/Passage";
import { PRAYERS } from "@/data/prayers";
import { formatRef, parseRef } from "@/lib/bible";
import {
  addDays,
  dailyQuote,
  dailyVerseRef,
  fromIsoDate,
  jesusOnThisDay,
  toIsoDate,
} from "@/lib/daily";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { date?: string } => {
    const value = search["date"];
    return typeof value === "string" && fromIsoDate(value) ? { date: value } : {};
  },
  head: () => ({
    meta: [
      { title: "Today — My Faith" },
      {
        name: "description",
        content:
          "Today's verse from the King James Bible, what Jesus did on this day of the church year, and a prayer for this hour.",
      },
      { property: "og:title", content: "Today — My Faith" },
      {
        property: "og:description",
        content: "A King James verse, the life of Jesus and a prayer for every day of the year.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Today,
});

function prayerForHour(hour: number) {
  const id = hour < 12 ? "luther-morning" : hour >= 17 ? "luther-evening" : "lords-prayer";
  return PRAYERS.find((p) => p.id === id);
}

function ChapterLink({ refText, label }: { refText: string; label: string }) {
  const ref = parseRef(refText);
  if (!ref) return null;
  return (
    <Link
      to="/bible/$book/$chapter"
      params={{ book: ref.book.id, chapter: String(ref.chapter) }}
      {...(ref.from !== null ? { hash: `v${ref.from}` } : {})}
      className="label-caps text-primary underline decoration-gold-soft underline-offset-4 hover:decoration-primary"
    >
      {label}
    </Link>
  );
}

function Today() {
  const { date: chosen } = Route.useSearch();
  // The reader's own clock decides "today", so it is only known in the browser.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  const date = (chosen ? fromIsoDate(chosen) : null) ?? now;

  if (!date) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Loading today">
        <div className="h-4 w-40 animate-pulse rounded-sm bg-muted" />
        <div className="h-14 w-3/4 animate-pulse rounded-sm bg-muted" />
        <div className="h-40 w-full animate-pulse rounded-sm bg-muted" />
      </div>
    );
  }

  const verseRef = dailyVerseRef(date);
  const parsedVerse = parseRef(verseRef);
  const jesus = jesusOnThisDay(date);
  const quote = dailyQuote(date);
  const prayer = now ? prayerForHour(now.getHours()) : undefined;
  const isToday = now !== null && toIsoDate(now) === toIsoDate(date);

  return (
    <article>
      <header className="mb-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <p className="label-caps text-primary">
            {isToday ? "Today" : "Another day"}
            {jesus.occasion ? ` · ${jesus.occasion}` : ""}
          </p>
          <h1 className="mt-2 text-5xl md:text-6xl">
            {date.toLocaleDateString("en-GB", { weekday: "long" })},{" "}
            <span className="italic">
              {date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}
            </span>
          </h1>
        </div>
        <nav aria-label="Change day" className="flex shrink-0 items-center gap-1">
          <Link
            to="/"
            search={{ date: toIsoDate(addDays(date, -1)) }}
            aria-label="Previous day"
            className="rounded-md border border-border p-2 text-primary hover:bg-accent"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </Link>
          {!isToday && (
            <Link
              to="/"
              className="label-caps rounded-md border border-border px-3 py-2.5 text-primary hover:bg-accent"
            >
              Today
            </Link>
          )}
          <Link
            to="/"
            search={{ date: toIsoDate(addDays(date, 1)) }}
            aria-label="Next day"
            className="rounded-md border border-border p-2 text-primary hover:bg-accent"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </Link>
        </nav>
      </header>

      <section aria-labelledby="verse-heading">
        <h2 id="verse-heading" className="label-caps text-muted-foreground">
          Verse for the day
        </h2>
        <blockquote className="mt-4 border-l-2 border-gold pl-6">
          <Passage
            refText={verseRef}
            className="font-display text-3xl leading-snug font-medium md:text-4xl"
          />
          <footer className="mt-5">
            <ChapterLink
              refText={verseRef}
              label={parsedVerse ? formatRef(parsedVerse) : verseRef}
            />
          </footer>
        </blockquote>
      </section>

      <div className="rule-ornament my-12" aria-hidden="true">
        ◆
      </div>

      <section aria-labelledby="jesus-heading">
        <h2 id="jesus-heading" className="label-caps text-muted-foreground">
          Jesus on this day
        </h2>
        <h3 className="mt-3 text-4xl">{jesus.title}</h3>
        <Passage refText={jesus.ref} numbered className="mt-5 text-xl leading-relaxed" />
        <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <ChapterLink refText={jesus.ref} label={`Read ${jesus.ref}`} />
        </div>
        <p className="mt-4 text-base text-muted-foreground italic">
          {jesus.feast
            ? `The church remembers this on ${jesus.occasion ?? "this date"}.`
            : "The Gospels give no calendar date for this event. Outside the feast days, My Faith walks through the life of Jesus in Gospel order across the year."}
        </p>
      </section>

      <div className="rule-ornament my-12" aria-hidden="true">
        ◆
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        {prayer && (
          <section aria-labelledby="prayer-heading">
            <h2 id="prayer-heading" className="label-caps text-muted-foreground">
              Prayer for this hour
            </h2>
            <h3 className="mt-3 text-2xl">{prayer.title}</h3>
            <p className="mt-3 text-base leading-relaxed">{prayer.text[0]}</p>
            <Link
              to="/prayers"
              hash={prayer.id}
              className="label-caps mt-4 inline-block text-primary underline decoration-gold-soft underline-offset-4 hover:decoration-primary"
            >
              Pray it in full
            </Link>
          </section>
        )}
        {quote && (
          <section aria-labelledby="quote-heading">
            <h2 id="quote-heading" className="label-caps text-muted-foreground">
              From Martin Luther
            </h2>
            <blockquote className="mt-3">
              <p className="font-display text-2xl leading-snug italic">“{quote.text}”</p>
              <footer className="mt-3 text-base text-muted-foreground">{quote.source}</footer>
            </blockquote>
          </section>
        )}
      </div>
    </article>
  );
}
