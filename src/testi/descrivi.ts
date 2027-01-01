// Le frasi che servono solo ai minigiochi a chi legge lo schermo: stanno fuori da `it.ts` per non pesare sul primo
// caricamento (l'italiano di `it.ts` è nel pezzo iniziale). Arrivano con il codice dei giochi, in tutte e due le lingue.
import { linguaAttiva } from '.';

const it = {
  leggi: 'Leggi la posizione',
  nonScelto: 'non scelto',
  colori: ['Bianco', 'Nero'],
  pezzi: { k: 'Re', q: 'Donna', r: 'Torre', b: 'Alfiere', n: 'Cavallo', p: 'Pedone' },
};
const en: typeof it = {
  leggi: 'Read the position',
  nonScelto: 'not chosen',
  colori: ['White', 'Black'],
  pezzi: { k: 'King', q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight', p: 'Pawn' },
};

export const descrivi = (): typeof it => (linguaAttiva.value === 'en' ? en : it);

/** «Bianco: Re e1, Donna d1, … Nero: …», dalla sola disposizione dei pezzi della FEN. */
export function pezziDi(fen: string): string {
  const d = descrivi();
  const trovati: { nero: boolean; tipo: keyof typeof it.pezzi; casa: string }[] = [];
  fen.split(' ')[0]!.split('/').forEach((riga, r) => {
    let colonna = 0;
    for (const c of riga) {
      if (c >= '1' && c <= '8') colonna += Number(c);
      else trovati.push({ nero: c === c.toLowerCase(), tipo: c.toLowerCase() as keyof typeof it.pezzi, casa: `${'abcdefgh'[colonna++]}${8 - r}` });
    }
  });
  const ordine = Object.keys(d.pezzi);
  return [false, true].map((nero) => {
    const suoi = trovati.filter((p) => p.nero === nero)
      .sort((a, b) => ordine.indexOf(a.tipo) - ordine.indexOf(b.tipo) || (a.casa < b.casa ? -1 : 1));
    return `${d.colori[nero ? 1 : 0]}: ${suoi.map((p) => `${d.pezzi[p.tipo]} ${p.casa}`).join(', ')}.`;
  }).join(' ');
}
