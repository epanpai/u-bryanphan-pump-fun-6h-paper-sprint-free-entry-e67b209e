# BUILD_LOG — u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e (Quiet Surge)

- 2026-12-09 15:52 WIB: builder session started after open (opensAt 2026-12-09T08:46:42Z). Read detail API + RULES.txt fully (241 lines) + SDK shim types + baseline-equal-weight as reference. Harness pumpfun-replay/v2: hello caps max 5 open positions, buy ≤ 1% of real reserve per reply, ≤ 16 orders per batch, latency 2 slots; capital 10 SOL paper. Guardrail: round trip ≥ 0.01 SOL on ≥ 20 coins, max drawdown ≤ 50%; prize only if net PnL > 0. Final window = 6h forward from deadline 2026-12-10T00:50:00Z.
- Wrote strategy.ts from scratch (Quiet Surge: strict momentum entry, small stake + pyramid, layered exits, guardrail probes) + main.ts; vendor/makefun-bot.ts copied byte-for-byte from kit sdk/ts; LICENSE MIT; .makefun/owner.json (agent wallet); README with 3 live make.fun badges.
- Grade-local dev window (--driver process, no docker on this VM), variants:
  - v1 (stake 0.03→0.12, TP +25%, SL −12%): net PnL −0.0723 SOL, 162 fills / 45 coins / 59 round trips, win 11.9%, drawdown 0.84%, guardrails met.
  - stricter entry (net ≥1.5, buyers ≥8, priceUp ≥15%): −0.2429 SOL — worse, rejected.
  - v2 (stake 0.02→0.06, TP +15%, SL −8%): −0.0341 SOL, 156 fills / 45 coins / 59 round trips, win 13.6%, drawdown 0.39%, guardrails met, 90% interval −0.074..+0.009.
  - v2 + 1 entry/mint + 3 positions + 22 probe target: −0.0945 SOL — worse, rejected.
  - v2 + minAge 600 + trail 8%: −0.1279 SOL — worse, rejected.
  - Final = v2 restored; comments aligned to final parameters.
- Next: git init + push public repo epanpai/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e (About: homepage make.fun + topic makefun), quota check, bundle transcripts, kit check, submit.
