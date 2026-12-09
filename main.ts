// Quiet Surge: small-stake momentum paper-trading bot for the pump.fun replay.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the
// SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte. The bot
// answers the harness hello, then replies to each batch (one per slot) with
// orders; paper money only, no real funds, no network, fully deterministic.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
