# My Faith

- Keep contributor-facing setup in `README.md` and `CONTRIBUTING.md`, with architecture and content provenance under `docs/`; preserve the existing `src/` and `public/` layout. Why: repository guidance stays discoverable without changing app behavior.
- Bible text is static JSON in `public/bible/<book-id>.json` (chapters → verses), fetched by the browser through `bookQuery` in `src/lib/bible.ts`; never import it into code. Why: 4 MB of text must stay out of the server bundle.
- The Book of Enoch (R. H. Charles, 1917, parsed from Project Gutenberg #77935) is `public/enoch.json` (108 chapters → verses, poetry lines split by "\n"), read through `enochQuery` in `src/lib/enoch.ts` and shown only under `/enoch`; it stays out of Bible search, daily verses and `bible-books.ts`. Why: it is not part of the KJV canon.
- Other non-canonical writings use browser-fetched static JSON; Thomas is `public/thomas.json`, read through `thomasQuery` at `/enoch/thomas` and included in offline caching, never in daily verses or WWJD sources. Why: separate writings must not change the app’s canonical Scripture sources or enlarge its server bundle.
- Shared search at `/search` uses `writings-search.ts` to combine clearly labeled KJV, Enoch and Thomas passages, with source filters; `searchBible` remains KJV-only. Why: cross-writing discovery must preserve canonical boundaries and existing Bible-only consumers.
- The WWJD knowledge base is the fixed list in `src/data/wwjd.ts` (id, category, question, summary, body, refs), shown at `/wwjd` and `/wwjd/$question`; refs must be from Matthew, Mark, Luke or John and are checked by `src/test/wwjd.test.ts`. If it grows well past 60 entries, move it to `public/` JSON like the Bible. Why: answers must stay grounded in the Gospels and work offline.
- Scripture references in data files are plain strings ("John 3:16-17") read by `parseRef`; book names must match `src/data/bible-books.ts`. Why: one format, checked by tests.
- Date rules (daily verse, Easter, the story of Jesus for a date) live in `src/lib/daily.ts` and use the reader's local date, so date-dependent content renders in the browser, not on the server. Why: the server does not know the reader's day.
- Offline reading uses `vite-plugin-pwa` (`generateSW`, config in `vite.config.ts`) and is registered only by `src/lib/register-sw.ts`, which refuses dev, iframes and Lovable preview hosts; the Bible JSON is precached. Never hand-write a worker or register elsewhere. Why: workers in previews serve stale pages.
- Colors and fonts come from tokens in `src/styles.css` (parchment, oxblood, gold; Cormorant Garamond and EB Garamond). Why: one printed-Bible look.
- Android uses Capacitor with native source in `android/` and `scripts/android.mjs`; its build sets `CAPACITOR_BUILD=true` to prerender only `/`, syncs `dist/client`, and runs the debug Gradle build. Native offline reading comes from bundled assets, never a service worker. Why: the APK works without the website while normal web builds keep their Worker deployment and PWA behavior.
- The Windows desktop app is the Electron shell in `electron/` (`main.cjs`, `package.json`), packaged with `@electron/packager --no-asar` from the same `CAPACITOR_BUILD=true` static build as Android and staged outside the project; Electron is never a project dependency. Why: one offline build for both apps, and the 300 MB output stays out of Git.
- Application code is licensed GPL-3.0-or-later (`LICENSE`, owner’s choice); the reading texts keep their own terms per `docs/content-sources.md`. Why: redistributed versions must stay open, and new dependencies must be GPL-compatible.

<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->
