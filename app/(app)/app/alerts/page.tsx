"use client";

import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { AlertsList, type Alert } from "@/components/alerts/AlertsList";

const SEED: Alert[] = [
  {
    id: "a1",
    kind: "event",
    severity: "high",
    title: "CPI in 2h — net exposure −$12,400",
    body: "Hot print typically pressures risk assets in the first hour.",
    detail:
      "Your net exposure to the US CPI print is −$12,400 across Drift and pm-AMM. Consensus now expects 3.4% core, up from 3.2%. A hotter print would move your book against you; the hedge engine has a quote ready at $38 cost, $420 max loss.",
    value: -12400,
    href: "/app/hedge",
    hrefLabel: "Hedge this event",
    when: "12m ago",
    read: false,
  },
  {
    id: "a2",
    kind: "rule",
    severity: "medium",
    title: "Rule triggered: cut leverage before CPI",
    body: "Reduced SOL-PERP leverage 50% as scheduled.",
    detail:
      "The rule 'Cut leverage before CPI' fired two hours ahead of the print and reduced your SOL-PERP position by 50%, from $18,200 to $9,100 notional. This was a pre-committed action; no approval was needed.",
    value: 9100,
    href: "/app/positions",
    hrefLabel: "View position",
    when: "2h ago",
    read: false,
  },
  {
    id: "a3",
    kind: "fill",
    severity: "low",
    title: "Hedge filled — $12,400 at $38",
    body: "pm-AMM · tx sig_9f3c1a8b2e7d",
    detail:
      "Your CPI hedge executed atomically on Solana. Size $12,400, cost $38, max loss $421.60 enforced on-chain. Exposure went from −$12,400 to near neutral.",
    value: -12400,
    href: "/app/positions",
    hrefLabel: "View in ledger",
    when: "2h ago",
    read: true,
  },
  {
    id: "a4",
    kind: "event",
    severity: "medium",
    title: "FOMC decision in 2d 6h",
    body: "Your exposure +$4,800 — consider a hedge.",
    detail:
      "The FOMC decision is two days out. Your exposure is +$4,800, meaning you benefit from a dovish outcome. If your view has changed or you want to reduce variance, the hedge engine can price an offsetting position.",
    value: 4800,
    href: "/app/hedge",
    hrefLabel: "Price a hedge",
    when: "3h ago",
    read: true,
  },
  {
    id: "a5",
    kind: "system",
    severity: "low",
    title: "Position indexer reconnected",
    body: "Brief RPC interruption; positions resynced.",
    detail:
      "The position indexer lost its upstream RPC connection for 41 seconds and reconnected automatically. All positions were resynced; no executions were affected.",
    value: null,
    href: null,
    hrefLabel: null,
    when: "Yesterday",
    read: true,
  },
  {
    id: "a6",
    kind: "rule",
    severity: "medium",
    title: "Rule evaluated: CPI odds below threshold",
    body: "Odds 58%, threshold 65% — no action taken.",
    detail:
      "The rule 'Hedge if CPI odds cross 65%' evaluated and correctly did nothing: the CPI > 3.2% odds are at 58%, below the 65% threshold. It will re-evaluate on the next odds tick.",
    value: null,
    href: "/app/rules",
    hrefLabel: "View rule",
    when: "Yesterday",
    read: true,
  },
];

export default function AlertsPage() {
  const unread = SEED.filter((a) => !a.read).length;
  const high = SEED.filter((a) => a.severity === "high").length;
  const last24 = SEED.filter(
    (a) => a.when.includes("m ago") || a.when.includes("h ago"),
  ).length;
  const week = SEED.length;

  return (
    <div className="space-y-5">
      <section className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <Panel>
          <Stat label="Unread" value={unread} />
        </Panel>
        <Panel>
          <Stat label="High priority" value={high} tone="short" />
        </Panel>
        <Panel>
          <Stat label="Last 24h" value={last24} />
        </Panel>
        <Panel>
          <Stat label="This week" value={week} />
        </Panel>
      </section>

      <Panel inset>
        <div className="p-[var(--panel-pad)] pb-0">
          <PanelHeader
            title="Alerts"
            meta="Event risk, rule activity, and execution confirmations."
          />
        </div>
        <AlertsList initial={SEED} />
      </Panel>

      <Panel>
        <PanelHeader
          title="Notification channels"
          meta="Where Fonidara reaches you."
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "In-app", on: true, note: "Always on" },
            { label: "Email", on: true, note: "High and medium only" },
            { label: "Webhook", on: false, note: "Configure in Settings" },
          ].map((c) => (
            <div
              key={c.label}
              className="p-4 rounded-md border border-border-soft bg-surface-2"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-text-hi">{c.label}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${c.on ? "bg-long-500" : "bg-ink-500"}`}
                />
              </div>
              <div className="text-2xs text-text-lo">{c.note}</div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
