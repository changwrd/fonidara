"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const tabs = [
  { href: "/app", label: "Home", icon: "grid" },
  { href: "/app/hedge", label: "Hedge", icon: "shield" },
  { href: "/app/rules", label: "Rules", icon: "rules" },
  { href: "/app/positions", label: "Positions", icon: "list" },
  { href: "/app/settings", label: "You", icon: "gear" },
];

export function MobileTabBar({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav
      className={cn(
        "h-14 border-t border-border-hair bg-surface/95 backdrop-blur pb-[env(safe-area-inset-bottom)]",
        className,
      )}
    >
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
      </div>
    </nav>
  );
}

function TabIcon({ name, active }: { name: string; active: boolean }) {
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
    case "rules":
      return (
        <svg {...common}>
          <circle
            cx="3"
            cy="8"
            r="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="13"
            cy="3.5"
            r="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="13"
            cy="12.5"
            r="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4.5 8 8 8m0 0 3.5-4.5M8 8l3.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="8" cy="8" r="1" fill="currentColor" />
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
    case "gear":
      return (
        <svg {...common}>
          <circle
            cx="8"
            cy="8"
            r="2.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4"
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
