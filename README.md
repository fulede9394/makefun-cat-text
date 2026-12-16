# Entry

[![make.fun](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/fulede9394/makefun-cat-text/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/fulede9394/makefun-cat-text/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)

## The 3 a.m. text

> 3:07 a.m. — I knocked your keys into the water bowl so you'd have a reason to get up and feed me. You're welcome.

## Approach

The joke is pure cat logic: a small crime reframed as a favour, delivered with total confidence at the worst possible hour. `main.ts` holds the line in a night-desk config, checks it is a single non-blank line inside the 120-character budget, and writes it to `entry.txt` under `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
