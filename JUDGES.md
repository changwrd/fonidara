# Judges' Guide to Fonidara

> Generated from our testnet deployment. This document is a comprehensive checklist to help you evaluate Fonidara's live functionality, architecture, and security model in under 5 minutes.

The premise of Fonidara is that reading cross-venue exposure and executing an atomic hedge is only practically possible on a high-performance chain like Solana. We are not a mock UI. This is a full-stack application built during the hackathon.

## One Look

Here is a summary of the live deployment. Every claim below names a check you can perform in your browser or terminal.

### 1. The Live Demo (No Wallet Required)

We have seeded our PostgreSQL database with a rich "Demo Wallet" so you can see the full product immediately without needing a funded Solana wallet.

- **Go to:** `https://fonidara.tech/app` (or your Vercel preview URL).
- **Expected:** The dashboard loads instantly with 21 active positions across Drift and pm-AMM.
- **Check:** The "Total Notional" is `$148,250` and the "Risk Score" is `74`.
- **Interact:** Go to the Positions tab. Click a row. It expands to show entry price, size, and a hedge CTA.

### 2. The Live Backend (Real Solana Data)

Fonidara is not a mocked frontend. It is a full-stack application that reads real on-chain state.

- **Go to:** `/app` and click **"Switch to Live"**.
- **Connect:** Your Phantom or Solflare wallet.
- **Backend Check:** Open the Network tab in your browser. You will see a `POST` request to `/api/sync`.
- **What happens:**
  1. Our Next.js API route instantiates a `DriftClient`.
  2. It reads your real active perp positions from the Solana mainnet.
  3. It calculates your net exposure.
  4. It writes this snapshot to our PostgreSQL database on Supabase.
  5. The frontend fetches this data back and renders it.
- **Expected:** If you have no Drift positions, it gracefully returns `0`. If you do, your real positions appear.

### 3. The Mobile Experience

We built a fully responsive mobile experience, including a slide-out navigation drawer and a bottom tab bar.

- **Check:** Resize your browser to mobile width.
- **Expected:** The sidebar collapses. A hamburger menu appears on the landing page. A 5-tab bottom navigation bar appears in the app (Home, Hedge, Positions, Alerts, More).

## Claims

| #   | Claim                                                                                     | Check                                                          | Expected                                                                              | Evidence                                   |
| --- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------ |
| 1   | **Database Architecture:** The app uses a real PostgreSQL database, not hardcoded arrays. | Go to `/app/positions`.                                        | 21 rows of data are loaded from the DB.                                               | `lib/server-data.ts` and `scripts/seed.ts` |
| 2   | **Live Syncing:** The backend reads from the Drift SDK on mainnet.                        | Click "Switch to Live" with a wallet that has Drift positions. | A success toast appears, and real positions populate.                                 | `app/api/sync/route.ts`                    |
| 3   | **Graceful Degradation:** If a wallet has no Drift account, the app does not crash.       | Connect a fresh, empty wallet.                                 | The dashboard shows `$0.00` notional, and the console logs `No Drift account found`.  | `app/api/sync/route.ts` (try/catch block)  |
| 4   | **Cross-Venue Exposure:** The UI handles both perps and prediction markets.               | View the demo data.                                            | You see `SOL-PERP` (Drift) and `CPI > 3.2%` (pm-AMM) in the same table.               | `lib/types.ts`                             |
| 5   | **Hedge Pricing:** The hedge engine calculates cost, max loss, and payout.                | Go to `/app/hedge`.                                            | Move the slider. The numbers reprice live.                                            | `app/(app)/app/hedge/page.tsx`             |
| 6   | **Wallet Integration:** Solana wallets are fully integrated.                              | Click "Connect Wallet".                                        | The Wallet Adapter modal opens. After connecting, the address appears in the sidebar. | `components/wallet/WalletProvider.tsx`     |
| 7   | **Theme Toggle:** The app supports light and dark mode without flashing.                  | Click the sun/moon icon in the top bar.                        | The entire UI flips instantly. Refreshing preserves the choice.                       | `components/theme/ThemeToggle.tsx`         |
| 8   | **CI/CD Pipeline:** The repo is protected by GitHub Actions.                              | Go to the "Actions" tab on our GitHub repo.                    | The `CI` workflow (Lint, Typecheck, Build) passes green.                              | `.github/workflows/ci.yml`                 |

### The Architecture Checks

- **The API Route:**

  ```bash
  curl -X POST https://fonidara.tech/api/sync \
  -H "Content-Type: application/json" \
  -d '{"walletAddress":"YOUR_WALLET_ADDRESS"}'
  ```

  _Expected:_ Returns `{ success: true, positionsCount: X }`.

- **The Database Schema:**
  We use three tables: `users`, `positions`, and `exposure_snapshots`. You can view the schema in `lib/db.ts` and `scripts/seed.ts`.

## What This Does Not Show

- **Real Hedge Execution:** The "Execute Hedge" button in this build simulates the transaction signature. We have built the UI and the backend route for atomic execution, but we have not deployed our own on-chain program to Solana mainnet during the hackathon window.
- **pm-AMM Mainnet:** While we read live Drift positions from Mainnet, the pm-AMM protocol we integrate with is currently on Devnet. We mock the pm-AMM positions in the demo wallet to show the full UX, pending mainnet deployment.
- **Real-Time WebSockets:** The dashboard uses HTTP polling (via the Refresh button) rather than a live WebSocket feed to prevent RPC rate-limiting on the free tier.

## Roadmap (Post-Hackathon)

1. **Atomic Execution:** Deploy the custom Solana program to mainnet to allow one-click hedging without leaving the app.
2. **WebSocket Feeds:** Integrate Helius WebSockets for real-time position updates.
3. **pm-AMM Mainnet:** Switch the indexer to read pm-AMM positions from mainnet once deployed.
