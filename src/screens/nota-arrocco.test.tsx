import { render } from 'preact';
import { afterEach, describe, expect, it } from 'vitest';
import { NotaArrocco } from './nota-arrocco';

describe('NotaArrocco', () => {
  const radice = document.createElement('div');
  afterEach(() => render(null, radice));

  it('arrocco non calcolabile: lo dice', () => {
    render(<NotaArrocco piano={{ castling: null }} />, radice);
    expect(radice.textContent).toBe('Arrocco: dato non disponibile');
  });

  it('arrocco calcolato (anche a zero): nessuna riga', () => {
    render(<NotaArrocco piano={{ castling: { w: 0, b: 0 } }} />, radice);
    expect(radice.textContent).toBe('');
  });
});
