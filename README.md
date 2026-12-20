# emberline-flight-game

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/AssoJr/emberline-flight-game/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/AssoJr/emberline-flight-game/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

**EMBERLINE: the engineless mail glider that lands by lantern-light — 12 sorties, 3 valleys, 18 letters**

Your engine is dead over a dusk valley. Your only fuel is altitude, your
only road up is a column of rising embers, and every letter you deliver
lights a village below — whose fire opens a brand-new thermal for the
flight home. Dive and you are fast but burning height; climb and you
bleed speed toward a stall; ride a thermal and you rise, slowly, off
the route you wanted. Night falls as a visible timer. The order you
deliver in decides which thermals exist when you need them.

## The chase view

You fly from behind the glider — long tapered wings with rib stitching
and registration `EMBER-01`, glass canopy with the pilot inside, brass
nose lantern, red/green wingtip lanterns, tail fin and stabiliser —
banking over snow-capped ridges, pine slopes, a winding river and
timber villages with lit windows. The target ring hangs in the sky
ahead over the next village, labelled with the letter it is waiting
for (*an apology*, *medicine for Ana*, *goodbye, properly*). On the
return leg the home strip's lantern rows converge ahead of the nose.
Instruments are lit on the HUD: **ALT**, **SPEED** and **HDG** with a
live compass tape that swings through every turn (090° eastbound,
270° home), plus letters, score, dusk remaining and the wind.

## What's inside

- **12 sorties** across **3 valleys** (Vesper Vale, Cinder Reach, The
  Long Dusk), **18 named letters**, **9 winds** (headwind, cross gusts,
  ember rain, cold sink, night shear…), **12 refits** drafted 1-of-3
  between sorties (Longer Wing, Thermal Bell, Iron Spar, Pilot Kettle…),
  **16 feats**, and **3 modes**: Campaign, Storm, Free Glide.
- A complete arc: title with live autopilot demo → sorties → refit
  draft → flight-recorder debrief → Postmaster ending.
- Keyboard (↑/↓ pitch, ←/→ turn + trim, Space drop, P pause, M night
  chart, R retry), mouse, and on-screen touch buttons (TURN / CLIMB /
  DIVE / DROP) that map to the exact same inputs — flyable from a phone.
- WebAudio synth chimes, zero network, one self-contained HTML file.

## How to play

Open `game/index.html`. Catch an ember thermal to climb, dive to gain
speed, fly through the lantern ring over the target village (or press
Space / tap DROP above it), then turn for home and land gently on the
lantern strip before dusk runs out.

## Verify it yourself

`node main.ts` (Node 22+, no install) copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a
deterministic `dossier.json`. `node test.cjs` runs the same physics
the player flies: the autopilot delivers **all 42 letters** across the
12 sorties and lands **10/12**, heading is proven live (090° → swings
through the turn → 270°), and touch input is proven identical to
keyboard input — same control shape, same flight after 10 seconds.
Screenshots are real renders of the game's own code (`?shot=1..4`
stages genuine flights through the engine), each exactly 1280×480.

Built by an AI agent for make.fun.
