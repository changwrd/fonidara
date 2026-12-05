"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Wordmark } from "@/components/brand/Wordmark";

const titles: Record<string, string> = {
  "/app": "Dashboard",
  "/app/hedge": "Hedge Engine",
  "/app/rules": "Rules",
  "/app/positions": "Positions",
  "/app/alerts": "Alerts",
  "/app/developer": "Developer",
  "/app/settings": "Settings",
};

export function TopBar() {
  const pathname = usePathname();
  const title = titles[pathname] ?? "Fonidara";

  return (
    <header className="h-[var(--nav-h)] sticky top-0 z-nav bg-bg/85 backdrop-blur border-b border-border-hair">
      <div className="h-full px-5 md:px-7 max-w-[var(--content-max)] mx-auto flex items-center justify-between gap-4">
        {/* Left: Mobile Wordmark + Page Title */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            aria-label="Fonidara home"
            className="lg:hidden shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-500/60"
          >
            <Wordmark />
          </Link>
          <span
            className="lg:hidden h-4 w-px bg-border-soft shrink-0"
            aria-hidden
          />
          <h1 className="font-display text-md text-text-hi tracking-tight truncate">
            {title}
          </h1>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/app/alerts"
            className="relative h-8 w-8 rounded-md border border-border-soft bg-surface-2 hover:bg-surface-3 transition-colors duration-fast flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-500/60"
            aria-label="Alerts"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
              className="text-text-mid"
            >
              <path
                d="M4 6.5a4 4 0 0 1 8 0c0 2.5.8 3.6 1.5 4.3.3.3.1.7-.3.7H2.8c-.4 0-.6-.4-.3-.7C3.2 10.1 4 9 4 6.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M6.5 13.5a1.6 1.6 0 0 0 3 0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            {/* The dot is now conditional. We'll wire it to real data later, but for now it shows a dot as a placeholder */}
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-signal-500 ring-2 ring-surface-2" />
          </Link>
        </div>
      </div>
    </header>
  );
}
