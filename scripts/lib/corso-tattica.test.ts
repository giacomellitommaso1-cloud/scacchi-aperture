// Prove dei dati del modulo Tattica del corso (V1-054). Le posizioni vengono dai puzzle dell'archivio (fonte `lichess-puzzles`):
// la posizione mostrata è quella dopo la prima mossa dell'archivio e la soluzione parte dalla seconda mossa.
// L'id del puzzle di ogni esempio sta nel passo (`puzzleId`); si usano i controlli condivisi di `corso-controlli.ts` (legalità, expect esatto, FEN del puzzle, soluzione in expect).
// In più, ogni frase dei testi su case, attacchi, pezzi catturati e matto è verificata con chess.js.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { registryFrom, validateCourseFile } from '../../src/core/model';
import type { SourceRef } from '../../src/core/model';
import { problemiEsempio, problemiEsercizi, problemiLezione, problemiPosizione, uciDi } from './corso-controlli';
import type { ContestoCorso, RiferimentoPuzzle } from './corso-controlli';
import { caseCitate, giudizi, pezziFuoriPosto, posizioniLungo, trova } from './corso-testi';

const RADICE = join(__dirname, '../..');
const DIR = join(RADICE, 'data/manual/corso');
const fonti = (JSON.parse(readFileSync(join(RADICE, 'public/data/sources.json'), 'utf8')) as { sources: SourceRef[] }).sources;
const ctxSchema = { sources: registryFrom(fonti) };
const file = (n: string): unknown => JSON.parse(readFileSync(join(DIR, n), 'utf8'));
const nomi = readdirSync(DIR).filter((n) => /^tattica-.*\.json$/.test(n)).sort();

type Passo = { type: string; puzzleId?: string; fen?: string; expect?: string[]; check?: string; theme?: string; prompt?: string; text?: string; src?: string; count?: number };
type Lezione = { id: string; status: string; module: string; order?: number; steps: Passo[] };
const lezioni = nomi.flatMap((n) => (file(n) as { lessons: Lezione[] }).lessons);
type Legame = { lezione: string; tema: string; puzzleId: string; src: string };
const TEMI: Record<string, string> = {
  'tattica-01-pezzo-non-difeso': 'hangingPiece', 'tattica-02-forchetta': 'fork', 'tattica-03-inchiodatura': 'pin', 'tattica-04-infilata': 'skewer',
  'tattica-05-attacco-di-scoperta': 'discoveredAttack', 'tattica-06-pezzo-intrappolato': 'trappedPiece', 'tattica-07-matto-in-due': 'mateIn2',
};
// il tema è quello degli esercizi della lezione; l'id e la fonte vengono dal passo di esempio
const legami: Legame[] = lezioni.map((l) => {
  const e = trova(l.steps.find((s) => s.type === 'esempio'), `${l.id}: manca il passo di esempio`);
  const es = l.steps.find((s) => s.type === 'esercizi');
  return {
    lezione: l.id, tema: trova(es?.theme, `${l.id}: mancano gli esercizi con il tema`),
    puzzleId: trova(e.puzzleId, `${l.id}: l'esempio non ha puzzleId`), src: trova(e.src, `${l.id}: l'esempio non ha src`),
  };
});

type PuzzleArchivio = RiferimentoPuzzle & { id: string; themes: string[] };
const cachePuzzle = new Map<string, PuzzleArchivio[]>();
function puzzleDelTema(tema: string): PuzzleArchivio[] | undefined {
  if (!cachePuzzle.has(tema)) {
    try { cachePuzzle.set(tema, (JSON.parse(gunzipSync(readFileSync(join(RADICE, `public/data/puzzles/t-${tema}.json.gz`))).toString('utf8')) as { puzzles: PuzzleArchivio[] }).puzzles); }
    catch { return undefined; }
  }
  return cachePuzzle.get(tema);
}
const ctx: ContestoCorso = {
  fonti: new Set(fonti.map((f) => f.id)),
  puzzleDelTema: (t) => puzzleDelTema(t)?.length,
  puzzle: (id) => legami.map((l) => puzzleDelTema(l.tema)?.find((p) => p.id === id)).find((p) => p !== undefined),
};

const lezione = (id: string): Lezione => trova(lezioni.find((l) => l.id === id), `lezione ${id} non trovata`);
const esempio = (id: string): Passo => trova(lezione(id).steps.find((s) => s.type === 'esempio'), `${id}: manca il passo di esempio`);
const legame = (id: string): Legame => trova(legami.find((l) => l.lezione === id), `${id}: nessun legame con un puzzle`);
const puzzleDi = (id: string): PuzzleArchivio => {
  const { tema, puzzleId } = legame(id);
  const elenco = trova(puzzleDelTema(tema), `${id}: file dei puzzle del tema ${tema} assente o illeggibile`);
  return trova(elenco.find((p) => p.id === puzzleId), `${id}: puzzle ${puzzleId} non trovato nel tema ${tema}`);
};
const soluzione = (id: string): string[] => puzzleDi(id).moves.slice(1);
const gioca = (fen: string, ...mosse: string[]): Chess => { const g = new Chess(fen); for (const m of mosse) g.move(uciDi(m)); return g; };
const uciLegali = (g: Chess): string[] => g.moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion ?? ''));
const senzaCasa = (fen: string, casa: string): string => { const g = new Chess(fen); g.remove(casa as never); return g.fen(); };

/** Passo di esempio con l'id del puzzle del passo (o quello dato, per le prove con dati rotti). */
const conPuzzle = (id: string, passo: Passo = esempio(id)): Record<string, unknown> => ({ ...passo, puzzleId: legame(id).puzzleId });
const motivi = (p: { motivo: string }[]): string[] => p.map((x) => x.motivo);

const testiDi = (l: Lezione): string => l.steps.map((s) => s.text ?? s.prompt ?? '').join(' ');
/** Case citate in ogni lezione: cambiare il testo obbliga a rivedere le verifiche dei fatti qui sotto. */
const CASE: Record<string, string[]> = {
  'tattica-01-pezzo-non-difeso': ['e1', 'g3'],
  'tattica-02-forchetta': ['c6', 'e5', 'f7'],
  'tattica-03-inchiodatura': ['b7', 'f1', 'g1', 'g2', 'h1'],
  'tattica-04-infilata': ['b2', 'b3', 'e2', 'h2'],
  'tattica-05-attacco-di-scoperta': ['b2', 'd3', 'd4', 'e5'],
  'tattica-06-pezzo-intrappolato': ['f2', 'f4', 'g2', 'g3', 'h1'],
  'tattica-07-matto-in-due': ['b1', 'd5', 'h1', 'h2'],
};
/** Frasi su una mossa che non si può fare (lezione dell'inchiodatura: la parata in g1), verificate in `T`. */
const IPOTETICHE: Record<string, string[]> = { 'tattica-03-inchiodatura': ['torre in g1'] };

/** Frasi sull'esempio di ogni lezione, verificate con chess.js. Ogni funzione restituisce gli errori (vuoto = tutto vero). */
type Verifica = (passo: Passo, sol: string[]) => string[];
const T: Record<string, Verifica> = {
  'tattica-01-pezzo-non-difeso': (s, sol) => {
    const out: string[] = [];
    const g = new Chess(s.fen!);
    if (g.get('e1')?.type !== 'r' || g.get('e1')?.color !== 'w') out.push('in e1 non c\'è una torre bianca');
    if (g.get('g3')?.type !== 'q' || g.get('g3')?.color !== 'b') out.push('in g3 non c\'è una donna nera');
    if (!g.attackers('e1', 'b').includes('g3')) out.push('la donna in g3 non attacca e1');
    if (g.attackers('e1', 'w').length !== 0) out.push('un pezzo bianco può riprendere in e1');
    if (sol[0] !== 'g3e1') return [...out, 'la soluzione non è Dxe1'];
    if (!gioca(s.fen!, sol[0]).isCheckmate()) out.push('la presa in e1 non dà scacco matto');
    if (!/non (può|difes)|nessun pezzo bianco/.test(s.prompt!)) out.push('il testo non dice che e1 non è difesa');
    return out;
  },
  'tattica-02-forchetta': (s, sol) => {
    const out: string[] = [];
    const g = new Chess(s.fen!);
    if (g.get('f7')?.type !== 'k' || g.get('f7')?.color !== 'b') out.push('in f7 non c\'è il re nero');
    if (g.get('c6')?.type !== 'r' || g.get('c6')?.color !== 'b') out.push('in c6 non c\'è una torre nera');
    if (g.get('d7')?.type !== 'n' || g.get('d7')?.color !== 'w') out.push('in d7 non c\'è un cavallo bianco');
    if (sol[0] !== 'd7e5') return [...out, 'la soluzione non è Ce5'];
    const d = gioca(s.fen!, sol[0]);
    if (!d.isCheck()) out.push('Ce5 non dà scacco');
    if (!d.attackers('f7', 'w').includes('e5')) out.push('il cavallo in e5 non attacca f7');
    if (!d.attackers('c6', 'w').includes('e5')) out.push('il cavallo in e5 non attacca c6');
    const risposte = d.moves({ verbose: true });
    if (risposte.some((m) => m.piece !== 'k')) out.push('dopo Ce5 il Nero ha una risposta che non è del re');
    for (const m of risposte) {
      const h = gioca(s.fen!, sol[0], m.from + m.to);
      if (!uciLegali(h).includes('e5c6')) out.push(`dopo ${m.san} il cavallo non può prendere in c6`);
      else if (h.moves({ verbose: true }).find((x) => x.from === 'e5' && x.to === 'c6')!.captured !== 'r') out.push(`dopo ${m.san} in c6 non si prende una torre`);
    }
    if (sol.slice(0, 3).join(' ') !== 'd7e5 f7e6 e5c6') out.push('la soluzione non è Ce5+ Re6 Cxc6');
    return out;
  },
  'tattica-03-inchiodatura': (s, sol) => {
    const out: string[] = [];
    const g = new Chess(s.fen!);
    if (g.get('b7')?.type !== 'b' || g.get('b7')?.color !== 'b') out.push('in b7 non c\'è un alfiere nero');
    if (g.get('g2')?.type !== 'r' || g.get('g2')?.color !== 'w') out.push('in g2 non c\'è una torre bianca');
    if (g.get('h1')?.type !== 'k' || g.get('h1')?.color !== 'w') out.push('in h1 non c\'è il re bianco');
    if (!g.attackers('g2', 'b').includes('b7')) out.push('l\'alfiere in b7 non attacca g2');
    // b7, g2 e h1 sono sulla stessa diagonale e la torre è la sola casa occupata tra alfiere e re
    if (!['c6', 'd5', 'e4', 'f3'].every((c) => g.get(c as never) === undefined)) out.push('la diagonale b7-g2 non è libera');
    // inchiodata: se toccasse al Bianco, la torre in g2 non avrebbe nessuna mossa legale
    const bianco = new Chess(s.fen!.replace(' b ', ' w '));
    if (bianco.moves({ square: 'g2' }).length !== 0) out.push('la torre in g2 ha mosse legali (non è inchiodata)');
    if (sol[0] !== 'f5f1') return [...out, 'la soluzione non è Tf1'];
    const d = gioca(s.fen!, sol[0]);
    if (!d.isCheckmate()) out.push('Tf1 non è matto');
    // Rg1 sarebbe la parata: non è legale per via dell'inchiodatura, lo sarebbe senza l'alfiere
    if (uciLegali(d).includes('g2g1')) out.push('Tg1 è legale dopo Tf1');
    const senza = gioca(senzaCasa(s.fen!, 'b7'), sol[0]);
    if (!uciLegali(senza).includes('g2g1')) out.push('senza l\'alfiere in b7 la parata Tg1 non è legale');
    if (senza.isCheckmate()) out.push('senza l\'alfiere in b7 Tf1 è ancora matto');
    return out;
  },
  'tattica-04-infilata': (s, sol) => {
    const out: string[] = [];
    const g = new Chess(s.fen!);
    if (g.get('e2')?.type !== 'k' || g.get('e2')?.color !== 'b') out.push('in e2 non c\'è il re nero');
    if (g.get('h2')?.type !== 'r' || g.get('h2')?.color !== 'b') out.push('in h2 non c\'è una torre nera');
    if (g.get('b3')?.type !== 'r' || g.get('b3')?.color !== 'w') out.push('in b3 non c\'è una torre bianca');
    if (g.get('b2')?.type !== 'p' || g.get('b2')?.color !== 'b') out.push('in b2 non c\'è un pedone nero');
    if (!['c2', 'd2', 'f2', 'g2'].every((c) => g.get(c as never) === undefined)) out.push('la seconda traversa non è libera tra b2 e h2');
    if (sol[0] !== 'b3b2') return [...out, 'la soluzione non è Txb2'];
    const d = gioca(s.fen!, sol[0]);
    if (!d.isCheck()) out.push('Txb2 non dà scacco');
    if (!d.attackers('e2', 'w').includes('b2')) out.push('la torre in b2 non attacca il re in e2');
    const risposte = d.moves({ verbose: true });
    if (risposte.length === 0 || risposte.some((m) => m.piece !== 'k' || m.to[1] === '2')) out.push('una risposta al scacco non è un re che lascia la seconda traversa');
    for (const m of risposte) {
      const h = gioca(s.fen!, sol[0], m.from + m.to);
      const presa = h.moves({ verbose: true }).find((x) => x.from === 'b2' && x.to === 'h2');
      if (!presa || presa.captured !== 'r') out.push(`dopo ${m.san} la torre in b2 non può prendere la torre in h2`);
    }
    if (sol.slice(0, 3).join(' ') !== 'b3b2 e2f3 b2h2') out.push('la soluzione non è Txb2+ Rf3 Txh2');
    return out;
  },
  'tattica-05-attacco-di-scoperta': (s, sol) => {
    const out: string[] = [];
    const g = new Chess(s.fen!);
    if (g.get('e5')?.type !== 'b' || g.get('e5')?.color !== 'b') out.push('in e5 non c\'è un alfiere nero');
    if (g.get('d4')?.type !== 'p' || g.get('d4')?.color !== 'b') out.push('in d4 non c\'è un pedone nero');
    if (g.get('b2')?.type !== 'r' || g.get('b2')?.color !== 'w') out.push('in b2 non c\'è una torre bianca');
    if (g.get('e2')?.type !== 'k' || g.get('e2')?.color !== 'w') out.push('in e2 non c\'è il re bianco');
    if (g.attackers('b2', 'b').includes('e5')) out.push('l\'alfiere in e5 attacca già b2');
    if (sol[0] !== 'd4d3') return [...out, 'la soluzione non è d3+'];
    const d = gioca(s.fen!, sol[0]);
    if (!d.isCheck()) out.push('d3 non dà scacco');
    if (!d.attackers('e2', 'b').includes('d3')) out.push('il pedone in d3 non attacca il re in e2');
    if (!d.attackers('b2', 'b').includes('e5')) out.push('dopo d3 l\'alfiere in e5 non attacca b2');
    const risposte = d.moves({ verbose: true });
    if (risposte.length === 0 || risposte.some((m) => m.piece !== 'k')) out.push('una risposta allo scacco non è una mossa del re');
    for (const m of risposte) {
      const h = gioca(s.fen!, sol[0], m.from + m.to);
      const presa = h.moves({ verbose: true }).find((x) => x.from === 'e5' && x.to === 'b2');
      if (!presa || presa.captured !== 'r') out.push(`dopo ${m.san} l'alfiere non può prendere la torre in b2`);
    }
    return out;
  },
  'tattica-06-pezzo-intrappolato': (s, sol) => {
    const out: string[] = [];
    const g = new Chess(s.fen!);
    if (g.get('h1')?.type !== 'n' || g.get('h1')?.color !== 'b') out.push('in h1 non c\'è un cavallo nero');
    if (g.get('g2')?.type !== 'r' || g.get('g2')?.color !== 'b') out.push('in g2 non c\'è una torre nera');
    if (sol[0] !== 'f3g2') return [...out, 'la soluzione non è Rxg2'];
    const d = gioca(s.fen!, sol[0]);
    if (d.get('g2')?.type !== 'k' || d.get('g2')?.color !== 'w') out.push('dopo la presa il re bianco non è in g2');
    if (!d.attackers('h1', 'w').includes('g2')) out.push('il re in g2 non attacca il cavallo in h1');
    const mosseCavallo = d.moves({ verbose: true }).filter((m) => m.from === 'h1');
    if (mosseCavallo.map((m) => m.to).sort().join() !== 'f2,g3') out.push('le mosse del cavallo in h1 non sono f2 e g3');
    for (const m of mosseCavallo) {
      if (!d.attackers(m.to, 'w').includes('g2')) out.push(`il re in g2 non controlla ${m.to}`);
      const h = gioca(s.fen!, sol[0], m.from + m.to);
      if (!h.moves({ verbose: true }).some((x) => x.to === m.to && x.captured === 'n')) out.push(`dopo il cavallo in ${m.to} il Bianco non può catturarlo`);
    }
    if (sol.slice(0, 3).join(' ') !== 'f3g2 g5f4 g2h1') out.push('la soluzione non è Rxg2 gxf4 Rxh1');
    const f4 = gioca(s.fen!, sol[0]!, sol[1]!);
    if (f4.history({ verbose: true }).at(-1)!.captured !== 'p') out.push('gxf4 non cattura un pedone');
    if (gioca(s.fen!, sol[0], sol[1]!).moves({ verbose: true }).find((x) => x.from === 'g2' && x.to === 'h1')?.captured !== 'n') out.push('Rxh1 non cattura il cavallo');
    return out;
  },
  'tattica-07-matto-in-due': (s, sol) => {
    const out: string[] = [];
    const g = new Chess(s.fen!);
    if (g.get('b2')?.type !== 'r' || g.get('b2')?.color !== 'b') out.push('in b2 non c\'è una torre nera');
    if (g.get('d5')?.type !== 'b' || g.get('d5')?.color !== 'b') out.push('in d5 non c\'è un alfiere nero');
    if (g.get('g1')?.type !== 'k' || g.get('g1')?.color !== 'w') out.push('in g1 non c\'è il re bianco');
    if (sol[0] !== 'b2b1') return [...out, 'la soluzione non è Tb1+'];
    const d = gioca(s.fen!, sol[0]);
    if (!d.isCheck() || d.isCheckmate()) out.push('Tb1 non è uno scacco semplice');
    if (uciLegali(d).join() !== 'g1h2') out.push('dopo Tb1 la sola risposta legale non è Rh2');
    const h = gioca(s.fen!, sol[0], 'g1h2');
    if (!uciLegali(h).includes('b1h1')) out.push('Th1 non è legale');
    else {
      const m = gioca(s.fen!, sol[0], 'g1h2', 'b1h1');
      if (!m.isCheckmate()) out.push('Th1 non è matto');
      if (!m.attackers('h1', 'b').includes('d5')) out.push('l\'alfiere in d5 non protegge h1');
    }
    if (sol.join(' ') !== 'b2b1 g1h2 b1h1') out.push('la soluzione non è Tb1+ Rh2 Th1#');
    return out;
  },
};

describe('modulo Tattica del corso', () => {
  it('ci sono 7 file e passano validateCourseFile', () => {
    expect(nomi.length).toBe(7);
    for (const n of nomi) expect(validateCourseFile(file(n), ctxSchema), n).toEqual([]);
  });
  it('tutte bozze del modulo tattica, id unici e order da 1 a 7 senza doppioni', () => {
    expect(lezioni.every((l) => l.status === 'bozza' && l.module === 'tattica')).toBe(true);
    expect(new Set(lezioni.map((l) => l.id)).size).toBe(lezioni.length);
    expect(lezioni.map((l) => l.order).sort()).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });
  it('ogni lezione ha concetto, esempio e esercizi; un esempio per lezione, legato a un puzzle', () => {
    for (const l of lezioni) {
      expect(l.steps.map((s) => s.type)[0], l.id).toBe('concetto');
      expect(l.steps.filter((s) => s.type === 'esempio').length, l.id).toBe(1);
      expect(l.steps.at(-1)!.type, l.id).toBe('esercizi');
      expect(esempio(l.id).puzzleId, l.id).toMatch(/^[A-Za-z0-9]{5}$/);
    }
    expect(legami.length).toBe(lezioni.length);
  });
  it('ogni posizione degli esempi è legale', () => {
    for (const l of lezioni) expect(problemiPosizione(esempio(l.id).fen!), l.id).toEqual([]);
  });
  it('esempi: legalità, expect esatto secondo la convenzione, FEN del puzzle dichiarato e soluzione dell\'archivio in expect', () => {
    for (const l of lezioni) expect(motivi(problemiEsempio(conPuzzle(l.id), ctx)), l.id).toEqual([]);
    for (const l of lezioni) expect(motivi(problemiLezione(l, ctx)), l.id).toEqual([]);
  });
  // FEN (posizione mostrata) e soluzione in expect le controlla già `problemiEsempio` (problemiPuzzleId): qui solo tema e fonte.
  it('il puzzle dichiarato è del tema della lezione e la fonte è quella dei puzzle', () => {
    for (const l of lezioni) {
      expect(puzzleDi(l.id).themes, l.id).toContain(legame(l.id).tema);
      expect(esempio(l.id).src, l.id).toBe('lichess-puzzles');
      expect(legame(l.id).tema, l.id).toBe(TEMI[l.id]);
    }
  });
  it('il tema di ogni lezione è uno dei temi del corso e ha il file dei puzzle', () => {
    const temi = ['hangingPiece', 'fork', 'pin', 'skewer', 'discoveredAttack', 'mateIn1', 'mateIn2', 'trappedPiece'];
    for (const l of lezioni) {
      const e = l.steps.find((s) => s.type === 'esercizi')!;
      expect(temi, l.id).toContain(e.theme);
      expect(motivi(problemiEsercizi(e as never, ctx)), l.id).toEqual([]);
    }
  });
  it('le frasi di testo sulle case, gli attacchi, i pezzi catturati e il matto sono vere (chess.js sulla soluzione dell\'archivio)', () => {
    expect(Object.keys(T).sort()).toEqual(lezioni.map((l) => l.id).sort());
    for (const l of lezioni) expect(T[l.id]!(esempio(l.id), soluzione(l.id)), l.id).toEqual([]);
  });
  it('i testi non contengono giudizi che i dati non danno', () => {
    for (const l of lezioni) for (const s of l.steps) expect(giudizi(s.text ?? s.prompt ?? ''), l.id).toEqual([]);
  });
  it('per ogni lezione le case citate nei testi sono quelle attese, e i pezzi nominati ci stanno davvero', () => {
    expect(Object.keys(CASE).sort()).toEqual(lezioni.map((l) => l.id).sort());
    for (const l of lezioni) {
      expect(caseCitate(testiDi(l)), l.id).toEqual([...CASE[l.id]!].sort());
      expect(pezziFuoriPosto(testiDi(l), posizioniLungo(esempio(l.id).fen!, soluzione(l.id))), l.id).toEqual(IPOTETICHE[l.id] ?? []);
    }
  });
  it('dati rotti: una casa o un pezzo sbagliato nel testo vengono visti', () => {
    const id = 'tattica-02-forchetta';
    const pos = posizioniLungo(esempio(id).fen!, soluzione(id));
    const giusto = testiDi(lezione(id));
    expect(caseCitate(giusto.replace('c6', 'c5'))).not.toEqual([...CASE[id]!].sort());
    expect(pezziFuoriPosto(giusto.replace('torre nera in c6', 'torre nera in f7'), pos)).toEqual(['torre nera in f7']);
    expect(pezziFuoriPosto('la torre bianca in c6', pos)).toEqual(['torre bianca in c6']);
  });
  // ---- prove con dati rotti: i controlli devono accorgersi dell'errore ----
  it('dati rotti: expect con una mossa in più o in meno, check sbagliato, posizione illegale', () => {
    const id = 'tattica-02-forchetta';
    const s = esempio(id);
    expect(problemiEsempio(conPuzzle(id, { ...s, expect: [...s.expect!, 'd7b6'] }), ctx).some((p) => p.tipo === 'expect')).toBe(true);
    expect(problemiEsempio(conPuzzle(id, { ...s, expect: ['d4e4'] }), ctx).some((p) => p.tipo === 'expect' || p.tipo === 'puzzle')).toBe(true);
    expect(problemiEsempio(conPuzzle(id, { ...s, check: 'matto' }), ctx).some((p) => p.tipo === 'expect')).toBe(true);
    // pezzo non difeso con check «scacco»: la presa in e1 è anche scacco, ma ci sono altre mosse che danno scacco o nessuna
    const nd = esempio('tattica-01-pezzo-non-difeso');
    expect(problemiEsempio(conPuzzle('tattica-01-pezzo-non-difeso', { ...nd, check: 'stallo' }), ctx).some((p) => p.tipo === 'expect')).toBe(true);
    // re nero sotto scacco con il Bianco che muove
    expect(problemiPosizione('8/3N1kpp/p1r5/1pP5/1P1K4/7P/6P1/8 b - - 3 38').length).toBe(0);
    expect(problemiPosizione('8/3N1kpp/p1r5/1pP5/1P1K4/7P/6P1/5R2 w - - 3 38')).toContain('il lato che non muove è sotto scacco');
    expect(problemiPosizione('8/3N1kpp/p1r5/1pP5/1P1K4/7P/6P1/7K w - - 3 38')).toContain('serve esattamente un re per colore');
  });
  it('dati rotti: puzzle sbagliato, FEN di un altro puzzle, soluzione fuori da expect, puzzle inesistente', () => {
    const id = 'tattica-03-inchiodatura';
    const s = esempio(id);
    expect(problemiEsempio({ ...s, puzzleId: legame('tattica-02-forchetta').puzzleId }, ctx).some((p) => p.tipo === 'puzzle')).toBe(true);
    expect(problemiEsempio({ ...s, puzzleId: 'XXXXX' }, ctx).some((p) => p.tipo === 'puzzle')).toBe(true);
    // la FEN prima della mossa dell'avversario (come nell'archivio) non è la posizione mostrata
    expect(problemiEsempio({ ...s, fen: puzzleDi(id).fen, puzzleId: legame(id).puzzleId }, ctx).some((p) => p.tipo === 'puzzle')).toBe(true);
    // expect che non contiene la soluzione dell'archivio
    expect(problemiEsempio({ ...s, expect: ['g2g1'], puzzleId: legame(id).puzzleId }, ctx).some((p) => p.tipo === 'puzzle')).toBe(true);
    expect(problemiEsempio({ ...s, src: 'inventata', puzzleId: legame(id).puzzleId }, ctx).some((p) => p.tipo === 'fonte')).toBe(true);
  });
  it('dati rotti: esercizi con un tema senza file o fuori dal corso', () => {
    expect(problemiEsercizi({ type: 'esercizi', theme: 'matingNet', count: 5 }, ctx).length).toBeGreaterThan(0);
    expect(problemiEsercizi({ type: 'esercizi', theme: 'fork', count: 5000 }, ctx).length).toBeGreaterThan(0);
    expect(problemiEsercizi({ type: 'esercizi', theme: 'fork', count: 5 }, ctx)).toEqual([]);
  });
  it('dati rotti: le frasi sui fatti falliscono se la posizione o la soluzione cambiano', () => {
    const rotta = (id: string, fen: string, sol = soluzione(id)): string[] => {
      try { return T[id]!({ ...esempio(id), fen }, sol); } catch (e) { return [`eccezione: ${(e as Error).message}`]; }
    };
    // forchetta: senza la torre in c6 il cavallo attacca un solo pezzo
    expect(rotta('tattica-02-forchetta', senzaCasa(esempio('tattica-02-forchetta').fen!, 'c6')).length).toBeGreaterThan(0);
    // pezzo non difeso: un pezzo bianco che difende e1
    expect(rotta('tattica-01-pezzo-non-difeso', '8/pr6/k7/1pQ5/3p4/P5q1/1PP5/2K1RR2 b - - 0 44').length).toBeGreaterThan(0);
    expect(T['tattica-01-pezzo-non-difeso']!(esempio('tattica-01-pezzo-non-difeso'), ['g3g2']).length).toBeGreaterThan(0);
    // inchiodatura: senza il re in h1 (re in g1) la torre non è inchiodata
    expect(rotta('tattica-03-inchiodatura', '8/1b1Q2pk/pp2p3/5r2/8/8/6RP/6K1 b - - 0 37').length).toBeGreaterThan(0);
    // infilata: un pezzo sulla seconda traversa tra la torre e il re
    expect(rotta('tattica-04-infilata', '8/8/8/8/8/1RK5/1p1Pk2r/8 w - - 14 52').length).toBeGreaterThan(0);
    // scoperta: pedone in d4 tolto, l'alfiere attacca già b2
    expect(rotta('tattica-05-attacco-di-scoperta', senzaCasa(esempio('tattica-05-attacco-di-scoperta').fen!, 'd4')).length).toBeGreaterThan(0);
    // intrappolato: il re bianco non controlla f2 e g3 se sta in h3
    expect(rotta('tattica-06-pezzo-intrappolato', '8/1p6/p1p5/2k3p1/P4P2/1BP2K2/1P4r1/7n b - - 0 48').length).toBeGreaterThan(0);
    // matto in due: il re bianco ha un'altra risposta (pedone f2 tolto: Rf1+ non è più matto in due forzato come descritto)
    expect(rotta('tattica-07-matto-in-due', senzaCasa(esempio('tattica-07-matto-in-due').fen!, 'f2')).length).toBeGreaterThan(0);
    expect(T['tattica-07-matto-in-due']!(esempio('tattica-07-matto-in-due'), ['b2b1', 'g1f1', 'b1h1']).length).toBeGreaterThan(0);
  });
  it('dati rotti: un testo che non cita le case giuste o dà un giudizio non verificato viene visto', () => {
    const s = esempio('tattica-01-pezzo-non-difeso');
    expect(T['tattica-01-pezzo-non-difeso']!({ ...s, prompt: 'Cattura la torre.' }, soluzione('tattica-01-pezzo-non-difeso')).length).toBeGreaterThan(0);
    expect(giudizi('Questa mossa Vince un pezzo ed è decisiva.')).toEqual(['vince', 'decisiv']);
  });
});
