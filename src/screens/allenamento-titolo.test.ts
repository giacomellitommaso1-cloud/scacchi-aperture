// Il titolo di Allenamento (V2-043): grande l'apertura scelta, sotto perché si studia un'altra risposta. Fixture: nomi finti.
import { describe, expect, it } from 'vitest';
import { rispostaDiversa, titoloAllenamento } from './allenamento-dati';

const famiglie = new Map([['Italian Game', 'Partita Italiana'], ['Russian Game', 'Difesa Russa']]);
const apertura = { nome: 'Partita Italiana', originale: 'Italian Game' };
const strada = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'];

describe('titolo di Allenamento', () => {
  it('la risposta è la prima mossa dell’avversario che lascia la strada dell’apertura', () => {
    expect(rispostaDiversa(['e2e4', 'e7e5', 'g1f3', 'g8f6', 'f3e5'], strada, 'w')).toEqual({ numero: '2…', san: 'Nf6' });
    expect(rispostaDiversa(['e2e4', 'c7c5'], strada, 'w')).toEqual({ numero: '1…', san: 'c5' });
    expect(rispostaDiversa(strada, strada, 'w')).toBeUndefined();
  });

  it('un’altra risposta: sotto si legge perché, e la variante in inglese resta nel foglio', () => {
    const linea = { nome: 'Russian Game: Damiano Variation' };
    const t = titoloAllenamento(apertura, linea, { numero: '2…', san: 'Nf6' }, famiglie);
    expect(t.titolo).toBe('Partita Italiana');
    expect(t.sotto).toEqual({ risposta: { numero: '2…', san: 'Nf6' }, nome: 'Difesa Russa', inglese: false });
    expect(t.intero).toContain('Damiano Variation');
  });

  it('dentro l’apertura: sotto solo il nome italiano della linea, se è diverso', () => {
    expect(titoloAllenamento(apertura, { nome: 'Italian Game: Classical Variation' }, undefined, famiglie).sotto).toBeUndefined();
    expect(titoloAllenamento(apertura, { nome: 'Partita dei due cavalli', originale: 'Italian Game: Two Knights' }, undefined, famiglie).sotto)
      .toEqual({ nome: 'Partita dei due cavalli', inglese: false });
  });
});
