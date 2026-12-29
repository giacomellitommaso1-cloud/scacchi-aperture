// «La so già», «Continua la prova» e primo ripasso scaglionato (SPEC_UNICA 1.5) sugli alberi pubblicati.
import 'fake-indexeddb/auto';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import type { AlberoUnito, FileAlberoUnito } from '../core/model/types';
import { PARTENZA, SCAGLIONE_GIORNI } from '../core/params';
import { localDay } from '../core/srs/day';
import { openStorage } from '../storage';
import { creaLaSoGia, creaProvaIniziale, pianoImpara, preparaPiano } from './index';
import { primoRipasso } from './saputa';

const leggi = (id: string): AlberoUnito => (JSON.parse(gunzipSync(readFileSync(`public/data/rep/${id}.json.gz`)).toString()) as FileAlberoUnito).tree;
// Gli alberi di SPEC_UNICA 1.5: Italiana, 1...e5 e 1.d4 d5.
const ALBERI = ['w-italian-game', 'b-king-s-pawn-game-e2e4', 'b-queen-s-pawn-game-d2d4'].map(leggi);
const TZ = 'Europe/Rome';
const adesso = new Date('2026-03-10T09:00:00Z');
const now = () => adesso;
const nuovo = () => openStorage({ factory: new IDBFactory(), now });

describe('primo ripasso scaglionato', () => {
  it('da 1 a 7 giorni secondo il posto, poi ricomincia', () => {
    const giorno = (p: number) => localDay(primoRipasso(adesso, p, TZ).getTime(), TZ);
    expect([0, 1, 6, 7, 13].map(giorno)).toEqual(['2026-03-11', '2026-03-12', '2026-03-17', '2026-03-11', '2026-03-17']);
  });
  it('mezzanotte locale anche attraverso il cambio dell’ora', () => {
    // In Italia l'ora legale comincia il 29 marzo 2026.
    const t = new Date('2026-03-27T22:30:00Z'); // 23:30 di Roma
    expect([0, 1, 2].map((p) => primoRipasso(t, p, TZ).toISOString())).toEqual(['2026-03-27T23:00:00.000Z', '2026-03-28T23:00:00.000Z', '2026-03-29T22:00:00.000Z']);
  });
});

describe('scaglionamento tra una sessione e l’altra', () => {
  const giorni = async (storage: Awaited<ReturnType<typeof nuovo>>) =>
    (await storage.cards.list()).map((c) => localDay(Date.parse(c.due), TZ)).sort();

  it('«La so già» ricomincia dal posto dopo l’ultimo di oggi', async () => {
    const storage = await nuovo();
    for (let volta = 0; volta < 3; volta++) {
      // Ogni volta una sessione nuova, come dopo una ricarica.
      const s = await creaLaSoGia({ storage, alberi: ALBERI, timeZone: TZ, now });
      expect(await s.rispondi(s.domanda()!.uci)).toBe('giusta');
    }
    expect(await giorni(storage)).toEqual(['2026-03-11', '2026-03-12', '2026-03-13']);
    storage.close();
  });

  it('anche «Da dove parti» continua dallo stesso conto', async () => {
    const storage = await nuovo();
    const s = await creaLaSoGia({ storage, alberi: ALBERI, timeZone: TZ, now });
    const prima = s.domanda()!;
    await s.rispondi(prima.uci);
    const prova = creaProvaIniziale({ storage, alberi: ALBERI, timeZone: TZ, now, studiate: [prima.cardId] });
    await prova.rispondi(prova.domanda()!.uci);
    expect(await giorni(storage)).toEqual(['2026-03-11', '2026-03-12']);
    storage.close();
  });
});

describe('«La so già»', () => {
  it('145 posizioni sapute: le nuove del giorno restano tutte e i ripassi si spargono su 7 giorni', async () => {
    const storage = await nuovo();
    const prima = await preparaPiano({ storage, alberi: ALBERI, now: adesso, timeZone: TZ });
    const s = await creaLaSoGia({ storage, alberi: ALBERI, timeZone: TZ, now });
    while (s.sapute() < 145) {
      const d = s.domanda();
      if (!d) { expect(s.daImparare()).toBeNull(); expect(s.prossima()).toBe(true); continue; }
      expect(await s.rispondi(d.uci)).toBe('giusta');
    }
    const schede = await storage.cards.list();
    expect(schede).toHaveLength(145);
    const dopo = await preparaPiano({ storage, alberi: ALBERI, now: adesso, timeZone: TZ });
    expect(dopo.piano.news.length).toBe(prima.piano.news.length);
    expect(dopo.piano.news.length).toBeGreaterThan(0);
    expect(dopo.piano.reviews).toEqual([]);
    expect(dopo.minuti).toBeLessThanOrEqual(prima.minuti + 2);
    const giorni = new Set(schede.map((c) => c.due));
    expect(giorni.size).toBe(SCAGLIONE_GIORNI);
    const perGiorno = [...giorni].map((g) => schede.filter((c) => c.due === g).length);
    expect(Math.max(...perGiorno)).toBeLessThan(60);
    expect(schede.every((c) => c.due > adesso.toISOString())).toBe(true);
    storage.close();
  }, 60_000);

  it('al primo errore la linea si ferma: «Impara» da quella posizione, poi la linea seguente', async () => {
    const storage = await nuovo();
    const s = await creaLaSoGia({ storage, alberi: ALBERI, timeZone: TZ, now });
    const prima = s.domanda()!;
    expect(prima.mosse).toEqual([]);
    await s.rispondi(prima.uci);
    const seconda = s.domanda()!;
    expect(await s.rispondi('a1a1')).toBe('illegale');
    // Una mossa legale diversa da quella attesa.
    let esito: string | null = 'illegale';
    for (const u of ['a2a3', 'h2h3', 'a2a4']) if (u !== seconda.uci && (esito = await s.rispondi(u)) === 'sbagliata') break;
    expect(esito).toBe('sbagliata');
    expect(s.domanda()).toBeNull();
    const tappa = s.daImparare()!;
    expect(tappa).toMatchObject({ lineaId: seconda.lineaId, da: 2 });
    expect(tappa.cardIds[0]).toBe(seconda.cardId);
    expect((await storage.cards.list()).map((c) => c.id)).toEqual([prima.cardId]);
    const oggi = await preparaPiano({ storage, alberi: ALBERI, now: adesso, timeZone: TZ });
    const impara = pianoImpara(oggi, tappa);
    expect(impara.piano.news).toEqual(tappa.cardIds);
    expect(impara.tappe).toEqual([tappa]);
    expect(s.prossima()).toBe(true);
    const dopo = s.domanda()!;
    expect(dopo.lineaId).not.toBe(seconda.lineaId);
    expect(dopo.cardId).not.toBe(seconda.cardId);
    storage.close();
  });
});

describe('«Continua la prova»', () => {
  const rispondi = async (p: ReturnType<typeof creaProvaIniziale>, errori: number) => {
    let n = 0;
    for (let d = p.domanda(); d; d = p.domanda()) {
      if (n < errori) {
        for (const u of ['a2a3', 'h2h3', 'a7a6', 'h7h6']) if (u !== d.uci && (await p.rispondi(u)) === 'sbagliata') break;
      } else await p.rispondi(d.uci);
      n++;
    }
    return n;
  };

  it('con al massimo 2 errori si aggiungono altre 12 posizioni', async () => {
    const storage = await nuovo();
    const p = creaProvaIniziale({ storage, alberi: ALBERI, timeZone: TZ, now });
    expect(p.puoContinuare()).toBe(false);
    expect(await rispondi(p, PARTENZA.erroriPerContinuare)).toBe(PARTENZA.posizioni);
    expect(p.errori()).toBe(2);
    expect(p.puoContinuare()).toBe(true);
    p.continua();
    expect(p.errori()).toBe(0);
    expect(await rispondi(p, 0)).toBe(PARTENZA.posizioni);
    expect(p.sapute()).toBe(2 * PARTENZA.posizioni - 2);
    storage.close();
  });

  it('con 3 errori la prova finisce', async () => {
    const storage = await nuovo();
    const p = creaProvaIniziale({ storage, alberi: ALBERI, timeZone: TZ, now });
    await rispondi(p, 3);
    expect(p.puoContinuare()).toBe(false);
    p.continua();
    expect(p.domanda()).toBeNull();
    storage.close();
  });
});
