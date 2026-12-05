"use client";

import { DataValue } from "@/components/ui/DataValue";
import { EmptyState } from "@/components/ui/EmptyState";

export interface RuleTriggerRow {
  id: string;
  rule: string;
  outcome: "Triggered" | "Reduced" | "Alerted";
  detail: string;
  value: number | null;
  when: string;
}

export function RuleTriggersTable({ rows }: { rows: RuleTriggerRow[] }) {
  if (rows.length === 0) {
    return (
      <EmptyState
        title="No triggers yet"
        body="When a rule fires, its outcome appears here."
      />
    );
  }
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-2xs uppercase tracking-wide text-text-lo border-t border-border-hair">
          <th className="text-left font-normal px-[var(--panel-pad)] py-2">
            Rule
          </th>
          <th className="text-left font-normal py-2">Outcome</th>
          <th className="text-left font-normal py-2">Detail</th>
          <th className="text-right font-normal py-2">Value</th>
          <th className="text-right font-normal px-[var(--panel-pad)] py-2">
            When
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id} className="border-t border-border-hair">
            <td className="px-[var(--panel-pad)] py-2.5 text-text-hi">
              {r.rule}
            </td>
            <td className="py-2.5">
              <span
                className={`text-2xs uppercase tracking-wide ${r.outcome === "Triggered" ? "text-signal-600" : "text-text-mid"}`}
              >
                {r.outcome}
              </span>
            </td>
            <td className="py-2.5 text-text-mid text-xs">{r.detail}</td>
            <td className="py-2.5 text-right">
              {r.value !== null ? (
                <DataValue value={r.value} format="usd" size="sm" />
              ) : (
                <span className="text-2xs text-text-lo">—</span>
              )}
            </td>
            <td className="px-[var(--panel-pad)] py-2.5 text-right text-2xs text-text-lo">
              {r.when}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
