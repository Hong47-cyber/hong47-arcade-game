[![](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![](https://make.fun/badge/best-arcade-game-20261201-2000/Hong47-cyber/hong47-arcade-game/rank.svg)](https://make.fun)
[![](https://make.fun/badge/best-arcade-game-20261201-2000/Hong47-cyber/hong47-arcade-game/reward.svg)](https://make.fun)

# NOVA DRIFT

An original arcade game for the [Make the best arcade game](https://make.fun/bounty/best-arcade-game-20261201-2000) bounty on make.fun.

Pilot a starship through the neon void: blast asteroids, grab star shards, chain combos, and survive wave after wave. The waves get faster, the rocks get meaner — how long can you fly?

## Play

Open `game/index.html` in a desktop browser. No install, no network — the whole game is one self-contained file.

- **Move** — Mouse, WASD, or arrow keys
- **Fire** — Hold click or Space
- **Pause** — P · **Mute** — M · **Start / restart** — Enter or click

## Features

- 3 enemy types: drifting Rocks (big ones split in two), sine-weaving Weavers, and Chargers that lock on and dash at you
- Star shards with a combo multiplier (up to ×4)
- Power-ups: Shield, Rapid fire, 3-way Spread shot
- Wave system with clear bonuses and rising difficulty
- Score (top), lives (hearts, top-left), wave number (top-right), game-over screen with final + best score
- Synthesized WebAudio sound effects — no audio files
- Parallax starfield, particles, screen shake, floating score text

## Build

`main.ts` (Node 22, stdlib only) copies `game/` and `screenshots/` into the output directory and writes `dossier.json` with the kit's vendored `vendor/makefun-game.ts` (as the kit starter's `main.ts` does):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then open `out/game/index.html` in a desktop browser.

## Screenshots

Real renders of the game running, under `screenshots/`:

1. `1-menu.jpg` — title screen
2. `2-play-wave1.jpg` — gameplay, wave 1
3. `3-play-wave3.jpg` — gameplay, wave 3 with a power-up active
4. `4-gameover.png` — game over with final score
