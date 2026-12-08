import { Capacitor } from "@capacitor/core";

// The only place the offline worker is registered. It never runs in development,
// inside an iframe, in the native app, or on Lovable preview addresses.
const SW_URL = "/sw.js";
const PREVIEW_DOMAINS = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const DEV_PROJECT_LABEL = /^project--.+-dev$/;
// Pages kept ready so the app opens offline even on a section not visited yet.
const SHELL_PAGES = [
  "/",
  "/bible",
  "/wwjd",
  "/enoch",
  "/enoch/thomas",
  "/search",
  "/prayers",
  "/quotes",
];

function isRefusedHost(hostname: string): boolean {
  const label = hostname.split(".")[0] ?? "";
  if (PREVIEW_DOMAINS.some((domain) => hostname.endsWith(domain))) {
    if (PREVIEW_LABEL.test(label) || DEV_PROJECT_LABEL.test(label)) return true;
  }
  return (
    hostname === "lovableproject.com" ||
    hostname.endsWith(".lovableproject.com") ||
    hostname === "lovableproject-dev.com" ||
    hostname.endsWith(".lovableproject-dev.com") ||
    hostname === "beta.lovable.dev" ||
    hostname.endsWith(".beta.lovable.dev")
  );
}

export function shouldRegisterServiceWorker(
  hostname: string,
  search: string,
  inIframe: boolean,
  isProd: boolean,
  isNative = false,
): boolean {
  if (!isProd || inIframe || isNative) return false;
  if (new URLSearchParams(search).get("sw") === "off") return false;
  return !isRefusedHost(hostname.toLowerCase());
}

async function unregisterAppWorkers(): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    registrations
      .filter((r) => {
        const url = r.active?.scriptURL ?? r.waiting?.scriptURL ?? r.installing?.scriptURL;
        return url !== undefined && new URL(url).pathname === SW_URL;
      })
      .map((r) => r.unregister()),
  );
}

export async function registerServiceWorker(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  let inIframe = true;
  try {
    inIframe = window.self !== window.top;
  } catch {
    inIframe = true;
  }
  const allowed = shouldRegisterServiceWorker(
    window.location.hostname,
    window.location.search,
    inIframe,
    import.meta.env.PROD,
    Capacitor.isNativePlatform(),
  );
  if (!allowed) {
    await unregisterAppWorkers().catch(() => undefined);
    return;
  }
  try {
    const registration = await navigator.serviceWorker.register(SW_URL);
    await navigator.serviceWorker.ready;
    const cache = await caches.open(`workbox-runtime-${registration.scope}`);
    const pages = new Set([window.location.pathname, ...SHELL_PAGES]);
    await Promise.all(
      [...pages].map(async (path) => {
        if (!(await cache.match(path))) await cache.add(path);
      }),
    );
  } catch {
    // Offline reading is an extra; the app works online without it.
  }
}
