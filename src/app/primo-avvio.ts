// Logica del primo avvio (DESIGN 3.1): quali passi, in che ordine, che cosa si salva. Niente interfaccia qui.
import type { Color } from '../core/model/types';
import type { StatoMotoreCompleto } from '../engine';

export type PassoId = 'benvenuto' | 'colore' | 'motore' | 'installa' | 'persistenza';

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
  const passi: PassoId[] = ['benvenuto', 'colore'];
  if (c.motore) passi.push('motore');
  if (c.installabile) passi.push('installa');
  passi.push('persistenza');
  return passi;
}

/** Il passo dopo `corrente`; `null` alla fine. Se `corrente` non è più nell'elenco (es. «Installa» sparito) si va al primo passo successivo nell'ordine fisso. */
export function prossimoPasso(passi: readonly PassoId[], corrente: PassoId): PassoId | null {
  const ordine: PassoId[] = ['benvenuto', 'colore', 'motore', 'installa', 'persistenza'];
  const dopo = ordine.slice(ordine.indexOf(corrente) + 1);
  return dopo.find((p) => passi.includes(p)) ?? null;
}

/** Il passo del motore si propone solo con stato `assente` e dispositivo idoneo (non con `pronto`, `in-corso`, `non-disponibile`). */
export function propostaMotore(s: Pick<StatoMotoreCompleto, 'stato' | 'disponibile'>): boolean {
  return s.stato === 'assente' && s.disponibile;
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
const PASSI: readonly PassoId[] = ['benvenuto', 'colore', 'motore', 'installa', 'persistenza'];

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
    // Il passo «livello», salvato da una versione precedente, non c'è più: si riprende dal colore.
    const v = m?.getItem(CHIAVE_PASSO)?.replace(/^livello$/, 'colore');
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
