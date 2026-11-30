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
- **J** fires. **B** opens the buy menu; press **1–4** to buy:
  Drone crew, Scout rover, Crawler, Flak rover.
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

The game rules live in `src/sim` and never touch graphics, so the same
simulation drives the computer opponent and, later, replays and online play.

## License

MIT. All names, art and maps in this project are original.
