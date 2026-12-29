// Tasso: forme morbide senza contorni, sciarpa arancione.
// Disegno originale del progetto (GPL-3.0-or-later). viewBox 0 0 200 200; colori fissi, lo sfondo lo mette chi lo mostra.
import type { Espressione } from './tipi';

/** Riquadro stretto sulla testa (ritratto piccolo). */
export const TESTA = '16 16 168 168';

export function disegno(e: Espressione): string {
  const BL = '#1d2a33', W = '#fdf8f2', GR = '#7d929c', GR2 = '#62767f', PINK = '#ff9d86';
  let o = '';
  // corpo e sciarpa
  o += `<path d="M36 204c0-40 26-66 64-66s64 26 64 66z" fill="${GR}"/>`;
  o += `<path d="M76 204c0-26 8-44 24-44s24 18 24 44z" fill="#c9d6da"/>`;
  o += `<path d="M58 146c24 18 60 18 84 0 8 4 10 14 3 20-28 22-62 22-90 0-7-6-5-16 3-20z" fill="#ff7a59"/>`;
  o += `<path d="M120 172l18-6 10 36h-22z" fill="#e85f3f"/><path d="M128 198l1 6M136 196l2 8M144 194l3 9" stroke="#e85f3f" stroke-width="4" stroke-linecap="round"/>`;
  // testa
  const tilt = { spiega: 0, approva: -3, avverte: 0, riflette: 9 }[e];
  let h = '';
  // orecchie
  h += `<circle cx="50" cy="52" r="22" fill="${BL}"/><circle cx="150" cy="52" r="22" fill="${BL}"/><circle cx="50" cy="52" r="11" fill="${W}"/><circle cx="150" cy="52" r="11" fill="${W}"/>`;
  // testa bianca
  h += `<path d="M100 36c40 0 64 28 66 62 1 16 10 20 8 24-4 6-14 4-18 6-10 20-32 34-56 34s-46-14-56-34c-4-2-14 0-18-6-2-4 7-8 8-24 2-34 26-62 66-62z" fill="${W}"/>`;
  // strisce nere
  h += `<path d="M59 45c-16 8-29 30-30 58 0 16 8 30 24 32 18 2 34-10 36-30 2-24-6-54-16-60-4-3-9-2-14 0z" fill="${BL}"/>`;
  h += `<path d="M141 45c16 8 29 30 30 58 0 16-8 30-24 32-18 2-34-10-36-30-2-24 6-54 16-60 4-3 9-2 14 0z" fill="${BL}"/>`;
  // occhi
  const eye = (x: number, y: number, dx = 0, dy = 0, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}"/><circle cx="${x + dx}" cy="${y + dy}" r="${r * 0.58}" fill="${BL}"/><circle cx="${x + dx + 2.8}" cy="${y + dy - 3}" r="2.8" fill="#fff"/>`;
  const arc = (d: string, w = 7) => `<path d="${d}" fill="none" stroke="${W}" stroke-width="${w}" stroke-linecap="round"/>`;
  if (e === 'spiega') h += eye(66, 98, 2, 0) + eye(134, 98, -2, 0) + arc('M55 76q10-8 22-3', 5.5) + arc('M123 73q12-5 22 3', 5.5);
  if (e === 'approva') h += arc('M54 101q12-17 26 0', 8) + arc('M120 101q13-17 26 0', 8) + arc('M55 76q11-9 23-3', 5.5) + arc('M122 73q12-6 23 3', 5.5);
  if (e === 'avverte') h += eye(66, 100, 2, 0, 15) + eye(134, 100, -2, 0, 15) + arc('M53 81q12-2 27-13', 6.5) + arc('M147 81q-12-2-27-13', 6.5);
  if (e === 'riflette') h += eye(66, 99, 5, -5) + eye(134, 99, 5, -5) + `<path d="M52 98a14 14 0 0 1 28-1q-14-5-28 1z" fill="${GR2}"/>` + arc('M54 84q12-1 24 1', 5.5) + arc('M122 72q12-9 24-1', 5.5);
  // naso
  h += `<path d="M84 117c0-8 8-10 16-10s16 2 16 10c0 8-10 15-16 15s-16-7-16-15z" fill="${BL}"/><ellipse cx="94" cy="113" rx="5" ry="3" fill="#fff" opacity=".55"/>`;
  // guance
  h += `<ellipse cx="60" cy="134" rx="10" ry="6" fill="${PINK}" opacity=".85"/><ellipse cx="140" cy="134" rx="10" ry="6" fill="${PINK}" opacity=".85"/>`;
  // bocca
  if (e === 'spiega') h += `<path d="M86 138q14 3 28 0c-1 20-27 20-28 0z" fill="#6b2a33"/><path d="M92 150q8-6 16 0-8 6-16 0z" fill="${PINK}"/>`;
  if (e === 'approva') h += `<path d="M78 136q22 6 44 0c-3 27-41 27-44 0z" fill="#6b2a33"/><path d="M87 151q13-9 26 0-13 10-26 0z" fill="${PINK}"/>`;
  if (e === 'avverte') h += `<path d="M88 146q12-9 24 0" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`;
  if (e === 'riflette') h += `<path d="M92 143q12 5 22-4" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`;
  o += `<g transform="rotate(${tilt} 100 140)">${h}</g>`;
  // zampe
  const claws = (d: string) => `<path d="${d}" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>`;
  const paw = (d: string) => `<path d="${d}" fill="${BL}" stroke="#4d646f" stroke-width="2.5" stroke-linejoin="round"/>`;
  if (e === 'spiega') o += paw('M160 204c-4-18-2-32 7-37l-2-25c-1-10 14-11 15-1l2 24c11 2 17 12 15 24l-4 15z') + claws('M170 171l10-2M172 182l12-2');
  if (e === 'approva') o += paw('M156 204c-6-20-3-38 12-42l1-17c1-11 17-10 16 1l-2 16c13 4 16 18 12 28l-6 14z') + claws('M178 172h11M178 183h11');
  if (e === 'avverte') o += paw('M158 204c-2-14-6-22-6-36 0-24 46-24 46 0 0 14-6 22-8 36z') + `<ellipse cx="175" cy="176" rx="11" ry="10" fill="${PINK}"/><circle cx="162" cy="160" r="5" fill="${PINK}"/><circle cx="175" cy="156" r="5" fill="${PINK}"/><circle cx="188" cy="160" r="5" fill="${PINK}"/>`;
  if (e === 'riflette') o += paw('M128 204c0-22 4-36-6-40-12-4-10-22 4-20 24 3 42 26 40 60z') + claws('M123 152l8 3M122 159l8 3');
  return o;
}
