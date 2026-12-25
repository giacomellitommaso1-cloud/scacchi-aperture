import { render } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { casePezzi, FattiPiano, quotaAParole, riassunto, righeStruttura, spinte, type Evidenza, type FattiDelPiano } from './fatti-piano';

// Fixture: posizioni e numeri inventati per la sola prova del testo, nessun contenuto di studio.
const vuoto: FattiDelPiano = {
  key: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',
  mainLine: [],
  castling: null,
  pieceSquares: [],
  pawnPushes: [],
  structure: { centralPawns: 4, openFiles: [], halfOpenFiles: [], isolated: [], doubled: [], passed: [] },
};

describe('fatti della scheda', () => {
  const radice = document.createElement('div');
  afterEach(() => render(null, radice));
  const monta = (piano: FattiDelPiano, onEvidenzia: (e: Evidenza | null) => void = () => {}, notazione: 'simboli' | 'lettere' = 'lettere') =>
    act(() => render(<FattiPiano piano={piano} notazione={notazione} evidenza={null} onEvidenzia={onEvidenzia} />, radice));
  const gruppo = (id: string) => radice.querySelector(`[data-testid="fatti-${id}"]`);

  it('tutto vuoto: resta solo l’arrocco non disponibile', () => {
    monta(vuoto);
    expect(radice.textContent).toBe('Nelle partite dei maestri, dopo questa aperturaArrocco: dato non disponibile');
  });

  it('arrocco a parole, senza percentuali, anche a zero', () => {
    monta({ ...vuoto, castling: { w: 1, b: 0 }, castlingReach: 0.3 });
    expect(gruppo('arrocco')!.textContent).toContain('Bianco: quasi sempre');
    expect(gruppo('arrocco')!.textContent).toContain('Nero: quasi mai');
    expect(gruppo('arrocco')!.textContent).not.toContain('%');
    expect([0.95, 0.7, 0.51, 0.5, 0.3, 0.05, 0.04].map(quotaAParole)).toEqual([
      'quasi sempre', 'molto spesso', 'più di una volta su due', 'a volte', 'a volte', 'di rado', 'quasi mai',
    ]);
  });

  it('arrocco: dice su quante partite poggia, per difetto', () => {
    for (const [reach, n] of [[0.2, 20], [0.29, 29], [0.309, 30], [1, 100]] as const) {
      monta({ ...vuoto, castling: { w: 1, b: 1 }, castlingReach: reach });
      expect(gruppo('arrocco')!.textContent).toContain(`Il dato si basa su linee che coprono almeno ${n} partite su 100.`);
    }
  });

  it('arrocco: senza copertura (dati vecchi) o sotto la soglia non è disponibile', () => {
    for (const piano of [{}, { castlingReach: 0 }, { castlingReach: 0.199 }]) {
      monta({ ...vuoto, castling: { w: 1, b: 1 }, ...piano });
      expect(gruppo('arrocco')).toBeNull();
      expect(radice.querySelector('[data-testid="piano-senza-arrocco"]')!.textContent).toBe('Arrocco: dato non disponibile');
    }
  });

  it('non promette un ordine; delle spinte dice che arrivano più avanti', () => {
    monta({ ...vuoto, pieceSquares: [{ piece: 'N', color: 'w', square: 'f3', weight: 1 }], pawnPushes: [{ uci: 'd2d4', weight: 1 }] });
    expect(radice.textContent).not.toContain('a partire dalla');
    expect(gruppo('pezzi')!.textContent).toContain('tra le linee più giocate');
    expect(gruppo('pedoni')!.textContent).toContain('Arrivano più avanti nella partita');
  });

  it('cavalli e alfieri per colore, i più frequenti, sopra la soglia; senza colore non si mostrano', () => {
    const q = (color: 'w' | 'b', square: string, weight: number) => ({ piece: 'N' as const, color, square, weight });
    const c = casePezzi([q('w', 'a3', 0.2), q('w', 'b3', 0.9), q('w', 'c3', 0.5), q('w', 'd3', 0.3), q('b', 'e6', 0.05),
      { piece: 'B', square: 'f4', weight: 0.9 } as never]);
    expect(c.w.map((v) => v.san)).toEqual(['Nb3', 'Nc3', 'Nd3']);
    expect(c.b).toEqual([]);
  });

  it('spinte: il colore viene dalla direzione, catture e promozioni dall’UCI', () => {
    const p = spinte([
      { uci: 'd2d4', weight: 0.5 }, { uci: 'e5d4', weight: 0.9 }, { uci: 'b7a8q', weight: 0.1 }, { uci: 'c7c5', weight: 0.2 },
      { uci: 'a2a3', weight: 0.4 }, { uci: 'h2h3', weight: 0.3 },
    ]);
    expect(p.w.map((v) => v.san)).toEqual(['d4', 'a3', 'h3']);
    expect(p.b.map((v) => v.san)).toEqual(['exd4', 'c5']);
    expect(spinte([{ uci: 'b7a8q', weight: 1 }]).w[0]!.san).toBe('bxa8=Q');
  });

  it('spinte sotto la soglia non si mostrano; a gruppo vuoto il gruppo non c’è', () => {
    expect(spinte([{ uci: 'd2d4', weight: 0.099 }, { uci: 'c7c5', weight: 0.1 }])).toMatchObject({ w: [], b: [{ san: 'c5' }] });
    monta({ ...vuoto, pawnPushes: [{ uci: 'd2d4', weight: 0.07 }] });
    expect(gruppo('pedoni')).toBeNull();
  });

  it('il riassunto dice solo le case dei riquadri, e solo se ce ne sono', () => {
    const q = (piece: 'N' | 'B', color: 'w' | 'b', square: string, weight: number) => ({ piece, color, square, weight });
    const frase = () => radice.querySelector('[data-testid="piano-riassunto"]')?.textContent;
    monta(vuoto);
    expect(frase()).toBeUndefined();
    monta({ ...vuoto, pieceSquares: [q('N', 'w', 'f3', 0.9), q('N', 'w', 'c3', 0.8), q('B', 'w', 'c4', 0.7), q('N', 'b', 'e4', 0.6)] });
    expect(frase()).toBe('Nelle linee più giocate, i cavalli del Bianco vanno più spesso in f3 o c3 e gli alfieri in c4. I cavalli del Nero vanno più spesso in e4.');
    // a4 e b3 hanno lo stesso colore: un solo alfiere; c4 e f4 no.
    monta({ ...vuoto, pieceSquares: [q('B', 'w', 'a4', 0.9), q('B', 'w', 'b3', 0.8)] });
    expect(frase()).toBe('Nelle linee più giocate, gli alfieri del Bianco vanno più spesso in a4 o b3.');
    expect(gruppo('pezzi')!.textContent).toContain('stesso pezzo');
    monta({ ...vuoto, pieceSquares: [q('B', 'w', 'c4', 0.9), q('B', 'w', 'f4', 0.8)] });
    expect(frase()).toContain('in c4 o f4');
    expect(gruppo('pezzi')!.textContent).not.toContain('stesso pezzo');
  });

  it('riassunto: una o più case, un solo colore o tipo di pezzo, senza contare i pezzi', () => {
    const q = (piece: 'N' | 'B', color: 'w' | 'b', ...case_: string[]) => case_.map((square, i) => ({ piece, color, square, weight: 0.9 - i / 10 }));
    const frase = (pieceSquares: FattiDelPiano['pieceSquares']) => riassunto(casePezzi(pieceSquares));
    expect(frase([])).toBeNull();
    expect(frase(q('N', 'w', 'f3'))).toBe('Nelle linee più giocate, i cavalli del Bianco vanno più spesso in f3.');
    expect(frase(q('N', 'w', 'c3', 'f3', 'e4'))).toBe('Nelle linee più giocate, i cavalli del Bianco vanno più spesso in c3, f3 o e4.');
    expect(frase(q('B', 'b', 'e7'))).toBe('Nelle linee più giocate, gli alfieri del Nero vanno più spesso in e7.');
    expect(frase([...q('N', 'b', 'f6', 'c6'), ...q('B', 'b', 'e7')]))
      .toBe('Nelle linee più giocate, i cavalli del Nero vanno più spesso in f6 o c6 e gli alfieri in e7.');
  });

  it('un solo colore: per l’altro si dice che non c’è nulla di abbastanza frequente', () => {
    monta({ ...vuoto, pawnPushes: [{ uci: 'c7c5', weight: 1 }] });
    expect(gruppo('pedoni')!.querySelector('[data-colore="w"]')!.textContent).toBe('Bianconessuna mossa di pedone abbastanza frequente');
    expect(gruppo('pedoni')!.querySelector('[data-colore="b"] button')).not.toBeNull();
    expect(gruppo('pezzi')).toBeNull();
    expect(gruppo('struttura')).toBeNull();
  });

  it('struttura: solo ciò che c’è, col colore letto dalla posizione alla fine della linea', () => {
    // Dopo exd5: il Bianco ha un pedone in d5 (doppiato con d2) e nessuno sulla colonna e.
    const piano: FattiDelPiano = {
      ...vuoto,
      mainLine: ['e2e4', 'd7d5', 'e4d5'],
      structure: { centralPawns: 3, openFiles: ['a'], halfOpenFiles: ['b:d', 'w:e'], isolated: [], doubled: ['d2', 'd5'], passed: ['d5'] },
    };
    expect(righeStruttura(piano).map((r) => `${r.nome}: ${r.valore}`)).toEqual([
      'Colonne aperte: a', 'Colonne semiaperte: per il Bianco: e; per il Nero: d', 'Pedoni doppiati: Bianco d2, d5', 'Pedoni passati: Bianco d5',
    ]);
    const nero = righeStruttura({ ...piano, structure: { ...piano.structure, isolated: ['a2', 'a7'] } });
    expect(nero.find((r) => r.id === 'isolati')!.valore).toBe('Bianco a2; Nero a7');
    monta(piano);
    expect(gruppo('struttura')!.textContent).toContain('Pedoni alla fine della linea più giocata');
    expect(gruppo('struttura')!.textContent).not.toContain('isolati');
  });

  it('toccando una voce si evidenzia la casa o la mossa', () => {
    const viste: (Evidenza | null)[] = [];
    monta({ ...vuoto, pieceSquares: [{ piece: 'N', color: 'b', square: 'f6', weight: 1 }], pawnPushes: [{ uci: 'd2d4', weight: 1 }] }, (e) => viste.push(e));
    radice.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.click());
    expect(viste[0]!.cerchi).toEqual([{ casa: 'f6', tipo: 'alternativa' }]);
    expect(viste[1]!.frecce).toEqual([{ da: 'd2', a: 'd4', tipo: 'alternativa' }]);
  });

  it('notazione: simboli come icone, lettere come testo', () => {
    const piano: FattiDelPiano = { ...vuoto, pieceSquares: [{ piece: 'N', color: 'w', square: 'f3', weight: 1 }] };
    monta(piano, () => {}, 'simboli');
    expect(radice.querySelector('.pezzo-icona')).not.toBeNull();
    monta(piano, () => {}, 'lettere');
    expect(radice.querySelector('button')!.textContent).toBe('Nf3');
    expect(radice.querySelector('.pezzo-icona')).toBeNull();
  });
});
