// Lettura del PGN (SPEC_ANALISI 1): divisione in partite e mosse con il lettore di chess.js.
// Commenti e varianti si ignorano; gli orologi si leggono da `[%clk]`.
import { Chess } from 'chess.js';
import { GAME_ANALYSIS, GAME_IMPORT } from '../core/analisi';
import { ErroreImportazione } from './rete';
import type { PartitaTrovata, Risultato } from './tipi';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const TAG = /^\s*\[([A-Za-z0-9_]+)\s+"((?:[^"\\]|\\.)*)"\]\s*$/;

/** Divide il testo in partite: a una nuova intestazione dopo le mosse, o dopo il risultato. */
export function dividiPgn(testo: string): string[] {
  const out: string[] = [];
  let corrente: string[] = [];
  let mosse = false; // nella partita corrente ci sono già mosse
  let commento = false;
  let varianti = 0;
  const chiudi = () => {
    if (corrente.some((r) => r.trim())) out.push(corrente.join('\n').trim());
    corrente = [];
    mosse = false;
    varianti = 0;
  };
  for (const riga of testo.replace(/^\uFEFF/, '').split(/\r\n?|\n/)) {
    if (!commento && TAG.test(riga)) {
      if (mosse) chiudi();
      corrente.push(riga);
      continue;
    }
    let da = 0;
    for (let i = 0; i < riga.length; i++) {
      const c = riga[i]!;
      if (commento) {
        if (c === '}') commento = false;
        continue;
      }
      if (c === ';') break;
      if (c === '{') commento = true;
      else if (c === '(') varianti++;
      else if (c === ')') varianti--;
      else if (!/\s/.test(c)) {
        mosse = true;
        const m = /^(1-0|0-1|1\/2-1\/2|\*)(?=\s|$)/.exec(riga.slice(i));
        if (m && varianti <= 0 && (i === 0 || /[\s})]/.test(riga[i - 1]!))) {
          i += m[0].length - 1;
          corrente.push(riga.slice(da, i + 1));
          da = i + 1;
          chiudi();
        }
      }
    }
    if (riga.slice(da).trim() || da === 0) corrente.push(riga.slice(da));
  }
  chiudi();
  return out;
}

export interface PgnLetto {
  tag: Record<string, string>;
  /** UCI standard. */
  moves: string[];
  clocksMs?: number[];
  result: Risultato;
}

/** `null` = variante o posizione di partenza diversa (non si mostra). Lancia se il testo è rovinato. */
export function leggiPartita(testo: string): PgnLetto | null {
  const tag: Record<string, string> = {};
  const righe = testo.split('\n');
  let n = 0;
  for (; n < righe.length; n++) {
    const m = TAG.exec(righe[n]!);
    if (m) tag[m[1]!] = m[2]!.replace(/\\(.)/g, '$1');
    else if (righe[n]!.trim()) break;
  }
  const corpo = righe.slice(n).join('\n');
  if (tag['Variant'] && tag['Variant'].toLowerCase() !== 'standard') return null;
  if (tag['FEN'] && !tag['FEN'].startsWith(INIZIALE)) return null;

  const g = new Chess();
  // Le intestazioni sono già lette qui: a chess.js vanno solo le mosse.
  if (corpo.trim()) g.loadPgn(corpo);
  const moves = g.history({ verbose: true }).map((m) => `${m.from}${m.to}${m.promotion ?? ''}`);
  // Senza mosse è una partita solo se c'è almeno il risultato (partita annullata).
  if (!moves.length && !tag['Result'] && !/(1-0|0-1|1\/2-1\/2|\*)\s*$/.test(corpo)) throw new Error('nessuna mossa');
  const orologi = [...corpo.matchAll(/\[%clk\s+(\d+):(\d{1,2}):(\d{1,2}(?:\.\d+)?)\]/g)].map((m) =>
    Math.round((Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])) * 1000),
  );
  const finale = /(1-0|0-1|1\/2-1\/2|\*)\s*$/.exec(corpo)?.[1];
  const detto = tag['Result'] ?? finale;
  return {
    tag,
    moves,
    ...(moves.length && orologi.length === moves.length ? { clocksMs: orologi } : {}),
    result: detto === '1-0' || detto === '0-1' || detto === '1/2-1/2' ? detto : '*',
  };
}

function quando(tag: Record<string, string>): string | undefined {
  const d = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(tag['UTCDate'] ?? tag['Date'] ?? '');
  if (!d) return undefined;
  const ora = /^\d{2}:\d{2}:\d{2}$/.test(tag['UTCTime'] ?? '') ? tag['UTCTime']! : '00:00:00';
  const t = new Date(`${d[1]}-${d[2]}-${d[3]}T${ora}Z`);
  return Number.isNaN(t.getTime()) ? undefined : t.toISOString();
}

const numero = (s: string | undefined) => (s && /^\d+$/.test(s) ? Number(s) : undefined);
const nome = (s: string | undefined) => (s && s !== '?' ? s : undefined);

async function sha256(testo: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(testo));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, '0')).join('');
}

export interface EsitoPgn {
  partite: PartitaTrovata[];
  /** Varianti e posizioni di partenza diverse. */
  nascoste: number;
  /** Partite oltre il limite, non lette. */
  oltreLimite: number;
}

/** Testo incollato o file `.pgn`. Se una partita è rovinata non si restituisce nulla. */
export async function importaPgn(testo: string): Promise<EsitoPgn> {
  if (new TextEncoder().encode(testo).length > GAME_IMPORT.maxPgnBytes) {
    throw new ErroreImportazione('pgn-troppo-grande', 'Il testo è troppo grande: al massimo 1 MB.');
  }
  const tutte = dividiPgn(testo);
  const illeggibile = (n: number) => new ErroreImportazione('pgn-illeggibile', `Non riesco a leggere la partita ${n}.`);
  if (!tutte.length) throw illeggibile(1);
  const esito: EsitoPgn = { partite: [], nascoste: 0, oltreLimite: Math.max(0, tutte.length - GAME_IMPORT.maxPgnGames) };
  const visti = new Set<string>();
  for (const [i, t] of tutte.slice(0, GAME_IMPORT.maxPgnGames).entries()) {
    let p: PgnLetto | null;
    try {
      p = leggiPartita(t);
    } catch {
      throw illeggibile(i + 1);
    }
    if (!p) {
      esito.nascoste++;
      continue;
    }
    const playedAt = quando(p.tag);
    const id = `pgn:${await sha256(JSON.stringify([p.moves, playedAt ?? '', p.result]))}`;
    if (visti.has(id)) continue;
    visti.add(id);
    esito.partite.push({
      id,
      source: 'pgn',
      ...(playedAt ? { playedAt } : {}),
      result: p.result,
      ...(p.tag['TimeControl'] && p.tag['TimeControl'] !== '-' ? { timeControl: p.tag['TimeControl'] } : {}),
      moves: p.moves,
      ...(p.clocksMs ? { clocksMs: p.clocksMs } : {}),
      nomi: { ...(nome(p.tag['White']) ? { w: p.tag['White'] } : {}), ...(nome(p.tag['Black']) ? { b: p.tag['Black'] } : {}) },
      elo: {
        ...(numero(p.tag['WhiteElo']) ? { w: numero(p.tag['WhiteElo']) } : {}),
        ...(numero(p.tag['BlackElo']) ? { b: numero(p.tag['BlackElo']) } : {}),
      },
      troppoCorta: p.moves.length < GAME_ANALYSIS.minPlies,
    });
  }
  return esito;
}
