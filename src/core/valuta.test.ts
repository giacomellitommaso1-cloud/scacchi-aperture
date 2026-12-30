import { describe, expect, it } from 'vitest';
import { controllaGradiValuta, difficoltaValuta } from './valuta';
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA } from './model/types';

// CASI DI PROVA, NON DATI: posizioni costruite togliendo pezzi dall'iniziale; la classe è inventata.
const PARI = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const SENZA_PEDONE_NERO = 'rnbqkbnr/1ppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const SENZA_DONNA_NERA = 'rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';

describe('gradi di Valuta', () => {
  it('pari: tre gradi dalla differenza di materiale; bianco e nero dal verso', () => {
    expect([PARI, SENZA_PEDONE_NERO, SENZA_DONNA_NERA].map((k) => difficoltaValuta(k, 'pari'))).toEqual(['facile', 'media', 'difficile']);
    expect([SENZA_PEDONE_NERO, PARI].map((k) => difficoltaValuta(k, 'bianco'))).toEqual(['facile', 'media']);
    expect(difficoltaValuta(SENZA_DONNA_NERA, 'nero')).toBe('difficile');
  });
  it('il controllo trova gradi sbagliati, posizioni illeggibili e classi senza un grado', () => {
    const chiavi = { pari: [PARI, SENZA_PEDONE_NERO, SENZA_DONNA_NERA], bianco: [SENZA_PEDONE_NERO, PARI, 'rnbqkbnr/pppppppp/8/8/8/8/1PPPPPPP/RNBQKBNR w KQkq -'] };
    const nero = [chiavi.bianco[2]!, PARI, SENZA_PEDONE_NERO];
    const voci = CLASSI_VALUTA.flatMap((classe) => DIFFICOLTA_VALUTA.map((difficolta, i) => (
      { classe, difficolta, key: classe === 'nero' ? nero[i]! : chiavi[classe][i]! })));
    expect(controllaGradiValuta(voci, 1)).toEqual([]);
    expect(controllaGradiValuta(voci.filter((v) => !(v.classe === 'pari' && v.difficolta === 'media')), 1))
      .toEqual(['classe pari, grado media: 0 voci, ne servono almeno 1']);
    expect(controllaGradiValuta([...voci, { key: PARI, classe: 'pari', difficolta: 'media' }, { key: 'x', classe: 'pari', difficolta: 'facile' }], 1))
      .toEqual([`${PARI}: difficoltà media, attesa facile`, 'x: posizione illeggibile']);
    expect(controllaGradiValuta(voci)).toHaveLength(9);
  });
});
