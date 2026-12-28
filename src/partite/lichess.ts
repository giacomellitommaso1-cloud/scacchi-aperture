// Partite pubbliche da Lichess (SPEC_ANALISI 1.1): 20 alla volta, in NDJSON, senza accesso.
import { Chess } from 'chess.js';
import { GAME_ANALYSIS, GAME_IMPORT } from '../core/analisi';
import { intero, nomeUtente, nonRisponde, oggetto, partitaIlleggibile, punteggio, testoCorto } from './rete';
import type { Rete } from './rete';
import type { Mosse, PartitaTrovata, Risultato } from './tipi';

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
  if (typeof g.id !== 'string' || !/^[A-Za-z0-9]{1,16}$/.test(g.id)) throw new Error('senza codice');
  const san = (g.moves ?? '').split(' ').filter(Boolean);
  const orologi = g.clocks;
  const mosse = (): Mosse => {
    const c = new Chess();
    let moves: string[];
    try {
      moves = san.map((s) => {
        const m = c.move(s);
        return `${m.from}${m.to}${m.promotion ?? ''}`;
      });
    } catch {
      throw partitaIlleggibile();
    }
    return {
      moves,
      // Centesimi di secondo; a volte c'è un valore in più alla fine.
      ...(moves.length && orologi && orologi.length >= moves.length
        ? { clocksMs: orologi.slice(0, moves.length).map((x) => x * 10) }
        : {}),
    };
  };
  const status = testoCorto(g.status);
  const speed = testoCorto(g.speed);
  const iniziale = intero(g.clock?.initial, 1e6);
  const incremento = intero(g.clock?.increment, 1e4) ?? 0;
  const result: Risultato =
    g.winner === 'white' ? '1-0' : g.winner === 'black' ? '0-1' : SENZA_ESITO.includes(status ?? '') ? '*' : '1/2-1/2';
  const w = g.players?.white ?? {};
  const b = g.players?.black ?? {};
  const we = punteggio(w.rating);
  const be = punteggio(b.rating);
  const io = nome.toLowerCase();
  const myColor = w.user?.name?.toLowerCase() === io ? 'w' : b.user?.name?.toLowerCase() === io ? 'b' : undefined;
  return {
    id: `lichess:${g.id}`,
    source: 'lichess',
    url: `https://lichess.org/${g.id}`,
    ...(g.createdAt ? { playedAt: new Date(g.createdAt).toISOString() } : {}),
    result,
    ...(status ? { ending: status } : {}),
    ...(speed ? { speed } : {}),
    ...(iniziale !== undefined ? { timeControl: `${iniziale}+${incremento}` } : {}),
    semimosse: san.length,
    mosse,
    nomi: { ...(w.user?.name ? { w: w.user.name } : {}), ...(b.user?.name ? { b: b.user.name } : {}) },
    elo: { ...(we ? { w: we } : {}), ...(be ? { b: be } : {}) },
    ...(myColor ? { myColor } : {}),
    troppoCorta: san.length < GAME_ANALYSIS.minPlies,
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
    if (!oggetto(g)) {
      pagina.illeggibili++;
      continue;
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
