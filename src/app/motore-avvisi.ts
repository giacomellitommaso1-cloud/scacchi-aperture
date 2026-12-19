// Avvisi del download del motore completo (DESIGN 3.1): «Analisi più forte pronta» a fine download e, se qualcosa va storto,
// la frase di `MESSAGGI_ERRORE`. Nessuna frase nuova: gli errori si leggono da `src/engine`.
import { MESSAGGI_ERRORE } from '../engine';
import type { GestoreMotoreCompleto, StatoMotoreCompleto } from '../engine';

export const TESTO_PRONTO = 'Analisi più forte pronta';

/** Segue gli stati e chiama `mostra` una volta per ogni fine download e per ogni nuovo errore. Restituisce la funzione per smettere. */
export function osservaAvvisiMotore(gestore: Pick<GestoreMotoreCompleto, 'osserva'>, mostra: (testo: string) => void): () => void {
  let scaricava = false;
  let ultimoErrore: StatoMotoreCompleto['errore'];
  return gestore.osserva((s) => {
    if (s.inCorso) scaricava = true;
    if (s.stato === 'pronto' && scaricava && !s.inCorso) {
      scaricava = false;
      mostra(TESTO_PRONTO);
    }
    if (s.errore !== ultimoErrore) {
      ultimoErrore = s.errore;
      if (s.errore) mostra(MESSAGGI_ERRORE[s.errore]);
    }
  });
}

/** Percentuale intera 0-100 (0 se la dimensione non è nota). */
export function percentuale(s: Pick<StatoMotoreCompleto, 'byteScaricati' | 'byteTotali' | 'stato'>): number {
  if (s.stato === 'pronto') return 100;
  if (s.byteTotali <= 0) return 0;
  return Math.max(0, Math.min(100, Math.floor((s.byteScaricati / s.byteTotali) * 100)));
}

/** L'indicatore si vede mentre si scarica, e anche dopo un'interruzione o un errore (per «Riprendi»); mai se pronto o non disponibile. */
export function indicatoreVisibile(s: Pick<StatoMotoreCompleto, 'stato' | 'inCorso' | 'errore' | 'disponibile'>): boolean {
  if (s.stato === 'pronto' || s.stato === 'non-disponibile' || !s.disponibile) return false;
  return s.inCorso || s.stato === 'in-corso' || !!s.errore;
}

/** Soglie annunciate ai lettori di schermo: 25, 50, 75 e 100. Ritorna l'ultima soglia raggiunta (0 se nessuna). */
export function soglia(p: number): 0 | 25 | 50 | 75 | 100 {
  return p >= 100 ? 100 : p >= 75 ? 75 : p >= 50 ? 50 : p >= 25 ? 25 : 0;
}
