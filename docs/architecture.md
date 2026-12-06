# Architecture

Fonidara is a client-side heavy application built on Next.js, designed to be fast, responsive, and deeply integrated with Solana wallets.

## Frontend

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (Custom Design Tokens)
- **State Management:** React Context (Theme, i18n), local React state for UI.
- **Web3 Integration:** `@solana/wallet-adapter` for wallet connection (Phantom, Solflare).

## Data Layer

The application is designed with a seam (`lib/data.ts`) that separates the UI from the data source.

- **Demo Mode (`NEXT_PUBLIC_USE_LIVE_DATA="false"`):** The app returns deterministic mock data. This is the current default to ensure judges have a stable experience.
- **Live Mode (`NEXT_PUBLIC_USE_LIVE_DATA="true"`):** The app fetches from an external REST API (`NEXT_PUBLIC_API_BASE`).

## Indexer (External)

The live indexer is responsible for reading on-chain state across venues (Drift, pm-AMM) and aggregating it into the `ExposureSummary` type expected by the frontend. This runs as a separate Node.js service.

## Execution

Hedges are built client-side and signed by the user's wallet. The transaction reads from both venues and executes the offsetting position atomically. Max loss guards are enforced in the transaction instruction data.
