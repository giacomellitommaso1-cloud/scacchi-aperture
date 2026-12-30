// Difetti trovati dalla revisione di Allenamento. La sessione e la scacchiera sono finte: stati e mosse si passano a mano.
// Fixture: posizioni e testi di prova, nessun contenuto di studio.
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { impostazioniPronte } from '../app/impostazioni';
import { applicaUci } from '../core/chess';
import { caricaLingua } from '../testi';
import type { StatoSessione } from '../trainer';
import { Allenamento } from './Allenamento';
import { valorePrincipio } from './allenamento-dati';

const finta = vi.hoisted(() => ({
  emetti: (_s: unknown): void => {}, stato: null as unknown, pronto: {} as Record<string, unknown>,
  fen: '', muovi: (_m: { uci: string; fenDopo: string }): boolean => false,
}));
const rispondi = vi.hoisted(() => vi.fn(async () => {}));
const suona = vi.hoisted(() => vi.fn());
vi.mock('../board/suoni', () => ({ creaSuoni: () => ({ suona, chiudi() {} }) }));
vi.mock('../trainer', async (originale) => ({
  ...(await originale<typeof import('../trainer')>()),
  creaSessione: () => ({
    stato: () => finta.stato,
    iscrivi: (a: (s: unknown) => void) => { finta.emetti = (s) => { finta.stato = s; a(s); }; return () => {}; },
    rispondi, suggerimento() {}, salta() {}, avanti() {}, fermati() {}, ancora() {}, uscita: () => null, chiudi() {},
  }),
}));
vi.mock('./allenamento-dati', async (originale) => ({
  ...(await originale<typeof import('./allenamento-dati')>()),
  carica: async () => ({ stato: 'pronto', storage: {}, alberi: [], nomi: new Map(), famiglie: new Map(), oggi: { piano: { reviews: [], news: [] } }, ...finta.pronto }),
  quante: () => ({ ripassi: 0, nuove: 0 }),
  prossimoRipasso: async () => null,
}));
vi.mock('../app/motore-completo', () => ({ apriStorage: async () => ({}), motoreAutomatico: () => null }));
vi.mock('../data', async (originale) => ({ ...(await originale<typeof import('../data')>()), dati: () => ({ posizione: async () => null }) }));
vi.mock('../ui/Scacchiera', () => ({
  Scacchiera: (p: { fen: string; bloccata: boolean; onMossa: typeof finta.muovi }) => {
    finta.fen = p.fen;
    finta.muovi = p.onMossa;
    return <div class="scacchiera" data-bloccata={p.bloccata ? 'si' : 'no'} />;
  },
}));

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const ARROCCO = 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
const PROMOZIONE = '8/P6k/8/8/8/8/7K/8 w - - 0 1';
const PRESA_AL_VARCO = 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3';
const chiave = (fen: string) => fen.split(' ').slice(0, 4).join(' ');
const passo = (fen = INIZIO) => ({
  cardId: 'w', color: 'w', key: chiave(fen), fen, fenPartenza: fen, mosse: [], alberoId: 'a', continua: false, nuova: false, riproposta: false,
  momento: 'ripasso', sezione: 'ripassi',
});
const x = { pos: chiave(INIZIO), move: 'e2e4', type: 'mossa', author: 'coach', you: 'w', base: 'Testo di prova.', deep: 'Testo di prova lungo.', facts: [], src: [] };
const spiega = { tipo: 'ok', spiegazione: x };
const manca = { tipo: 'non-disponibile', testo: 'Analisi non disponibile' };
const pronta = (grave: boolean) => ({ stato: 'pronta', linea: ['e7e5'], fenDopo: applicaUci(INIZIO, 'a2a3'), spiegazione: x, grave });
const PASSO = passo(); // come nella sessione vera: lo stesso oggetto mentre la confutazione arriva
const errore = (confutazione: unknown) => ({
  fase: 'errore', passo: PASSO, mossaGiocata: 'a2a3', mossaGiusta: 'e2e4', confutazione, spiegazioneGiusta: spiega, buone: [],
});
const progresso = { fatte: 0, totale: 3 };
const riepilogo = { posizioni: 0, totale: 0, giusteAlPrimoColpo: 0, daRivedere: 0, saltate: 0, errori: [], lineeImparate: [] };

const radice = document.createElement('div');
const aspetta = (ms = 400) => act(() => new Promise<void>((r) => setTimeout(r, ms)));
const stato = (s: Record<string, unknown>) => act(() => finta.emetti({ progresso, ...s } as unknown as StatoSessione));
async function monta(o: { uci?: string; fen?: string; pronto?: Record<string, unknown> } = {}): Promise<void> {
  finta.pronto = { indice: new Map([['w', { uci: o.uci ?? 'e2e4' }]]), giaOggi: 0, ...o.pronto };
  document.body.append(radice);
  finta.stato = { fase: 'domanda', progresso, passo: passo(o.fen) };
  impostazioniPronte.value = true;
  window.location.hash = '#/allenamento?modo=piano';
  act(() => render(<Allenamento />, radice));
  await vi.waitFor(() => expect(radice.querySelector('[data-testid="all"]')).not.toBeNull());
  await aspetta();
}
const q = (id: string) => radice.querySelector<HTMLElement>(`[data-testid="${id}"]`);
const messaggio = () => q('all-messaggio')!;
const premi = async (id: string) => { await aspetta(); act(() => q(id)!.click()); await aspetta(); };
const gioca = async (uci: string) => {
  await vi.waitFor(() => expect(radice.querySelector('.scacchiera')!.getAttribute('data-bloccata')).toBe('no'), { timeout: 3000 });
  const fenDopo = applicaUci(finta.fen, uci);
  act(() => { expect(finta.muovi({ uci, fenDopo })).toBe(true); });
};

afterEach(async () => {
  act(() => render(null, radice));
  radice.remove();
  localStorage.clear();
  rispondi.mockClear();
  suona.mockClear();
  vi.unstubAllGlobals();
  await caricaLingua('it');
});

describe('«Rigiocala»', () => {
  const rigioca = async (confutazione: unknown) => {
    await monta();
    stato(errore({ stato: 'in-arrivo' }));
    stato(errore(confutazione));
    await premi('all-riprova');
    await gioca('a2a3');
  };

  it('dopo un errore grave la stessa mossa è rossa', async () => {
    await rigioca(pronta(true));
    expect(messaggio().textContent).toContain('Non è questa. Prova ancora.');
    expect(messaggio().className).toContain('errore');
  });

  it.each([['lieve', pronta(false)], ['senza analisi', { stato: 'non-disponibile', testo: 'Analisi non disponibile' }]])(
    'dopo un errore %s il testo è neutro', async (_n, confutazione) => {
      await rigioca(confutazione);
      expect(messaggio().textContent).toContain('Non è la mossa del repertorio. Prova ancora.');
      expect(messaggio().className).not.toContain('errore');
    });

  it('sul PC la colonna «Di più» si chiude e non si riapre da sola', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('1024px'), addEventListener() {}, removeEventListener() {} }));
    await monta();
    stato(errore({ stato: 'in-arrivo' }));
    stato(errore(pronta(false)));
    await aspetta();
    act(() => radice.querySelector<HTMLButtonElement>('.frase-di-piu')!.click());
    expect(radice.querySelector('.spiega-colonna')).not.toBeNull();
    await premi('all-riprova');
    await gioca('e2e4');
    await aspetta();
    expect(messaggio().textContent).toContain('È la mossa del repertorio');
    expect(radice.querySelector('.spiega-colonna')).toBeNull();
  });
});

describe('suono di errore', () => {
  const suoniErrore = () => suona.mock.calls.filter((c) => c[0] === 'errore').length;

  it.each([['grave', pronta(true), 1], ['lieve', pronta(false), 0], ['senza analisi', { stato: 'non-disponibile', testo: 'x' }, 0]])(
    'errore %s', async (_n, confutazione, volte) => {
      await monta();
      stato(errore({ stato: 'in-arrivo' }));
      expect(suoniErrore()).toBe(0);
      stato(errore(confutazione));
      expect(suoniErrore()).toBe(volte);
    });
});

describe('salvataggio fallito', () => {
  it('l’aiuto chiesto dopo compare nel blocco annunciato, con l’avviso', async () => {
    await monta();
    stato({ fase: 'domanda', passo: passo(), avviso: 'Risposta non salvata: riprova.' });
    stato({ fase: 'domanda', passo: passo(), avviso: 'Risposta non salvata: riprova.', suggerimento: { da: 'e2' } });
    const blocco = messaggio().closest('[role="status"]')!;
    expect(blocco.textContent).toContain('muovi il pezzo in e2');
    expect(blocco.textContent).toContain('Risposta non salvata');
  });
});

describe('«Riprendi» e mossa cambiata', () => {
  it('stanno fuori dal blocco del maestro, che taglia il testo', async () => {
    await monta({ pronto: { giaOggi: 2, avviso: 'Avviso di prova sulle posizioni.' } });
    expect(radice.querySelector('.all-maestro')!.textContent).not.toMatch(/Riprendi:|Avviso di prova/);
    expect(q('all-ripresa')!.textContent).toContain('2 posizioni');
    expect(q('all-avviso')!.textContent).toBe('Avviso di prova sulle posizioni.');
  });

  it('ci sono anche alla fine, se non c’è stata nessuna domanda', async () => {
    await monta({ pronto: { avviso: 'Avviso di prova sulle posizioni.' } });
    stato({ fase: 'fine', motivo: 'vuota', riepilogo, puoAncora: false });
    expect(q('all-fine')!.textContent).toContain('Niente da ripassare.');
    expect(q('all-fine')!.textContent).toContain('Avviso di prova sulle posizioni.');
  });
});

describe('«Linea imparata»', () => {
  it('dice il nome della linea, in vista e nell’annuncio', async () => {
    await monta({ pronto: { linee: new Map([['l1', { nome: 'Linea di prova' }]]) } });
    stato({ fase: 'giusta', passo: passo(), mossa: 'e2e4', spiegazione: spiega, lineaImparata: 'l1' });
    expect(radice.querySelector('.all-imparata')!.textContent).toBe('Linea imparata: Linea di prova');
    expect(messaggio().querySelector('.solo-lettori')!.textContent).toContain('Linea imparata: Linea di prova.');
  });
});

describe('in inglese', () => {
  const ITALIANO = /Analisi|disponibile|Cavallo|Pedone|Linea imparata|Hai giocato|posizione|vantaggio/;

  it('dati mancanti, mosse dette e linea imparata non si mescolano con l’italiano', async () => {
    expect(await caricaLingua('en')).toBe(true);
    await monta({ pronto: { linee: new Map([['l1', { nome: 'Nome di prova', originale: 'Test line' }]]) } });
    stato({ fase: 'presentazione', passo: passo(), mossaGiusta: 'e2e4', spiegazione: manca });
    expect(messaggio().textContent).toContain('Analysis');
    expect(messaggio().textContent).not.toMatch(ITALIANO);
    stato({ fase: 'giusta', passo: passo(), mossa: 'g1f3', spiegazione: manca, lineaImparata: 'l1' });
    expect(messaggio().textContent).toContain('Nf3');
    expect(messaggio().textContent).toContain('Test line');
    expect(messaggio().textContent).not.toMatch(ITALIANO);
    stato(errore({ stato: 'non-disponibile', testo: 'Analisi non disponibile' }));
    expect(q('all-senza-analisi')!.textContent).not.toMatch(ITALIANO);
    stato({ fase: 'non-giudicata', passo: passo(), mossaGiocata: 'a2a3', mossaGiusta: 'e2e4', testo: 'Analisi non disponibile', spiegazioneGiusta: manca });
    expect(messaggio().textContent).not.toMatch(ITALIANO);
    await premi('all-giusta');
    expect(messaggio().textContent).not.toMatch(ITALIANO);
  });

  it('i conteggi dei principi sono in inglese', async () => {
    await caricaLingua('en');
    const base = { id: 'p', testo: '', stato: 'attivo' };
    const testi = [
      { check: 'sviluppo', sviluppati: 2 }, { check: 'centro', pedoni: [], attacchi: 1 },
      { check: 'sicurezzaRe', haArroccato: false, suCasaIniziale: true, dirittoCorto: true, dirittoLungo: true },
      { check: 'stessoPezzo', occorrenze: [] }, { check: 'donnaPresto', presto: false }, { check: 'pezziIndifesi', case: [] },
      { check: 'torriCollegate', collegate: false },
    ].map((y) => valorePrincipio({ ...base, ...y } as unknown as Parameters<typeof valorePrincipio>[0])).join(' | ');
    expect(testi).toContain('Knights and bishops developed: 2 of 4');
    expect(testi).not.toMatch(/Cavalli|Pedoni|Re sulla|Nessun|donna|Pezzi|Torri|nessuno/);
  });
});

describe('mosse speciali', () => {
  it.each([
    ['arrocco (re sulla casa d’arrivo)', ARROCCO, 'e1g1', 'e1g1'],
    ['arrocco (re sulla torre)', ARROCCO, 'e1g1', 'e1h1'],
    ['promozione', PROMOZIONE, 'a7a8q', 'a7a8q'],
    ['presa al varco', PRESA_AL_VARCO, 'e5f6', 'e5f6'],
  ])('%s: è la mossa del repertorio', async (_n, fen, attesa, giocata) => {
    await monta({ fen, uci: attesa });
    await vi.waitFor(() => expect(radice.querySelector('.scacchiera')!.getAttribute('data-bloccata')).toBe('no'));
    act(() => { expect(finta.muovi({ uci: giocata, fenDopo: applicaUci(fen, attesa) })).toBe(true); });
    expect(messaggio().textContent).toContain('Giusto!');
    expect(rispondi).toHaveBeenCalledWith(attesa, expect.anything());
  });

  it('promozione a un altro pezzo: non è la mossa del repertorio', async () => {
    await monta({ fen: PROMOZIONE, uci: 'a7a8q' });
    await gioca('a7a8n');
    expect(messaggio().textContent).toContain('Non è la mossa del repertorio.');
  });
});
