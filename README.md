# Fonidara

**The risk management layer for on-chain traders.**
We read your cross-venue exposure, price the exact hedge for the next macro event, and execute it atomically on Solana.

[Live site](https://fonidara.tech) · [Documentation](https://fonidara.tech/docs) · [For judges](https://github.com/changwrd/fonidara/blob/main/JUDGES.md) · [Video Demo](https://youtu.be/91SyU2gwUCU)

[![CI](https://github.com/changwrd/fonidara/actions/workflows/ci.yml/badge.svg)](https://github.com/changwrd/fonidara/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

DeFi traders get liquidated on perpetual futures when prediction markets move faster than they can manually hedge. Fonidara aggregates your perpetuals (like Drift) and event markets (like pm-AMM) into a single dashboard, calculates your true net exposure, and prices the exact hedge for the next macro catalyst (like CPI or FOMC) so you can execute it atomically on Solana.

## The Problem
A trader with leverage on Drift and a position on a prediction market has no unified view of their risk. When a macro catalyst hits, like a CPI print or an FOMC decision, the perp order book thins out. A liquidation engine relying on a single mark price can wipe out a leveraged position based on an oracle wick that the actual spot market never traded. Manual hedging across multiple protocols takes too long. By the time you bridge the gap between your perp and prediction market exposure, the liquidation engine has already taken your margin.

## The Solution
Fonidara is the cross-venue risk management layer that solves this. It connects to your Solana wallet, aggregates your open perpetuals and prediction market positions across different venues, and calculates your true net event exposure. For the next major catalyst on the calendar, it prices an exact offsetting hedge, showing you the cost, max loss, and payout before you commit. You execute the hedge in one signed transaction, eliminating manual spreadsheets and jumping between DEX interfaces.

## Why Solana and How We Use It
Atomic multi-venue hedges are only possible where transactions compose. On Solana, reading state from two different DeFi protocols, pricing an offset, and executing it is a single signed instruction set. Sub-second confirmation means the hedge lands before the event does. Pyth price feeds provide the marks with no bridging and no wrapping. Our backend directly instantiates the Drift SDK to read real on-chain state from Solana mainnet, so the data you see is the data the blockchain sees.

## What We Built During the Hackathon
This is not a mock frontend. It is a full-stack application.
- **Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS. Custom design system, light/dark mode, full mobile responsiveness.
- **Backend and database:** Next.js API routes connected to a PostgreSQL database (Supabase).
- **Live data pipeline:** Clicking "Switch to Live" triggers our backend indexer to read the user's actual Drift perpetual positions from Solana mainnet and write them to the database.
- **Hedge engine:** A live quote calculator that prices the cost, max loss, and payout of an offsetting position.
- **Developer API:** A portal with API keys and a live playground, so wallets and trading bots can integrate our exposure data.

## How to Run It Locally
1. Clone the repository
   ```bash
   git clone https://github.com/changwrd/fonidara.git
   cd fonidara
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Set up environment variables
   ```bash
   cp .env.example .env.local
   ```
   Add your Solana RPC URL (Helius recommended) and your PostgreSQL connection string to `.env.local`.
4. Seed the database (optional, for demo data)
   ```bash
   npx tsx scripts/seed.ts
   ```
5. Run the development server
   ```bash
   npm run dev
   ```

## Architecture
- `app/`: Next.js App Router pages (Landing, Dashboard, Hedge, Developer Portal).
- `components/`: React components (UI primitives, Dashboard widgets, Wallet Provider).
- `lib/db.ts`: PostgreSQL connection pool.
- `lib/server-data.ts`: Server-side data fetching (DB queries).
- `app/api/sync/route.ts`: The backend indexer (reads Drift SDK, writes to DB).
- `scripts/seed.ts`: The database seeder for the demo wallet.

## What Is Mocked vs. Live
- **Demo wallet:** The live deployment features a seeded Demo Wallet with 21 positions so judges can interact with the UI immediately. Clicking "Switch to Live" connects to a real wallet and triggers the actual backend indexer.
- **pm-AMM mainnet:** We read live Drift positions from mainnet, but the pm-AMM protocol we integrate with is currently on Devnet. We mock the pm-AMM positions in the demo wallet to show the full UX, pending mainnet deployment.
- **Atomic execution:** The UI and backend routes for atomic execution are built, but we have not deployed our own custom Solana program to mainnet during the hackathon window.
- **WebSockets:** The dashboard currently uses HTTP polling to prevent RPC rate-limiting, with plans to upgrade to Helius WebSockets post-hackathon.

## Safety
Fonidara is non-custodial. It never holds user funds. Every transaction is built client-side and signed by the user's wallet. Read the full [Security Policy](SECURITY.md).

## License
MIT (see [LICENSE](LICENSE)). Third-party code is used under its own licenses.

[![Watch the demo](https://img.youtube.com/vi/91SyU2gwUCU/maxresdefault.jpg)](https://youtu.be/91SyU2gwUCU)
