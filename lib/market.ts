export interface NewsItem {
  id: string;
  source: string;
  time: string;
  headline: string;
  summary: string;
  tags: string[];
  impact: "high" | "medium" | "low";
}

export interface CalendarItem {
  id: string;
  date: string;
  time: string;
  title: string;
  category: "macro" | "crypto" | "equity" | "protocol";
  exposure: number | null;
  importance: "high" | "medium" | "low";
}

export const NEWS: NewsItem[] = [
  {
    id: "n1",
    source: "Bloomberg",
    time: "12m ago",
    headline: "Core CPI forecast raised to 3.4% ahead of Thursday print",
    summary:
      "Economists now expect core inflation at 3.4% year-over-year, up from 3.2% in the prior consensus. A hotter print would pressure rate-cut expectations and typically drives risk assets lower in the first hour.",
    tags: ["CPI", "Macro", "Rates"],
    impact: "high",
  },
  {
    id: "n2",
    source: "The Block",
    time: "38m ago",
    headline: "Spot ETH ETF inflows hit $412M over five sessions",
    summary:
      "Net inflows into US spot ETH ETFs reached $412M since Monday, the strongest weekly run since launch. Sustained inflows historically correlate with reduced realized volatility in ETH over the following two weeks.",
    tags: ["ETH", "ETF", "Flows"],
    impact: "medium",
  },
  {
    id: "n3",
    source: "Reuters",
    time: "1h ago",
    headline: "Fed officials split on timing of next cut",
    summary:
      "Two voting members signaled openness to a September cut, while three reiterated patience. The divergence raises the stakes on Thursday's CPI print and increases the expected move in rate-sensitive assets.",
    tags: ["Fed", "Rates"],
    impact: "high",
  },
  {
    id: "n4",
    source: "Solana Compass",
    time: "2h ago",
    headline: "Drift protocol TVL crosses $1.2B after perps volume surge",
    summary:
      "Drift's total value locked crossed $1.2B following a week of elevated perp volume. Higher TVL generally improves fill quality for large hedges and reduces the slippage cost Fonidara quotes.",
    tags: ["SOL", "Drift", "TVL"],
    impact: "low",
  },
  {
    id: "n5",
    source: "CoinDesk",
    time: "3h ago",
    headline: "pm-AMM venue liquidity deepens ahead of CPI markets",
    summary:
      "Liquidity providers added roughly $8M to CPI-linked outcome markets on the pm-AMM venue. Deeper books mean Fonidara can hedge larger notionals without moving the price against you.",
    tags: ["pm-AMM", "Liquidity"],
    impact: "medium",
  },
];

export const CALENDAR: CalendarItem[] = [
  {
    id: "c1",
    date: "Today",
    time: "13:30 UTC",
    title: "US CPI print",
    category: "macro",
    exposure: -12400,
    importance: "high",
  },
  {
    id: "c2",
    date: "Wed",
    time: "19:00 UTC",
    title: "FOMC decision",
    category: "macro",
    exposure: 4800,
    importance: "high",
  },
  {
    id: "c3",
    date: "Thu",
    time: "14:30 UTC",
    title: "Initial jobless claims",
    category: "macro",
    exposure: null,
    importance: "low",
  },
  {
    id: "c4",
    date: "Fri",
    time: "21:00 UTC",
    title: "Spot ETH ETF ruling",
    category: "equity",
    exposure: -3200,
    importance: "medium",
  },
  {
    id: "c5",
    date: "Next Tue",
    time: "—",
    title: "SOL validator unlock",
    category: "crypto",
    exposure: 7100,
    importance: "medium",
  },
];

export const MARKET_SNAPSHOT = [
  { symbol: "BTC", price: 67240.0, change: 1.1 },
  { symbol: "ETH", price: 3124.0, change: -0.8 },
  { symbol: "SOL", price: 148.2, change: 2.4 },
  { symbol: "JUP", price: 0.85, change: 4.2 },
  { symbol: "WIF", price: 2.42, change: -1.5 },
  { symbol: "CPI 3.2%", price: 0.42, change: 6.3, isOdds: true },
];
