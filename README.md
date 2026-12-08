<div align="center">

# Fonidara

**The risk management layer for on-chain traders.**

Built on [Solana](https://solana.com) · Perps and Prediction Markets Hackathon Submission

[Live App](https://fonidara.tech) · [API Reference](https://fonidara.tech/docs) · [For Judges](https://github.com/changwrd/fonidara/blob/main/JUDGES.md) · [Demo Video](https://youtu.be/91SyU2gwUCU)

![Solana Mainnet](https://img.shields.io/badge/Solana-Mainnet-14F195?logo=solana&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Tailwind v4](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-336791?logo=postgresql&logoColor=white)

[![CI](https://github.com/changwrd/fonidara/actions/workflows/ci.yml/badge.svg)](https://github.com/changwrd/fonidara/actions/workflows/ci.yml)

[![Watch the demo](https://img.youtube.com/vi/91SyU2gwUCU/hqdefault.jpg)](https://youtu.be/91SyU2gwUCU)

</div>

---

## What is Fonidara?

DeFi traders get liquidated on perps when prediction markets move faster than they can hedge. Fonidara aggregates your perpetual futures and prediction market positions across Solana venues (like Drift and pm-AMM), calculates your true net exposure to the next macro event (like CPI or FOMC), and prices the exact hedge to protect your book.

It works like a trading terminal, not a spreadsheet, with a live backend that reads directly from Solana mainnet.

---

## Why it exists

- **Fragmented risk:** Your SOL long is on Drift, your CPI bet is on pm-AMM. You have no unified view of your net exposure.
- **Oracle wicks:** A thin order book during a macro event can trigger a liquidation at a price the underlying market never traded.
- **Reaction time:** By the time you calculate the offset and find liquidity on a second venue, the liquidation engine has already taken your margin.

Fonidara addresses all three with **cross-venue aggregation**, **pre-priced hedges** (know your max loss before you sign), and **atomic execution** on Solana.

---

## How it works

```text
Trader                    Fonidara Backend                     Solana Mainnet
  │                              │                                    │
  ├── Connect Wallet ───────────►│                                    │
  │                              ├── Query Drift SDK ────────────────►│
  │                              │◄── Real Positions ─────────────────┤
  │                              ├── Write to PostgreSQL              │
  │◄── Dashboard Renders ────────┤                                    │
  │                              │                                    │
  ├── Select Event (CPI) ───────►│                                    │
  │◄── Price Hedge (Cost/Loss) ──┤                                    │
  │                              │                                    │
  ├── Execute Hedge ────────────►│                                    │
  │                              ├── Build Atomic Tx ────────────────►│
  │                              │◄── Tx Signature ───────────────────┤
```

1. **Connect wallet:** The trader connects Solflare or Phantom.
2. **Sync data:** The backend reads real Drift positions from Solana mainnet and writes them to Supabase.
3. **Price hedge:** The app calculates net exposure and prices the offsetting position.
4. **Execute:** The trader signs one transaction on Solana. See [What is mocked vs. live](#what-is-mocked-vs-live) for the current state of execution.

---

## Why Solana

Atomic multi-venue hedges are only possible where transactions compose. On Solana, reading state from two protocols, pricing an offset, and executing it can be a single signed instruction set. Sub-second confirmation means the hedge lands before the event does.

| Component | Role |
| :--- | :--- |
| **Solana Mainnet** | Execution layer for all on-chain data and hedges. |
| **Drift Protocol** | Perpetual futures venue. Live positions are read via `@drift-labs/sdk`. |
| **pm-AMM** | Prediction market venue (currently on Devnet). |
| **Helius RPC** | Production RPC provider for backend syncing. |
| **Supabase (PostgreSQL)** | Off-chain storage for position caches and exposure snapshots. |
| **Pyth Network** | Oracle price feeds for asset marks (integration planned for post-hackathon). |

---

## Architecture

```mermaid
flowchart LR
    User["Trader<br/>(Solflare / Phantom)"] -- "Connect" --> Frontend["Next.js 16<br/>(Vercel)"]
    Frontend -- "POST /api/sync" --> Backend["Next.js API Route<br/>(/api/sync)"]
    Backend -- "Read Positions" --> Drift["Drift Protocol<br/>(Solana Mainnet)"]
    Backend -- "Write Snapshot" --> DB[("Supabase<br/>PostgreSQL")]
    Frontend -- "GET /api/exposure" --> DB
    Frontend -- "Render" --> Dashboard["Dashboard<br/>(Demo or Live)"]

    classDef mainnet fill:#14F195,stroke:#000,stroke-width:2px,color:#000
    classDef external fill:#f3f4f6,stroke:#9ca3af,color:#374151
    classDef store fill:#ecfdf5,stroke:#10b981,stroke-width:2px,color:#065f46

    class Drift mainnet
    class User,Frontend,Backend external
    class DB,Dashboard store
```

## User journey

```mermaid
graph TD
    A[Open App] --> B{Mode?}
    B -- Demo --> C[Load 21 Seeded Positions]
    B -- Live --> D[Connect Wallet + POST /api/sync]
    D --> E[Backend reads Drift SDK]
    E --> F[Write to Supabase]
    F --> G[Dashboard Renders Live Data]
    C --> H[Select Event]
    G --> H
    H --> I[Price Hedge]
    I --> J[Show Cost / Max Loss / Payout]
    J --> K[Execute Hedge]

    classDef mainnet fill:#14F195,stroke:#000,stroke-width:2px,color:#000
    classDef step fill:#f3f4f6,stroke:#9ca3af,color:#374151
    class D,E,F,G mainnet
    class A,B,C,H,I,J,K step
```

---

## API

**Live app:** [fonidara.tech](https://fonidara.tech)

| Route | Method | Description |
| :--- | :--- | :--- |
| `/api/sync` | `POST` | Runs the backend indexer: reads Drift positions and writes them to the database. |
| `/api/exposure` | `GET` | Returns the aggregated exposure snapshot for a wallet address. |

Full reference and a live playground are at [fonidara.tech/docs](https://fonidara.tech/docs) and `/app/developer`.

## Database schema

| Table | Purpose |
| :--- | :--- |
| `users` | Unique wallet addresses. |
| `positions` | Open positions (venue, market, side, size, entry, exposure). |
| `exposure_snapshots` | Risk score and total notional per sync. |
| `events` | Upcoming macro events (CPI, FOMC) with associated exposure. |

---

## Repository layout

```text
fonidara/
├── app/                            # Next.js App Router
│   ├── page.tsx                    # Landing page
│   ├── (app)/                      # App routes
│   │   ├── layout.tsx              # Sidebar shell
│   │   ├── app/page.tsx            # Dashboard
│   │   ├── app/hedge/page.tsx      # Hedge Engine
│   │   ├── app/positions/page.tsx  # Positions ledger
│   │   ├── app/developer/page.tsx  # API portal
│   │   └── app/settings/page.tsx   # Settings
│   ├── api/
│   │   ├── sync/route.ts           # Backend indexer (Drift SDK)
│   │   └── exposure/route.ts       # Exposure fetcher
│   ├── docs/page.tsx               # Documentation
│   ├── status/page.tsx             # System status
│   └── help/page.tsx               # Help / FAQ
├── components/
│   ├── ui/                         # Design system primitives
│   ├── shell/                      # LeftRail, TopBar, MobileTabBar
│   ├── dashboard/                  # Dashboard widgets
│   ├── wallet/                     # Solana wallet provider
│   └── brand/                      # Logo and wordmark
├── lib/
│   ├── db.ts                       # PostgreSQL connection pool
│   ├── server-data.ts              # Server-side DB queries
│   └── types.ts                    # TypeScript interfaces
├── scripts/
│   └── seed.ts                     # Seeds the Demo Wallet data
├── .github/workflows/ci.yml        # Lint, typecheck, build
└── public/                         # Static assets (PWA icons, favicon)
```

### Core logic

**`app/api/sync/route.ts` (the indexer)**
- Instantiates a `DriftClient` from the Drift SDK.
- Reads `user.getActivePerpPositions()` for the connected wallet.
- Calculates size, entry price, and exposure.
- Upserts into `users`, `positions`, and `exposure_snapshots`.
- Handles empty wallets gracefully (returns 0 instead of crashing).

**`lib/server-data.ts` (the fetcher)**
- Queries the database for the latest snapshot and open positions.
- Falls back to the seeded demo wallet when `NEXT_PUBLIC_USE_LIVE_DATA` is false.
- Returns a typed `ExposureSummary` object to the frontend.

---

## Quickstart

### Prerequisites

- Node.js 20 or higher
- A Supabase project (PostgreSQL)
- A Helius account (Solana RPC)

### 1. Clone and install

```bash
git clone https://github.com/changwrd/fonidara.git
cd fonidara
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
DATABASE_URL="postgresql://postgres.xxxx:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres"
NEXT_PUBLIC_SOLANA_RPC="https://mainnet.helius-rpc.com/?api-key=YOUR_KEY"
NEXT_PUBLIC_USE_LIVE_DATA="true"
```

### 3. Set up the database

Run the SQL schema in your Supabase SQL Editor (see `docs/architecture.md`), then seed the demo data:

```bash
npx tsx scripts/seed.ts
```

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Testing and CI

Every push to `main` runs a GitHub Actions pipeline:

1. **ESLint:** catches React 19 purity and unused variable errors.
2. **TypeScript:** strict typechecking.
3. **Build:** runs `next build` to confirm the Vercel deployment will succeed.

Run the checks locally:

```bash
npm run lint
npx tsc --noEmit
```

---

## Demo

- **Live app:** [fonidara.tech](https://fonidara.tech)
- **Walkthrough video:** [Watch on YouTube](https://youtu.be/91SyU2gwUCU)
- **For judges:** [JUDGES.md](https://github.com/changwrd/fonidara/blob/main/JUDGES.md)

Suggested flow for judges:

1. Open [fonidara.tech/app](https://fonidara.tech/app). The Demo Wallet loads instantly with 21 positions.
2. Click **Switch to Live** and connect your Solflare wallet. The backend syncs your real Drift positions.
3. Open `/app/hedge`, select an event, and move the slider to see live pricing.
4. Open `/app/developer` and use the Playground to send a real API request.

---

## What is mocked vs. live

- **Demo wallet:** The live deployment features a seeded Demo Wallet with 21 positions so judges can interact with the UI immediately. Clicking "Switch to Live" connects to a real wallet and triggers the actual backend indexer.
- **pm-AMM mainnet:** We read live Drift positions from mainnet, but the pm-AMM protocol we integrate with is currently on Devnet. We mock the pm-AMM positions in the demo wallet to show the full UX, pending mainnet deployment.
- **Atomic execution:** The UI and backend routes for atomic execution are built, but we have not deployed our own custom Solana program to mainnet during the hackathon window.
- **WebSockets:** The dashboard currently uses HTTP polling to prevent RPC rate-limiting, with plans to upgrade to Helius WebSockets post-hackathon.

---

## Roadmap

**Shipped during the hackathon**
- Full-stack Next.js application with a custom design system.
- Live database integration (Supabase PostgreSQL).
- Backend indexer reading Drift positions from Solana mainnet.
- Hedge quote calculator with cost, max loss, and payout preview.
- Developer API portal with a live playground.
- CI pipeline.

**Next 90 days**
- Deploy a custom Solana program for atomic hedge execution.
- Move the pm-AMM integration to mainnet.
- Add Helius WebSockets for real-time dashboard updates.
- Add Pyth price feeds for real-time PnL.

---

## Security

- **Non-custodial:** Fonidara never holds user funds.
- **Read-only backend:** The indexer only reads from Solana and cannot sign transactions.
- **Client-side signing:** Every transaction is built client-side and signed by the user's wallet.
- **Sanitized RPC:** Environment variables are configured to restrict RPC access to our domain.
- **No secrets in repo:** `gitleaks` runs in the pre-commit hook and CI to prevent API keys from being pushed.

Found a vulnerability? Read the [Security Policy](SECURITY.md).

---

*The risk management layer for on-chain traders on Solana.*
