"use client";

import { useState } from "react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { PositionsTable } from "@/components/positions/PositionsTable";
import {
  HedgeHistoryTable,
  type HedgeExecutionRow,
} from "@/components/positions/HedgeHistoryTable";
import {
  RuleTriggersTable,
  type RuleTriggerRow,
} from "@/components/positions/RuleTriggersTable";
import { ExportButton } from "@/components/positions/ExportButton";
import type { Position } from "@/lib/types";

type Tab = "positions" | "hedges" | "triggers";

const POSITIONS: Position[] = [
  {
    id: "1",
    venue: "Drift",
    market: "SOL-PERP",
    side: "long",
    size: 450,
    entry: 138.2,
    pnl: 4500,
    exposure: 66700,
  },
  {
    id: "2",
    venue: "Drift",
    market: "BTC-PERP",
    side: "long",
    size: 1.2,
    entry: 61200,
    pnl: 7248,
    exposure: 80640,
  },
  {
    id: "3",
    venue: "pm-AMM",
    market: "CPI > 3.2%",
    side: "long",
    size: 15000,
    entry: 0.42,
    pnl: -630,
    exposure: -28400,
  },
  {
    id: "4",
    venue: "Drift",
    market: "ETH-PERP",
    side: "short",
    size: 8.5,
    entry: 3240,
    pnl: 986,
    exposure: -26554,
  },
  {
    id: "5",
    venue: "Drift",
    market: "JUP-PERP",
    side: "long",
    size: 25000,
    entry: 0.82,
    pnl: 1250,
    exposure: 21250,
  },
  {
    id: "6",
    venue: "Drift",
    market: "WIF-PERP",
    side: "short",
    size: 1200,
    entry: 2.45,
    pnl: 312,
    exposure: -2940,
  },
  {
    id: "7",
    venue: "Drift",
    market: "USDC-SPOT",
    side: "long",
    size: 25000,
    entry: 1.0,
    pnl: 0,
    exposure: 25000,
  },
  {
    id: "8",
    venue: "Jupiter",
    market: "BONK-PERP",
    side: "long",
    size: 5000000,
    entry: 0.000028,
    pnl: -420,
    exposure: 140000,
  },
  {
    id: "9",
    venue: "Drift",
    market: "JTO-PERP",
    side: "long",
    size: 850,
    entry: 2.8,
    pnl: 245,
    exposure: 2380,
  },
  {
    id: "10",
    venue: "Drift",
    market: "PYTH-PERP",
    side: "short",
    size: 6000,
    entry: 0.55,
    pnl: 120,
    exposure: -3300,
  },
  {
    id: "11",
    venue: "Jupiter",
    market: "XRP-PERP",
    side: "long",
    size: 15000,
    entry: 0.52,
    pnl: 2400,
    exposure: 7800,
  },
  {
    id: "12",
    venue: "Drift",
    market: "DOGE-PERP",
    side: "long",
    size: 60000,
    entry: 0.14,
    pnl: 840,
    exposure: 8400,
  },
  {
    id: "13",
    venue: "Drift",
    market: "W-PERP",
    side: "short",
    size: 12000,
    entry: 0.48,
    pnl: -150,
    exposure: -5760,
  },
  {
    id: "14",
    venue: "Jupiter",
    market: "RAY-PERP",
    side: "long",
    size: 1500,
    entry: 1.72,
    pnl: 380,
    exposure: 2580,
  },
  {
    id: "15",
    venue: "Drift",
    market: "TNSR-PERP",
    side: "long",
    size: 4000,
    entry: 0.88,
    pnl: -210,
    exposure: 3520,
  },
  {
    id: "16",
    venue: "pm-AMM",
    market: "FOMC cut",
    side: "short",
    size: 5000,
    entry: 0.61,
    pnl: 84,
    exposure: 3050,
  },
  {
    id: "17",
    venue: "Drift",
    market: "SOL-PERP",
    side: "short",
    size: 120,
    entry: 152.4,
    pnl: -120,
    exposure: -18288,
  },
  {
    id: "18",
    venue: "Drift",
    market: "ETH-PERP",
    side: "long",
    size: 4.0,
    entry: 3050,
    pnl: 2100,
    exposure: 12200,
  },
  {
    id: "19",
    venue: "Jupiter",
    market: "JUP-PERP",
    side: "short",
    size: 5000,
    entry: 0.92,
    pnl: -350,
    exposure: -4600,
  },
  {
    id: "20",
    venue: "Drift",
    market: "BTC-PERP",
    side: "short",
    size: 0.2,
    entry: 68500,
    pnl: -420,
    exposure: -13440,
  },
  {
    id: "21",
    venue: "Drift",
    market: "USDT-SPOT",
    side: "long",
    size: 5000,
    entry: 1.0,
    pnl: 0,
    exposure: 5000,
  },
];

const HEDGES: HedgeExecutionRow[] = [
  {
    id: "h1",
    event: "US CPI print",
    venue: "pm-AMM",
    size: 12400,
    cost: 38,
    maxLoss: 421.6,
    tx: "sig_9f3c1a8b2e7d",
    when: "2h ago",
  },
  {
    id: "h2",
    event: "FOMC decision",
    venue: "pm-AMM",
    size: 5000,
    cost: 32,
    maxLoss: 170,
    tx: "sig_4a8f2b1c9e3d",
    when: "Yesterday",
  },
];

const TRIGGERS: RuleTriggerRow[] = [
  {
    id: "t1",
    rule: "Cut leverage before CPI",
    outcome: "Reduced",
    detail: "Reduced SOL-PERP 50%",
    value: 9100,
    when: "2h ago",
  },
  {
    id: "t2",
    rule: "Alert if net exposure exceeds $20k",
    outcome: "Alerted",
    detail: "Net exposure $20,400",
    value: 20400,
    when: "Yesterday",
  },
  {
    id: "t3",
    rule: "Hedge if CPI odds cross 65%",
    outcome: "Triggered",
    detail: "Odds 67% — hedged $5,000",
    value: 5000,
    when: "Yesterday",
  },
];

export default function PositionsPage() {
  const [tab, setTab] = useState<Tab>("positions");

  const totalNotional = POSITIONS.reduce((s, p) => s + Math.abs(p.exposure), 0);
  const netPnl = POSITIONS.reduce((s, p) => s + p.pnl, 0);
  const openHedges = HEDGES.length;
  const realized = HEDGES.reduce((s, h) => s + h.cost * -1, 0);

  const exportRows =
    tab === "positions"
      ? POSITIONS.map((p) => ({
          venue: p.venue,
          market: p.market,
          side: p.side,
          size: p.size,
          entry: p.entry,
          pnl: p.pnl,
          exposure: p.exposure,
        }))
      : tab === "hedges"
        ? HEDGES.map((h) => ({
            event: h.event,
            venue: h.venue,
            size: h.size,
            cost: h.cost,
            maxLoss: h.maxLoss,
            tx: h.tx,
            when: h.when,
          }))
        : TRIGGERS.map((t) => ({
            rule: t.rule,
            outcome: t.outcome,
            detail: t.detail,
            value: t.value ?? "",
            when: t.when,
          }));

  return (
    <div className="space-y-5">
      <Panel>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <Stat label="Total notional" value={totalNotional} format="usd" />
          <Stat label="Net PnL" value={netPnl} format="usd" signed />
          <Stat label="Open hedges" value={openHedges} />
          <Stat
            label="Realized cost"
            value={realized}
            format="usd"
            tone="short"
          />
        </div>
      </Panel>

      <Panel inset>
        <div className="p-[var(--panel-pad)] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1.5">
            {(["positions", "hedges", "triggers"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`h-8 px-3 rounded-md text-sm border transition-colors duration-fast ${
                  tab === t
                    ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                    : "border-border-hair text-text-lo hover:text-text-hi"
                }`}
              >
                {t === "positions"
                  ? "Open positions"
                  : t === "hedges"
                    ? "Hedge history"
                    : "Rule triggers"}
              </button>
            ))}
          </div>
          <ExportButton rows={exportRows} />
        </div>

        {tab === "positions" && <PositionsTable positions={POSITIONS} />}
        {tab === "hedges" && <HedgeHistoryTable rows={HEDGES} />}
        {tab === "triggers" && <RuleTriggersTable rows={TRIGGERS} />}
      </Panel>
    </div>
  );
}
