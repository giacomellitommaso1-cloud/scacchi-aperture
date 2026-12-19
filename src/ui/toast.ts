// Avvisi brevi (toast, DESIGN 4.12): un piccolo registro con i messaggi attuali. Chi mostra un avviso chiama `mostraToast`;
// `AreaToast` (in `Sovrapposti.tsx`) li disegna. Mai per errori che richiedono un'azione.
import { signal } from '@preact/signals';

export interface MessaggioToast {
  id: number;
  testo: string;
}

/** Durata di un avviso (DESIGN 4.12). */
export const DURATA_TOAST_MS = 3000;

export const messaggiToast = signal<MessaggioToast[]>([]);
/** Annuncio solo per i lettori di schermo (es. «Download al 50%»): sta nella stessa regione dei toast, così c'è una sola regione live. */
export const annuncioLettori = signal('');
let contatore = 0;

/** Mostra un avviso per 3 secondi. Ritorna una funzione che lo toglie subito. */
export function mostraToast(testo: string, durataMs: number = DURATA_TOAST_MS): () => void {
  const id = ++contatore;
  messaggiToast.value = [...messaggiToast.value, { id, testo }].slice(-3);
  const togli = () => { messaggiToast.value = messaggiToast.value.filter((m) => m.id !== id); };
  setTimeout(togli, durataMs);
  return togli;
}
