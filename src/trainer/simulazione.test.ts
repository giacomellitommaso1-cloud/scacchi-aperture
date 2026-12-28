// SPEC_MEMORIA 9: 30 giorni di un utente simulato (oblio casuale a seme fisso) sul repertorio vero di livello 2.
// I tempi per passo sono IPOTESI: servono a confrontare, non a promettere minuti. `SIMULAZIONE=1` stampa i numeri.
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { RepertoireTree } from '../core/model/types';
import { lineaImparata, lineeDi } from '../core/srs';
import { applicaUci } from '../core/chess';
import { openStorage } from '../storage';
import { casuale } from './indice';
import { creaSessione, indicizza, preparaPiano } from './index';

const ALBERI = (JSON.parse(gunzipSync(readFileSync(resolve(__dirname, '../../public/data/rep/2.json.gz'))).toString()) as { trees: RepertoireTree[] }).trees;
const scelti = ['w2-three-knights-opening', 'b2-king-s-pawn-game-e2e4', 'b2-queen-s-pawn-game-d2d4'].map((x) => ALBERI.find((t) => t.id === x)!);
const TEMPI = { presentazione: 20, prova: 6, richiamo: 6, passaggio: 3, ripasso: 8, finale: 6, errore: 25 } as const;
const GIORNI = 30;
const SBAGLIATE = ['a2a3', 'h2h3', 'a7a6', 'h7h6', 'a2a4', 'h7h5', 'b1a3', 'b8a6'];

const legale = (fen: string, u: string): boolean => { try { applicaUci(fen, u); return true; } catch { return false; } };

/** `abilita` = esponente sulla probabilità di ricordare prevista dal pianificatore (1 = come previsto). */
async function simula(ripassi: 'linea' | 'posizione', abilita: number, dailyNew: number) {
  const rnd = casuale(12345);
  let adesso = new Date('2026-03-10T18:00:00Z');
  const now = () => adesso;
  const storage = await openStorage({ factory: new IDBFactory(), now });
  const indice = indicizza(scelti);
  const linee = lineeDi(scelti, (id) => indice.get(id)?.uci);
  const minuti: number[] = [], scadute: number[] = [];
  /** Per albero, la linea aperta. */
  const aperta = new Map<string, string>();
  const studiate = new Set<string>();

  for (let giorno = 0; giorno < GIORNI; giorno++) {
    adesso = new Date(Date.parse('2026-03-10T18:00:00Z') + giorno * 86_400_000);
    const oggi = await preparaPiano({ storage, alberi: scelti, now: adesso, timeZone: 'Europe/Rome', dailyNew });
    scadute.push(oggi.piano.reviews.length + oggi.piano.overflowReviews.length);
    const s = creaSessione({ storage, alberi: scelti, oggi, modo: 'piano', ripassi, dati: { posizione: async () => null, confutazioni: async () => null }, motore: null, timeZone: 'Europe/Rome', now, seme: giorno + 1 });
    let secondi = 0, passi = 0;
    for (let st = s.stato(); st.fase !== 'fine'; st = s.stato()) {
      expect(++passi, `giorno ${giorno}: giro infinito`).toBeLessThan(2000);
      if (st.fase !== 'domanda') {
        secondi += st.fase === 'presentazione' ? TEMPI.presentazione : st.fase === 'giusta' ? 0 : TEMPI.errore;
        s.avanti();
        continue;
      }
      const { passo } = st;
      secondi += TEMPI[passo.momento];
      const card = await storage.cards.get(passo.cardId);
      let p: number;
      if (passo.momento === 'prova') p = 0.95;
      else if (!card) p = passo.momento === 'finale' ? 0.85 : 0.7;
      else {
        const t = Math.max(0, adesso.getTime() - Date.parse(card.last_review!)) / 86_400_000;
        p = Math.pow(1 + (19 / 81) * (t / card.stability), -0.5 * abilita);
        if (t < 0.02) p = 0.9;
      }
      if (passo.momento === 'finale') {
        const linea = passo.lineaId!;
        const albero = passo.alberoId;
        const prima = aperta.get(albero);
        if (prima && prima !== linea) {
          expect(linee.find((l) => l.id === prima)!.posizioni.every((x) => studiate.has(x.cardId)), `giorno ${giorno}: ${prima} lasciata a metà`).toBe(true);
        }
        aperta.set(albero, linea);
        studiate.add(passo.cardId);
      }
      const giusta = rnd() < p;
      adesso = new Date(adesso.getTime() + TEMPI[passo.momento] * 1000);
      const sbagliata = SBAGLIATE.find((u) => u !== indice.get(passo.cardId)!.uci && legale(passo.fen, u)) ?? indice.get(passo.cardId)!.uci;
      await s.rispondi(giusta ? indice.get(passo.cardId)!.uci : sbagliata);
    }
    minuti.push(secondi / 60);
  }
  const schede = new Set((await storage.cards.list()).map((c) => c.id));
  const ultime = new Map((await storage.reviews.list()).map((r) => [r.cardId, r.rating]));
  const inErrore = new Set([...ultime].filter(([, r]) => r === 1).map(([id]) => id));
  storage.close();
  const media = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
  return {
    minutiMedi: +media(minuti).toFixed(1), minutiMax: +Math.max(...minuti).toFixed(1),
    codaMedia: +media(scadute).toFixed(1), codaMax: Math.max(...scadute), codaUltimaSettimana: +media(scadute.slice(-7)).toFixed(1), codaSettimanaPrima: +media(scadute.slice(-14, -7)).toFixed(1),
    posizioni: `${schede.size}/${indice.size}`,
    quote: {
      posizioni: schede.size / indice.size,
      complete: linee.filter((l) => l.posizioni.every((p) => schede.has(p.cardId))).length / linee.length,
    },
    lineeImparate: `${linee.filter((l) => lineaImparata(l, schede, inErrore)).length}/${linee.length}`,
    lineeComplete: `${linee.filter((l) => l.posizioni.every((p) => schede.has(p.cardId))).length}/${linee.length}`,
  };
}

describe('30 giorni di un utente simulato', () => {
  it.each([
    ['linea', 1, 5], ['posizione', 1, 5], ['linea', 2.5, 5], ['linea', 1, 3], ['linea', 1, 8],
  ] as const)('ripassi «%s», oblio %s, %s nuove al giorno', { timeout: 120_000 }, async (ripassi, abilita, nuove) => {
    const r = await simula(ripassi, abilita, nuove);
    if (process.env['SIMULAZIONE']) process.stdout.write(`${ripassi} oblio=${abilita} nuove=${nuove} ${JSON.stringify(r)}\n`);
    // La coda non cresce senza fine e le sessioni restano brevi (tempi ipotizzati sopra).
    expect(r.codaMax).toBeLessThan(60);
    expect(r.minutiMax).toBeLessThan(30);
    expect(r.codaUltimaSettimana).toBeLessThan(r.codaSettimanaPrima + 3);
    // E si va avanti davvero: in 30 giorni quasi tutto il repertorio ha una scheda, con le linee finite.
    expect(r.quote.posizioni).toBeGreaterThanOrEqual(0.9);
    expect(r.quote.complete).toBeGreaterThanOrEqual(0.9);
  });
});
