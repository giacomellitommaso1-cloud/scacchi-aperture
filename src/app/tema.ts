import { signal } from '@preact/signals';

export type Tema = 'chiaro' | 'scuro' | 'automatico';

export const temaCorrente = signal<Tema>('automatico');

const COLORE_BARRA: Record<'chiaro' | 'scuro', string> = { chiaro: '#2F6B4F', scuro: '#14181F' };

function scuroAttivo(tema: Tema): boolean {
  return tema === 'scuro' || (tema === 'automatico' && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

function aggiornaBarra(tema: Tema): void {
  const colore = COLORE_BARRA[scuroAttivo(tema) ? 'scuro' : 'chiaro'];
  // Tutti i meta (con media chiaro/scuro) ricevono lo stesso colore, così la scelta dell'utente prevale sul sistema.
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    meta.removeAttribute('media');
    meta.setAttribute('content', colore);
  }
}

/** Cambia il tema dell'app. Non salva nulla: la memoria arriverà con le Impostazioni. */
export function impostaTema(tema: Tema): void {
  temaCorrente.value = tema;
  document.documentElement.dataset.tema = tema;
  aggiornaBarra(tema);
}

/** Applica il tema iniziale e, in modalità automatica, segue il sistema. */
export function avviaTema(iniziale: Tema = 'automatico'): () => void {
  impostaTema(iniziale);
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const segui = () => aggiornaBarra(temaCorrente.value);
  mq.addEventListener('change', segui);
  return () => mq.removeEventListener('change', segui);
}
