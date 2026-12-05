import type {
  ExposureSummary,
  UpcomingEvent,
  HedgeQuote,
  HedgeRequest,
} from "./types";

const LIVE = process.env.NEXT_PUBLIC_USE_LIVE_DATA === "true";
const API = process.env.NEXT_PUBLIC_API_BASE ?? "https://api.fonidara.com/v1";

function mockExposure(): ExposureSummary {
  return {
    notional: 148250,
    atRisk: -28400,
    openHedges: 3,
    riskScore: 74,
    nextEventExposure: -28400,
    positions: [
      {
        id: "1",
        venue: "Drift",
        market: "SOL-PERP",
        side: "long",
        size: 450,
        entry: 138.2,
        pnl: 4500,
        exposure: 66700,
      },
      {
        id: "2",
        venue: "Drift",
        market: "BTC-PERP",
        side: "long",
        size: 1.2,
        entry: 61200,
        pnl: 7248,
        exposure: 80640,
      },
      {
        id: "3",
        venue: "pm-AMM",
        market: "CPI > 3.2%",
        side: "long",
        size: 15000,
        entry: 0.42,
        pnl: -630,
        exposure: -28400,
      },
      {
        id: "4",
        venue: "Drift",
        market: "ETH-PERP",
        side: "short",
        size: 8.5,
        entry: 3240,
        pnl: 986,
        exposure: -26554,
      },
      {
        id: "5",
        venue: "Drift",
        market: "JUP-PERP",
        side: "long",
        size: 25000,
        entry: 0.82,
        pnl: 1250,
        exposure: 21250,
      },
      {
        id: "6",
        venue: "Drift",
        market: "WIF-PERP",
        side: "short",
        size: 1200,
        entry: 2.45,
        pnl: 312,
        exposure: -2940,
      },
      {
        id: "7",
        venue: "Drift",
        market: "USDC-SPOT",
        side: "long",
        size: 25000,
        entry: 1.0,
        pnl: 0,
        exposure: 25000,
      },
      {
        id: "8",
        venue: "Jupiter",
        market: "BONK-PERP",
        side: "long",
        size: 5000000,
        entry: 0.000028,
        pnl: -420,
        exposure: 140000,
      },
    ],
  };
}

function mockEvents(): UpcomingEvent[] {
  return [
    {
      id: "e1",
      label: "US CPI print",
      when: "Today · 13:30 UTC",
      kind: "cpi",
      exposure: -28400,
    },
    {
      id: "e2",
      label: "FOMC decision",
      when: "Wed · 19:00 UTC",
      kind: "fed",
      exposure: 11200,
    },
    {
      id: "e3",
      label: "Spot ETH ETF ruling",
      when: "Fri · 21:00 UTC",
      kind: "etf",
      exposure: -8200,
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

export async function getExposureSummary(): Promise<ExposureSummary> {
  if (!LIVE) return mockExposure();
  try {
    const r = await fetch(`${API}/exposure`, { next: { revalidate: 5 } });
    if (!r.ok) return mockExposure();
    return (await r.json()) as ExposureSummary;
  } catch {
    return mockExposure();
  }
}

export async function getUpcomingEvents(): Promise<UpcomingEvent[]> {
  if (!LIVE) return mockEvents();
  try {
    const r = await fetch(`${API}/events`, { next: { revalidate: 30 } });
    if (!r.ok) return mockEvents();
    return (await r.json()) as UpcomingEvent[];
  } catch {
    return mockEvents();
  }
}

export async function getHedgeQuote(req: HedgeRequest): Promise<HedgeQuote> {
  if (LIVE) {
    try {
      const r = await fetch(`${API}/hedge/quote`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(req),
        cache: "no-store",
      });
      if (r.ok) return (await r.json()) as HedgeQuote;
    } catch {}
  }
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
