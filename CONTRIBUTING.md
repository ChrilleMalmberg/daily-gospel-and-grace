# Working on My Faith

This is currently a private project. This guide is for the owner and authorized collaborators; it does not grant a license to redistribute the app.

## Before changing code

1. Read [AGENTS.md](AGENTS.md) and [the architecture notes](docs/architecture.md).
2. Install dependencies using `bun install --frozen-lockfile`.
3. Keep changes focused and preserve the existing theme and content boundaries.

## Content changes

- Keep the Bible KJV-only. Enoch and Thomas belong in their separate reading sections.
- Keep daily verses and WWJD citations canonical; WWJD references come from Matthew, Mark, Luke or John.
- Distinguish quotations from interpretation. Do not present modern devotional advice as a recorded saying of Jesus.
- Preserve translation credits and notes. Check [content sources](docs/content-sources.md) before replacing a translation.
- Use the existing plain-string Scripture reference format and book names.
- Add tests for changed calendar rules, reference handling, source boundaries or search behavior.

## Before sharing a change

```sh
bun run test --maxWorkers=2
bun run lint
```

Run relevant individual tests during development and the full suite before sharing. For local production checks, use `bun run build`; Lovable builds its own preview automatically. Check changed screens in desktop and mobile layouts and follow the actual reading or search flow. Test offline behavior on a published origin because development and Lovable previews intentionally do not register a service worker.

Never edit generated route files, commit secrets or include dependency directories, build output or tool caches. Retain `bun.lock` with dependency updates. Lovable manages `.gitignore`; request changes through the owner rather than editing it by hand. Update documentation when user-facing behavior or project structure changes.

## Git and release workflow

Use focused commits and review changes before merging. If GitHub is connected to Lovable, only its selected branch syncs to the editor. Avoid rewriting published Git history; follow the managed guidance in `AGENTS.md`.

Saving or syncing a commit does not update the public website. Publish app changes through Lovable, then verify the updated app online and offline.