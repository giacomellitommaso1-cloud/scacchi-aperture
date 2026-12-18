import { signal } from '@preact/signals';

export const ROTTE = [
  'oggi',
  'esplora',
  'repertorio',
  'allenamento',
  'puzzle',
  'corso',
  'statistiche',
  'impostazioni',
  'altro',
] as const;

export type Rotta = (typeof ROTTE)[number];

export const ROTTA_INIZIALE: Rotta = 'oggi';

/** Primo segmento dell'hash, in minuscolo: `#/Puzzle/12?x=1` -> `puzzle`. */
export function primoSegmento(hash: string): string {
  return hash.replace(/^#\/?/, '').split(/[/?]/)[0]!.toLowerCase();
}

/** Converte un hash (es. `#/esplora`, `#/puzzle/qualcosa`) in una rotta nota; altrimenti Oggi. */
export function rottaDaHash(hash: string): Rotta {
  const primo = primoSegmento(hash);
  return (ROTTE as readonly string[]).includes(primo) ? (primo as Rotta) : ROTTA_INIZIALE;
}

export function hashDaRotta(rotta: Rotta): string {
  return `#/${rotta}`;
}

let automaticaVerso: Rotta | null = null;

/** Vero (una sola volta) se l'ultimo cambio verso `rotta` è un reindirizzamento automatico, non una scelta dell'utente. */
export function eraAutomatica(rotta: Rotta): boolean {
  const a = automaticaVerso === rotta;
  automaticaVerso = null;
  return a;
}

export const rottaCorrente = signal<Rotta>(rottaDaHash(globalThis.location?.hash ?? ''));

/** Ascolta i cambi di indirizzo; restituisce la funzione per smettere. */
export function avviaRouter(): () => void {
  const aggiorna = () => {
    const hash = window.location.hash;
    const rotta = rottaDaHash(hash);
    // Indirizzo sconosciuto: lo si corregge senza aggiungere voci alla cronologia.
    if (hash !== '' && hash !== '#' && hash !== '#/' && primoSegmento(hash) !== rotta) {
      window.history.replaceState(null, '', hashDaRotta(rotta));
      automaticaVerso = rotta;
    }
    rottaCorrente.value = rotta;
  };
  const dallUtente = () => {
    automaticaVerso = null;
    aggiorna();
  };
  window.addEventListener('hashchange', dallUtente);
  aggiorna();
  return () => window.removeEventListener('hashchange', dallUtente);
}

/** Va a una rotta. Con `sostituisci` non aggiunge una voce alla cronologia. */
export function vai(rotta: Rotta, sostituisci = false): void {
  const hash = hashDaRotta(rotta);
  if (sostituisci) {
    window.history.replaceState(null, '', hash);
    automaticaVerso = rotta;
    rottaCorrente.value = rotta;
  } else if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
}
