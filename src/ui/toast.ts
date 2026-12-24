// Avvisi brevi (toast, DESIGN 4.12): un piccolo registro con i messaggi attuali. Chi mostra un avviso chiama `mostraToast`;
// `AreaToast` (in `Sovrapposti.tsx`) li disegna. Mai per errori che richiedono un'azione.
// Un avviso con lo stesso testo di uno già visibile non si duplica: si rinnova la durata (doppio clic rapido).
// Con il puntatore (mosso davvero: non basta che l'avviso compaia sotto) o il fuoco sopra gli avvisi il tempo si ferma
// (WCAG 2.2.1) e riprende quando se ne vanno. Un clic o un tocco chiude l'avviso.
import { signal } from '@preact/signals';

export interface MessaggioToast {
  id: number;
  testo: string;
}

/** Durata di un avviso (DESIGN 4.12). */
export const DURATA_TOAST_MS = 3000;
/** Dopo una pausa un avviso resta visibile almeno così a lungo. */
const MINIMO_DOPO_PAUSA_MS = 1500;

export const messaggiToast = signal<MessaggioToast[]>([]);
/** Annuncio solo per i lettori di schermo (es. «Download al 50%»): sta nella stessa regione dei toast, così c'è una sola regione live. */
export const annuncioLettori = signal('');
let contatore = 0;

interface Attivo { timer: ReturnType<typeof setTimeout> | undefined; fine: number; resta: number; togli: () => void }
const attivi = new Map<number, Attivo>();
/** Due cause di pausa distinte: il timer riparte solo quando sono false entrambe. */
const pausa = { puntatore: false, fuoco: false };
const fermo = () => pausa.puntatore || pausa.fuoco;

/** Toglie un avviso. */
export function togliId(id: number) {
  const a = attivi.get(id);
  if (a) clearTimeout(a.timer);
  attivi.delete(id);
  messaggiToast.value = messaggiToast.value.filter((m) => m.id !== id);
  if (messaggiToast.value.length === 0) { pausa.puntatore = false; pausa.fuoco = false; } // senza avvisi sotto il puntatore non arriva nessun «esce»
}

function avviaTimer(id: number, ms: number) {
  const a = attivi.get(id);
  if (!a) return;
  clearTimeout(a.timer);
  a.resta = ms;
  if (fermo()) { a.timer = undefined; return; }
  a.fine = Date.now() + ms;
  a.timer = setTimeout(() => togliId(id), ms);
}

/** Mostra un avviso per 3 secondi. Ritorna una funzione che lo toglie subito. */
export function mostraToast(testo: string, durataMs: number = DURATA_TOAST_MS): () => void {
  const uguale = messaggiToast.value.find((m) => m.testo === testo);
  if (uguale) {
    avviaTimer(uguale.id, durataMs);
    return attivi.get(uguale.id)!.togli;
  }
  const id = ++contatore;
  messaggiToast.value = [...messaggiToast.value, { id, testo }].slice(-3);
  // Gli avvisi scartati dal limite di 3 non hanno più nessun messaggio: si ripulisce il loro timer.
  for (const k of [...attivi.keys()]) if (!messaggiToast.value.some((m) => m.id === k)) togliId(k);
  attivi.set(id, { timer: undefined, fine: 0, resta: durataMs, togli: () => togliId(id) });
  avviaTimer(id, durataMs);
  return attivi.get(id)!.togli;
}

/** Toglie tutti gli avvisi: chi apre un dialogo o cambia vista non se li ritrova sopra. */
export function svuotaToast(): void {
  for (const id of [...attivi.keys()]) togliId(id);
}

export type CausaPausa = 'puntatore' | 'fuoco';

/** Il puntatore o il fuoco sono sugli avvisi: il tempo si ferma. */
export function fermaToast(causa: CausaPausa): void {
  const gia = fermo();
  pausa[causa] = true;
  if (gia) return;
  for (const a of attivi.values()) {
    if (a.timer !== undefined) clearTimeout(a.timer);
    a.timer = undefined;
    a.resta = Math.max(a.fine - Date.now(), MINIMO_DOPO_PAUSA_MS);
  }
}

/** Il puntatore o il fuoco se ne sono andati: il tempo riprende solo se non resta l'altra causa. */
export function riprendiToast(causa: CausaPausa): void {
  if (!pausa[causa]) return;
  pausa[causa] = false;
  if (fermo()) return;
  for (const id of [...attivi.keys()]) avviaTimer(id, attivi.get(id)!.resta);
}
