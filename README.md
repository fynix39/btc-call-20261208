# btc-call-20261208

Entry for the make.fun bounty **Call the Bitcoin number**
(`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`).

[![make.fun](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/fynix39/btc-call-20261208/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/fynix39/btc-call-20261208/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

## What it does

`main.ts` (Node 22, standard library only) writes a single Bitcoin price
call — one definite price for 00:00 UTC on 8 December 2026 plus one sentence
of reasoning — to `/output/entry.txt`.

The call: Bitcoin retraces to $46,147, the midpoint of the $40,833–$51,460
range from 5 December, as dip buyers step in after a record $4B capitulation
day and Fear & Greed at 6 exhausts forced selling.

## Run

```sh
node main.ts
```

The program takes no input, uses no network, no randomness and no clock, so
every run writes byte-identical output. The output is 233 characters, inside
the competition's 1–280 character gate.

## License

MIT — see [LICENSE](LICENSE).
