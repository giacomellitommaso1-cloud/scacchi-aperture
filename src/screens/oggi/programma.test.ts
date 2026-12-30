import { describe, expect, it } from 'vitest';
import type { StatoSerie } from '../../core/srs/serie';
import { giornoTitolo } from './Testa';
import { destinazioneContinua, destinazioneInizia, numeriFinito, salutoDi, settimanaDi } from './programma';
import type { FontePiano } from './fonti';

const riga = (voce: 'ripassi' | 'novita' | 'puzzle', finita = false) => ({ voce, totale: 3, fatti: finita ? 3 : 0, finita, minuti: 2 });

describe('dove porta «Inizia»', () => {
  it('ripassi e novità insieme: il piano intero; poi la prima riga da fare', () => {
    expect(destinazioneInizia([riga('ripassi'), riga('novita'), riga('puzzle')])).toBe('#/allenamento?modo=piano');
    expect(destinazioneInizia([riga('ripassi'), riga('puzzle')])).toBe('#/allenamento?modo=ripassa');
    expect(destinazioneInizia([riga('ripassi', true), riga('novita'), riga('puzzle')])).toBe('#/allenamento?modo=impara');
    expect(destinazioneInizia([riga('ripassi', true), riga('puzzle')])).toBe('#/puzzle');
    expect(destinazioneInizia([riga('puzzle', true)])).toBeNull();
  });
  it('«Continua» a programma finito', () => {
    expect(destinazioneContinua({ altro: true })).toBe('#/allenamento?modo=piano&ancora=1');
    expect(destinazioneContinua({ altro: false })).toBe('#/puzzle');
  });
});

/** Oggi è mercoledì 30 dicembre 2026; `validi` sono i giorni che valgono. */
function serie(validi: string[], totale = validi.length): Pick<StatoSerie, 'oggi' | 'totale' | 'valeOggi' | 'settimane'> {
  const giorni = Array.from({ length: 14 }, (_, i) => new Date(Date.UTC(2026, 11, 21 + i)).toISOString().slice(0, 10));
  const settimane = [giorni.slice(0, 7), giorni.slice(7)].map((s) => s.map((giorno) => ({
    giorno, stato: validi.includes(giorno) ? 'vale' as const : giorno > '2026-12-30' ? 'futuro' as const : giorno === '2026-12-30' ? 'in-corso' as const : 'vuoto' as const,
  })));
  return { oggi: '2026-12-30', totale, valeOggi: validi.includes('2026-12-30'), settimane };
}

describe('saluto', () => {
  it('«ritorno» solo dopo due o più giorni interi senza studiare', () => {
    expect(salutoDi(serie([]))).toBe('saluto');
    expect(salutoDi(serie(['2026-12-29']))).toBe('saluto');
    expect(salutoDi(serie(['2026-12-28']))).toBe('saluto');
    expect(salutoDi(serie(['2026-12-27']))).toBe('ritorno');
    expect(salutoDi(serie(['2026-12-22', '2026-12-30']))).toBe('saluto');
    expect(salutoDi(serie([], 4))).toBe('ritorno');
  });
});

describe('settimana, numeri e titolo', () => {
  it('oggi non ancora valido è una casella vuota', () => {
    expect(settimanaDi(serie(['2026-12-28']))).toEqual({ stati: ['vale', 'vuoto', 'vuoto', 'futuro', 'futuro', 'futuro', 'futuro'], oggi: 2 });
  });
  it('un numero senza dato si toglie', () => {
    const r: FontePiano['resoconto'] = { mosse: { giuste: 9, totale: 10 }, nuove: 0, puzzle: { risolti: 2, totale: 3 } };
    expect(numeriFinito(r)).toEqual([{ chiave: 'finito.mosse', valore: '9/10' }, { chiave: 'finito.puzzle', valore: '2/3' }]);
  });
  it('il giorno nella lingua scelta', () => {
    const d = new Date(2026, 11, 30, 12);
    expect(giornoTitolo(d, 'it')).toBe('Mercoledì 30');
    expect(giornoTitolo(d, 'en')).toBe('Wednesday 30');
  });
});
