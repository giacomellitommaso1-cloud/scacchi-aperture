// Controllo INDIPENDENTE degli effetti di una mossa (V1-075, Regola n.1). Non usa `effettiDellaMossa`, `verifyFact`,
// `attacchiDifese` né i modelli di frase: le regole sono riscritte qui sulla scacchiera (chess.js serve solo a leggere la
// posizione e a giocare la mossa). Controlla i fatti `effetto` e le frasi che li citano:
//  - ogni fatto è vero secondo le regole qui sotto;
//  - le case, i pezzi e il colore scritti nella frase sono quelli dei fatti citati;
//  - le parole «scacco», «inchioda», «arrocco», «presa», «linea», «difesa», «centro» hanno un fatto del tipo giusto;
//  - dal modello 8, la preposizione davanti alle percentuali è quella giusta (nell'8%, nel 24%).
import { Chess } from 'chess.js';

type Lato = 'w' | 'b';
interface Pezzo { t: string; c: Lato }
type Scacchiera = Map<string, Pezzo>;

export interface FattoLetto { type?: string; [k: string]: unknown }
export interface SpiegazioneLetta { pos?: string; move?: string; base?: string; deep?: string; template?: string; facts?: FattoLetto[] }

const VAL: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const NOMI: Record<string, string> = { pedone: 'p', pedoni: 'p', cavallo: 'n', cavalli: 'n', alfiere: 'b', alfieri: 'b', torre: 'r', torri: 'r', donna: 'q', re: 'k' };
const CENTRO = ['d4', 'd5', 'e4', 'e5'];
const opposto = (c: Lato): Lato => (c === 'w' ? 'b' : 'w');
const col = (s: string): number => s.charCodeAt(0) - 97;
const riga = (s: string): number => Number(s[1]) - 1;
const nome = (x: number, y: number): string => `${'abcdefgh'[x]}${y + 1}`;

/** Il pezzo in `da` batte la casa `a` (geometria e pezzi in mezzo; non guarda il proprio re). */
function batte(s: Scacchiera, da: string, a: string): boolean {
  const p = s.get(da);
  if (!p || da === a) return false;
  const dx = col(a) - col(da), dy = riga(a) - riga(da);
  if (p.t === 'p') return Math.abs(dx) === 1 && dy === (p.c === 'w' ? 1 : -1);
  if (p.t === 'n') return Math.abs(dx * dy) === 2;
  if (p.t === 'k') return Math.max(Math.abs(dx), Math.abs(dy)) === 1;
  const dritta = dx === 0 || dy === 0, diagonale = Math.abs(dx) === Math.abs(dy);
  if (!((p.t !== 'b' && dritta) || (p.t !== 'r' && diagonale))) return false;
  return tra(da, a).every((q) => !s.has(q));
}
/** Case strettamente tra due case allineate. */
function tra(a: string, b: string): string[] {
  const dx = col(b) - col(a), dy = riga(b) - riga(a);
  if (!(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return [];
  const n = Math.max(Math.abs(dx), Math.abs(dy));
  return Array.from({ length: Math.max(n - 1, 0) }, (_, i) => nome(col(a) + Math.sign(dx) * (i + 1), riga(a) + Math.sign(dy) * (i + 1)));
}
const chiBatte = (s: Scacchiera, casa: string, c: Lato): string[] => [...s].filter(([q, p]) => p.c === c && batte(s, q, casa)).map(([q]) => q);
const re = (s: Scacchiera, c: Lato): string => [...s].find(([, p]) => p.t === 'k' && p.c === c)![0];
const sottoScacco = (s: Scacchiera, c: Lato): boolean => chiBatte(s, re(s, c), opposto(c)).length > 0;
function sposta(s: Scacchiera, da: string, a: string): Scacchiera {
  const n = new Map(s);
  n.set(a, n.get(da)!);
  n.delete(da);
  return n;
}
/** Catture legali della casa da parte di `c` (il proprio re non resta attaccato). */
const catture = (s: Scacchiera, casa: string, c: Lato): string[] => chiBatte(s, casa, c).filter((da) => !sottoScacco(sposta(s, da, casa), c));
/** Vero se c'è una cattura dopo la quale il proprietario non può riprendere. */
function senzaRicattura(s: Scacchiera, casa: string): boolean {
  const p = s.get(casa)!;
  return catture(s, casa, opposto(p.c)).some((da) => catture(sposta(s, da, casa), casa, p.c).length === 0);
}
function sicuro(s: Scacchiera, casa: string): boolean {
  const p = s.get(casa)!;
  const x = catture(s, casa, opposto(p.c));
  return x.length === 0 || (!senzaRicattura(s, casa) && x.every((q) => VAL[s.get(q)!.t]! >= VAL[p.t]!));
}
/** `da` difende la casa (occupata da un proprio pezzo): se lì ci fosse un avversario, potrebbe catturarlo. */
function difende(s: Scacchiera, da: string, casa: string): boolean {
  const p = s.get(da), o = s.get(casa);
  if (!p || !o || o.c !== p.c) return false;
  const h = new Map(s);
  h.set(casa, { t: 'n', c: opposto(p.c) });
  return catture(h, casa, p.c).includes(da);
}
function inchioda(s: Scacchiera, da: string, su: string, dietro: string): boolean {
  const a = s.get(da), x = s.get(su), y = s.get(dietro);
  if (!a || !x || !y || x.c === a.c || y.c !== x.c || !['b', 'r', 'q'].includes(a.t)) return false;
  const senza = new Map(s);
  senza.delete(su);
  if (!tra(da, dietro).includes(su) || batte(s, da, dietro) || !batte(senza, da, dietro)) return false;
  if (y.t === 'k') return x.t !== 'p' && x.t !== 'k';
  return y.t === 'q' && a.t !== 'q' && ['n', 'b', 'r'].includes(x.t);
}
/** Perché dopo `da`x`casa` non si riprende: la presa dà scacco, oppure l'unico difensore è il re e la casa resta battuta. */
function motivoRipresa(s: Scacchiera, da: string, casa: string): string {
  const c = s.get(casa)!.c;
  const dopo = sposta(s, da, casa);
  if (!sottoScacco(s, c) && sottoScacco(dopo, c)) return 'scacco';
  const difensori = chiBatte(s, casa, c);
  return difensori.length > 0 && difensori.every((q) => s.get(q)!.t === 'k') && chiBatte(dopo, casa, opposto(c)).length > 0 ? 'solo-re' : '';
}
/** Presa legale, non en passant, dopo la quale il proprietario non riprende. */
const presaSecca = (s: Scacchiera, casa: string, da: string): boolean => {
  const p = s.get(casa)!;
  return catture(s, casa, opposto(p.c)).includes(da) && catture(sposta(s, da, casa), casa, p.c).length === 0;
};

/** I fatti `statico` che dicono «senza difensori» o «non si può riprendere», riscritti a parte. */
export function controllaDifesa(f: FattoLetto): string | undefined {
  const kind = String(f['kind']);
  if (f.type !== 'statico' || (kind !== 'indifeso' && kind !== 'non-ripreso')) return undefined;
  const p = (f['params'] ?? {}) as Record<string, string>;
  const casa = p['casa']!;
  let s: Scacchiera;
  try {
    const g = new Chess(`${String(f['pos'])} 0 1`);
    s = new Map(g.board().flat().flatMap((q) => (q ? [[q.square as string, { t: q.type as string, c: q.color as Lato }] as const] : [])));
  } catch {
    return `statico "${kind}": posizione non valida`;
  }
  const o = s.get(casa);
  if (!o) return `statico "${kind}": nessun pezzo in ${casa}`;
  const difensori = chiBatte(s, casa, o.c);
  if (kind === 'indifeso') {
    return difensori.length === 0 && chiBatte(s, casa, opposto(o.c)).some((da) => presaSecca(s, casa, da)) ? undefined : `statico "indifeso" non vero: ${casa} è protetta o non si può prendere`;
  }
  const da = p['da']!;
  return difensori.length > 0 && presaSecca(s, casa, da) && motivoRipresa(s, da, casa) === p['motivo'] ? undefined : `statico "non-ripreso" non vero per ${da} su ${casa}`;
}

const materiale = (s: Scacchiera, c: Lato): number => [...s.values()].reduce((n, p) => n + (p.t === 'k' ? 0 : VAL[p.t]! * (p.c === c ? 1 : -1)), 0);

interface Mossa { P: Scacchiera; Q: Scacchiera; a: string; b: string; io: Lato; pezzo: string; dopo: string; presa: string | undefined; fenP: string; fenQ: string }
function leggi(pos: string, uci: string): Mossa | undefined {
  try {
    const g = new Chess(`${pos} 0 1`);
    const scacchiera = (): Scacchiera => new Map(g.board().flat().flatMap((q) => (q ? [[q.square as string, { t: q.type as string, c: q.color as Lato }] as const] : [])));
    const P = scacchiera();
    const fenP = g.fen();
    const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    return { P, Q: scacchiera(), a: m.from, b: m.to, io: m.color as Lato, pezzo: m.piece, dopo: m.promotion ?? m.piece, presa: m.captured, fenP, fenQ: g.fen() };
  } catch {
    return undefined;
  }
}

/** Materiale per `c` quando chi muove ha finito di prendere (o si è fermato): scritto a parte da `saldoQuiete`. Sotto scacco: tutte le risposte. */
function scambiFiniti(fen: string, c: Lato): number {
  const g = new Chess(fen);
  const conto = (lato: Lato): number => g.board().flat().reduce((n, q) => n + (q && q.type !== 'k' ? VAL[q.type]! * (q.color === lato ? 1 : -1) : 0), 0);
  const cerca = (resta: number, alfa: number, beta: number): number => {
    const scacco = g.inCheck();
    const fermo = conto(g.turn() as Lato);
    if (resta === 0) return fermo;
    let meglio = scacco ? -Infinity : fermo;
    if (meglio >= beta) return meglio;
    const mosse = g.moves({ verbose: true }).filter((x) => scacco || x.captured !== undefined || x.promotion !== undefined);
    if (mosse.length === 0) return scacco ? -1000 : fermo;
    for (const x of mosse) {
      g.move(x);
      const v = -cerca(resta - 1, -beta, -Math.max(alfa, meglio));
      g.undo();
      meglio = Math.max(meglio, v);
      if (meglio >= beta) break;
    }
    return meglio;
  };
  const v = cerca(8, -Infinity, Infinity);
  return g.turn() === c ? v : -v;
}

/** Il fatto `effetto` è vero? Restituisce il motivo del rifiuto, o `undefined`. */
export function controllaEffetto(f: FattoLetto): string | undefined {
  const uci = String(f['uci']), kind = String(f['kind']);
  const p = (f['params'] ?? {}) as Record<string, string>;
  const m = leggi(String(f['pos']), uci);
  if (!m) return `effetto "${kind}": la mossa ${uci} non si può giocare`;
  const { P, Q, a, b, io, pezzo, dopo, presa } = m;
  const no = `effetto "${kind}" non vero per la mossa ${uci}`;
  const se = (ok: boolean): string | undefined => (ok ? undefined : no);
  const tipo = (s: Scacchiera, q: string | undefined, t: string | undefined): boolean => q !== undefined && s.get(q)?.t === t;
  const arrocco = pezzo === 'k' && Math.abs(col(a) - col(b)) === 2;
  switch (kind) {
    case 'doppio-attacco': {
      if (p['da'] !== b || p['con'] !== dopo || dopo === 'k' || !sicuro(Q, b)) return no;
      const chi = chiBatte(Q, re(Q, opposto(io)), io);
      if (p['scacco'] === 'si' ? !(chi.includes(p['chi']!) && tipo(Q, p['chi'], p['chiPezzo']) && p['casa2'] === '') : !(chi.length === 0 && p['chi'] === '' && p['chiPezzo'] === '' && p['casa2'] !== '' && p['casa2'] !== p['casa1'])) return no;
      return se((p['scacco'] === 'si' ? ['1'] : ['1', '2']).every((n) => {
        const casa = p[`casa${n}`]!;
        const o = Q.get(casa);
        if (!o || o.c === io || o.t === 'k' || o.t !== p[`pezzo${n}`]) return false;
        if (!catture(Q, casa, io).includes(b) || (P.has(casa) && catture(P, casa, io).includes(a))) return false;
        const difensori = chiBatte(Q, casa, opposto(io)).length;
        return p[`perche${n}`] === 'senza-difesa' ? difensori === 0 : p[`perche${n}`] === 'vale-di-piu' && difensori > 0 && VAL[o.t]! > VAL[dopo]!;
      }));
    }
    case 'scacco':
      return se(tipo(Q, p['da'], p['pezzo']) && Q.get(p['da']!)!.c === io && batte(Q, p['da']!, re(Q, opposto(io))));
    case 'para-scacco': {
      const chi = chiBatte(P, re(P, io), opposto(io));
      if (chi.length === 0 || sottoScacco(Q, io) || p['pezzo'] !== pezzo || p['a'] !== b) return no;
      const modo = p['modo'];
      return se(modo === 're' ? pezzo === 'k' && !presa : modo === 're-prende' ? pezzo === 'k' && !!presa : modo === 'prende' ? pezzo !== 'k' && chi.includes(b) : modo === 'in-mezzo' && pezzo !== 'k' && !presa);
    }
    case 'arrocco': {
      const corto = col(b) > col(a);
      return se(arrocco && p['lato'] === (corto ? 'corto' : 'lungo') && p['re'] === b && p['torre'] === `${corto ? 'f' : 'd'}${b[1]}` && tipo(Q, p['torre'], 'r'));
    }
    case 'cattura': {
      const casa = p['casa'];
      if (!presa || !casa || !tipo(P, casa, p['preso']) || P.get(casa)!.c === io || p['preso'] !== presa || p['pezzo'] !== pezzo) return no;
      const riprende = catture(Q, b, opposto(io)).length > 0 ? 'si' : 'no';
      const conto = materiale(P, io) < 0 && materiale(Q, io) === 0 && (riprende === 'no' || scambiFiniti(m.fenQ, io) === 0) ? 'uguale' : '';
      return se(p['riprende'] === riprende && p['conto'] === conto);
    }
    case 'mette-in-salvo': {
      const chi = p['attaccante']!;
      const x = catture(P, a, opposto(io));
      if (p['pezzo'] !== pezzo || p['da'] !== a || p['a'] !== b || !x.includes(chi) || !tipo(P, chi, p['con'])) return no;
      const conviene = VAL[P.get(chi)!.t]! < VAL[pezzo]! || senzaRicattura(P, a);
      return se(conviene && chi !== b && sicuro(Q, b) && catture(Q, b, opposto(io)).length <= chiBatte(Q, b, io).length);
    }
    case 'difende': {
      const casa = p['casa']!;
      const o = Q.get(casa);
      if (p['da'] !== b || p['con'] !== dopo || !o || o.c !== io || o.t === 'k' || o.t !== p['pezzo'] || casa === b) return no;
      if (!difende(Q, b, casa) || difende(P, a, casa)) return no;
      const x = catture(Q, casa, opposto(io));
      if (p['stato'] === 'attaccato') {
        return se(x.includes(p['attaccante']!) && tipo(Q, p['attaccante'], p['chi']) && x.every((q) => VAL[Q.get(q)!.t]! >= VAL[o.t]!)
          && x.every((q) => catture(sposta(Q, q, casa), casa, io).includes(b)) && chiBatte(P, casa, io).length <= x.length);
      }
      return se(p['stato'] === 'scoperto' && x.length === 0 && P.get(casa)?.c === io && chiBatte(P, casa, io).length === 0);
    }
    case 'attacca': {
      const casa = p['casa']!;
      const o = Q.get(casa);
      if (p['da'] !== b || p['con'] !== dopo || !o || o.c === io || o.t === 'k' || o.t !== p['pezzo']) return no;
      if (!catture(Q, casa, io).includes(b) || (P.has(casa) && catture(P, casa, io).includes(a)) || !sicuro(Q, b)) return no;
      if (p['perche'] === 'vale-di-piu') return se(VAL[o.t]! > VAL[dopo]!);
      if (p['perche'] !== 'senza-difesa' || catture(sposta(Q, b, casa), casa, opposto(io)).length !== 0) return no;
      const difensori = chiBatte(Q, casa, opposto(io));
      if (p['difensori'] === 'nessuno') return se(difensori.length === 0 && p['motivo'] === '');
      return se(p['difensori'] === 'non-ripresa' && difensori.length > 0 && motivoRipresa(Q, b, casa) === p['motivo']);
    }
    case 'inchioda':
      return se(p['da'] === b && p['con'] === dopo && tipo(Q, p['su'], p['pezzo']) && tipo(Q, p['dietro'], p['contro']) && sicuro(Q, b)
        && inchioda(Q, b, p['su']!, p['dietro']!) && !inchioda(P, a, p['su']!, p['dietro']!));
    case 'sfida-centro': {
      const casa = p['casa']!;
      return se(dopo === 'p' && p['da'] === b && CENTRO.includes(casa) && Q.get(casa)?.t === 'p' && Q.get(casa)!.c !== io && batte(Q, b, casa));
    }
    case 'occupa-centro':
      return se(p['casa'] === b && p['pezzo'] === dopo && CENTRO.includes(b) && !CENTRO.includes(a));
    case 'sviluppa': {
      const r = io === 'w' ? '1' : '8';
      const sue = pezzo === 'n' ? [`b${r}`, `g${r}`] : pezzo === 'b' ? [`c${r}`, `f${r}`] : [];
      return se(p['pezzo'] === pezzo && p['da'] === a && p['a'] === b && sue.includes(a) && ![`b${r}`, `c${r}`, `f${r}`, `g${r}`].includes(b));
    }
    case 'controlla-centro': {
      const cases = (p['case'] ?? '').split(' ');
      if (p['da'] !== b || p['pezzo'] !== dopo || dopo === 'k' || !sicuro(Q, b)) return no;
      const senza = new Map(Q);
      senza.delete(b);
      if (chiBatte(senza, re(Q, io), opposto(io)).length > chiBatte(Q, re(Q, io), opposto(io)).length) return `${no}: il pezzo è inchiodato`;
      return se(cases.every((c) => CENTRO.includes(c) && Q.get(c)?.c !== io && batte(Q, b, c) && !batte(P, a, c)));
    }
    case 'apre':
      return se((p['pezzi'] ?? '').split(' ').every((v) => {
        const t = v[0]!, q = v.slice(1);
        if ((t !== 'b' && t !== 'q') || q === b || !tipo(Q, q, t) || Q.get(q)!.c !== io || !tipo(P, q, t)) return false;
        const dx = Math.sign(col(a) - col(q)), dy = Math.sign(riga(a) - riga(q));
        if (!tra(q, a).every((c) => !P.has(c)) || !batte(P, q, a)) return false;
        const lungo = (s: Scacchiera): number => {
          let n = 0;
          for (let x = col(q) + dx, y = riga(q) + dy; x >= 0 && x < 8 && y >= 0 && y < 8; x += dx, y += dy) {
            const o = s.get(nome(x, y));
            if (o) return n + (o.c === io ? 0 : 1);
            n++;
          }
          return n;
        };
        // In tutto il pezzo deve raggiungere più case: contate una per una, vuote o con un avversario.
        const portata = (s: Scacchiera): number => Array.from({ length: 64 }, (_, i) => nome(i % 8, Math.floor(i / 8)))
          .filter((c) => s.get(c)?.c !== io && batte(s, q, c)).length;
        return lungo(Q) - lungo(P) >= 2 && portata(Q) > portata(P);
      }));
    case 'perde-arrocco': {
      const diritti = (fen: string): string[] => ['K', 'Q'].filter((x) => fen.split(' ')[2]!.includes(io === 'w' ? x : x.toLowerCase()));
      const persi = diritti(m.fenP).filter((x) => !diritti(m.fenQ).includes(x)).map((x) => (x === 'K' ? 'corto' : 'lungo'));
      return se(!arrocco && p['pezzo'] === pezzo && persi.length > 0 && p['lato'] === (persi.length === 2 ? 'entrambi' : persi[0]));
    }
    case 'libera-arrocco': {
      const corto = p['lato'] === 'corto';
      const r = io === 'w' ? '1' : '8';
      const lettera = io === 'w' ? (corto ? 'K' : 'Q') : corto ? 'k' : 'q';
      const tre = (corto ? 'fg' : 'bcd').split('').map((x) => `${x}${r}`);
      const passa = (corto ? 'efg' : 'edc').split('').map((x) => `${x}${r}`);
      return se(m.fenQ.split(' ')[2]!.includes(lettera) && tipo(Q, `e${r}`, 'k') && tre.includes(a) && tre.every((c) => !Q.has(c)) && passa.every((c) => chiBatte(Q, c, opposto(io)).length === 0));
    }
    case 'controlla-casa': {
      const casa = p['casa']!, chi = p['chi']!;
      if (dopo !== 'p' || presa || p['da'] !== b || Q.has(casa) || chiBatte(P, casa, io).length > 0 || !batte(Q, b, casa)) return no;
      if (!['n', 'b'].includes(p['pezzo']!) || !tipo(Q, chi, p['pezzo']) || Q.get(chi)!.c === io || !batte(Q, chi, casa)) return no;
      const li = sposta(Q, chi, casa);
      return se(!sottoScacco(li, opposto(io)) && catture(li, casa, io).includes(b));
    }
    case 'colonna': {
      const file = p['colonna']!;
      const pedoni = [...Q].filter(([q, x]) => x.t === 'p' && q[0] === file);
      return se(pezzo === 'r' && !arrocco && p['casa'] === b && file === b[0] && a[0] !== b[0] && pedoni.every(([, x]) => x.c !== io)
        && p['tipo'] === (pedoni.length === 0 ? 'aperta' : 'semiaperta') && sicuro(Q, b));
    }
    case 'collega-torri': {
      const r = io === 'w' ? '1' : '8';
      const collegate = (s: Scacchiera): boolean => {
        const t = [...'abcdefgh'].map((x) => `${x}${r}`).filter((q) => s.get(q)?.t === 'r' && s.get(q)!.c === io);
        return t.some((q, i) => i + 1 < t.length && tra(q, t[i + 1]!).every((c) => !s.has(c)));
      };
      return se(!collegate(P) && collegate(Q));
    }
    default:
      return `effetto di tipo sconosciuto: ${kind}`;
  }
}

const CENTRALI = ['sfida-centro', 'occupa-centro', 'controlla-centro'];
/** Parola nel testo → tipi di effetto (o di fatto) che la possono sostenere. */
const PAROLE: [RegExp, string[]][] = [
  [/scacco/i, ['doppio-attacco', 'scacco', 'para-scacco', 'inchioda']],
  [/inchioda/i, ['inchioda']],
  [/arrocc/i, ['arrocco', 'libera-arrocco', 'perde-arrocco', 'statico']],
  [/\bprende\b|\bpresa\b|prendendo|riprendere/i, ['cattura', 'para-scacco', 'controlla-casa']],
  [/apre la strada|apre la linea|più spazio|la linea davanti|la strada all(?:'|a )/i, ['apre', 'libera-arrocco']],
  [/\bdifende\b|riceve la difesa|\bprotegge\b/i, ['difende', 'statico']],
  [/sfida|contesta/i, ['sfida-centro']],
  [/\bcentro\b/i, [...CENTRALI, 'arrocco', 'statico']],
  [/collegate|a vicenda/i, ['collega-torri']],
  [/\bcolonna\b/i, ['colonna']],
];
const PREPOSIZIONE = /(?:\bnel|\bal|\bdal|\bdel|\bil) (?:0|1|8|11|8\d)(?:,\d+)?%|(?:nell|all|dall|dell|\bl)'(?!(?:1|8|11|8\d)(?:,\d+)?%)\d+(?:,\d+)?%|(?:nello|allo|dallo|dello|\blo) (?!0(?:,\d+)?%)\d+(?:,\d+)?%/i;

/** Controlla una spiegazione: fatti `effetto`, frasi che li citano e preposizioni. Lista vuota = a posto. */
export function controllaEffetti(x: SpiegazioneLetta): string[] {
  const motivi = new Set<string>();
  const fatti = Array.isArray(x.facts) ? x.facts : [];
  for (const f of fatti) {
    const r = f.type === 'effetto' ? controllaEffetto(f) : controllaDifesa(f);
    if (r) motivi.add(r);
  }
  const versione = Number(/@(\d+)$/.exec(x.template ?? '')?.[1] ?? 0);
  for (const testo of [x.base, x.deep]) {
    if (typeof testo !== 'string') continue;
    for (const frase of testo.split(/(?<=\.)\s+(?=[A-ZÀ-Ý])/)) {
      const citati = [...frase.matchAll(/\[\[f:(\d+)\]\]/g)].map((n) => fatti[Number(n[1]) - 1]).filter((f): f is FattoLetto => f !== undefined);
      const pulita = frase.replace(/\[\[[^\]]*\]\]/g, ' ');
      if (versione >= 8 && PREPOSIZIONE.test(pulita)) motivi.add(`preposizione sbagliata davanti alla percentuale: "${pulita.trim()}"`);
      if (versione < 8) continue;
      const tipi = new Set(citati.map((f) => (f.type === 'effetto' ? String(f['kind']) : String(f.type))));
      // La definizione di un principio e le frasi di altri fatti (nomi, metriche) hanno parole proprie.
      // «Nessun pezzo protegge» e «non può essere ripreso» vogliono il fatto che lo dice, ognuno il suo.
      const par = (f: FattoLetto): Record<string, string> => (f['params'] ?? {}) as Record<string, string>;
      const doppioSenza = (f: FattoLetto): boolean => f.type === 'effetto' && f['kind'] === 'doppio-attacco' && (par(f)['perche1'] === 'senza-difesa' || par(f)['perche2'] === 'senza-difesa');
      const nessuno = citati.some((f) => doppioSenza(f) || (f.type === 'statico' && f['kind'] === 'indifeso') || (f.type === 'effetto' && f['kind'] === 'attacca' && par(f)['difensori'] === 'nessuno') || (f.type === 'effetto' && f['kind'] === 'difende' && par(f)['stato'] === 'scoperto'));
      const nonRipreso = citati.some((f) => (f.type === 'statico' && f['kind'] === 'non-ripreso') || (f.type === 'effetto' && f['kind'] === 'attacca' && par(f)['difensori'] === 'non-ripresa') || (f.type === 'effetto' && f['kind'] === 'cattura' && par(f)['riprende'] === 'no'));
      if (/nessun pezzo (?:protegge|proteggeva)|\bindifes[oa]\b|senza protezione/i.test(pulita) && !nessuno) motivi.add(`"senza difensori" senza un fatto che lo provi: "${pulita.trim()}"`);
      if (/non (?:può essere ripres|si può riprendere)/i.test(pulita) && !nonRipreso) motivi.add(`"non si può riprendere" senza un fatto che lo provi: "${pulita.trim()}"`);
      // Una linea si apre perché il pezzo lascia la sua casa: la frase lo dice e non usa «da lì».
      const apre = citati.find((f) => f.type === 'effetto' && f['kind'] === 'apre');
      if (apre && /apre la strada|più spazio|la linea davanti/i.test(pulita)) {
        const a = String(apre['uci']).slice(0, 2);
        if (!pulita.includes(`Lasciando ${a}`) && !pulita.includes(`lasciando ${a}`) && !pulita.includes(`La casa ${a} si libera`)) motivi.add(`linea aperta senza dire che il pezzo lascia ${a}`);
        if (/da lì/i.test(pulita)) motivi.add('«da lì» in una frase sulla linea aperta');
      }
      if (citati.filter((f) => f.type === 'effetto').length > 2) motivi.add('più di due effetti nella stessa frase');
      if (!tipi.has('nome') && !tipi.has('metrica')) {
        // «che nessun pezzo protegge» è la condizione di un attacco a un pezzo senza difesa: la sostiene solo quel fatto.
        const senzaDifesa = citati.some((f) => doppioSenza(f)) || citati.some((f) => f.type === 'effetto' && f['kind'] === 'attacca' && par(f)['perche'] === 'senza-difesa');
        // Le formule di «senza difensori» e «non si può riprendere» sono già controllate qui sopra: non si rileggono parola per parola.
        let daLeggere = senzaDifesa ? pulita.replace(/che nessun pezzo protegge/g, ' ') : pulita;
        if (nonRipreso) {
          daLeggere = daLeggere.replace(/che, una volta pres[oa], non può essere ripres[oa]|Se [^,]+ viene pres[oa], non si può riprendere|, una volta pres[oa], non si può riprendere|perché la presa darebbe scacco|a proteggerl[oa] c'è solo il re, che lì non può riprendere|c'è solo il re a proteggerlo, e lì non può riprendere|senza che si possa riprendere/g, ' ');
        }
        for (const [parola, ammessi] of PAROLE) {
          if (parola.test(daLeggere) && !ammessi.some((t) => tipi.has(t)) && !/principi dell'apertura/.test(pulita)) motivi.add(`parola "${parola.exec(daLeggere)![0]}" senza un fatto che la sostenga`);
        }
      }
      const effetti = citati.filter((f) => f.type === 'effetto');
      if (effetti.length === 0 || /principi dell'apertura/.test(pulita)) continue;
      // Case, pezzi e colore della frase devono venire dai fatti citati.
      const case_ = new Set<string>();
      const pezzi = new Set<string>(['k']);
      const colori = new Set<string>();
      const scacchiere: Scacchiera[] = [];
      for (const f of effetti) {
        const p = (f['params'] ?? {}) as Record<string, string>;
        const m = leggi(String(f['pos']), String(f['uci']));
        if (!m) continue;
        scacchiere.push(m.P, m.Q);
        case_.add(m.a).add(m.b);
        pezzi.add(m.pezzo).add(m.dopo);
        colori.add(m.io === 'w' ? 'Bianco' : 'Nero');
        for (const v of Object.values(p)) for (const s of v.match(/[a-h][1-8]/g) ?? []) case_.add(s);
        for (const k of ['pezzo', 'preso', 'con', 'chi', 'contro', 'pezzo1', 'pezzo2', 'chiPezzo']) if (/^[pnbrqk]$/.test(p[k] ?? '')) pezzi.add(p[k]!);
        for (const v of (p['pezzi'] ?? '').split(' ')) if (v) pezzi.add(v[0]!);
        if (f['kind'] === 'colonna') pezzi.add('p').add('r');
        if (f['kind'] === 'arrocco' || f['kind'] === 'libera-arrocco') pezzi.add('r');
        if (f['kind'] === 'collega-torri') pezzi.add('r');
      }
      // Le frasi «La risposta migliore è ..., che ...» citano anche il fatto `migliore`: stessa posizione degli effetti.
      const sole = pulita.replace(/parte d(?:el re|ella donna)/g, ' ');
      for (const s of sole.match(/(?<![\p{L}\p{N}])[a-h][1-8](?![\p{L}\p{N}])/gu) ?? []) if (!case_.has(s)) motivi.add(`casa ${s} scritta nella frase ma assente dai fatti`);
      for (const w of sole.toLowerCase().match(/\p{L}+/gu) ?? []) {
        const t = Object.hasOwn(NOMI, w) ? NOMI[w]! : undefined;
        if (t && !pezzi.has(t)) motivi.add(`pezzo "${w}" scritto nella frase ma assente dai fatti`);
      }
      for (const m of sole.matchAll(/\b(pedone|cavallo|alfiere|torre|donna) in ([a-h][1-8])(?![\p{L}\p{N}])/giu)) {
        const t = NOMI[m[1]!.toLowerCase()]!;
        if (!scacchiere.some((s) => s.get(m[2]!)?.t === t)) motivi.add(`in ${m[2]} non c'è ${m[1]}`);
      }
      for (const c of sole.match(/\b(?:Bianco|Nero)\b/g) ?? []) if (!colori.has(c)) motivi.add(`colore "${c}" diverso da chi muove`);
    }
  }
  return [...motivi];
}
