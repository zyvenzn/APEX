# FomoApp Reference & APEX Replication Blueprint

Status: in progress  
Target branch: `feat/fomoapp-replica`  
Reference set: four user-provided FomoApp screenshot archives (mobile web UI)  
Priority: visual fidelity first; complete feature coverage follows.

## Goal

Reconstruct the observable FomoApp product experience in APEX: page structure, navigation, visual hierarchy, responsive behavior, and user-facing interactions. APEX remains an independent simulator with its own data model, execution rules, and implementation. Do not copy FomoApp source code, proprietary assets, or brand identity.

## Screenshot-derived visual direction

- Mobile-first dark interface with near-black/navy page background.
- Dense, compact market rows with token icon, symbol/name, price, and percentage change.
- Thin separators and restrained card surfaces; avoid oversized generic dashboard cards.
- Bright blue/indigo primary actions and selected states.
- Green positive values and red/orange negative values.
- Persistent rounded bottom navigation on mobile.
- Centered, constrained content column on wider screens, with supporting side rail where appropriate.
- Compact typography, tabular numeric alignment, small labels, and clear hierarchy.
- Token detail screens emphasize chart and trading controls; profile, settings, and wallet screens use compact list rows.

## Page and feature inventory

| Area | Screens / visible elements | APEX work |
|---|---|---|
| Home / Wallet overview | Account balance, deposit CTA, watchlist/market tabs, empty states | Match balance hierarchy, compact market overview, wallet entry points |
| Markets | Token lists, categories/tabs, trending and discovery lists | Match dense list rows, filters, price/change alignment |
| Token detail | Token identity, price, chart, timeframe controls, market stats, trade CTA | Match chart-first detail layout and token information hierarchy |
| Trading | Buy/sell, amount keypad, percentage shortcuts, slippage/quick trade controls | Match compact trade panel and mobile action placement |
| Perpetuals | Perp market list, positions, long/short actions, position details | Match separate perp discovery and position flows |
| Activity | Bought/sold history, transaction values, timestamps | Match chronological activity list and color semantics |
| Portfolio / Positions | Position tabs, token holdings, PnL, balances | Match compact holdings rows and portfolio summary |
| Leaderboard | Traders, top holdings, top trades, ranked profiles | Match leaderboard tabs, ranking rows, trader cards |
| Profile | Trader profile, stats, positions/activity, rewards | Match profile header and segmented content |
| Edit profile | Name, bio, avatar/address fields, save action | Match form density and field treatment |
| Wallet / Deposit | Deposit, choose network, address and QR-related states | Reproduce visible flows with simulator-safe local data |
| Withdraw | Asset/network selection, amount, destination, confirmation | Build safe simulated flow; never send real funds |
| Settings | Profile/account, appearance, language, notifications, network/deposit options | Match grouped settings rows and selection screens |
| Help & Support | FAQ, deposit/withdraw support, troubleshooting | Match support navigation and article layout |
| Community / Social | Community discovery, trader activity and related tabs | Reproduce observable screens where present in the references |
| Invite members | Invite code/link and member list/empty state | Match invite flow with local simulation |

## Visual implementation order

1. **Design foundation:** colors, typography, spacing, borders, radii, icon sizing, responsive shell, bottom navigation.
2. **Core market surfaces:** home, markets, token detail, chart, trade panel.
3. **Account surfaces:** portfolio, activity, leaderboard, trader profile, edit profile.
4. **Wallet and settings:** deposit/withdraw simulation, network selection, settings, support, invite.
5. **Consistency pass:** transitions, active/empty/loading states, touch targets, overflow, safe-area behavior.

## Functional boundaries

- APEX trade execution, balances, holdings, fees, PnL, and simulated market state remain owned by APEX.
- Wallet and deposit/withdraw screens are UI simulations unless a separate real-wallet integration is explicitly designed later.
- Never imply that demo balances or transactions are real.
- Reuse existing working APEX behavior where possible; do not replace deterministic market/ledger logic merely to match appearance.
- Screenshot evidence supports visible UI and flow structure only. Hidden server behavior and exact business rules must not be inferred from screenshots.

## Current repository baseline

- Static, mobile-responsive app with `index.html`, `src/style.css`, and `src/app.js`.
- `build.js` inlines CSS and JavaScript into `index.html`.
- Existing UI already contains simulated token/perp markets, charts, trading, portfolio, leaderboard, and profile/settings surfaces.
- Existing E2E test entry point: `node tests/e2e.js`.

## Acceptance criteria

- Mobile screens are the primary visual target.
- Every reference-backed area is represented by a corresponding APEX page or explicit documented omission.
- Navigation and controls work; no decorative dead-end controls.
- All money/trading behavior remains simulated and consistent with APEX rules.
- `node build.js` completes successfully.
- `node tests/e2e.js` passes, with additional regression checks for newly implemented flows.
- Generated `index.html` remains synchronized with source CSS and JS.

## Implementation log

### Pass 02 — visual foundation (committed)

- Updated the design tokens toward the screenshot palette: near-black surfaces, indigo actions, muted labels, green gains, and red losses.
- Tightened desktop shell proportions and navigation density.
- Refined market rows, tabs, chips, form controls, sheets, and button treatment.
- Reworked the mobile navigation into a full-width bottom bar with safe-area padding instead of a floating capsule.
- Kept the same stylesheet in `src/style.css` and the generated `index.html` style block.

### Verification status

- Static source check: stylesheet in `index.html` matches `src/style.css`.
- Static source check: CSS braces and HTML script tags are balanced.
- Browser build and Playwright E2E have **not** been run in this environment. Do not treat this visual pass as browser-verified.
- No claim is made that every FomoApp screen or hidden behavior has been reproduced yet.

### Remaining work

1. Run `node build.js` and `node tests/e2e.js` in the repository runtime.
2. Compare actual mobile screenshots against the supplied references and correct spacing, density, iconography, and page-specific layouts.
3. Implement missing reference-backed pages and interactions.
4. Add screenshot/regression coverage for all major routes.

### Pass 03 — Markets, token detail, chart and trading

Reference screens inspected directly from the supplied archives:

- `Fomo Screenshot 1`: market list screen (image 3), token detail/candlestick screen (images 14 and 18), holders (17 and 19), feed (20), and About/transaction stats (25–26).
- The market screen shows the Watchlist / Tokens / Perps switch, horizontally scrolling market categories, a compact promo/info strip, token icon + symbol + market cap, and right-aligned price + 24h change.
- The token detail screen shows token identity, price/change, market cap and volume, a large candlestick chart, timeframe selector, chart-type control, Holders / Feed / About tabs, and a persistent bottom trade action.
- Holder rows include trader identity, position value, average entry and percentage performance. Feed rows distinguish Buy and Sell with amount and execution price. About includes description and buy/sell transaction counts, volume and buyer/seller counts.

Implemented in APEX:

- Added working market sorting options: default, top gainers, top losers, highest volume, and largest market cap.
- Increased chart canvas height and added a dotted price grid with right-side price labels.
- Matched chart timeframe choices to 1H, 1D, 7D, 1M and ALL.
- Added separate market-cap / 24h-volume metrics to token detail; perps show max leverage and 24h volume.
- Styled the trading sheet, amount controls, quick amount buttons, stats, and CTA to better match the compact dark mobile reference.
- Replaced the generic token warning strip with an explicit APEX simulation-fee note; rugged tokens retain a non-tradable warning.
- Preserved APEX trade execution and fee rules; no real-wallet actions were introduced.

Verification:
- `src/app.js` contains one `pgHome`, one `pgToken`, and one `tradeHTML` definition.
- `index.html` was regenerated from the current `src/style.css` and `src/app.js`; both source blocks match exactly.
- Static checks passed: CSS braces balanced, script tags balanced, market sort handler present, and chart timeframe controls present.
- Browser rendering, `node build.js`, and Playwright E2E remain unverified because this session has GitHub file access but no repository runtime.


### Pass 04 — Holder and Feed details

- Holder rows now include simulated average entry, supply share, position value, PnL percentage, and Follow controls; values are estimates, not on-chain holder data.
- Feed trade cards now distinguish Buy/Sell and include average entry market cap and estimated execution price alongside simulated PnL.
- Added compact styling foundations for the dedicated Perps surface. Perps view and trading-panel interaction refinement remain in progress.

Verification: source edits only; build, browser rendering, and E2E are not yet run.


### Pass 05 — Dedicated Perps discovery

- Perps tab now separates the perpetual market list from spot-token discovery.
- Added Perps cash, open-position count, and aggregate listed-market volume summary.
- Open positions show side, leverage, margin, entry price, current value, and unrealized return.
- Markets are sorted by listed 24h volume and expose direct Long/Short entry actions. They still use the existing APEX simulated execution and risk engine.

Trading interaction refinements:

- Buy presets now cover smaller and larger amounts plus Max; sell presets include 10%, 25%, 50%, 75%, and 100%.
- Buy estimates expose the APEX slippage setting beside the existing receive/fee/impact estimate. Sell estimates now include fee and remaining-position value.
- Direct Long/Short buttons on Perps open the existing trade sheet with the selected side prefilled; execution still validates through `openPerp`.

Verification: source edits only. Build, browser rendering, and E2E remain unverified.


### Perps correction — screenshot comparison

The initial Perps implementation was a generic dashboard and did not match the supplied FomoApp screen. Replaced it with the reference structure: compact top bar with centered balance, the Watchlist / Tokens / Perps tabs, and a direct market list. Removed the summary cards, open-position block, and inline Long/Short buttons. Each market row now shows its token icon, symbol, leverage badge, 24h volume, price, and percentage change. Selecting a row opens the existing token/perpetual detail flow; trade direction is selected in the trade sheet, not from the market list.

Verification: static source and generated HTML synchronization only. Browser screenshot comparison and build/E2E remain to be run.
