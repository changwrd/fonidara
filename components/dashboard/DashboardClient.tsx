"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { DataValue } from "@/components/ui/DataValue";
import { EventChip } from "@/components/ui/EventChip";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonPanelRows } from "@/components/ui/Skeleton";
import { MarketContext } from "./MarketContext";
import { Countdown } from "./Countdown";
import type { ExposureSummary, Position, UpcomingEvent } from "@/lib/types";
import { MarketIcon } from "../ui/MarketIcon";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useToast } from "../ui/Toast";

type Range = "1H" | "24H" | "7D" | "30D";

const RANGE_POINTS: Record<Range, number[]> = {
  "1H": [0, 4, -2, 6, 3, -5, -12, -9, -11, -12.4],
  "24H": [2, 5, 4, 1, -3, -6, -4, -8, -10, -12.4],
  "7D": [8, 6, 9, 4, 0, -3, -6, -4, -9, -12.4],
  "30D": [18, 12, 14, 9, 11, 5, 2, -2, -7, -12.4],
};

export function DashboardClient({
  initialExposure,
  events,
  nextEventInMs,
}: {
  initialExposure: ExposureSummary;
  events: UpcomingEvent[];
  nextEventInMs: number;
}) {
  const { toast } = useToast();
  const { publicKey, connected } = useWallet();
  const { setVisible } = useWalletModal();
  const [exposure, setExposure] = useState<ExposureSummary>(initialExposure);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [range, setRange] = useState<Range>("24H");
  const [venue, setVenue] = useState<string>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const address = publicKey?.toBase58() ?? null;

  const [activeWallet, setActiveWallet] = useState<string>(
    "DemoWallet111111111111111111111111111111111",
  );
  const [userChoseDemo, setUserChoseDemo] = useState(true);
  const syncAndLoad = useCallback(async (wallet: string) => {
    // 1. Sync: reads Drift, writes to DB
    setSyncing(true);
    try {
      await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress: wallet }),
      });
    } finally {
      setSyncing(false);
    }

    // 2. Read fresh data from our API
    const res = await fetch(`/api/exposure?wallet=${wallet}`);
    if (!res.ok) throw new Error(`Exposure request failed: ${res.status}`);
    const data: ExposureSummary = await res.json();
    setExposure(data);
  }, []);

  // Auto-switch to live wallet when connected, unless they explicitly clicked "Demo Data"
  useEffect(() => {
    if (connected && publicKey && !userChoseDemo) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveWallet(publicKey.toBase58());
    }
  }, [connected, publicKey, userChoseDemo]);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        // 1. If it's a real wallet, sync it first
        if (activeWallet !== "DemoWallet111111111111111111111111111111111") {
          const syncRes = await fetch("/api/sync", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ walletAddress: activeWallet }),
          });
          if (!syncRes.ok) throw new Error("Sync failed");
        }

        // 2. Fetch the updated data from DB
        const res = await fetch(`/api/exposure?wallet=${activeWallet}`);
        if (!res.ok) throw new Error("Fetch failed");

        const data = await res.json();
        if (!cancelled) setExposure(data);

        // 3. Show success toast only if we synced a live wallet
        if (
          activeWallet !== "DemoWallet111111111111111111111111111111111" &&
          !cancelled
        ) {
          toast("Positions synced successfully", "success");
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to load live data:", err);
          toast("Failed to load live data. Please try again.", "error");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [activeWallet, toast]);

  // Hooks must stay above any early return
  const venues = useMemo(
    () => [
      "all",
      ...Array.from(new Set(exposure.positions.map((p) => p.venue))),
    ],
    [exposure.positions],
  );
  const rows = useMemo(
    () =>
      exposure.positions.filter((p) => venue === "all" || p.venue === venue),
    [exposure.positions, venue],
  );

  async function refresh() {
    if (!address) return;
    setRefreshing(true);
    try {
      await syncAndLoad(address);
    } catch (err) {
      console.error("Refresh failed:", err);
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <div className="space-y-5">
      {syncing && (
        <div className="bg-signal-500 text-white text-sm px-4 py-2 rounded-md animate-pulse">
          Syncing positions from Drift protocol...
        </div>
      )}

      {/* ---------- top row ---------- */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <Panel className="xl:col-span-2">
          <PanelHeader
            title="Net event exposure"
            meta={
              loading ? "Loading..." : "Live from Drift · refreshed just now"
            }
            action={
              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    if (activeWallet.startsWith("Demo")) {
                      // Currently in Demo, switch to Live
                      if (publicKey) {
                        setUserChoseDemo(false);
                        setActiveWallet(publicKey.toBase58());
                      } else {
                        setVisible(true);
                        setUserChoseDemo(false);
                      }
                    } else {
                      // Currently in Live, switch to Demo
                      setUserChoseDemo(true);
                      setActiveWallet(
                        "DemoWallet111111111111111111111111111111111",
                      );
                    }
                  }}
                >
                  {activeWallet.startsWith("Demo")
                    ? "Switch to Live"
                    : "Switch to Demo"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={refresh}
                  loading={refreshing}
                >
                  Refresh
                </Button>
              </div>
            }
          />

          {loading ? (
            <SkeletonPanelRows rows={4} />
          ) : (
            <div className="grid grid-cols-2 gap-5 mb-6">
              <Stat
                label="Total notional"
                value={exposure.notional}
                format="usd"
              />
              <Stat
                label="At-risk to next event"
                value={exposure.atRisk}
                format="usd"
                signed
                tone="auto"
              />
              <Stat label="Open hedges" value={exposure.openHedges} />
              <Stat label="Risk score" value={exposure.riskScore} tone="warn" />
            </div>
          )}
          <ExposureChart
            points={RANGE_POINTS[range]}
            range={range}
            onRangeChange={setRange}
          />
        </Panel>

        <Panel>
          <PanelHeader title="Risk score" meta="Composite breakdown" />
          <div className="flex items-end gap-2 mb-5">
            <DataValue value={exposure.riskScore} size="xl" tone="warn" />
            <span className="text-xs text-text-lo mb-1">/ 100</span>
          </div>
          <div className="space-y-3">
            {[
              { label: "Concentration", value: 74 },
              { label: "Leverage", value: 61 },
              { label: "Event proximity", value: 88 },
            ].map((c) => (
              <div key={c.label}>
                <div className="flex items-center justify-between text-2xs text-text-lo mb-1">
                  <span>{c.label}</span>
                  <span className="font-data">{c.value}</span>
                </div>
                <div className="h-1.5 rounded-full bg-surface-3 overflow-hidden">
                  <div
                    className="h-full bg-warn-500"
                    style={{ width: `${c.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <PanelHeader
            title="Next event"
            action={<EventChip kind="cpi" proximity="imminent" />}
          />
          <div className="space-y-4">
            <div>
              <div className="text-2xs uppercase tracking-wide text-text-lo mb-1">
                Fires in
              </div>
              <div className="font-display text-2xl tracking-tight text-text-hi">
                <Countdown inMs={nextEventInMs} />
              </div>
            </div>
            <Stat
              label="Your exposure"
              value={exposure.nextEventExposure}
              format="usd"
              signed
            />
            <ButtonLink href="/app/hedge" size="sm" className="w-full">
              Hedge this event
            </ButtonLink>
          </div>
        </Panel>
      </section>

      {/* ---------- middle row ---------- */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Panel className="xl:col-span-2" inset>
          <div className="p-[var(--panel-pad)] flex items-center justify-between gap-4 flex-wrap">
            <PanelHeader
              title="Positions"
              meta="Aggregated across connected venues"
              className="mb-0"
            />
            <div className="flex items-center gap-1.5">
              {venues.map((v) => (
                <button
                  key={v}
                  onClick={() => setVenue(v)}
                  className={`h-7 px-2.5 rounded-sm text-2xs uppercase tracking-wide border transition-colors duration-fast ${
                    venue === v
                      ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                      : "border-border-hair text-text-lo hover:text-text-hi"
                  }`}
                >
                  {v === "all" ? "All" : v}
                </button>
              ))}
            </div>
          </div>
          {loading ? (
            <div className="px-[var(--panel-pad)] pb-4">
              <SkeletonPanelRows rows={4} />
            </div>
          ) : rows.length === 0 ? (
            <EmptyState
              title="No positions"
              body="No open positions on the selected venue."
            />
          ) : (
            <div className="max-h-[340px] overflow-y-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-2xs uppercase tracking-wide text-text-lo border-t border-border-hair">
                    <th className="text-left font-normal px-[var(--panel-pad)] py-2">
                      Venue
                    </th>
                    <th className="text-left font-normal py-2">Market</th>
                    <th className="text-left font-normal py-2">Side</th>
                    <th className="text-right font-normal py-2">Size</th>
                    <th className="text-right font-normal py-2">PnL</th>
                    <th className="text-right font-normal px-[var(--panel-pad)] py-2">
                      Exposure
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <PositionRow
                      key={p.id}
                      p={p}
                      open={expanded === p.id}
                      onToggle={() =>
                        setExpanded(expanded === p.id ? null : p.id)
                      }
                    />
                  ))}
                </tbody>
              </table>
              <div className="px-[var(--panel-pad)] py-3 border-t border-border-hair flex justify-end">
                <ButtonLink
                  href="/app/positions"
                  variant="ghost"
                  size="sm"
                  className="text-signal-600"
                >
                  View all positions →
                </ButtonLink>
              </div>
            </div>
          )}
        </Panel>

        <div className="space-y-5">
          <Panel>
            <PanelHeader
              title="Suggested hedges"
              meta="Auto-generated for your largest exposures"
            />
            <div className="space-y-3">
              {[
                { market: "CPI > 3.2%", size: 12400, cost: 38 },
                { market: "SOL-PERP", size: 18200, cost: 74 },
              ].map((h) => (
                <div
                  key={h.market}
                  className="flex items-center justify-between gap-3 py-2 border-b border-border-hair last:border-0"
                >
                  <div className="min-w-0">
                    <div className="text-sm text-text-hi truncate">
                      {h.market}
                    </div>
                    <div className="text-2xs text-text-lo">
                      <DataValue value={h.size} format="usd" size="sm" /> · cost{" "}
                      <DataValue value={h.cost} format="usd" size="sm" />
                    </div>
                  </div>
                  <ButtonLink href="/app/hedge" variant="secondary" size="sm">
                    Hedge
                  </ButtonLink>
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              title="Recent activity"
              meta="Hedges and rule triggers"
            />
            <div className="space-y-3">
              {[
                {
                  t: "Hedge filled",
                  d: "CPI hedge $12,400 · $38",
                  w: "2h ago",
                },
                { t: "Rule armed", d: "Cut leverage before CPI", w: "1h ago" },
                {
                  t: "Alert",
                  d: "CPI in 2h — exposure −$12,400",
                  w: "12m ago",
                },
              ].map((a) => (
                <div key={a.t + a.w} className="flex items-start gap-3 py-1.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-signal-500 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm text-text-hi">{a.t}</div>
                    <div className="text-2xs text-text-lo">{a.d}</div>
                  </div>
                  <span className="text-2xs text-text-lo shrink-0">{a.w}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <MarketContext />

      {/* ---------- bottom row: upcoming events ---------- */}
      <Panel>
        <PanelHeader title="Upcoming events" meta="Your exposure to each" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {events.map((e) => (
            <div
              key={e.id}
              className="p-4 rounded-md border border-border-soft bg-surface-2"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-sm text-text-hi truncate">{e.label}</span>
                <EventChip kind={e.kind} />
              </div>
              <div className="text-2xs text-text-lo mb-3">{e.when}</div>
              <div className="flex items-center justify-between">
                <span className="text-2xs uppercase tracking-wide text-text-lo">
                  Exposure
                </span>
                <DataValue value={e.exposure} format="usd" signed size="sm" />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------- subparts */

function ExposureChart({
  points,
  range,
  onRangeChange,
}: {
  points: number[];
  range: Range;
  onRangeChange: (r: Range) => void;
}) {
  const w = 100,
    h = 36;
  const min = Math.min(...points),
    max = Math.max(...points);
  const span = max - min || 1;
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - ((p - min) / span) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  const area = `${path} L${w},${h} L0,${h} Z`;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="text-2xs uppercase tracking-wide text-text-lo">
          Net exposure
        </div>
        <div className="flex items-center gap-1">
          {(["1H", "24H", "7D", "30D"] as Range[]).map((r) => (
            <button
              key={r}
              onClick={() => onRangeChange(r)}
              className={`h-6 px-2 rounded-sm text-2xs border transition-colors duration-fast ${
                range === r
                  ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                  : "border-border-hair text-text-lo hover:text-text-hi"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        className="w-full h-24"
      >
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--signal-500)"
              stopOpacity="0.25"
            />
            <stop offset="100%" stopColor="var(--signal-500)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#fill)" />
        <path
          d={path}
          fill="none"
          stroke="var(--signal-500)"
          strokeWidth="0.7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

function PositionRow({
  p,
  open,
  onToggle,
}: {
  p: Position;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <tr
        onClick={onToggle}
        className="border-t border-border-hair hover:bg-surface-2/60 cursor-pointer"
      >
        <td className="px-[var(--panel-pad)] py-2.5 text-text-mid">
          {p.venue}
        </td>
        <td className="py-2.5">
          <MarketIcon symbol={p.market} />
        </td>
        <td className="py-2.5">
          <span
            className={`text-2xs uppercase tracking-wide ${
              p.side === "long" ? "text-long-500" : "text-short-500"
            }`}
          >
            {p.side}
          </span>
        </td>
        <td className="py-2.5 text-right">
          <DataValue value={p.size} size="sm" />
        </td>
        <td className="py-2.5 text-right">
          <DataValue value={p.pnl} format="usd" signed size="sm" />
        </td>
        <td className="px-[var(--panel-pad)] py-2.5 text-right">
          <DataValue value={p.exposure} format="usd" signed size="sm" />
        </td>
      </tr>
      {open && (
        <tr className="bg-surface-2/40">
          <td colSpan={6} className="px-[var(--panel-pad)] py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              <Stat label="Entry" value={p.entry} format="usd" />
              <Stat label="Size" value={p.size} />
              <Stat label="PnL" value={p.pnl} format="usd" signed />
              <div className="flex items-end">
                <ButtonLink href="/app/hedge" variant="secondary" size="sm">
                  Hedge this position
                </ButtonLink>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
