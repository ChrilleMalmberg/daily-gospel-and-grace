import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, RotateCcw } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { thomasQuery } from "@/lib/thomas";

export const Route = createFileRoute("/enoch/thomas")({
  head: () => ({
    meta: [
      { title: "The Gospel of Thomas (Mark M. Mattison) — My Faith" },
      { name: "description", content: "Read all 114 sayings of the Gospel of Thomas, with the prologue and translation notes, in Mark M. Mattison’s public-domain English translation." },
      { property: "og:title", content: "The Gospel of Thomas (Mark M. Mattison) — My Faith" },
      { property: "og:description", content: "All 114 sayings in Mark M. Mattison’s public-domain translation, kept separate from the King James Bible." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ThomasReader,
});

function ThomasReader() {
  const { data, isError, refetch } = useQuery(thomasQuery);

  return (
    <article>
      <Link to="/enoch" className="label-caps mb-8 inline-flex items-center gap-2 text-primary hover:underline">
        <ChevronLeft className="size-4" aria-hidden="true" /> Enoch & other writings
      </Link>
      <PageHeading eyebrow="Translated by Mark M. Mattison" title="The Gospel of Thomas" lede="Prologue and 114 sayings · Public-domain English translation" />
      <p className="mb-8 border-l-2 border-gold-soft pl-6 text-base text-muted-foreground">
        An ancient collection of sayings attributed to Jesus, based on the Coptic text of Nag Hammadi Codex II, 2. It is not part of the King James Bible or the Protestant canon, and is not used for daily Scripture or WWJD answers.
      </p>
      {isError && (
        <div role="alert" className="mb-8">
          <p>This writing could not be loaded.</p>
          <Button className="mt-4" onClick={() => void refetch()}><RotateCcw aria-hidden="true" /> Try again</Button>
        </div>
      )}
      {!data && !isError && <p aria-busy="true" className="text-muted-foreground">Loading the Gospel of Thomas…</p>}
      {data && (
        <>
          <div className="mb-10 flex flex-wrap items-center gap-3 border-y border-border py-4">
            <label htmlFor="thomas-saying" className="label-caps text-muted-foreground">Saying</label>
            <select id="thomas-saying" defaultValue="prologue" onChange={(event) => {
              const id = event.target.value;
              document.getElementById(id)?.scrollIntoView({ block: "start" });
              window.history.replaceState(null, "", `#${id}`);
            }} className="min-w-0 max-w-full rounded-md border border-input bg-card px-3 py-2 text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
              <option value="prologue">Prologue</option>
              {data.sayings.map((saying) => <option key={saying.number} value={`saying-${saying.number}`}>{saying.number} · {saying.title}</option>)}
            </select>
          </div>
          <section id="prologue" className="mb-10 scroll-mt-6">
            <h2 className="mb-4 text-3xl">Prologue</h2>
            {data.prologue.map((text, i) => <p key={i} className="text-xl leading-relaxed">{text}</p>)}
          </section>
          {data.sayings.map((saying) => (
            <section key={saying.number} id={`saying-${saying.number}`} className="mb-10 scroll-mt-6 border-t border-border pt-6">
              <p className="label-caps text-gold">Saying {saying.number}</p>
              <h2 className="mt-1 mb-4 text-3xl">{saying.title}</h2>
              <div className="space-y-3 text-xl leading-relaxed">
                {saying.paragraphs.map((text, i) => <p key={i} className="whitespace-pre-line">{text}</p>)}
              </div>
            </section>
          ))}
          <details className="border-t border-border py-6">
            <summary className="cursor-pointer text-2xl text-primary">Notes on Translation</summary>
            <div className="mt-5 space-y-4 text-base leading-relaxed">
              {data.notes.map((note, i) => <p key={i}>{note}</p>)}
            </div>
          </details>
        </>
      )}
      <footer className="mt-6 border-t border-border pt-6 text-base text-muted-foreground">
        <p>Translated by Mark M. Mattison. Committed to the public domain by the translator; freely reusable for any purpose. Saying titles are editorial, not part of the Coptic text.</p>
        <p className="mt-3">Symbols: [ ] gaps in the text; ( ) editorial insertions; / \ editorial corrections of scribal errors.</p>
        <a href="https://gospels.net/thomas" target="_blank" rel="noreferrer" className="mt-3 inline-block text-primary underline underline-offset-4">Translation source</a>
      </footer>
    </article>
  );
}