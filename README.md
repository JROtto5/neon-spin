<div align="center">

# 🎰 NEON SPIN: Idle Slots Empire

**A neon-cyberpunk incremental slot-machine game. Spin a single quarter into the Infinite Jackpot. It's one HTML file with zero dependencies.**

[![▶ Play in your browser](https://img.shields.io/badge/%E2%96%B6%20PLAY%20IN%20YOUR%20BROWSER-jrotto5.github.io%2Fneon--spin-ff2bd6?style=for-the-badge&labelColor=0d0d1a)](https://jrotto5.github.io/neon-spin/)

![Single HTML file](https://img.shields.io/badge/single%20file-index.html-00e5ff?style=flat-square)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-33ff99?style=flat-square)
![Vanilla JS](https://img.shields.io/badge/vanilla-JS%20%2B%20CSS-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/hosted-GitHub%20Pages-222?style=flat-square&logo=github)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![Smoke test](https://img.shields.io/github/actions/workflow/status/JROtto5/neon-spin/smoke.yml?branch=main&label=smoke%20test&style=flat-square)](https://github.com/JROtto5/neon-spin/actions/workflows/smoke.yml)

<a href="https://jrotto5.github.io/neon-spin/"><img src="docs/screenshot.jpg" alt="NEON SPIN gameplay: a 5×3 slot machine during Overdrive showing a BIG WIN banner over the reels, the stat bar, and the Build upgrade shop" width="900"></a>

</div>

It's inspired by Cookie Clicker, but the whole game is built around one animated slot machine. You start with 300 coins and a 3-reel machine. From there you upgrade the machine, unlock more reels and rows, prestige for VIP Chips, ascend for Star Shards, and push on to the Infinite Jackpot, where the game has a real ending.

## Status: finished (Dec 2026)

NEON SPIN is done. It's playable from the first spin to the ending, and it isn't getting new features. The last version is **v3.15**. Fixes for real bugs are still welcome.

**What it is.** An idle/incremental game built around one slot machine, in a single `index.html` with no build step and no runtime dependencies. It runs in any modern browser, on desktop or phone, and saves to your browser.

**How to play.**
1. Open [the game](https://jrotto5.github.io/neon-spin/) and press **SPIN** (or `Space`). Spinning by hand fills the HEAT bar; a full bar gives 10 Overdrive spins.
2. Spend coins in **Build** (repeatable slot upgrades) and **Upgrades** (one-time unlocks: more reels, more rows, faster auto-spin). Raise *Table Limit* to unlock bigger bets, and use **BEST BET** (`M`) to pick the biggest stake the win ceiling can still pay back.
3. Turn on **Auto-Spin** when you want the game to play itself. You also earn while away (half rate, up to 8 hours).
4. When the **Prestige** tab says it's a good time (your next cash-out at least doubles your chips), cash out for VIP Chips. Every chip earned is +25% to wins and to the win ceiling, and you can spend chips on perks without losing that.
5. The game ends at the **Infinite Jackpot**: 1 quadrillion coins won across all your runs. The progress bar under the Build tab tracks it. After that you can keep playing: Ascension, the last awards, a full collection.

**How long it takes.** In the pacing sim (auto-spin only, greedy buying) the ending arrives after about 2h25m for a player who cashes out whenever it doubles their chips, and about 4h20m for one who never cashes out. Hand spinning and Overdrive make it shorter.

**What's in it.** 9 symbols, ways-to-win evaluation on grids up to 7×7, wilds, scatters and free spins, a progressive jackpot, a bonus wheel, golden spins, HEAT → OVERDRIVE, 22 repeatable slot upgrades, 40 one-time upgrades, 41 awards, a 7-symbol collection, 10 VIP perks, 8 ascension perks, 8 run milestones and the ending. The phone layout has a SPIN dock for when the machine scrolls away. There's a headless smoke test in CI. What went well and what didn't is in [LESSONS.md](LESSONS.md).

## Features

- 🎰 **A slot machine that grows.** Reels go from 3 to 7 and the grid goes from 1 row to 7. Wins pay ways-to-win: matching symbols on consecutive reels from the left, counting every position on each reel. Weighted symbols pay out on pairs, full lines, 7️⃣ jackpots and ☄️ Comet mega-jackpots.
- 🃏 **Real slot mechanics.** Wild symbols, 🎁 scatters that trigger free-spin bonus rounds, a **Buy Bonus** option and a **progressive jackpot** that builds with every spin.
- 🔥 **HEAT → OVERDRIVE.** Spinning by hand charges a heat meter. Fill it for 10 hot spins with ×2 wins and a ×3 win ceiling.
- 🎆 **Wins that feel their size.** Celebrations scale with the win relative to your stake (Nice, Big, Mega, Epic), with a hit-stop, reel-landing thunks and a synth chime. Reduced-motion settings are respected.
- 🍀 **Luck system** that tilts the odds toward rarer, higher-paying symbols.
- 🔧 **22 repeatable slot upgrades** (Coin Value, Table Limit, Reel Power, Wild Magnet, Jackpot Tuning, all the way to Godhead Reels) with ×1/×10/×100/MAX buying.
- 💰 **40 one-time upgrades.** Payout multipliers, extra reels, bigger grids, faster auto-spin, and boosts that make jackpot and Comet symbols more common.
- 🏆 **41 achievements**, each worth a permanent **+1%** to all gains.
- 📖 **Symbol collection.** Land a full line of a symbol once to collect it. Each of the 7 adds +5% to the win ceiling for good.
- ✨ **Golden spins and a bonus wheel.** Frenzy (×7), Mega Frenzy (×25), Lucky Streaks, free spins and coin drops.
- 💎 **Prestige.** Cash out for VIP Chips. Each chip earned is +25% to wins and to the win ceiling, and you can spend chips across **10 VIP perks** without losing that bonus.
- ✦ **Ascension.** A second prestige layer that turns lifetime chips into Star Shards for **8 permanent star perks**.
- ⚡ **Idle play.** Auto-spin stands in for passive income, and you earn offline too. There's also a full stats panel, run milestones, lifetime and best-run tracking, and a news ticker.
- 💾 **Auto-save** to `localStorage`, with export/import save codes.
- 📱 **Phone layout.** No sideways scroll, the win line sits under the reels, and a SPIN dock appears at the bottom of the screen when the machine scrolls away.
- 🔊 Sound effects and optional music (all CC0), win particles, a settings panel, and an ending screen.

## Controls

| Key | Action |
|-----|--------|
| `Space` | Spin |
| `A` | Toggle auto-spin |
| `B` | Buy bonus |
| `W` | Open the bonus wheel |
| `1`–`6` | Set bet |
| `M` | Best bet (biggest stake the win ceiling can still pay back) |
| `Esc` | Close a dialog |

## How it's built

- **One self-contained file.** All the HTML, CSS and JavaScript live in `index.html`. There's no framework, no bundler, no build step and no packages to install. Graphics are emoji and CSS. Fonts come from Google Fonts. Sound effects are CC0 Kenney interface sounds served over jsDelivr, with a Web Audio synth fallback that always works. Background music is a public-domain FreePD track, off by default.
- **Data-driven design.** Symbols, slot upgrades (`GENS`), upgrades (`UP`), VIP perks (`VIPS`), achievements (`ACH`), ascension perks (`ASCS`), wheel prizes and milestone goals are all plain declarative tables. You add content by adding rows.
- **Balance you can't break.** Coins come only from spinning. Bet size is gated by the *Table Limit* upgrade, not by how rich you are. Most win bonuses add up rather than compound, and wins are held under a **win ceiling** (a "governor" that grows with your coins, VIP chips, your symbol collection and the High Roller / Star Ceiling perks, and that is shown under the bets). Above the ceiling a win keeps only a log-scaled share of the excess, at most 2× the ceiling, so better spins still pay more. That keeps the economy polynomial instead of exponential, so you never hit a runaway loop.
- **Pacing telemetry.** `devserver.py` is a small Python dev server. It serves the game and writes the progress snapshots the game sends to `/log` into `progress.log`, so balance and pacing can be checked across a full playthrough.

## Run it locally

You don't have to install anything. Open `index.html` in any modern browser, or serve the folder:

```bash
git clone https://github.com/JROtto5/neon-spin.git
cd neon-spin
python3 -m http.server 8420
# then visit http://localhost:8420/
```

To play with pacing telemetry turned on:

```bash
python3 devserver.py        # serves on http://localhost:8420/ and writes progress.log
# then visit http://localhost:8420/?telemetry
```

## Tests

`tests/smoke.mjs` runs on every push and pull request (see [the smoke workflow](.github/workflows/smoke.yml)). It serves the folder, opens the game in headless Chromium, and checks that: a new game starts with 300 coins and counts three hand spins; a 390 px phone screen has no sideways scroll, the win banner clears the result line, and the SPIN dock shows up (and spins) only when the machine's button is off screen; an old save still loads and keeps playing after migration; cashing out keeps lifetime progress toward the ending and raises the win ceiling; a full line collects its symbol once (and an all-wild line collects nothing); and no console errors show up along the way. CI installs `playwright-core` outside the repo, so the game itself still has zero dependencies. To run it locally:

```bash
npm install --no-save --prefix /tmp/pw playwright-core
PLAYWRIGHT_CORE=/tmp/pw/node_modules/playwright-core/index.mjs CHROME=/path/to/chrome node tests/smoke.mjs
```

## License

MIT. See [LICENSE](LICENSE). Have fun and rig it in your favor.
