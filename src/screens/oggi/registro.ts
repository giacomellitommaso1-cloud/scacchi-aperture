// Registro dei riquadri di Oggi (SPEC_HUB 3.1; DESIGN_V3 4.1 per che cosa c'è in «Completa»). Solo dati e funzioni pure:
// niente componenti, così leggere il registro non scarica il codice dei riquadri.
import type { ComponentType } from 'preact';
import type { ChiaveTesto } from '../../testi';
import type { DatiFonti } from './fonti';

/** Da dove un riquadro prende i dati. Ogni fonte si legge una volta sola (`fonti.ts`). */
export type Fonte = 'piano' | 'serie' | 'schede' | 'puzzle' | 'partite' | 'runs';

export interface Riquadro {
  id: string;
  titolo: ChiaveTesto;
  fonti: readonly Fonte[];
  pulita?: true;
  completa?: true;
  /** Occupa due colonne. */
  largo?: true;
  /** Si sposta ma non si spegne. */
  fisso?: true;
  /** Si mostra solo da 1024 px. */
  soloPc?: true;
  /** Il codice del riquadro, in un pezzo a parte. Settimana e programma stanno nella schermata. */
  carica?: () => Promise<{ default: ComponentType<PropsRiquadro> }>;
}

export interface PropsRiquadro {
  dati: DatiFonti;
  /** Due colonne: deciso dalla composizione (su PC «Punti» e «Record gara» si allargano). */
  largo?: boolean;
}

/** L'ordine di questo elenco è quello di «Pulita» e «Completa». `id` come le chiavi delle preferenze. */
export const RIQUADRI: readonly Riquadro[] = [
  { id: 'settimana', titolo: 'riquadro.settimana', fonti: ['serie'], pulita: true, completa: true, largo: true },
  { id: 'programma', titolo: 'riquadro.programma', fonti: ['piano', 'serie'], pulita: true, completa: true, largo: true, fisso: true },
  { id: 'andamento', titolo: 'riquadro.andamento', fonti: ['puzzle', 'schede'], completa: true, carica: () => import('./riquadri/andamento') },
  { id: 'rivedere', titolo: 'riquadro.rivedere', fonti: ['schede'], completa: true, carica: () => import('./riquadri/rivedere') },
  { id: 'errori', titolo: 'riquadro.errori', fonti: ['schede'], completa: true, largo: true, carica: () => import('./riquadri/errori') },
  { id: 'linee', titolo: 'riquadro.linee', fonti: ['schede'], completa: true, carica: () => import('./riquadri/linee') },
  { id: 'ricordate', titolo: 'riquadro.ricordate', fonti: ['schede'], completa: true, carica: () => import('./riquadri/ricordate') },
  { id: 'gravi', titolo: 'riquadro.gravi', fonti: ['partite'], completa: true, carica: () => import('./riquadri/gravi') },
  { id: 'record', titolo: 'riquadro.record', fonti: ['runs'], completa: true, carica: () => import('./riquadri/record') },
  { id: 'sfida', titolo: 'riquadro.sfida', fonti: ['runs'], completa: true, largo: true, carica: () => import('./riquadri/sfida') },
  { id: 'partita', titolo: 'riquadro.partita', fonti: ['partite'], largo: true, carica: () => import('./riquadri/partita') },
  { id: 'giorni', titolo: 'riquadro.giorni', fonti: ['serie'], soloPc: true, carica: () => import('./riquadri/giorni') },
  { id: 'linea', titolo: 'riquadro.linea', fonti: ['piano'], carica: () => import('./riquadri/linea') },
];

export type Modello = 'pulita' | 'completa' | 'mia';
/** Una voce di `profile.oggi`: ordine e accensione di «La mia». */
export interface VoceOggi { id: string; on: boolean }

const PER_ID = new Map(RIQUADRI.map((r) => [r.id, r]));
const MASSIMO = 40;

/**
 * L'elenco da mostrare in Personalizza e da salvare a ogni modifica (si passa a «La mia» partendo da ciò che si vede).
 * SPEC_HUB 1.3: un id sconosciuto resta al suo posto; dei doppioni vale il primo; un riquadro nuovo si aggiunge in fondo,
 * spento; il programma è sempre acceso.
 */
export function elencoMio(modello: Modello, salvati?: readonly VoceOggi[]): VoceOggi[] {
  if (modello !== 'mia' || !salvati) {
    const preset = modello === 'completa' ? 'completa' : 'pulita';
    // Le voci salvate che questa app non conosce non si perdono cambiando un modello.
    const ignote = unici(salvati ?? []).filter((v) => !PER_ID.has(v.id));
    return [...RIQUADRI.map((r) => ({ id: r.id, on: !!r[preset] })), ...ignote].slice(0, MASSIMO);
  }
  const visti = unici(salvati);
  const nuovi = RIQUADRI.filter((r) => !visti.some((v) => v.id === r.id)).map((r) => ({ id: r.id, on: !!r.fisso }));
  // Se non ci stanno tutte, si lasciano le voci sconosciute più in fondo.
  let troppe = visti.length + nuovi.length - MASSIMO;
  const tenute = [...visti].reverse().filter((v) => PER_ID.has(v.id) || troppe-- <= 0).reverse();
  return [...tenute, ...nuovi].map((v) => (PER_ID.get(v.id)?.fisso ? { id: v.id, on: true } : v));
}

function unici(voci: readonly VoceOggi[]): VoceOggi[] {
  const ids = new Set<string>();
  return voci.filter((v) => !ids.has(v.id) && !!ids.add(v.id));
}

/** I riquadri accesi, nell'ordine in cui si mostrano. Gli id sconosciuti non si vedono. */
export function riquadriAttivi(modello: Modello, salvati?: readonly VoceOggi[]): Riquadro[] {
  return elencoMio(modello, salvati).flatMap((v) => {
    const r = v.on ? PER_ID.get(v.id) : undefined;
    return r ? [r] : [];
  });
}

export const fontiDi = (riquadri: readonly Riquadro[]): Set<Fonte> => new Set(riquadri.flatMap((r) => r.fonti));
