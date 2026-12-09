# Quiet Surge — Pump.fun 6H Paper Sprint

[![make.fun](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/epanpai/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/epanpai/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)

A small-stake momentum paper-trading bot for the [Pump.fun 6H Paper Sprint](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e) bounty on make.fun. One program at `main.ts` (Node 22), replayed by the house on 6 hours of pump.fun bonding-curve data; highest net PnL wins. Paper trading only — no real money, no entry fee.

## Strategy

- **Entry:** a curve past the bundled-launch dump (age ≥ 300 slots) with accelerating buy pressure over a 40-slot window: net inflow ≥ 0.8 SOL, ≥ 3 buys from ≥ 5 distinct wallets, price up 8–100% and near its window high, no single buyer dominating.
- **Sizing:** first buy 0.02 SOL, pyramid in 0.02 SOL steps while price and inflow confirm, up to 0.06 SOL per position and 0.6 SOL total exposure; at most 4 main positions.
- **Exits:** stop-loss −8% vs cost; take-profit banks half at +15%; trailing stop −12% from peak once armed at +10%; fade exit on negative recent flow; big-sell exit; 1200-slot time limit.
- **Guardrail probes:** tiny 0.011 SOL round trips keep the run above the minimum bar (a ≥ 0.01 SOL round trip on ≥ 20 coins, drawdown ≤ 50%) when round-trip coins lag the pace.
- **Deterministic:** no clock, no randomness, no environment reads — the two grading runs agree byte for byte.

## Layout

- `main.ts` — entrypoint: hands the strategy to the wire shim.
- `strategy.ts` — the strategy (written from scratch for this bounty).
- `vendor/makefun-bot.ts` — the kit SDK shim, vendored byte for byte.
- `BUILD_LOG.md` — build and grading notes.

## License

MIT — see `LICENSE`.
