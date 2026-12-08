"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { cn } from "@/lib/cn";
import { Wordmark } from "@/components/brand/Wordmark";
import { useState } from "react";

const nav = [
  { href: "/app", label: "Dashboard", icon: "grid" },
  { href: "/app/hedge", label: "Hedge", icon: "shield" },
  { href: "/app/rules", label: "Rules", icon: "rules" },
  { href: "/app/positions", label: "Positions", icon: "list" },
  { href: "/app/alerts", label: "Alerts", icon: "bell" },
  { href: "/app/developer", label: "Developer", icon: "code" },
  { href: "/app/settings", label: "Settings", icon: "gear" },
];

export function LeftRail({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <aside
      className={cn(
        "w-[var(--rail-w)] h-dvh flex flex-col border-r border-border-hair bg-surface",
        className,
      )}
    >
      <div className="h-[var(--nav-h)] flex items-center px-5 border-b border-border-hair">
        <Link
          href="/"
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-500/60"
        >
          <Wordmark />
        </Link>
      </div>
      <nav className="flex-1 py-4 px-3 space-y-2">
        {nav.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/app" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 h-11 px-3 rounded-md text-base transition-colors duration-fast",
                active
                  ? "bg-surface-2 text-text-hi border border-border-soft"
                  : "text-text-mid hover:text-text-hi hover:bg-surface-2",
              )}
            >
              <NavIcon name={item.icon} active={active} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border-hair">
        <WalletPill />
      </div>
    </aside>
  );
}

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const cls = active ? "text-signal-500" : "text-text-lo";
  const common = {
    width: 25,
    height: 25,
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": true,
    className: cls,
  } as const;

  switch (name) {
    case "grid": // Dashboard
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
    case "shield": // Hedge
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
    case "rules": // Rules — a branching decision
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
    case "list": // Positions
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
    case "bell": // Alerts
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
    case "code": // Developer
      return (
        <svg {...common}>
          <path
            d="M5.5 5 2 8l3.5 3M10.5 5 14 8l-3.5 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 3.5 7 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "gear": // Settings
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

function WalletPill() {
  const { publicKey, connected, connecting, disconnect } = useWallet();
  const { setVisible } = useWalletModal();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (connecting) {
    return (
      <div className="flex items-center gap-2 px-2.5 h-9 w-full rounded-md border border-border-soft bg-surface-2">
        <span className="h-1.5 w-1.5 rounded-full bg-warn-500 animate-pulse" />
        <span className="text-xs text-text-lo">Connecting…</span>
      </div>
    );
  }

  if (!connected || !publicKey) {
    return (
      <button
        onClick={() => setVisible(true)}
        className="w-full h-9 rounded-md bg-signal-500 text-text-inv text-sm font-medium hover:bg-signal-600 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-500/60"
      >
        Connect wallet
      </button>
    );
  }

  const addr = publicKey.toBase58();

  return (
    <>
      <button
        onClick={() => setConfirmOpen(true)}
        className="flex items-center gap-2 px-2.5 h-9 w-full rounded-md border border-border-soft bg-surface-2 text-sm hover:bg-surface-3 transition-colors duration-fast"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-long-500" />
        <span className="font-data text-xs text-text-mid truncate">
          {addr.slice(0, 4)}…{addr.slice(-4)}
        </span>
      </button>

      {confirmOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-surface border border-border-soft p-6 rounded-xl shadow-2 max-w-sm w-full">
            <h3 className="font-display text-lg text-text-hi mb-2">
              Disconnect Wallet?
            </h3>
            <p className="text-sm text-text-mid mb-6">
              You will need to reconnect to view your live positions and execute
              hedges.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setConfirmOpen(false)}
                className="h-9 px-4 rounded-md text-sm text-text-mid hover:text-text-hi hover:bg-surface-2 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  disconnect();
                  setConfirmOpen(false);
                }}
                className="h-9 px-4 rounded-md text-sm font-medium bg-short-500 text-white hover:bg-short-600 transition-colors"
              >
                Disconnect
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
