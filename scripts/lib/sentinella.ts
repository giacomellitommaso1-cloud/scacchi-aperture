// Scaricamenti lunghi (V1-025): se per più di 10 minuti non arriva nessuna risposta, il processo esce con errore e chi lo
// lancia in ciclo lo riavvia (cache e checkpoint restano). Le attese volute (429, pausa) spostano la scadenza.
import type { ClientHttp } from './http';

export const SILENZIO_MASSIMO_MS = 10 * 60_000;

export class Sentinella {
  private scadenza: number;
  constructor(private readonly limiteMs: number = SILENZIO_MASSIMO_MS, private readonly adesso: () => number = Date.now) {
    this.scadenza = adesso() + limiteMs;
  }
  /** Qualcosa è arrivato, oppure comincia un'attesa voluta di `attesaMs`. */
  segno(attesaMs = 0): void { this.scadenza = this.adesso() + attesaMs + this.limiteMs; }
  get bloccata(): boolean { return this.adesso() > this.scadenza; }
}

/** Sorveglia le richieste `get` di un client: ogni risposta (rete o cache) è un segno di vita. Il timer non tiene vivo il processo. */
export function sorveglia(client: ClientHttp): Sentinella {
  const s = new Sentinella();
  const originale = client.get.bind(client);
  client.get = async (url) => {
    const r = await originale(url);
    s.segno();
    return r;
  };
  setInterval(() => {
    if (!s.bloccata) return;
    console.error(`ERRORE: nessuna risposta da più di ${SILENZIO_MASSIMO_MS / 60_000} minuti. Esco: rilancia lo stesso comando, riparte dalla cache.`);
    process.exit(1);
  }, 30_000).unref();
  return s;
}
