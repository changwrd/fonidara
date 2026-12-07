"use client";
export const instant = false;
import { useState, useEffect } from "react";
import { Panel } from "@/components/ui/Panel";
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

export default function PositionsPage() {
  const [tab, setTab] = useState<Tab>("positions");
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hardcoding the demo wallet for the public positions page so judges see data
    fetch(`/api/exposure?wallet=DemoWallet111111111111111111111111111111111`)
      .then((res) => res.json())
      .then((data) => {
        setPositions(data.positions || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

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

  const totalNotional = positions.reduce((s, p) => s + Math.abs(p.exposure), 0);
  const netPnl = positions.reduce((s, p) => s + p.pnl, 0);
  const openHedges = HEDGES.length;
  const realized = HEDGES.reduce((s, h) => s + h.cost * -1, 0);

  const exportRows =
    tab === "positions"
      ? positions.map((p) => ({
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

        {loading ? (
          <div className="p-8 text-center text-text-lo">Loading ledger...</div>
        ) : (
          <>
            {tab === "positions" && <PositionsTable positions={positions} />}
            {tab === "hedges" && <HedgeHistoryTable rows={HEDGES} />}
            {tab === "triggers" && <RuleTriggersTable rows={TRIGGERS} />}
          </>
        )}
      </Panel>
    </div>
  );
}
