# Lessons from NEON SPIN

NEON SPIN went from v2.0 to v3.15, first in one long build session in June 2026 and then in a polish pass at the end of December. These are the lessons worth keeping for the next game.

## Game design

1. **A cap on the economy takes over the whole game.** The runaway economy took four tries to fix (v2.3.1, v3.2, v3.3, v3.4). What finally worked was a hard win ceiling that grows with coins^0.6, which keeps growth polynomial. But once wins hit the ceiling, every "+X% wins" upgrade, perk and VIP chip did almost nothing, because the ceiling swallowed it. By the late game every spin paid the same amount. Later versions had to add a soft edge to the ceiling, a bet ladder that slides down, and chips that raise the ceiling itself. Lesson: if the economy has a governor, rewards have to act on the governor (or on time), not on raw payouts. Design that in from the start.

2. **Define the win condition on a number that survives resets.** Until v3.14 the ending was checked against the current run's earnings, and cashing out resets those to zero. A player who used the prestige system, which the game pushes you toward, couldn't reach the ending. Only a player who ignored prestige could. Lifetime earnings plus a "best run" number fixed it. Any goal meant to span the whole game should be stored outside the thing a reset wipes.

3. **Prestige has to make you faster, and you have to prove it does.** Before v3.14 a VIP chip was worth +2% wins and a square root on the ceiling, and spending chips on perks lowered that bonus. The pacing sim showed that a player who cashed out on doubling their chips was at 620T after 10 hours, against 3.8Qa for one who never cashed out. So prestige was a trap. At +25% per chip earned (and no penalty for spending), cashing out on doubling reaches the ending in about 3h10m, against 5h50m for never cashing out. A reset mechanic is only worth having if a simple, sensible policy beats ignoring it.

4. **Juice should scale with what the win means.** Until v3.8 the celebration was keyed to the symbol. With a big late-game grid, the mega symbol landed on nearly every spin, so the game shouted "MEGA" for wins worth 0.00001× the stake, and the celebrations meant nothing. Tying the tier to win ÷ stake (NICE 5×, BIG 20×, MEGA 100×, EPIC 500×) made the rare ones feel rare again. Respecting reduced motion cost almost nothing once it was one `calm()` check.

5. **An active layer on an idle game should reward attention, not punish its absence.** HEAT → OVERDRIVE charges only from hand spins, cools slowly and never takes anything away. That gave the first minute a goal without making idle play feel like a loss. The symbol collection follows the same rule: it's a checklist you finish by playing, with a small permanent payoff.

## Technical

6. **Simulate with the real code, and with the player's real choices.** Each balance fix that held was checked by a fast-forward sim that calls the game's own `spin()` with instant reels, not by a separate spreadsheet model. The single-file, global-function structure made that easy, because the sim can override `animateReels` and the UI hooks from outside. But for months the sims only modelled one run with no prestige, so the prestige trap stayed hidden. A sim needs a few player policies (never reset, reset on doubling, reset often) to be worth trusting.

7. **Saves are forever.** Every change to the save shape needed a default in `newGame()`, a repair step in `migrate()`, and a real old-format save in CI. One trap came up during the final pass: loading does `Object.assign(S, savedState)` over a fresh game, so after the merge a missing field already holds the fresh game's default, and a "field missing?" check on the merged state never fires. The check has to look at the raw saved object.

8. **Test on a phone-sized screen from day one.** The desktop layout hid four phone bugs: a 428 px page on a 390 px screen, the win line below the fold, the win banner drawn over the result line (it was placed at a fixed 34% of the machine's height), and the SPIN button below the fold on big grids. Overlays should be positioned against the element they label (here, the reels), not as a percentage of their container. A headless 390x844 screenshot on every change would have caught all four.

9. **Keep the boring guardrails boring.** One HTML file with no build step and no dependencies kept the game trivial to host and to hand to a sim or a headless browser. The smoke test installs `playwright-core` outside the repo so the game stays dependency-free. Process slips still happened: one merge in the final pass ran right after the PR was opened, before the CI check had even registered (the PR and main runs both passed afterwards). Wait until the checks exist, then wait for them to pass.

10. **Start with original names.** Early versions named the top symbol and an upgrade after well-known commercial products. They were renamed in v3.12 (Comet, Market Corner), along with a gambler's-fallacy joke in the news ticker. It's cheaper to invent names on day one than to find and replace them later. Keeping the game free of real money, purchases and nag timers was the easy part, and it's why a slot-machine theme works here as a toy.
