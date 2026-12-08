import { createFileRoute, Link } from "@tanstack/react-router";
import { Search as SearchIcon } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { WWJD, WWJD_CATEGORIES } from "@/data/wwjd";

export const Route = createFileRoute("/wwjd/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q !== "" ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: "What Would Jesus Do? 50 questions answered from the Gospels — My Faith" },
      {
        name: "description",
        content:
          "What would Jesus do about anxiety, family, money, work, bullying, forgiveness and today's hard questions? Fifty answers drawn from the four Gospels, each with its passages.",
      },
      { property: "og:title", content: "What Would Jesus Do? — My Faith" },
      {
        property: "og:description",
        content: "Fifty questions about life today, answered from the four Gospels.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WwjdIndex,
});

function WwjdIndex() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const query = q ?? "";
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = WWJD.filter((entry) => {
    const haystack = `${entry.question} ${entry.summary} ${entry.body.join(" ")}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });

  return (
    <>
      <PageHeading
        eyebrow="WWJD"
        title="What Would Jesus Do?"
        lede="Fifty questions about life today, each answered from what Jesus said and did in Matthew, Mark, Luke and John, with the passages set beside the answer."
      />

      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-10">
        <label htmlFor="wwjd-search" className="sr-only">
          Find a question
        </label>
        <div className="relative">
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="wwjd-search"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) =>
              void navigate({
                to: ".",
                search: e.target.value === "" ? {} : { q: e.target.value },
                replace: true,
              })
            }
            placeholder="forgiveness, money, school…"
            className="w-full rounded-md border border-input bg-card py-3 pr-4 pl-12 text-lg placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          />
        </div>
      </form>

      {matches.length === 0 && (
        <p className="text-muted-foreground">No question matches “{query}”. Try another word.</p>
      )}

      {WWJD_CATEGORIES.map((category) => {
        const entries = matches.filter((entry) => entry.category === category.id);
        if (entries.length === 0) return null;
        return (
          <section key={category.id} className="mb-12">
            <h2 className="text-3xl">{category.name}</h2>
            <ul className="mt-4 border-t border-border">
              {entries.map((entry) => (
                <li key={entry.id} className="border-b border-border">
                  <Link
                    to="/wwjd/$question"
                    params={{ question: entry.id }}
                    className="block py-3 hover:text-primary"
                  >
                    {entry.question}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
