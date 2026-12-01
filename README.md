# Orehawk

*Strike fast. Claim the ore.*

Orehawk is a small real-time strategy game that runs in your web browser. Two mining
companies fight over a frontier moon. You don't click on units: you fly a
single hover-lifter, buy units, carry them out, give each one an order, and
drop it where it's needed. It's a homage to the console strategy games of the
late 1980s, with its own world, art and rules.

**Play it:** https://schuob.github.io/orehawk/

**How it evolved:** see [TIMELINE.md](TIMELINE.md) for screenshots of every step, from flat placeholder shapes to today's 3D game.

## How to play

- **Fly** with WASD or the arrow keys. **Space** lands your lifter on its legs
  (a slow walker that fights ground units well and uses little power) or lifts
  off again.
- **Left click (or J)** fires; aim with the mouse. Hold the button to keep
  firing toward the cursor; J fires straight ahead. Shots aimed close to the
  rival lifter lock onto it.
- **B** opens the buy menu; press **1–4** to buy: Drone crew, Scout rover,
  Crawler, Flak rover. Flak rovers only shoot at the rival lifter, but they
  bring it down fast.
- When a unit is ready, fly over it and press **E** to pick it up. While
  carrying it, press **1–4** to choose its order (each order costs ore).
  The menu shows only the orders that unit can carry out:
  - Drone crew: Hold, Patrol, **Claim nearest rig**, Assault enemy HQ.
  - Scout rover, Crawler, Flak rover: Hold, Patrol, **Defend nearest rig**,
    Assault enemy HQ. Defending units guard the nearest rig you own (or your
    HQ if you own none), chase off enemies that come close, then return.

  Press **E** again to drop it.
- **Drone crews** are the only units that can claim mining rigs. The first
  company to get four crews into a rig owns it. Every rig you own pays ore.
- Your **power** drains while you fly, faster when hauling. Hover over your HQ
  or one of your rigs to recharge and repair. Run out and your lifter goes down
  and is rebuilt at your HQ.
- **Destroy the rival HQ to win.** Esc pauses.
- **M** turns all sound on or off. **N** mutes just the music, and **-** /
  **=** change the music volume (there's also a slider in the pause menu and
  in How to play). Both settings are remembered.
- **F** switches to low effects (no glow, fewer particles) if the game runs
  slowly on your computer.

## Running it locally

```
npm install
npm run dev      # http://localhost:5173/
npm test
npm run build    # static files in dist/
```

## How it's built

- `src/sim` holds the game rules: a fixed-tick, deterministic simulation in
  plain TypeScript with no graphics or browser code. The same simulation
  drives the computer opponent and, later, replays and online play.
- `src/client` is the browser client. It renders the moon in real 3D with
  [Three.js](https://threejs.org/): low-poly terrain with craters, ridges and
  lava channels, a tilted chase camera, a sun with soft shadows, and
  procedural models for every unit and building. Nothing is loaded from image
  or model files. Bright things (lava, ore crystals, engine flames,
  explosions, tracers) glow through a selective bloom pass, and explosions
  throw sparks, embers and tumbling debris from pooled, instanced particle
  systems. The HUD, menus and minimap are HTML and CSS drawn over the canvas.
  Sound effects and music are synthesized live with WebAudio: the music is a
  small step sequencer playing simple synth voices, with a calm title theme,
  a faster match theme and short victory and defeat jingles.
  - `game/` runs the simulation at its fixed tick rate and smooths positions
    between ticks.
  - `render/` builds the terrain, models, effects and the title backdrop.
  - `hud/`, `input/` and `audio/` hold the overlay, keyboard mapping and sound.

The game needs a browser with WebGL 2.

## Credits

Music and sound effects: original, generated in code for Orehawk. Design,
art and code: original to this project. See [CREDITS.md](CREDITS.md) for the
open-source libraries it uses.

## License

MIT. All names, art and maps in this project are original. See
[CREDITS.md](CREDITS.md) for the third-party libraries it uses.
