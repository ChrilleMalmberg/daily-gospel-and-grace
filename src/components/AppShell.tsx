import { Link } from "@tanstack/react-router";
import { BookOpen, CircleHelp, HandHeart, Quote, ScrollText, Search, Sun } from "lucide-react";
import type { ReactNode } from "react";

import { InstallButton } from "@/components/InstallButton";

const NAV = [
  { to: "/", label: "Today", icon: Sun, exact: true },
  { to: "/bible", label: "Bible", icon: BookOpen, exact: false },
  { to: "/wwjd", label: "WWJD", icon: CircleHelp, exact: false },
  { to: "/enoch", label: "Enoch", icon: ScrollText, exact: false },
  { to: "/search", label: "Search", icon: Search, exact: false },
  { to: "/prayers", label: "Prayers", icon: HandHeart, exact: false },
  { to: "/quotes", label: "Quotes", icon: Quote, exact: false },
] as const;

function CrossMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M28 8h8v16h14v8H36v24h-8V32H14v-8h14z" fill="currentColor" />
    </svg>
  );
}

/** Sidebar on wide screens (Windows first), bottom bar on phones. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="hidden bg-sidebar text-sidebar-foreground md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-between md:px-5 md:py-8">
        <div>
          <Link to="/" className="flex items-center gap-3 px-2">
            <CrossMark className="size-9 shrink-0 text-sidebar-primary" />
            <span>
              <span className="block font-display text-3xl leading-none font-semibold">
                My Faith
              </span>
              <span className="label-caps mt-1 block text-[0.625rem] text-sidebar-primary">
                King James Bible
              </span>
            </span>
          </Link>
          <nav aria-label="Main" className="mt-10 space-y-1">
            {NAV.map(({ to, label, icon: Icon, exact }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact, includeSearch: false }}
                className="label-caps flex items-center gap-3 rounded-md px-4 py-3 text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-hidden"
                activeProps={{
                  className: "bg-sidebar-accent text-sidebar-primary",
                  "aria-current": "page",
                }}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="space-y-4">
          <InstallButton />
          <p className="px-2 text-sm leading-snug text-sidebar-foreground/60 italic">
            The just shall live by faith.
            <span className="label-caps mt-1 block text-[0.625rem] not-italic">Romans 1:17</span>
          </p>
        </div>
      </aside>

      <div className="min-w-0 pb-20 md:pb-0">
        <header className="flex items-center gap-3 bg-sidebar px-5 py-4 text-sidebar-foreground md:hidden">
          <CrossMark className="size-7 shrink-0 text-sidebar-primary" />
          <span className="font-display text-2xl leading-none font-semibold">My Faith</span>
        </header>
        <main className="mx-auto w-full max-w-3xl px-5 py-10 md:px-10 md:py-14">{children}</main>
      </div>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-7 border-t border-sidebar-border bg-sidebar text-sidebar-foreground md:hidden"
      >
        {NAV.map(({ to, label, icon: Icon, exact }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact, includeSearch: false }}
            className="flex flex-col items-center gap-1 px-0.5 py-3 text-[0.6875rem] text-sidebar-foreground/70"
            activeProps={{ className: "text-sidebar-primary", "aria-current": "page" }}
          >
            <Icon className="size-5" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageHeading({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <header className="mb-10">
      <p className="label-caps text-primary">{eyebrow}</p>
      <h1 className="mt-2 text-5xl md:text-6xl">{title}</h1>
      {lede && <p className="mt-4 max-w-xl text-muted-foreground">{lede}</p>}
    </header>
  );
}
