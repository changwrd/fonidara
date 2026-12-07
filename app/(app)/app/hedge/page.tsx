"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { DataValue } from "@/components/ui/DataValue";
import { EventChip } from "@/components/ui/EventChip";
import { Stat } from "@/components/ui/Stat";
import { SkeletonPanelRows } from "@/components/ui/Skeleton";
import { QuoteExpiry } from "@/components/hedge/QuoteExpiry";
import { ExposureBars } from "@/components/hedge/ExposureBars";
import type { HedgeQuote, HedgeRequest } from "@/lib/types";

type Step = "select" | "price" | "confirm";

const EVENTS = [
  {
    id: "cpi",
    label: "US CPI print",
    kind: "cpi" as const,
    proximity: "imminent" as const,
    countdown: "2h 14m",
    exposure: -12400,
    note: "Hot print typically pressures risk assets in the first hour.",
  },
  {
    id: "fed",
    label: "FOMC decision",
    kind: "fed" as const,
    proximity: "soon" as const,
    countdown: "2d 6h",
    exposure: 4800,
    note: "Hawkish surprise lifts short-rate exposure and pressures longs.",
  },
  {
    id: "etf",
    label: "Spot ETH ETF ruling",
    kind: "etf" as const,
    proximity: "scheduled" as const,
    countdown: "4d",
    exposure: -3200,
    note: "Approval typically lifts ETH; rejection has been priced out.",
  },
];

const VENUES = [
  {
    id: "pm-amm",
    name: "pm-AMM",
    fee: 0.004,
    slippage: 0.0011,
    recommended: true,
  },
  {
    id: "drift",
    name: "Drift",
    fee: 0.006,
    slippage: 0.0028,
    recommended: false,
  },
];

async function getHedgeQuote(req: HedgeRequest): Promise<HedgeQuote> {
  const baseCost = req.size * 0.004 + 12;
  return {
    id: `q_${req.eventId}_${req.size}`,
    venue: "pm-AMM",
    market: "CPI > 3.2%",
    side: req.side,
    size: req.size,
    cost: Math.round(baseCost * 100) / 100,
    maxLoss: Math.round(req.size * 0.034 * 100) / 100,
    payout: Math.round(req.size * 0.92 * 100) / 100,
    expiresAt: new Date(Date.now() + 30_000).toISOString(),
  };
}

export default function HedgePage() {
  const [step, setStep] = useState<Step>("select");
  const [eventId, setEventId] = useState("cpi");
  const [size, setSize] = useState(12400);
  const [quote, setQuote] = useState<HedgeQuote | null>(null);
  const [expired, setExpired] = useState(false);
  const [venueId, setVenueId] = useState("pm-amm");
  const [isPending, startTransition] = useTransition();
  const [executed, setExecuted] = useState<string | null>(null);

  const event = EVENTS.find((e) => e.id === eventId)!;
  const venue = VENUES.find((v) => v.id === venueId)!;

  // Re-price whenever event or size changes
  useEffect(() => {
    if (step !== "price" && step !== "confirm") return;
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpired(false);
    getHedgeQuote({ eventId, size, side: "long" }).then((q) => {
      if (!cancelled) setQuote(q);
    });
    return () => {
      cancelled = true;
    };
  }, [eventId, size, step]);

  const fees = useMemo(() => {
    if (!quote) return null;
    const execution = Math.round(quote.size * venue.fee * 100) / 100;
    const slippage = Math.round(quote.size * venue.slippage * 100) / 100;
    return {
      execution,
      slippage,
      total: Math.round((execution + slippage) * 100) / 100,
    };
  }, [quote, venue]);

  const after = quote ? event.exposure + quote.size : event.exposure;

  function execute() {
    if (!quote || expired) return;
    startTransition(async () => {
      await new Promise((r) => setTimeout(r, 1400));
      setExecuted(`sig_${Math.random().toString(36).slice(2, 14)}`);
      setStep("confirm");
    });
  }

  function reset() {
    setExecuted(null);
    setQuote(null);
    setStep("select");
    setExpired(false);
  }

  return (
    <div className="space-y-5">
      <StepBar
        step={step}
        onStepClick={(s) => {
          // Going back to select clears the quote so a new event starts fresh.
          if (s === "select") {
            setQuote(null);
            setExpired(false);
            setExecuted(null);
          }
          setStep(s);
        }}
      />

      {step === "select" && (
        <Panel>
          <PanelHeader
            title="Choose an event to hedge"
            meta="Each event shows your exposure and what to expect."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {EVENTS.map((e) => (
              <button
                key={e.id}
                onClick={() => {
                  setEventId(e.id);
                  setStep("price");
                }}
                className="text-left p-4 rounded-md border border-border-soft bg-surface-2 hover:bg-surface-3 hover:border-border-strong transition-colors duration-fast"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm text-text-hi">{e.label}</span>
                  <EventChip
                    kind={e.kind}
                    proximity={e.proximity}
                    countdown={e.countdown}
                  />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xs uppercase tracking-wide text-text-lo">
                    Exposure
                  </span>
                  <DataValue value={e.exposure} format="usd" signed size="sm" />
                </div>
                <p className="text-2xs text-text-lo leading-relaxed">
                  {e.note}
                </p>
              </button>
            ))}
          </div>
        </Panel>
      )}

      {(step === "price" || step === "confirm") && (
        <>
          <Panel>
            <PanelHeader
              title={event.label}
              meta={`${event.countdown} · your exposure ${
                event.exposure < 0 ? "short" : "long"
              }`}
              action={
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-sm border border-border-hair text-2xs text-text-lo hover:text-text-hi hover:bg-surface-2 transition-colors duration-fast"
                >
                  ← Change event
                </button>
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-2xs uppercase tracking-wide text-text-lo mb-2">
                  Hedge notional (USD)
                </label>
                <input
                  type="number"
                  value={size}
                  onChange={(e) => {
                    setSize(Number(e.target.value) || 0);
                    setExecuted(null);
                  }}
                  min={500}
                  max={50000}
                  step={100}
                  className="w-full h-10 px-3 rounded-md bg-surface-2 border border-border-soft text-sm text-text-hi font-data focus:outline-none focus:ring-2 focus:ring-signal-500/60 mb-3"
                />
                <input
                  type="range"
                  min={500}
                  max={50000}
                  step={100}
                  value={size}
                  onChange={(e) => {
                    setSize(Number(e.target.value));
                    setExecuted(null);
                  }}
                  className="w-full accent-[var(--signal-500)]"
                  aria-label="Hedge notional slider"
                />
                <div className="flex items-center justify-between mt-2 text-2xs text-text-lo">
                  <span>$500</span>
                  <span>$50,000</span>
                </div>
              </div>
              <div>
                <div className="text-2xs uppercase tracking-wide text-text-lo mb-2">
                  Exposure preview
                </div>
                <ExposureBars before={event.exposure} after={after} />
              </div>
            </div>
          </Panel>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <Panel className="lg:col-span-2">
              <PanelHeader
                title="Quote"
                meta="Fixed for 30 seconds. Re-prices as you adjust."
                action={
                  quote && !expired ? (
                    <QuoteExpiry
                      expiresAt={quote.expiresAt}
                      onExpire={() => setExpired(true)}
                    />
                  ) : expired ? (
                    <span className="text-2xs text-short-500">
                      Expired · re-pricing
                    </span>
                  ) : null
                }
              />
              {!quote || isPending ? (
                <SkeletonPanelRows rows={3} />
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                    <Stat label="Cost" value={quote.cost} format="usd" />
                    <Stat
                      label="Max loss"
                      value={quote.maxLoss}
                      format="usd"
                      tone="short"
                    />
                    <Stat
                      label="Payout if event hits"
                      value={quote.payout}
                      format="usd"
                      tone="long"
                    />
                  </div>

                  {fees && (
                    <div className="rounded-md border border-border-soft bg-surface-2 p-4 mb-6">
                      <div className="text-2xs uppercase tracking-wide text-text-lo mb-3">
                        Cost breakdown
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-text-mid">Execution fee</span>
                          <DataValue
                            value={fees.execution}
                            format="usd"
                            size="sm"
                          />
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-mid">Est. slippage</span>
                          <DataValue
                            value={fees.slippage}
                            format="usd"
                            size="sm"
                          />
                        </div>
                        <div className="flex justify-between pt-2 border-t border-border-hair">
                          <span className="text-text-hi">Total</span>
                          <DataValue
                            value={fees.total}
                            format="usd"
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="text-2xs uppercase tracking-wide text-text-lo mb-3">
                    Venue
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {VENUES.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setVenueId(v.id)}
                        className={`text-left p-3 rounded-md border transition-colors duration-fast ${
                          venueId === v.id
                            ? "border-signal-500/60 bg-signal-500/5"
                            : "border-border-soft bg-surface-2 hover:bg-surface-3"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-text-hi">{v.name}</span>
                          {v.recommended && (
                            <span className="text-2xs uppercase tracking-wide text-signal-600">
                              Recommended
                            </span>
                          )}
                        </div>
                        <div className="text-2xs text-text-lo">
                          Fee {(v.fee * 100).toFixed(2)}% · slippage{" "}
                          {(v.slippage * 100).toFixed(2)}%
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </Panel>

            <Panel>
              <PanelHeader
                title="Execute"
                meta="Atomic on Solana · wallet-signed"
              />
              {executed ? (
                <div className="space-y-4">
                  <div>
                    <div className="text-2xs uppercase tracking-wide text-text-lo mb-1">
                      Transaction
                    </div>
                    <code className="block text-xs font-data text-signal-600 break-all">
                      {executed}
                    </code>
                  </div>
                  <div className="pt-4 border-t border-border-hair">
                    <div className="text-2xs uppercase tracking-wide text-text-lo mb-2">
                      Exposure delta
                    </div>
                    <div className="flex items-center gap-3">
                      <DataValue
                        value={event.exposure}
                        format="usd"
                        signed
                        size="sm"
                      />
                      <span className="text-text-lo">→</span>
                      <DataValue value={after} format="usd" signed size="sm" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border-hair text-2xs text-text-lo leading-relaxed">
                    <strong className="text-text-mid">Max loss</strong> of{" "}
                    <DataValue
                      value={quote!.maxLoss}
                      format="usd"
                      size="sm"
                      tone="short"
                    />{" "}
                    is enforced on-chain. The hedge cannot exceed this limit.
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={reset}
                  >
                    Price another hedge
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-text-lo leading-relaxed">
                    This executes an atomic transaction on Solana. Read, build,
                    and sign happen in one step. Max loss is enforced on-chain,
                    not only here.
                  </p>
                  <div className="pt-4 border-t border-border-hair space-y-2">
                    <div className="flex justify-between text-2xs text-text-lo">
                      <span>Event</span>
                      <span className="text-text-mid">{event.label}</span>
                    </div>
                    <div className="flex justify-between text-2xs text-text-lo">
                      <span>Size</span>
                      <DataValue value={size} format="usd" size="sm" />
                    </div>
                    <div className="flex justify-between text-2xs text-text-lo">
                      <span>Venue</span>
                      <span className="text-text-mid">{venue.name}</span>
                    </div>
                  </div>
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={execute}
                    loading={isPending}
                    disabled={!quote || expired}
                  >
                    {expired ? "Re-pricing…" : "Execute hedge"}
                  </Button>
                  {expired && (
                    <p className="text-2xs text-short-500 leading-relaxed">
                      Quote expired. Adjust the size slightly to generate a new
                      quote.
                    </p>
                  )}
                </div>
              )}
            </Panel>
          </div>
        </>
      )}
    </div>
  );
}

function StepBar({
  step,
  onStepClick,
}: {
  step: Step;
  onStepClick: (s: Step) => void;
}) {
  const steps: { id: Step; label: string }[] = [
    { id: "select", label: "Select" },
    { id: "price", label: "Price" },
    { id: "confirm", label: "Confirm" },
  ];
  const currentIndex = steps.findIndex((s) => s.id === step);

  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        const reachable = i <= currentIndex;
        return (
          <div key={s.id} className="flex items-center gap-2">
            <button
              type="button"
              disabled={!reachable}
              onClick={() => reachable && onStepClick(s.id)}
              className={`flex items-center gap-2 rounded-sm px-1 -mx-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-500/60 ${
                reachable ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full border flex items-center justify-center text-2xs font-data ${
                  active
                    ? "border-signal-500 bg-signal-500 text-text-inv"
                    : done
                    ? "border-signal-500 text-signal-600"
                    : "border-border-soft text-text-lo"
                }`}
              >
                {done ? "✓" : i + 1}
              </span>
              <span
                className={`text-2xs uppercase tracking-wide ${
                  active
                    ? "text-text-hi"
                    : reachable
                    ? "text-text-mid hover:text-text-hi"
                    : "text-text-lo"
                }`}
              >
                {s.label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span className="text-border-soft">·</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
