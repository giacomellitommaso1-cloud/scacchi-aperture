// Ciò che la schermata delle gare legge e prepara intorno a `src/sfida`. Nessuna regola di gioco qui: stanno là.
// Le gare sulle aperture usano gli alberi pubblicati (`preparaGara`, SPEC_HUB 6.1: uguali per tutti, o seme e duello non
// valgono). «Le mie posizioni» usa invece le linee di studio (`studio`), con il suo avviso.
import { impostazioni } from '../../app/impostazioni';
import { apriStorage } from '../../app/motore-completo';
import { dati } from '../../data';
import { lettorePuzzle } from '../../puzzles';
import { avviaGara, bozzaIn, categoria, creaSfida, preparaGara, preparaMazzo, recuperaGara } from '../../sfida';
import type { Sfida } from '../../sfida';
import { recordDi } from '../palestra/giochi';
import { leggiScelti, studio } from '../repertorio-dati';

export type Regola = 'errore' | 'tempo';
export type Cosa = 'aperture' | 'mie' | 'puzzle';
export const DURATE = [1, 3, 5, 0] as const;

/** Che cosa si è scelto l'ultima volta. Vale per questo dispositivo: non sta nel profilo. */
export interface Scelte { aperture: string[]; cosa: Cosa; minuti: number }
const CHIAVE = 'scacchi-aperture:gara';

/** `localStorage`, o niente se è vietato: la gara si gioca lo stesso, senza bozza. */
export function deposito(): Pick<globalThis.Storage, 'getItem' | 'setItem' | 'removeItem'> {
  try {
    if (globalThis.localStorage) return globalThis.localStorage;
  } catch { /* vietato */ }
  return { getItem: () => null, setItem: () => undefined, removeItem: () => undefined };
}

export function leggiScelteGara(): Scelte {
  const base: Scelte = { aperture: [], cosa: 'aperture', minuti: 3 };
  try {
    const v = JSON.parse(deposito().getItem(CHIAVE) ?? '{}') as Partial<Scelte>;
    return {
      aperture: Array.isArray(v.aperture) ? v.aperture.filter((x) => typeof x === 'string') : base.aperture,
      cosa: v.cosa === 'mie' || v.cosa === 'puzzle' ? v.cosa : 'aperture',
      minuti: DURATE.find((m) => m === v.minuti) ?? base.minuti,
    };
  } catch {
    return base;
  }
}
export function salvaScelteGara(s: Scelte): void {
  try { deposito().setItem(CHIAVE, JSON.stringify(s)); } catch { /* non si ricorda */ }
}

/** Salva le gare rimaste a metà (app chiusa, scrittura fallita). Non tocca quelle ancora in corso in un'altra scheda. */
export async function recupera(): Promise<void> {
  await recuperaGara(await apriStorage(), bozzaIn(deposito()));
}

export interface Partita {
  regola: Regola;
  cosa: Cosa;
  minuti: number;
  sfida: Sfida;
  /** Il punteggio da battere nella stessa categoria; assente = prima volta. */
  record?: number | undefined;
  /** Linee che non si allenano (`studio().avviso`). */
  avviso?: string | undefined;
}

/** `vuota`: non c'è niente da chiedere. Lancia `DatiError` o `StorageError`. */
export async function creaPartita(regola: Regola, s: Scelte): Promise<Partita | 'vuota'> {
  await recupera().catch(() => undefined);
  const st = await apriStorage();
  const run = crypto.randomUUID();
  const bozza = bozzaIn(deposito());
  const runs = await st.runs.list();
  const cosa: Cosa = regola === 'errore' ? 'aperture' : s.cosa;
  const minuti = regola === 'errore' ? 0 : s.minuti;
  const record = (cat: string) => recordDi(runs, (r) => r.cat === cat);

  if (cosa === 'aperture') {
    const pronta = await preparaGara(dati(), s.aperture);
    if (!pronta || pronta.domande === 0) return 'vuota';
    const sfida = avviaGara({ regola, minuti, pronta, run, storage: st, dati: dati(), bozza });
    return { regola, cosa, minuti, sfida, record: record(categoria(regola, minuti, pronta.alberi.map((a) => a.id))) };
  }
  const studiate = cosa === 'mie' ? studio(await leggiScelti(st, dati())) : { alberi: [], avviso: undefined };
  const mazzo = await preparaMazzo({
    archivio: st, modo: cosa === 'mie' ? 'repertorio' : 'puzzle', alberi: studiate.alberi, run,
    ...(cosa === 'puzzle' ? { lettore: lettorePuzzle() } : {}),
  });
  if (mazzo.carte.length === 0) return 'vuota';
  const cat = categoria('tempo', minuti, cosa);
  const sfida = creaSfida({
    carte: mazzo.carte, regola: 'tempo', minuti, run, partita: { cat }, storage: st, dati: dati(), bozza,
    toleranceCp: impostazioni.value.tolleranzaCp,
  });
  return { regola, cosa, minuti, sfida, record: record(cat), avviso: studiate.avviso };
}
