"use client";

import { useState } from "react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { RuleBuilder, type RuleDraft } from "./RuleBuilder";

const seed: RuleDraft[] = [
  {
    id: "r1",
    name: "Cut leverage before CPI",
    triggerKind: "proximity",
    triggerValue: 2,
    actionKind: "reduce",
    actionValue: 50,
    armed: true,
    lastTriggered: "2026-11-14T13:30:00Z",
    triggerCount: 4,
  },
  {
    id: "r2",
    name: "Hedge if CPI odds cross 65%",
    triggerKind: "odds",
    triggerValue: 65,
    actionKind: "hedge",
    actionValue: 5000,
    armed: false,
    triggerCount: 0,
  },
  {
    id: "r3",
    name: "Alert if net exposure exceeds $20k",
    triggerKind: "exposure",
    triggerValue: 20000,
    actionKind: "alert",
    actionValue: 0,
    armed: true,
    lastTriggered: "2026-11-19T09:12:00Z",
    triggerCount: 2,
  },
];

const activity = [
  {
    id: "a1",
    rule: "Cut leverage before CPI",
    result: "Triggered",
    detail: "Reduced leverage 50% on SOL-PERP",
    when: "2h ago",
  },
  {
    id: "a2",
    rule: "Alert if net exposure exceeds $20k",
    result: "Triggered",
    detail: "Net exposure $20,400",
    when: "Yesterday",
  },
  {
    id: "a3",
    rule: "Hedge if CPI odds cross 65%",
    result: "Evaluated",
    detail: "Odds 58% — below threshold",
    when: "Yesterday",
  },
];

export default function RulesPage() {
  const [rules, setRules] = useState<RuleDraft[]>(seed);
  const [editing, setEditing] = useState<RuleDraft | null>(null);

  function createNew() {
    // eslint-disable-next-line react-hooks/purity
    setEditing({
      id: `r_${crypto.randomUUID().slice(0, 8)}`,
      name: "",
      triggerKind: "proximity",
      triggerValue: 2,
      actionKind: "hedge",
      actionValue: 5000,
      armed: false,
      triggerCount: 0,
    });
  }

  function save(r: RuleDraft) {
    setRules((rs) => {
      const exists = rs.find((x) => x.id === r.id);
      return exists ? rs.map((x) => (x.id === r.id ? r : x)) : [...rs, r];
    });
    setEditing(null);
  }

  function toggle(id: string) {
    setRules((rs) =>
      rs.map((r) => (r.id === id ? { ...r, armed: !r.armed } : r)),
    );
  }

  function remove(id: string) {
    setRules((rs) => rs.filter((r) => r.id !== id));
  }

  function duplicate(r: RuleDraft) {
    setEditing({
      ...r,
      id: `r_copy_${crypto.randomUUID().slice(0, 8)}`,
      name: `${r.name} (copy)`,
      armed: false,
      triggerCount: 0,
      lastTriggered: undefined,
    });
  }

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHeader
          title="Rules"
          meta="Pre-commit an action. Fonidara acts when the condition is met."
          action={
            <Button size="sm" onClick={createNew}>
              New rule
            </Button>
          }
        />
        {rules.length === 0 ? (
          <EmptyState
            title="No rules yet"
            body="Rules let Fonidara hedge or de-risk automatically when an event approaches or odds move."
            action={{ label: "Create your first rule", onClick: createNew }}
          />
        ) : (
          <div className="divide-y divide-[var(--border-hair)]">
            {rules.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${r.armed ? "bg-long-500" : "bg-ink-500"}`}
                    />
                    <span className="text-sm text-text-hi truncate">
                      {r.name}
                    </span>
                  </div>
                  <div className="text-2xs text-text-lo mt-1">
                    {describe(r)}
                  </div>
                  <div className="text-2xs text-text-lo mt-0.5">
                    {r.triggerCount} trigger{r.triggerCount === 1 ? "" : "s"}
                    {r.lastTriggered &&
                      ` · last ${new Date(r.lastTriggered).toLocaleDateString()}`}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditing(r)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => duplicate(r)}
                  >
                    Duplicate
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => toggle(r.id)}
                  >
                    {r.armed ? "Disarm" : "Arm"}
                  </Button>
                  <button
                    onClick={() => remove(r.id)}
                    className="h-8 px-2 text-2xs text-short-500 hover:text-short-600 transition-colors duration-fast"
                    aria-label="Delete rule"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <Panel>
        <PanelHeader
          title="Activity"
          meta="Recent rule evaluations and triggers."
        />
        <div className="divide-y divide-[var(--border-hair)]">
          {activity.map((a) => (
            <div key={a.id} className="flex items-start gap-3 py-3">
              <span
                className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${a.result === "Triggered" ? "bg-signal-500" : "bg-ink-500"}`}
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm text-text-hi truncate">{a.rule}</div>
                <div className="text-2xs text-text-lo">{a.detail}</div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-2xs uppercase tracking-wide text-text-lo">
                  {a.result}
                </div>
                <div className="text-2xs text-text-lo">{a.when}</div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {editing && (
        <RuleBuilder
          draft={editing}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function describe(r: RuleDraft): string {
  const trig =
    r.triggerKind === "proximity"
      ? `${r.triggerValue}h before event`
      : r.triggerKind === "odds"
        ? `odds cross ${r.triggerValue}%`
        : `exposure exceeds $${r.triggerValue.toLocaleString()}`;
  const act =
    r.actionKind === "hedge"
      ? `hedge $${r.actionValue.toLocaleString()}`
      : r.actionKind === "reduce"
        ? `reduce ${r.actionValue}%`
        : "send alert";
  return `${trig} → ${act}`;
}
