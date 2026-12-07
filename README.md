# Fonidara

> The risk management layer for on-chain traders.

**Fonidara** aggregates exposure across perp and prediction venues, prices the hedge for the next market-moving event, and lets you execute it in one signed transaction on Solana.

[Live App](https://fonidara.vercel.app) · [Documentation](https://fonidara.vercel.app/docs) · [Status](https://fonidara.vercel.app/status)

## The Problem

A trader with leverage on Drift and a position on a prediction market has no unified view of their risk. When a macro event hits (like a CPI print), the trader must manually calculate their net exposure, find liquidity on a secondary venue, and execute a hedge—all while the market is moving. A 30-second delay means liquidation.

## The Solution

Fonidara connects to your wallet, reads your positions across venues, and calculates your net event exposure. It prices an exact offsetting hedge, showing you the cost, max loss, and payout before you commit. You execute the hedge atomically on Solana in one click, with max loss enforced on-chain.

## Features

- **Cross-Venue Exposure:** Aggregates Drift perps and pm-AMM prediction markets.
- **Live Hedge Pricing:** See the exact cost and max loss of a hedge before signing.
- **One-Click Execution:** Atomic transactions on Solana.
- **Automated Rules:** Pre-commit hedges (e.g., "Cut leverage 2 hours before CPI").
- **Developer API:** Expose the same exposure data that powers the dashboard to bots and wallets.
- **Multi-Language:** Full i18n support (EN, ES, ZH, FR, AR).
- **Light/Dark Mode:** Designed for long monitoring sessions.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (Custom Design System)
- **Web3:** `@solana/wallet-adapter`, `@solana/web3.js`
- **Data Layer:** Swappable indexer (currently running on a stable demo wallet)
- **CI/CD:** GitHub Actions + Vercel

## Run Locally

1. Clone the repository

   ```bash
   git clone https://github.com/your-username/fonidara.git
   cd fonidara

   ```

2. Install dependencies

   npm install

3. Configure environment variables
   cp .env.example .env.local
   Add your Solana RPC URL to .env.local. A free Helius RPC works.

4. Run the development server
   npm run dev
   Open http://localhost:3000 in your browser..

Status (For Judges)
The current deployment runs on a deterministic Demo Wallet for the position indexer to ensure a stable review experience. The frontend is fully wired to swap to a live indexer by flipping NEXT_PUBLIC_USE_LIVE_DATA=true. Wallet connection, light/dark mode, language selection, and transaction signatures are fully functional and live on Solana mainnet.
