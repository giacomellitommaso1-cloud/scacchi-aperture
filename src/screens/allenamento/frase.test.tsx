import { render } from 'preact';
import { afterEach, describe, expect, it } from 'vitest';
import type { Explanation } from '../../core/model/types';
import { linguaAttiva } from '../../testi';
import { fraseBreve, testoSpiegazione } from './frase';

const x = {
  pos: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', move: 'g2g4', type: 'confutazione',
  base: 'Testo base intero.', deep: '', frase: 'Con [[l:P:g2g4]] perdi un pedone.',
} as Explanation;

const scritto = () => {
  const dove = document.createElement('div');
  render(<p>{testoSpiegazione(x, 'simboli')}</p>, dove);
  return dove.textContent;
};

describe('frase breve del maestro', () => {
  afterEach(() => { linguaAttiva.value = 'it'; });

  it('in italiano sostituisce il testo base, con le mosse disegnate e non il markup', () => {
    expect(fraseBreve(x)).toBe(x.frase);
    expect(scritto()).toContain('perdi un pedone');
    expect(scritto()).not.toContain('[[');
  });

  it('in inglese, senza frase propria, si legge il testo base come prima', () => {
    linguaAttiva.value = 'en';
    expect(fraseBreve(x)).toBeUndefined();
    expect(scritto()).toBe('Testo base intero.');
  });
});
