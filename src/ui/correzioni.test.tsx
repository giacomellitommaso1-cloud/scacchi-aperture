// Difetti trovati dalla revisione della base grafica (H21b). Testi di prova, non contenuti scacchistici.
import { render, type ComponentChild } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { caricaLingua } from '../testi';
import { FoglioSpiegazione } from './FoglioSpiegazione';
import { FraseMaestro } from './FraseMaestro';
import { GraficoPartita } from './GraficoPartita';
import { Riquadro } from './Riquadro';
import { Settimana } from './Settimana';

const carica = vi.hoisted(() => vi.fn());
vi.mock('./maestri/carica', () => ({ caricaMaestro: carica }));
carica.mockImplementation(() => new Promise(() => {}));

const contenitori: HTMLElement[] = [];
function montato(nodo: ComponentChild): HTMLElement {
  const c = document.createElement('div');
  document.body.append(c);
  contenitori.push(c);
  void act(() => render(nodo, c));
  return c;
}
afterEach(async () => {
  for (const c of contenitori.splice(0)) { void act(() => render(null, c)); c.remove(); }
  await caricaLingua('it');
});

const PRIMA = { pos: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', base: 'Base uno.', deep: 'Approfondita uno.' };
const SECONDA = { ...PRIMA, base: 'Base due.', deep: '' };

describe('spiegazione', () => {
  it('cambiata la spiegazione si torna alla base (non «non disponibile»), senza ricordare il «fondo»', () => {
    const vista = (s: typeof PRIMA) => <FoglioSpiegazione aperto forma="colonna" chi="bruno" onChiudi={() => {}} spiegazione={s} />;
    const c = montato(vista(PRIMA));
    void act(() => c.querySelector<HTMLButtonElement>('.spiega-oltre')!.click());
    expect(c.querySelector('.spiega-testo')!.textContent).toContain('Approfondita uno.');
    void act(() => render(vista(SECONDA), c));
    expect(c.querySelector('.spiega-testo')!.textContent).toBe('Base due.');
    void act(() => render(vista(PRIMA), c));
    expect(c.querySelector('.spiega-testo')!.textContent).toBe('Base uno.');
  });

  it('la frase passata al foglio si legge prima della base', () => {
    const c = montato(<FoglioSpiegazione aperto forma="colonna" chi="bruno" onChiudi={() => {}} frase="Frase intera." spiegazione={PRIMA} />);
    expect(c.querySelector('.spiega-frase')!.textContent).toBe('Frase intera.');
  });

  it('il taglio a 3 righe vale solo se c’è «Di più»', () => {
    expect(montato(<FraseMaestro chi="bruno" espressione="spiega" frase="x" />).querySelector('.frase-intera')).not.toBeNull();
    expect(montato(<FraseMaestro chi="bruno" espressione="spiega" frase="x" onDiPiu={() => {}} />).querySelector('.frase-intera')).toBeNull();
  });
});

describe('nomi e grafico', () => {
  it('«1 giorno», al singolare, anche in inglese', async () => {
    const vista = () => <Settimana giorni={1} stati={['vale', 'vuoto', 'futuro', 'futuro', 'futuro', 'futuro', 'futuro']} oggi={1} onRegole={() => {}} />;
    expect(montato(vista()).querySelector('button')!.getAttribute('aria-label')).toBe('Questa settimana: 1 giorno fatto. Come conta la serie');
    await caricaLingua('en');
    expect(montato(vista()).querySelector('button')!.getAttribute('aria-label')).toContain('1 day done');
  });

  it('il riquadro calendario dice quanti giorni, da gruppo e da collegamento', () => {
    const dato = { tipo: 'calendario' as const, giorni: ['vale', 'vale', 'vuoto', 'riposo'] as const };
    const g = montato(<Riquadro etichetta="Ultime" dato={dato} />);
    expect(g.querySelector('[role=group]')!.getAttribute('aria-label')).toBe('Ultime: 2 giorni fatti');
    const a = montato(<Riquadro etichetta="Ultime" href="#x" dato={dato} />);
    expect(a.querySelector('a .solo-lettori')!.textContent).toBe('2 giorni fatti');
  });

  it('una posizione analizzata tra due buchi ha il suo punto; quelle unite dalla linea no', () => {
    const c = montato(<GraficoPartita valutazioni={[{ cp: 10 }, null, { cp: 200 }, null, { cp: 0 }, { cp: 5 }]} corrente={0} onVai={() => {}} />);
    expect(c.querySelectorAll('.grafico-solo')).toHaveLength(2);
  });
});

describe('maestro', () => {
  it('se il disegno non arriva riprova al ritorno della rete', async () => {
    carica.mockReset();
    carica.mockRejectedValueOnce(new Error('rete')).mockResolvedValue({ TESTA: '0 0 10 10', disegno: () => '<circle r="1"/>' });
    const { Maestro } = await import('./maestri/Maestro');
    const c = montato(<Maestro chi="bruno" espressione="spiega" />);
    await act(async () => { await Promise.resolve(); });
    expect(c.querySelector('circle')).toBeNull();
    await act(async () => { window.dispatchEvent(new Event('online')); await Promise.resolve(); });
    expect(c.querySelector('circle')).not.toBeNull();
  });
});
