// Bruno: incisione pulita, ombre a tratteggio, baffoni e mezze lune.
// Disegno originale del progetto (GPL-3.0-or-later). viewBox 0 0 200 200; colori fissi, lo sfondo lo mette chi lo mostra.
import type { Espressione } from './tipi';

/** Riquadro stretto sulla testa (ritratto piccolo). */
export const TESTA = '28 14 144 144';

export function disegno(e: Espressione): string {
  const K = '#10233d', SKIN = '#e9bc9b', SH = '#cf9677', W = '#fbfcfe', G = '#b9c6d8';
  const s = `stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const ln = (d: string, w = 3, c = K) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let o = '';
  // giacca, gilet, camicia
  o += `<path d="M22 204c3-32 22-44 52-52h52c30 8 49 20 52 52z" fill="#1f3a63" ${s}/>`;
  o += `<path d="M76 151l24 53 24-53-10-8H86z" fill="${W}" ${s}/>`;
  o += `<path d="M76 151L60 172l18 7-8 9 26 16h4zM124 151l16 21-18 7 8 9-26 16h-4z" fill="#2c4e80" ${s}/>`;
  o += ln('M40 190l14-12M44 200l18-15M160 190l-14-12M156 200l-18-15', 1.6, '#7f9cc6');
  // collo
  o += `<path d="M84 134h32v18q-16 12-32 0z" fill="${SH}" ${s}/>`;
  // papillon
  o += `<path d="M100 164L76 152q-5 12 0 25zM100 164l24-12q5 12 0 25z" fill="#b3261e" ${s}/><rect x="93" y="157" width="14" height="15" rx="4" fill="#8f1d17" ${s}/>`;
  // orecchie
  o += `<path d="M54 82c-16-6-18 26 2 28zM146 82c16-6 18 26-2 28z" fill="${SKIN}" ${s}/>`;
  // testa calva
  o += `<path d="M54 80c0-37 19-57 46-57s46 20 46 57v27c0 27-23 45-46 45s-46-18-46-45z" fill="${SKIN}" ${s}/>`;
  o += ln('M78 36q12-9 28-7', 4, '#fbe2cf');
  o += ln('M130 126l10-8M127 135l12-10M121 141l8-7', 1.8, SH);
  // ciuffi bianchi
  o += `<path d="M56 66c-16 2-24 14-19 22-9 5-7 18 4 20-2 9 8 14 17 9-2-9-6-14-4-24 0-12 5-20 2-27z" fill="${W}" ${s}/>`;
  o += `<path d="M144 66c16 2 24 14 19 22 9 5 7 18-4 20 2 9-8 14-17 9 2-9 6-14 4-24 0-12-5-20-2-27z" fill="${W}" ${s}/>`;
  o += ln('M46 86q8-3 10-10M45 104q8 0 11-7M154 86q-8-3-10-10M155 104q-8 0-11-7', 1.8, G);
  // fronte
  if (e === 'avverte') o += ln('M84 52q16-6 32 0M88 62q12-4 24 0', 2.4, SH);
  if (e === 'riflette') o += ln('M110 56q10-5 20 1', 2.4, SH);
  // occhi
  const eye = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="4.8" fill="${K}"/><circle cx="${x + 1.6}" cy="${y - 1.7}" r="1.5" fill="#fff"/>`;
  if (e === 'approva') o += ln('M69 86q9-10 18 0M113 86q9-10 18 0', 4);
  else if (e === 'riflette') o += eye(82, 81) + eye(126, 81);
  else o += eye(78, 85) + eye(122, 85);
  // sopracciglia folte
  const brow = (d: string) => `<path d="${d}" fill="${W}" ${s}/>`;
  if (e === 'spiega') o += brow('M62 74c6-13 20-14 30-7-2 3-5 4-8 3-8-2-14 0-22 4z') + brow('M138 74c-6-13-20-14-30-7 2 3 5 4 8 3 8-2 14 0 22 4z');
  if (e === 'approva') o += brow('M61 71c6-15 22-16 31-7-3 3-6 3-9 2-8-3-15 0-22 5z') + brow('M139 71c-6-15-22-16-31-7 3 3 6 3 9 2 8-3 15 0 22 5z');
  if (e === 'avverte') o += brow('M59 77c6-8 20-17 32-18 2 4 0 7-3 7-10 2-18 7-29 11z') + brow('M141 77c-6-8-20-17-32-18-2 4 0 7 3 7 10 2 18 7 29 11z');
  if (e === 'riflette') o += brow('M62 80c8-7 21-7 30-2-2 3-5 3-8 2-8-1-14-1-22 3z') + brow('M138 66c-6-14-20-16-30-9 2 3 5 4 8 3 8-2 14 1 22 9z');
  // mezze lune
  const gl = (x: number) => `<path d="M${x - 18} 94h36c0 24-36 24-36 0z" fill="#fff" fill-opacity=".35" stroke="#8a6416" stroke-width="3.4" stroke-linejoin="round"/>`;
  o += gl(77) + gl(123) + ln('M95 96q5-4 10 0M59 95l-7-6M141 95l7-6', 3, '#8a6416');
  // bocca (sotto i baffi)
  const mouth = {
    spiega: `<path d="M87 133q13-4 26 0c-3 17-23 17-26 0z" fill="#6d2328" ${s}/>`,
    approva: `<path d="M82 130q18-5 36 0c-5 23-31 23-36 0z" fill="#6d2328" ${s}/><path d="M89 143q11-6 22 0-11 7-22 0z" fill="#d86a62"/>`,
    avverte: ln('M89 141q11-6 22 0', 3.4),
    riflette: ln('M94 139q10 3 18-3', 3.4),
  }[e];
  o += mouth;
  // naso + baffoni
  const up = e === 'approva' ? -5 : e === 'avverte' ? 3 : 0;
  o += `<g transform="translate(0 ${up})${e === 'riflette' ? ' rotate(-5 100 124)' : ''}"><path d="M100 117c-10-9-26-7-33 4-5 9-13 10-19 5 0 15 17 22 32 15 9-3 15-8 20-14 5 6 11 11 20 14 15 7 32 0 32-15-6 5-14 4-19-5-7-11-23-13-33-4z" fill="${W}" ${s}/>${ln('M62 130q10 2 18-8M138 130q-10 2-18-8M74 134q8-1 13-8M126 134q-8-1-13-8', 1.8, G)}</g>`;
  o += `<path d="M94 96c-2 11-10 18-6 23 4 4 8 1 12 2 4-1 8 2 12-2 4-5-4-12-6-23" fill="#e3a98a" ${s}/>`;
  // mani
  const hand = (d: string, extra = '') => `<path d="${d}" fill="${SKIN}" ${s}/>${extra}`;
  const cuff = (x: number) => `<path d="M${x} 204l4-22h28l4 22z" fill="#1f3a63" ${s}/><path d="M${x + 4} 182l1-7h26l1 7z" fill="${W}" ${s}/>`;
  if (e === 'spiega') o += cuff(154) + hand('M160 175c-4-12-2-22 6-25v-30c0-8 11-8 11 0v26c10-2 17 3 16 10l-3 19z', ln('M166 160q8-4 16-1', 2));
  if (e === 'approva') o += cuff(152) + hand('M158 175c-5-14-1-28 10-30l3-14c2-10 15-8 13 2l-3 12c9 0 12 6 9 10 5 3 4 10-1 11 3 5 0 9-4 9z', ln('M176 156h12M176 167h11', 2));
  if (e === 'avverte') o += cuff(152) + hand('M158 175l-7-24c-2-7 6-9 9-3l4 8v-30c0-7 9-7 9 0v18-23c0-7 10-7 10 0v23-18c0-7 9-7 9 0v34l-6 15z');
  if (e === 'riflette') o += `<path d="M122 204q8-24 28-32l16 14-4 18z" fill="#1f3a63" ${s}/>` + hand('M112 162c-3-9 6-15 15-12-1-9 9-11 13-4l10 17c8 10-1 24-13 22-13-1-22-11-25-23z', ln('M122 161q8-4 14-2', 2));
  return o;
}
