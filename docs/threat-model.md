# Threat Model

## What Fonidara protects against

- **Oracle Wicks:** By enforcing max loss in the transaction payload, a user cannot be liquidated beyond their specified hedge cost.
- **Cross-Venue Fragmentation:** The indexer aggregates positions server-side, preventing users from misjudging their total exposure.

## What we do NOT protect against (User Responsibility)

- **Private Key Compromise:** Fonidara is non-custodial. If your wallet is compromised, the attacker can sign hedges.
- **Smart Contract Risk:** The underlying Drift and pm-AMM protocols carry inherent smart contract risk. Fonidara surfaces this risk but does not underwrite it.
- **RPC Failure:** If Helius or the Solana network halts, the indexer will show stale data. (See `/status`).
