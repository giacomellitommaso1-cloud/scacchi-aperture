// A fine gara la freccia e la frase del maestro dicono la stessa cosa (V2-043). Su tutte le posizioni che le gare possono
// chiedere, con i file veri di `public/data`.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { positionKey } from '../../core/chess';
import type { AlberoUnito } from '../../core/model/types';
import { sequenza } from '../../sfida';
import type { EsitoSfida } from '../../sfida';
import { linguaAttiva } from '../../testi';
import { mosseDette, spiega } from './errore';

const letti = await vi.hoisted(async () => {
  const { creaDati } = await import('../../data/dati');
  const fs = await import('node:fs');
  const path = await import('node:path');
  const cartella = path.resolve(__dirname, '../../../public/data');
  return creaDati({
    base: '/d/',
    fetch: (async (u: string) => {
      try {
        return new Response(new Uint8Array(fs.readFileSync(path.resolve(cartella, u.replace('/d/', '')))) as BodyInit);
      } catch {
        return new Response('', { status: 404 });
      }
    }) as typeof fetch,
  });
});
vi.mock('../../data', async (originale) => ({ ...(await originale<object>()), dati: () => letti }));

/** La prima mossa sbagliata che ha una confutazione preparata, per ogni posizione di ogni apertura offerta. */
async function errori(): Promise<EsitoSfida[]> {
  const indice = JSON.parse(new TextDecoder().decode((await import('node:zlib')).gunzipSync(readFileSync(resolve(__dirname, '../../../public/data/rep/index.json.gz'))))) as { trees: { id: string; listed: boolean }[] };
  const alberi = await Promise.all(indice.trees.filter((t) => t.listed).map(async (t) => (await letti.albero(t.id)) as AlberoUnito));
  const out: EsitoSfida[] = [];
  const viste = new Set<string>();
  for (const carta of sequenza(alberi, 'frecce')) {
    if (viste.has(carta.cardId)) continue;
    viste.add(carta.cardId);
    const c = await letti.confutazioni(positionKey(carta.fen)).catch(() => null);
    const giocata = Object.keys(c?.byMove ?? {}).sort().find((m) => !carta.accettate.includes(m));
    if (giocata) out.push({ domanda: { carta, fen: carta.fen, lato: carta.color }, risultato: 'sbagliata', giocata, giusta: carta.uci });
  }
  return out;
}

describe('fine gara: freccia e frase', () => {
  it('per ogni errore la freccia che si vede è la mossa di cui parla la frase', { timeout: 240_000 }, async () => {
    const ogni = await errori();
    // Tutte sarebbero minuti: una su tante, sparse su tutte le aperture (l'ordine della sequenza le alterna).
    const tutti = ogni.filter((_, i) => i % Math.max(1, Math.floor(ogni.length / 90)) === 0);
    expect(tutti.length).toBeGreaterThanOrEqual(90);
    const guai: string[] = [];
    const casi = { proposta: 0, punizione: 0 };
    for (const lingua of ['it', 'en'] as const) {
      linguaAttiva.value = lingua;
      for (const e of tutti) {
        const x = await spiega(e);
        const passo = x.passi[x.inizio]!;
        const f = passo.freccia;
        if (!f) { guai.push(`${e.domanda.fen} ${e.giocata}: nessuna freccia`); continue; }
        const vista = `${f.da}${f.a}`;
        const dette = x.spiegazione ? mosseDette(x.spiegazione) : [];
        const proposta = dette.find((l) => positionKey(l.fen) === positionKey(e.domanda.fen) && l.mosse[0]!.uci !== e.giocata);
        // La frase propone una mossa: posizione dell'errore, freccia verde su quella.
        if (proposta) {
          casi.proposta++;
          if (x.inizio !== 0 || f.tipo !== 'giusta' || !proposta.mosse[0]!.uci.startsWith(vista)) guai.push(`${lingua} ${e.domanda.fen} ${e.giocata}: dice ${proposta.mosse[0]!.uci}, mostra ${vista} (${f.tipo})`);
        } else if (dette.length > 0) {
          // La frase parla della mia mossa: si vede che cosa succede dopo, in rosso.
          casi.punizione++;
          if (x.inizio !== 1 || f.tipo !== 'errore' || passo.ultima !== e.giocata) guai.push(`${lingua} ${e.domanda.fen} ${e.giocata}: parla del mio errore, mostra il passo ${x.inizio} ${f.tipo}`);
        } else if (x.inizio !== 0 || f.tipo !== 'giusta') guai.push(`${lingua} ${e.domanda.fen} ${e.giocata}: senza mosse nella frase, ${f.tipo}`);
        // Il primo passo è sempre la posizione dell'errore.
        if (x.passi[0]!.fen !== e.domanda.fen) guai.push(`${e.giocata}: primo passo diverso dalla posizione dell'errore`);
      }
    }
    linguaAttiva.value = 'it';
    expect(guai.slice(0, 10)).toEqual([]);
    expect(casi.proposta).toBeGreaterThan(0);
    expect(casi.punizione).toBeGreaterThan(0);
  });
});
