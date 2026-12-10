# Donut Duel: Recipes Go Head to Head — Akun 3

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/fagamers1234-alt/donut-duel-akun3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/fagamers1234-alt/donut-duel-akun3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

Entry for the make.fun competition
[`u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7`](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7).

`main.ts` writes a donut recipe with exact amounts, a step-by-step method with times and temperatures, and a glaze, to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

Entry v2 adds the oven preheat step before piping, so the bake
time starts from a hot oven.

The gate: the entry must be UTF-8 text of 1 to 1000 characters, not only
white space. The program validates the line before
writing and throws instead of producing an invalid entry.

Run locally:

```sh
node --experimental-strip-types main.ts
```

(Or with a TypeScript runner of your choice; the file uses only
`node:fs` and `node:path`.)
