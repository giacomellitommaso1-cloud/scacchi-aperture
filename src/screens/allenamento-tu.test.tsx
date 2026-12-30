// La nota sul «tu» in ogni punto dell'Allenamento che mostra una spiegazione, e l'attesa di «Avanti». La sessione è finta: si passano gli stati a mano.
// Fixture: testi e posizioni di prova, nessun contenuto di studio.
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { impostazioniPronte } from '../app/impostazioni';
import type { StatoSessione } from '../trainer';
import { Allenamento } from './Allenamento';

const finta = vi.hoisted(() => ({ emetti: (_s: unknown): void => {}, stato: null as unknown }));
const avanti = vi.hoisted(() => vi.fn());
vi.mock('../trainer', async (originale) => ({
  ...(await originale<typeof import('../trainer')>()),
  creaSessione: () => ({
    stato: () => finta.stato,
    iscrivi: (a: (s: unknown) => void) => { finta.emetti = (s) => { finta.stato = s; a(s); }; return () => {}; },
    rispondi: async () => {}, suggerimento() {}, salta() {}, avanti, fermati() {}, ancora() {}, uscita: () => null, chiudi() {},
  }),
}));
vi.mock('./allenamento-dati', async (originale) => ({
  ...(await originale<typeof import('./allenamento-dati')>()),
  carica: async () => ({
    stato: 'pronto', storage: {}, alberi: [], nomi: new Map(), giaOggi: 0, tempi: {},
    indice: new Map([['w', { uci: 'e2e4' }], ['b', { uci: 'e7e5' }]]),
    oggi: { piano: { reviews: [], news: [] } },
  }),
  quante: () => ({ ripassi: 0, nuove: 0 }),
}));
vi.mock('../app/motore-completo', () => ({ apriStorage: async () => ({}), motoreAutomatico: () => null }));
vi.mock('../data', async (originale) => ({
  ...(await originale<typeof import('../data')>()),
  dati: () => ({ posizione: async () => null }),
}));
vi.mock('../ui/Scacchiera', () => ({ Scacchiera: () => <div /> }));

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const DOPO_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
const chiave = (fen: string) => fen.split(' ').slice(0, 4).join(' ');
const passo = (color: 'w' | 'b') => {
  const fen = color === 'w' ? INIZIO : DOPO_E4;
  return { cardId: color, color, key: chiave(fen), fen, fenPartenza: fen, mosse: [], alberoId: 'a', continua: false, nuova: false, riproposta: false };
};
/** Spiegazione che dice «tu» a `you`. */
const spiegazione = (you: 'w' | 'b') => ({
  tipo: 'ok' as const,
  spiegazione: { pos: chiave(INIZIO), move: 'e2e4', type: 'mossa', author: 'coach', you, base: 'Testo di prova per te.', deep: 'Testo di prova lungo per te.', facts: [], src: [] },
});
const progresso = { fatte: 1, totale: 3 };

const NERO = 'Qui «tu» è chi gioca il Nero.';
const BIANCO = 'Qui «tu» è chi gioca il Bianco.';

describe('allenamento: la nota sul «tu»', () => {
  const radice = document.createElement('div');
  afterEach(() => { act(() => render(null, radice)); radice.remove(); localStorage.clear(); });

  const monta = async (): Promise<void> => {
    document.body.append(radice);
    finta.stato = { fase: 'domanda', progresso, passo: passo('w') };
    impostazioniPronte.value = true;
    window.location.hash = '#/allenamento?modo=piano';
    act(() => render(<Allenamento />, radice));
    await vi.waitFor(() => expect(radice.querySelector('[data-testid="all"]')).not.toBeNull());
  };
  const stato = (s: Record<string, unknown>) => act(() => finta.emetti({ progresso, ...s } as unknown as StatoSessione));
  const premi = async (id: string) => {
    // I comandi rispondono solo dopo un attimo dal cambio di passo (doppio tocco).
    await new Promise((r) => setTimeout(r, 400));
    act(() => (radice.querySelector<HTMLButtonElement>(`[data-testid="${id}"]`)
      ?? [...radice.querySelectorAll('button')].find((b) => b.textContent === id)!).click());
  };
  const note = (dentro: ParentNode = radice) => [...dentro.querySelectorAll('[data-testid="pannello-tu"]')].map((x) => x.textContent);

  const piuTesto = () => premi('Di più');
  const chiudi = () => act(() => document.querySelector<HTMLButtonElement>('[aria-label="Chiudi la spiegazione"]')!.click());
  const alBlocco = () => note(radice.querySelector('.frase-maestro')!);
  // Foglio dal basso o colonna del PC, secondo la larghezza.
  const nelFoglio = () => note(document.querySelector('[role="dialog"], .spiega-colonna')!);

  for (const [studio, altro, frase] of [['w', 'b', NERO], ['b', 'w', BIANCO]] as const) {
    it(`studio ${studio}: presentazione e risposta giusta, nel blocco e nel foglio`, async () => {
      await monta();
      const mossa = studio === 'w' ? 'e2e4' : 'e7e5';
      stato({ fase: 'presentazione', passo: passo(studio), mossaGiusta: mossa, spiegazione: spiegazione(altro) });
      expect(alBlocco()).toEqual([frase]);

      stato({ fase: 'giusta', passo: passo(studio), mossa, voto: 'good', spiegazione: spiegazione(altro) });
      expect(radice.querySelector('[data-testid="all-frase"]')).not.toBeNull();
      expect(alBlocco()).toEqual([frase]);

      await piuTesto();
      expect(nelFoglio()).toEqual([frase]);
    });

    it(`studio ${studio}: alternativa e mossa giusta`, async () => {
      await monta();
      const mossaGiusta = studio === 'w' ? 'e2e4' : 'e7e5';
      stato({
        fase: 'alternativa', passo: passo(studio), mossaGiocata: studio === 'w' ? 'd2d4' : 'd7d5', mossaGiusta,
        testo: 'Prova.', spiegazioneGiusta: spiegazione(altro), buone: [],
      });
      expect(alBlocco()).toEqual([]); // nel blocco c'è solo la frase di servizio
      await piuTesto();
      expect(nelFoglio()).toEqual([frase]);
      chiudi();

      await premi('all-riprova'); // nel giro di prova non c'è spiegazione
      expect(note()).toEqual([]);
      await premi('all-giusta');
      expect(alBlocco()).toEqual([frase]);
    });

    it(`studio ${studio}: confutazione dell'errore e poi la mossa giusta`, async () => {
      await monta();
      stato({
        fase: 'errore', passo: passo(studio), mossaGiocata: studio === 'w' ? 'd2d4' : 'd7d5', mossaGiusta: studio === 'w' ? 'e2e4' : 'e7e5', buone: [],
        confutazione: { stato: 'pronta', linea: [studio === 'w' ? 'd7d5' : 'e4d5'], fenDopo: studio === 'w'
          ? 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1'
          : 'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', spiegazione: spiegazione(altro).spiegazione, grave: true },
        spiegazioneGiusta: spiegazione(altro),
      });
      expect(alBlocco()).toEqual([frase]);
      await premi('all-giusta');
      expect(alBlocco()).toEqual([frase]);
    });
  }

  it('se «tu» è il colore che studio non si scrive nulla', async () => {
    await monta();
    stato({ fase: 'giusta', passo: passo('w'), mossa: 'e2e4', voto: 'good', spiegazione: spiegazione('w') });
    expect(note()).toEqual([]);
    await piuTesto();
    expect(note()).toEqual([]);
  });

  it('dopo una risposta giusta non si va avanti da soli', async () => {
    await monta();
    stato({ fase: 'giusta', passo: passo('w'), mossa: 'e2e4', voto: 'good', spiegazione: spiegazione('w') });
    await new Promise((r) => setTimeout(r, 1500));
    expect(avanti).not.toHaveBeenCalled();
    await premi('all-avanti');
    expect(avanti).toHaveBeenCalledTimes(1);
  });
});
