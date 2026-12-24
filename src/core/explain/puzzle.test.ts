// Test dei fatti dei puzzle verificati sulla soluzione dell'archivio (V1-052): `soluzione`, `materiale` e `matto` con `puzzleId`.
// I puzzle qui sotto sono righe vere dell'archivio (copiate da public/data/puzzles); le righe segnate «PROVA» sono posizioni
// costruite per provare un caso da rifiutare (non sono contenuti dell'app).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import type { Explanation, Fact, Puzzle, SourceRef } from '../model';
import { registryFrom, validateExplanation, validateFact } from '../model';
import { spiegaPuzzle } from './puzzle-spiegazione';
import { TEMPLATE_VERSION, generaSpiegazione, loadLexicon, soluzioneDelPuzzle, verifyExplanation, verifyFact } from './index';
import type { ExplainData, FattiSpiegazione, Lexicon } from './index';

const TEAM: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } };
const PUZ_SRC: SourceRef = { id: 'lichess-puzzles', kind: 'lichess-puzzles', url: 'https://database.lichess.org/lichess_db_puzzle.csv.zst', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0-1.0', params: {} };
const REG = { sources: registryFrom([TEAM, PUZ_SRC]) };
const LEX: Lexicon = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../../data/manual/lessico-giudizi.json'), 'utf8')), REG);

const base = { rating: 800, rd: 80, popularity: 100, plays: 1000, openingTags: [], families: [], rowHash: 'x', src: 'lichess-puzzles' };
const pz = (id: string, fen: string, moves: string[], themes: string[]): Puzzle => ({ id, fen, moves, themes, ...base });

// Righe vere dell'archivio.
const MATTO1 = pz('V91TC', '1r2R1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1 b - - 1 29', ['b8e8', 'a4e8'], ['endgame', 'mate', 'mateIn1', 'oneMove']);
const PROMO = pz('l3oYI', '3r4/1Bb5/2P3k1/p4p2/P1RB4/3p4/3P2p1/3K1rR1 w - - 2 40', ['g1f1', 'g2f1q'], ['advancedPawn', 'endgame', 'mate', 'mateIn1', 'oneMove', 'promotion']);
const MATTO2 = pz('rDYc1', '5r1k/p4rpp/2p5/8/4P3/2NQ4/PPPB2PP/4q2K w - - 0 25', ['d2e1', 'f7f1', 'd3f1', 'f8f1'], ['backRankMate', 'endgame', 'fork', 'mate', 'mateIn2', 'short']);
const FORCHETTA = pz('lCNWs', 'r7/r6k/2p2ppp/np1p4/3P4/1qN1P2P/2Q2PP1/R1R3K1 w - - 0 31', ['c2b3', 'a5b3', 'a1a7', 'a8a7'], ['advantage', 'fork', 'middlegame', 'short']);
// PROVA: la soluzione finisce con una presa che l'avversario può ricatturare (Dxd5 exd5).
const RICATTURA = pz('prova-ricattura', '6k1/p7/4p3/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5'], ['advantage']);
// PROVA: ultima mossa tranquilla (Dd7) che lascia la donna in presa alla torre: il saldo prudente non è positivo.
const TRANQUILLA = pz('prova-tranquilla', '6k1/p4r2/8/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5', 'g8g7', 'd5d7'], ['advantage']);
// PROVA: come sopra ma l'ultima mossa (Dd5-b3) non lascia nulla in presa.
const TRANQUILLA_SICURA = pz('prova-sicura', '6k1/p4r2/8/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5', 'g8g7', 'd5b3'], ['advantage']);
// PROVA: la prima mossa o la soluzione non sono legali.
const ROTTO = pz('prova-rotto', '6k1/p7/4p3/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d9'], ['advantage']);
const SENZA = pz('prova-senza', '6k1/p7/4p3/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6'], []);

const ARCHIVIO = new Map([MATTO1, PROMO, MATTO2, FORCHETTA, RICATTURA, ROTTO, SENZA, TRANQUILLA, TRANQUILLA_SICURA].map((p) => [p.id, p]));
const DATA: ExplainData = { position: () => undefined, puzzle: (id) => ARCHIVIO.get(id) };

function sol(p: Puzzle): { fen: string; key: string; line: string[]; side: 'w' | 'b' } {
  const s = soluzioneDelPuzzle(p);
  if ('error' in s) throw new Error(s.error);
  return s;
}
const soluzione = (p: Puzzle, extra: Partial<Extract<Fact, { type: 'soluzione' }>> = {}): Fact => ({ type: 'soluzione', puzzleId: p.id, line: sol(p).line, src: p.src, ...extra });
const matto = (p: Puzzle, extra: Partial<Extract<Fact, { type: 'matto' }>> = {}): Fact => ({ type: 'matto', base: sol(p).key, side: sol(p).side, inN: Math.ceil(sol(p).line.length / 2), puzzleId: p.id, ...extra });
const materiale = (p: Puzzle, points: number, extra: Partial<Extract<Fact, { type: 'materiale' }>> = {}): Fact => ({ type: 'materiale', base: sol(p).key, line: sol(p).line, side: sol(p).side, points, puzzleId: p.id, ...extra });
const rifiutato = (f: Fact): string => {
  const r = verifyFact(f, DATA);
  expect(r.ok).toBe(false);
  return r.ok ? '' : r.reason;
};

describe('soluzioneDelPuzzle: la posizione mostrata è quella dopo la prima mossa', () => {
  it('la soluzione parte da moves[1]', () => {
    const s = sol(MATTO1);
    expect(s.line).toEqual(['a4e8']);
    expect(s.side).toBe('w');
    expect(s.key).toBe(positionKey(s.fen));
    expect(s.fen.split(' ')[0]).toBe('4r1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1');
  });
  it('un puzzle senza soluzione o con una linea illegale è un errore', () => {
    expect('error' in soluzioneDelPuzzle(SENZA)).toBe(true);
    expect('error' in soluzioneDelPuzzle(ROTTO)).toBe(true);
  });
});

describe('fatto soluzione', () => {
  it('confermato se la linea è quella dell\'archivio, legale, con la fonte del puzzle', () => {
    for (const p of [MATTO1, PROMO, MATTO2, FORCHETTA]) expect(verifyFact(soluzione(p), DATA)).toEqual({ ok: true });
  });
  it('rifiutato: linea diversa dalla soluzione', () => {
    expect(rifiutato(soluzione(FORCHETTA, { line: ['a1a7'] }))).toMatch(/non coincide/);
    expect(rifiutato(soluzione(MATTO2, { line: ['f7f1', 'd3f1'] }))).toMatch(/non coincide/); // solo l'inizio
    expect(rifiutato(soluzione(MATTO2, { line: ['d2e1', 'f7f1', 'd3f1', 'f8f1'] }))).toMatch(/non coincide/); // con la prima mossa dell'archivio (quella dell'avversario)
    expect(rifiutato(soluzione(MATTO1, { line: ['a4e8', 'a7a6'] }))).toMatch(/non coincide/);
  });
  it('rifiutato: mossa illegale (la soluzione dell\'archivio non è legale, o la linea citata lo è solo in parte)', () => {
    expect(rifiutato({ type: 'soluzione', puzzleId: ROTTO.id, line: ['d1d9'], src: ROTTO.src })).toMatch(/non è legale|illegale/);
    const falsa = soluzione(FORCHETTA, { line: ['c2b3', 'a5b3', 'a1a7', 'a8a7'] }); // include la prima mossa dell'archivio
    expect(rifiutato(falsa)).toMatch(/non coincide/);
  });
  it('rifiutato: puzzle sconosciuto, fonte sbagliata, puzzle senza soluzione', () => {
    expect(rifiutato(soluzione(MATTO1, { puzzleId: 'nonesiste' }))).toMatch(/sconosciuto/);
    expect(rifiutato(soluzione(MATTO1, { src: 'altra-fonte' }))).toMatch(/fonte/);
    expect(rifiutato({ type: 'soluzione', puzzleId: SENZA.id, line: ['d1d5'], src: SENZA.src })).toMatch(/soluzione/);
  });
  it('senza i dati dei puzzle nel contesto non conferma nulla', () => {
    expect(verifyFact(soluzione(MATTO1), { position: () => undefined }).ok).toBe(false);
  });
  it('il formato: accettato quello giusto, rifiutati i campi che mancano o in più', () => {
    expect(validateFact(soluzione(MATTO1))).toEqual([]);
    expect(validateFact({ type: 'soluzione', puzzleId: 'x', line: ['a4e8'] }).length).toBeGreaterThan(0);
    expect(validateFact({ type: 'soluzione', puzzleId: 'x', line: [], src: 's' }).length).toBeGreaterThan(0);
    expect(validateFact({ type: 'soluzione', puzzleId: 'x', line: ['zz'], src: 's' }).length).toBeGreaterThan(0);
    expect(validateFact({ ...soluzione(MATTO1), extra: 1 }).length).toBeGreaterThan(0);
  });
});

describe('fatto matto sulla soluzione (chess.js, senza valutazione del motore)', () => {
  it('matto in 1, in 2 e con promozione', () => {
    for (const p of [MATTO1, PROMO, MATTO2]) expect(verifyFact(matto(p), DATA)).toEqual({ ok: true });
    expect((matto(MATTO2) as { inN: number }).inN).toBe(2);
    expect(sol(PROMO).line).toEqual(['g2f1q']);
    expect(sol(PROMO).side).toBe('b');
  });
  it('matto falso: la soluzione non finisce con un matto', () => {
    expect(rifiutato(matto(FORCHETTA, { inN: 2 }))).toMatch(/non è scacco matto/);
    expect(rifiutato(matto(RICATTURA, { inN: 1 }))).toMatch(/non è scacco matto/);
  });
  it('rifiutato: lato sbagliato, numero di mosse sbagliato, base di un\'altra posizione, puzzle sconosciuto', () => {
    expect(rifiutato(matto(MATTO1, { side: 'b' }))).toMatch(/lato/);
    expect(rifiutato(matto(MATTO2, { inN: 1 }))).toMatch(/in 2/);
    expect(rifiutato(matto(MATTO1, { inN: 2 }))).toMatch(/in 1/);
    expect(rifiutato(matto(MATTO1, { base: sol(MATTO2).key }))).toMatch(/base/);
    expect(rifiutato(matto(MATTO1, { puzzleId: 'nonesiste' }))).toMatch(/sconosciuto/);
  });
  it('la valutazione del motore non c\'entra: con `puzzleId` un `eval` di matto non conta, senza `puzzleId` serve', () => {
    const senzaId = { ...matto(MATTO1) } as Record<string, unknown>;
    delete senzaId['puzzleId'];
    expect(verifyFact(senzaId as Fact, DATA).ok).toBe(false); // nessuna valutazione disponibile
  });
  it('il formato: `puzzleId` facoltativo, testo non vuoto', () => {
    expect(validateFact(matto(MATTO1))).toEqual([]);
    expect(validateFact(matto(MATTO1, { puzzleId: '' as string })).length).toBeGreaterThan(0);
  });
});

describe('fatto materiale sulla soluzione, rigiocata con chess.js', () => {
  it('saldo di punti seguendo tutta la soluzione (anche con presa e promozione)', () => {
    expect(verifyFact(materiale(MATTO1, 5), DATA)).toEqual({ ok: true }); // il Bianco prende una torre (Dxe8 matto)
    expect(verifyFact(materiale(PROMO, 13), DATA)).toEqual({ ok: true }); // il pedone nero diventa donna (+8) prendendo una torre (+5)
    expect(verifyFact(materiale(FORCHETTA, 8), DATA)).toEqual({ ok: true }); // +9 seguendo la linea, ma con la risposta peggiore dell'avversario il minimo è +8
  });
  it('rifiutato: punti sbagliati, lato sbagliato', () => {
    expect(rifiutato(materiale(MATTO1, 3))).toMatch(/cambia di 5/);
    expect(rifiutato(materiale(PROMO, 8))).toMatch(/cambia di 13/);
    expect(rifiutato(materiale(MATTO1, 5, { side: 'b' }))).toMatch(/cambia di -5/); // per il Nero il saldo è -5
  });
  it('rifiutato: zero punti e punti negativi (anche se uguali al saldo reale)', () => {
    expect(rifiutato(materiale(MATTO1, 0))).toMatch(/positivi/);
    expect(rifiutato(materiale(MATTO1, -5, { side: 'b' }))).toMatch(/positivi/); // il saldo del Nero è davvero -5
    expect(rifiutato(materiale(MATTO1, -1))).toMatch(/positivi/);
  });
  it('rifiutato: la linea non è tutta la soluzione, o la base non è la posizione mostrata', () => {
    expect(rifiutato(materiale(MATTO2, 0, { line: ['f7f1', 'd3f1'] }))).toMatch(/non coincide/);
    expect(rifiutato(materiale(MATTO1, 5, { base: sol(MATTO2).key }))).toMatch(/base/);
  });
  it('rifiutato: la soluzione finisce con una presa che l\'avversario può ricatturare', () => {
    expect(rifiutato(materiale(RICATTURA, 3))).toMatch(/ricatturare/);
  });
  it('prudente: il saldo è il minimo sulle risposte dell\'avversario (ultima mossa tranquilla che lascia un pezzo in presa)', () => {
    expect(verifyFact(materiale(TRANQUILLA_SICURA, 3), DATA)).toEqual({ ok: true });
    expect(rifiutato(materiale(TRANQUILLA, 3))).toMatch(/cambia di -6/); // Txd7 dopo Dd7: +3 -9
    expect(rifiutato(materiale(TRANQUILLA, -6))).toMatch(/positivi/);
  });
  it('rifiutato: mossa illegale nella soluzione, puzzle sconosciuto', () => {
    const fen = applicaUci(ROTTO.fen, 'a7a6');
    expect(rifiutato({ type: 'materiale', base: positionKey(fen), line: ['d1d9'], side: 'w', points: 3, puzzleId: ROTTO.id })).toMatch(/illegale/);
    expect(rifiutato(materiale(MATTO1, 5, { puzzleId: 'nonesiste' }))).toMatch(/sconosciuto/);
  });
});

// ---- le frasi ---------------------------------------------------------------------------------------------

function genera(p: Puzzle, fatti: FattiSpiegazione): Explanation | undefined {
  const s = sol(p);
  const r = generaSpiegazione('puzzle', fatti, { pos: s.key, move: s.line[0]!, data: DATA, lexicon: LEX, src: ['lichess-puzzles'] });
  if (!r.ok) return undefined;
  expect(verifyExplanation(r.spiegazione, DATA, LEX).issues.map((i) => i.reason)).toEqual([]);
  expect(validateExplanation(r.spiegazione, REG)).toEqual([]);
  return r.spiegazione;
}

describe('frasi: «La soluzione è …» solo con il fatto verificato', () => {
  it('con soluzione, matto e materiale', () => {
    const x = genera(MATTO1, { soluzione: soluzione(MATTO1) as never, matto: matto(MATTO1) as never, materiale: materiale(MATTO1, 5) as never, tema: { type: 'tema', puzzleId: MATTO1.id, theme: 'mateIn1' } })!;
    expect(x).toBeDefined();
    const t = `${x.base} ${x.deep}`;
    expect(t).toMatch(/La soluzione (del puzzle )?è \[\[l:P:a4e8\]\]/);
    expect(t).toMatch(/matto in una mossa/);
    expect(t).toMatch(/Seguendo la soluzione \[\[l:P:a4e8\]\], il Bianco vince una torre/);
    expect(t).not.toMatch(/soluzione \[\[l:[^\]]*\]\]:/); // mai «soluzione L:» con i due punti
    expect(x.facts.map((f) => f.type)).toEqual(expect.arrayContaining(['soluzione', 'matto', 'materiale']));
    expect(x.template).toBe(`puzzle@${TEMPLATE_VERSION}`);
  });
  it('matto in 2: la frase cita la linea della soluzione', () => {
    const x = genera(MATTO2, { soluzione: soluzione(MATTO2) as never, matto: matto(MATTO2) as never })!;
    expect(x.deep).toMatch(/Seguendo la soluzione \[\[l:P:f7f1 d3f1 f8f1\]\], il Nero dà matto in due mosse/);
  });
  it('promozione con matto', () => {
    const x = genera(PROMO, { soluzione: soluzione(PROMO) as never, matto: matto(PROMO) as never, materiale: materiale(PROMO, 13) as never })!;
    expect(x.deep).toMatch(/\[\[l:P:g2f1q\]\]/);
    expect(x.deep).toMatch(/l'equivalente di 13 pedoni/); // con una promozione nessun nome di pezzo è provato: solo il saldo
    expect(x.deep).not.toMatch(/ vince (un|una|la|due) /);
  });
  it('solo soluzione: due frasi senza giudizio (soluzione e quante mosse)', () => {
    const x = genera(FORCHETTA, { soluzione: soluzione(FORCHETTA) as never })!;
    expect(x.deep).toMatch(/La soluzione (del puzzle )?è \[\[l:P:a5b3 a1a7 a8a7\]\]/);
    expect(x.deep).toMatch(/deve trovare due mosse|gioca due mosse/);
    expect(x.deep).not.toMatch(/matto|vince|perde|guadagna/i);
  });
  it('senza il fatto soluzione: nessuna linea scritta, matto e materiale non compaiono', () => {
    const r = genera(MATTO1, { matto: matto(MATTO1) as never, materiale: materiale(MATTO1, 5) as never, tema: { type: 'tema', puzzleId: MATTO1.id, theme: 'mateIn1' } });
    expect(r).toBeUndefined(); // né «La soluzione è» né «Seguendo la soluzione»: restano 0 frasi (mateIn1 non ha una frase di tema)
  });
  it('con tema e senza soluzione: solo il tema, che il modello dice "non abbastanza" se non ci sono 2 frasi', () => {
    const s = sol(FORCHETTA);
    const r = generaSpiegazione('puzzle', { tema: { type: 'tema', puzzleId: FORCHETTA.id, theme: 'fork' } }, { pos: s.key, move: s.line[0]!, data: DATA, lexicon: LEX, src: ['lichess-puzzles'] });
    expect(r.ok).toBe(false);
  });
  it('un fatto falso toglie la sua frase: matto falso, linea diversa, matto o materiale senza `puzzleId`', () => {
    const falso = genera(FORCHETTA, { soluzione: soluzione(FORCHETTA) as never, matto: matto(FORCHETTA, { inN: 2 }) as never, materiale: materiale(FORCHETTA, 3) as never })!;
    expect(falso).toBeDefined();
    expect(`${falso.base} ${falso.deep}`).not.toMatch(/matto|vince|guadagna|materiale/i);
    expect(falso.facts.map((f) => f.type)).toEqual(['soluzione']);
    const diversa = genera(FORCHETTA, { soluzione: soluzione(FORCHETTA, { line: ['a5b3', 'a1a7'] }) as never });
    expect(diversa).toBeUndefined();
    const { puzzleId: _p, ...m } = matto(MATTO1) as Extract<Fact, { type: 'matto' }>;
    const senzaId = genera(MATTO1, { soluzione: soluzione(MATTO1) as never, matto: m as never });
    expect(senzaId?.deep ?? '').not.toMatch(/matto/i);
  });
  it('un testo scritto a mano con un giudizio non provato resta rifiutato dalla verifica', () => {
    const s = sol(FORCHETTA);
    const x: Explanation = {
      pos: s.key, move: s.line[0]!, type: 'puzzle', author: 'auto', base: 'Il Nero dà matto in due mosse [[f:1]].', deep: 'La soluzione è [[l:P:a5b3 a1a7 a8a7]] [[f:2]]. Il Nero dà matto [[f:1]].',
      facts: [matto(FORCHETTA, { inN: 2 }), soluzione(FORCHETTA)], src: ['lichess-puzzles'], template: 'puzzle@9',
    };
    expect(verifyExplanation(x, DATA, LEX).ok).toBe(false);
  });
});

describe('tema della lezione', () => {
  // PROVA: la riga vera lCNWs con un secondo tema aggiunto, per avere due temi nominabili.
  const due = { ...FORCHETTA, themes: ['fork', 'pin'] };
  const testo = (p: Puzzle, tema?: string) => spiegaPuzzle(p, LEX, tema)!.base;

  it('nomina il tema della lezione se il puzzle ce l’ha, altrimenti il primo dell’elenco', () => {
    expect(testo(due)).toContain('la forchetta');
    expect(testo(due, 'pin')).toContain("l'inchiodatura");
    expect(testo(due, 'pin')).not.toContain('la forchetta');
    expect(testo(due, 'skewer')).toContain('la forchetta');
  });
  it('lezione sul matto: non si nomina un altro tema, resta il matto', () => {
    expect(testo(MATTO2)).toContain('la forchetta');
    expect(testo(MATTO2, 'mateIn2')).not.toContain('la forchetta');
    expect(testo(MATTO2, 'mateIn2')).toContain('matto');
  });
});
