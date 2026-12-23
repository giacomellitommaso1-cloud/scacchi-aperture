// Il tasto Indietro (di Android o del browser) chiude prima ciò che è aperto sopra la pagina (foglio, dialogo, anteprima di
// una linea, scelta della promozione), uno alla volta. Ogni strato aggiunge una voce alla cronologia con lo stesso indirizzo;
// il numero della voce cresce con l'ordine di apertura, così tornando indietro si sa quali strati stanno «sopra».

interface Strato {
  id: number;
  chiudi: () => void;
  /** Falso finché la voce non è nella cronologia (si aspetta che finisca un ritorno in corso). */
  inserito: boolean;
}

let pila: Strato[] = [];
let ultimoId = 0;
let inAscolto = false;
let ritorno: ReturnType<typeof setTimeout> | null = null;
let dopo: (() => void)[] = [];

const stratoCorrente = (): number | undefined => (window.history.state as { strato?: number } | null)?.strato;
const morta = (s: number | undefined): boolean => s !== undefined && !pila.some((l) => l.id === s);
const conStrato = (id: number) => ({ ...(window.history.state as object | null), strato: id });

/**
 * Porta la cronologia in pari: lascia le voci di strati già chiusi (un passo alla volta: `history.back` è asincrono), poi
 * inserisce le voci in attesa ed esegue ciò che aspettava.
 */
function riallinea(): void {
  if (ritorno !== null) return;
  if (morta(stratoCorrente())) {
    // Se il browser non risponde (non dovrebbe succedere) non si resta bloccati.
    ritorno = setTimeout(() => { ritorno = null; for (const f of dopo.splice(0)) f(); }, 1000);
    window.history.back();
    return;
  }
  for (const l of pila) {
    if (l.inserito) continue;
    l.inserito = true;
    window.history.pushState(conStrato(l.id), '');
  }
  for (const f of dopo.splice(0)) f();
}

function suCambio(): void {
  if (ritorno !== null) clearTimeout(ritorno);
  ritorno = null;
  const qui = stratoCorrente() ?? 0;
  const sopra = pila.filter((l) => l.inserito && l.id > qui).reverse();
  pila = pila.filter((l) => !sopra.includes(l));
  for (const l of sopra) l.chiudi();
  riallinea();
}

// Un collegamento interno premuto mentre c'è uno strato: la nuova pagina prende il posto della voce dello strato.
function suClic(e: MouseEvent): void {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  if (stratoCorrente() === undefined) return;
  const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
  const href = a?.getAttribute('href');
  if (!href || a!.hasAttribute('target') || href === window.location.hash) return;
  e.preventDefault();
  window.location.replace(href);
}

/** Da chiamare all'avvio: dopo una ricarica con uno strato aperto, lascia la sua voce rimasta nella cronologia. */
export function avviaIndietro(): void {
  if (!inAscolto) {
    inAscolto = true;
    window.addEventListener('popstate', suCambio);
    window.addEventListener('click', suClic);
  }
  riallinea();
}

/**
 * Apre uno strato: `chiudi` parte se si preme Indietro. Restituisce la funzione da chiamare se lo si chiude in altro modo;
 * `poi` viene eseguita quando la voce di cronologia è stata lasciata.
 */
export function apriStrato(chiudi: () => void): (poi?: () => void) => void {
  avviaIndietro();
  ultimoId = Math.max(ultimoId + 1, Date.now());
  const strato: Strato = { id: ultimoId, chiudi, inserito: false };
  // Si è ancora sulla voce di uno strato appena chiuso (uno prende il posto dell'altro): la si riusa.
  const riuso = ritorno === null && morta(stratoCorrente());
  pila.push(strato);
  if (ritorno === null) {
    strato.inserito = true;
    if (riuso) window.history.replaceState(conStrato(strato.id), '');
    else window.history.pushState(conStrato(strato.id), '');
  }
  return (poi) => {
    const i = pila.indexOf(strato);
    if (poi) dopo.push(poi);
    if (i >= 0) pila.splice(i, 1);
    // Si aspetta la fine del giro: chi chiude e subito apre un altro strato, o naviga, non fa tornare indietro a vuoto.
    queueMicrotask(riallinea);
  };
}
