# NPC Core Engine (Phase 1 foundation)

This branch introduces the first isolated NPC economy and simulation primitives.

## Modules
- `src/npc/npc-core.js`: six approved archetypes, dynamic population manager, virtual cash, spot holdings, fees, trade ledger and PnL.
- `src/npc/npc-storage.js`: IndexedDB persistence for NPC records, transactions and metadata.
- `src/npc/npc-scheduler.js`: deterministic seeded randomness and bounded round-robin decision scheduling.
- `src/engine/simulation-engine.js`: bounded, batched elapsed-time catch-up runner.
- `tests/*.test.js`: unit tests for economy, population, scheduling and catch-up.

## Run checks
```sh
npm test
npm run build
```

## Integration status
The legacy NPC strategies and feed are still active in the app. The new core modules are exposed under `window.__apex.npc` but are not yet the authoritative execution path for the legacy NPC strategy functions. The next integration stage must map legacy identities/archetypes, price/quote execution and social events into the new wallet and ledger without double-counting slippage or fees.

All balances are simulated virtual balances. No real-money trading is implemented.
