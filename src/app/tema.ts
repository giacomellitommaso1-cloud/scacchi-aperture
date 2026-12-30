import { signal } from '@preact/signals';
import { PREFERENZE } from '../core/params';

export type Tema = 'chiaro' | 'scuro' | 'automatico';

export const temaCorrente = signal<Tema>('automatico');

/** Chiave di `localStorage` letta dallo script di `index.html`. */
export const CHIAVE_COLORI = 'scacchi-aperture:colori';
export type Colori = (typeof PREFERENZE.colori.valori)[number];
export const RACCOLTE: readonly Colori[] = PREFERENZE.colori.valori;

/** Raccolta di colori attiva: parte da quella messa su <html> dallo script di `index.html`, prima del primo disegno. */
export const coloriCorrenti = signal<Colori>(
  RACCOLTE.find((c) => typeof document !== 'undefined' && c === document.documentElement.dataset['colori']) ?? PREFERENZE.colori.predefinito,
);

/** Colore della barra del browser: lo sfondo della raccolta (gli stessi valori di `colori.css`, li confronta un test). */
export const COLORE_BARRA: Record<Colori, Record<'chiaro' | 'scuro', string>> = {
  registro: { chiaro: '#f3f6fa', scuro: '#0e1929' },
  circolo: { chiaro: '#f6f3e8', scuro: '#101a14' },
  legno: { chiaro: '#f7f1e7', scuro: '#1a130d' },
  contrasto: { chiaro: '#ffffff', scuro: '#000000' },
};

function scuroAttivo(tema: Tema): boolean {
  return tema === 'scuro' || (tema === 'automatico' && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

// Valori originali dei meta (media di `index.html`), per ripristinarli in modalità automatica.
const ORIGINALI = new WeakMap<HTMLMetaElement, string | null>();

function aggiornaBarra(tema: Tema): void {
  const scuro = scuroAttivo(tema);
  const barra = COLORE_BARRA[coloriCorrenti.value];
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    if (!ORIGINALI.has(meta)) ORIGINALI.set(meta, meta.getAttribute('media'));
    const media = ORIGINALI.get(meta) ?? null;
    if (tema === 'automatico') {
      // Il sistema sceglie: ogni meta tiene il suo `media` e il colore del suo tema.
      if (media === null) meta.removeAttribute('media');
      else meta.setAttribute('media', media);
      meta.setAttribute('content', barra[media?.includes('dark') ? 'scuro' : 'chiaro']);
    } else {
      // Tema scelto dall'utente: prevale sul sistema, quindi niente `media`.
      meta.removeAttribute('media');
      meta.setAttribute('content', barra[scuro ? 'scuro' : 'chiaro']);
    }
  }
}

/** Cambia il tema dell'app. Non salva nulla: la memoria arriverà con le Impostazioni. */
export function impostaTema(tema: Tema): void {
  temaCorrente.value = tema;
  document.documentElement.dataset.tema = tema;
  aggiornaBarra(tema);
}

/** Cambia la raccolta di colori: scacchiera compresa. Non salva nulla (vedi `impostazioni.ts`). */
export function impostaColori(colori: Colori): void {
  coloriCorrenti.value = colori;
  document.documentElement.dataset['colori'] = colori;
  aggiornaBarra(temaCorrente.value);
}

/** Applica il tema iniziale e, in modalità automatica, segue il sistema. */
export function avviaTema(iniziale: Tema = 'automatico'): () => void {
  impostaTema(iniziale);
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const segui = () => aggiornaBarra(temaCorrente.value);
  mq.addEventListener('change', segui);
  return () => mq.removeEventListener('change', segui);
}
