// Effetti di una mossa (V1-075): che cosa CAMBIA con la mossa `uci` giocata dalla posizione P. Solo fatti della scacchiera,
// calcolati con chess.js: mai intenzioni. Funzioni pure. Il generatore li usa per scrivere il «perché», `verifyFact` li
// ricalcola, e `scripts/lib/validate/effetti-indipendente.ts` li ricontrolla con regole riscritte a parte.
//
// Definizioni (a = casa di partenza, b = casa d'arrivo, Q = posizione dopo la mossa; «sicuro» = nessuna cattura legale su b,
// oppure c'è sempre la ricattura e nessun attaccante vale meno; «minacciato» = un attaccante vale meno, o manca la ricattura):
//  doppio-attacco  due minacce insieme: lo scacco più un pezzo (o pedone) attaccato dal pezzo mosso, oppure due attacchi nuovi
//                  del pezzo mosso (sicuro), ciascuno su un pezzo senza difensori o che vale più di lui.
//  scacco          Q è sotto scacco.
//  para-scacco     P è sotto scacco (il modo: il re si sposta, un pezzo si mette in mezzo, si prende il pezzo che dà scacco).
//  arrocco         la mossa è un arrocco.
//  cattura         la mossa prende un pezzo; `riprende` = l'avversario ha una presa legale su b; `conto` = il lato era sotto di
//                  materiale e ora è pari.
//  mette-in-salvo  il pezzo era minacciato in a (da un pezzo che non viene preso) e in b è sicuro, con difensori non meno degli attaccanti.
//  difende         il pezzo mosso difende da b una casa che da a non difendeva: un pezzo attaccato (da attaccanti che non valgono
//                  meno di lui, con la ricattura assicurata, e che prima non aveva più difensori che attaccanti) oppure un pezzo
//                  che nessuno difendeva.
//  attacca         il pezzo mosso (sicuro) attacca da b, e non da a, un pezzo che vale più di lui, o che presa da b non si ricattura
//                  (`difensori`: `nessuno` = nessun pezzo batte la casa; `non-ripresa` = qualcuno la batte ma non può riprendere).
//  inchioda        il pezzo mosso (alfiere, torre o donna, sicuro) tiene un pezzo avversario davanti al re (o alla donna) e prima no.
//  sfida-centro    un pedone mosso attacca un pedone avversario in d4, e4, d5 o e5.
//  occupa-centro   il pezzo arriva in d4, e4, d5 o e5 da fuori.
//  sviluppa        cavallo o alfiere lascia la sua casa iniziale.
//  controlla-centro il pezzo mosso (sicuro, non inchiodato) attacca da b case centrali che da a non attaccava.
//  apre            si allunga di almeno 2 case la linea di un proprio alfiere o della donna che il pezzo in a chiudeva, e in
//                  tutto (su ogni linea) quel pezzo raggiunge più case dopo la mossa che prima.
//  libera-arrocco  si svuota l'ultima casa tra re e torre, il diritto c'è e il re non passa da case attaccate.
//  perde-arrocco   il diritto di arroccare sparisce (mossa di re o torre, non arrocco).
//  controlla-casa  un pedone mosso attacca una casa nuova dove un cavallo o un alfiere avversario può andare: se ci va, il pedone lo prende.
//  colonna         una torre cambia colonna e va su una senza pedoni propri.
//  collega-torri   le torri passano da non collegate a collegate (`miglioraPrincipio`).
import { Chess, type Square } from 'chess.js';
import { attacchiDifese, caricaPosizione, materiale, miglioraPrincipio, positionKey } from '../chess';
import type { Color, Fact } from '../model';
import { difesaDi } from './difesa';
import { saldoQuiete } from './quiete';

export const EFFETTI = [
  'doppio-attacco', 'scacco', 'para-scacco', 'arrocco', 'cattura', 'mette-in-salvo', 'difende', 'attacca', 'inchioda', 'sfida-centro',
  'occupa-centro', 'sviluppa', 'controlla-centro', 'apre', 'libera-arrocco', 'perde-arrocco', 'controlla-casa', 'colonna', 'collega-torri',
] as const;
export type EffettoKind = (typeof EFFETTI)[number];
export type FattoEffetto = Extract<Fact, { type: 'effetto' }>;

const VALORE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const CENTRO: readonly string[] = ['d4', 'd5', 'e4', 'e5'];
const INIZIALI: Record<string, readonly string[]> = { wn: ['b1', 'g1'], wb: ['c1', 'f1'], bn: ['b8', 'g8'], bb: ['c8', 'f8'] };
const LEGGERI: Record<Color, readonly string[]> = { w: ['b1', 'c1', 'f1', 'g1'], b: ['b8', 'c8', 'f8', 'g8'] };
const DRITTE = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const DIAGONALI = [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const;

const altro = (c: Color): Color => (c === 'w' ? 'b' : 'w');
const xy = (s: string): [number, number] => [s.charCodeAt(0) - 97, Number(s[1]) - 1];
const casa = (x: number, y: number): string | undefined => (x >= 0 && x < 8 && y >= 0 && y < 8 ? `${'abcdefgh'[x]}${y + 1}` : undefined);
const pezzoIn = (g: Chess, s: string): { type: string; color: Color } | undefined => g.get(s as Square) as { type: string; color: Color } | undefined;
const direzioni = (t: string): readonly (readonly [number, number])[] => (t === 'b' ? DIAGONALI : t === 'r' ? DRITTE : t === 'q' ? [...DRITTE, ...DIAGONALI] : []);

/** La stessa posizione con il tratto a `c` (senza en passant). */
function conTratto(fen: string, c: Color): Chess {
  const f = fen.split(' ');
  if (f[1] !== c) {
    f[1] = c;
    f[3] = '-';
  }
  return new Chess(f.join(' '), { skipValidation: true });
}

interface Stato {
  attaccanti: string[];
  /** `null` se non determinabile. */
  indifeso: boolean | null;
  ricatture: Record<string, string[]>;
}
type Mappa = Map<string, Stato>;
function mappa(fen: string): Mappa {
  return new Map(attacchiDifese(fen).map((a) => [a.casa, { attaccanti: a.attaccanti, indifeso: a.indifeso, ricatture: a.ricatturePerAttaccante }]));
}
function sicuro(g: Chess, m: Mappa, s: string): boolean {
  const x = m.get(s);
  const p = pezzoIn(g, s);
  if (!x || !p) return false;
  if (x.attaccanti.length === 0) return true;
  return x.indifeso === false && x.attaccanti.every((a) => VALORE[pezzoIn(g, a)!.type]! >= VALORE[p.type]!);
}
function minacciato(g: Chess, m: Mappa, s: string): string | undefined {
  const x = m.get(s);
  const p = pezzoIn(g, s);
  if (!x || !p || x.attaccanti.length === 0) return undefined;
  const meno = [...x.attaccanti].sort((a, b) => VALORE[pezzoIn(g, a)!.type]! - VALORE[pezzoIn(g, b)!.type]! || (a < b ? -1 : 1))[0]!;
  return VALORE[pezzoIn(g, meno)!.type]! < VALORE[p.type]! || x.indifeso === true ? meno : undefined;
}
/** Il pezzo in `da` potrebbe catturare un avversario messo in `t` (quindi difende `t`)? */
function difendeCasa(fen: string, da: string, t: string, c: Color): boolean {
  const g = conTratto(fen, c);
  const occupante = pezzoIn(g, t);
  if (!occupante || occupante.color !== c) return false;
  g.remove(t as Square);
  if (!g.put({ type: 'n', color: altro(c) }, t as Square)) return false;
  try {
    return g.moves({ square: da as Square, verbose: true }).some((m) => m.to === t);
  } catch {
    return false;
  }
}
/** Il pezzo su `s` è inchiodato al proprio re (togliendolo, il re resta attaccato da un pezzo che prima non lo attaccava). */
function inchiodato(fen: string, s: string, c: Color): boolean {
  const g = conTratto(fen, c);
  let re: string | undefined;
  for (const riga of g.board()) for (const q of riga) if (q && q.type === 'k' && q.color === c) re = q.square;
  if (!re || re === s) return false;
  const prima = g.attackers(re as Square, altro(c)).length;
  g.remove(s as Square);
  return g.attackers(re as Square, altro(c)).length > prima;
}
/** Case raggiungibili lungo un raggio dal pezzo in `s` (vuote, più la prima avversaria). */
function raggio(g: Chess, s: string, dx: number, dy: number): string[] {
  const c = pezzoIn(g, s)!.color;
  let [x, y] = xy(s);
  const out: string[] = [];
  for (;;) {
    x += dx;
    y += dy;
    const q = casa(x, y);
    if (!q) return out;
    const p = pezzoIn(g, q);
    if (p) {
      if (p.color !== c) out.push(q);
      return out;
    }
    out.push(q);
  }
}
/** Quante case raggiunge in tutto il pezzo in `s`, su tutte le sue linee. */
const portata = (g: Chess, s: string): number => direzioni(pezzoIn(g, s)!.type).reduce((n, [dx, dy]) => n + raggio(g, s, dx, dy).length, 0);
/** Pezzi avversari che `s` tiene inchiodati: davanti al re o (solo alfiere/torre) alla donna. */
function inchiodature(g: Chess, s: string): { su: string; dietro: string }[] {
  const p = pezzoIn(g, s);
  if (!p) return [];
  const out: { su: string; dietro: string }[] = [];
  for (const [dx, dy] of direzioni(p.type)) {
    let [x, y] = xy(s);
    let primo: string | undefined;
    for (;;) {
      x += dx;
      y += dy;
      const q = casa(x, y);
      if (!q) break;
      const t = pezzoIn(g, q);
      if (!t) continue;
      if (t.color === p.color) break;
      if (!primo) {
        primo = q;
        continue;
      }
      const davanti = pezzoIn(g, primo)!;
      const alRe = t.type === 'k' && davanti.type !== 'p' && davanti.type !== 'k';
      const allaDonna = t.type === 'q' && p.type !== 'q' && ['n', 'b', 'r'].includes(davanti.type);
      // Se il pezzo «inchiodato» può muoversi lungo la stessa linea e prendere chi lo inchioda, non lo si dice.
      const prende = direzioni(davanti.type).some(([a, b]) => a === -dx && b === -dy);
      if ((alRe || allaDonna) && !prende) out.push({ su: primo, dietro: q });
      break;
    }
  }
  return out;
}

const netto = (fen: string, c: Color): number => {
  const m = materiale(fen);
  return c === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
};

/**
 * Tutti gli effetti della mossa, nell'ordine di `EFFETTI` (al massimo uno per tipo). Lista vuota se la mossa non è legale.
 */
export function effettiDellaMossa(posizione: string, uci: string): FattoEffetto[] {
  const chiave = `${posizione}|${uci}`;
  const gia = MEMORIA.get(chiave);
  if (gia) return gia;
  const r = calcola(posizione, uci);
  if (MEMORIA.size >= 500) MEMORIA.clear();
  MEMORIA.set(chiave, r);
  return r;
}

/** Il calcolo è puro: lo stesso risultato si riusa (il generatore e `verifyFact` lo chiedono più volte per la stessa mossa). */
const MEMORIA = new Map<string, FattoEffetto[]>();

function calcola(posizione: string, uci: string): FattoEffetto[] {
  let g0: Chess, g1: Chess;
  let mossa: ReturnType<Chess['move']>;
  try {
    g0 = caricaPosizione(`${posizione} 0 1`);
    g1 = caricaPosizione(`${posizione} 0 1`);
    mossa = g1.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  } catch {
    return [];
  }
  const fenP = g0.fen();
  const fenQ = g1.fen();
  const a = mossa.from as string;
  const b = mossa.to as string;
  const io = mossa.color as Color;
  const t = mossa.promotion ?? mossa.piece;
  const arrocco = mossa.isKingsideCastle() || mossa.isQueensideCastle();
  const mp = mappa(fenP);
  const mq = mappa(fenQ);
  const salvo = sicuro(g1, mq, b);
  const trovati = new Map<EffettoKind, Record<string, string>>();
  const metti = (k: EffettoKind, p: Record<string, string>): void => void (trovati.has(k) || trovati.set(k, p));

  const reDi = (g: Chess, c: Color): string => g.board().flat().find((q) => q && q.type === 'k' && q.color === c)!.square;

  if (g1.inCheck()) {
    const da = [...g1.attackers(reDi(g1, altro(io)) as Square, io)].map(String).sort();
    const primo = da.includes(b) ? b : da[0];
    if (primo) metti('scacco', { da: primo, pezzo: pezzoIn(g1, primo)!.type });
  }
  if (g0.inCheck()) {
    const chi = [...g0.attackers(reDi(g0, io) as Square, altro(io))].map(String);
    const modo = mossa.piece === 'k' ? (mossa.captured ? 're-prende' : 're') : mossa.captured && chi.includes(b) ? 'prende' : mossa.captured ? '' : 'in-mezzo';
    if (modo) metti('para-scacco', { modo, pezzo: mossa.piece, a: b });
  }
  if (arrocco) {
    const corto = mossa.isKingsideCastle();
    metti('arrocco', { lato: corto ? 'corto' : 'lungo', re: b, torre: `${corto ? 'f' : 'd'}${b[1]}` });
  }
  if (mossa.captured) {
    const dove = mossa.isEnPassant() ? `${b[0]}${a[1]}` : b;
    const riprende = g1.moves({ verbose: true }).some((m) => m.to === b && m.captured !== undefined);
    // «Torna uguale» resta vero solo se non si riprende, o se a scambi finiti il conto è ancora pari.
    const conto = netto(fenP, io) < 0 && netto(fenQ, io) === 0 && (!riprende || saldoQuiete(fenQ, io) === 0) ? 'uguale' : '';
    metti('cattura', { pezzo: mossa.piece, preso: mossa.captured, casa: dove, riprende: riprende ? 'si' : 'no', conto });
  }
  if (!arrocco && !g0.inCheck() && mossa.piece !== 'k') {
    const chi = minacciato(g0, mp, a);
    // «Al sicuro»: non vale se l'attaccante è il pezzo appena preso, o se in b gli attaccanti sono più dei difensori.
    const coperto = (mq.get(b)?.attaccanti.length ?? 0) <= g1.attackers(b as Square, io).length;
    if (chi && chi !== b && salvo && coperto) metti('mette-in-salvo', { pezzo: mossa.piece, da: a, a: b, attaccante: chi, con: pezzoIn(g0, chi)!.type });
  }
  if (!arrocco) {
    // difende
    const candidati: { casa: string; stato: string; attaccante: string; valore: number }[] = [];
    for (const [s, x] of mq) {
      const p = pezzoIn(g1, s)!;
      if (p.color !== io || p.type === 'k' || s === b) continue;
      if (!difendeCasa(fenQ, b, s, io) || difendeCasa(fenP, a, s, io)) continue;
      if (x.attaccanti.length > 0) {
        const conviene = x.indifeso === false && x.attaccanti.every((y) => VALORE[pezzoIn(g1, y)!.type]! >= VALORE[p.type]!)
          && x.attaccanti.every((y) => x.ricatture[y]?.includes(b))
          // Se prima della mossa i difensori erano già più degli attaccanti, la difesa in più non è il perché.
          && g0.attackers(s as Square, io).length <= x.attaccanti.length;
        if (conviene) candidati.push({ casa: s, stato: 'attaccato', attaccante: [...x.attaccanti].sort()[0]!, valore: VALORE[p.type]! + 100 });
      } else {
        // Nessuno difendeva la casa prima: pedoni avanzati o pezzi fuori dalla casa iniziale.
        const prima = mp.has(s) && pezzoIn(g0, s)?.color === io;
        const nessuno = prima && g0.attackers(s as Square, io).length === 0;
        const conta = p.type === 'p' ? s[1] !== '2' && s[1] !== '7' : !LEGGERI[io].includes(s) && s[1] !== (io === 'w' ? '1' : '8');
        if (nessuno && conta) candidati.push({ casa: s, stato: 'scoperto', attaccante: '', valore: VALORE[p.type]! });
      }
    }
    const d = candidati.sort((x, y) => y.valore - x.valore || (x.casa < y.casa ? -1 : 1))[0];
    if (d) {
      metti('difende', {
        da: b, con: t, casa: d.casa, pezzo: pezzoIn(g1, d.casa)!.type, stato: d.stato,
        attaccante: d.attaccante, chi: d.attaccante ? pezzoIn(g1, d.attaccante)!.type : '',
      });
    }
    // attacca
    if (salvo && t !== 'k') {
      const bersaglio = [...mq]
        .filter(([s, x]) => {
          const p = pezzoIn(g1, s)!;
          return p.color !== io && p.type !== 'k' && x.attaccanti.includes(b) && !mp.get(s)?.attaccanti.includes(a)
            && (VALORE[p.type]! > VALORE[t]! || (x.indifeso === true && (x.ricatture[b]?.length ?? 0) === 0));
        })
        .sort(([x], [y]) => VALORE[pezzoIn(g1, y)!.type]! - VALORE[pezzoIn(g1, x)!.type]! || (x < y ? -1 : 1))[0];
      if (bersaglio) {
        const [s] = bersaglio;
        const base = { da: b, con: t, casa: s, pezzo: pezzoIn(g1, s)!.type };
        if (VALORE[base.pezzo]! > VALORE[t]!) metti('attacca', { ...base, perche: 'vale-di-piu' });
        else {
          // Senza difensori del tutto, oppure difeso da pezzi che non possono riprendere il pezzo mosso: si dicono in modo diverso.
          const d = difesaDi(fenQ, s);
          const presa = d?.senzaRicattura.find((y) => y.da === b);
          if (d && presa) {
            metti('attacca', { ...base, perche: 'senza-difesa', difensori: d.difensori.length === 0 ? 'nessuno' : 'non-ripresa', motivo: d.difensori.length === 0 ? '' : presa.motivo });
          }
        }
      }
      const nuove = inchiodature(g1, b).filter((i) => !inchiodature(g0, a).some((j) => j.su === i.su && j.dietro === i.dietro));
      const i = nuove.sort((x, y) => (pezzoIn(g1, x.dietro)!.type === 'k' ? 0 : 1) - (pezzoIn(g1, y.dietro)!.type === 'k' ? 0 : 1))[0];
      if (i) metti('inchioda', { da: b, con: t, su: i.su, pezzo: pezzoIn(g1, i.su)!.type, dietro: i.dietro, contro: pezzoIn(g1, i.dietro)!.type });
    }
  }
  if (t === 'p') {
    const bersaglio = CENTRO.find((s) => pezzoIn(g1, s)?.type === 'p' && pezzoIn(g1, s)!.color !== io && g1.attackers(s as Square, io).map(String).includes(b));
    if (bersaglio) metti('sfida-centro', { da: b, casa: bersaglio });
  }
  if (!arrocco && t !== 'k' && salvo && !g1.isCheckmate()) {
    const prese = (fen: string, da: string): string[] => conTratto(fen, io).moves({ square: da as Square, verbose: true })
      .filter((m) => m.captured !== undefined && m.captured !== 'k' && !m.isEnPassant()).map((m) => m.to as string);
    const prima = new Set(prese(fenP, a));
    const bersagli = [...new Set(prese(fenQ, b))].filter((s) => !prima.has(s)).map((s) => {
      const pezzo = pezzoIn(g1, s)!.type;
      const nessuno = g1.attackers(s as Square, altro(io)).length === 0;
      return { casa: s, pezzo, perche: nessuno ? 'senza-difesa' : VALORE[pezzo]! > VALORE[t]! ? 'vale-di-piu' : '' };
    }).filter((x) => x.perche !== '').sort((x, y) => VALORE[y.pezzo]! - VALORE[x.pezzo]! || (x.casa < y.casa ? -1 : 1));
    const scacco = trovati.get('scacco');
    const [uno, due] = scacco ? [bersagli[0], undefined] : [bersagli[0], bersagli[1]];
    if (uno && (scacco || due)) {
      metti('doppio-attacco', {
        da: b, con: t, scacco: scacco ? 'si' : 'no', chi: scacco?.['da'] ?? '', chiPezzo: scacco?.['pezzo'] ?? '',
        casa1: uno.casa, pezzo1: uno.pezzo, perche1: uno.perche, casa2: due?.casa ?? '', pezzo2: due?.pezzo ?? '', perche2: due?.perche ?? '',
      });
    }
  }
  if (CENTRO.includes(b) && !CENTRO.includes(a)) metti('occupa-centro', { casa: b, pezzo: t });
  if (INIZIALI[`${io}${mossa.piece}`]?.includes(a) && !LEGGERI[io].includes(b)) metti('sviluppa', { pezzo: mossa.piece, da: a, a: b });
  if (!arrocco && t !== 'k' && salvo && !inchiodato(fenQ, b, io)) {
    const nuove = CENTRO.filter((s) => pezzoIn(g1, s)?.color !== io
      && g1.attackers(s as Square, io).map(String).includes(b) && !g0.attackers(s as Square, io).map(String).includes(a));
    if (nuove.length > 0) metti('controlla-centro', { da: b, pezzo: t, case: nuove.join(' ') });
  }
  if (!arrocco) {
    const aperti: { s: string; tipo: string }[] = [];
    for (const riga of g1.board()) {
      for (const q of riga) {
        if (!q || q.color !== io || (q.type !== 'b' && q.type !== 'q') || q.square === b) continue;
        // La stessa mossa non deve chiudergli, altrove, tante case quante ne apre (c1-d2: la donna in d1 passa da 5 a 5).
        if (portata(g1, q.square) <= portata(g0, q.square)) continue;
        for (const [dx, dy] of direzioni(q.type)) {
          const prima = raggio(g0, q.square, dx, dy);
          // `a` è la casa successiva all'ultima raggiunta in P: era lei a chiudere la linea.
          const [x, y] = xy(q.square);
          if (casa(x + dx * (prima.length + 1), y + dy * (prima.length + 1)) !== a) continue;
          if (raggio(g1, q.square, dx, dy).length - prima.length >= 2) aperti.push({ s: q.square, tipo: q.type });
        }
      }
    }
    if (aperti.length > 0) {
      const ordinati = aperti.sort((x, y) => (x.tipo === y.tipo ? (x.s < y.s ? -1 : 1) : x.tipo === 'b' ? -1 : 1)).slice(0, 2);
      metti('apre', { pezzi: ordinati.map((x) => `${x.tipo}${x.s}`).join(' ') });
    }
    const r = io === 'w' ? '1' : '8';
    const diritti = (fen: string): { corto: boolean; lungo: boolean } => {
      const c = fen.split(' ')[2]!;
      return { corto: c.includes(io === 'w' ? 'K' : 'k'), lungo: c.includes(io === 'w' ? 'Q' : 'q') };
    };
    const d0 = diritti(fenP);
    const d1 = diritti(fenQ);
    const persi = (['corto', 'lungo'] as const).filter((l) => d0[l] && !d1[l]);
    if (persi.length > 0) metti('perde-arrocco', { lato: persi.length === 2 ? 'entrambi' : persi[0]!, pezzo: mossa.piece });
    for (const lato of ['corto', 'lungo'] as const) {
      if (!d1[lato] || reDi(g1, io) !== `e${r}`) continue;
      const tra = (lato === 'corto' ? ['f', 'g'] : ['b', 'c', 'd']).map((f) => `${f}${r}`);
      const passa = (lato === 'corto' ? ['e', 'f', 'g'] : ['e', 'd', 'c']).map((f) => `${f}${r}`);
      if (!tra.includes(a) || tra.some((s) => pezzoIn(g1, s))) continue;
      if (passa.some((s) => g1.isAttacked(s as Square, altro(io)))) continue;
      metti('libera-arrocco', { lato });
    }
  }
  if (t === 'p' && !mossa.captured && !mossa.promotion) {
    const [x, y] = xy(b);
    const passo = io === 'w' ? 1 : -1;
    const trovate: { casa: string; da: string; pezzo: string }[] = [];
    for (const s of [casa(x - 1, y + passo), casa(x + 1, y + passo)]) {
      if (!s || pezzoIn(g1, s) || g0.attackers(s as Square, io).length > 0) continue;
      for (const m of g1.moves({ verbose: true })) {
        if (m.to !== s || (m.piece !== 'n' && m.piece !== 'b')) continue;
        const h = new Chess(fenQ);
        h.move(m);
        if (h.moves({ verbose: true }).some((r) => r.from === b && r.to === s)) trovate.push({ casa: s, da: m.from, pezzo: m.piece });
      }
    }
    const c = trovate.sort((p, q) => (p.casa + p.da < q.casa + q.da ? -1 : 1))[0];
    if (c) metti('controlla-casa', { da: b, casa: c.casa, chi: c.da, pezzo: c.pezzo });
  }
  if (mossa.piece === 'r' && !arrocco && a[0] !== b[0] && salvo) {
    const pedoni = g1.board().flat().filter((q) => q && q.type === 'p' && q.square[0] === b[0]);
    if (!pedoni.some((q) => q!.color === io)) metti('colonna', { casa: b, colonna: b[0]!, tipo: pedoni.length === 0 ? 'aperta' : 'semiaperta' });
  }
  if (!g0.inCheck() && miglioraPrincipio(fenP, uci, 'torriCollegate')) metti('collega-torri', {});

  return EFFETTI.flatMap((kind) => {
    const params = trovati.get(kind);
    return params ? [{ type: 'effetto' as const, pos: positionKey(fenP), uci, kind, params }] : [];
  });
}
