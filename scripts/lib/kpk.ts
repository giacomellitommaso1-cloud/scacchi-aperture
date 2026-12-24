// Risolutore esatto di re e pedone bianco contro re nero, per le prove dei finali del corso (V1-074). Analisi all'indietro:
// si parte da «nessuna posizione vinta» e si aggiungono le vittorie del Bianco finché l'elenco non cambia più. Il resto è patta.
// La promozione (donna o torre) vince se il re nero non può catturare il pezzo nuovo e non è stallo.

const col = (c: number): number => c & 7;
const riga = (c: number): number => c >> 3;
const vicine = (a: number, b: number): boolean => Math.max(Math.abs(col(a) - col(b)), Math.abs(riga(a) - riga(b))) <= 1;
const RE: number[][] = Array.from({ length: 64 }, (_, a) => Array.from({ length: 64 }, (_, b) => b).filter((b) => b !== a && vicine(a, b)));
const attaccaPedone = (p: number, c: number): boolean => riga(c) === riga(p) + 1 && Math.abs(col(c) - col(p)) === 1;

/** Il pezzo promosso (donna o torre) in `p` attacca `c`, con il solo re bianco `wk` che può fare da schermo. */
function attaccaPromosso(donna: boolean, p: number, c: number, wk: number): boolean {
  const df = col(c) - col(p);
  const dr = riga(c) - riga(p);
  if (c === p || !(df === 0 || dr === 0 || (donna && Math.abs(df) === Math.abs(dr)))) return false;
  const passo = Math.sign(df) + 8 * Math.sign(dr);
  for (let x = p + passo; x !== c; x += passo) if (x === wk) return false;
  return true;
}
function promozioneVince(wk: number, p: number, bk: number): boolean {
  if (vicine(bk, p) && !vicine(wk, p)) return false; // il re nero cattura
  return [true, false].some((donna) => {
    const scacco = attaccaPromosso(donna, p, bk, wk);
    const mosse = RE[bk]!.some((c) => c !== p && !vicine(c, wk) && !attaccaPromosso(donna, p, c, wk));
    return scacco || mosse; // né mosse né scacco = stallo
  });
}

const indice = (wk: number, p: number, bk: number, nero: number): number => ((wk * 64 + p) * 64 + bk) * 2 + nero;

/** Vittorie del Bianco con il pedone sulla colonna `colonna` (0 = a). */
function risolvi(colonna: number): Uint8Array {
  const vinta = new Uint8Array(64 * 64 * 64 * 2);
  const legale = (wk: number, p: number, bk: number, nero: number): boolean =>
    wk !== p && bk !== p && !vicine(wk, bk) && (nero === 1 || !attaccaPedone(p, bk));
  const pedoni = [6, 5, 4, 3, 2, 1].map((r) => r * 8 + colonna);
  const bianco = (wk: number, p: number, bk: number): boolean => {
    if (RE[wk]!.some((c) => c !== p && !vicine(c, bk) && vinta[indice(c, p, bk, 1)] === 1)) return true;
    const avanti = p + 8;
    if (avanti === wk || avanti === bk) return false;
    if (riga(avanti) === 7) return promozioneVince(wk, avanti, bk);
    if (vinta[indice(wk, avanti, bk, 1)] === 1) return true;
    const due = p + 16;
    return riga(p) === 1 && due !== wk && due !== bk && vinta[indice(wk, due, bk, 1)] === 1;
  };
  const nero = (wk: number, p: number, bk: number): boolean => {
    const mosse = RE[bk]!.filter((c) => !vicine(c, wk) && !attaccaPedone(p, c));
    if (mosse.length === 0) return attaccaPedone(p, bk); // matto oppure stallo
    return mosse.every((c) => c !== p && vinta[indice(wk, p, c, 0)] === 1);
  };
  for (let cambiato = true; cambiato; ) {
    cambiato = false;
    for (const p of pedoni) for (let wk = 0; wk < 64; wk++) for (let bk = 0; bk < 64; bk++) for (const t of [0, 1]) {
      const i = indice(wk, p, bk, t);
      if (vinta[i] === 1 || !legale(wk, p, bk, t)) continue;
      if (t === 0 ? bianco(wk, p, bk) : nero(wk, p, bk)) { vinta[i] = 1; cambiato = true; }
    }
  }
  return vinta;
}

const casa = (c: string): number => (Number(c[1]) - 1) * 8 + 'abcdefgh'.indexOf(c[0]!);
const risolte = new Map<number, Uint8Array>();

/** Vero se il Bianco vince. La posizione ha solo re bianco, un pedone bianco (dalla 2ª alla 7ª traversa) e re nero. */
export function kpkVinta(wk: string, pedone: string, bk: string, toccaAlNero: boolean): boolean {
  const p = casa(pedone);
  let t = risolte.get(col(p));
  if (!t) risolte.set(col(p), (t = risolvi(col(p))));
  return t[indice(casa(wk), p, casa(bk), toccaAlNero ? 1 : 0)] === 1;
}
