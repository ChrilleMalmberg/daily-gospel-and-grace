import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Passage } from "@/components/Passage";
import { WWJD, WWJD_CATEGORIES } from "@/data/wwjd";
import { parseRef } from "@/lib/bible";

export const Route = createFileRoute("/wwjd/$question")({
  loader: ({ params }) => {
    const entry = WWJD.find((e) => e.id === params.question);
    if (!entry) throw notFound();
    return { question: entry.question, summary: entry.summary };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.question} — My Faith`
      : "What Would Jesus Do? — My Faith";
    const description = loaderData?.summary ?? "Answers from the four Gospels.";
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
      <h1 className="text-4xl">That question is not in the list</h1>
      <Link to="/wwjd" className="label-caps mt-6 inline-block text-primary underline">
        All questions
      </Link>
    </div>
  ),
  errorComponent: WwjdError,
  component: WwjdAnswer,
});

function WwjdError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div>
      <h1 className="text-4xl">This answer did not load</h1>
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

function WwjdAnswer() {
  const { question } = Route.useParams();
  const index = WWJD.findIndex((e) => e.id === question);
  const entry = WWJD[index];
  if (!entry) return null;
  const category = WWJD_CATEGORIES.find((c) => c.id === entry.category);
  const prev = WWJD[index - 1];
  const next = WWJD[index + 1];

  return (
    <article>
      <Link to="/wwjd" className="label-caps text-primary underline underline-offset-4">
        All questions
      </Link>

      <header className="mt-8 mb-8">
        <p className="label-caps text-muted-foreground">{category?.name ?? "WWJD"}</p>
        <h1 className="mt-2 text-4xl md:text-5xl">{entry.question}</h1>
      </header>

      <p className="border-l-2 border-gold pl-6 font-display text-2xl leading-snug font-medium md:text-3xl">
        {entry.summary}
      </p>

      <div className="mt-8 space-y-4 text-xl leading-relaxed">
        {entry.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="rule-ornament my-12" aria-hidden="true">
        ◆
      </div>

      <section aria-labelledby="gospel-heading">
        <h2 id="gospel-heading" className="label-caps text-muted-foreground">
          In the Gospels
        </h2>
        <ul className="mt-5 space-y-8">
          {entry.refs.map((refText) => {
            const ref = parseRef(refText);
            return (
              <li key={refText}>
                <Passage refText={refText} numbered className="text-lg leading-relaxed" />
                {ref && (
                  <Link
                    to="/bible/$book/$chapter"
                    params={{ book: ref.book.id, chapter: String(ref.chapter) }}
                    {...(ref.from !== null ? { hash: `v${ref.from}` } : {})}
                    className="label-caps mt-2 inline-block text-primary underline decoration-gold-soft underline-offset-4 hover:decoration-primary"
                  >
                    {refText}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-10 text-base text-muted-foreground italic">
        This answer is a reading of the four Gospels in the King James Version, not a word from
        Jesus himself. Read the passages, pray, and test it against Scripture.
      </p>

      <nav
        aria-label="Questions"
        className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 text-base"
      >
        {prev ? (
          <Link
            to="/wwjd/$question"
            params={{ question: prev.id }}
            className="flex items-start gap-2 text-primary hover:underline"
          >
            <ChevronLeft className="mt-1 size-5 shrink-0" aria-hidden="true" />
            <span className="min-w-0">{prev.question}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to="/wwjd/$question"
            params={{ question: next.id }}
            className="flex items-start justify-end gap-2 text-right text-primary hover:underline"
          >
            <span className="min-w-0">{next.question}</span>
            <ChevronRight className="mt-1 size-5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
