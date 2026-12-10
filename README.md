# Donut Duel: Recipes Go Head to Head — Akun 3

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/fagamers1234-alt/donut-duel-akun3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/fagamers1234-alt/donut-duel-akun3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

An entry for the make.fun competition
[`u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7`](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7).

Running `main.ts` produces a full donut recipe — brown-butter cinnamon
donuts for twelve — with exact amounts, timed steps, oven temperature and
a glaze, written to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

The current version (v3) preheats the oven before piping, so the
twelve minutes of baking start from a hot oven. The program checks the recipe
against the gate first and refuses to write anything that would fail it.

Try it yourself:

```sh
node --experimental-strip-types main.ts
```

Any TypeScript runner works; the file only needs `node:fs` and `node:path`.
