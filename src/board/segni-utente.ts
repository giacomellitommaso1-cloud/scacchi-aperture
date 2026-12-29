// Segni dell'utente (V2-025, V2-028): frecce e caselle evidenziate tracciate col tasto destro o in modalità «disegna».
// Livello separato da quello dell'app (segni.ts). Si distinguono anche senza colori: freccia sottile, semitrasparente,
// senza bordo, che parte fuori dal centro (quelle dell'app sono più spesse, bordate di bianco e quasi opache);
// casella con velo e bordo quadrato (l'app usa cerchi; l'ultima mossa è un velo senza bordo).
import { centroCasa } from './segni';

const NS = 'http://www.w3.org/2000/svg';

export type ColoreUtente = 'verde' | 'rosso' | 'blu' | 'giallo';

/** Tinte accese: sotto trasparenza devono restare leggibili anche sulle caselle scure. */
export const COLORI_UTENTE: Record<ColoreUtente, string> = { verde: '#1C8A24', rosso: '#B8231C', blu: '#1C63D5', giallo: '#E68F00' };

// Misure in caselle.
const ASTA = 0.11;
const PUNTA_LUNGA = 0.31;
const PUNTA_LARGA = 0.37;
/** La freccia parte fuori dal centro (il pezzo si vede) e la punta lo supera di poco. */
const STACCO = 0.3;
const OLTRE = 0.08;
const OPACITA_FRECCIA = 0.65;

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

type Punto = [number, number];

/**
 * Contorno di una freccia come un solo tracciato (così la trasparenza non si somma a gomito e punta).
 * Il salto del cavallo (2+1) è a L, prima il tratto lungo e poi quello corto; tutto il resto è dritto.
 */
export function tracciatoFreccia(da: string, a: string, bianco: boolean): string {
  const [x1, y1] = centroCasa(da, bianco);
  const [x2, y2] = centroCasa(a, bianco);
  const dx = Math.abs(x2 - x1);
  const dy = Math.abs(y2 - y1);
  // Gomito: in fondo al tratto lungo.
  const gomito: Punto | null = dx === 1 && dy === 2 ? [x1, y2] : dx === 2 && dy === 1 ? [x2, y1] : null;
  const verso = (p: Punto, q: Punto): Punto => {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    return [(q[0] - p[0]) / d, (q[1] - p[1]) / d];
  };
  const piu = (p: Punto, v: Punto, k: number): Punto => [p[0] + v[0] * k, p[1] + v[1] * k];
  const perp = (v: Punto): Punto => [-v[1], v[0]];
  const v = verso([x1, y1], gomito ?? [x2, y2]); // primo tratto
  const u = verso(gomito ?? [x1, y1], [x2, y2]); // ultimo tratto
  const m = perp(v);
  const n = perp(u);
  const mezza = ASTA / 2;
  const inizio = piu([x1, y1], v, STACCO);
  const punta = piu([x2, y2], u, OLTRE);
  const base = piu(punta, u, -PUNTA_LUNGA);
  const fmt = (p: Punto) => `${+p[0].toFixed(3)} ${+p[1].toFixed(3)}`;
  const l = (p: Punto) => `L${fmt(p)}`;
  /** Angolo del gomito sul lato `s` (+1 o -1): quello esterno è appena arrotondato. */
  const angolo = (s: 1 | -1, entra: Punto, esce: Punto): string => {
    const c = piu(piu(gomito!, m, s * mezza), n, s * mezza);
    const esterno = (c[0] - gomito![0]) * v[0] + (c[1] - gomito![1]) * v[1] > 0;
    return esterno ? `${l(piu(c, entra, -mezza))}Q${fmt(c)} ${fmt(piu(c, esce, mezza))}` : l(c);
  };
  const meno = (p: Punto): Punto => [-p[0], -p[1]];
  return [
    `M${fmt(piu(inizio, m, mezza))}`,
    gomito ? angolo(1, v, u) : '',
    l(piu(base, n, mezza)),
    l(piu(base, n, PUNTA_LARGA / 2)),
    l(punta),
    l(piu(base, n, -PUNTA_LARGA / 2)),
    l(piu(base, n, -mezza)),
    gomito ? angolo(-1, meno(u), meno(v)) : '',
    l(piu(inizio, m, -mezza)),
    'Z',
  ].join('');
}

function forma(padre: Element, attr: Record<string, string | number>): void {
  const e = document.createElementNS(NS, 'path');
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, String(v));
  padre.appendChild(e);
}

const quadrato = (x: number, y: number, lato: number) => `M${x - lato / 2} ${y - lato / 2}h${lato}v${lato}h${-lato}Z`;

/** Ridisegna i segni dell'utente in `svg` (viewBox 0 0 8 8). `inCorso` è il gesto non ancora finito. */
export function disegnaSegniUtente(svg: SVGSVGElement, segni: readonly SegnoUtente[], bianco: boolean, inCorso?: SegnoUtente | null): void {
  svg.replaceChildren();
  for (const s of inCorso ? [...segni, inCorso] : segni) {
    const g = document.createElementNS(NS, 'g');
    const colore = COLORI_UTENTE[s.colore];
    g.setAttribute('data-da', s.da);
    g.setAttribute('data-colore', s.colore);
    if (s === inCorso) g.setAttribute('opacity', '0.6');
    if (s.a === undefined) {
      g.setAttribute('class', 'segno-utente-casa');
      const [x, y] = centroCasa(s.da, bianco);
      // Velo e bordo non si sovrappongono: il bordo è l'anello tra due quadrati (evenodd).
      forma(g, { d: quadrato(x, y, 0.82), fill: colore, 'fill-opacity': 0.3 });
      forma(g, { d: quadrato(x, y, 0.94) + quadrato(x, y, 0.82), fill: colore, 'fill-opacity': 0.75, 'fill-rule': 'evenodd' });
    } else {
      g.setAttribute('class', 'segno-utente-freccia');
      g.setAttribute('data-a', s.a);
      forma(g, { d: tracciatoFreccia(s.da, s.a, bianco), fill: colore, 'fill-opacity': OPACITA_FRECCIA });
    }
    svg.appendChild(g);
  }
}
