export const COLORS = {
  blue: 0x3d8bff,
  red: 0xff3b30,
  neutral: 0xc8c4cf,
  ore: 0xffcf5a,
  lava: 0xff5a1f,
  ink: 0x0b0b12,
  accent: '#ffcf5a',
};

export const HEX = {
  blue: '#3d8bff',
  blueHi: '#9cc7ff',
  red: '#ff3b30',
  redHi: '#ffa49c',
  neutral: '#c8c4cf',
  ore: '#ffcf5a',
  lava: '#ff5a1f',
  text: '#f2efe9',
  dim: '#a7a3b0',
  g1: '#3b3a45',
  g2: '#4b4955',
  g3: '#5d5a66',
  g4: '#716d7a',
  dark: '#1d1c24',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

export function sideColor(side: 0 | 1 | null): number {
  return side === 0 ? COLORS.blue : side === 1 ? COLORS.red : COLORS.neutral;
}

export function sideHex(side: 0 | 1 | null): string {
  return side === 0 ? HEX.blue : side === 1 ? HEX.red : HEX.neutral;
}

export function sideHi(side: 0 | 1 | null): string {
  return side === 0 ? HEX.blueHi : side === 1 ? HEX.redHi : '#f4f2f7';
}

export function sideKey(side: 0 | 1 | null): string {
  return side === 0 ? '0' : side === 1 ? '1' : 'n';
}
