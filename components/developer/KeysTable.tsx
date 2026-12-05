"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface Key {
  id: string;
  label: string;
  prefix: string;
  secret?: string;
  scopes: string[];
  created: string;
  lastUsed: string;
}

const SEED: Key[] = [
  {
    id: "k1",
    label: "Production",
    prefix: "fnd_live_7xKq",
    scopes: ["read", "quote", "execute"],
    created: "Nov 2",
    lastUsed: "4m ago",
  },
  {
    id: "k2",
    label: "Sandbox",
    prefix: "fnd_test_3fPn",
    scopes: ["read", "quote"],
    created: "Nov 9",
    lastUsed: "—",
  },
];

export function KeysTable() {
  const [keys, setKeys] = useState<Key[]>(SEED);
  const [revealed, setRevealed] = useState<Key | null>(null);

  function create() {
    const secret = `fnd_live_${Math.random().toString(36).slice(2, 18)}`;
    const key: Key = {
      id: `k_${Date.now()}`,
      label: "New key",
      prefix: secret.slice(0, 13),
      secret,
      scopes: ["read", "quote"],
      created: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      lastUsed: "—",
    };
    setKeys((ks) => [key, ...ks]);
    setRevealed(key);
  }

  function revoke(id: string) {
    setKeys((ks) => ks.filter((k) => k.id !== id));
    if (revealed?.id === id) setRevealed(null);
  }

  return (
    <div>
      <div className="flex items-center justify-end mb-3">
        <Button size="sm" onClick={create}>
          Create key
        </Button>
      </div>

      {revealed?.secret && (
        <div className="mb-4 p-4 rounded-md border border-warn-500/40 bg-warn-500/5">
          <div className="text-2xs uppercase tracking-wide text-warn-500 mb-2">
            Copy this key now — it won&apos;t be shown again
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs font-data text-text-hi break-all bg-surface-2 rounded px-2 py-1.5">
              {revealed.secret}
            </code>
            <button
              onClick={() => navigator.clipboard?.writeText(revealed.secret!)}
              className="text-2xs text-signal-600 hover:text-signal-700 shrink-0"
            >
              Copy
            </button>
          </div>
        </div>
      )}

      <div className="divide-y divide-[var(--border-hair)]">
        {keys.map((k) => (
          <div
            key={k.id}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div className="min-w-0">
              <div className="text-sm text-text-hi">{k.label}</div>
              <code className="text-2xs font-data text-text-lo">
                {k.prefix}…
              </code>
              <div className="flex gap-1 mt-1">
                {k.scopes.map((s) => (
                  <span
                    key={s}
                    className="h-4 px-1 rounded-xs bg-surface-2 text-2xs text-text-lo"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 text-2xs text-text-lo shrink-0">
              <span>Used {k.lastUsed}</span>
              <button
                onClick={() => revoke(k.id)}
                className="text-short-500 hover:text-short-600 transition-colors duration-fast"
              >
                Revoke
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
