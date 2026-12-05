"use client";

import { useMemo, useState } from "react";
import { DataValue } from "@/components/ui/DataValue";
import { Stat } from "@/components/ui/Stat";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Position } from "@/lib/types";
import { MarketIcon } from "../ui/MarketIcon";

type SortKey = "market" | "size" | "pnl" | "exposure";
type SortDir = "asc" | "desc";

export function PositionsTable({ positions }: { positions: Position[] }) {
  const [venue, setVenue] = useState<string>("all");
  const [side, setSide] = useState<string>("all");
  const [q, setQ] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("exposure");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [expanded, setExpanded] = useState<string | null>(null);

  const venues = useMemo(
    () => ["all", ...Array.from(new Set(positions.map((p) => p.venue)))],
    [positions],
  );

  const rows = useMemo(() => {
    let out = positions.slice();
    if (venue !== "all") out = out.filter((p) => p.venue === venue);
    if (side !== "all") out = out.filter((p) => p.side === side);
    if (q.trim())
      out = out.filter((p) => p.market.toLowerCase().includes(q.toLowerCase()));
    out.sort((a, b) => {
      const av = a[sortKey],
        bv = b[sortKey];
      if (typeof av === "string" && typeof bv === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === "asc"
        ? (av as number) - (bv as number)
        : (bv as number) - (av as number);
    });
    return out;
  }, [positions, venue, side, q, sortKey, sortDir]);

  function toggleSort(k: SortKey) {
    if (sortKey === k) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(k);
      setSortDir("desc");
    }
  }

  return (
    <div>
      <div className="px-[var(--panel-pad)] pb-4 flex items-center gap-2 flex-wrap">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search market…"
          className="h-8 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi focus:outline-none focus:ring-2 focus:ring-signal-500/60 min-w-[180px]"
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
              {v === "all" ? "All venues" : v}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          {["all", "long", "short"].map((s) => (
            <button
              key={s}
              onClick={() => setSide(s)}
              className={`h-7 px-2.5 rounded-sm text-2xs uppercase tracking-wide border transition-colors duration-fast ${
                side === s
                  ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                  : "border-border-hair text-text-lo hover:text-text-hi"
              }`}
            >
              {s === "all" ? "All sides" : s}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No positions"
          body="No open positions match the current filters."
        />
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-2xs uppercase tracking-wide text-text-lo border-t border-border-hair">
              <th className="text-left font-normal px-[var(--panel-pad)] py-2">
                Venue
              </th>
              <th
                className="text-left font-normal py-2 cursor-pointer"
                onClick={() => toggleSort("market")}
              >
                Market {sortKey === "market" && (sortDir === "asc" ? "↑" : "↓")}
              </th>
              <th className="text-left font-normal py-2">Side</th>
              <th
                className="text-right font-normal py-2 cursor-pointer"
                onClick={() => toggleSort("size")}
              >
                Size {sortKey === "size" && (sortDir === "asc" ? "↑" : "↓")}
              </th>
              <th
                className="text-right font-normal py-2 cursor-pointer"
                onClick={() => toggleSort("pnl")}
              >
                PnL {sortKey === "pnl" && (sortDir === "asc" ? "↑" : "↓")}
              </th>
              <th
                className="text-right font-normal px-[var(--panel-pad)] py-2 cursor-pointer"
                onClick={() => toggleSort("exposure")}
              >
                Exposure{" "}
                {sortKey === "exposure" && (sortDir === "asc" ? "↑" : "↓")}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <PositionRow
                key={p.id}
                p={p}
                open={expanded === p.id}
                onToggle={() => setExpanded(expanded === p.id ? null : p.id)}
              />
            ))}
          </tbody>
        </table>
      )}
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
            className={`text-2xs uppercase tracking-wide ${p.side === "long" ? "text-long-500" : "text-short-500"}`}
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
