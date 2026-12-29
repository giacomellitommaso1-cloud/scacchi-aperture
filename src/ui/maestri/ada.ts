// Ada: tratto da fumetto, contorni spessi, occhiali rossi, matita nella crocchia.
// Disegno originale del progetto (GPL-3.0-or-later). viewBox 0 0 200 200; colori fissi, lo sfondo lo mette chi lo mostra.
import type { Espressione } from './tipi';

/** Riquadro stretto sulla testa (ritratto piccolo). */
export const TESTA = '26 8 148 148';

export function disegno(e: Espressione): string {
  const K = '#17142f', SKIN = '#f4b58d', SKIN2 = '#e2906a', HAIR = '#e9e6f4', HAIR2 = '#bcb7d6';
  const s = `stroke="${K}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`;
  const tratto = (w: number, c = K) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const line = tratto(5);
  let o = '';
  // busto: golfino blu, colletto bianco, spilla pedone
  o += `<path d="M30 204c2-34 24-49 48-53h44c24 4 46 19 48 53z" fill="#3552e8" ${s}/>`;
  o += `<path d="M78 150l22 26 22-26-9-6H87z" fill="${SKIN}" ${s}/>`;
  o += `<path d="M76 151l-8 17 22 9 10-9zM124 151l8 17-22 9-10-9z" fill="#fff" ${s}/>`;
  o += `<g transform="translate(142 176)"><circle r="13" fill="#ffc933" ${s}/><circle cy="-4" r="3.6" fill="${K}"/><path d="M-5 7c3-3 3-6 3-7h4c0 1 0 4 3 7z" fill="${K}"/></g>`;
  // crocchia con matita
  o += `<g transform="rotate(24 112 26)"><path d="M62 21h76v10H62z" fill="#ffc933" ${s}/><path d="M138 21l16 5-16 5z" fill="#f4d3ad" ${s}/><path d="M62 21h-9v10h9z" fill="#f0624d" ${s}/></g>`;
  o += `<circle cx="100" cy="31" r="23" fill="${HAIR}" ${s}/><path d="M88 29c6-10 20-11 26-2" ${tratto(3.5, HAIR2)}/>`;
  // capelli dietro
  o += `<path d="M46 106C34 58 62 36 100 36s66 22 54 70c-2 12-7 22-12 26H58c-6-5-10-15-12-26z" fill="${HAIR}" ${s}/>`;
  // orecchie + orecchini
  o += `<circle cx="52" cy="101" r="10" fill="${SKIN}" ${s}/><circle cx="148" cy="101" r="10" fill="${SKIN}" ${s}/>`;
  o += `<circle cx="50" cy="118" r="7" fill="#ffc933" ${s}/><circle cx="150" cy="118" r="7" fill="#ffc933" ${s}/>`;
  // viso
  o += `<path d="M56 86c0-28 20-40 44-40s44 12 44 40v16c0 32-22 52-44 52s-44-20-44-52z" fill="${SKIN}" ${s}/>`;
  // frangia
  o += `<path d="M54 92C50 56 72 40 102 41c28 1 48 18 44 52-10-6-16-16-18-28-14 17-46 25-74 27z" fill="${HAIR}" ${s}/>`;
  o += `<path d="M70 72c13-2 27-8 36-18" fill="none" stroke="${HAIR2}" stroke-width="3.5" stroke-linecap="round"/>`;
  // sopracciglia
  const br = {
    spiega: ['M66 82q11-8 22-3', 'M112 79q11-5 22 3'],
    approva: ['M65 80q11-9 23-4', 'M112 76q12-5 23 4'],
    avverte: ['M65 84q11-3 23-12', 'M135 84q-11-3-23-12'],
    riflette: ['M66 84q11-2 22 0', 'M112 76q11-11 23-3'],
  }[e];
  // occhi
  const eye = (x: number, y: number, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x + r * 0.32}" cy="${y - r * 0.36}" r="${r * 0.32}" fill="#fff"/>`;
  // occhiali: lenti
  const gy = e === 'avverte' ? 108 : 102;
  o += `<g fill="#fff" fill-opacity=".5"><circle cx="77" cy="${gy}" r="19"/><circle cx="123" cy="${gy}" r="19"/></g>`;
  if (e === 'approva') o += `<path d="M68 104q9-12 18 0M114 104q9-12 18 0" ${line}/>`;
  else if (e === 'riflette') o += eye(82, 96) + eye(128, 96);
  else if (e === 'avverte') o += eye(78, 99, 6.5) + eye(122, 99, 6.5);
  else o += eye(78, 102) + eye(122, 102);
  o += `<g fill="none" stroke="#d63c2c" stroke-width="5.5"><circle cx="77" cy="${gy}" r="19"/><circle cx="123" cy="${gy}" r="19"/><path d="M96 ${gy - 2}q4-4 8 0M58 ${gy - 3}l-7-4M142 ${gy - 3}l7-4" stroke-linecap="round"/></g>`;
  o += br.map((d) => `<path d="${d}" ${line}/>`).join('');
  // naso e guance
  o += `<path d="M101 108q7 12-4 14" fill="none" stroke="${SKIN2}" stroke-width="4.5" stroke-linecap="round"/>`;
  o += `<ellipse cx="68" cy="128" rx="8" ry="5" fill="#ee7f6d" opacity=".75"/><ellipse cx="132" cy="128" rx="8" ry="5" fill="#ee7f6d" opacity=".75"/>`;
  // bocca
  if (e === 'spiega') o += `<path d="M84 132q16 3 32 0c-2 22-30 22-32 0z" fill="#7a2430" ${s}/><path d="M91 145q9-7 18 0-9 8-18 0z" fill="#f0766a"/>`;
  if (e === 'approva') o += `<path d="M78 130q22 6 44 0c-4 27-40 27-44 0z" fill="#7a2430" ${s}/><path d="M82 133q18 4 36 0l-2 6q-16 4-32 0z" fill="#fff"/>`;
  if (e === 'avverte') o += `<ellipse cx="100" cy="139" rx="8" ry="9" fill="#7a2430" ${s}/>`;
  if (e === 'riflette') o += `<path d="M92 141q10-7 22-3" ${line}/>`;
  // mani
  const hand = (d: string, extra = '') => `<path d="${d}" fill="${SKIN}" ${s}/>${extra}`;
  if (e === 'spiega') o += `<g transform="translate(-10 -3)"><path d="M156 204c-2-20 4-30 14-34l16 4v30z" fill="#3552e8" ${s}/>` + hand('M164 172c-6-8-6-16-2-22l6 2v-30c0-9 13-9 13 0v26c8-1 14 5 13 13-1 9-6 16-12 17z', `<path d="M168 154q7-3 13 0" ${tratto(3.5)}/>`) + '</g>';
  if (e === 'approva') o += `<g transform="translate(-10 -2)"><path d="M154 204c-1-18 5-27 14-31l20 3v28z" fill="#3552e8" ${s}/>` + hand('M160 148c0-6 5-9 11-9 1-7 2-16 7-20 8-3 12 6 9 14l-3 8c8 0 12 5 10 11 4 4 3 10-2 12 2 5-1 10-7 11h-14c-7-1-11-5-11-11z', `<path d="M175 152h15M175 164h15" ${tratto(3.5)}/>`) + '</g>';
  if (e === 'avverte') o += `<g transform="translate(-10 -2)"><path d="M154 204c-1-18 5-27 14-31l20 3v28z" fill="#3552e8" ${s}/>` + hand('M160 172c-4-10-8-18-6-22 3-4 8 0 10 5v-26c0-8 10-8 10 0v16-22c0-8 11-8 11 0v22-17c0-8 10-8 10 0v28c0 14-7 22-18 22-8 0-14-2-17-6z') + '</g>';
  if (e === 'riflette') o += `<path d="M122 204c2-16 10-24 20-28l18 8 2 20z" fill="#3552e8" ${s}/>` + hand('M112 166c-2-8 5-14 14-13l4-1c-2-8 8-12 12-5l7 14c7 9 5 20-6 23-12 3-28-5-31-18z', `<path d="M120 165l15-3" ${tratto(3.5)}/>`);
  return o;
}
