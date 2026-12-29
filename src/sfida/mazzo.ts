// Il mazzo della sfida (SPEC_V2 4): posizioni già studiate e/o puzzle mai visti. Legge soltanto.
import type { Color, Puzzle } from '../core/model/types';
import { fnv1a32 } from '../core/model/bucket';
import { CHALLENGE } from '../core/params';
import { punteggioAttuale, puzzleVistiInSfida } from '../puzzles';
import type { LettorePuzzle } from '../puzzles';
import type { Storage } from '../storage';
import { fenDopo, indicizza } from '../trainer';
import type { AlberoLinee } from '../core/srs/linee';

export type ModoSfida = 'repertorio' | 'puzzle' | 'misto';

export interface CartaRepertorio {
  tipo: 'repertorio';
  /** `item` di `answers`: "r:<cardId>". */
  item: string;
  cardId: string;
  key: string;
  color: Color;
  alberoId: string;
  fen: string;
  mosse: string[];
  uci: string;
}
export interface CartaPuzzle { tipo: 'puzzle'; item: string; puzzle: Puzzle }
export type Carta = CartaRepertorio | CartaPuzzle;

export interface Mazzo {
  carte: Carta[];
  /** Posizioni studiate disponibili (anche se poche per usarle). */
  posizioni: number;
  puzzle: number;
}

/** Le letture che servono: nessuna scrittura è possibile da qui. */
export interface ArchivioMazzo {
  cards: Pick<Storage['cards'], 'list'>;
  puzzleAttempts: Pick<Storage['puzzleAttempts'], 'list'>;
  answers: Pick<Storage['answers'], 'list'>;
  profile: Pick<Storage['profile'], 'get'>;
}

export interface OpzioniMazzo {
  archivio: ArchivioMazzo;
  modo: ModoSfida;
  /** Gli alberi del repertorio scelto. */
  alberi: readonly AlberoLinee[];
  /** Assente = niente puzzle. */
  lettore?: Pick<LettorePuzzle, 'indice' | 'file'>;
  /** UUID della sfida: è il seme. */
  run: string;
}

function mescola<T>(voci: T[], seme: string): T[] {
  // mulberry32 a partire da FNV-1a del testo: stessa sfida, stesso ordine.
  let a = fnv1a32(seme);
  const rnd = (): number => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = voci.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [voci[i], voci[j]] = [voci[j]!, voci[i]!];
  }
  return voci;
}

/** Posizioni con scheda, non sospese e con la mossa attesa invariata. Mai posizioni non studiate. */
async function dalRepertorio(o: OpzioniMazzo): Promise<CartaRepertorio[]> {
  const indice = indicizza(o.alberi);
  const carte = (await o.archivio.cards.list())
    .filter((c) => !c.deleted && !c.suspended && indice.get(c.id)?.uci === c.uci)
    .sort((a, b) => (a.id < b.id ? -1 : 1))
    .map((c): CartaRepertorio => {
      const p = indice.get(c.id)!;
      const { albero, nodo } = p.occorrenze[0]!;
      const mosse: string[] = [];
      for (let i: number | undefined = nodo; i !== undefined && i > 0; i = albero.nodes[i]!.parent) mosse.push(albero.nodes[i]!.via!);
      mosse.reverse();
      return { tipo: 'repertorio', item: `r:${c.id}`, cardId: c.id, key: p.key, color: p.color, alberoId: albero.id, fen: fenDopo(mosse), mosse, uci: p.uci };
    });
  return mescola(carte, o.run);
}

/** La mossa 0 è dell'avversario: le mie sono le altre in posizione dispari. */
const mieMosse = (p: Puzzle): number => Math.floor(p.moves.length / 2);

/** Puzzle mai visti, un po' sotto il punteggio personale; se sono pochi si scende. */
async function daiPuzzle(o: OpzioniMazzo): Promise<CartaPuzzle[]> {
  if (!o.lettore) return [];
  const fasce = (await o.lettore.indice()).general?.bands ?? [];
  if (fasce.length === 0) return [];
  const [tentativi, risposte, profilo] = await Promise.all([
    o.archivio.puzzleAttempts.list({ includeDeleted: true }), o.archivio.answers.list({ kind: 'sfida' }), o.archivio.profile.get(),
  ]);
  const visti = new Set([...tentativi.map((t) => t.puzzleId), ...puzzleVistiInSfida(risposte)]);
  const r = Math.round(punteggioAttuale(tentativi, profilo?.puzzleStart).r);
  const minimo = Math.min(...fasce.map((f) => f.rating));
  const massimo = Math.max(...fasce.map((f) => f.rating)) + 99;
  // Un punteggio fuori dalla raccolta si riporta dentro, altrimenti la finestra sarebbe vuota.
  const ampiezza = CHALLENGE.puzzleTo - CHALLENGE.puzzleFrom;
  const alto = Math.min(massimo, Math.max(minimo + ampiezza, r + CHALLENGE.puzzleTo));
  let basso = alto - ampiezza;
  const scelti = new Map<string, Puzzle>();
  const letti = new Set<string>();
  for (;;) {
    for (const f of fasce.filter((b) => b.rating <= alto && b.rating + 99 >= basso && !letti.has(b.file))) {
      // La soluzione si controlla solo alla pesca (`creaSfida`): qui sarebbe lavoro su migliaia di puzzle.
      for (const p of (await o.lettore.file(f.file)).puzzles) {
        if (p.rating >= basso && p.rating <= alto && !visti.has(p.id) && mieMosse(p) <= CHALLENGE.puzzleMaxMyMoves) scelti.set(p.id, p);
      }
      // Un file si segna come letto solo se la finestra lo copre tutto: altrimenti scendendo va ripreso.
      if (f.rating >= basso && f.rating + 99 <= alto) letti.add(f.file);
    }
    if (scelti.size >= CHALLENGE.minPuzzles || basso <= minimo) break;
    basso -= CHALLENGE.puzzleStep;
  }
  return mescola([...scelti.values()].sort((a, b) => (a.id < b.id ? -1 : 1)), o.run)
    .map((puzzle) => ({ tipo: 'puzzle', item: `p:${puzzle.id}`, puzzle }));
}

export async function preparaMazzo(o: OpzioniMazzo): Promise<Mazzo> {
  const [repertorio, puzzle] = await Promise.all([
    o.modo === 'puzzle' ? [] : dalRepertorio(o),
    o.modo === 'repertorio' ? [] : daiPuzzle(o),
  ]);
  const usabili = repertorio.length >= CHALLENGE.minPositions ? repertorio : [];
  // Misto: uno e uno cominciando dal repertorio; finito uno, continua l'altro.
  const carte: Carta[] = [];
  for (let i = 0; i < Math.max(usabili.length, puzzle.length); i++) {
    if (usabili[i]) carte.push(usabili[i]!);
    if (puzzle[i]) carte.push(puzzle[i]!);
  }
  return { carte, posizioni: repertorio.length, puzzle: puzzle.length };
}
