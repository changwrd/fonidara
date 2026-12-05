"use client";

import { DataValue } from "@/components/ui/DataValue";
import { EmptyState } from "@/components/ui/EmptyState";

export interface HedgeExecutionRow {
  id: string;
  event: string;
  venue: string;
  size: number;
  cost: number;
  maxLoss: number;
  tx: string;
  when: string;
}

export function HedgeHistoryTable({ rows }: { rows: HedgeExecutionRow[] }) {
  if (rows.length === 0) {
    return (
      <EmptyState
        title="No hedges yet"
        body="Hedges you execute will appear here with their cost and transaction."
      />
    );
  }
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-2xs uppercase tracking-wide text-text-lo border-t border-border-hair">
          <th className="text-left font-normal px-[var(--panel-pad)] py-2">
            Event
          </th>
          <th className="text-left font-normal py-2">Venue</th>
          <th className="text-right font-normal py-2">Size</th>
          <th className="text-right font-normal py-2">Cost</th>
          <th className="text-right font-normal py-2">Max loss</th>
          <th className="text-left font-normal py-2">Tx</th>
          <th className="text-right font-normal px-[var(--panel-pad)] py-2">
            When
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((h) => (
          <tr key={h.id} className="border-t border-border-hair">
            <td className="px-[var(--panel-pad)] py-2.5 text-text-hi">
              {h.event}
            </td>
            <td className="py-2.5 text-text-mid">{h.venue}</td>
            <td className="py-2.5 text-right">
              <DataValue value={h.size} format="usd" size="sm" />
            </td>
            <td className="py-2.5 text-right">
              <DataValue value={h.cost} format="usd" size="sm" />
            </td>
            <td className="py-2.5 text-right">
              <DataValue
                value={h.maxLoss}
                format="usd"
                size="sm"
                tone="short"
              />
            </td>
            <td className="py-2.5">
              <code className="text-2xs font-data text-signal-600">
                {h.tx.slice(0, 10)}…
              </code>
            </td>
            <td className="px-[var(--panel-pad)] py-2.5 text-right text-2xs text-text-lo">
              {h.when}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
