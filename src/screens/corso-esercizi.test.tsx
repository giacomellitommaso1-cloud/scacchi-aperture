// Gli Esercizi di una lezione passano il tema della lezione alla schermata del puzzle (serve alla frase sul tema).
import { render } from 'preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Esercizi } from './corso-esercizi';

const visti = vi.hoisted(() => [] as (string | undefined)[]);
vi.mock('./Puzzle', () => ({ GiocoPuzzle: (p: { temaLezione?: string }) => { visti.push(p.temaLezione); return <p>puzzle</p>; } }));
vi.mock('../puzzles', () => ({
  lettorePuzzle: () => ({ file: async () => ({ puzzles: [] }) }),
  scegliEsercizi: () => [{ id: 'finto' }],
  statoTentativi: () => ({}),
  fasciaPuzzle: () => 2,
  punteggioAttuale: () => ({ r: 1000 }),
  registraTentativo: async () => undefined,
}));
vi.mock('../app/motore-completo', () => ({ apriStorage: async () => ({ puzzleAttempts: { list: async () => [] } }) }));

describe('Esercizi', () => {
  const radice = document.createElement('div');
  afterEach(() => render(null, radice));

  it('passano il tema della lezione al puzzle', async () => {
    render(<Esercizi tema="pin" quanti={5} fatti={0} titolo="Prova" etichettaFine="Fine" onFatto={async () => undefined} onFine={() => undefined} />, radice);
    await vi.waitFor(() => expect(radice.textContent).toContain('puzzle'));
    expect(visti.at(-1)).toBe('pin');
  });
});
