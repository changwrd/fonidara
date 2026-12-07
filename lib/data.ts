// lib/data.ts
import type { UpcomingEvent, HedgeQuote, HedgeRequest } from "./types";

export async function getUpcomingEvents(): Promise<UpcomingEvent[]> {
  return [
    {
      id: "e1",
      label: "US CPI print",
      when: "Today · 13:30 UTC",
      kind: "cpi",
      exposure: -12400,
    },
    {
      id: "e2",
      label: "FOMC decision",
      when: "Wed · 19:00 UTC",
      kind: "fed",
      exposure: 4800,
    },
    {
      id: "e3",
      label: "Spot ETH ETF ruling",
      when: "Fri · 21:00 UTC",
      kind: "etf",
      exposure: -3200,
    },
    {
      id: "e4",
      label: "SOL Unlock",
      when: "Next Tue",
      kind: "custom",
      exposure: 15000,
    },
  ];
}

export async function getHedgeQuote(req: HedgeRequest): Promise<HedgeQuote> {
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
