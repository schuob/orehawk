export const COLORS = {
  blue: 0x3c8de0,
  red: 0xd04848,
  neutral: 0xb8b8c0,
  ground: 0x2b2a35,
  groundAlt: 0x302f3b,
  crater: 0x17161f,
  ridge: 0x4a4658,
  lava: 0xd0562b,
  accent: '#f0b44c',
};

export const FONT = 'system-ui, -apple-system, Segoe UI, sans-serif';

export function sideColor(side: 0 | 1 | null): number {
  return side === 0 ? COLORS.blue : side === 1 ? COLORS.red : COLORS.neutral;
}
