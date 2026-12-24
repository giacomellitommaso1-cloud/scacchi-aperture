// Controlli condivisi del corso (SPEC 3.12 e 6, V9): usati da `npm run validate` (scripts/lib/validate/v9-corso.ts)
// e dalle prove dei dati del modulo Basi (scripts/lib/corso-basi.test.ts). Funzioni pure: nessun file e nessuna rete qui.
//
// Convenzione di `expect` (DECISIONS V1-053): è l'elenco COMPLETO delle mosse giuste, in UCI (`d4d7`, promozione `e7e8q`, arrocco `e1g1`),
// ed è esattamente l'insieme delle mosse legali che soddisfano il `check` dichiarato:
//   scacco = le mosse legali che danno scacco; matto = quelle che danno matto; stallo = quelle che lasciano l'avversario in stallo;
//   mosse-legali = le mosse legali del pezzo che parte dalla casa d'origine comune a tutte le mosse di `expect` (almeno una);
//   materiale = le catture legali del pezzo di valore più alto (MATERIAL_VALUES);
//   principio = le mosse legali che MIGLIORANO il controllo del principio `principle` (id di `principi.json`) per il lato che muove
//   (definizioni in src/core/chess/migliora.ts; i principi senza definizione onesta sono rifiutati, come le posizioni
//   con chi muove sotto scacco) E che secondo il motore perdono al massimo `CORSO_MAX_LOSS_CP`; quelle che lo migliorano
//   ma perdono di più stanno in `avoid` (valutazioni: scripts/lib/corso-valutazioni.ts).
// Le regole speciali (arrocco, presa al varco, promozione) passano per le stesse mosse legali: chess.js le marca con i flag giusti.
import { Chess } from 'chess.js';
import { CHECK_ESCLUSI, eMigliorabile, MOTIVO_SOTTO_SCACCO, mosseCheMigliorano, positionKey } from '../../src/core/chess';
import type { CheckMigliorabile } from '../../src/core/chess';
import { COURSE_THEMES, MATERIAL_VALUES } from '../../src/core/params';
import { classificaMosse, FILE_VALUTAZIONI_CORSO } from './corso-valutazioni';
import type { ValutazioniCorso } from './corso-valutazioni';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const testo = (v: unknown): string | undefined => (typeof v === 'string' ? v : undefined);
const corto = (v: unknown, max = 40): string => {
  const s = typeof v === 'string' ? v : (JSON.stringify(v) ?? String(v));
  return s.length > max ? `${s.slice(0, max)}…` : s;
};
const elenco = (l: string[]): string => (l.length === 0 ? 'nessuna' : l.join(', '));

export const CHECK_ESEMPI = ['mosse-legali', 'scacco', 'matto', 'stallo', 'materiale', 'principio'] as const;
export type CheckEsempio = (typeof CHECK_ESEMPI)[number];
const isCheck = (v: unknown): v is CheckEsempio => typeof v === 'string' && (CHECK_ESEMPI as readonly string[]).includes(v);

/** Tipo di problema: dove sta l'errore (il validatore lo riporta come tipo dello scarto). */
export type TipoProblema = 'legalita' | 'expect' | 'valutazione' | 'check' | 'fonte' | 'esercizi' | 'puzzle' | 'struttura';
export interface Problema {
  tipo: TipoProblema;
  motivo: string;
}

/** Un puzzle dell'archivio: FEN prima della prima mossa (come nell'archivio) e mosse in UCI. */
export interface RiferimentoPuzzle {
  fen: string;
  moves: string[];
}

/** Ciò che serve ai controlli per le cose che stanno fuori dalla lezione: fonti, file dei temi, archivio dei puzzle. */
export interface ContestoCorso {
  /** Id delle fonti nel registro pubblicato (`public/data/sources.json`). */
  fonti: ReadonlySet<string>;
  /** Numero di puzzle nel file `public/data/puzzles/t-<tema>.json.gz`; `undefined` se il file non esiste. */
  puzzleDelTema(tema: string): number | undefined;
  /** Puzzle dell'archivio per id; `undefined` se non c'è. Serve solo se un esempio dichiara `puzzleId`. */
  puzzle(id: string): RiferimentoPuzzle | undefined;
  /** Principi di `data/manual/principi.json`: id -> `check`. Facoltativo: senza, nessun principio esiste e `check: 'principio'` è rifiutato. */
  principi?: ReadonlyMap<string, string>;
  /** Perché `principi.json` non si può usare (assente, illeggibile, senza `principles`): sostituisce «non presente in principi.json». */
  principiProblema?: string;
  /** Valutazioni del motore per `check: 'principio'`. Facoltativo: senza, ogni esempio di quel tipo è uno scarto. */
  valutazioni?: ValutazioniCorso;
}

/** Da UCI a oggetto per chess.js. La promozione è `undefined` se assente. */
export function uciDi(m: string): { from: string; to: string; promotion?: string } {
  return { from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] };
}

export function comeUci(m: { from: string; to: string; promotion?: string }): string {
  return m.from + m.to + (m.promotion ?? '');
}

const FILE_LETTERE = 'abcdefgh';

/** Problemi di legalità di una posizione (elenco vuoto = posizione legale). chess.js da solo non rifiuta un re sotto scacco quando tocca all'altro. */
export function problemiPosizione(fen: string): string[] {
  const out: string[] = [];
  const [pezzi, lato, arrocchi, ep] = fen.split(' ');
  if (pezzi === undefined || lato === undefined || arrocchi === undefined || ep === undefined) return ['FEN incompleta (servono 4 campi)'];
  const righe = pezzi.split('/');
  if (righe.length !== 8) return ['la scacchiera non ha 8 righe'];
  const sulla = (casa: string): string => {
    const riga = righe[8 - Number(casa[1])]!;
    let col = 0;
    for (const c of riga) {
      if (/\d/.test(c)) col += Number(c);
      else {
        if (col === FILE_LETTERE.indexOf(casa[0]!)) return c;
        col++;
      }
    }
    return '';
  };
  const conta = (c: string): number => pezzi.split('').filter((x) => x === c).length;
  if (conta('K') !== 1 || conta('k') !== 1) out.push('serve esattamente un re per colore');
  for (const [p, q, r, b, n, colore] of [['P', 'Q', 'R', 'B', 'N', 'bianco'], ['p', 'q', 'r', 'b', 'n', 'nero']] as const) {
    if (conta(p) > 8) out.push(`più di 8 pedoni (${colore})`);
    const promossi = Math.max(0, conta(q) - 1) + Math.max(0, conta(r) - 2) + Math.max(0, conta(b) - 2) + Math.max(0, conta(n) - 2);
    if (conta(p) + promossi > 8) out.push(`pedoni più pezzi promossi oltre 8 (${colore})`);
  }
  if (righe[0]!.includes('P') || righe[0]!.includes('p') || righe[7]!.includes('P') || righe[7]!.includes('p')) out.push("pedone sulla prima o sull'ottava traversa");
  const DIRITTI: [string, string, string, string, string][] = [
    ['K', 'K', 'R', 'e1', 'h1'], ['Q', 'K', 'R', 'e1', 'a1'], ['k', 'k', 'r', 'e8', 'h8'], ['q', 'k', 'r', 'e8', 'a8'],
  ];
  for (const [c, re, torre, casaRe, casaTorre] of DIRITTI) {
    if (arrocchi.includes(c) && (sulla(casaRe) !== re || sulla(casaTorre) !== torre)) out.push(`diritto di arrocco ${c} senza re o torre al loro posto`);
  }
  if (ep !== '-') {
    const bianco = lato === 'w';
    const traversa = bianco ? '6' : '3';
    const arrivo = ep[0]! + (bianco ? '5' : '4');
    const partenza = ep[0]! + (bianco ? '7' : '2');
    if (ep[1] !== traversa) out.push('casa en passant sulla traversa sbagliata');
    else if (sulla(arrivo) !== (bianco ? 'p' : 'P')) out.push('en passant senza il pedone appena spinto');
    else if (sulla(ep) !== '' || sulla(partenza) !== '') out.push('en passant con le case dietro il pedone non vuote');
  }
  let g: Chess;
  try {
    g = new Chess(fen);
  } catch {
    return [...out, 'FEN non valida per chess.js'];
  }
  const chiMuove = g.turn();
  const altro = chiMuove === 'w' ? 'b' : 'w';
  const reAltro = g.board().flat().find((x) => x && x.type === 'k' && x.color === altro);
  if (reAltro && g.isAttacked(reAltro.square, chiMuove)) out.push('il lato che non muove è sotto scacco');
  return out;
}

/** Mosse che `expect` deve contenere, secondo la convenzione di `check`. Lancia se la FEN non si carica: chiamare dopo `problemiPosizione`. */
export function mosseAttese(fen: string, check: CheckEsempio, origine?: string, principio?: CheckMigliorabile): string[] {
  const legali = new Chess(fen).moves({ verbose: true });
  const dopo = (m: (typeof legali)[number]): Chess => {
    const g = new Chess(fen);
    g.move({ from: m.from, to: m.to, promotion: m.promotion });
    return g;
  };
  switch (check) {
    case 'scacco': return legali.filter((m) => dopo(m).isCheck()).map(comeUci);
    case 'matto': return legali.filter((m) => dopo(m).isCheckmate()).map(comeUci);
    case 'stallo': return legali.filter((m) => dopo(m).isStalemate()).map(comeUci);
    case 'mosse-legali': return legali.filter((m) => m.from === origine).map(comeUci);
    case 'materiale': {
      const val = (m: (typeof legali)[number]): number => MATERIAL_VALUES[m.captured as keyof typeof MATERIAL_VALUES] ?? 0;
      const prese = legali.filter((m) => m.captured);
      if (prese.length === 0) return [];
      const max = Math.max(...prese.map(val));
      return prese.filter((m) => val(m) === max).map(comeUci);
    }
    case 'principio': {
      if (principio === undefined) throw new Error('principio mancante');
      return mosseCheMigliorano(fen, principio);
    }
  }
}

/** Flag e promozione che chess.js dà a una mossa legale (per le regole speciali: `k`/`q` arrocco, `e` presa al varco, promozione). Undefined se non è legale. */
export function mossaSpeciale(fen: string, mossa: string): { flags: string; promotion?: string } | undefined {
  try {
    const m = new Chess(fen).move(uciDi(mossa));
    return { flags: m.flags, promotion: m.promotion };
  } catch {
    return undefined;
  }
}

/** Posizione mostrata di un puzzle: la FEN dopo la prima mossa dell'archivio (V7). Undefined se la prima mossa non è legale. */
export function posizioneMostrata(pz: RiferimentoPuzzle): string | undefined {
  const primaMossa = pz.moves[0];
  if (primaMossa === undefined) return undefined;
  try {
    const g = new Chess(pz.fen);
    return g.move(uciDi(primaMossa)) ? g.fen() : undefined;
  } catch {
    return undefined;
  }
}

/** Mosse mancanti e in più di un elenco (`expect` o `avoid`) rispetto a quello calcolato. */
function differenze(campo: string, dato: string[], attese: string[], regola: string): Problema[] {
  const mancanti = attese.filter((m) => !dato.includes(m));
  const inPiu = dato.filter((m) => !attese.includes(m));
  if (mancanti.length === 0 && inPiu.length === 0) return [];
  return [{ tipo: 'expect', motivo: `${campo} non coincide con ${regola}: mancano ${elenco(mancanti)}; in più ${elenco(inPiu)}` }];
}

/** `check: 'principio'`: `expect` e `avoid` sono la divisione, secondo il motore, delle mosse che migliorano il principio. */
function confrontaPrincipio(fen: string, expect: string[], avoid: unknown, principio: CheckMigliorabile, ctx: ContestoCorso): Problema[] {
  const out: Problema[] = [];
  let lista: string[] = [];
  if (avoid !== undefined) {
    if (!Array.isArray(avoid) || avoid.length === 0 || !avoid.every((m) => typeof m === 'string')) out.push({ tipo: 'expect', motivo: 'avoid deve essere un elenco non vuoto di mosse in UCI' });
    else lista = avoid as string[];
  }
  for (const [campo, l] of [['expect', expect], ['avoid', lista]] as const) {
    const ripetuta = l.find((m, i) => l.indexOf(m) !== i);
    if (ripetuta !== undefined) out.push({ tipo: 'expect', motivo: `mossa ripetuta in ${campo}: ${ripetuta}` });
  }
  const c = classificaMosse(fen, principio, ctx.valutazioni ?? { voci: {}, fonti: {}, problema: 'assente' });
  if (c.problemi.length > 0) {
    const altri = c.problemi.length > 3 ? `; e altri ${c.problemi.length - 3}` : '';
    return [...out, { tipo: 'valutazione', motivo: `${c.problemi.slice(0, 3).join('; ')}${altri} (${FILE_VALUTAZIONI_CORSO})` }];
  }
  out.push(...differenze('expect', expect, c.expect.map((m) => m.uci), `le mosse che soddisfano «principio» senza perdere troppo`));
  out.push(...differenze('avoid', lista, c.avoid.map((m) => m.uci), 'le mosse che migliorano il principio ma perdono troppo'));
  return out;
}

/** Confronto di `expect` con le mosse attese per il `check`: mancanti, in più, ripetute, origine comune per «mosse-legali». */
function confrontaExpect(fen: string, expect: string[], check: Exclude<CheckEsempio, 'principio'>): Problema[] {
  let origine: string | undefined;
  if (check === 'mosse-legali') {
    origine = expect[0]!.slice(0, 2);
    if (expect.some((m) => m.slice(0, 2) !== origine)) return [{ tipo: 'expect', motivo: 'mosse-legali: le mosse di expect non partono tutte dalla stessa casa' }];
  }
  const out: Problema[] = [];
  const ripetute = expect.filter((m, i) => expect.indexOf(m) !== i);
  if (ripetute.length > 0) out.push({ tipo: 'expect', motivo: `mossa ripetuta in expect: ${ripetute[0]}` });
  let attese: string[];
  try {
    attese = mosseAttese(fen, check, origine);
  } catch {
    return [...out, { tipo: 'legalita', motivo: 'posizione non leggibile da chess.js' }];
  }
  out.push(...differenze('expect', expect, attese, `le mosse che soddisfano «${check}»`));
  return out;
}

/** `principle` di un esempio: solo con `check: 'principio'`; deve essere un principio esistente e ammesso. Restituisce il controllo da usare, se valido. */
function principioDi(p: Obj, check: unknown, ctx: ContestoCorso): { problemi: Problema[]; check?: CheckMigliorabile } {
  const id = p['principle'];
  if (check !== 'principio') {
    return { problemi: id === undefined ? [] : [{ tipo: 'check', motivo: "principle si usa solo con check 'principio'" }] };
  }
  if (typeof id !== 'string' || id === '') return { problemi: [{ tipo: 'check', motivo: "check 'principio' richiede principle (id di un principio)" }] };
  const c = ctx.principi?.get(id);
  if (c === undefined && ctx.principiProblema !== undefined) {
    return { problemi: [{ tipo: 'check', motivo: `principi.json ${ctx.principiProblema}: non si può controllare il principio "${corto(id, 30)}"` }] };
  }
  if (c === undefined) return { problemi: [{ tipo: 'check', motivo: `principio "${corto(id, 30)}" non presente in principi.json` }] };
  if (!eMigliorabile(c)) {
    return { problemi: [{ tipo: 'check', motivo: `principio "${id}" escluso dal check 'principio': ${CHECK_ESCLUSI[c] ?? 'miglioramento non definito'}` }] };
  }
  return { problemi: [], check: c };
}

/** Esempio con `puzzleId` (facoltativo): la FEN è la posizione mostrata del puzzle e la sua soluzione è tra le mosse di `expect`. */
function problemiPuzzleId(fen: string, expect: string[] | undefined, id: unknown, ctx: ContestoCorso): Problema[] {
  if (typeof id !== 'string' || id === '') return [{ tipo: 'puzzle', motivo: 'puzzleId deve essere l\'id di un puzzle' }];
  const pz = ctx.puzzle(id);
  if (!pz) return [{ tipo: 'puzzle', motivo: `puzzle "${corto(id, 20)}" non trovato nell'archivio` }];
  const mostrata = posizioneMostrata(pz);
  if (!mostrata) return [{ tipo: 'puzzle', motivo: `puzzle "${corto(id, 20)}": la prima mossa dell'archivio non è legale dalla sua FEN` }];
  const out: Problema[] = [];
  if (positionKey(fen) !== positionKey(mostrata)) {
    out.push({ tipo: 'puzzle', motivo: `la FEN non è la posizione mostrata del puzzle "${corto(id, 20)}" (quella dopo la prima mossa)` });
  }
  // Un puzzle con una sola mossa non ha soluzione da confrontare: è un problema, non un controllo saltato.
  const soluzione = pz.moves[1];
  if (soluzione === undefined) {
    out.push({ tipo: 'puzzle', motivo: `puzzle "${corto(id, 20)}" con una sola mossa: manca la soluzione da confrontare con expect` });
  } else if (expect && !expect.includes(soluzione)) {
    out.push({ tipo: 'puzzle', motivo: `la soluzione dell'archivio (${soluzione}) non è tra le mosse di expect` });
  }
  return out;
}

/** Problemi di un esempio: posizione, `check`, `expect`, fonte e (se presente) puzzle di riferimento. */
export function problemiEsempio(p: Obj, ctx: ContestoCorso): Problema[] {
  const out: Problema[] = [];
  const fen = testo(p['fen']);
  const motiviPos = fen === undefined ? ['FEN mancante'] : problemiPosizione(fen);
  for (const m of motiviPos) out.push({ tipo: 'legalita', motivo: m });
  const legale = fen !== undefined && motiviPos.length === 0;

  const check = p['check'];
  const expect = Array.isArray(p['expect']) && p['expect'].every((s) => typeof s === 'string') ? (p['expect'] as string[]) : undefined;
  if (expect === undefined) out.push({ tipo: 'expect', motivo: 'expect non è un elenco di mosse in UCI' });
  else if (expect.length === 0) out.push({ tipo: 'expect', motivo: 'expect vuoto' });
  if (!isCheck(check)) out.push({ tipo: 'check', motivo: `check sconosciuto: ${corto(check, 30)}` });
  const pr = principioDi(p, check, ctx);
  out.push(...pr.problemi);
  const sottoScacco = check === 'principio' && legale && new Chess(fen!).inCheck();
  if (sottoScacco) out.push({ tipo: 'check', motivo: MOTIVO_SOTTO_SCACCO });
  if (check !== 'principio' && p['avoid'] !== undefined) out.push({ tipo: 'check', motivo: "avoid si usa solo con check 'principio'" });
  if (legale && expect !== undefined && expect.length > 0 && isCheck(check)) {
    if (check !== 'principio') out.push(...confrontaExpect(fen!, expect, check));
    else if (pr.check !== undefined && !sottoScacco) out.push(...confrontaPrincipio(fen!, expect, p['avoid'], pr.check, ctx));
  }

  const src = testo(p['src']);
  if (src === undefined) out.push({ tipo: 'fonte', motivo: 'src mancante' });
  else if (!ctx.fonti.has(src)) out.push({ tipo: 'fonte', motivo: `src "${corto(src, 30)}" non presente nel registro delle fonti` });

  if (p['puzzleId'] !== undefined && legale) out.push(...problemiPuzzleId(fen!, expect, p['puzzleId'], ctx));
  return out;
}

/** Problemi di un esercizio: tema del corso con il file dei puzzle, `count` non più alto dei puzzle del file. */
export function problemiEsercizi(p: Obj, ctx: ContestoCorso): Problema[] {
  const tema = testo(p['theme']);
  if (tema === undefined) return [{ tipo: 'esercizi', motivo: 'tema mancante' }];
  if (!(COURSE_THEMES as readonly string[]).includes(tema)) return [{ tipo: 'esercizi', motivo: `tema "${corto(tema, 30)}" non è un tema del corso` }];
  const n = ctx.puzzleDelTema(tema);
  if (n === undefined) return [{ tipo: 'esercizi', motivo: `tema "${tema}" senza file di puzzle (public/data/puzzles/t-${tema}.json.gz)` }];
  const c = p['count'];
  if (typeof c !== 'number' || !Number.isInteger(c) || c < 1) return [{ tipo: 'esercizi', motivo: 'count deve essere un intero positivo' }];
  if (c > n) return [{ tipo: 'esercizi', motivo: `count ${c} più alto dei puzzle del tema "${tema}" (${n})` }];
  return [];
}

/**
 * `mostra` di un concetto (SPEC 3.12): "prima" o una mossa di `expect` dell'esempio precedente (cercato all'indietro, senza
 * superare un passo di esercizi: è lo stesso esempio la cui posizione l'app disegna).
 */
export function problemiMostra(passi: readonly unknown[], indice: number): Problema[] {
  const p = passi[indice];
  if (!isObj(p) || p['mostra'] === undefined) return [];
  let esempio: Obj | undefined;
  for (let i = indice - 1; i >= 0 && !esempio; i--) {
    const q = passi[i];
    if (!isObj(q)) continue;
    if (q['type'] === 'esercizi') break;
    if (q['type'] === 'esempio') esempio = q;
  }
  if (!esempio) return [{ tipo: 'struttura', motivo: 'mostra senza un esempio prima' }];
  const mostra = p['mostra'];
  if (mostra === 'prima') return [];
  const expect = Array.isArray(esempio['expect']) ? (esempio['expect'] as unknown[]) : [];
  if (typeof mostra === 'string' && expect.includes(mostra)) return [];
  return [{ tipo: 'expect', motivo: `mostra "${corto(mostra, 20)}" non è "prima" né una mossa di expect dell'esempio precedente` }];
}

/** Problemi di tutti i passi di una lezione (`steps`). Ogni motivo dice il numero del passo. */
export function problemiLezione(lezione: unknown, ctx: ContestoCorso): Problema[] {
  if (!isObj(lezione) || !Array.isArray(lezione['steps'])) return [{ tipo: 'struttura', motivo: 'lezione senza elenco di passi' }];
  const out: Problema[] = [];
  (lezione['steps'] as unknown[]).forEach((s, i) => {
    const pre = `passo ${i + 1}: `;
    if (!isObj(s)) {
      out.push({ tipo: 'struttura', motivo: `${pre}passo non è un oggetto` });
      return;
    }
    const tipo = s['type'];
    const dentro = tipo === 'esempio' ? problemiEsempio(s, ctx) : tipo === 'esercizi' ? problemiEsercizi(s, ctx) : tipo === 'concetto' ? problemiMostra(lezione['steps'] as unknown[], i) : [{ tipo: 'struttura' as const, motivo: `tipo di passo sconosciuto: ${corto(tipo, 20)}` }];
    for (const p of dentro) out.push({ ...p, motivo: pre + p.motivo });
  });
  return out;
}

/** Problemi di ogni lezione di un file di corso (`{formatVersion, lessons}`), con l'id della lezione. */
export function problemiCorso(valore: unknown, ctx: ContestoCorso): { id: string; tipo: TipoProblema; motivo: string }[] {
  const lezioni = isObj(valore) && Array.isArray(valore['lessons']) ? (valore['lessons'] as unknown[]) : [];
  return lezioni.flatMap((l, i) => {
    const id = isObj(l) && typeof l['id'] === 'string' ? l['id'] : `#${i}`;
    return problemiLezione(l, ctx).map((p) => ({ id, tipo: p.tipo, motivo: p.motivo }));
  });
}
