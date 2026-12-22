// Logica del primo avvio (DESIGN 3.1): quali passi, in che ordine, che cosa si salva. Niente interfaccia qui.
import { LEVELS, LEVELS_LIST, LEVEL_REQUEST_ORDER } from '../core/params';
import type { Color, Level } from '../core/model/types';
import type { StatoMotoreCompleto } from '../engine';
import type { Storage } from '../storage';

export type PassoId = 'benvenuto' | 'livello' | 'colore' | 'motore' | 'installa' | 'persistenza';

/** Colore scelto: «entrambi» non si salva (nel profilo il colore resta vuoto). */
export type SceltaColore = Color | 'entrambi';

export interface ContestoPassi {
  /** Il passo «Analisi più forte» si propone (stato `assente` e dispositivo idoneo). */
  motore: boolean;
  /** Il browser ha offerto l'installazione (`beforeinstallprompt`). */
  installabile: boolean;
}

/** I passi nell'ordine di DESIGN 3.1; «Analisi più forte» e «Installa» solo se possibili. */
export function passiPrimoAvvio(c: ContestoPassi): PassoId[] {
  const passi: PassoId[] = ['benvenuto', 'livello', 'colore'];
  if (c.motore) passi.push('motore');
  if (c.installabile) passi.push('installa');
  passi.push('persistenza');
  return passi;
}

/** Il passo dopo `corrente`; `null` alla fine. Se `corrente` non è più nell'elenco (es. «Installa» sparito) si va al primo passo successivo nell'ordine fisso. */
export function prossimoPasso(passi: readonly PassoId[], corrente: PassoId): PassoId | null {
  const ordine: PassoId[] = ['benvenuto', 'livello', 'colore', 'motore', 'installa', 'persistenza'];
  const dopo = ordine.slice(ordine.indexOf(corrente) + 1);
  return dopo.find((p) => passi.includes(p)) ?? null;
}

/** Il passo del motore si propone solo con stato `assente` e dispositivo idoneo (non con `pronto`, `in-corso`, `non-disponibile`). */
export function propostaMotore(s: Pick<StatoMotoreCompleto, 'stato' | 'disponibile'>): boolean {
  return s.stato === 'assente' && s.disponibile;
}

export interface SchedaLivello {
  livello: Level;
  titolo: string;
  /** Solo dati dei parametri: la spiegazione predefinita del livello (SPEC 3.3). */
  descrizione: string;
}

/** Le 5 schede: «Livello 2 · 1000-1399». Le fasce vengono dai parametri (SPEC 3.3), non sono scritte a mano. */
export function schedeLivello(): SchedaLivello[] {
  return LEVELS_LIST.map((livello, i) => {
    const da = LEVELS[livello].ratings[0]!;
    const prossimo = LEVELS_LIST[i + 1];
    const fascia = i === 0 ? `fino a ${LEVELS[prossimo!].ratings[0]! - 1}`
      : prossimo ? `${da}-${LEVELS[prossimo].ratings[0]! - 1}`
      : `${da} e oltre`;
    return {
      livello,
      titolo: `Livello ${livello} · ${fascia}`,
      descrizione: LEVELS[livello].defaultExplanation === 'base' ? 'Spiegazioni di base' : 'Spiegazioni approfondite',
    };
  });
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

/** Salva livello e colore nel profilo, senza perdere gli altri campi. Valori assenti = nessuna modifica. */
export async function salvaScelte(
  storage: Pick<Storage, 'profile'>,
  scelte: { livello?: Level; colore?: SceltaColore },
): Promise<void> {
  if (scelte.livello === undefined && scelte.colore === undefined) return;
  const attuale = await storage.profile.get();
  const { id: _id, createdAt, updatedAt: _u, deleted, ...campi } = attuale ?? ({} as Partial<NonNullable<typeof attuale>>);
  const nuovo: Record<string, unknown> = { ...campi };
  if (createdAt) nuovo.createdAt = createdAt;
  if (deleted !== undefined) nuovo.deleted = deleted;
  if (scelte.livello !== undefined) nuovo.level = scelte.livello;
  if (scelte.colore !== undefined) segnaEntrambi(scelte.colore === 'entrambi');
  if (scelte.colore === 'entrambi') delete nuovo.color;
  else if (scelte.colore !== undefined) nuovo.color = scelte.colore;
  await storage.profile.put(nuovo as Parameters<Storage['profile']['put']>[0]);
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
const PASSI: readonly PassoId[] = ['benvenuto', 'livello', 'colore', 'motore', 'installa', 'persistenza'];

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
    const v = m?.getItem(CHIAVE_PASSO);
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

/** Livello usato se l'utente non sceglie: quello da cui parte l'utente nei parametri (SPEC 4.3, `LEVEL_REQUEST_ORDER`). */
export const LIVELLO_PREDEFINITO: Level = LEVEL_REQUEST_ORDER[0]!;

/** Colore usato se l'utente non sceglie (o sceglie «Entrambi»): il Bianco. */
export const COLORE_PREDEFINITO: Color = 'w';

/** Livello e colore da usare nell'app: quelli del profilo, o i predefiniti. */
export function scelteEffettive(profilo: { level?: Level; color?: Color } | undefined): { livello: Level; colore: Color } {
  return { livello: profilo?.level ?? LIVELLO_PREDEFINITO, colore: profilo?.color ?? COLORE_PREDEFINITO };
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
