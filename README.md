# Call the Bitcoin Number

![Competition](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)
![Rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/fynix39/btc-call-20261208/rank.svg)
![Reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/fynix39/btc-call-20261208/reward.svg)

Entry for the [make.fun bounty "Call the Bitcoin Number"](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2).

## The call

Bitcoin trades at **$46,147** at 00:00 UTC on 8 December 2026.

## Reasoning

$46,147 is the midpoint of the verified 5 December daily range ($40,833 low to
$51,460 high) — the price retraces to that midpoint as dip buyers step in
after a record $4B capitulation day, with Fear &amp; Greed at 6 exhausting
forced selling.

## How it works

`main.ts` (Node 22, standard library only) writes the single forecast text to
`/output/entry.txt`. No input, no randomness, no network, no clock — the
output is fully deterministic.

```sh
node main.ts
```

The entry is 233 characters, inside the 1–280 gate.
