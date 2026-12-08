# My Faith

A Windows-first, installable Bible, prayer and devotional app rooted in the King James Version and the Lutheran Protestant tradition.

[Open My Faith](https://daily-gospel-and-grace.lovable.app)

## What’s included

- **King James Bible:** all 66 books, with chapter navigation and linked Scripture references.
- **Today:** a verse for each calendar date, plus the life of Jesus through church-year observances and a yearly Gospel walk.
- **Prayers and quotes:** prayers for different moments and quotations attributed to Martin Luther, with source labels.
- **What Would Jesus Do?** searchable Gospel-grounded questions and answers, with linked KJV passages.
- **Separate writings:** all 108 chapters of 1 Enoch in R. H. Charles’s English translation and all 114 sayings of Thomas in Mark M. Mattison’s translation.
- **Shared search:** word, phrase and saying search across KJV, Enoch and Thomas, with labeled sources and filters.
- **Offline reading:** the published PWA caches the app and reading texts after an initial online visit.

Enoch and Thomas are separate from the KJV Bible and do not supply daily verses or WWJD answers. Modern WWJD topics are devotional applications of Gospel principles, not new sayings attributed to Jesus. The Gospel walk is an annual reading sequence, not a claim that undated events happened on that calendar date.

## Development

Install [Bun](https://bun.sh), open a local checkout of this repository, and run:

```sh
bun install --frozen-lockfile
bun run dev
```

Open the local address printed by Vite. The current reading features use static content and do not require database credentials or private API keys.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run test --maxWorkers=2` | Run the automated tests |
| `bun run test:watch` | Watch tests while developing |
| `bun run lint` | Check code with ESLint |
| `bun run format` | Format the project with Prettier |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build locally |

Commit `bun.lock` with dependency changes. Build commands above are for local development; Lovable handles its own preview builds.

## Repository layout

```text
docs/                 Architecture and content provenance
public/
  bible/              KJV text, one JSON file per book
  enoch.json          1 Enoch chapters and verses
  thomas.json         Thomas sayings, prologue and notes
  manifest.webmanifest
src/
  components/         Shared app elements and UI controls
  data/               Devotional content and book metadata
  hooks/              Shared React hooks
  lib/                Reading, search, calendar and offline logic
  routes/             TanStack pages and page metadata
  test/               Automated tests
  styles.css          Theme tokens and typography
AGENTS.md             Project rules for coding assistants
CONTRIBUTING.md       Development and review guidance
roadmap.md            Remaining work and blockers
vite.config.ts        App and generated PWA configuration
```

See [architecture](docs/architecture.md), [content sources](docs/content-sources.md) and [contribution guidance](CONTRIBUTING.md).

## Install and read offline

Open the published app online once, allow caching to finish, then install it using the browser’s install option (for example, Edge or Chrome on Windows). Keep that installation’s browser data to retain downloaded content. External source links need an internet connection; externally hosted fonts are cached only after they have loaded.

Service workers are deliberately disabled in development, embedded previews and Lovable preview hosts. Verify offline reading on the published app, not the editor preview. After app changes, publish again and open the updated app online before relying on new content offline. Android-specific development is deferred until the Windows version has been approved.

## Private GitHub repository

In Lovable, open **Project Settings → Git**, connect GitHub, and select the account or organization that should own this project. Lovable creates a **new private repository** and syncs the project with it; it cannot attach this project to an already-existing repository. After connecting, check the repository’s visibility in GitHub.

Git sync saves code; it does **not** publish the website. Use **Publish → Publish changes** in Lovable to update the live app. A private repository also does not make an already-published website private.

Keep credentials out of Git. Never commit environment files containing secrets. Lovable manages `.gitignore`; inspect the files to be shared before connecting or exporting. See [Lovable’s Git sync documentation](https://docs.lovable.dev/integrations/git-sync-overview) for connection and branch guidance.

## Technology and inspirations

React 19, TypeScript, TanStack Start/Router/Query, Vite, Tailwind CSS, shadcn-style UI controls and `vite-plugin-pwa`. The visual style follows a printed Bible, with parchment, oxblood and gold tokens and Garamond typography.

Inspired by [AndBible](https://github.com/AndBible/and-bible) and [Xiphos](https://github.com/crosswire/xiphos); this project is independent of both.

## Rights and attribution

No open-source license has been selected for the application code. Keeping the repository private does not grant redistribution rights or change third-party content terms. See [content sources and rights notes](docs/content-sources.md) before redistributing texts or translations.
