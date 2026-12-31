// Test di V6 (spiegazioni): verifica con `core/explain` di ogni spiegazione pubblicata. Dati di prova inventati.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { CHIAVE_INIZIALE } from './ricostruzione';
import { ctxProva } from './contesto-prova';
import { fontiNelTesto, v6Spiegazioni } from './v6-spiegazioni';

const INIT = CHIAVE_INIZIALE;
const LEGGERA = { formatVersion: 1, roots: [{ root: 'vince', status: 'approvato', src: 'T1', confirm: ['materiale:+'] }] };

/** Spiegazione automatica valida: markup con una linea legale, due frasi nella versione approfondita. */
function spiegazione(mod: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    pos: INIT, move: 'e2e4', type: 'mossa', author: 'auto',
    base: 'Si gioca [[l:P:e2e4 e7e5]].', deep: 'Si gioca [[l:P:e2e4 e7e5]]. La linea resta aperta.', facts: [], src: ['S1'], template: 'test',
    ...mod,
  };
}
const pos = (explanations: Record<string, unknown>): Record<string, unknown> => ({ records: [{ key: INIT, explanations }] });
/** `lessico` = null: il file del lessico non c'è. */
const esegui = (explanations: Record<string, unknown>, lessico: unknown = LEGGERA) => {
  const file: Record<string, unknown> = { 'public/data/pos/00.json.gz': pos(explanations) };
  if (lessico !== null) file['data/manual/lessico-giudizi.json'] = lessico;
  return v6Spiegazioni.esegui(ctxProva(file));
};

describe('V6: spiegazioni', () => {
  it('spiegazione valida: nessuno scarto', () => {
    const r = esegui({ e2e4: spiegazione() });
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(1);
  });

  it('mossa illegale nel markup: scarto con il motivo', () => {
    const r = esegui({ e2e4: spiegazione({ base: 'Si gioca [[l:P:e2e4 e2e5]].' }) });
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]).toMatchObject({ id: `${INIT} e2e4`, tipo: 'spiegazione' });
  });

  it('parola di giudizio senza un fatto vero: scarto', () => {
    const r = esegui({ e2e4: spiegazione({ deep: 'Il Bianco vince la partita. [[l:P:e2e4]]' }) });
    expect(r.scarti.length).toBeGreaterThan(0);
  });

  it('nome di fonte nel testo: scarto', () => {
    const r = esegui({ e2e4: spiegazione({ base: 'Dati da Lichess: [[l:P:e2e4]].' }) });
    expect(r.scarti.some((s) => /nome di fonte/.test(s.motivo))).toBe(true);
  });

  it('frasi oltre il limite di una spiegazione automatica base (1-4): scarto', () => {
    const r = esegui({ e2e4: spiegazione({ base: 'Si gioca [[l:P:e2e4]]. Poi. Ancora. Di nuovo. E ancora.' }) });
    expect(r.scarti.length).toBeGreaterThan(0);
  });

  it('spiegazione nei pro di una proposta: controllata con lo stesso criterio', () => {
    const rep = {
      formatVersion: 1, level: 2, trees: [], proposals: [{ id: 'P1', treeId: 'T1', category: 'sistema', pros: [spiegazione({ base: 'Si gioca [[l:P:e2e5]].' })], cons: [] }],
    };
    const r = v6Spiegazioni.esegui(ctxProva({ 'public/data/rep/2.json.gz': rep, 'data/manual/lessico-giudizi.json': LEGGERA }));
    expect(r.scarti.some((s) => s.id === 'P1 pro 1')).toBe(true);
  });

  it('spiegazioni presenti ma lessico assente: scarto del lessico', () => {
    const r = esegui({ e2e4: spiegazione() }, null);
    expect(r.scarti.some((s) => s.file === 'data/manual/lessico-giudizi.json')).toBe(true);
  });

  it('fontiNelTesto: parole intere, senza distinguere maiuscole', () => {
    expect(fontiNelTesto(spiegazione({ base: 'da STOCKFISH', deep: 'nessuna' }) as never)).toEqual(['stockfish']);
    expect(fontiNelTesto(spiegazione({ base: 'esplorazione', deep: 'nessuna' }) as never)).toEqual([]);
  });
});

describe('V6: lessico, posizioni e storia', () => {
  it('lessico presente ma non valido: scarto del lessico, con il motivo', () => {
    const r = esegui({ e2e4: spiegazione() }, { formatVersion: 1, roots: 'non-un-elenco' });
    expect(r.scarti.some((s) => s.file === 'data/manual/lessico-giudizi.json' && s.tipo === 'spiegazione' && /lessico dei giudizi non valido/.test(s.motivo))).toBe(true);
  });

  it('spiegazione in posizioni che non è un oggetto: scarto con posizione e mossa come identificativo', () => {
    const r = esegui({ e2e4: 'testo al posto della spiegazione' });
    expect(r.scarti).toEqual([expect.objectContaining({ id: `${INIT} e2e4`, tipo: 'spiegazione' })]);
    expect(r.scarti[0]!.motivo).toMatch(/non è un oggetto/);
  });

  it('fatto che richiede la storia della posizione, senza storia nei dati: fatto rifiutato', () => {
    const x = spiegazione({ facts: [{ type: 'statico', pos: INIT, kind: 'arrocco', params: { lato: 'bianco', stato: 'ha-arroccato' } }] });
    const r = esegui({ e2e4: x });
    expect(r.scarti.some((s) => s.id === `${INIT} e2e4` && /storia delle mosse/.test(s.motivo))).toBe(true);
  });
});

describe('V6: colore del «tu» nei testi del coach', () => {
  const coach = (you?: string): Record<string, unknown> => spiegazione({ author: 'coach', template: undefined, ...(you ? { you } : {}) });
  const conOrigine = (file: string, x: Record<string, unknown>) => v6Spiegazioni.esegui(ctxProva({
    'public/data/pos/00.json.gz': pos({ e2e4: x }),
    [`data/manual/spiegazioni/${file}`]: { formatVersion: 1, explanations: [coach()] },
    'data/manual/lessico-giudizi.json': LEGGERA,
  })).scarti.filter((s) => s.file.startsWith('public/')).map((s) => s.motivo);

  it('coincide con l\'iniziale del file d\'origine: nessuno scarto sul colore', () => {
    expect(conOrigine('w1-prova.json', coach('w')).filter((m) => /you|«tu»/.test(m))).toEqual([]);
  });
  it('colore diverso dal file d\'origine: scarto', () => {
    expect(conOrigine('b1-prova.json', coach('w')).some((m) => /non coincide/.test(m))).toBe(true);
  });
  it('testo del coach che non è nei file d\'origine: scarto', () => {
    expect(conOrigine('w1-prova.json', { ...coach('w'), base: 'Altro testo.' }).some((m) => /non verificabile/.test(m))).toBe(true);
  });
});

describe('V6: fasce nei testi automatici (V2-020 a.3)', () => {
  // Albero del livello 1 con e2e4 nella posizione iniziale: la frequenza di e2e4 deve venire dalla fascia 1, la più bassa con la mossa.
  const alberoUno = { formatVersion: 1, level: 1, trees: [{ id: 'w1-prova', color: 'w', level: 1, key: 'Prova', params: {}, nodes: [{ key: INIT, ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'identita' } }], metrics: {} }], proposals: [] };
  const statistiche = { src: 'S2', games: 100, white: 0, draws: 0, black: 0, otherGames: 0, moves: [{ uci: 'e2e4', games: 30, white: 0, draws: 0, black: 0 }] };
  /** Una spiegazione automatica con un fatto di frequenza al livello `level` (30% su 100 partite) e il testo `base`. */
  const conFrequenza = (level: number, base: string) => v6Spiegazioni.esegui(ctxProva({
    'public/data/rep/1.json.gz': alberoUno,
    'public/data/pos/00.json.gz': { records: [{ key: INIT, stats: { 1: statistiche, 2: statistiche }, explanations: { e2e4: spiegazione({ base, deep: `${base} La linea resta aperta.`, facts: [{ type: 'frequenza', pos: INIT, level, uci: 'e2e4', percent: 30 }] }) } }] },
    'data/manual/lessico-giudizi.json': LEGGERA,
  }));

  it('le frequenze vengono dalla fascia della mossa spiegata (il giro): nessuno scarto', () => {
    expect(conFrequenza(1, 'Si gioca [[f:1]].').scarti).toEqual([]);
  });

  it('frequenza dalla fascia 2 quando la mossa spiegata sta nella fascia 1: scarto con le due fasce', () => {
    const r = conFrequenza(2, 'Si gioca [[f:1]].');
    expect(r.scarti.map((s) => s.motivo).join(' ')).toMatch(/frequenza di e2e4 dalla fascia 2: la mossa spiegata è della fascia 1/);
  });

  it('frase con percentuale che non dice la fascia: scarto', () => {
    const r = conFrequenza(1, 'Il 30% la sceglie [[f:1]].');
    expect(r.scarti.map((s) => s.motivo).join(' ')).toMatch(/frase con percentuale senza la fascia/);
  });
});

describe('V6: fasce e testi del maestro pubblicati', () => {
  /** Posizione con `n` partite di e2e4 e `altre` di d2d4 su 100. */
  const statistiche = (n: number, altre = 0) => ({ src: 'S2', games: 100, white: 0, draws: 0, black: 0, otherGames: 100 - n - altre, moves: [
    { uci: 'e2e4', games: n, white: 0, draws: 0, black: 0 }, ...(altre > 0 ? [{ uci: 'd2d4', games: altre, white: 0, draws: 0, black: 0 }] : []),
  ].sort((a, b) => b.games - a.games) });
  const albero = { formatVersion: 1, level: 1, trees: [{ id: 'w1-prova', color: 'w', level: 1, key: 'Prova', params: {}, nodes: [{ key: INIT, ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'identita' } }], metrics: {} }], proposals: [] };
  const scritto = (frase: string, top = true) => spiegazione({
    author: 'coach', base: `${frase} La linea resta aperta.`, deep: `${frase} La linea resta aperta. Si gioca così. La linea continua.`,
    facts: [{ type: 'frequenza', pos: INIT, level: 2, uci: 'e2e4', percent: 60, ...(top ? { top: true } : {}) }],
  });
  /** Pubblica `pubblicato` (di norma la copia del testo scritto a mano) con le statistiche della fascia 1 (il giro). */
  const motivi = (manuale: Record<string, unknown>, giro: unknown, pubblicato: Record<string, unknown> = { ...manuale, you: 'w' }) => v6Spiegazioni.esegui(ctxProva({
    'public/data/rep/1.json.gz': albero,
    'public/data/pos/00.json.gz': { records: [{ key: INIT, stats: { ...(giro ? { 1: giro } : {}), 2: statistiche(60, 10) }, explanations: { e2e4: pubblicato } }] },
    'data/manual/spiegazioni/w1-prova.json': { formatVersion: 1, explanations: [manuale] },
    'data/manual/lessico-giudizi.json': LEGGERA,
  })).scarti.filter((s) => s.file.startsWith('public/')).map((s) => s.motivo).join(' ');
  const PRIMA = 'La mossa più giocata qui è questa [[f:1]].';

  it('testo a mano vero anche nel giro: la fascia diversa del fatto non è uno scarto', () => {
    expect(motivi(scritto(PRIMA), statistiche(55, 20))).not.toMatch(/fascia|frequenza/);
  });
  it('le chiavi riordinate dalla pubblicazione non cambiano il testo', () => {
    const x = scritto(PRIMA);
    const fatto = (x['facts'] as Record<string, unknown>[])[0]!;
    const riordinato = { ...x, you: 'w', facts: [Object.fromEntries(Object.entries(fatto).reverse())] };
    expect(motivi(x, statistiche(55, 20), riordinato)).not.toMatch(/dalla fascia/);
  });
  it('«la più giocata» falsa nel giro: scarto', () => {
    expect(motivi(scritto(PRIMA), statistiche(20, 55))).toMatch(/prima della posizione\): non è vero nella fascia 1/);
  });
  it('mossa citata mai giocata nel giro: scarto', () => {
    expect(motivi(scritto(PRIMA), statistiche(0, 55))).toMatch(/nella fascia 1 la mossa citata non risulta giocata/);
  });
  it('nessuna statistica nel giro: scarto', () => {
    expect(motivi(scritto(PRIMA), undefined)).toMatch(/non risulta giocata/);
  });
  it('frase sulla frequenza senza un fatto: scarto', () => {
    expect(motivi(scritto('Il Bianco ha tre strade frequenti.'), statistiche(55))).toMatch(/senza un fatto che la provi/);
  });
  it('frase con una frequenza che il controllo non sa leggere: scarto', () => {
    expect(motivi(scritto('Ecco la favorita [[f:1]].'), statistiche(55))).toMatch(/non sa leggere/);
  });
  it('percentuale senza la fascia: scarto anche per il testo a mano', () => {
    expect(motivi(scritto('Il 60% la sceglie [[f:1]].'), statistiche(55))).toMatch(/senza la fascia/);
  });
  it('un testo che si dice del maestro ma non è quello scritto a mano ha la regola delle fasce', () => {
    const x = scritto(PRIMA);
    expect(motivi(x, statistiche(55), { ...x, you: 'w', base: 'Qui si gioca [[f:1]]. La linea resta aperta.' })).toMatch(/dalla fascia 2: la mossa spiegata è della fascia 1/);
  });
});

// Garanzia che la linea di test sia davvero legale (altrimenti il test di "valida" direbbe il falso).
it('la linea di prova è legale dalla posizione iniziale', () => {
  expect(positionKey(applicaUci(`${INIT} 0 1`, 'e2e4'))).not.toBe(INIT);
});
