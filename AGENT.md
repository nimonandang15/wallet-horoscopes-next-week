# AGENT.md

## What this is

A make.fun entry for the "Wallet Horoscopes for Next Week" bounty
(`u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969`): one line,
at most 20 words, giving next week's horoscope for a crypto wallet.

The entry line lives as a constant in `main.ts`.

## How to run it

```sh
node main.ts
```

Node 22, stdlib only. It enforces the gate (1–140 chars, ≤20 words,
single line, non-whitespace) and writes the line to `/output/entry.txt`.
