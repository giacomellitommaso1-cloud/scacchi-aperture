// Partite pubbliche da Lichess (SPEC_ANALISI 1.1): 20 alla volta, in NDJSON, senza accesso.
import { Chess } from 'chess.js';
import { GAME_ANALYSIS, GAME_IMPORT } from '../core/analisi';
import { nomeUtente, nonRisponde } from './rete';
import type { Rete } from './rete';
import type { PartitaTrovata, Risultato } from './tipi';

const VELOCITA = 'ultraBullet,bullet,blitz,rapid,classical,correspondence';
const SENZA_ESITO = ['created', 'started', 'aborted', 'noStart', 'unknownFinish'];

interface Giocatore {
  user?: { name?: string };
  rating?: number;
}
interface PartitaLichess {
  id?: string;
  variant?: string;
  initialFen?: string;
  createdAt?: number;
  status?: string;
  speed?: string;
  winner?: string;
  players?: { white?: Giocatore; black?: Giocatore };
  moves?: string;
  clocks?: number[];
  clock?: { initial?: number; increment?: number };
}

export interface CursoreLichess {
  nome: string;
  until?: number;
}

export interface PaginaLichess {
  partite: PartitaTrovata[];
  nascoste: number;
  illeggibili: number;
  altre: CursoreLichess | null;
}

/** `null` = regole diverse; lancia se non si legge. */
export function daLichess(g: PartitaLichess, nome: string): PartitaTrovata | null {
  if (g.variant !== 'standard' || g.initialFen) return null;
  if (!g.id || !/^[A-Za-z0-9]+$/.test(g.id)) throw new Error('senza codice');
  const c = new Chess();
  const moves = (g.moves ?? '')
    .split(' ')
    .filter(Boolean)
    .map((san) => {
      const m = c.move(san);
      return `${m.from}${m.to}${m.promotion ?? ''}`;
    });
  const result: Risultato =
    g.winner === 'white' ? '1-0' : g.winner === 'black' ? '0-1' : SENZA_ESITO.includes(g.status ?? '') ? '*' : '1/2-1/2';
  const w = g.players?.white ?? {};
  const b = g.players?.black ?? {};
  const io = nome.toLowerCase();
  const myColor = w.user?.name?.toLowerCase() === io ? 'w' : b.user?.name?.toLowerCase() === io ? 'b' : undefined;
  return {
    id: `lichess:${g.id}`,
    source: 'lichess',
    url: `https://lichess.org/${g.id}`,
    ...(g.createdAt ? { playedAt: new Date(g.createdAt).toISOString() } : {}),
    result,
    ...(g.status ? { ending: g.status } : {}),
    ...(g.speed ? { speed: g.speed } : {}),
    ...(g.clock?.initial !== undefined ? { timeControl: `${g.clock.initial}+${g.clock.increment ?? 0}` } : {}),
    moves,
    // Centesimi di secondo; a volte c'è un valore in più alla fine.
    ...(moves.length && g.clocks && g.clocks.length >= moves.length
      ? { clocksMs: g.clocks.slice(0, moves.length).map((x) => x * 10) }
      : {}),
    nomi: { ...(w.user?.name ? { w: w.user.name } : {}), ...(b.user?.name ? { b: b.user.name } : {}) },
    elo: { ...(w.rating ? { w: w.rating } : {}), ...(b.rating ? { b: b.rating } : {}) },
    ...(myColor ? { myColor } : {}),
    troppoCorta: moves.length < GAME_ANALYSIS.minPlies,
  };
}

export async function altreLichess(rete: Rete, cursore: CursoreLichess, annulla?: AbortSignal): Promise<PaginaLichess> {
  const url =
    `https://lichess.org/api/games/user/${encodeURIComponent(cursore.nome)}` +
    `?max=${GAME_IMPORT.lichessPageSize}&perfType=${VELOCITA}&clocks=true` +
    (cursore.until !== undefined ? `&until=${cursore.until}` : '');
  const testo = await rete.leggi('lichess', url, { Accept: 'application/x-ndjson' }, annulla);
  const righe = testo.split('\n').filter((r) => r.trim());
  const pagina: PaginaLichess = { partite: [], nascoste: 0, illeggibili: 0, altre: null };
  let ultima: number | undefined;
  for (const r of righe) {
    let g: PartitaLichess;
    try {
      g = JSON.parse(r) as PartitaLichess;
    } catch {
      throw nonRisponde('lichess');
    }
    ultima = g.createdAt ?? ultima;
    try {
      const p = daLichess(g, cursore.nome);
      if (p) pagina.partite.push(p);
      else pagina.nascoste++;
    } catch {
      pagina.illeggibili++;
    }
  }
  if (righe.length >= GAME_IMPORT.lichessPageSize && ultima !== undefined) pagina.altre = { nome: cursore.nome, until: ultima - 1 };
  return pagina;
}

export async function cercaLichess(rete: Rete, nomeScritto: string, annulla?: AbortSignal): Promise<PaginaLichess> {
  return altreLichess(rete, { nome: nomeUtente(nomeScritto) }, annulla);
}
