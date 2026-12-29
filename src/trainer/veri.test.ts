// Allenamento sui file veri di `public/data` (livello 2). Solo proprietà sempre vere: i dati si rigenerano.
import { calcolaConfutazione } from './confutazione';
import { lessicoGiudizi } from './lessico';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { applicaUci, caricaPosizione, positionKey } from '../core/chess';
import type { RepertoireTree } from '../core/model/types';
import { candidatesWithinTolerance, usableEval } from '../core/repertoire';
import { creaDati } from '../data';
import { openStorage } from '../storage';
import { creaSessione, indicizza, preparaPiano } from './index';

const CARTELLA = resolve(__dirname, '../../public/data');
const dati = creaDati({
  base: '/d/',
  fetch: (async (u: string) => {
    try {
      return new Response(new Uint8Array(readFileSync(resolve(CARTELLA, u.replace('/d/', '')))) as BodyInit);
    } catch {
      return new Response('', { status: 404 });
    }
  }) as typeof fetch,
});
const now = () => new Date('2026-03-10T09:00:00Z');

async function avvia(albero: RepertoireTree) {
  const storage = await openStorage({ factory: new IDBFactory(), now });
  const oggi = await preparaPiano({ storage, alberi: [albero], now: now(), timeZone: 'Europe/Rome', dailyNew: 1000, minutes: 1000 });
  const sessione = creaSessione({ storage, alberi: [albero], oggi, modo: 'impara', dati, motore: null, timeZone: 'Europe/Rome', now, seme: 3 });
  return { storage, sessione, indice: indicizza([albero]) };
}

describe('allenamento sui dati veri del livello 2', () => {
  it('ogni albero proposto si impara per intero rispondendo con la mossa del repertorio', { timeout: 60_000 }, async () => {
    const rep = (await dati.repertorio(2))!;
    expect(rep.proposals.length).toBeGreaterThan(0);
    for (const p of rep.proposals) {
      const albero = rep.trees.find((t) => t.id === p.treeId)!;
      const { storage, sessione, indice } = await avvia(albero);
      expect(indice.size).toBeGreaterThan(0);
      let passi = 0;
      for (let s = sessione.stato(); s.fase !== 'fine'; s = sessione.stato()) {
        expect(++passi).toBeLessThanOrEqual(indice.size * 40);
        if (s.fase === 'presentazione' || s.fase === 'giusta') { sessione.avanti(); continue; }
        if (s.fase !== 'domanda') throw new Error(s.fase);
        const { passo } = s;
        expect(passo.mosse.reduce((f, m) => applicaUci(f, m), passo.fenPartenza)).toBe(passo.fen);
        expect(positionKey(passo.fen)).toBe(passo.key);
        await sessione.rispondi(indice.get(passo.cardId)!.uci);
      }
      // Una scheda per posizione, con un solo voto ciascuna.
      expect((await storage.cards.list()).length).toBe(indice.size);
      expect(await storage.reviews.count()).toBe(indice.size);
      storage.close();
    }
  });

  it('una mossa sbagliata senza conf/ né motore: «Analisi non disponibile»; una alternativa entro la tolleranza non è un errore', async () => {
    const rep = (await dati.repertorio(2))!;
    for (const albero of rep.trees) {
      const { storage, sessione, indice } = await avvia(albero);
      sessione.avanti(); // dalla presentazione alla domanda
      const s = sessione.stato();
      if (s.fase !== 'domanda') throw new Error(s.fase);
      const attesa = indice.get(s.passo.cardId)!.uci;
      const record = await dati.posizione(s.passo.key);
      const buone = usableEval(record?.eval) ? candidatesWithinTolerance(record.eval, albero.color, 30).map((c) => c.uci) : [];
      const sbagliata = caricaPosizione(s.passo.fen).moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion ?? ''))
        .find((u) => u !== attesa && !buone.includes(u))!;
      await sessione.rispondi(sbagliata);
      await sessione.attendiConfutazione();
      const e = sessione.stato();
      if (e.fase !== 'errore') throw new Error(e.fase);
      // Senza motore serve un'analisi salvata: quella di `conf/` o quella della posizione dopo l'errore in `pos/`.
      const salvata = (await dati.confutazioni(s.passo.key))?.byMove[sbagliata]
        ?? (await dati.posizione(positionKey(applicaUci(s.passo.fen, sbagliata))))?.eval;
      expect(e.confutazione.stato).toBe(usableEval(salvata) ? 'pronta' : 'non-disponibile');
      storage.close();

      const altra = buone.find((u) => u !== attesa);
      if (altra === undefined) continue;
      const b = await avvia(albero);
      b.sessione.avanti();
      await b.sessione.rispondi(altra);
      expect(b.sessione.stato().fase).toBe('alternativa');
      b.storage.close();
    }
  });
});

describe('confutazione da un file vero di conf/ (V1-076)', () => {
  it('l’allenamento usa l’analisi salvata, senza motore, e spiega l’errore', async () => {
    const rep = (await dati.repertorio(2))!;
    let provate = 0;
    for (const albero of rep.trees) {
      for (const nodo of albero.nodes) {
        if (!nodo.my || provate >= 5) continue;
        const insieme = await dati.confutazioni(nodo.key);
        const w = Object.keys(insieme?.byMove ?? {}).sort()[0];
        if (w === undefined) continue;
        const motore = { analizza: () => Promise.reject(new Error('non serve')) };
        const c = await calcolaConfutazione({ fen: `${nodo.key} 0 1`, uci: w, giusta: nodo.my.uci, level: 2, dati, motore, lessico: lessicoGiudizi });
        expect(c.stato).toBe('pronta');
        if (c.stato !== 'pronta') continue;
        expect(c.linea).toEqual(insieme!.byMove[w]!.pvs[0]!.moves);
        expect(c.spiegazione, `${nodo.key} ${w}`).not.toBeNull();
        provate++;
      }
    }
    expect(provate).toBe(5);
  });
});
