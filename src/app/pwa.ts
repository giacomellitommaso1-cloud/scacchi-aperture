import { signal } from '@preact/signals';
import { registerSW } from 'virtual:pwa-register';

// Vero quando una nuova versione è scaricata e aspetta il consenso dell'utente.
export const aggiornamentoPronto = signal(false);

let aggiorna: ((ricarica?: boolean) => Promise<void>) | null = null;

// Gancio di prova (solo build con VITE_DEV_PAGES=1): simula l'evento e conta le attivazioni.
declare global {
  interface Window {
    __pwaProva?: { segnalaAggiornamento(): void; attivazioni: number };
  }
}
if (import.meta.env.VITE_DEV_PAGES === '1' && typeof window !== 'undefined') {
  window.__pwaProva = { segnalaAggiornamento: () => { aggiornamentoPronto.value = true; }, attivazioni: 0 };
}

export function applicaAggiornamento(): void {
  if (window.__pwaProva) window.__pwaProva.attivazioni++;
  void aggiorna?.(true);
}

// Registra il service worker dopo l'evento `load`, così la precache non rallenta il primo caricamento.
// Solo nella build di produzione (in sviluppo il service worker non c'è).
export function avviaPwa(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  aggiorna = registerSW({
    immediate: false, // il plugin aspetta `load`
    onNeedRefresh() {
      aggiornamentoPronto.value = true;
    },
  });
}
