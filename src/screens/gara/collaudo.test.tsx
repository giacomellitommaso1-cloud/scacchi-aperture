// Primo collaudo delle gare (V2-043): «analisi non disponibile» si vede, «A tempo» mostra sempre il punteggio e il segno di
// ogni risposta, «Rivedi» parte dalla posizione dell'errore e si scorre con le frecce. Gara finta: gli stati si passano a mano.
// Fixture: posizioni di prova, nessun contenuto di studio.
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { EsitoSfida, Sfida, StatoSfida } from '../../sfida';
import '../../testi/giochi';
import type { Partita } from './dati';
import { Gioco } from './Partita';

vi.mock('../../app/motore-completo', () => ({ apriStorage: async () => ({ cards: { list: async () => [] } }) }));
const vista = vi.hoisted(() => ({ props: {} as { fen?: string; frecce?: { tipo: string }[] } }));
vi.mock('../../ui/Scacchiera', () => ({ Scacchiera: (p: typeof vista.props) => { vista.props = p; return <div />; } }));
vi.mock('./errore', async (originale) => {
  const vero = await originale<typeof import('./errore')>();
  return {
    ...vero,
    useErrore: () => ({
      ...vero.vistaErrore({ fen: FEN, giocata: 'a2a3', giusta: 'e2e4', confutazione: ['e7e5', 'g1f3'], spiegazione: null }),
      spiegazione: null, senzaAnalisi: false,
    }),
  };
});

const FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const domanda = { carta: { tipo: 'repertorio' as const, item: 'r:x', cardId: 'x', key: FEN, color: 'w' as const, alberoId: 'a', fen: FEN, mosse: [], uci: 'e2e4' }, fen: FEN, lato: 'w' as const };
const esito = (risultato: EsitoSfida['risultato']): StatoSfida => ({ fase: 'esito', restanteMs: 50_000, attesaMs: 600, esito: { domanda, risultato, giocata: 'a2a3', giusta: 'e2e4' } });

const radice = document.createElement('div');
afterEach(() => { act(() => render(null, radice)); radice.remove(); vi.useRealTimers(); });

function monta(primo: StatoSfida, regola: 'errore' | 'tempo') {
  let stato = primo;
  let ascolta: (s: StatoSfida) => void = () => {};
  const sfida: Sfida = {
    stato: () => stato, iscrivi: (a) => { ascolta = a; return () => {}; }, scatto() {}, rispondi: async () => null, avanti() {},
    pausa() {}, riprendi() {}, chiudi() {}, salvata: async () => {},
  };
  const partita: Partita = { regola, cosa: 'aperture', minuti: 1, sfida };
  document.body.append(radice);
  act(() => render(<Gioco partita={partita} onEsci={() => {}} onAncora={() => {}} />, radice));
  return (s: StatoSfida) => { stato = s; act(() => ascolta(s)); };
}
const uno = (s: string) => radice.querySelector<HTMLElement>(s);
const segno = () => uno('[data-testid="gara-timbro"]')!.textContent;

describe('gara, primo collaudo', () => {
  it('una mossa senza analisi lo dice con un timbro, prima di passare oltre', () => {
    const va = monta({ fase: 'domanda', restanteMs: null, domanda, numero: 1 }, 'errore');
    va({ ...esito('senza-analisi'), restanteMs: null });
    expect(segno()).toContain('Analisi non disponibile');
    expect(uno('[data-testid="gara-nota"]')!.textContent).toBe('Vale zero.');
  });

  it('«A tempo»: punteggio sempre in vista, e il segno resta un momento sulla domanda dopo', () => {
    vi.useFakeTimers();
    const va = monta({ fase: 'domanda', restanteMs: 60_000, domanda, numero: 1 }, 'tempo');
    expect(uno('[data-testid="gara-punteggio"]')!.textContent).toBe('0 giuste');
    va(esito('giusta'));
    expect(uno('[data-testid="gara-punteggio"]')!.textContent).toBe('1 giusta');
    va({ fase: 'domanda', restanteMs: 49_000, domanda, numero: 2 });
    expect(segno()).toContain('Giusta');
    act(() => { vi.advanceTimersByTime(1300); });
    expect(segno()).toBe('');
  });

  it('«Rivedi» si ferma sulla posizione dell’errore, e le frecce scorrono la linea', () => {
    monta({ fase: 'finita', restanteMs: null, riepilogo: { risposte: 1, giuste: 0, errori: [(esito('sbagliata') as { esito: EsitoSfida }).esito], motivo: 'errore' } }, 'errore');
    const tocca = (s: string) => act(() => { uno(s)!.click(); });
    tocca('[data-testid="gara-linea"]');
    expect(vista.props.fen).toBe(FEN);
    expect(uno('[data-testid="gara-passi"]')!.dataset.passo).toBe('0');
    expect(vista.props.frecce!.map((f) => f.tipo)).toEqual(['giusta']);
    tocca('[aria-label="Mossa successiva"]');
    expect(uno('[data-testid="gara-passi"]')!.dataset.passo).toBe('1');
    expect(vista.props.frecce!.map((f) => f.tipo)).toEqual(['errore']);
    tocca('[aria-label="Mossa precedente"]');
    expect(vista.props.fen).toBe(FEN);
  });
});
