"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const tabs = [
  { href: "/app", label: "Home", icon: "grid" },
  { href: "/app/hedge", label: "Hedge", icon: "shield" },
  { href: "/app/positions", label: "Positions", icon: "list" },
  { href: "/app/alerts", label: "Alerts", icon: "bell" },
];

const moreLinks = [
  { href: "/app/rules", label: "Rules" },
  { href: "/app/developer", label: "Developer" },
  { href: "/app/settings", label: "Settings" },
];

export function MobileTabBar({ className }: { className?: string }) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <>
      {moreOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[40]"
          onClick={() => setMoreOpen(false)}
        />
      )}
      <div className={cn("fixed bottom-0 inset-x-0 z-[50]", className)}>
        {moreOpen && (
          <div className="bg-surface border-t border-border-hair p-4 space-y-2 mb-14 mx-2 rounded-t-xl shadow-2 relative z-[50]">
            {moreLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMoreOpen(false)}
                className="block px-3 py-2 rounded-md text-sm text-text-hi hover:bg-surface-2"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}

        <nav className="h-14 border-t border-border-hair bg-surface/95 backdrop-blur pb-[env(safe-area-inset-bottom)] relative z-[50]">
          <div className="grid grid-cols-5 h-14">
            {tabs.map((t) => {
              const active = pathname === t.href;
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 text-2xs transition-colors duration-fast",
                    active ? "text-signal-500" : "text-text-lo",
                  )}
                >
                  <TabIcon name={t.icon} active={active} />
                  <span>{t.label}</span>
                </Link>
              );
            })}

            {/* More Button */}
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-2xs transition-colors duration-fast",
                moreOpen ? "text-signal-500" : "text-text-lo",
              )}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <circle cx="5" cy="12" r="2" fill="currentColor" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="19" cy="12" r="2" fill="currentColor" />
              </svg>
              <span>More</span>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}

function TabIcon({ name }: { name: string; active?: boolean }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": true,
  } as const;
  switch (name) {
    case "grid":
      return (
        <svg {...common}>
          <rect
            x="2"
            y="2"
            width="5"
            height="5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="9"
            y="2"
            width="5"
            height="5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="2"
            y="9"
            width="5"
            height="5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="9"
            y="9"
            width="5"
            height="5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path
            d="M8 1.5 13 3.5v4c0 3.2-2.1 5.8-5 7-2.9-1.2-5-3.8-5-7v-4L8 1.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M5.8 8 7.4 9.6 10.4 6.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "list":
      return (
        <svg {...common}>
          <path
            d="M5.5 3.5h9M5.5 8h9M5.5 12.5h9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="2.5" cy="3.5" r="1" fill="currentColor" />
          <circle cx="2.5" cy="8" r="1" fill="currentColor" />
          <circle cx="2.5" cy="12.5" r="1" fill="currentColor" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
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
      );
    default:
      return null;
  }
}
