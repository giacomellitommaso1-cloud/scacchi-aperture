// Campione di «Indovina l'Elo» (SPEC_HUB 4.2): lettura delle partite PGN dell'archivio di Lichess, filtri, scelta ripetibile per fascia,
// forma pubblicata (solo mosse, due rating e risultato: nessun nome, link o identificativo dell'archivio).
import { createHash } from 'node:crypto';
import { Chess } from 'chess.js';
import { ELO } from '../../src/core/params';

export type Risultato = '1-0' | '0-1' | '1/2-1/2';

/** Partita come sta nel file pubblicato. `id` è ricavato dal contenuto (non è l'identificativo di Lichess). */
export interface PartitaElo {
  id: string;
  w: number;
  b: number;
  r: Risultato;
  /** Mosse in notazione UCI, separate da spazio. */
  uci: string;
}
export interface FileElo {
  formatVersion: number;
  src: string;
  cadenza: string;
  mese: string;
  partite: PartitaElo[];
}

/** Partita che ha passato i filtri. `giocatori` sono impronte, usate solo in memoria per non ripetere una persona. */
export interface Candidata {
  priorita: string;
  fascia: number;
  w: number;
  b: number;
  r: Risultato;
  san: string[];
  giocatori: [string, string];
  /** Per il controllo delle scorciatoie, non pubblicati. */
  giorno: string;
  eco: string;
  aTempo: boolean;
}

/** Motivi di scarto, nell'ordine in cui i filtri si applicano. */
export const MOTIVI = [
  'non-rapid', 'non-standard', 'bot', 'senza-rating', 'differenza', 'variazione', 'risultato', 'fine', 'lunghezza', 'lasciata', 'illegale',
] as const;
export type Motivo = (typeof MOTIVI)[number];

export const FILTRI: readonly string[] = [
  'solo partite classificate di cadenza rapid, posizione iniziale normale',
  'nessun giocatore con titolo BOT',
  `rating presenti e distanti al massimo ${ELO.differenzaMax}`,
  `variazione di rating di ciascuno al massimo ${ELO.variazioneMax} in valore assoluto (presente)`,
  'risultato deciso (1-0, 0-1, patta)',
  'fine normale o per tempo (niente abbandonate o interrotte dal sito)',
  `da ${ELO.mosseMin} a ${ELO.mosseMax} mosse`,
  `fine per tempo: chi doveva muovere aveva al massimo ${ELO.tempoResiduoMaxS} s alla sua ultima mossa`,
  'mosse legali secondo chess.js, matto e stallo coerenti con il risultato',
  'al massimo una partita per giocatore nel campione',
];

const impronta = (s: string): string => createHash('sha256').update(s).digest('hex');

/** Numero di fasce: sotto la prima soglia, poi una per soglia. */
export const NUMERO_FASCE = ELO.fasceDa.length + 1;
export const fasciaDi = (media: number): number => ELO.fasceDa.filter((s) => media >= s).length;
export const nomeFascia = (i: number): string =>
  i === 0 ? `sotto ${ELO.fasceDa[0]}` : i === NUMERO_FASCE - 1 ? `da ${ELO.fasceDa[i - 1]}` : `${ELO.fasceDa[i - 1]}-${ELO.fasceDa[i]! - 1}`;

/**
 * Partite intere di un testo PGN che può cominciare e finire a metà partita: il primo pezzo (se non comincia con `[Event `) e l'ultimo
 * (che non si sa se sia finito) si scartano.
 */
export function partiteIntere(testo: string): string[] {
  const parti = testo.split(/\n(?=\[Event )/);
  if (!parti[0]!.startsWith('[Event ')) parti.shift();
  parti.pop();
  return parti;
}

/** Intestazioni, mosse SAN (senza annotazioni) e orologi in secondi dopo ogni mossa (`null` se manca). */
export function leggiPartita(testo: string): { h: Map<string, string>; san: string[]; orologi: (number | null)[] } {
  const h = new Map<string, string>();
  let corpo = '';
  for (const riga of testo.split('\n')) {
    const m = /^\[(\w+) "(.*)"\]\s*$/.exec(riga);
    if (m) h.set(m[1]!, m[2]!);
    else corpo += `${riga} `;
  }
  const san: string[] = [];
  const orologi: (number | null)[] = [];
  for (const [pezzo, commento] of corpo.matchAll(/\{([^}]*)\}|[^\s{}]+/g)) {
    if (commento !== undefined) {
      const c = /\[%clk (\d+):(\d\d):(\d\d)\]/.exec(commento);
      if (c && san.length > 0) orologi[san.length - 1] = Number(c[1]) * 3600 + Number(c[2]) * 60 + Number(c[3]);
    } else if (!/^(\d+\.+|1-0|0-1|1\/2-1\/2|\*|\$\d+)$/.test(pezzo)) {
      san.push(pezzo.replace(/[?!]+$/, ''));
      orologi.push(null);
    }
  }
  return { h, san, orologi };
}

/** Applica i filtri che non richiedono di rigiocare la partita (la legalità si controlla dopo, con `inUci`). */
export function filtra(testo: string, seme: string = ELO.seme): Candidata | Motivo {
  // Scarto veloce, prima di leggere le mosse (la maggior parte delle partite non è rapid).
  if (!/^\[Event "Rated Rapid /.test(testo)) return 'non-rapid';
  const { h, san, orologi } = leggiPartita(testo);
  if (h.has('FEN') || h.has('SetUp') || (h.get('Variant') ?? 'Standard') !== 'Standard') return 'non-standard';
  if (h.get('WhiteTitle') === 'BOT' || h.get('BlackTitle') === 'BOT') return 'bot';
  const intero = (k: string): number => (/^[+-]?\d+$/.test(h.get(k) ?? '') ? Number(h.get(k)) : NaN);
  const w = intero('WhiteElo');
  const b = intero('BlackElo');
  if (!(w > 0 && b > 0)) return 'senza-rating';
  if (Math.abs(w - b) > ELO.differenzaMax) return 'differenza';
  const dw = Math.abs(intero('WhiteRatingDiff'));
  const db = Math.abs(intero('BlackRatingDiff'));
  if (!(dw <= ELO.variazioneMax && db <= ELO.variazioneMax)) return 'variazione';
  const r = h.get('Result');
  if (r !== '1-0' && r !== '0-1' && r !== '1/2-1/2') return 'risultato';
  const fine = h.get('Termination');
  if (fine !== 'Normal' && fine !== 'Time forfeit') return 'fine';
  const mosse = Math.ceil(san.length / 2);
  if (mosse < ELO.mosseMin || mosse > ELO.mosseMax) return 'lunghezza';
  if (fine === 'Time forfeit') {
    // Chi doveva muovere è chi ha esaurito il tempo (o se n'è andato); il suo ultimo orologio è due semimosse prima della fine.
    const resto = orologi[san.length - 2];
    if (resto === null || resto === undefined || resto > ELO.tempoResiduoMaxS) return 'lasciata';
  }
  return {
    priorita: impronta(`${seme}|${w}|${b}|${r}|${san.join(' ')}`),
    fascia: fasciaDi((w + b) / 2),
    w, b, r, san,
    giocatori: [impronta((h.get('White') ?? '').toLowerCase()).slice(0, 16), impronta((h.get('Black') ?? '').toLowerCase()).slice(0, 16)],
    giorno: h.get('UTCDate') ?? '',
    eco: h.get('ECO') ?? '',
    aTempo: fine === 'Time forfeit',
  };
}

/** Rigioca le mosse con chess.js. `undefined` se una mossa non è legale o il risultato contraddice la posizione finale. */
export function inUci(san: readonly string[], r: Risultato): string[] | undefined {
  const partita = new Chess();
  const uci: string[] = [];
  for (const s of san) {
    try {
      const m = partita.move(s, { strict: false });
      uci.push(`${m.from}${m.to}${m.promotion ?? ''}`);
    } catch {
      return undefined;
    }
  }
  if (partita.isCheckmate() && r !== (partita.turn() === 'w' ? '0-1' : '1-0')) return undefined;
  if (partita.isStalemate() && r !== '1/2-1/2') return undefined;
  return uci;
}

export const idPartita = (p: Omit<PartitaElo, 'id'>): string => impronta(`${p.w}|${p.b}|${p.r}|${p.uci}`).slice(0, 12);

/**
 * Per ogni fascia le `perFascia` candidate con la priorità più bassa (un'impronta col seme: scelta a caso ma ripetibile, che non dipende
 * dall'ordine di lettura), con al massimo una partita per giocatore e senza mosse ripetute. `valida` scarta le illegali.
 */
export function scegli(
  candidate: readonly Candidata[],
  perFascia: number = ELO.perFascia,
): { partite: (PartitaElo & { da: Candidata })[]; illegali: number } {
  const ordinate = [...candidate].sort((a, b) => (a.priorita < b.priorita ? -1 : a.priorita > b.priorita ? 1 : 0));
  const quante = new Array<number>(NUMERO_FASCE).fill(0);
  const giocatori = new Set<string>();
  const viste = new Set<string>();
  const partite: (PartitaElo & { da: Candidata })[] = [];
  let illegali = 0;
  for (const c of ordinate) {
    if (quante[c.fascia]! >= perFascia || c.giocatori.some((g) => giocatori.has(g))) continue;
    const uci = inUci(c.san, c.r);
    if (uci === undefined) {
      illegali++;
      continue;
    }
    const base = { w: c.w, b: c.b, r: c.r, uci: uci.join(' ') };
    if (viste.has(base.uci)) continue;
    viste.add(base.uci);
    c.giocatori.forEach((g) => giocatori.add(g));
    quante[c.fascia]!++;
    partite.push({ id: idPartita(base), ...base, da: c });
  }
  partite.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return { partite, illegali };
}

const estremi = (v: number[]): Record<string, number> => {
  const o = [...v].sort((a, b) => a - b);
  return { minimo: o[0]!, mediana: o[Math.floor(o.length / 2)]!, massimo: o[o.length - 1]! };
};

/** Riassunto di un gruppo di partite, per confrontare il campione con tutte le utilizzabili della stessa fascia. */
export function riassunto(c: readonly Candidata[]): Record<string, number | Record<string, number>> {
  const n = c.length;
  const quota = (f: (x: Candidata) => boolean): number => (n === 0 ? 0 : Math.round((c.filter(f).length / n) * 1000) / 1000);
  const conta = (f: (x: Candidata) => string): Record<string, number> => {
    const m = new Map<string, number>();
    for (const x of c) m.set(f(x), (m.get(f(x)) ?? 0) + 1);
    return Object.fromEntries([...m].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => [k, Math.round((v / n) * 1000) / 1000]));
  };
  return {
    partite: n,
    ...(n === 0 ? {} : { mediaDeiDueRating: estremi(c.map((x) => (x.w + x.b) / 2)) }),
    mosseMedie: n === 0 ? 0 : Math.round((c.reduce((s, x) => s + Math.ceil(x.san.length / 2), 0) / n) * 10) / 10,
    vinceBianco: quota((x) => x.r === '1-0'),
    vinceNero: quota((x) => x.r === '0-1'),
    patta: quota((x) => x.r === '1/2-1/2'),
    finitaPerTempo: quota((x) => x.aTempo),
    matto: quota((x) => x.san[x.san.length - 1]!.endsWith('#')),
    primaMossa: conta((x) => (x.san[0] === 'e4' || x.san[0] === 'd4' ? x.san[0] : 'altra')),
    gruppoEco: conta((x) => x.eco.slice(0, 1) || '?'),
  };
}
