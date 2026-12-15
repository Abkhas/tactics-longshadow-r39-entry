# LONGSHADOW: damage = shadow length × 2 — sunset grows every shadow 2 tiles, so the Ogre's 10 = 20 kills Sella 18 unless she steps into the standing stone's shade and her own shadow shrinks 7 → 4, or Wren raises the lantern for 6 HP and foe shadows shrink 3 so she lives at 8; 42 battles, 18 classes, 84 skills, 66 shadow combos, 13 bosses, 38 relics, 26 foes, 20 terrains

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-longshadow-r39-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-longshadow-r39-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

One law: **damage = shadow length × 2**. A unit strikes whoever
stands in its shadow for exactly that number. There is no miss roll
and no dice anywhere; the forecast is the arithmetic, printed on
the shadow itself. At sunset every shadow grows 2 tiles, at dawn
they shrink — so the game is where you choose to stand when the
light changes.

On the cover (battle 17/42, round 4, sun one notch from set): Odric's
shadow grows 9 → 11 tiles = 22, leaving the Ogre at 30 → 8. The
Ogre's grows 8 → 10 = **20, which kills Sella at 18**. Sella's grows
7 → 9 = 18, leaving the Mantis at 24 → 6. Three priced answers, all
computed live in `game/src/sim.js`:

- **1 LET THE SUN SET** — Ogre 20 kills Sella 18, dead. Ogre falls
  to 8, Mantis to 6. Ending the turn blind is this option:
  negative-EV by design.
- **2 SELLA STEPS INTO SHADE** — she lives at 18 behind the standing
  stone, but her shadow shrinks 7 → 4, so the Mantis only falls
  24 → 16.
- **3 RAISE THE LANTERN** — relic 1/3, Wren 26 → 20 HP, foe shadows
  shrink 3 tiles: the Ogre hits for 10 and Sella lives at 8.

Depth is the interlock, not one trick: 66 shadow combos (11 lengths
× 6 bends), 20 terrains that price standing still (stones block
shadows, hills stretch them +2, water halves them, mirror pools
turn them around, eclipse stones erase them), lanterns and mirrors
that bend enemy shadows, and 13 bosses who move the sun itself —
Father Eclipse shortens every shadow each round, the Sun Thief
steals sunset, Mother Umbra makes shade deal damage.

42 battles, 18 classes, 84 skills, 66 shadow combos, 13 bosses,
38 relics, 26 foes, 20 terrains — every count is a real table in
`game/src/data.js`, and every cover number comes from
`shadowDamage()` / `sunsetForecast()` / `pricedOptions()` in
`game/src/sim.js`, node-verified exact. Play: click a unit to read
its shadow, **1/2/3** take the priced option, **E** ends the turn,
**U** undo, **C** codex, **M** campaign ledger, **Esc** battle.
Static files under `game/`, no network request, keyboard and mouse.
