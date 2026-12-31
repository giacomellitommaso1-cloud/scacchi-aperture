// Ogni riquadro: senza dati non inventa numeri; con la fonte guasta lo dice.
// @vitest-environment happy-dom
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { beforeAll, describe, expect, it } from 'vitest';
import { caricaLingua } from '../../../testi';
import type { DatiFonti, ValoriFonti } from '../fonti';
import { RIQUADRI, type Fonte } from '../registro';

const VUOTI: DatiFonti = {
  piano: { ok: true, valore: { giorno: '2026-12-30', stato: 'senza-repertorio', righe: [], errori: 0, finito: false, inCoda: { ripassi: 0, novita: 0 }, altro: false, resoconto: { mosse: { giuste: 0, totale: 0 }, nuove: 0, puzzle: { risolti: 0, totale: 0 } } } },
  serie: { ok: true, valore: { oggi: '2026-12-30', serie: 0, totale: 0, fatte: 0, valeOggi: false, riposiRimasti: 2, settimane: [[{ giorno: '2026-12-30', stato: 'in-corso' }]] } },
  schede: { ok: true, valore: { scelto: false, alberi: [], aperture: [], cards: [], reviews: [], statistiche: { vuote: true, lineeImparate: 0, lineeTotali: 0, daRipassare: 0, posizioniNuove: 0, erroriFrequenti: [], giorni: [] }, mappa: { risposte: 0, sufficiente: false, aperture: [], apertureConPocheRisposte: 0, posizioni: [] } } },
  puzzle: { ok: true, valore: { attuale: { r: 1500, rd: 350, vol: 0.06, provvisorio: true, giocati: 0 }, storia: [] } },
  partite: { ok: true, valore: { partite: [], analisi: [], errori: [] } },
  runs: { ok: true, valore: [] as ValoriFonti['runs'] },
};
const GUASTI = Object.fromEntries((Object.keys(VUOTI) as Fonte[]).map((f) => [f, { ok: false, errore: new Error('prova') }])) as DatiFonti;

async function testoDi(id: string, dati: DatiFonti): Promise<string> {
  const { default: Codice } = await RIQUADRI.find((r) => r.id === id)!.carica!();
  const c = document.createElement('div');
  await act(() => { render(<Codice dati={dati} />, c); });
  return c.textContent!;
}

beforeAll(() => caricaLingua('it'));

const ATTESI: Record<string, string> = {
  andamento: 'Punti—',
  rivedere: 'Da rivedereNessuna mossa da rivedere',
  errori: 'Errori—',
  linee: 'Linee—',
  ricordate: 'Mosse ricordate—',
  gravi: 'Errori gravi—',
  record: 'Record garaNessuna gara',
  sfida: 'Sfida del giorno',
  partita: 'Ultima partitaImporta una partita',
  linea: 'Linea del giornoScegli un’apertura',
};

describe('riquadri di Oggi', () => {
  it('tutti tranne settimana e programma hanno il loro pezzo di codice', () => {
    expect(RIQUADRI.filter((r) => !r.carica).map((r) => r.id)).toEqual(['settimana', 'programma']);
  });
  it.each(Object.entries(ATTESI))('%s senza dati', async (id, atteso) => {
    expect(await testoDi(id, VUOTI)).toBe(atteso);
  });
  it('il calendario vuoto è una griglia, senza numeri', async () => {
    expect(await testoDi('giorni', VUOTI)).toBe('Ultime 5 settimane0 giorni fatti'); // il conto è solo per chi legge lo schermo
  });
  // «Sfida del giorno» non legge niente per disegnarsi.
  it.each(RIQUADRI.filter((r) => r.carica && r.id !== 'sfida').map((r) => r.id))('%s con la fonte guasta', async (id) => {
    expect(await testoDi(id, GUASTI)).toContain('Non disponibile');
  });
});
