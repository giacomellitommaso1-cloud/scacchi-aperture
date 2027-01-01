// Correzioni V2-039 delle gare: un solo `h1`, fuoco in «rivedi», timbro senza errori, pausa con l'app già in secondo piano,
// puzzle finiti. Gara e archivio sono finti: si passano gli stati a mano.
// Fixture: posizioni di prova, nessun contenuto di studio.
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { EsitoSfida, Sfida, StatoSfida } from '../../sfida';
import { creaPartita, type Partita } from './dati';
import { Gioco } from './Partita';
import { Scelta } from './Scelta';

const fasce = vi.hoisted(() => ({ quante: 1 }));
vi.mock('../../app/motore-completo', () => ({
  apriStorage: async () => ({ runs: { list: async () => [] }, cards: { list: async () => [] } }),
}));
vi.mock('../../sfida', async (originale) => ({
  ...(await originale<typeof import('../../sfida')>()),
  recuperaGara: async () => {},
  preparaMazzo: async () => ({ carte: [], posizioni: 0, puzzle: 0 }),
}));
vi.mock('../../puzzles', () => ({
  lettorePuzzle: () => ({ indice: async () => ({ general: { bands: Array.from({ length: fasce.quante }, () => ({ rating: 600, file: 'x' })) } }) }),
}));
vi.mock('../usa-dati', () => ({
  useDati: () => ({ esito: { stato: 'pronto', dati: { voci: [], predefinite: [], runs: [], studiate: 0 } }, riprova() {} }),
}));
vi.mock('../../ui/Scacchiera', () => ({ Scacchiera: () => <div /> }));
vi.mock('./errore', () => ({ useErrore: () => null }));

const FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const domanda = { carta: { tipo: 'repertorio' as const, item: 'r:x', cardId: 'x', key: FEN, color: 'w' as const, alberoId: 'a', fen: FEN, mosse: [], uci: 'e2e4' }, fen: FEN, lato: 'w' as const };
const errore: EsitoSfida = { domanda, risultato: 'sbagliata', giocata: 'a2a3', giusta: 'e2e4' };
const finita = (motivo: 'contenuti' | 'errore' | 'chiusa' | 'senza-analisi', errori: EsitoSfida[]): StatoSfida => ({
  fase: 'finita', restanteMs: null, riepilogo: { risposte: 3, giuste: 3 - errori.length, errori, motivo },
});

const radice = document.createElement('div');
afterEach(() => {
  act(() => render(null, radice));
  radice.remove();
  localStorage.clear();
  vi.restoreAllMocks();
  fasce.quante = 1;
});

function monta(stato: StatoSfida, regola: 'errore' | 'tempo', pausa = () => {}): void {
  const sfida: Sfida = {
    stato: () => stato, iscrivi: () => () => {}, scatto() {}, rispondi: async () => null, avanti() {}, pausa, riprendi() {},
    chiudi() {}, salvata: async () => {},
  };
  const partita: Partita = { regola, cosa: 'aperture', minuti: 3, sfida };
  document.body.append(radice);
  act(() => render(<Gioco partita={partita} onEsci={() => {}} onAncora={() => {}} />, radice));
}
const uno = (s: string) => radice.querySelector<HTMLElement>(s)!;
const timbro = () => uno('[data-testid="gara-timbro"] .timbro').className;

describe('gara', () => {
  it('«rivedi»: un solo h1, fuoco sul titolo entrando e sulla posizione rivista uscendo', async () => {
    monta(finita('chiusa', [errore, errore]), 'tempo');
    expect(radice.querySelectorAll('h1')).toHaveLength(1);
    const secondo = () => radice.querySelectorAll<HTMLElement>('[data-testid="gara-rivedi"]')[1]!;
    await act(async () => { secondo().focus(); secondo().click(); });
    expect(radice.querySelectorAll('h1')).toHaveLength(1);
    expect(document.activeElement).toBe(uno('h1'));
    await act(async () => { uno('[aria-label="Indietro"]').click(); });
    expect(radice.querySelectorAll('h1')).toHaveLength(1);
    expect(document.activeElement).toBe(secondo());
  });

  it('«Fino all’errore» finita senza errori: nessun timbro rosso', () => {
    monta(finita('contenuti', []), 'errore');
    expect(timbro()).not.toContain('timbro-errore');
  });
  it('finita per troppe mosse senza analisi: timbro di avviso', () => {
    monta(finita('senza-analisi', []), 'errore');
    expect(timbro()).toContain('timbro-avviso');
  });
  it('finita con un errore: il timbro resta rosso', () => {
    monta(finita('errore', [errore]), 'errore');
    expect(timbro()).toContain('timbro-errore');
  });

  it('app già in secondo piano quando la gara parte: subito in pausa', async () => {
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    const pausa = vi.fn();
    await act(async () => { monta({ fase: 'domanda', restanteMs: 60_000, domanda, numero: 1 }, 'tempo', pausa); });
    expect(pausa).toHaveBeenCalled();
  });

  it('puzzle nuovi finiti: non è «analisi non disponibile»', async () => {
    expect(await creaPartita('tempo', { aperture: [], cosa: 'puzzle', minuti: 3 })).toBe('finiti');
    fasce.quante = 0;
    expect(await creaPartita('tempo', { aperture: [], cosa: 'puzzle', minuti: 3 })).toBe('vuota');
  });
  it('la scelta dice che i puzzle sono finiti', () => {
    document.body.append(radice);
    act(() => render(<Scelta regola="tempo" titolo="A tempo" scelte={{ aperture: [], cosa: 'puzzle', minuti: 3 }} vuota="finiti" onInizia={() => {}} />, radice));
    expect(radice.textContent).toContain('Hai visto tutti questi puzzle.');
    expect(radice.textContent).not.toContain('Analisi non disponibile');
  });
});
