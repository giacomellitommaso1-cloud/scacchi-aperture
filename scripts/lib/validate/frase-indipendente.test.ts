// Controllo indipendente della frase del maestro: frasi rotte a mano vengono scartate. Dati di prova inventati.
import { describe, expect, it } from 'vitest';
import { effettiDellaMossa } from '../../../src/core/explain';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { ctxProva } from './contesto-prova';
import { controllaFrase, controllaFraseConfutazione, type DatiFraseConfutazione } from './frase-indipendente';
import { CHIAVE_INIZIALE } from './ricostruzione';
import { v6Spiegazioni } from './v6-spiegazioni';

const INIT = CHIAVE_INIZIALE;
const x = { pos: INIT, move: 'g1f3', facts: effettiDellaMossa(INIT, 'g1f3') as never[] };
const BUONA = 'Sviluppa il cavallo e controlla le case d4 ed e5.';

describe('controllaFrase', () => {
  it('frase vera: nessun errore', () => {
    expect(controllaFrase(BUONA, x)).toEqual([]);
    expect(controllaFrase('Porta il cavallo in gioco: controlla d4 ed e5.', x)).toEqual([]);
  });
  it.each([
    ['troppo lunga', 'Con questa mossa sviluppa il cavallo e poi controlla le due case d4 ed e5.', /parole/],
    ['due frasi', 'Sviluppa il cavallo. Controlla d4.', /una sola frase/],
    ['frequenza', 'Sviluppa il cavallo, la mossa più giocata.', /frequenza/],
    ['giudizio vuoto', 'È una buona mossa.', /buona mossa/],
    ['casa sbagliata', 'Sviluppa il cavallo e controlla la casa c5.', /c5/],
    ['pezzo sbagliato', 'Sviluppa l’alfiere e controlla d4.', /alfiere/],
    ['pezzo che non è lì', 'Sviluppa il cavallo e controlla d4: il cavallo in e5.', /non c'è/],
    ['matto inventato', 'Sviluppa il cavallo e minaccia matto.', /matto/],
    ['presa inventata', 'Prende il pedone in d4.', /presa/],
    ['mossa illegale', 'Sviluppa il cavallo, poi [[l:Q:e2e4]].', /illegale/],
    ['niente di riconoscibile', 'Ottiene una posizione interessante.', /non|nessuna/],
  ])('%s: scarto', (_n, frase, motivo) => {
    expect(controllaFrase(frase, x).join(' | ')).toMatch(motivo);
  });
});

describe('controllaFraseConfutazione', () => {
  const pos = positionKey(['e2e4', 'd7d5'].reduce((f, m) => applicaUci(f, m), `${INIT} 0 1`));
  const d: DatiFraseConfutazione = { pos, move: 'd1g4', giusta: 'e4d5', prima: 'e4d5', linea: ['c8g4', 'b1c3'], perdita: 800 };
  it('vere', () => {
    expect(controllaFraseConfutazione('Con [[l:P:d1g4]] perdi la donna.', d)).toEqual([]);
    expect(controllaFraseConfutazione('Per il motore era più forte [[l:P:e4d5]].', d)).toEqual([]);
    expect(controllaFraseConfutazione("Va bene, ma nel repertorio c'è [[l:P:e4d5]].", { ...d, perdita: 20 })).toEqual([]);
  });
  it.each([
    ['pezzo non perso', 'Con [[l:P:d1g4]] perdi la torre.'],
    ['matto inventato', "Dopo [[l:P:d1g4]] l'avversario ti dà matto subito."],
    ['va bene con un errore', "Va bene, ma nel repertorio c'è [[l:P:e4d5]]."],
    ['motore: altra mossa', 'Per il motore era più forte [[l:P:g1f3]].'],
    ['mossa illegale', 'Con [[l:P:d1d8]] perdi la donna.'],
    ['forma libera', 'Questa mossa butta via la partita.'],
  ])('%s: scarto', (_n, frase) => {
    expect(controllaFraseConfutazione(frase, d).length).toBeGreaterThan(0);
  });
});

describe('V6: un file con la frase rotta a mano è scartato', () => {
  const LESSICO = { formatVersion: 1, roots: [{ root: 'vince', status: 'approvato', src: 'T1', confirm: ['materiale:+'] }] };
  const voce = (frase: string) => ({
    pos: INIT, move: 'g1f3', type: 'mossa', author: 'coach', base: 'Si gioca [[l:P:g1f3]].', deep: 'Si gioca [[l:P:g1f3]].', frase, facts: effettiDellaMossa(INIT, 'g1f3'), src: ['S1'],
  });
  const esegui = (frase: string) => v6Spiegazioni.esegui(ctxProva({
    'data/manual/spiegazioni/w9-prova.json': { formatVersion: 1, explanations: [voce(frase)] }, 'data/manual/lessico-giudizi.json': LESSICO,
  })).scarti.filter((s) => /frase:/.test(s.motivo));
  it('buona passa, rotta no', () => {
    expect(esegui(BUONA)).toEqual([]);
    expect(esegui('Dà matto in una mossa.')).toHaveLength(1);
  });
});

describe('frasi sulla risposta del motore e sugli errori', () => {
  // 1. e4 f6?: la risposta del motore (inventata per la prova) è d4.
  const pos = positionKey(applicaUci(`${INIT} 0 1`, 'e2e4'));
  const q = positionKey(applicaUci(`${pos} 0 1`, 'f7f6'));
  const facts = [
    { type: 'migliore', pos: q, uci: 'd2d4' },
    ...effettiDellaMossa(q, 'd2d4'),
    { type: 'valutazione', pos: q, side: 'w', scale: 'vantaggio-chiaro' },
    { type: 'perdita', pos, uci: 'f7f6', minCp: 120 },
  ] as never[];
  const y = { pos, move: 'f7f6', facts };
  it('la risposta con il suo effetto passa', () => {
    expect(controllaFrase("Errore: il motore risponde [[l:Q:d2d4]], che mette il pedone al centro.", y)).toEqual([]);
  });
  it.each([
    ['non è la risposta', 'Il motore risponde [[l:Q:g1f3]], che sviluppa il cavallo.', /risposta del motore/],
    ['effetto che la risposta non ha', 'Il motore risponde [[l:Q:d2d4]], che dà scacco al re.', /scacco/],
    ['errore taciuto', 'Libera la linea davanti al re.', /errore e la frase non lo dice/],
    ['equilibrio inventato', 'Errore: la posizione è in equilibrio.', /equilibrio/],
    ['seconda scelta inventata', 'Errore: vale quasi quanto [[l:P:e7e5]], la seconda scelta.', /seconda scelta/],
  ])('%s: scarto', (_n, frase, motivo) => {
    expect(controllaFrase(frase, y).join(' | ')).toMatch(motivo);
  });
});
