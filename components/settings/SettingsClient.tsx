"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useState } from "react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";

type Section = "venues" | "risk" | "notifications" | "account";

interface Venue {
  id: string;
  name: string;
  type: string;
  connected: boolean;
  lastSync: string | null;
}

interface NotifChannel {
  id: "inapp" | "email" | "webhook";
  label: string;
  enabled: boolean;
  note: string;
}

const VENUES: Venue[] = [
  {
    id: "drift",
    name: "Drift",
    type: "Perpetuals",
    connected: true,
    lastSync: "4s ago",
  },
  {
    id: "pmamm",
    name: "pm-AMM",
    type: "Prediction markets",
    connected: true,
    lastSync: "4s ago",
  },
  {
    id: "jup",
    name: "Jupiter Perps",
    type: "Perpetuals",
    connected: false,
    lastSync: null,
  },
  {
    id: "pyth",
    name: "Pyth",
    type: "Price feeds",
    connected: true,
    lastSync: "1s ago",
  },
];

export function SettingsClient() {
  const { publicKey, connected, disconnect } = useWallet();
  const { setVisible } = useWalletModal();
  const [section, setSection] = useState<Section>("venues");
  const [venues, setVenues] = useState<Venue[]>(VENUES);
  const [maxExposure, setMaxExposure] = useState(15000);
  const [defaultHedge, setDefaultHedge] = useState(5000);
  const [autoHedge, setAutoHedge] = useState(false);
  const [riskTolerance, setRiskTolerance] = useState(40);
  const [channels, setChannels] = useState<NotifChannel[]>([
    { id: "inapp", label: "In-app", enabled: true, note: "Always on" },
    {
      id: "email",
      label: "Email",
      enabled: true,
      note: "High and medium only",
    },
    {
      id: "webhook",
      label: "Webhook",
      enabled: false,
      note: "For bots and platforms",
    },
  ]);
  const [webhookUrl, setWebhookUrl] = useState("");
  const [dirty, setDirty] = useState(false);

  function touch() {
    setDirty(true);
  }

  function toggleVenue(id: string) {
    setVenues((vs) =>
      vs.map((v) =>
        v.id === id
          ? {
              ...v,
              connected: !v.connected,
              lastSync: !v.connected ? "just now" : null,
            }
          : v,
      ),
    );
    touch();
  }

  function toggleChannel(id: string) {
    if (id === "inapp") return;
    setChannels((cs) =>
      cs.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c)),
    );
    touch();
  }

  async function save() {
    await new Promise((r) => setTimeout(r, 700));
    setDirty(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5">
      <nav className="space-y-1">
        {(["venues", "risk", "notifications", "account"] as Section[]).map(
          (s) => (
            <button
              key={s}
              onClick={() => setSection(s)}
              className={`w-full text-left h-9 px-3 rounded-md text-sm transition-colors duration-fast ${
                section === s
                  ? "bg-surface-2 text-text-hi border border-border-soft"
                  : "text-text-mid hover:text-text-hi hover:bg-surface-2/50"
              }`}
            >
              {s === "venues"
                ? "Venues"
                : s === "risk"
                  ? "Risk profile"
                  : s === "notifications"
                    ? "Notifications"
                    : "Account"}
            </button>
          ),
        )}
      </nav>

      <div className="space-y-5">
        {section === "venues" && (
          <Panel>
            <PanelHeader
              title="Connected venues"
              meta="Fonidara reads positions from these and prices hedges against them."
            />
            <div className="divide-y divide-[var(--border-hair)]">
              {venues.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <div className="text-sm text-text-hi">{v.name}</div>
                    <div className="text-2xs text-text-lo">
                      {v.type}
                      {v.connected && v.lastSync
                        ? ` · synced ${v.lastSync}`
                        : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${v.connected ? "bg-long-500" : "bg-ink-500"}`}
                    />
                    <Button
                      variant={v.connected ? "secondary" : "primary"}
                      size="sm"
                      onClick={() => toggleVenue(v.id)}
                    >
                      {v.connected ? "Disconnect" : "Connect"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        )}

        {section === "risk" && (
          <>
            <Panel>
              <PanelHeader
                title="Risk profile"
                meta="Used to compute your risk score and default hedge sizes."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <label className="block">
                  <span className="text-2xs uppercase tracking-wide text-text-lo">
                    Max event exposure (USD)
                  </span>
                  <input
                    type="number"
                    value={maxExposure}
                    onChange={(e) => {
                      setMaxExposure(Number(e.target.value));
                      touch();
                    }}
                    className="mt-2 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                  />
                </label>
                <label className="block">
                  <span className="text-2xs uppercase tracking-wide text-text-lo">
                    Default hedge size (USD)
                  </span>
                  <input
                    type="number"
                    value={defaultHedge}
                    onChange={(e) => {
                      setDefaultHedge(Number(e.target.value));
                      touch();
                    }}
                    className="mt-2 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                  />
                </label>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xs uppercase tracking-wide text-text-lo">
                    Risk tolerance
                  </span>
                  <span className="text-2xs font-data text-text-mid">
                    {riskTolerance}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={riskTolerance}
                  onChange={(e) => {
                    setRiskTolerance(Number(e.target.value));
                    touch();
                  }}
                  className="w-full accent-[var(--signal-500)]"
                />
                <div className="flex justify-between text-2xs text-text-lo mt-1">
                  <span>Conservative</span>
                  <span>Aggressive</span>
                </div>
              </div>
            </Panel>
            <Panel>
              <PanelHeader
                title="Automation"
                meta="Defaults for the rules engine."
              />
              <label className="flex items-center justify-between py-2 cursor-pointer">
                <div>
                  <div className="text-sm text-text-hi">
                    Auto-hedge on event proximity
                  </div>
                  <div className="text-2xs text-text-lo">
                    If enabled, Fonidara will suggest a hedge automatically when
                    an event is within 2 hours.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={autoHedge}
                  onChange={(e) => {
                    setAutoHedge(e.target.checked);
                    touch();
                  }}
                  className="accent-[var(--signal-500)] h-4 w-4"
                />
              </label>
            </Panel>
          </>
        )}

        {section === "notifications" && (
          <>
            <Panel>
              <PanelHeader
                title="Channels"
                meta="Where Fonidara reaches you."
              />
              <div className="divide-y divide-[var(--border-hair)]">
                {channels.map((c) => (
                  <label
                    key={c.id}
                    className={`flex items-center justify-between py-4 ${c.id === "inapp" ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div>
                      <div className="text-sm text-text-hi">{c.label}</div>
                      <div className="text-2xs text-text-lo">{c.note}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={c.enabled}
                      disabled={c.id === "inapp"}
                      onChange={() => toggleChannel(c.id)}
                      className="accent-[var(--signal-500)] h-4 w-4 disabled:opacity-60"
                    />
                  </label>
                ))}
              </div>
            </Panel>
            {channels.find((c) => c.id === "webhook")?.enabled && (
              <Panel>
                <PanelHeader
                  title="Webhook"
                  meta="Fonidara POSTs alert payloads to this URL."
                />
                <div className="flex items-center gap-2">
                  <input
                    value={webhookUrl}
                    onChange={(e) => {
                      setWebhookUrl(e.target.value);
                      touch();
                    }}
                    placeholder="https://your-app.com/fonidara/webhook"
                    className="flex-1 h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                  />
                  <Button variant="secondary" size="sm" disabled={!webhookUrl}>
                    Test
                  </Button>
                </div>
                <p className="text-2xs text-text-lo mt-3">
                  Last delivery: never. A test sends a sample payload.
                </p>
              </Panel>
            )}
          </>
        )}

        {section === "account" && (
          <>
            <Panel>
              <PanelHeader
                title="Wallet"
                meta="The address Fonidara reads and hedges from."
              />
              {connected && publicKey ? (
                <div className="flex items-center gap-2 px-3 h-10 rounded-md border border-border-soft bg-surface-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-long-500" />
                  <code className="text-xs font-data text-text-mid">
                    {publicKey.toBase58().slice(0, 4)}…
                    {publicKey.toBase58().slice(-4)}
                  </code>
                  <button
                    onClick={() =>
                      navigator.clipboard?.writeText(publicKey.toBase58())
                    }
                    className="ml-auto text-2xs text-signal-600 hover:text-signal-700 transition-colors duration-fast"
                  >
                    Copy
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3 px-3 h-10 rounded-md border border-border-soft bg-surface-2">
                  <span className="text-sm text-text-lo">
                    No wallet connected
                  </span>
                  <button
                    onClick={() => setVisible(true)}
                    className="h-7 px-2.5 rounded-sm bg-signal-500 text-text-inv text-2xs font-medium hover:bg-signal-600 transition-colors duration-fast"
                  >
                    Connect
                  </button>
                </div>
              )}
            </Panel>
            <Panel>
              <PanelHeader title="Profile" meta="Display only." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-2xs uppercase tracking-wide text-text-lo">
                    Display name
                  </span>
                  <input
                    defaultValue="Treasury desk"
                    onChange={touch}
                    className="mt-2 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                  />
                </label>
                <label className="block">
                  <span className="text-2xs uppercase tracking-wide text-text-lo">
                    Timezone
                  </span>
                  <select
                    defaultValue="UTC"
                    onChange={touch}
                    className="mt-2 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                  >
                    <option>UTC</option>
                    <option>America/New_York</option>
                    <option>Europe/London</option>
                    <option>Asia/Singapore</option>
                  </select>
                </label>
              </div>
            </Panel>
            <Panel>
              <PanelHeader title="Danger zone" meta="Irreversible actions." />
              <Button
                variant="danger"
                size="sm"
                disabled={!connected}
                onClick={() => {
                  disconnect();
                  setVenues(
                    VENUES.map((v) => ({
                      ...v,
                      connected: false,
                      lastSync: null,
                    })),
                  );
                }}
              >
                Disconnect
              </Button>
            </Panel>
          </>
        )}

        {dirty && (
          <div className="sticky bottom-0 flex items-center justify-between gap-4 p-4 rounded-lg border border-border-strong bg-surface shadow-2">
            <span className="text-sm text-text-mid">
              You have unsaved changes.
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setDirty(false);
                  setVenues(VENUES);
                }}
              >
                Discard
              </Button>
              <Button size="sm" onClick={save}>
                Save changes
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
