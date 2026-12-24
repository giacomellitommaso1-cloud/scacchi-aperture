// Test delle funzioni pure dei controlli del corso (scripts/lib/corso-controlli.ts), con posizioni costruite a mano.
// Ogni test cambia un solo difetto. Le lezioni vere del modulo Basi sono in corso-basi.test.ts.
import { describe, expect, it } from 'vitest';
import { mosseAttese, problemiEsempio, problemiLezione, problemiPosizione, mossaSpeciale } from './corso-controlli';
import type { ContestoCorso } from './corso-controlli';
import { Chess } from 'chess.js';
import { positionKey } from '../../src/core/chess';
import type { CheckMigliorabile } from '../../src/core/chess';
import { registryFrom } from '../../src/core/model';
import { posizioniDaValutare } from './corso-valutazioni';
import { FONTI_PROVA } from './validate/contesto-prova';

const FEN_A = 'k7/8/8/8/8/8/8/4K2R w - - 0 1';
const FEN_B = '8/k7/8/8/8/8/8/4K2R w - - 1 2';
const H1_TUTTE = ['h1h2', 'h1h3', 'h1h4', 'h1h5', 'h1h6', 'h1h7', 'h1h8', 'h1g1', 'h1f1'];

const ctxFinto: ContestoCorso = {
  fonti: new Set(['T1']),
  puzzleDelTema: (t) => (t === 'mateIn1' ? 2 : undefined),
  principi: new Map([['sicurezza-re', 'sicurezzaRe'], ['torri-collegate', 'torriCollegate'], ['stesso-pezzo', 'stessoPezzo'], ['pezzi-indifesi', 'pezziIndifesi']]),
  puzzle: (id) => {
    if (id === 'pzA') return { fen: 'k7/8/8/8/8/8/8/4K2R b - - 0 1', moves: ['a8a7', 'h1h7'] };
    if (id === 'pzUna') return { fen: 'k7/8/8/8/8/8/8/4K2R b - - 0 1', moves: ['a8a7'] };
    return undefined;
  },
};
// Posizioni verificate con chess.js (scratchpad, non nel repository): ognuna ha le mosse attese indicate nei test.
const MATTO_IN_UNO = '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1'; // solo Ra8 è matto
const STALLO_IN_UNO = 'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1'; // Qc7 e Qf4 lasciano il re nero in stallo
const MATERIALE = 'k6q/5p2/8/8/2B5/8/8/4K2R w - - 0 1'; // Rxh8 (donna, 9) e Bxf7 (pedone): vince la donna
const PROMOZIONE = 'k7/4P3/8/8/8/8/8/7K w - - 0 1'; // e7 può promuovere in quattro pezzi
const ARROCCO = '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1'; // arrocco corto e lungo possibili

const esempio = (mod: Record<string, unknown> = {}): Record<string, unknown> => ({
  type: 'esempio', fen: FEN_A, prompt: 'Dai scacco.', expect: ['h1h8'], check: 'scacco', src: 'T1', ...mod,
});
const motivi = (p: Record<string, unknown>, ctx: ContestoCorso = ctxFinto): string[] => problemiEsempio(p, ctx).map((x) => `${x.tipo}: ${x.motivo}`);

describe('legalità della posizione (problemiPosizione)', () => {
  it('boccia le posizioni sbagliate della prima versione e accetta una buona', () => {
    expect(problemiPosizione('7k/8/5QK1/8/8/8/8/8 w - - 0 1')).toContain('il lato che non muove è sotto scacco');
    expect(problemiPosizione('7k/8/6K1/8/8/8/8/Q7 w - - 0 1')).toContain('il lato che non muove è sotto scacco');
    expect(problemiPosizione('k7/8/8/8/8/8/8/R3K2R w KQ - 0 1')).toContain('il lato che non muove è sotto scacco');
    expect(problemiPosizione('7k/8/5K2/8/8/8/8/6Q1 w - - 0 1')).toEqual([]);
    expect(problemiPosizione('4k3/8/8/8/8/8/8/8 w - - 0 1')).toContain('serve esattamente un re per colore');
    expect(problemiPosizione('k6P/8/8/8/8/8/8/7K w - - 0 1')).toContain("pedone sulla prima o sull'ottava traversa");
    expect(problemiPosizione('4k3/8/8/8/8/8/8/4K3 w KQ - 0 1')).not.toEqual([]);
    expect(problemiPosizione('k7/8/8/3pP3/8/8/8/7K w - d6 0 1')).toEqual([]);
    expect(problemiPosizione('k7/8/8/4P3/8/8/8/7K w - d6 0 1')).not.toEqual([]);
  });
  it('en passant: case dietro non vuote, traversa sbagliata, pedone assente', () => {
    expect(problemiPosizione('k7/8/3n4/3pP3/8/8/8/7K w - d6 0 1')).toContain('en passant con le case dietro il pedone non vuote');
    expect(problemiPosizione('k7/3n4/8/3pP3/8/8/8/7K w - d6 0 1')).toContain('en passant con le case dietro il pedone non vuote');
    expect(problemiPosizione('k7/8/8/3pP3/8/8/8/7K w - d3 0 1')).toContain('casa en passant sulla traversa sbagliata');
    expect(problemiPosizione('k7/8/8/3pP3/8/8/8/7K w - e6 0 1')).not.toEqual([]);
  });
  it('conteggio dei pedoni e dei pezzi promossi', () => {
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPPPP/K6P w - - 0 1')).toContain('più di 8 pedoni (bianco)');
    expect(problemiPosizione('k7/pppppppp/p7/8/8/8/8/7K w - - 0 1')).toContain('più di 8 pedoni (nero)');
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPPPP/QQK5 w - - 0 1')).toContain('pedoni più pezzi promossi oltre 8 (bianco)');
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPPP1/QK6 w - - 0 1')).toEqual([]);
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPP2/NNNNNK2 w - - 0 1')).toContain('pedoni più pezzi promossi oltre 8 (bianco)');
  });
  it('FEN rotte: campi mancanti, righe sbagliate, chess.js che non la carica', () => {
    expect(problemiPosizione('k7/8/8/8/8/8/8/K7 w')).toContain('FEN incompleta (servono 4 campi)');
    expect(problemiPosizione('k7/8/8/8/8/8/8 w - - 0 1')).toContain('la scacchiera non ha 8 righe');
    expect(problemiPosizione('k7/8/8/8/8/8/8/K7 x - - 0 1')).not.toEqual([]);
  });
});

describe('mosse attese (mosseAttese) secondo il check', () => {
  it('scacco, mosse-legali, e le mosse legali sono quelle di chess.js', () => {
    expect(mosseAttese(FEN_A, 'scacco')).toEqual(['h1h8']);
    expect(mosseAttese(FEN_A, 'mosse-legali', 'h1').sort()).toEqual([...H1_TUTTE].sort());
    expect(mosseAttese(FEN_B, 'scacco')).toEqual(['h1h7']);
  });
  it('matto: la mossa che dà matto in uno; in una posizione senza matto nessuna', () => {
    expect(mosseAttese(MATTO_IN_UNO, 'matto')).toEqual(['a1a8']);
    expect(mosseAttese(FEN_A, 'matto')).toEqual([]);
  });
  it('stallo: le mosse che lasciano il re nero in stallo; in una posizione senza stallo nessuna', () => {
    expect(mosseAttese(STALLO_IN_UNO, 'stallo').sort()).toEqual(['c1c7', 'c1f4']);
    expect(mosseAttese(FEN_A, 'stallo')).toEqual([]);
  });
  it('materiale: la cattura del pezzo di valore più alto; senza catture nessuna', () => {
    expect(mosseAttese(MATERIALE, 'materiale')).toEqual(['h1h8']);
    expect(mosseAttese(FEN_A, 'materiale')).toEqual([]);
  });
  it('regole speciali: arrocco con flag k/q, presa al varco con flag e, promozione col pezzo', () => {
    expect(mossaSpeciale('8/3k4/8/8/8/8/8/R3K2R w KQ - 0 1', 'e1g1')?.flags).toContain('k');
    expect(mossaSpeciale('8/3k4/8/8/8/8/8/R3K2R w KQ - 0 1', 'e1c1')?.flags).toContain('q');
    expect(mossaSpeciale('k7/8/4p3/3pP3/8/8/8/7K w - d6 0 1', 'e5d6')?.flags).toContain('e');
    expect(mossaSpeciale('k7/4P3/8/8/8/8/8/7K w - - 0 1', 'e7e8n')?.promotion).toBe('n');
    expect(mossaSpeciale(FEN_A, 'h1h5')).toBeDefined();
    expect(mossaSpeciale(FEN_A, 'a1a2')).toBeUndefined();
  });
});

describe('esempi (problemiEsempio): posizione, check, expect, fonte, puzzle', () => {
  it('un esempio giusto non dà problemi', () => {
    expect(motivi(esempio())).toEqual([]);
    expect(motivi(esempio({ check: 'mosse-legali', expect: H1_TUTTE }))).toEqual([]);
  });
  it('posizione illegale: il lato che non muove è sotto scacco', () => {
    expect(motivi(esempio({ fen: '7k/8/5QK1/8/8/8/8/8 w - - 0 1' }))).toEqual(['legalita: il lato che non muove è sotto scacco']);
  });
  it('expect incompleto, con una mossa in più, vuoto o con una mossa ripetuta', () => {
    expect(motivi(esempio({ check: 'mosse-legali', expect: H1_TUTTE.slice(1) }))[0]).toMatch(/^expect: expect non coincide .*mancano h1h2/);
    expect(motivi(esempio({ expect: ['h1h8', 'h1g1'] }))[0]).toMatch(/in più h1g1/);
    expect(motivi(esempio({ expect: [] }))).toEqual(['expect: expect vuoto']);
    expect(motivi(esempio({ expect: ['h1h8', 'h1h8'] }))).toContain('expect: mossa ripetuta in expect: h1h8');
  });
  it('check falso: dichiarato «matto», ma la mossa dà solo scacco; check sconosciuto', () => {
    expect(motivi(esempio({ check: 'matto' }))[0]).toMatch(/^expect: .*«matto»/);
    expect(motivi(esempio({ check: 'xyz' }))).toEqual(['check: check sconosciuto: xyz']);
  });
  it('mosse-legali con mosse da case diverse', () => {
    expect(motivi(esempio({ check: 'mosse-legali', expect: ['h1h8', 'e1d2'] }))).toEqual(['expect: mosse-legali: le mosse di expect non partono tutte dalla stessa casa']);
  });
  it('fonte assente o non nel registro', () => {
    expect(motivi(esempio({ src: 'FANTASMA' }))).toEqual(['fonte: src "FANTASMA" non presente nel registro delle fonti']);
    const { src: _tolta, ...senza } = esempio();
    expect(motivi(senza)).toEqual(['fonte: src mancante']);
  });
  it('matto e stallo: con la mossa giusta nessun problema; con una mossa che non dà matto o stallo, scarto', () => {
    expect(motivi(esempio({ fen: MATTO_IN_UNO, check: 'matto', expect: ['a1a8'] }))).toEqual([]);
    expect(motivi(esempio({ fen: MATTO_IN_UNO, check: 'matto', expect: ['a1a2'] }))).toEqual([
      'expect: expect non coincide con le mosse che soddisfano «matto»: mancano a1a8; in più a1a2',
    ]);
    expect(motivi(esempio({ fen: STALLO_IN_UNO, check: 'stallo', expect: ['c1c7', 'c1f4'] }))).toEqual([]);
    expect(motivi(esempio({ fen: STALLO_IN_UNO, check: 'stallo', expect: ['c1c8'] }))).toEqual([
      'expect: expect non coincide con le mosse che soddisfano «stallo»: mancano c1c7, c1f4; in più c1c8',
    ]);
  });
  it('materiale: la cattura del pezzo più alto è giusta; una cattura di valore minore o nessuna cattura è uno scarto', () => {
    expect(motivi(esempio({ fen: MATERIALE, check: 'materiale', expect: ['h1h8'] }))).toEqual([]);
    expect(motivi(esempio({ fen: MATERIALE, check: 'materiale', expect: ['c4f7'] }))).toEqual([
      'expect: expect non coincide con le mosse che soddisfano «materiale»: mancano h1h8; in più c4f7',
    ]);
    expect(motivi(esempio({ fen: MATERIALE, check: 'materiale', expect: ['h1h8', 'c4f7'] }))).toEqual([
      'expect: expect non coincide con le mosse che soddisfano «materiale»: mancano nessuna; in più c4f7',
    ]);
    expect(motivi(esempio({ check: 'materiale', expect: ['h1h8'] }))).toEqual([
      'expect: expect non coincide con le mosse che soddisfano «materiale»: mancano nessuna; in più h1h8',
    ]);
  });
  it('percorso completo con promozione (e7e8q): «mosse-legali» dalla casa e7 vuole le quattro promozioni', () => {
    const quattro = ['e7e8q', 'e7e8r', 'e7e8b', 'e7e8n'];
    expect(motivi(esempio({ fen: PROMOZIONE, check: 'mosse-legali', expect: quattro }))).toEqual([]);
    // prova negativa: solo la donna, le altre tre promozioni mancano
    const solo = motivi(esempio({ fen: PROMOZIONE, check: 'mosse-legali', expect: ['e7e8q'] }));
    expect(solo).toHaveLength(1);
    expect(solo[0]).toMatch(/^expect: .*«mosse-legali»: mancano e7e8n, e7e8b, e7e8r; in più nessuna$/);
  });
  it('percorso completo con arrocco (e1g1): «mosse-legali» dalla casa e1 include l\'arrocco solo con il diritto', () => {
    const daE1 = ['e1d1', 'e1d2', 'e1e2', 'e1f2', 'e1f1', 'e1c1', 'e1g1'];
    expect(motivi(esempio({ fen: ARROCCO, check: 'mosse-legali', expect: daE1 }))).toEqual([]);
    // prova negativa 1: l'arrocco corto manca in expect
    expect(motivi(esempio({ fen: ARROCCO, check: 'mosse-legali', expect: daE1.filter((m) => m !== 'e1g1') }))).toEqual([
      'expect: expect non coincide con le mosse che soddisfano «mosse-legali»: mancano e1g1; in più nessuna',
    ]);
    // prova negativa 2: senza diritti di arrocco e1g1 non è legale, quindi in expect è in più
    const senzaDiritti = motivi(esempio({ fen: '4k3/8/8/8/8/8/8/R3K2R w - - 0 1', check: 'mosse-legali', expect: daE1 }));
    expect(senzaDiritti).toHaveLength(1);
    expect(senzaDiritti[0]).toMatch(/in più .*e1g1/);
  });
  it('puzzleId: la FEN è la posizione mostrata e la soluzione è in expect', () => {
    expect(motivi(esempio({ fen: FEN_B, expect: ['h1h7'], puzzleId: 'pzA' }))).toEqual([]);
    expect(motivi(esempio({ puzzleId: 'pzA' }))[0]).toMatch(/^puzzle: la FEN non è la posizione mostrata/);
    expect(motivi(esempio({ fen: FEN_B, check: 'mosse-legali', expect: ['h1h2'], puzzleId: 'pzA' }))).toContain('puzzle: la soluzione dell\'archivio (h1h7) non è tra le mosse di expect');
    expect(motivi(esempio({ fen: FEN_B, expect: ['h1h7'], puzzleId: 'nessuno' }))).toEqual(['puzzle: puzzle "nessuno" non trovato nell\'archivio']);
    expect(motivi(esempio({ fen: FEN_B, expect: ['h1h7'], puzzleId: 7 }))).toEqual(['puzzle: puzzleId deve essere l\'id di un puzzle']);
    // puzzle di una sola mossa: la posizione è giusta ma non c'è soluzione da confrontare: è un problema, non un controllo saltato
    expect(motivi(esempio({ fen: FEN_B, expect: ['h1h7'], puzzleId: 'pzUna' }))).toEqual([
      'puzzle: puzzle "pzUna" con una sola mossa: manca la soluzione da confrontare con expect',
    ]);
  });
});

describe('check «principio»', () => {
  const ARROCCO_CORTO = 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1'; // solo e1g1 porta il re in g con la torre in f
  const DONNA = '4k3/8/8/8/8/8/4K3/R2Q3R w - - 0 1'; // le dieci mosse della donna che lasciano la prima traversa o... collegano le torri
  const DONNA_MOSSE = ['d1c2', 'd1b3', 'd1a4', 'd1d2', 'd1d3', 'd1d4', 'd1d5', 'd1d6', 'd1d7', 'd1d8'];
  // Valutazioni di prova, tutte pari (nessuna mossa perde): la divisione in `avoid` è provata in corso-valutazioni.test.ts.
  const casi: [string, CheckMigliorabile][] = [[ARROCCO_CORTO, 'sicurezzaRe'], [DONNA, 'torriCollegate'], [FEN_A, 'sicurezzaRe']];
  const voci: Record<string, unknown> = {};
  for (const [fen, check] of casi) {
    for (const p of posizioniDaValutare(fen, check)) {
      const m = new Chess(p.fen).moves({ verbose: true })[0]!;
      voci[positionKey(p.fen)] = { data: '2026-12-18T01:00:00Z', eval: { src: 'S3', depth: 20, nodes: 1, multipv: 1, pvs: [{ moves: [m.from + m.to + (m.promotion ?? '')], cp: 0 }] } };
    }
  }
  const ctxEval: ContestoCorso = { ...ctxFinto, valutazioni: { voci, fonti: registryFrom(FONTI_PROVA) } };
  const motivi = (p: Record<string, unknown>, ctx: ContestoCorso = ctxEval): string[] => problemiEsempio(p, ctx).map((x) => `${x.tipo}: ${x.motivo}`);
  const principio = (mod: Record<string, unknown> = {}): Record<string, unknown> => esempio({ fen: ARROCCO_CORTO, check: 'principio', principle: 'sicurezza-re', expect: ['e1g1'], ...mod });
  it('accetta expect esatto per un principio esistente e ammesso', () => {
    expect(motivi(principio())).toEqual([]);
    expect(motivi(principio({ fen: DONNA, principle: 'torri-collegate', expect: DONNA_MOSSE }))).toEqual([]);
    expect(mosseAttese(ARROCCO_CORTO, 'principio', undefined, 'sicurezzaRe')).toEqual(['e1g1']);
  });
  it('mossa in più in expect', () => {
    const m = motivi(principio({ expect: ['e1g1', 'e1f1'] }));
    expect(m).toHaveLength(1);
    expect(m[0]).toMatch(/^expect: .*«principio».*mancano nessuna; in più e1f1/);
  });
  it('mossa mancante in expect', () => {
    const m = motivi(principio({ fen: DONNA, principle: 'torri-collegate', expect: DONNA_MOSSE.slice(1) }));
    expect(m).toHaveLength(1);
    expect(m[0]).toMatch(/mancano d1c2; in più nessuna/);
  });
  it('principio inesistente, escluso, mancante o usato con un altro check', () => {
    expect(motivi(principio({ principle: 'boh' }))).toEqual(['check: principio "boh" non presente in principi.json']);
    expect(motivi(principio({ principle: 'stesso-pezzo' }))[0]).toMatch(/^check: principio "stesso-pezzo" escluso dal check 'principio': serve la storia/);
    expect(motivi(principio({ principle: 'pezzi-indifesi' }))[0]).toMatch(/escluso dal check 'principio': il calcolo è statico/);
    expect(motivi(principio({ principle: undefined }))).toEqual(["check: check 'principio' richiede principle (id di un principio)"]);
    expect(motivi(esempio({ principle: 'sicurezza-re' }))).toEqual(["check: principle si usa solo con check 'principio'"]);
  });
  it('senza principi nel contesto nessun principio esiste', () => {
    expect(motivi(principio(), { ...ctxEval, principi: undefined })).toEqual(['check: principio "sicurezza-re" non presente in principi.json']);
  });
  it('chi muove sotto scacco: esempio scartato con un messaggio chiaro; senza scacco accettato', () => {
    const conScacco = principio({ fen: '4r1k1/8/8/8/1b6/8/4N3/4K3 w - - 0 1', principle: 'torri-collegate', expect: ['e1d1'] });
    expect(motivi(conScacco)).toEqual(["check: check 'principio' non ammesso con chi muove sotto scacco"]);
    expect(motivi(principio())).toEqual([]);
  });
  it('principio senza mosse che migliorano: expect non vuoto è sbagliato', () => {
    expect(motivi(principio({ fen: FEN_A, expect: ['h1h8'] }))[0]).toMatch(/mancano nessuna; in più h1h8/);
  });
});

describe('lezioni (problemiLezione): esercizi e struttura', () => {
  const lezione = (steps: unknown[]): unknown => ({ id: 'prova', module: 'basi', order: 1, title: 'Prova', status: 'bozza', steps });
  it('esercizi: tema con il file, tema del corso, count non più alto dei puzzle', () => {
    expect(problemiLezione(lezione([{ type: 'esercizi', theme: 'mateIn1', count: 2 }]), ctxFinto)).toEqual([]);
    expect(problemiLezione(lezione([{ type: 'esercizi', theme: 'nonesiste', count: 1 }]), ctxFinto).map((p) => p.motivo)).toEqual([
      'passo 1: tema "nonesiste" non è un tema del corso',
    ]);
    expect(problemiLezione(lezione([{ type: 'esercizi', theme: 'fork', count: 1 }]), ctxFinto).map((p) => p.motivo)).toEqual([
      'passo 1: tema "fork" senza file di puzzle (public/data/puzzles/t-fork.json.gz)',
    ]);
    expect(problemiLezione(lezione([{ type: 'esercizi', theme: 'mateIn1', count: 3 }]), ctxFinto).map((p) => p.motivo)).toEqual([
      'passo 1: count 3 più alto dei puzzle del tema "mateIn1" (2)',
    ]);
  });
  it('passo di tipo sconosciuto o lezione senza passi', () => {
    expect(problemiLezione(lezione([{ type: 'video' }]), ctxFinto)[0]?.tipo).toBe('struttura');
    expect(problemiLezione({ id: 'x' }, ctxFinto)).toEqual([{ tipo: 'struttura', motivo: 'lezione senza elenco di passi' }]);
  });
});
