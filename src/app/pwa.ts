import { signal } from '@preact/signals';
import { registerSW } from 'virtual:pwa-register';
import { seguiInstallazione } from './pwa-installazione';

// Vero quando una nuova versione è scaricata e aspetta il consenso dell'utente.
export const aggiornamentoPronto = signal(false);

export type StatoOffline = 'in-preparazione' | 'pronta' | 'non-riuscita' | 'non-disponibile';
/** Uso senza internet: «pronta» quando il service worker è attivo, cioè quando tutti i file sono stati salvati. */
export const statoOffline = signal<StatoOffline>('non-disponibile');

let aggiorna: ((ricarica?: boolean) => Promise<void>) | null = null;

// Gancio di prova (solo build con VITE_DEV_PAGES=1): simula l'evento, conta le attivazioni e impone lo stato offline.
declare global {
  interface Window {
    __pwaProva?: { segnalaAggiornamento(): void; attivazioni: number; impostaOffline(stato: StatoOffline): void };
  }
}
if (import.meta.env.VITE_DEV_PAGES === '1' && typeof window !== 'undefined') {
  window.__pwaProva = { segnalaAggiornamento: () => { aggiornamentoPronto.value = true; }, attivazioni: 0, impostaOffline: (s) => { statoOffline.value = s; } };
}

export function applicaAggiornamento(): void {
  if (window.__pwaProva) window.__pwaProva.attivazioni++;
  void aggiorna?.(true);
}

// Registra il service worker dopo l'evento `load`, così la precache non rallenta il primo caricamento.
// Solo nella build di produzione (in sviluppo il service worker non c'è).
export function avviaPwa(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  statoOffline.value = 'in-preparazione';
  // `ready` si risolve con un service worker attivo (anche di una visita precedente): l'installazione finisce solo con la
  // precache completa, quindi da qui in poi l'app si apre senza rete.
  void navigator.serviceWorker.ready.then(() => { statoOffline.value = 'pronta'; });
  // Se una versione precedente ha già salvato tutto, un errore successivo non cambia «pronta».
  const nonRiuscita = (): void => {
    if (statoOffline.value === 'in-preparazione') statoOffline.value = 'non-riuscita';
  };
  aggiorna = registerSW({
    immediate: false, // il plugin aspetta `load`
    onNeedRefresh() {
      aggiornamentoPronto.value = true;
    },
    onRegisteredSW(_url, registrazione) {
      if (registrazione) seguiInstallazione(registrazione, nonRiuscita);
    },
    onRegisterError: nonRiuscita,
  });
}
