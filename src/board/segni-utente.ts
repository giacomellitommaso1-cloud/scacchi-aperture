// Segni dell'utente (V2-025): frecce e caselle evidenziate tracciate col tasto destro o in modalità «disegna».
// Livello separato da quello dell'app (segni.ts): non si toccano. Si distinguono per forma, non solo per colore:
// freccia «a binario» (due linee con il centro vuoto, punta vuota) e casella «incorniciata» (quadrato, non cerchio).
import { centroCasa } from './segni';

const NS = 'http://www.w3.org/2000/svg';

export type ColoreUtente = 'verde' | 'rosso' | 'blu' | 'giallo';

export const COLORI_UTENTE: Record<ColoreUtente, string> = { verde: '#15781B', rosso: '#882020', blu: '#003088', giallo: '#E68F00' };

/** Freccia (con `a`) o casella evidenziata (senza `a`). */
export interface SegnoUtente {
  da: string;
  a?: string;
  colore: ColoreUtente;
}

export interface Tasti {
  shiftKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
}

/**
 * Colore dai tasti premuti, come in Chessground (e Lichess): niente = verde, Maiusc o Ctrl = rosso,
 * Alt o Meta = blu, entrambi = giallo. Con Ctrl+clic di macOS il Ctrl fa da tasto destro e non conta per il colore.
 */
export function coloreDaTasti(t: Tasti, ctrlComeDestro = false): ColoreUtente {
  const a = !!(t.shiftKey || (t.ctrlKey && !ctrlComeDestro));
  const b = !!(t.altKey || t.metaKey);
  return a ? (b ? 'giallo' : 'rosso') : b ? 'blu' : 'verde';
}

/** Il gesto è un «tasto destro»: tasto destro vero, oppure Ctrl+clic su macOS. */
export function gestoDestro(e: { button: number; ctrlKey: boolean }, mac: boolean): boolean {
  return e.button === 2 || (mac && e.button === 0 && e.ctrlKey);
}

/** Ripetere lo stesso segno lo toglie; lo stesso tratto con un altro colore lo sostituisce. */
export function alternaSegno(segni: readonly SegnoUtente[], nuovo: SegnoUtente): SegnoUtente[] {
  const stesso = (s: SegnoUtente) => s.da === nuovo.da && s.a === nuovo.a;
  const vecchio = segni.find(stesso);
  const altri = segni.filter((s) => !stesso(s));
  return vecchio?.colore === nuovo.colore ? altri : [...altri, nuovo];
}

/** Segno da un gesto: partenza e arrivo uguali = casella. */
export function segnoDaGesto(da: string, a: string, colore: ColoreUtente): SegnoUtente {
  return da === a ? { da, colore } : { da, a, colore };
}

/** Casa sotto il punto (coordinate dello schermo), o `null` fuori dalla scacchiera. */
export function casaDaPunto(
  x: number,
  y: number,
  r: { left: number; top: number; width: number; height: number },
  bianco: boolean,
): string | null {
  const col = Math.floor(((x - r.left) / r.width) * 8);
  const riga = Math.floor(((y - r.top) / r.height) * 8);
  if (!(col >= 0 && col < 8 && riga >= 0 && riga < 8)) return null;
  return `${'abcdefgh'[bianco ? col : 7 - col]}${bianco ? 8 - riga : riga + 1}`;
}

function linea(padre: Element, x1: number, y1: number, x2: number, y2: number, colore: string, spessore: number): void {
  const l = document.createElementNS(NS, 'line');
  for (const [k, v] of Object.entries({ x1, y1, x2, y2, stroke: colore, 'stroke-width': spessore, 'stroke-linecap': 'round' }))
    l.setAttribute(k, String(v));
  padre.appendChild(l);
}

function forma(padre: Element, tag: 'rect' | 'polygon', attr: Record<string, string | number>): void {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, String(v));
  padre.appendChild(e);
}

/** Ridisegna i segni dell'utente in `svg` (viewBox 0 0 8 8). `inCorso` è il gesto non ancora finito. */
export function disegnaSegniUtente(svg: SVGSVGElement, segni: readonly SegnoUtente[], bianco: boolean, inCorso?: SegnoUtente | null): void {
  svg.replaceChildren();
  for (const s of inCorso ? [...segni, inCorso] : segni) {
    const g = document.createElementNS(NS, 'g');
    const colore = COLORI_UTENTE[s.colore];
    g.setAttribute('data-da', s.da);
    g.setAttribute('data-colore', s.colore);
    if (s === inCorso) g.setAttribute('opacity', '0.6');
    const [x1, y1] = centroCasa(s.da, bianco);
    if (s.a === undefined) {
      g.setAttribute('class', 'segno-utente-casa');
      const quadro = { x: x1 - 0.45, y: y1 - 0.45, width: 0.9, height: 0.9, rx: 0.06 };
      forma(g, 'rect', { ...quadro, fill: colore, 'fill-opacity': 0.22, stroke: '#fff', 'stroke-width': 0.11 });
      forma(g, 'rect', { ...quadro, fill: 'none', stroke: colore, 'stroke-width': 0.065 });
    } else {
      g.setAttribute('class', 'segno-utente-freccia');
      g.setAttribute('data-a', s.a);
      const [x2, y2] = centroCasa(s.a, bianco);
      const d = Math.hypot(x2 - x1, y2 - y1);
      const ux = (x2 - x1) / d;
      const uy = (y2 - y1) / d;
      // Base della punta, semiampiezza della punta e distanza dei due binari dall'asse.
      const xb = x2 - ux * 0.46;
      const yb = y2 - uy * 0.46;
      const punta = `${x2},${y2} ${xb - uy * 0.29},${yb + ux * 0.29} ${xb + uy * 0.29},${yb - ux * 0.29}`;
      // Prima tutti i bordi bianchi, poi il colore.
      for (const [tinta, extra] of [['#fff', 0.05], [colore, 0]] as const) {
        for (const lato of [-0.105, 0.105])
          linea(g, x1 - uy * lato, y1 + ux * lato, xb - uy * lato, yb + ux * lato, tinta, 0.06 + extra);
        forma(g, 'polygon', { points: punta, fill: 'none', stroke: tinta, 'stroke-width': 0.06 + extra, 'stroke-linejoin': 'round' });
      }
    }
    svg.appendChild(g);
  }
}
