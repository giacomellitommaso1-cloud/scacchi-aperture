// Le partite di una posizione secondo il filtro «Partite di» (SPEC_UNICA 3.1). Funzione pura, usata ovunque.
// Le fasce sono disgiunte: «Tutti» è la somma dei conteggi delle fasce presenti, che vengono sempre dichiarate.
import { LEVELS_LIST } from './params';
import type { Level, MoveStats, PositionRecord } from './model/types';

export type FiltroPartite = 'tutti' | Level;

export interface StatisticheFiltrate {
  /** Fonti delle fasce contate. */
  src: string[];
  /** Fasce contate, in ordine crescente. */
  fasce: Level[];
  /** Vero se ci sono tutte e cinque: solo allora si può scrivere «tutti». */
  completo: boolean;
  games: number;
  white: number;
  draws: number;
  black: number;
  /** Dalla più giocata. Una mossa non salvata in una fascia sta, per quella fascia, in `otherGames`. */
  moves: MoveStats[];
  otherGames: number;
}

/** `null` = la posizione non ha partite per il filtro scelto (dato non disponibile, non zero). */
export function statisticheDi(record: Pick<PositionRecord, 'stats'> | null | undefined, filtro: FiltroPartite): StatisticheFiltrate | null {
  const fasce = (filtro === 'tutti' ? LEVELS_LIST : [filtro]).filter((f) => record?.stats?.[f] !== undefined);
  if (fasce.length === 0) return null;
  const out: StatisticheFiltrate = {
    src: [], fasce, completo: fasce.length === LEVELS_LIST.length,
    games: 0, white: 0, draws: 0, black: 0, moves: [], otherGames: 0,
  };
  const mosse = new Map<string, MoveStats>();
  for (const f of fasce) {
    const s = record!.stats![f]!;
    if (!out.src.includes(s.src)) out.src.push(s.src);
    out.games += s.games; out.white += s.white; out.draws += s.draws; out.black += s.black; out.otherGames += s.otherGames;
    for (const m of s.moves) {
      const gia = mosse.get(m.uci);
      if (!gia) mosse.set(m.uci, { ...m });
      else { gia.games += m.games; gia.white += m.white; gia.draws += m.draws; gia.black += m.black; }
    }
  }
  out.moves = [...mosse.values()].sort((a, b) => b.games - a.games || (a.uci < b.uci ? -1 : a.uci > b.uci ? 1 : 0));
  return out;
}
