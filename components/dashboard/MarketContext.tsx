"use client";

import { useState } from "react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { DataValue } from "@/components/ui/DataValue";
import { EventChip } from "@/components/ui/EventChip";
import { ButtonLink } from "@/components/ui/Button";
import { NEWS, CALENDAR, MARKET_SNAPSHOT } from "@/lib/market";
import { MarketIcon } from "../ui/MarketIcon";

type NewsFilter = "all" | "high";

export function MarketContext() {
  const [filter, setFilter] = useState<NewsFilter>("all");
  const feed =
    filter === "all" ? NEWS : NEWS.filter((n) => n.impact === "high");

  return (
    <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
      {/* News feed */}
      <Panel className="xl:col-span-2" inset>
        <div className="p-[var(--panel-pad)] flex items-center justify-between gap-4 flex-wrap">
          <PanelHeader
            title="Market news"
            meta="Demo feed · swap for a live source"
            className="mb-0"
          />
          <div className="flex items-center gap-1.5">
            {(["all", "high"] as NewsFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`h-7 px-2.5 rounded-sm text-2xs uppercase tracking-wide border transition-colors duration-fast ${
                  filter === f
                    ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                    : "border-border-hair text-text-lo hover:text-text-hi"
                }`}
              >
                {f === "all" ? "All" : "High impact"}
              </button>
            ))}
          </div>
        </div>
        <div className="divide-y divide-[var(--border-hair)]">
          {feed.map((n) => (
            <article key={n.id} className="px-[var(--panel-pad)] py-4">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-2xs uppercase tracking-wide text-text-lo">
                  {n.source}
                </span>
                <span className="text-2xs text-text-lo">·</span>
                <span className="text-2xs text-text-lo">{n.time}</span>
                {n.impact === "high" && (
                  <span className="inline-flex items-center h-5 px-1.5 rounded-xs border border-short-500/30 text-2xs uppercase tracking-wide text-short-500">
                    High impact
                  </span>
                )}
              </div>
              <h3 className="text-sm text-text-hi mb-1.5 leading-snug">
                {n.headline}
              </h3>
              <p className="text-xs text-text-mid leading-relaxed mb-2.5">
                {n.summary}
              </p>
              <div className="flex items-center gap-1.5 flex-wrap">
                {n.tags.map((t) => (
                  <span
                    key={t}
                    className="h-5 px-1.5 rounded-xs bg-surface-2 text-2xs text-text-lo"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Panel>

      {/* Calendar + snapshot stacked */}
      <div className="space-y-5">
        <Panel>
          <PanelHeader
            title="Event calendar"
            meta="Next 7 days · your exposure"
          />
          <div className="space-y-1">
            {CALENDAR.map((c) => (
              <div
                key={c.id}
                className="flex items-start gap-3 py-2.5 border-b border-border-hair last:border-0"
              >
                <div className="shrink-0 w-14">
                  <div className="text-2xs uppercase tracking-wide text-text-lo">
                    {c.date}
                  </div>
                  <div className="text-2xs text-text-lo font-data">
                    {c.time}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-text-hi truncate">{c.title}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <EventChip
                      kind={
                        c.category === "macro"
                          ? "cpi"
                          : c.category === "equity"
                            ? "etf"
                            : c.category === "protocol"
                              ? "custom"
                              : "custom"
                      }
                    />
                    {c.importance === "high" && (
                      <span className="text-2xs text-short-500 uppercase tracking-wide">
                        High
                      </span>
                    )}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  {c.exposure !== null ? (
                    <DataValue
                      value={c.exposure}
                      format="usd"
                      signed
                      size="sm"
                    />
                  ) : (
                    <span className="text-2xs text-text-lo">—</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <PanelHeader title="Market snapshot" meta="Marks · 24h change" />
          <div className="space-y-2.5">
            {MARKET_SNAPSHOT.map((m) => (
              <div
                key={m.symbol}
                className="flex items-center justify-between gap-3"
              >
                <MarketIcon symbol={m.symbol} />
                <div className="flex items-center gap-3">
                  <DataValue
                    value={m.price}
                    format={m.isOdds ? "odds" : "usd"}
                    size="sm"
                  />
                  <DataValue value={m.change} format="pct" signed size="sm" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border-hair">
            <ButtonLink
              href="/app/hedge"
              variant="secondary"
              size="sm"
              className="w-full"
            >
              Hedge against these marks
            </ButtonLink>
          </div>
        </Panel>
      </div>
    </section>
  );
}
