export interface Position {
  id: string;
  venue: string;
  market: string;
  side: "long" | "short";
  size: number;
  entry: number;
  pnl: number;
  exposure: number;
}

export interface ExposureSummary {
  notional: number;
  atRisk: number;
  openHedges: number;
  riskScore: number;
  nextEventExposure: number;
  positions: Position[];
}

export interface UpcomingEvent {
  id: string;
  label: string;
  when: string;
  kind: "cpi" | "fed" | "etf" | "election" | "custom";
  exposure: number;
}

export type HedgeSide = "long" | "short";

export interface HedgeRequest {
  eventId: string;
  size: number;
  side: HedgeSide;
}

export interface HedgeExecution {
  id: string;
  quoteId: string;
  txSignature: string;
  executedAt: string;
  cost: number;
  maxLoss: number;
}

export interface HedgeQuote {
  id: string;
  venue: string;
  market: string;
  side: HedgeSide;
  size: number;
  cost: number;
  maxLoss: number;
  payout: number;
  expiresAt: string;
}
