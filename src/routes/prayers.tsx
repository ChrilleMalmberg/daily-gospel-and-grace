import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeading } from "@/components/AppShell";
import { MOMENTS, PRAYERS } from "@/data/prayers";
import { parseRef } from "@/lib/bible";

export const Route = createFileRoute("/prayers")({
  head: () => ({
    meta: [
      { title: "Prayers for every moment — My Faith" },
      {
        name: "description",
        content:
          "Luther's morning and evening prayers, table prayers, the Lord's Prayer, and prayers for anxiety, illness, grief, thanksgiving, family and work.",
      },
      { property: "og:title", content: "Prayers for every moment — My Faith" },
      {
        property: "og:description",
        content: "Prayers in the Lutheran tradition for morning, evening, table, trouble and thanks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrayersPage,
});

function PrayersPage() {
  return (
    <>
      <PageHeading
        eyebrow="In the Lutheran tradition"
        title="Prayers"
        lede="Pray without ceasing. Choose the moment you are in."
      />

      <nav aria-label="Moments" className="mb-12 flex flex-wrap gap-2">
        {MOMENTS.map((moment) => (
          <a
            key={moment.id}
            href={`#${moment.id}`}
            className="label-caps rounded-md border border-border px-3 py-2 text-primary hover:bg-accent"
          >
            {moment.name}
          </a>
        ))}
      </nav>

      {MOMENTS.map((moment) => (
        <section key={moment.id} id={moment.id} className="mb-14 scroll-mt-8">
          <h2 className="text-4xl">{moment.name}</h2>
          <p className="mt-1 text-muted-foreground italic">{moment.blurb}</p>
          <div className="mt-6 space-y-8">
            {PRAYERS.filter((p) => p.moment === moment.id).map((prayer) => {
              const ref = prayer.ref ? parseRef(prayer.ref) : null;
              return (
                <article
                  key={prayer.id}
                  id={prayer.id}
                  className="scroll-mt-8 border-l-2 border-gold-soft pl-6 target:border-primary"
                >
                  <h3 className="text-2xl">{prayer.title}</h3>
                  <div className="mt-3 space-y-3 text-xl leading-relaxed">
                    {prayer.text.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-base text-muted-foreground">
                    <span>{prayer.source}</span>
                    {ref && prayer.ref && (
                      <Link
                        to="/bible/$book/$chapter"
                        params={{ book: ref.book.id, chapter: String(ref.chapter) }}
                        {...(ref.from !== null ? { hash: `v${ref.from}` } : {})}
                        className="text-primary underline decoration-gold-soft underline-offset-4"
                      >
                        Read {prayer.ref}
                      </Link>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
