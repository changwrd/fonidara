import type { ExposureSummary, Position } from "./types";
import { query } from "./db";

// Define the shape of our database rows so TypeScript knows exactly what to expect
interface UserRow {
  id: string;
}
interface SnapshotRow {
  total_notional: string;
  at_risk: string;
  risk_score: number;
}
interface PositionRow {
  id: string;
  venue: string;
  market: string;
  side: string;
  size: string;
  entry_price: string;
  exposure: string;
}

export async function getExposureSummary(
  walletAddress: string,
): Promise<ExposureSummary> {
  try {
    // 1. Find user
    const userRes = (await query(
      "SELECT id FROM users WHERE wallet_address = $1",
      [walletAddress],
    )) as UserRow[];
    if (userRes.length === 0) {
      return {
        notional: 0,
        atRisk: 0,
        openHedges: 0,
        riskScore: 0,
        nextEventExposure: 0,
        positions: [],
      };
    }

    const userId = userRes[0].id;

    // 2. Get latest snapshot
    const snapshotRes = (await query(
      "SELECT * FROM exposure_snapshots WHERE user_id = $1 ORDER BY snapshot_at DESC LIMIT 1",
      [userId],
    )) as SnapshotRow[];

    const snapshot = snapshotRes[0] || {
      total_notional: "0",
      at_risk: "0",
      risk_score: 0,
    };

    // 3. Get positions
    const positionsRes = (await query(
      "SELECT * FROM positions WHERE user_id = $1",
      [userId],
    )) as PositionRow[];

    const positions: Position[] = positionsRes.map((row) => ({
      id: row.id,
      venue: row.venue,
      market: row.market,
      side: row.side as "long" | "short",
      size: parseFloat(row.size),
      entry: parseFloat(row.entry_price),
      pnl: 0,
      exposure: parseFloat(row.exposure),
    }));

    return {
      notional: parseFloat(snapshot.total_notional),
      atRisk: parseFloat(snapshot.at_risk),
      openHedges: 0,
      riskScore: snapshot.risk_score,
      nextEventExposure: parseFloat(snapshot.at_risk),
      positions,
    };
  } catch (error) {
    console.error("DB fetch error:", error);
    return {
      notional: 0,
      atRisk: 0,
      openHedges: 0,
      riskScore: 0,
      nextEventExposure: 0,
      positions: [],
    };
  }
}

interface EventRow {
  id: string;
  label: string;
  when_text: string;
  kind: string;
  exposure: string;
}

export async function getUpcomingEvents(): Promise<
  import("./types").UpcomingEvent[]
> {
  try {
    const res = (await query(
      "SELECT * FROM events ORDER BY label ASC",
    )) as EventRow[];
    return res.map((row) => ({
      id: row.id,
      label: row.label,
      when: row.when_text,
      kind: row.kind as "cpi" | "fed" | "etf" | "custom",
      exposure: parseFloat(row.exposure),
    }));
  } catch (e) {
    console.error("Failed to fetch events", e);
    return [];
  }
}
