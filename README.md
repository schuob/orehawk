# Rotorhaul

A small real-time strategy game that runs in your web browser. Two mining
companies fight over a frontier moon. You don't click on units: you fly a
single hover-lifter, buy units, carry them out, give each one an order, and
drop it where it's needed. It's a homage to the console strategy games of the
late 1980s, with its own world, art and rules.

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
  carrying it, press **1–4** to choose its order (each order costs ore):
  Hold, Patrol, Claim nearest rig, Assault enemy HQ. Press **E** again to drop it.
- **Drone crews** are the only units that can claim mining rigs. The first
  company to get four crews into a rig owns it. Every rig you own pays ore.
- Your **power** drains while you fly, faster when hauling. Hover over your HQ
  or one of your rigs to recharge and repair. Run out and your lifter goes down
  and is rebuilt at your HQ.
- **Destroy the rival HQ to win.** Esc pauses.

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
  or model files. The HUD, menus and minimap are HTML and CSS drawn over the
  canvas. Sound effects are synthesized with WebAudio.
  - `game/` runs the simulation at its fixed tick rate and smooths positions
    between ticks.
  - `render/` builds the terrain, models, effects and the title backdrop.
  - `hud/`, `input/` and `audio/` hold the overlay, keyboard mapping and sound.

The game needs a browser with WebGL 2.

## License

MIT. All names, art and maps in this project are original. See
[CREDITS.md](CREDITS.md) for the third-party libraries it uses.
