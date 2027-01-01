// «Valuta la posizione» (SPEC_HUB 4.1): tre risposte (Bianco, pari, Nero), domande a classi uguali, dalle facili.
// Regola n.1: una voce che non torna con le soglie (classe, profondità, punteggio, posizione) non si mostra, e la linea del
// motore si dà solo se `pos/` ha la stessa valutazione del file.
import { applicaUci, positionKey } from '../core/chess/chess';
import { mescola } from '../core/caso';
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA } from '../core/model/types';
import type { ClasseValuta, Color, FileValuta, PositionRecord, VoceValuta } from '../core/model/types';
import { VALUTA } from '../core/params';
import type { Dati } from '../data';
import type { ChiaveTesto } from '../testi';
import { avviaGioco } from './partita';
import type { Gioco, OpzioniGioco, RisultatoGioco } from './partita';

export interface DomandaValuta {
  id: string;
  fen: string;
  tocca: Color;
}
export interface AnalisiValuta {
  /** La linea del motore (UCI), per la freccia: solo le mosse legali. */
  linea: string[];
  /** Id dell'apertura, se il record ce l'ha. */
  apertura: string | null;
  record: PositionRecord;
}
export interface EsitoValuta {
  risultato: RisultatoGioco;
  chiave: ChiaveTesto;
  risposta: ClasseValuta;
  giusta: ClasseValuta;
  cp: number;
  depth: number;
  /** `undefined` = in lettura; `null` = «analisi non disponibile». */
  analisi?: AnalisiValuta | null;
}

/** `null` = posizione ambigua o troppo ovvia: non si chiede. */
export function classeValuta(cp: number): ClasseValuta | null {
  const a = Math.abs(cp);
  if (a <= VALUTA.pariFinoCp) return 'pari';
  if (a < VALUTA.meglioDaCp || a > VALUTA.oltreEscluseCp) return null;
  return cp > 0 ? 'bianco' : 'nero';
}

/** Giusta se esatta; `vicina` se si scambia pari e vantaggio; colore opposto = sbagliata. */
export function punteggioValuta(risposta: ClasseValuta, giusta: ClasseValuta): RisultatoGioco {
  if (risposta === giusta) return 'giusta';
  return risposta === 'pari' || giusta === 'pari' ? 'vicina' : 'sbagliata';
}

const CHIAVI: Record<RisultatoGioco, ChiaveTesto> = { giusta: 'valuta.giusto', vicina: 'valuta.quasi', sbagliata: 'valuta.no' };

function voceBuona(v: VoceValuta | null): v is VoceValuta {
  return typeof v?.key === 'string' && typeof v.src === 'string' && v.src !== '' && Number.isInteger(v.cp) &&
    Number.isInteger(v.depth) && v.depth >= VALUTA.profonditaMin && classeValuta(v.cp) === v.classe &&
    DIFFICOLTA_VALUTA.includes(v.difficolta);
}
function posizioneBuona(key: string): boolean {
  try {
    return positionKey(`${key} 0 1`) === key;
  } catch {
    return false;
  }
}

/**
 * Le chiavi di una partita, dalle facili alle difficili. Il grado di ogni posto è fissato prima (un terzo per grado) e la
 * classe è estratta a parte, a classi uguali: così il numero della domanda non dà indizi sulla risposta. Solo con dati
 * ridotti, se manca una voce di quella classe e di quel grado, se ne prende un'altra.
 */
export function scegliValuta(voci: ReadonlyMap<string, VoceValuta>, caso: () => number, quante: number = VALUTA.domande): string[] {
  const ordinate = [...voci.values()].sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const mazzi = new Map(CLASSI_VALUTA.map((c) => [c, mescola(ordinate.filter((v) => v.classe === c && posizioneBuona(v.key)), caso)]));
  // Una classe per posto, in parti uguali (il posto che avanza va a una classe a caso), in ordine mescolato.
  const giro = mescola(CLASSI_VALUTA, caso);
  const classi = mescola(Array.from({ length: quante }, (_, i) => giro[i % giro.length]!), caso);
  const grado = (v: VoceValuta): number => DIFFICOLTA_VALUTA.indexOf(v.difficolta);
  const scelte: VoceValuta[] = [];
  classi.forEach((classe, posto) => {
    const voluto = Math.floor((posto * DIFFICOLTA_VALUTA.length) / quante);
    // Se la classe è finita, continuano le altre.
    const mazzo = [classe, ...giro].map((c) => mazzi.get(c)!).find((m) => m.length > 0);
    if (!mazzo) return;
    const i = mazzo.findIndex((v) => grado(v) === voluto);
    scelte.push(...mazzo.splice(Math.max(i, 0), 1));
  });
  // Con dati completi è già in ordine: conta solo quando si è dovuto ripiegare.
  return scelte.sort((a, b) => grado(a) - grado(b)).map((v) => v.key);
}

async function analisi(dati: Pick<Dati, 'posizione'>, v: VoceValuta): Promise<AnalisiValuta | null> {
  let record: PositionRecord | null;
  try {
    record = await dati.posizione(v.key);
  } catch {
    return null;
  }
  const e = record?.eval;
  const prima = e?.pvs[0];
  if (!record || !e || !prima || e.src !== v.src || e.depth !== v.depth || prima.cp !== v.cp) return null;
  const linea: string[] = [];
  let fen = `${v.key} 0 1`;
  for (const m of prima.moves) {
    try {
      fen = applicaUci(fen, m);
    } catch {
      break;
    }
    linea.push(m);
  }
  return linea.length > 0 ? { linea, apertura: record.openings?.[0] ?? null, record } : null;
}

export type GiocoValuta = Gioco<DomandaValuta, ClasseValuta, EsitoValuta>;

/** `null` = nessuna posizione usabile: «analisi non disponibile». */
export function avviaValuta(o: OpzioniGioco & { file: FileValuta; dati: Pick<Dati, 'posizione'> }): Promise<GiocoValuta | null> {
  const voci = new Map((o.file.posizioni as (VoceValuta | null)[]).filter(voceBuona).map((v) => [v.key, v]));
  return avviaGioco<DomandaValuta, ClasseValuta, EsitoValuta>({
    gioco: 'valuta',
    prefisso: 'v',
    punti: { giusta: 1, vicina: 0, sbagliata: 0 },
    scegli: (caso) => scegliValuta(voci, caso),
    domanda(id) {
      const voce = voci.get(id);
      if (!voce || !posizioneBuona(id)) return null;
      // Né classe, né valutazione, né difficoltà (con il conto dei pezzi direbbe la classe): la domanda non dà la risposta.
      return { id, fen: `${id} 0 1`, tocca: id.split(' ')[1] === 'b' ? 'b' : 'w' };
    },
    giudica(domanda, risposta) {
      if (!CLASSI_VALUTA.includes(risposta)) return null;
      const { classe, cp, depth } = voci.get(domanda.id)!;
      const risultato = punteggioValuta(risposta, classe);
      return { risultato, chiave: CHIAVI[risultato], risposta, giusta: classe, cp, depth };
    },
    completa: async (domanda, esito) => ({ ...esito, analisi: await analisi(o.dati, voci.get(domanda.id)!) }),
  }, o);
}
