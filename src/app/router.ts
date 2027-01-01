import { signal } from '@preact/signals';

export const ROTTE = [
  'oggi', 'repertorio', 'esplora', 'puzzle', 'palestra', 'partite',
  'allenamento', 'corso', 'statistiche', 'impostazioni', 'personalizza', 'serie', 'primi-passi', 'da-dove-parti',
  'giorno', 'gara', 'valuta', 'elo', 'errori-miei', 'analisi',
] as const;

/** Indirizzi di prima che ora portano altrove: la pagina «Altro» del telefono non c'è più. */
const VECCHI = new Map<string, Rotta>([['altro', 'personalizza']]);

/**
 * Schermate rimandate alla seconda pubblicazione: il loro indirizzo (scritto a mano o arrivato con un link) porta a Oggi,
 * e lo si dice.
 */
const RIMANDATE: ReadonlySet<string> = new Set(['duello', 'botta', 'linea', 'errori', 'maestri']);

/** Vero dopo un indirizzo rimandato, finché chi lo dice non lo rimette a falso. */
export const indirizzoRimandato = signal(false);

export type Rotta = (typeof ROTTE)[number];

export const ROTTA_INIZIALE: Rotta = 'oggi';

/** Primo segmento dell'hash, in minuscolo: `#/Puzzle/12?x=1` -> `puzzle`. */
export function primoSegmento(hash: string): string {
  return hash.replace(/^#\/?/, '').split(/[/?]/)[0]!.toLowerCase();
}

/** Converte un hash (es. `#/esplora`, `#/puzzle/qualcosa`) in una rotta nota; altrimenti Oggi. */
export function rottaDaHash(hash: string): Rotta {
  const primo = primoSegmento(hash);
  return (ROTTE as readonly string[]).includes(primo) ? (primo as Rotta) : VECCHI.get(primo) ?? ROTTA_INIZIALE;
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
  // Ogni voce della cronologia ricorda se ci si è arrivati da dentro l'app: lo usa `tornaA`.
  const segna = (voce: 'prima' | 'interna') => {
    const stato = window.history.state as { voce?: string } | null;
    if (!stato?.voce) window.history.replaceState({ ...stato, voce }, '');
  };
  const aggiorna = () => {
    const hash = window.location.hash;
    const rotta = rottaDaHash(hash);
    if (RIMANDATE.has(primoSegmento(hash))) indirizzoRimandato.value = true;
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
    segna('interna');
  };
  window.addEventListener('hashchange', dallUtente);
  aggiorna();
  segna('prima');
  return () => window.removeEventListener('hashchange', dallUtente);
}

/** Va a una rotta. Con `sostituisci` non aggiunge una voce alla cronologia. */
export function vai(rotta: Rotta, sostituisci = false): void {
  const hash = hashDaRotta(rotta);
  if (sostituisci) {
    // Resta solo il segno di come ci si è arrivati: il resto apparteneva alla pagina che se ne va.
    const voce = (window.history.state as { voce?: string } | null)?.voce;
    window.history.replaceState(voce ? { voce } : null, '', hash);
    automaticaVerso = rotta;
    rottaCorrente.value = rotta;
  } else if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
}

let tornando = false;

/**
 * «Indietro» di una pagina interna, da mettere sul clic del collegamento: torna indietro se ci si è arrivati dall'app,
 * altrimenti (indirizzo aperto da fuori) la pagina di destinazione prende il posto di questa. Non aggiunge mai voci.
 */
export function tornaA(e: MouseEvent, rotta: Rotta): void {
  if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if ((window.history.state as { voce?: string } | null)?.voce !== 'interna') {
    window.history.replaceState(window.history.state, '', hashDaRotta(rotta));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else if (!tornando) {
    // `back` è asincrono: un secondo tocco non deve tornare indietro due volte.
    tornando = true;
    window.addEventListener('popstate', () => { tornando = false; }, { once: true });
    window.history.back();
  }
}
