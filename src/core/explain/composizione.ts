// Composizione del materiale vinto o perso lungo una linea (V1-020, correzione del code-reviewer).
// Il fatto `materiale` dice solo il saldo in punti: +3 può essere un pezzo, ma anche tre pedoni. I nomi dei pezzi si possono
// scrivere solo quando la composizione lo prova. La composizione si ricava rigiocando la linea con chess.js dalla base del fatto:
// non serve salvarla (è sempre ricalcolabile da `base` e `line`), e la stessa funzione serve al modello di frase e alla verifica.
import { applicaUci, caricaPosizione } from '../chess';
import type { Color } from '../model';
import { MATERIAL_VALUES } from '../params';

export type TipoPezzo = 'p' | 'n' | 'b' | 'r' | 'q';
type Conteggio = Record<TipoPezzo, number>;
const TIPI: readonly TipoPezzo[] = ['p', 'n', 'b', 'r', 'q'];

/** Che cosa ha perso ciascun lato (pezzi presi dall'altro) tra la base e la fine della linea. */
export interface Composizione {
  persi: Record<Color, Conteggio>;
}

function conta(fen: string): Record<Color, Conteggio> {
  const r: Record<Color, Conteggio> = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
  for (const riga of caricaPosizione(fen).board()) {
    for (const c of riga) if (c && c.type !== 'k') r[c.color][c.type as TipoPezzo] += 1;
  }
  return r;
}

/**
 * Pezzi persi da ciascun lato lungo la linea (rigiocata mossa per mossa). `undefined` se la linea è illegale o se un lato ha
 * guadagnato un pezzo (promozione): in quel caso la composizione non è semplice da dire e non si nomina nessun pezzo.
 */
export function composizioneMateriale(base: string, line: readonly string[]): Composizione | undefined {
  try {
    let fen = `${base} 0 1`;
    const prima = conta(fen);
    for (const m of line) fen = applicaUci(fen, m);
    const dopo = conta(fen);
    const persi: Record<Color, Conteggio> = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
    for (const c of ['w', 'b'] as const) {
      for (const t of TIPI) {
        const d = prima[c][t] - dopo[c][t];
        if (d < 0) return undefined;
        persi[c][t] = d;
      }
    }
    return { persi };
  } catch {
    return undefined;
  }
}

/** Classe di pezzi provata: un solo tipo (pedoni, cavalli, ...), oppure pezzi leggeri misti (`m`). */
export interface PezziProvati {
  classe: TipoPezzo | 'm';
  n: number;
}

/**
 * Che cosa prova la composizione per chi guadagna (`favorito`): serve che il favorito non abbia perso niente e che l'altro lato
 * abbia perso pezzi di una sola classe (solo pedoni, solo cavalli, solo alfieri, solo torri, solo donne, oppure cavalli e alfieri).
 * Altrimenti `undefined`: i nomi dei pezzi non si possono scrivere.
 */
export function pezziProvati(comp: Composizione | undefined, favorito: Color | undefined): PezziProvati | undefined {
  if (!comp || !favorito) return undefined;
  const mio = comp.persi[favorito];
  const suo = comp.persi[favorito === 'w' ? 'b' : 'w'];
  if (TIPI.some((t) => mio[t] > 0)) return undefined;
  const usati = TIPI.filter((t) => suo[t] > 0);
  if (usati.length === 1) return { classe: usati[0]!, n: suo[usati[0]!] };
  if (usati.length === 2 && suo.n > 0 && suo.b > 0) return { classe: 'm', n: suo.n + suo.b };
  return undefined;
}

/**
 * Pezzi di un fatto `materiale` (base, linea, lato, punti): il nome del pezzo si può scrivere solo se la LINEA, da sola, dà gli
 * stessi punti del fatto. Il fatto è il saldo minimo dopo la risposta migliore dell'avversario (`saldoDopoRisposta`), quindi può
 * essere minore della linea: uvI0z vince una torre sulla linea (5), ma la risposta Qxd6 prende un pedone e il fatto dice 4. In quel
 * caso `undefined`: niente nome, solo i punti (V1-072, DECISIONS). Usata da generatore e verificatore: una sola regola.
 */
export function provaDelFatto(
  f: { base: string; line: readonly string[]; side: Color; points: number },
  favorito: Color | undefined,
): PezziProvati | undefined {
  const comp = composizioneMateriale(f.base, f.line);
  if (!comp) return undefined;
  const saldo = (c: Color): number => TIPI.reduce((a, t) => a + (comp.persi[c === 'w' ? 'b' : 'w'][t] - comp.persi[c][t]) * MATERIAL_VALUES[t], 0);
  if (saldo(f.side) !== f.points) return undefined;
  return pezziProvati(comp, favorito);
}

/** La parola del testo (singolare o plurale, senza accenti) è coerente con la classe provata e con la quantità? */
export function parolaProvata(parola: string, quanti: number, prova: PezziProvati | undefined): boolean {
  if (!prova || prova.n !== quanti) return false;
  switch (parola) {
    case 'pedone': case 'pedoni': return prova.classe === 'p';
    case 'cavallo': case 'cavalli': return prova.classe === 'n';
    case 'alfiere': case 'alfieri': return prova.classe === 'b';
    case 'torre': case 'torri': return prova.classe === 'r';
    case 'donna': case 'donne': case 'regina': case 'regine': return prova.classe === 'q';
    case 'pezzo': case 'pezzi': return prova.classe === 'n' || prova.classe === 'b' || prova.classe === 'm';
    default: return false; // "qualità" e altro: non provabile
  }
}

const NUMERI: Record<number, string> = { 1: 'un', 2: 'due', 3: 'tre', 4: 'quattro', 5: 'cinque', 6: 'sei', 7: 'sette', 8: 'otto', 9: 'nove', 10: 'dieci' };

/** «un pedone», «due pezzi», «la donna»... solo se provati; `undefined` altrimenti. */
export function nomeQuantita(prova: PezziProvati | undefined): string | undefined {
  if (!prova || prova.n < 1 || prova.n > 10) return undefined;
  const { classe, n } = prova;
  const num = NUMERI[n]!;
  switch (classe) {
    case 'p': return n === 1 ? 'un pedone' : `${num} pedoni`;
    case 'n': return n === 1 ? 'un pezzo' : `${num} pezzi`;
    case 'b': return n === 1 ? 'un pezzo' : `${num} pezzi`;
    case 'm': return `${num} pezzi`;
    case 'r': return n === 1 ? 'una torre' : `${num} torri`;
    case 'q': return n === 1 ? 'la donna' : `${num} donne`;
  }
}
