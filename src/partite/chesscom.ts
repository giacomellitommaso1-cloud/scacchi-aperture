// Partite pubbliche da Chess.com (SPEC_ANALISI 1.1): elenco dei mesi, poi un mese alla volta dal più recente.
import { GAME_ANALYSIS, GAME_IMPORT } from '../core/analisi';
import { leggiPartita } from './pgn';
import { intero, nomeUtente, nonRisponde, oggetto, punteggio, testoCorto } from './rete';
import type { Rete } from './rete';
import type { PartitaTrovata, Risultato } from './tipi';

const BASE = 'https://api.chess.com/pub/player/';

interface Giocatore {
  username?: string;
  rating?: number;
  result?: string;
}
interface PartitaChesscom {
  url?: string;
  pgn?: string;
  rules?: string;
  end_time?: number;
  time_class?: string;
  time_control?: string;
  white?: Giocatore;
  black?: Giocatore;
}

export interface CursoreChesscom {
  nome: string;
  /** Mesi non ancora letti, dal più vecchio al più recente. */
  mesi: string[];
}

export interface PaginaChesscom {
  partite: PartitaTrovata[];
  nascoste: number;
  illeggibili: number;
  altre: CursoreChesscom | null;
}

function json(testo: string): Record<string, unknown> {
  try {
    const v: unknown = JSON.parse(testo);
    if (v && typeof v === 'object') return v as Record<string, unknown>;
  } catch {
    /* pagina di verifica o risposta rovinata */
  }
  throw nonRisponde('chesscom');
}

/** `null` = regole diverse; lancia se non si legge. */
export function daChesscom(g: PartitaChesscom, nome: string): PartitaTrovata | null {
  if (g.rules !== 'chess') return null;
  const p = leggiPartita(g.pgn!.replace(/\r\n?/g, '\n'));
  if (!p) return null;
  // L'indirizzo si ricostruisce: di quello ricevuto si tengono solo tipo e numero.
  const codice = /^https:\/\/(?:www\.)?chess\.com\/game\/(live|daily)\/(\d{1,20})$/.exec(g.url ?? '');
  if (!codice) throw new Error('senza indirizzo');
  const w = g.white ?? {};
  const b = g.black ?? {};
  const result: Risultato = w.result === 'win' ? '1-0' : b.result === 'win' ? '0-1' : '1/2-1/2';
  const ending = testoCorto(w.result === 'win' ? b.result : w.result);
  const speed = testoCorto(g.time_class);
  const timeControl = testoCorto(g.time_control);
  const fine = intero(g.end_time, 1e11);
  const we = punteggio(w.rating);
  const be = punteggio(b.rating);
  const io = nome.toLowerCase();
  const myColor = w.username?.toLowerCase() === io ? 'w' : b.username?.toLowerCase() === io ? 'b' : undefined;
  return {
    id: `chesscom:${codice[1]}-${codice[2]}`,
    source: 'chesscom',
    url: `https://www.chess.com/game/${codice[1]}/${codice[2]}`,
    ...(fine ? { playedAt: new Date(fine * 1000).toISOString() } : {}),
    result,
    ...(ending ? { ending } : {}),
    ...(speed ? { speed } : {}),
    ...(timeControl ? { timeControl } : {}),
    semimosse: p.san.length,
    mosse: p.mosse,
    nomi: { ...(w.username ? { w: w.username } : {}), ...(b.username ? { b: b.username } : {}) },
    elo: { ...(we ? { w: we } : {}), ...(be ? { b: be } : {}) },
    ...(myColor ? { myColor } : {}),
    troppoCorta: p.san.length < GAME_ANALYSIS.minPlies,
  };
}

/** Il mese più recente tra quelli rimasti che abbia partite visibili. */
export async function altreChesscom(rete: Rete, cursore: CursoreChesscom, annulla?: AbortSignal): Promise<PaginaChesscom> {
  const mesi = [...cursore.mesi];
  const pagina: PaginaChesscom = { partite: [], nascoste: 0, illeggibili: 0, altre: null };
  let vuoti = 0;
  while (mesi.length && !pagina.partite.length && vuoti <= GAME_IMPORT.maxEmptyMonths) {
    const url = mesi.pop()!;
    const giochi = json(await rete.leggi('chesscom', url, undefined, annulla))['games'];
    if (!Array.isArray(giochi)) throw nonRisponde('chesscom');
    const valide = (giochi as unknown[]).filter(oggetto) as PartitaChesscom[];
    pagina.illeggibili += giochi.length - valide.length;
    for (const g of valide.sort((a, b) => (b.end_time ?? 0) - (a.end_time ?? 0))) {
      try {
        const p = daChesscom(g, cursore.nome);
        if (p) pagina.partite.push(p);
        else pagina.nascoste++;
      } catch {
        pagina.illeggibili++;
      }
    }
    if (!pagina.partite.length) vuoti++;
  }
  if (mesi.length) pagina.altre = { nome: cursore.nome, mesi };
  return pagina;
}

export async function cercaChesscom(rete: Rete, nomeScritto: string, annulla?: AbortSignal): Promise<PaginaChesscom> {
  const nome = nomeUtente(nomeScritto);
  const radice = `${BASE}${encodeURIComponent(nome.toLowerCase())}/games/`;
  const elenco = json(await rete.leggi('chesscom', `${radice}archives`, undefined, annulla))['archives'];
  if (!Array.isArray(elenco)) throw nonRisponde('chesscom');
  // Si seguono solo indirizzi del sito stesso.
  const mesi = elenco.filter((u): u is string => typeof u === 'string' && u.startsWith(BASE));
  return altreChesscom(rete, { nome, mesi }, annulla);
}
