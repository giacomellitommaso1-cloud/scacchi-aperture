// Parti condivise tra Esplora, Scheda apertura e Posizione. Nessun testo scacchistico: nomi e mosse arrivano dai dati.
import { useEffect } from 'preact/hooks';
import { linguaAttiva, testo } from '../testi';
import type { Opening } from '../core/model/types';
import { DatiError, DATI_DA_AGGIORNARE } from '../data';
import { MossaSan } from '../ui/MossaSan';
import type { Notazione } from '../ui/notazione';
import { giocaMosse, type MossaGiocata } from './esplora-ricerca';

/**
 * Da quale pagina si sta aprendo la successiva. Ogni segnale vale una volta sola: lo consuma la pagina che arriva e lo
 * scrive nella cronologia, così «Elenco» e «Torna alla scheda» sanno se possono tornare indietro.
 */
export const passaggio = { daElenco: null as string | null, daScheda: null as string | null };

/** Vero se il clic apre la pagina qui (non in un'altra scheda o finestra del browser). */
export const clicSemplice = (e: MouseEvent): boolean => e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;

/** Collegamento «indietro» che non aggiunge voci alla cronologia: torna indietro, o sostituisce la pagina se si è entrati da un link. */
export function tornaSu(e: MouseEvent, segno: 'daElenco' | 'daScheda', indirizzo: string): void {
  if (!clicSemplice(e)) return;
  e.preventDefault();
  const torna = () => {
    if ((window.history.state as Record<string, unknown> | null)?.[segno]) window.history.back();
    else window.location.replace(indirizzo);
  };
  // Con un'anteprima aperta si è su una voce in più: prima la si lascia, poi si torna.
  if ((window.history.state as { strato?: string } | null)?.strato === undefined) return torna();
  window.addEventListener('popstate', () => setTimeout(torna), { once: true });
  window.history.back();
}

/** In inglese vale il nome originale (DESIGN_V3 5). */
export const nomeDi = (a: Opening): string => (linguaAttiva.value === 'en' ? a.name : a.nameIt ?? a.name);

export function fraseErrore(e: Error): string {
  if (e instanceof DatiError) {
    if (e.testoUtente === DATI_DA_AGGIORNARE) return `${e.testoUtente}.`;
    return linguaAttiva.value === 'it' ? `${e.testoUtente}. ${testo('comune.riprova')}.` : testo('stato.senzaRete');
  }
  return testo('comune.datiGuasti');
}

/** Titolo del documento e, per chi usa tastiera o lettore di schermo, fuoco sul titolo della nuova pagina. */
export function useTitolo(titolo: string, conFuoco = true): void {
  useEffect(() => {
    document.title = `${titolo} · Scacchi Aperture`;
    if (conFuoco) document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  }, []);
}

const sanDi = new Map<string, MossaGiocata[]>();
/** Mosse di una linea, calcolate una volta sola. */
export function mosseDi(uci: readonly string[]): MossaGiocata[] {
  const chiave = uci.join(' ');
  let m = sanDi.get(chiave);
  if (!m) sanDi.set(chiave, (m = giocaMosse(uci)));
  return m;
}

export function MosseCompatte({ uci, notazione }: { uci: readonly string[]; notazione: Notazione }) {
  return (
    <span class="espl-mosse">
      {mosseDi(uci).map((m, i) => (
        <span key={i} class="espl-mossa">
          {i % 2 === 0 ? `${i / 2 + 1}.` : ''}
          <MossaSan san={m.san} notazione={notazione} />{' '}
        </span>
      ))}
    </span>
  );
}
