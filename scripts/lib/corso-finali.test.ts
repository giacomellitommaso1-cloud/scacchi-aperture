// Prove dei dati di finali elementari e piani semplici (V1-074, modulo Principi). Posizioni costruite dal team (finali), da un
// puzzle pubblicato o da una scheda dei piani. Legalità ed `expect` passano dai controlli condivisi; «vince», «patta» e le perdite
// vengono dalle valutazioni salvate (`data:corso-valutazioni`); le regole generali sono ricontrollate su tutte le posizioni possibili.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import type { Square } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { strutturaPedoni } from '../../src/core/chess';
import { registryFrom, validateCourseFile } from '../../src/core/model';
import type { SourceRef } from '../../src/core/model';
import { CORSO_MAX_LOSS_CP, MATE_SCORE, MATERIAL_VALUES } from '../../src/core/params';
import { lineScore, povScore, sideToMove } from '../../src/core/repertoire/score';
import { problemiLezione, problemiPosizione, uciDi } from './corso-controlli';
import type { ContestoCorso, RiferimentoPuzzle } from './corso-controlli';
import { fenDopo, FILE_VALUTAZIONI_CORSO, perditaCp, valutazioneDi, valutazioniDaFile } from './corso-valutazioni';
import { kpkVinta } from './kpk';
import { caseCitate, giudizi, pezziFuoriPosto, posizioniLungo, trova } from './corso-testi';

const RADICE = join(__dirname, '../..');
const DIR = join(RADICE, 'data/manual/corso');
const leggi = (rel: string): unknown => JSON.parse(readFileSync(join(RADICE, rel), 'utf8'));
const zip = (rel: string): unknown => JSON.parse(gunzipSync(readFileSync(join(RADICE, rel))).toString('utf8'));
const fonti = (leggi('public/data/sources.json') as { sources: SourceRef[] }).sources;
const nomi = readdirSync(DIR).filter((n) => /^(finali|piani)-.*\.json$/.test(n)).sort();

type Passo = { type: string; fen?: string; expect?: string[]; check?: string; theme?: string; prompt?: string; text?: string; src?: string; count?: number; puzzleId?: string };
type Lezione = { id: string; status: string; module: string; order: number; steps: Passo[] };
const lezioni = nomi
  .flatMap((n) => (leggi(`data/manual/corso/${n}`) as { lessons: Lezione[] }).lessons)
  .sort((a, b) => a.order - b.order);

type Puzzle = RiferimentoPuzzle & { id: string };
const puzzleDelTema = (tema: string): Puzzle[] => (zip(`public/data/puzzles/t-${tema}.json.gz`) as { puzzles: Puzzle[] }).puzzles;
const ctx: ContestoCorso = {
  fonti: new Set(fonti.map((f) => f.id)),
  puzzleDelTema: (tema) => puzzleDelTema(tema).length,
  puzzle: (id) => puzzleDelTema('trappedPiece').find((p) => p.id === id),
  valutazioni: valutazioniDaFile(leggi(FILE_VALUTAZIONI_CORSO), registryFrom(fonti)),
};

/** Punteggio dal lato di `chi` della posizione: dal motore, oppure da chess.js se la partita è chiusa. */
function punteggio(fen: string, chi: 'w' | 'b'): number {
  const g = new Chess(fen);
  if (g.isCheckmate()) return g.turn() === chi ? -MATE_SCORE : MATE_SCORE;
  if (g.isStalemate() || g.isInsufficientMaterial()) return 0;
  const r = valutazioneDi(fen, ctx.valutazioni!);
  if ('motivo' in r) throw new Error(`${fen}: ${r.motivo}`);
  return povScore(lineScore(r.eval.pvs[0])!, chi);
}
/** Vittoria: matto a favore o almeno 5 pedoni di vantaggio. Patta: punteggio a zero. */
const vince = (s: number): boolean => s >= 500;
const patta = (s: number): boolean => Math.abs(s) <= 5;

const lezione = (id: string): Lezione => trova(lezioni.find((l) => l.id === id), `lezione ${id} non trovata`);
const esempiDi = (l: Lezione): Passo[] => l.steps.filter((s) => s.type === 'esempio');
const testiDi = (l: Lezione): string => l.steps.map((s) => s.text ?? s.prompt ?? '').join(' ');
const dopo = (fen: string, mossa: string): Chess => { const g = new Chess(fen); g.move(uciDi(mossa)); return g; };
const pezzo = (fen: string, casa: string): string => { const p = new Chess(fen).get(casa as Square); return p ? p.color + p.type : ''; };

const FILE = 'abcdefgh';
const CASE_TUTTE: Square[] = [...FILE].flatMap((f) => [1, 2, 3, 4, 5, 6, 7, 8].map((r) => `${f}${r}` as Square));
const colonna = (c: string): number => FILE.indexOf(c[0]!);
const traversa = (c: string): number => Number(c[1]);
const distanza = (a: string, b: string): number => Math.max(Math.abs(colonna(a) - colonna(b)), Math.abs(traversa(a) - traversa(b)));
const sulBordo = (c: string): boolean => colonna(c) === 0 || colonna(c) === 7 || traversa(c) === 1 || traversa(c) === 8;

/** Tutti i matti di re e `tipo` contro re (il re nero è mattato). Il filtro sullo scacco evita posizioni inutili. */
const elenchiMatti = new Map<string, { wk: Square; pezzo: Square; bk: Square }[]>();
function matti(tipo: 'q' | 'r'): { wk: Square; pezzo: Square; bk: Square }[] {
  const gia = elenchiMatti.get(tipo);
  if (gia) return gia;
  const out: { wk: Square; pezzo: Square; bk: Square }[] = [];
  const g = new Chess();
  for (const bk of CASE_TUTTE) for (const p of CASE_TUTTE) {
    const df = Math.abs(colonna(p) - colonna(bk));
    const dr = Math.abs(traversa(p) - traversa(bk));
    const inLinea = df === 0 || dr === 0 || (tipo === 'q' && df === dr);
    if (p === bk || !inLinea) continue;
    for (const wk of CASE_TUTTE) {
      if (wk === p || distanza(wk, bk) < 2) continue;
      g.clear();
      g.put({ type: 'k', color: 'b' }, bk);
      g.put({ type: 'k', color: 'w' }, wk);
      g.put({ type: tipo, color: 'w' }, p);
      const f = g.fen().split(' ');
      f[1] = 'b';
      if (new Chess(f.join(' ')).isCheckmate()) out.push({ wk, pezzo: p, bk });
    }
  }
  elenchiMatti.set(tipo, out);
  return out;
}

/** Corsa di un pedone bianco contro il solo re nero: vero se il re lo cattura (anche appena promosso). Il pedone avanza sempre. */
const corse = new Map<string, boolean>(); // senza memoria la ricorsione ripete le stesse posizioni e impiega decine di secondi
function reFerma(pedone: string, re: string, toccaAlNero: boolean): boolean {
  const chiave = `${pedone}${re}${toccaAlNero}`;
  let r = corse.get(chiave);
  if (r === undefined) corse.set(chiave, (r = corsa(pedone, re, toccaAlNero)));
  return r;
}
function corsa(pedone: string, re: string, toccaAlNero: boolean): boolean {
  if (toccaAlNero) {
    for (const c of CASE_TUTTE) {
      if (distanza(c, re) !== 1) continue;
      if (c === pedone) return true;
      // il re non va su una casa attaccata dal pedone
      if (traversa(c) === traversa(pedone) + 1 && Math.abs(colonna(c) - colonna(pedone)) === 1) continue;
      if (traversa(pedone) === 8) continue;
      if (reFerma(pedone, c, false)) return true;
    }
    return false;
  }
  if (traversa(pedone) === 8) return false;
  const avanti = `${pedone[0]}${traversa(pedone) + 1}`;
  if (avanti === re) return true; // bloccato
  const passi = traversa(pedone) === 2 ? [avanti, `${pedone[0]}4`].filter((c) => c !== re) : [avanti];
  return passi.every((c) => reFerma(c, re, true));
}
/** La regola del quadrato: con il Nero al tratto, il re è nel quadrato o ci entra con la sua mossa (seconda traversa = terza). */
function nelQuadrato(pedone: string, re: string): boolean {
  const r = Math.max(3, traversa(pedone));
  const lato = 8 - r;
  const dentro = (c: string): boolean => traversa(c) >= r && Math.abs(colonna(c) - colonna(pedone)) <= lato;
  return CASE_TUTTE.some((c) => distanza(c, re) <= 1 && dentro(c));
}

const casaDi = (fen: string, tipo: 'k' | 'p', colore: 'w' | 'b'): Square => new Chess(fen).board().flat().find((x) => x?.type === tipo && x.color === colore)!.square;
/** Re sulla stessa colonna con una casa in mezzo. */
const inOpposizione = (fen: string): boolean => {
  const w = casaDi(fen, 'k', 'w');
  const b = casaDi(fen, 'k', 'b');
  return colonna(w) === colonna(b) && distanza(w, b) === 2;
};
const vintaDalBianco = (fen: string): boolean => kpkVinta(casaDi(fen, 'k', 'w'), casaDi(fen, 'p', 'w'), casaDi(fen, 'k', 'b'), fen.split(' ')[1] === 'b');
const mosseVincenti = (fen: string): string[] => new Chess(fen).moves({ verbose: true }).filter((m) => vintaDalBianco(fenDopo(fen, m.lan))).map((m) => m.lan).sort();

const falso = (a: Record<string, boolean>): string[] => Object.entries(a).filter(([, v]) => !v).map(([k]) => k);
/** `passi` sono gli esempi (le posizioni), `tutti` i passi della lezione (per controllare i testi). */
const T: Record<string, (passi: Passo[], tutti: Passo[]) => string[]> = {
  'finali-01-donna-re': ([a, b]) => {
    const tutti = matti('q');
    const g6 = dopo(a!.fen!, 'g2g6');
    return falso({
      'in ogni matto di re e donna il re nero è sul bordo': tutti.length > 0 && tutti.every((m) => sulBordo(m.bk)),
      'in ogni matto serve il re bianco': tutti.every((m) => {
        const g = new Chess();
        g.clear();
        g.put({ type: 'k', color: 'b' }, m.bk);
        g.put({ type: 'q', color: 'w' }, m.pezzo);
        const f = g.fen().split(' ');
        f[1] = 'b';
        return !new Chess(f.join(' '), { skipValidation: true }).isCheckmate();
      }),
      're nero nell\'angolo': pezzo(a!.fen!, 'h8') === 'bk' && distanza('f6', 'h8') === 2,
      'in g7 la donna è accanto al re nero e difesa dal re bianco': distanza('g7', 'h8') === 1 && dopo(a!.fen!, 'g2g7').attackers('g7', 'w').includes('f6'),
      'in g6 è stallo': g6.isStalemate(),
      're di fronte': pezzo(b!.fen!, 'g6') === 'wk' && pezzo(b!.fen!, 'g8') === 'bk',
      'il re bianco controlla f7, g7 e h7': (['f7', 'g7', 'h7'] as Square[]).every((c) => new Chess(b!.fen!).attackers(c, 'w').includes('g6')),
      'i due matti sono in a8 e in g7': [...b!.expect!].sort().join() === 'a1a8,a1g7',
    });
  },
  'finali-02-torre-re': ([a, b]) => {
    const tutti = matti('r');
    const h8 = dopo(a!.fen!, 'h1h8');
    const stallo = 'k7/1R6/2K5/8/8/8/8/8 b - - 0 1';
    return falso({
      'in ogni matto di re e torre il re nero è sul bordo': tutti.length > 0 && tutti.every((m) => sulBordo(m.bk)),
      'in ogni matto serve il re bianco': tutti.every((m) => distanza(m.wk, m.bk) === 2),
      're di fronte': pezzo(a!.fen!, 'e6') === 'wk' && pezzo(a!.fen!, 'e8') === 'bk',
      'h8 controlla l\'ottava e il re d7, e7, f7': (() => {
        const senzaRe = new Chess(h8.fen(), { skipValidation: true });
        senzaRe.remove('e8');
        return h8.isCheckmate() && (['a8', 'b8', 'c8', 'd8', 'e8', 'f8', 'g8'] as Square[]).every((c) => senzaRe.attackers(c, 'w').includes('h8')) && (['d7', 'e7', 'f7'] as Square[]).every((c) => h8.attackers(c, 'w').includes('e6'));
      })(),
      're nell\'angolo, il re in b6 controlla a7 e b7': pezzo(b!.fen!, 'a8') === 'bk' && (['a7', 'b7'] as Square[]).every((c) => new Chess(b!.fen!).attackers(c, 'w').includes('b6')),
      'torre in b7 e re in c6: patta per stallo': problemiPosizione(stallo).length === 0 && new Chess(stallo).isStalemate(),
    });
  },
  'finali-03-quadrato': ([s], tutti) => {
    const f = s!.fen!;
    const poi = fenDopo(f, 'a4a5');
    const nero = f.replace(' w ', ' b ');
    const risposte = new Chess(nero).moves({ verbose: true });
    const patte = risposte.filter((m) => patta(punteggio(fenDopo(nero, m.lan), 'w'))).map((m) => m.to).sort();
    const pedoni = [...FILE].flatMap((c) => [2, 3, 4, 5, 6, 7].map((r) => `${c}${r}`));
    // Angoli ricavati dal pedone: il lato arriva alla promozione, il quadrato si apre verso il re nero.
    const p = casaDi(f, 'p', 'w');
    const lato = 8 - traversa(p);
    const verso = Math.sign(colonna(casaDi(f, 'k', 'b')) - colonna(p));
    const altra = FILE[colonna(p) + verso * lato]!;
    return falso({
      'il testo dà gli angoli del quadrato, dalla parte del re nero': verso === 1 && tutti[0]!.text!.includes(`dalla parte dove sta il re avversario`) && tutti[0]!.text!.includes(`gli angoli sono ${p}, ${p[0]}8, ${altra}8 ed ${altra}${traversa(p)}.`),
      'pedone in a4, re nero in f5, re bianco lontano': pezzo(f, 'a4') === 'wp' && pezzo(f, 'f5') === 'bk' && pezzo(f, 'h1') === 'wk',
      'il re in f5 è fuori dal quadrato a4-e8': colonna('f5') > 4,
      'dopo la spinta il re non entra nel quadrato a5-d8': !nelQuadrato('a5', 'f5'),
      'spingendo si vince': vince(punteggio(poi, 'w')),
      'con il Nero al tratto pattano solo e4, e5, e6': patte.join() === 'e4,e5,e6' && risposte.filter((m) => !patte.includes(m.to)).every((m) => vince(punteggio(fenDopo(nero, m.lan), 'w'))),
      // L'eccezione: dalla seconda traversa vale il quadrato della terza (quello «normale» sbaglierebbe).
      'pedone sulla casa di partenza: quadrato disegnato una casa più avanti': [...FILE].every((c) => CASE_TUTTE.every((re) => re === `${c}2` || (distanza(re, `${c}2`) === 1 && traversa(re) < 2) || reFerma(`${c}2`, re, true) === nelQuadrato(`${c}3`, re)))
        && !reFerma('a2', 'h4', true) && CASE_TUTTE.some((x) => distanza(x, 'h4') <= 1 && traversa(x) >= 2 && colonna(x) <= 6), // h4 «entra» nel quadrato a2-g8 ma non ferma il pedone
      'la regola del quadrato coincide con la corsa in ogni posizione': pedoni.every((p) => CASE_TUTTE.every((re) => re === p || (distanza(re, p) === 1 && traversa(re) < traversa(p)) /* accanto e dietro: lo cattura subito */ || reFerma(p, re, true) === nelQuadrato(p, re))),
    });
  },
  'finali-04-opposizione': ([a, b, c], tutti) => {
    const f = a!.fen!;
    const poi = fenDopo(f, 'e2e3');
    const stessa = poi.replace(' b ', ' w ');
    const st = dopo(b!.fen!, 'd6e6');
    const descritta = tutti[tutti.indexOf(a!) + 1]?.text ?? '';
    return falso({
      'il testo dopo l\'esempio descrive la posizione raggiunta': descritta.includes(`il re bianco in ${casaDi(poi, 'k', 'w')}, il pedone in ${casaDi(poi, 'p', 'w')} e il re nero in ${casaDi(poi, 'k', 'b')}.`),
      're sulla stessa colonna con una casa in mezzo': pezzo(f, 'e4') === 'wk' && pezzo(f, 'e6') === 'bk',
      'dopo la spinta il Nero non può restare di fronte e il Bianco vince': new Chess(poi).turn() === 'b' && vince(punteggio(poi, 'w')),
      // Calcolo esatto (kpk.ts): la domanda deve ammettere una sola risposta, anche se le mosse vincenti sono tre.
      'vincono e2e3, e4d4 ed e4f4: la domanda lo dice': mosseVincenti(f).join() === 'e2e3,e4d4,e4f4' && a!.prompt!.includes('Più mosse portano alla vittoria') && a!.prompt!.includes('con il pedone'),
      'una sola mossa lascia i re di fronte: è quella attesa': new Chess(f).moves({ verbose: true }).filter((m) => inOpposizione(fenDopo(f, m.lan))).map((m) => m.lan).join() === a!.expect!.join(),
      'esatto: dopo e2e3 vinta con il Nero al tratto, patta con il Bianco': vintaDalBianco(poi) && !vintaDalBianco(stessa),
      'ogni mossa nera sposta il re': new Chess(poi).moves({ verbose: true }).every((m) => m.piece === 'k'),
      'stessa posizione con il Bianco al tratto: patta': patta(punteggio(stessa, 'w')),
      'il pedone è in settima e la posizione è patta': pezzo(b!.fen!, 'e7') === 'wp' && patta(punteggio(b!.fen!, 'w')),
      're in e6 difende il pedone; stallo': st.attackers('e7', 'w').includes('e6') && st.isStalemate(),
      'con i re di fronte chi muove il re va solo di lato o indietro': new Chess(f).moves({ verbose: true }).filter((m) => m.piece === 'k').every((m) => traversa(m.to) <= 4),
      'promozione: matto con donna e torre, non con alfiere e cavallo': pezzo(c!.fen!, 'g6') === 'wk' && [...c!.expect!].sort().join() === 'e7e8q,e7e8r'
        && ['e7e8b', 'e7e8n'].every((m) => !dopo(c!.fen!, m).isCheckmate())
        && (['f7', 'g7', 'h7'] as Square[]).every((x) => new Chess(c!.fen!).attackers(x, 'w').includes('g6')),
    });
  },
  'piani-01-spinta-centro': ([s], tutti) => {
    const f = s!.fen!;
    const piani = (zip('public/data/piani.json.gz') as { plans: { key: string; pawnPushes: { uci: string; weight: number }[]; evalKey: { pvs: { moves: string[] }[] } }[] }).plans;
    const scheda = piani.find((p) => p.key === f.split(' ').slice(0, 4).join(' '));
    const d4 = dopo(f, 'd2d4');
    const g = dopo(f, 'd2d4');
    g.move(uciDi('e5d4'));
    g.move(uciDi('f3d4'));
    // In d4 si può catturare anche di cavallo (e allora il pedone e5 resta): il testo deve dire di quale presa parla.
    const prese = d4.moves({ verbose: true }).filter((m) => m.to === 'd4');
    const restaE5 = (lan: string): boolean => {
      const h = new Chess(d4.fen());
      h.move(uciDi(lan));
      h.move(h.moves({ verbose: true }).find((m) => m.piece === 'n' && m.to === 'd4')!.lan);
      return pezzo(h.fen(), 'e5') === 'bp';
    };
    const conE5Sparito = prese.filter((m) => !restaE5(m.lan)).map((m) => m.lan);
    return falso({
      'il testo limita «e5 è sparito» alla presa di pedone': prese.length > 1 && conE5Sparito.join() === 'e5d4' && tutti.some((x) => x.text?.includes('Se il Nero cattura in d4 con il pedone (e5xd4), riprendi con il cavallo')),
      'quattro cavalli in gioco': f.split(' ')[0]!.match(/n/gi)!.length === 4 && ['c3', 'f3', 'c6', 'f6'].every((c) => pezzo(f, c).endsWith('n')),
      // Il controllo «mosse-legali» accetta anche d3, che non attacca e5: la domanda non può chiedere quale mossa lo sfida.
      'domanda e risposta coincidono': s!.expect!.every((m) => dopo(f, m).attackers('e5', 'w').includes(m.slice(2) as Square)) || (s!.prompt!.includes('vanno bene entrambe') && !/sfid|attacc|e5/i.test(s!.prompt!)),
      'd4 attacca il pedone in e5': d4.attackers('e5', 'w').includes('d4') && pezzo(f, 'e5') === 'bp',
      'tra i maestri d4 è la spinta più frequente': scheda !== undefined && [...scheda.pawnPushes].sort((x, y) => y.weight - x.weight)[0]!.uci === 'd2d4',
      'il Nero può catturare in d4 e il motore riprende con il cavallo': g.history().length === 3 && scheda!.evalKey.pvs[0]!.moves.slice(0, 3).join() === 'd2d4,e5d4,f3d4',
      'resta il pedone e4, il Nero non ha pedoni in e5': pezzo(g.fen(), 'e4') === 'wp' && pezzo(g.fen(), 'e5') === '' && !strutturaPedoni(g.fen()).nero.pedoniCentrali.includes('e5'),
    });
  },
  'piani-02-pedone-passato': ([s]) => {
    const f = s!.fen!;
    const poi = fenDopo(f, 'b6b7');
    const g = new Chess(poi);
    const presa = trova(valutata(poi), 'valutazione').pvs[0]!.moves[0]!;
    g.move(uciDi(presa));
    const riprende = g.move(uciDi('c5b7'));
    return falso({
      'il pedone in b6 è passato': strutturaPedoni(f).bianco.passati.includes('b6'),
      'il cavallo in c5 sostiene b7': pezzo(f, 'c5') === 'wn' && new Chess(f).attackers('b7', 'w').includes('c5'),
      'il pedone in b7 attacca a8, dove c\'è l\'alfiere': pezzo(poi, 'a8') === 'bb' && new Chess(poi).attackers('a8', 'w').includes('b7'),
      'b8 è libera': pezzo(poi, 'b8') === '',
      'il motore cattura con l\'alfiere e il cavallo riprende': presa === 'a8b7' && riprende.captured === 'b',
      'la spinta è l\'unica mossa che dà un grande vantaggio': punteggio(poi, 'w') >= 200 && (valutata(f)!.pvs[1]!.cp ?? Infinity) <= CORSO_MAX_LOSS_CP,
      'pedone 1, alfiere 3': MATERIAL_VALUES.p === 1 && MATERIAL_VALUES.b === 3,
    });
  },
};
function valutata(fen: string) {
  const r = valutazioneDi(fen, ctx.valutazioni!);
  return 'motivo' in r ? undefined : r.eval;
}

const CASE: Record<string, string[]> = {
  'finali-01-donna-re': ['a8', 'f7', 'g6', 'g7', 'h7'],
  'finali-02-torre-re': ['a7', 'a8', 'b6', 'b7', 'c6', 'd7', 'e7', 'f7', 'h8'],
  'finali-03-quadrato': ['a4', 'a5', 'a8', 'd8', 'e4', 'e5', 'e6', 'e8', 'f5'],
  'finali-04-opposizione': ['e3', 'e4', 'e6', 'e8', 'f7', 'g6', 'g7', 'h7'],
  'piani-01-spinta-centro': ['d2', 'd4', 'e4', 'e5'],
  'piani-02-pedone-passato': ['a8', 'b6', 'b7', 'c5'],
};
/** Frasi su posizioni non degli esempi, verificate a parte in `T` (lo stallo di torre). */
const FUORI: Record<string, string[]> = { 'finali-02-torre-re': ['re bianco in c6', 'torre in b7'] };

describe('finali elementari e piani semplici del corso', () => {
  it('sei lezioni bozza del modulo principi, con order da 8 a 13, valide per il modello', () => {
    expect(lezioni.map((l) => l.id)).toEqual(Object.keys(CASE));
    expect(lezioni.map((l) => l.order)).toEqual([8, 9, 10, 11, 12, 13]);
    expect(lezioni.every((l) => l.status === 'bozza' && l.module === 'principi')).toBe(true);
    for (const n of nomi) expect(validateCourseFile(leggi(`data/manual/corso/${n}`), { sources: registryFrom(fonti) }), n).toEqual([]);
  });
  it('esempi ed esercizi passano i controlli condivisi', () => {
    for (const l of lezioni) expect(problemiLezione(l, ctx), l.id).toEqual([]);
  });
  it('nessuna mossa attesa perde più di 50 cp o la vittoria', () => {
    for (const l of lezioni) for (const s of esempiDi(l)) {
      // Gli esempi di matto li decide chess.js: la mossa chiude la partita, non c'è perdita possibile.
      if (s.check === 'matto') {
        for (const m of s.expect!) expect(dopo(s.fen!, m).isCheckmate(), `${l.id} ${m}`).toBe(true);
        continue;
      }
      const chi = sideToMove(s.fen!);
      const prima = punteggio(s.fen!, chi);
      for (const m of s.expect!) {
        const poi = punteggio(fenDopo(s.fen!, m), chi);
        expect(perditaCp(prima, poi), `${l.id} ${m}`).toBeLessThanOrEqual(CORSO_MAX_LOSS_CP);
        if (vince(prima)) expect(vince(poi), `${l.id} ${m}`).toBe(true);
      }
    }
  });
  it('le frasi sono vere (bordo, re necessario, quadrato, opposizione, piani)', () => {
    for (const l of lezioni) expect(T[l.id]!(esempiDi(l), l.steps), l.id).toEqual([]);
  }, 120_000);
  it('case citate, pezzi nominati e nessun giudizio non dimostrato', () => {
    for (const l of lezioni) {
      expect(caseCitate(testiDi(l)), l.id).toEqual(CASE[l.id]);
      const posizioni = esempiDi(l).flatMap((s) => [s.fen!, ...s.expect!.flatMap((m) => posizioniLungo(s.fen!, [m]).slice(1))]);
      expect(pezziFuoriPosto(testiDi(l), posizioni), l.id).toEqual(FUORI[l.id] ?? []);
      expect(giudizi(testiDi(l)), l.id).toEqual([]);
    }
  });
  it('il puzzle del pedone passato è quello dichiarato', () => {
    const s = esempiDi(lezione('piani-02-pedone-passato'))[0]!;
    expect(ctx.puzzle(s.puzzleId!)!.moves[1]).toBe(s.expect![0]);
  });
  it('il documento da approvare riporta gli stessi testi, posizioni e mosse', () => {
    const doc = readFileSync(join(RADICE, 'docs/CORSO_DA_APPROVARE.md'), 'utf8').split('## Finali e piani')[1]!;
    for (const l of lezioni) for (const s of l.steps) {
      for (const x of [s.text, s.prompt, s.fen, s.expect && `Mosse attese: ${s.expect.join(', ')}.`]) {
        if (x) expect(doc, l.id).toContain(x);
      }
    }
  });
  it('il risolutore esatto distingue vittorie e patte note', () => {
    expect(mosseVincenti('8/8/8/5k2/P7/8/8/7K w - - 0 1')).toEqual(['a4a5']);
    expect(mosseVincenti('8/8/4k3/8/4K3/4P3/8/8 w - - 0 1')).toEqual([]);
    expect(vintaDalBianco('4k3/4P3/3K4/8/8/8/8/8 w - - 0 1')).toBe(false); // lo stallo dell'esempio
  });
  it('i controlli vedono i dati rotti', () => {
    const lop = lezione('finali-04-opposizione');
    const op = esempiDi(lop);
    const senzaTesto = (passi: Passo[], da: string, a: string): Passo[] => passi.map((x) => (x.text ? { ...x, text: x.text.replace(da, a) } : x));
    expect(T[lop.id]!(op, senzaTesto(lop.steps, 'il pedone in e3', 'il pedone in e4'))).toEqual(['il testo dopo l\'esempio descrive la posizione raggiunta']);
    const lp = lezione('piani-01-spinta-centro');
    expect(T[lp.id]!(esempiDi(lp), senzaTesto(lp.steps, ' con il pedone (e5xd4)', ''))).toEqual(['il testo limita «e5 è sparito» alla presa di pedone']);
    const rotto = { ...op[0]!, prompt: 'Muovi il pedone.' };
    expect(T[lop.id]!([rotto, ...op.slice(1)], lop.steps.map((x) => (x === op[0] ? rotto : x)))).toEqual(['vincono e2e3, e4d4 ed e4f4: la domanda lo dice']);
    const piano = esempiDi(lezione('piani-01-spinta-centro'))[0]!;
    expect(T[lp.id]!([{ ...piano, prompt: 'Con quale mossa sfidi il pedone in e5?' }], lp.steps)).toEqual(['domanda e risposta coincidono']);

    const l = lezione('finali-01-donna-re');
    const [a, b] = esempiDi(l);
    expect(problemiLezione({ ...l, steps: [{ ...b!, expect: b!.expect!.slice(1) }] }, ctx).map((p) => p.tipo)).toEqual(['expect']);
    expect(T[l.id]!([a!, { ...b!, fen: '6k1/8/5K2/8/8/8/8/Q7 w - - 0 1' }], l.steps)).not.toEqual([]);
    expect(nelQuadrato('a4', 'f5')).toBe(true); // ci può entrare: con il Nero al tratto lo ferma
  }, 30_000); // il controllo della tecnica rigioca tutte le risposte: sotto carico supera i 5 s predefiniti
});
