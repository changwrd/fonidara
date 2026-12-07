/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { Connection, PublicKey } from "@solana/web3.js";
import {
  DriftClient,
  BASE_PRECISION,
  QUOTE_PRECISION,
  convertToNumber,
} from "@drift-labs/sdk";
import { BN } from "@coral-xyz/anchor";
import { query } from "@/lib/db";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { walletAddress } = await req.json();

  if (!walletAddress) {
    return NextResponse.json(
      { error: "Missing walletAddress" },
      { status: 400 },
    );
  }

  try {
    // 1. Upsert user in Postgres
    const insertUserSql = `
      INSERT INTO users (wallet_address) 
      VALUES ($1) 
      ON CONFLICT (wallet_address) DO UPDATE SET wallet_address = EXCLUDED.wallet_address 
      RETURNING id
    `;
    const userRes = await query(insertUserSql, [walletAddress]);
    const userId = userRes[0].id;

    // 2. Connect to Solana
    const connection = new Connection(
      process.env.NEXT_PUBLIC_SOLANA_RPC!,
      "confirmed",
    );
    const dummyWallet = {
      publicKey: new PublicKey(walletAddress),
      signTransaction: async (tx: any) => tx,
      signAllTransactions: async (txs: any) => txs,
    } as any;

    const driftClient = new DriftClient({
      connection: connection as any,
      wallet: dummyWallet as any,
      env: "mainnet-beta",
      activeSubAccountId: 0,
      perpMarketIndexes: [], // Disable perp subscriptions
      spotMarketIndexes: [], // Disable spot subscriptions
      oracleInfos: [], // Disable oracle subscriptions
    });

    // await driftClient.subscribe(); <-- DELETE THIS LINE`
    let driftPositions: any[] = [];
    try {
      const user = driftClient.getUser();
      driftPositions = user.getActivePerpPositions();
    } catch (e: unknown) {
      console.log(
        `No Drift account found for ${walletAddress}. Assuming 0 positions.`,
      );
    }

    // 3. Clear old positions
    await query("DELETE FROM positions WHERE user_id = $1", [userId]);

    let totalNotional = 0;
    let atRisk = 0;

    // 4. Insert new positions
    for (const pos of driftPositions) {
      const market = driftClient.getPerpMarketAccount(pos.marketIndex);
      if (!market) continue;

      const marketName = String.fromCharCode(
        ...market.name.filter((c: number) => c !== 0),
      );
      const isLong = pos.baseAssetAmount.gt(new BN(0));
      const side = isLong ? "long" : "short";
      const size = convertToNumber(pos.baseAssetAmount.abs(), BASE_PRECISION);
      const entryPrice = convertToNumber(
        pos.quoteEntryAmount
          .abs()
          .mul(BASE_PRECISION)
          .div(pos.baseAssetAmount.abs()),
        QUOTE_PRECISION,
      );

      const exposure = size * entryPrice;
      totalNotional += exposure;
      atRisk -= exposure * 0.1;

      const insertPosSql = `
        INSERT INTO positions (user_id, venue, market, side, size, entry_price, exposure)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
      `;
      await query(insertPosSql, [
        userId,
        "Drift",
        `${marketName}-PERP`,
        side,
        size,
        entryPrice,
        exposure,
      ]);
    }

    // 5. Snapshot
    const riskScore =
      totalNotional > 0
        ? Math.min(100, Math.round((Math.abs(atRisk) / totalNotional) * 100))
        : 0;
    const insertSnapshotSql = `
      INSERT INTO exposure_snapshots (user_id, total_notional, at_risk, risk_score)
      VALUES ($1, $2, $3, $4)
    `;
    await query(insertSnapshotSql, [userId, totalNotional, atRisk, riskScore]);

    await driftClient.unsubscribe();

    return NextResponse.json({
      success: true,
      positionsCount: driftPositions.length,
      totalNotional,
      atRisk,
    });
  } catch (error: any) {
    console.error("Sync error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
