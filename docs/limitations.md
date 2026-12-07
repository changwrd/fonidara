# Current Limitations (Hackathon Release)

We believe in building in public and stating our limits clearly.

1. **pm-AMM is Devnet Only:** While we read live Drift positions from Mainnet, the pm-AMM protocol we integrate with is currently on Devnet. We mock the pm-AMM positions in the demo wallet to show the full UX, pending mainnet deployment.
2. **Hedge Execution is Simulated:** The "Execute Hedge" button currently simulates the transaction signature. We have built the UI and backend route for atomic execution, but have not deployed our own on-chain program to Solana mainnet during the hackathon window.
3. **No Real-Time WebSockets:** The dashboard uses HTTP polling (via the Refresh button) rather than a live WebSocket feed to prevent RPC rate-limiting on the free tier.
