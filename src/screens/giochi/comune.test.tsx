// Il titolo che si legge durante un gioco: in «Valuta» sono posizioni, in «Indovina l'Elo» partite (V2-039).
// Fixture: gioco finto, nessun contenuto di studio.
import { render } from 'preact';
import { useRef } from 'preact/hooks';
import { act } from 'preact/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Gioco } from '../../giochi/partita';
import { Elo } from '../Elo';
import { Valuta } from '../Valuta';
import { useInvio } from './Comune';

vi.mock('../../app/motore-completo', () => ({ apriStorage: async () => ({}) }));
vi.mock('../../giochi/carica', () => ({ caricaElo: async () => ({}), caricaValuta: async () => ({}) }));
const finto = vi.hoisted(() => (domanda: unknown) => ({
  stato: () => ({ fase: 'domanda', numero: 1, totale: 5, domanda }), iscrivi: () => () => {}, rispondi() {}, avanti() {},
}) as unknown as Gioco<never, never, never>);
const FEN = vi.hoisted(() => 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
vi.mock('../../giochi/elo', () => ({ avviaElo: () => finto({ id: 'x', mosse: [], fens: [FEN] }) }));
vi.mock('../../giochi/valuta', () => ({ avviaValuta: () => finto({ id: 'x', fen: FEN, tocca: 'w' }) }));
vi.mock('../../ui/Scacchiera', () => ({ Scacchiera: () => <div /> }));

const radice = document.createElement('div');
afterEach(() => { act(() => render(null, radice)); radice.remove(); });

const titolo = async (schermata: preact.JSX.Element): Promise<string> => {
  document.body.append(radice);
  await act(async () => { render(schermata, radice); });
  await vi.waitFor(() => expect(radice.querySelector('h1')?.textContent).toContain('1'));
  return radice.querySelector('h1')!.textContent!;
};

describe('titolo dei giochi', () => {
  it('«Indovina l’Elo» conta le partite', async () => {
    expect(await titolo(<Elo />)).toBe('Indovina l’Elo, Partita 1 di 5');
  });
  it('«Valuta» conta le posizioni', async () => {
    expect(await titolo(<Valuta />)).toBe('Valuta, Posizione 1 di 5');
  });
});

describe('«Invio»', () => {
  it('va avanti anche col fuoco fuori dal pulsante, e non si prende quello dei campi di testo', async () => {
    const premuto = vi.fn();
    function Prova() {
      const r = useRef<HTMLDivElement>(null);
      useInvio(r);
      return <div ref={r}><button type="button" data-principale="" onClick={premuto}>Avanti</button><input type="text" /><input type="range" /></div>;
    }
    document.body.append(radice);
    await act(async () => { render(<Prova />, radice); });
    const invio = (su: Element) => su.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    invio(radice.querySelector('input[type="text"]')!);
    invio(radice.querySelector('button')!);
    expect(premuto).not.toHaveBeenCalled();
    invio(radice.querySelector('input[type="range"]')!);
    invio(document.body);
    expect(premuto).toHaveBeenCalledTimes(2);
  });
});
