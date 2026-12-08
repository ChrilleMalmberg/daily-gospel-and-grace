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

| Command                       | Purpose                              |
| ----------------------------- | ------------------------------------ |
| `bun run dev`                 | Start the development server         |
| `bun run test --maxWorkers=2` | Run the automated tests              |
| `bun run test:watch`          | Watch tests while developing         |
| `bun run lint`                | Check code with ESLint               |
| `bun run format`              | Format the project with Prettier     |
| `bun run build`               | Create a production build            |
| `bun run preview`             | Preview the production build locally |

Commit `bun.lock` with dependency changes. Build commands above are for local development; Lovable handles its own preview builds.

## Windows app

**[How to install on Windows](docs/windows-install.md)** — download the portable desktop app for Windows 10 or 11; it reads and searches offline.

## Android app

**[How to install on Android](docs/android-install.md)** — download and install the test APK on Android 7.0 or newer.

The Android version bundles the complete app and reading texts for offline use; it does not require the published website after installation. To build it yourself, install Node.js 22 or newer, JDK 21 and Android SDK 36, and set `ANDROID_HOME` or `ANDROID_SDK_ROOT`. Android Studio can install the SDK and open the native project.

```sh
bun install --frozen-lockfile
bun run android:build
```

The installable test package is created at `android/app/build/outputs/apk/debug/app-debug.apk`. Use `bun run android:sync` after changing app content without rebuilding the APK, or `bunx cap open android` to work in Android Studio. The debug APK is signed only for testing; Play Store distribution requires your private release signing key and a signed AAB.

## Repository layout

```text
.github/workflows/    GitHub Actions test and build checks
android/              Capacitor native Android project and resources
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
scripts/              Repeatable Android build automation
AGENTS.md             Project rules for coding assistants
capacitor.config.json Android app identity and bundled asset settings
CONTRIBUTING.md       Development and review guidance
roadmap.md            Remaining work and blockers
vite.config.ts        App and generated PWA configuration
```

See [architecture](docs/architecture.md), [content sources](docs/content-sources.md) and [contribution guidance](CONTRIBUTING.md).

## Install and read offline

Open the published app online once, allow caching to finish, then install it using the browser’s install option (for example, Edge or Chrome on Windows). Keep that installation’s browser data to retain downloaded content. External source links need an internet connection; externally hosted fonts are cached only after they have loaded.

Service workers are deliberately disabled in development, embedded previews and Lovable preview hosts. Verify offline reading on the published app, not the editor preview. After app changes, publish again and open the updated app online before relying on new content offline. The Android app instead reads its bundled copies directly and does not use a service worker.

## GitHub repository

In Lovable, open **Project Settings → Git**, connect GitHub, and select the account or organization that should own this project. Lovable creates a new repository and syncs the project with it; it cannot attach this project to an already-existing repository. The repository starts private; the owner has since made it **public**, so its code, history and releases are visible to everyone.

Git sync saves code; it does **not** publish the website. Use **Publish → Publish changes** in Lovable to update the live app. Repository visibility and website visibility are independent of each other.

Keep credentials out of Git: everything committed here is public. Never commit environment files containing secrets. Lovable manages `.gitignore`; inspect the files to be shared before connecting or exporting. See [Lovable’s Git sync documentation](https://docs.lovable.dev/integrations/git-sync-overview) for connection and branch guidance.

## Technology and inspirations

React 19, TypeScript, TanStack Start/Router/Query, Vite, Tailwind CSS, shadcn-style UI controls and `vite-plugin-pwa`. The visual style follows a printed Bible, with parchment, oxblood and gold tokens and Garamond typography.

Inspired by [AndBible](https://github.com/AndBible/and-bible) and [Xiphos](https://github.com/crosswire/xiphos); this project is independent of both.

## Rights and attribution

The application code is free software under the [GNU General Public License, version 3](LICENSE) or (at your option) any later version: you may use, change and share it, and versions you distribute must stay open under the same license. It comes with no warranty. The license covers the code; the texts, prayers and quotations keep their own terms. See [content sources and rights notes](docs/content-sources.md) before redistributing texts or translations.
