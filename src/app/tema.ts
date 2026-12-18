import { signal } from '@preact/signals';

export type Tema = 'chiaro' | 'scuro' | 'automatico';

export const temaCorrente = signal<Tema>('automatico');

const COLORE_BARRA: Record<'chiaro' | 'scuro', string> = { chiaro: '#2F6B4F', scuro: '#14181F' };

function scuroAttivo(tema: Tema): boolean {
  return tema === 'scuro' || (tema === 'automatico' && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

// Valori originali dei meta (media di `index.html`), per ripristinarli in modalità automatica.
const ORIGINALI = new WeakMap<HTMLMetaElement, string | null>();

function aggiornaBarra(tema: Tema): void {
  const scuro = scuroAttivo(tema);
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    if (!ORIGINALI.has(meta)) ORIGINALI.set(meta, meta.getAttribute('media'));
    const media = ORIGINALI.get(meta) ?? null;
    if (tema === 'automatico') {
      // Il sistema sceglie: ogni meta tiene il suo `media` e il colore del suo tema.
      if (media === null) meta.removeAttribute('media');
      else meta.setAttribute('media', media);
      meta.setAttribute('content', COLORE_BARRA[media?.includes('dark') ? 'scuro' : 'chiaro']);
    } else {
      // Tema scelto dall'utente: prevale sul sistema, quindi niente `media`.
      meta.removeAttribute('media');
      meta.setAttribute('content', COLORE_BARRA[scuro ? 'scuro' : 'chiaro']);
    }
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
