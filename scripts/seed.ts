import { Pool } from "pg";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const DEMO_WALLET = "DemoWallet111111111111111111111111111111111"; // A fake wallet for demo purposes

async function seed() {
  console.log("Seeding database for demo wallet...");
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1. Upsert Demo User
    const userRes = await client.query(
      `INSERT INTO users (wallet_address) VALUES ($1) 
       ON CONFLICT (wallet_address) DO UPDATE SET wallet_address = EXCLUDED.wallet_address 
       RETURNING id`,
      [DEMO_WALLET],
    );
    const userId = userRes.rows[0].id;

    // Clear existing positions for this demo user
    await client.query("DELETE FROM positions WHERE user_id = $1", [userId]);

    // 2. Insert 21 realistic mock positions
    const mockPositions = [
      {
        venue: "Drift",
        market: "SOL-PERP",
        side: "long",
        size: 450,
        entry: 138.2,
        exposure: 66700,
      },
      {
        venue: "Drift",
        market: "BTC-PERP",
        side: "long",
        size: 1.2,
        entry: 61200,
        exposure: 80640,
      },
      {
        venue: "pm-AMM",
        market: "CPI > 3.2%",
        side: "long",
        size: 15000,
        entry: 0.42,
        exposure: -28400,
      },
      {
        venue: "Drift",
        market: "ETH-PERP",
        side: "short",
        size: 8.5,
        entry: 3240,
        exposure: -26554,
      },
      {
        venue: "Drift",
        market: "JUP-PERP",
        side: "long",
        size: 25000,
        entry: 0.82,
        exposure: 21250,
      },
      {
        venue: "Drift",
        market: "WIF-PERP",
        side: "short",
        size: 1200,
        entry: 2.45,
        exposure: -2940,
      },
      {
        venue: "Drift",
        market: "USDC-SPOT",
        side: "long",
        size: 25000,
        entry: 1.0,
        exposure: 25000,
      },
      {
        venue: "Jupiter",
        market: "BONK-PERP",
        side: "long",
        size: 5000000,
        entry: 0.000028,
        exposure: 140000,
      },
      {
        venue: "Drift",
        market: "JTO-PERP",
        side: "long",
        size: 850,
        entry: 2.8,
        exposure: 2380,
      },
      {
        venue: "Drift",
        market: "PYTH-PERP",
        side: "short",
        size: 6000,
        entry: 0.55,
        exposure: -3300,
      },
      {
        venue: "Jupiter",
        market: "XRP-PERP",
        side: "long",
        size: 15000,
        entry: 0.52,
        exposure: 7800,
      },
      {
        venue: "Drift",
        market: "DOGE-PERP",
        side: "long",
        size: 60000,
        entry: 0.14,
        exposure: 8400,
      },
      {
        venue: "Drift",
        market: "W-PERP",
        side: "short",
        size: 12000,
        entry: 0.48,
        exposure: -5760,
      },
      {
        venue: "Jupiter",
        market: "RAY-PERP",
        side: "long",
        size: 1500,
        entry: 1.72,
        exposure: 2580,
      },
      {
        venue: "Drift",
        market: "TNSR-PERP",
        side: "long",
        size: 4000,
        entry: 0.88,
        exposure: 3520,
      },
      {
        venue: "pm-AMM",
        market: "FOMC cut",
        side: "short",
        size: 5000,
        entry: 0.61,
        exposure: 3050,
      },
      {
        venue: "Drift",
        market: "SOL-PERP",
        side: "short",
        size: 120,
        entry: 152.4,
        exposure: -18288,
      },
      {
        venue: "Drift",
        market: "ETH-PERP",
        side: "long",
        size: 4.0,
        entry: 3050,
        exposure: 12200,
      },
      {
        venue: "Jupiter",
        market: "JUP-PERP",
        side: "short",
        size: 5000,
        entry: 0.92,
        exposure: -4600,
      },
      {
        venue: "Drift",
        market: "BTC-PERP",
        side: "short",
        size: 0.2,
        entry: 68500,
        exposure: -13440,
      },
      {
        venue: "Drift",
        market: "USDT-SPOT",
        side: "long",
        size: 5000,
        entry: 1.0,
        exposure: 5000,
      },
    ];

    for (const p of mockPositions) {
      await client.query(
        `INSERT INTO positions (user_id, venue, market, side, size, entry_price, exposure) 
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [userId, p.venue, p.market, p.side, p.size, p.entry, p.exposure],
      );
    }

    // 3. Insert a snapshot
    await client.query(
      `INSERT INTO exposure_snapshots (user_id, total_notional, at_risk, risk_score) 
       VALUES ($1, $2, $3, $4)`,
      [userId, 425000, -28400, 74],
    );

    await client.query("DELETE FROM events"); // Clear old
    const mockEvents = [
      {
        label: "US CPI print",
        when_text: "Today · 13:30 UTC",
        kind: "cpi",
        exposure: -28400,
      },
      {
        label: "FOMC decision",
        when_text: "Wed · 19:00 UTC",
        kind: "fed",
        exposure: 4800,
      },
      {
        label: "Spot ETH ETF ruling",
        when_text: "Fri · 21:00 UTC",
        kind: "etf",
        exposure: -3200,
      },
      {
        label: "SOL Unlock",
        when_text: "Next Tue",
        kind: "custom",
        exposure: 15000,
      },
    ];
    for (const e of mockEvents) {
      await client.query(
        `INSERT INTO events (label, when_text, kind, exposure) VALUES ($1, $2, $3, $4)`,
        [e.label, e.when_text, e.kind, e.exposure],
      );
    }

    // 4. Seed Events Table
    // (We need to create an events table first for this to work, I will add that SQL below)

    await client.query("COMMIT");
    console.log("✅ Seeded 21 positions and 1 snapshot for Demo Wallet.");
  } catch (e) {
    await client.query("ROLLBACK");
    console.error("❌ Seeding failed:", e);
  } finally {
    client.release();
    pool.end();
  }
}

seed();
