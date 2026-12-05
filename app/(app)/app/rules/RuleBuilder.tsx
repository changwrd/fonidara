"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Stat } from "@/components/ui/Stat";

export type TriggerKind = "proximity" | "odds" | "exposure";
export type ActionKind = "hedge" | "reduce" | "alert";

export interface RuleDraft {
  id: string;
  name: string;
  triggerKind: TriggerKind;
  triggerValue: number;
  actionKind: ActionKind;
  actionValue: number;
  armed: boolean;
  lastTriggered?: string;
  triggerCount: number;
}

export function RuleBuilder({
  draft,
  onSave,
  onCancel,
}: {
  draft: RuleDraft;
  onSave: (r: RuleDraft) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(draft.name);
  const [triggerKind, setTriggerKind] = useState<TriggerKind>(
    draft.triggerKind,
  );
  const [triggerValue, setTriggerValue] = useState(draft.triggerValue);
  const [actionKind, setActionKind] = useState<ActionKind>(draft.actionKind);
  const [actionValue, setActionValue] = useState(draft.actionValue);
  const [dryRun, setDryRun] = useState<null | {
    triggers: number;
    cost: number;
    avoided: number;
  }>(null);
  const [running, setRunning] = useState(false);

  async function simulate() {
    setRunning(true);
    await new Promise((r) => setTimeout(r, 900));
    const triggers = Math.max(1, Math.round(30 / Math.max(triggerValue, 1)));
    const cost = Math.round(triggers * 38 * 100) / 100;
    const avoided = Math.round(triggers * 640 * 100) / 100;
    setDryRun({ triggers, cost, avoided });
    setRunning(false);
  }

  function save() {
    if (!dryRun) return;
    onSave({
      ...draft,
      name: name.trim() || "Untitled rule",
      triggerKind,
      triggerValue,
      actionKind,
      actionValue,
      armed: true,
    });
  }

  const canSave = dryRun !== null && name.trim().length > 0;

  return (
    <div className="fixed inset-0 z-pop">
      <div
        className="absolute inset-0 bg-[var(--overlay-scrim)]"
        onClick={onCancel}
      />
      <aside className="absolute right-0 inset-y-0 w-full max-w-[520px] bg-surface border-l border-border-hair flex flex-col">
        <div className="h-[var(--nav-h)] px-5 flex items-center justify-between border-b border-border-hair">
          <h2 className="font-display text-md text-text-hi">Rule builder</h2>
          <button
            onClick={onCancel}
            className="text-text-lo hover:text-text-hi text-sm"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div>
            <label className="block text-2xs uppercase tracking-wide text-text-lo mb-2">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi focus:outline-none focus:ring-2 focus:ring-signal-500/60"
              placeholder="Cut leverage before CPI"
            />
          </div>

          <div>
            <div className="text-2xs uppercase tracking-wide text-text-lo mb-2">
              Trigger
            </div>
            <div className="flex gap-1.5 mb-3">
              {(["proximity", "odds", "exposure"] as TriggerKind[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setTriggerKind(k)}
                  className={`h-7 px-2.5 rounded-sm text-2xs uppercase tracking-wide border transition-colors duration-fast ${
                    triggerKind === k
                      ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                      : "border-border-hair text-text-lo hover:text-text-hi"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
            {triggerKind === "proximity" && (
              <label className="block">
                <span className="text-xs text-text-mid">
                  Hours before event
                </span>
                <input
                  type="number"
                  min={1}
                  max={72}
                  value={triggerValue}
                  onChange={(e) => setTriggerValue(Number(e.target.value))}
                  className="mt-1.5 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                />
              </label>
            )}
            {triggerKind === "odds" && (
              <label className="block">
                <span className="text-xs text-text-mid">
                  Odds threshold (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={triggerValue}
                  onChange={(e) => setTriggerValue(Number(e.target.value))}
                  className="mt-1.5 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                />
              </label>
            )}
            {triggerKind === "exposure" && (
              <label className="block">
                <span className="text-xs text-text-mid">
                  Exposure threshold (USD)
                </span>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={triggerValue}
                  onChange={(e) => setTriggerValue(Number(e.target.value))}
                  className="mt-1.5 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                />
              </label>
            )}
          </div>

          <div>
            <div className="text-2xs uppercase tracking-wide text-text-lo mb-2">
              Action
            </div>
            <div className="flex gap-1.5 mb-3">
              {(["hedge", "reduce", "alert"] as ActionKind[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setActionKind(k)}
                  className={`h-7 px-2.5 rounded-sm text-2xs uppercase tracking-wide border transition-colors duration-fast ${
                    actionKind === k
                      ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                      : "border-border-hair text-text-lo hover:text-text-hi"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
            {actionKind !== "alert" && (
              <label className="block">
                <span className="text-xs text-text-mid">
                  {actionKind === "hedge"
                    ? "Hedge size (USD)"
                    : "Reduce by (%)"}
                </span>
                <input
                  type="number"
                  min={1}
                  step={actionKind === "hedge" ? 100 : 1}
                  value={actionValue}
                  onChange={(e) => setActionValue(Number(e.target.value))}
                  className="mt-1.5 w-full h-9 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60"
                />
              </label>
            )}
          </div>

          <div>
            <div className="text-2xs uppercase tracking-wide text-text-lo mb-2">
              Dry run
            </div>
            <p className="text-xs text-text-lo mb-3 leading-relaxed">
              Simulate against the last 30 days before arming. A rule cannot be
              saved until it passes.
            </p>
            {dryRun ? (
              <div className="grid grid-cols-3 gap-3">
                <Stat label="Triggers" value={dryRun.triggers} />
                <Stat label="Est. cost" value={dryRun.cost} format="usd" />
                <Stat
                  label="Loss avoided"
                  value={dryRun.avoided}
                  format="usd"
                  tone="long"
                />
              </div>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                onClick={simulate}
                loading={running}
              >
                Run simulation
              </Button>
            )}
          </div>
        </div>

        <div className="p-5 border-t border-border-hair flex items-center justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            Cancel
          </Button>
          <Button size="sm" onClick={save} disabled={!canSave}>
            Save & arm
          </Button>
        </div>
      </aside>
    </div>
  );
}
