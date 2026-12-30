<div align="center">

# 🎰 NEON SPIN: Idle Slots Empire

**A neon-cyberpunk incremental slot-machine game. Spin a single quarter into the Infinite Jackpot. It's one HTML file with zero dependencies.**

[![▶ Play in your browser](https://img.shields.io/badge/%E2%96%B6%20PLAY%20IN%20YOUR%20BROWSER-jrotto5.github.io%2Fneon--spin-ff2bd6?style=for-the-badge&labelColor=0d0d1a)](https://jrotto5.github.io/neon-spin/)

![Single HTML file](https://img.shields.io/badge/single%20file-index.html-00e5ff?style=flat-square)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-33ff99?style=flat-square)
![Vanilla JS](https://img.shields.io/badge/vanilla-JS%20%2B%20CSS-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/hosted-GitHub%20Pages-222?style=flat-square&logo=github)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

<a href="https://jrotto5.github.io/neon-spin/"><img src="docs/screenshot.jpg" alt="NEON SPIN gameplay: the slot machine, bet ladder, Buy Bonus button and the Build upgrade shop" width="900"></a>

</div>

It's inspired by Cookie Clicker, but the whole game is built around one animated slot machine. You start with 300 coins and a 3-reel machine. From there you upgrade the machine, unlock more reels and rows, prestige for VIP Chips, ascend for Star Shards, and push on to the Infinite Jackpot, where the game has a real ending.

## Features

- 🎰 **A slot machine that grows.** Reels go from 3 to 7 and the grid goes from 1 row to 7, with every row and diagonal paying. Weighted symbols pay out on pairs, full lines, 7️⃣ jackpots and 🐃 Buffalo mega-jackpots.
- 🃏 **Real slot mechanics.** Wild symbols, 🎁 scatters that trigger free-spin bonus rounds, a **Buy Bonus** option and a **progressive jackpot** that builds with every spin.
- 🍀 **Luck system** that tilts the odds toward rarer, higher-paying symbols.
- 🔧 **22 repeatable slot upgrades** (Coin Value, Table Limit, Reel Power, Wild Magnet, Jackpot Tuning, all the way to Godhead Reels) with ×1/×10/×100/MAX buying.
- 💰 **40 one-time upgrades.** Payout multipliers, extra reels, bigger grids, faster auto-spin, and boosts that make jackpot and Buffalo symbols more common.
- 🏆 **39 achievements**, each worth a permanent **+1%** to all gains.
- ✨ **Golden spins and a bonus wheel.** Frenzy (×7), Mega Frenzy (×25), Lucky Streaks, free spins and coin drops.
- 💎 **Prestige.** Cash out for VIP Chips (+2% permanent each) and spend them across **10 VIP perks**.
- ✦ **Ascension.** A second prestige layer that turns lifetime chips into Star Shards for **8 permanent star perks**.
- ⚡ **Idle play.** Auto-spin stands in for passive income, and you earn offline too. There's also a full stats panel, milestone goals and a news ticker.
- 💾 **Auto-save** to `localStorage`, with export/import save codes.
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

## How it's built

- **One self-contained file.** All the HTML, CSS and JavaScript live in `index.html`. There's no framework, no bundler, no build step and no packages to install. Graphics are emoji and CSS. Fonts come from Google Fonts. Sound effects are CC0 Kenney interface sounds served over jsDelivr, with a Web Audio synth fallback that always works. Background music is a public-domain FreePD track, off by default.
- **Data-driven design.** Symbols, slot upgrades (`GENS`), upgrades (`UP`), VIP perks (`VIPS`), achievements (`ACH`), ascension perks (`ASCS`), wheel prizes and milestone goals are all plain declarative tables. You add content by adding rows.
- **Balance you can't break.** Coins come only from spinning. Bet size is gated by the *Table Limit* upgrade, not by how rich you are. Most win bonuses add up rather than compound, and wins are held under a **win ceiling** (a "governor" that VIP and Ascension perks raise). That keeps the economy polynomial instead of exponential, so you never hit a runaway loop.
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

## License

MIT. See [LICENSE](LICENSE). Have fun and rig it in your favor.
