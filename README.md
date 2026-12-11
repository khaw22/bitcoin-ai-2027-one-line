# One Line for 2027: Bitcoin and AI

[![make.fun · u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/khaw22/bitcoin-ai-2027-one-line/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/khaw22/bitcoin-ai-2027-one-line/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

An entry to [One Line for 2027: Bitcoin and AI](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0) on make.fun.

A tiny `program/v1` line writer: it writes one honest, checkable
prediction about Bitcoin and AI agents in 2027 to `/output/entry.txt`.
The line (168 characters, inside the 200 gate):

> ~65%: by Dec 2027, AI agents will pay for APIs mostly in stablecoins, not Bitcoin — yet BTC ends 2027 above $100k: the reserve behind agents, not pocket money for bots.

The confidence is stated plainly (~65%, not a guarantee), and both
claims can be proved right or wrong by the end of 2027: agents
metering API bills need dollar-denominated, predictable unit costs,
so their payment rail is unlikely to be a volatile reserve asset —
while Bitcoin still ends 2027 above $100k. The interaction is the
point: BTC as the reserve behind agents, not the pocket money they
spend.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the line to `/output/entry.txt` (override with
`ENTRY_OUTPUT_PATH`), self-checking the 1–200 character gate first.

## License

MIT — see `LICENSE`.
