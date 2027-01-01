// Logica del primo avvio (SPEC_HUB 7, DESIGN_V3 4.26): quali passi, in che ordine, che cosa si ricorda. Niente interfaccia qui.
import { signal } from '@preact/signals';
import type { Color } from '../core/model/types';
import { isStorageError } from '../storage/errors';
import type { Storage } from '../storage';

export type PassoId = 'benvenuto' | 'apertura' | 'tempo' | 'installa' | 'archivio';
const PASSI: readonly PassoId[] = ['benvenuto', 'apertura', 'tempo', 'installa', 'archivio'];

/** Colore scelto: «entrambi» non si salva (nel profilo il colore resta vuoto). */
export type SceltaColore = Color | 'entrambi';

/** Dove si va quando il primo avvio finisce. `salta`: tutto saltato. */
export type FineAvvio = 'salta' | 'oggi' | 'primi-passi' | 'da-dove-parti';

/** I passi nell'ordine; «Installa» solo se il browser ha offerto l'installazione (`beforeinstallprompt`). */
export function passiPrimoAvvio(c: { installabile: boolean }): PassoId[] {
  return PASSI.filter((p) => p !== 'installa' || c.installabile);
}

/** Il passo dopo `corrente`; `null` alla fine. Se `corrente` non è più nell'elenco (es. «Installa» sparito) si va al primo passo successivo nell'ordine fisso. */
export function prossimoPasso(passi: readonly PassoId[], corrente: PassoId): PassoId | null {
  return PASSI.slice(PASSI.indexOf(corrente) + 1).find((p) => passi.includes(p)) ?? null;
}

// ---- Rifarlo, e chi non deve vederlo ----------------------------------------------------------

/** Acceso da «Primo avvio» nelle Impostazioni: l'app lo mostra di nuovo senza toccare i progressi. */
export const avvioDaRifare = signal(false);
export function rifaiPrimoAvvio(): void {
  dimenticaPasso();
  avvioDaRifare.value = true;
}

/** Vero se sul dispositivo c'è già qualcosa di studiato: chi ha progressi non deve rivedere il primo avvio. */
export async function haProgressi(st: Pick<Storage, 'cards' | 'reviews' | 'repertoires' | 'puzzleAttempts' | 'courseProgress'>): Promise<boolean> {
  const elenchi = await Promise.all([st.repertoires.list(), st.cards.list(), st.reviews.list(), st.puzzleAttempts.list(), st.courseProgress.list()]);
  return elenchi.some((e) => e.length > 0);
}

type Archivio = Parameters<typeof haProgressi>[0];

/** Attese prima di riprovare, in millisecondi. */
export const RITENTI_PROGRESSI_MS = [300, 1200] as const;

/** Guasti di IndexedDB che possono passare da soli (anche all'apertura, dove `storage` li legge come «non disponibile»). */
const PASSEGGERI = new Set(['InvalidStateError', 'UnknownError']);
const passeggero = (e: unknown): boolean =>
  !isStorageError(e) || e.code === 'errore' || PASSEGGERI.has((e.cause as { name?: string } | undefined)?.name ?? '');

/**
 * Che cosa si sa dei progressi. Senza tetto di tempo: un archivio lento risponde comunque, e finché non risponde il primo
 * avvio non si mostra. `incerto`: non si è potuto leggere (si offre «Riprova»), anche dopo aver riprovato. È un `no` senza
 * dubbi solo dove il salvataggio proprio non esiste (IndexedDB assente o vietato): non c'è nulla da ritrovare.
 */
export async function cercaProgressi(apri: () => Promise<Archivio>): Promise<'si' | 'no' | 'incerto'> {
  for (let i = 0; ; i++) {
    try {
      return (await haProgressi(await apri())) ? 'si' : 'no';
    } catch (e) {
      if (!passeggero(e)) return isStorageError(e) && e.code === 'non-disponibile' ? 'no' : 'incerto';
      const attesa = RITENTI_PROGRESSI_MS[i];
      if (attesa === undefined) return 'incerto';
      await new Promise((ok) => setTimeout(ok, attesa));
    }
  }
}

// ---- Link di un duello aperto prima del primo avvio -------------------------------------------

export const CHIAVE_DUELLO = 'scacchi-aperture:duello-in-attesa';
export const eDuello = (hash: string): boolean => /^#\/duello\/./i.test(hash);

/** Dopo quanto un link messo da parte non vale più: un duello di ieri non deve portare via chi finisce oggi i Primi passi. */
export const DURATA_DUELLO_MS = 24 * 60 * 60 * 1000;

/** Il link si ricorda quando il primo avvio porta altrove (Primi passi). */
export function salvaDuello(hash: string, m: Memoria | undefined = memoriaLocale(), adesso = Date.now()): void {
  try { m?.setItem(CHIAVE_DUELLO, `${adesso} ${hash}`); } catch { /* senza memoria il link va riaperto */ }
}
export function duelloInAttesa(m: Memoria | undefined = memoriaLocale(), adesso = Date.now()): string | null {
  try {
    const [quando, h] = m?.getItem(CHIAVE_DUELLO)?.split(' ') ?? [];
    return h && eDuello(h) && adesso - Number(quando) < DURATA_DUELLO_MS ? h : null;
  } catch {
    return null;
  }
}
export function dimenticaDuello(m: Pick<globalThis.Storage, 'removeItem'> | undefined = memoriaLocale()): void {
  try { m?.removeItem(CHIAVE_DUELLO); } catch { /* niente da fare */ }
}

// ---- Memoria del primo avvio ------------------------------------------------------------------

export const CHIAVE_PRIMO_AVVIO = 'scacchi-aperture:primo-avvio';

type Memoria = Pick<globalThis.Storage, 'getItem' | 'setItem'>;

function memoriaLocale(): globalThis.Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined; // accesso negato (es. cookie bloccati)
  }
}

/** Vero se il primo avvio è già stato fatto (anche con «Più tardi»). Il segno sta sul dispositivo, fuori dal backup. */
export function primoAvvioFatto(m: Memoria | undefined = memoriaLocale()): boolean {
  try {
    return m?.getItem(CHIAVE_PRIMO_AVVIO) === '1';
  } catch {
    return false;
  }
}

export function segnaPrimoAvvioFatto(m: Memoria | undefined = memoriaLocale()): void {
  try {
    m?.setItem(CHIAVE_PRIMO_AVVIO, '1');
  } catch {
    /* senza memoria il primo avvio può ricomparire: meglio che bloccare l'app */
  }
}

/** «Entrambi» non si salva nel profilo (il colore resta vuoto): il segno sta sul dispositivo, fuori dal backup (V1-038, DA RIVEDERE). */
export const CHIAVE_ENTRAMBI = 'scacchi-aperture:colore-entrambi';

/** Segna o toglie «Entrambi». */
export function segnaEntrambi(entrambi: boolean, m: Pick<globalThis.Storage, 'setItem' | 'removeItem'> | undefined = memoriaLocale()): void {
  try {
    if (entrambi) m?.setItem(CHIAVE_ENTRAMBI, '1'); else m?.removeItem(CHIAVE_ENTRAMBI);
  } catch {
    /* senza memoria «Entrambi» si legge come Bianco: non blocca nulla */
  }
}

// ---- Attesa con tetto -------------------------------------------------------------------------

/** Tempo massimo per sapere se proporre «Analisi più forte»: oltre, si prosegue senza il passo. */
export const TETTO_MOTORE_MS = 2000;

/** Il risultato della promessa, oppure `undefined` se scade (o fallisce) prima di `ms`. Non lancia mai. */
export function attendiConTetto<T>(promessa: Promise<T>, ms: number): Promise<T | undefined> {
  return new Promise((risolvi) => {
    const timer = setTimeout(() => risolvi(undefined), ms);
    promessa.then(
      (v) => { clearTimeout(timer); risolvi(v); },
      () => { clearTimeout(timer); risolvi(undefined); },
    );
  });
}

// ---- Passo corrente (sopravvive alla ricarica della pagina) -----------------------------------

export const CHIAVE_PASSO = 'scacchi-aperture:primo-avvio-passo';

function memoriaSessione(): globalThis.Storage | undefined {
  try {
    return globalThis.sessionStorage;
  } catch {
    return undefined;
  }
}

/** Il passo salvato prima di una ricarica; `benvenuto` se non c'è o non è valido. */
export function passoSalvato(m: Memoria | undefined = memoriaSessione()): PassoId {
  try {
    // I passi di una versione precedente (colore, livello, motore...) ripartono dalla scelta dell'apertura.
    const v = m?.getItem(CHIAVE_PASSO)?.replace(/^(livello|colore|motore|persistenza)$/, 'apertura');
    return PASSI.find((p) => p === v) ?? 'benvenuto';
  } catch {
    return 'benvenuto';
  }
}

export function salvaPasso(passo: PassoId, m: Memoria | undefined = memoriaSessione()): void {
  try {
    m?.setItem(CHIAVE_PASSO, passo);
  } catch {
    /* senza memoria si riparte dal benvenuto */
  }
}

export function dimenticaPasso(m: Pick<globalThis.Storage, 'removeItem'> | undefined = memoriaSessione()): void {
  try {
    m?.removeItem(CHIAVE_PASSO);
  } catch {
    /* niente da fare */
  }
}

// ---- Valori predefiniti se l'utente salta ------------------------------------------------------

/** Colore usato se l'utente non sceglie (o sceglie «Entrambi»): il Bianco. */
export const COLORE_PREDEFINITO: Color = 'w';

/** Il colore da usare nell'app: quello del profilo, o il predefinito. */
export function scelteEffettive(profilo: { color?: Color } | undefined): { colore: Color } {
  return { colore: profilo?.color ?? COLORE_PREDEFINITO };
}

/** Coda di scritture sul profilo: ogni scelta parte dopo la precedente (nessuna sovrascrittura). */
export function codaScritture(): (lavoro: () => Promise<void>) => Promise<void> {
  let coda: Promise<void> = Promise.resolve();
  return (lavoro) => {
    const p = coda.then(lavoro);
    coda = p.catch(() => undefined);
    return p;
  };
}
