# Architecture

## Application structure

My Faith uses TanStack Start with React and TypeScript. Pages live in `src/routes/`, shared layout and navigation in `src/components/`, devotional content in `src/data/`, and reusable reading/search/calendar logic in `src/lib/`. `src/styles.css` owns theme tokens and typography. Keep this structure rather than adding a second router or duplicating page directories.

Each content route defines its own title, description and social metadata. `src/routes/__root.tsx` supplies the shared document and layout; the generated route tree must not be edited manually.

## Reading data and canonical boundaries

| Content | Storage                       | Browser query       | Use                                                    |
| ------- | ----------------------------- | ------------------- | ------------------------------------------------------ |
| KJV     | `public/bible/<book-id>.json` | `src/lib/bible.ts`  | Bible reader, daily verses, Gospel passages and search |
| 1 Enoch | `public/enoch.json`           | `src/lib/enoch.ts`  | Separate Enoch reader and shared search                |
| Thomas  | `public/thomas.json`          | `src/lib/thomas.ts` | Reader under Enoch and shared search                   |
| WWJD    | `src/data/wwjd.ts`            | Static app content  | Questions, interpretations and Gospel references       |

The browser fetches the large reading JSON files. Do not import their contents into TypeScript: that would enlarge the server bundle. TanStack Query retains the fetched texts during reading.

`src/lib/writings-search.ts` combines clearly labeled sources for the shared search page. `searchBible` remains KJV-only for callers that need canonical Scripture. References use the existing Bible reference parser and book metadata.

## Calendar and devotional content

`src/lib/daily.ts` determines daily verses, Easter and the church-year/Gospel-walk selection from the reader’s local date. Date-dependent content renders in the browser because the server does not know the reader’s day. Prayers, quotes, daily verse references and Gospel-walk stories are maintained in `src/data/`.

## Offline reading

`vite-plugin-pwa` generates the service worker from `vite.config.ts`. Text JSON and static app assets are precached, navigation uses network-first caching, and fonts are cached when loaded. `src/lib/register-sw.ts` is the only registration point; it rejects development, iframes and Lovable preview hosts to prevent stale previews. Do not add a handwritten worker or another registration path.

## Android packaging

Capacitor wraps the same React app in the native project under `android/`. `capacitor.config.json` defines the app identity and uses `dist/client` as its web assets; it does not point Android at the published website. `scripts/android.mjs` performs the production build with `CAPACITOR_BUILD=true`, synchronizes the assets and runs the debug APK build.

Only the Android build enables prerendering, and only for `/`, because Capacitor needs a static `index.html`. Client-side navigation then uses the existing route tree. All reading JSON is copied into the APK with the app assets. The native app does not register the website's service worker: its offline content is already bundled, and avoiding a second cache prevents stale application shells. Normal website builds keep their existing SSR and PWA configuration.

The checked-in Android resources contain the My Faith icons and launch screens. Generated web copies under `android/app/src/main/assets/public/` and Gradle output are ignored. Debug APKs are for installation and testing; Play Store releases require the owner's private signing key and a release AAB.

## Tests and hosting

Tests live in `src/test/`. They cover calendar rules, reference/source boundaries, Thomas content, cross-writing search, registration guards and app routing. Keep behavioral tests alongside the existing suite; verify user journeys in the running app when changing interactions.

The app uses Lovable’s TanStack/Vite configuration and a Worker-targeted production build. The current reading features need no database or private service credentials. GitHub sync is separate from website publication: code reaches the selected repository branch, while the published website changes only after publishing in Lovable.
