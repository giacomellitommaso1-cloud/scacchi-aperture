// Frecce e cerchi sulla scacchiera (DESIGN 4.1b): disegnati in un SVG sopra le caselle, sempre da dati ricevuti.
// Verde piena = giusta/suggerita; rossa tratteggiata = confutazione/errore; blu puntinata = alternativa.
// Tre tratti diversi: si distinguono anche senza i colori.
import type { CerchioScacchiera, FrecciaScacchiera, TipoSegno } from './tipi';

const NS = 'http://www.w3.org/2000/svg';

export const COLORI_SEGNI: Record<TipoSegno, string> = { giusta: '#1E7A46', errore: '#B3261E', alternativa: '#1F5FA8' };
/** Nome a parole, per i lettori di schermo ("Freccia rossa tratteggiata: ..."). */
export const NOMI_SEGNI: Record<TipoSegno, string> = {
  giusta: 'verde piena',
  errore: 'rossa tratteggiata',
  alternativa: 'blu puntinata',
};

/** Spessore: 12% di una casella. Il disegno è in unità "casella" (viewBox 0 0 8 8). */
export const SPESSORE_FRECCIA = 0.12;
const LUNGHEZZA_PUNTA = 0.3;
const LARGHEZZA_PUNTA = 0.36;

export interface GeometriaFreccia {
  /** Centro della casa di partenza. */
  x1: number;
  y1: number;
  /** Fine dell'asta (dove inizia la punta). */
  xa: number;
  ya: number;
  /** Vertice della punta (centro della casa di arrivo). */
  x2: number;
  y2: number;
  /** I due angoli della base della punta. */
  b1: [number, number];
  b2: [number, number];
  /** Lunghezza dell'asta. */
  lunghezza: number;
}

/** Centro di una casa in unità casella; con il nero in basso la scacchiera è ruotata. */
export function centroCasa(casa: string, bianco: boolean): [number, number] {
  const col = casa.charCodeAt(0) - 97;
  const riga = Number(casa[1]) - 1;
  return [(bianco ? col : 7 - col) + 0.5, (bianco ? 7 - riga : riga) + 0.5];
}

/** Geometria di una freccia da `da` a `a`; `null` se partenza e arrivo coincidono o non sono case. */
export function geometriaFreccia(da: string, a: string, bianco: boolean): GeometriaFreccia | null {
  if (!/^[a-h][1-8]$/.test(da) || !/^[a-h][1-8]$/.test(a) || da === a) return null;
  const [x1, y1] = centroCasa(da, bianco);
  const [x2, y2] = centroCasa(a, bianco);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  const ux = dx / d;
  const uy = dy / d;
  const xa = x2 - ux * LUNGHEZZA_PUNTA;
  const ya = y2 - uy * LUNGHEZZA_PUNTA;
  const px = -uy * (LARGHEZZA_PUNTA / 2);
  const py = ux * (LARGHEZZA_PUNTA / 2);
  return { x1, y1, xa, ya, x2, y2, b1: [xa + px, ya + py], b2: [xa - px, ya - py], lunghezza: d - LUNGHEZZA_PUNTA };
}

/** Tratteggio dell'asta: piena, tratteggiata o puntinata. */
export function tratteggio(tipo: TipoSegno): { dash: string | null; cap: 'butt' | 'round' } {
  if (tipo === 'errore') return { dash: '0.24 0.14', cap: 'butt' };
  if (tipo === 'alternativa') return { dash: '0.001 0.15', cap: 'round' };
  return { dash: null, cap: 'butt' };
}

export function chiaveFreccia(f: FrecciaScacchiera): string {
  return `f:${f.tipo}:${f.da}${f.a}`;
}
export function chiaveCerchio(c: CerchioScacchiera): string {
  return `c:${c.tipo}:${c.casa}`;
}

function el<K extends keyof SVGElementTagNameMap>(tag: K, attr: Record<string, string | number>, padre?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, String(v));
  padre?.appendChild(e);
  return e;
}

/**
 * Ridisegna tutti i segni. Restituisce le chiavi disegnate; le frecce nuove (non in `precedenti`)
 * si disegnano in 250 ms se `animare`.
 */
export function disegnaSegni(
  svg: SVGSVGElement,
  frecce: readonly FrecciaScacchiera[],
  cerchi: readonly CerchioScacchiera[],
  bianco: boolean,
  precedenti: ReadonlySet<string>,
  animare: boolean,
): Set<string> {
  svg.replaceChildren();
  const chiavi = new Set<string>();
  const difese = el('defs', {}, svg);
  let n = 0;

  for (const c of cerchi) {
    if (!/^[a-h][1-8]$/.test(c.casa)) continue;
    const k = chiaveCerchio(c);
    if (chiavi.has(k)) continue;
    chiavi.add(k);
    const [cx, cy] = centroCasa(c.casa, bianco);
    const t = tratteggio(c.tipo);
    const cerchio = el(
      'circle',
      { cx, cy, r: 0.43, fill: 'none', stroke: COLORI_SEGNI[c.tipo], 'stroke-width': 0.08, 'stroke-linecap': t.cap, opacity: 0.9, class: 'segno-cerchio', 'data-tipo': c.tipo },
      svg,
    );
    if (t.dash) cerchio.setAttribute('stroke-dasharray', t.dash);
    cerchio.dataset.casa = c.casa;
    if (animare && !precedenti.has(k)) cerchio.classList.add('nuova');
  }

  for (const f of frecce) {
    const g = geometriaFreccia(f.da, f.a, bianco);
    if (!g) continue;
    const k = chiaveFreccia(f);
    if (chiavi.has(k)) continue;
    chiavi.add(k);
    const t = tratteggio(f.tipo);
    const colore = COLORI_SEGNI[f.tipo];
    const gruppo = el('g', { class: 'segno-freccia', 'data-tipo': f.tipo, 'data-da': f.da, 'data-a': f.a, opacity: 0.9 }, svg);
    const nuova = animare && !precedenti.has(k);
    if (nuova) {
      // La freccia "si disegna" da una casa all'altra: una maschera con un tratto che si allunga.
      const id = `scacchiera-maschera-${++n}-${Math.round(g.x1 * 8)}${Math.round(g.y1 * 8)}${Math.round(g.x2 * 8)}${Math.round(g.y2 * 8)}`;
      const maschera = el('mask', { id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 8, height: 8 }, difese);
      const tratto = el(
        'line',
        { x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2, stroke: '#fff', 'stroke-width': 1, 'stroke-linecap': 'butt', class: 'segno-maschera' },
        maschera,
      );
      const l = Math.hypot(g.x2 - g.x1, g.y2 - g.y1);
      tratto.style.setProperty('--l', String(l));
      gruppo.setAttribute('mask', `url(#${id})`);
    }
    // Contorno bianco sotto l'asta: la tiene visibile sulle caselle scure (stesso tratteggio e cap).
    const contorno = el(
      'line',
      { x1: g.x1, y1: g.y1, x2: g.xa, y2: g.ya, stroke: '#fff', 'stroke-width': SPESSORE_FRECCIA + 0.06, 'stroke-opacity': 0.7, 'stroke-linecap': t.cap, class: 'segno-contorno' },
      gruppo,
    );
    if (t.dash) contorno.setAttribute('stroke-dasharray', t.dash);
    const asta = el(
      'line',
      { x1: g.x1, y1: g.y1, x2: g.xa, y2: g.ya, stroke: colore, 'stroke-width': SPESSORE_FRECCIA, 'stroke-linecap': t.cap, class: 'segno-asta' },
      gruppo,
    );
    if (t.dash) asta.setAttribute('stroke-dasharray', t.dash);
    // Punta: piena, con un bordo chiaro per staccarla dalle caselle e dai pezzi.
    el(
      'polygon',
      {
        points: `${g.x2},${g.y2} ${g.b1[0]},${g.b1[1]} ${g.b2[0]},${g.b2[1]}`,
        fill: colore,
        stroke: '#fff',
        'stroke-width': 0.03,
        'stroke-linejoin': 'round',
        class: 'segno-punta',
      },
      gruppo,
    );
  }
  return chiavi;
}
