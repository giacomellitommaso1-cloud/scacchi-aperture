// La linea del giorno (SPEC_V2 3, SPEC_UNICA): la scelta dipende solo da data, alberi e posizioni studiate. Funzioni pure.
// Gli alberi li dà chi chiama: il repertorio scelto o, se è vuoto, le proposte dell'app. Non scrive nulla.
import { applicaUci } from '../chess';
import { fnv1a32 } from '../model/bucket';
import type { Color, ExtraAnswer } from '../model/types';
import { LINE_OF_DAY } from '../params';
import { INITIAL_FEN } from '../repertoire';
import { localDay } from './day';
import { lineeDi } from './linee';
import type { AlberoLinee, Linea } from './linee';

/** Ciò che la schermata ricorda sul dispositivo (chiave `CHIAVE_LINEA_GIORNO`): tiene ferma la linea per tutto il giorno. */
export interface MemoLinea {
  giorno: string;
  lineaId: string;
  /** Domande di `domandeLinea` già risposte. */
  mossa: number;
}
export const CHIAVE_LINEA_GIORNO = 'scacchi-aperture:linea-giorno';

const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Tutte le linee abbastanza lunghe. Con due alberi dello stesso colore vale la mossa del primo (come nell'allenamento). */
function lineeAdatte<A extends AlberoLinee>(alberi: readonly A[]): Linea<A>[] {
  const mie = new Map<string, string>();
  for (const a of alberi) {
    for (const n of a.nodes) {
      const id = `${a.color}:${n.key}`;
      if (n.my && !mie.has(id)) mie.set(id, n.my.uci);
    }
  }
  return lineeDi(alberi, (id) => mie.get(id)).filter((l) => l.posizioni.length >= LINE_OF_DAY.minMyMoves);
}

/**
 * Le linee tra cui si pesca, in ordine di id: solo fino al giro dopo quello in corso (mai meno di `LINE_OF_DAY.minGiro`),
 * perché le ultime sono troppo avanzate per chi comincia.
 */
export function lineeCandidate<A extends AlberoLinee>(alberi: readonly A[], studiate: ReadonlySet<string> = new Set()): Linea<A>[] {
  const tutte = lineeAdatte(alberi);
  const aperte = tutte.filter((l) => l.posizioni.some((p) => !studiate.has(p.cardId)));
  const inCorso = aperte.length ? Math.min(...aperte.map((l) => l.giro)) : Math.max(1, ...tutte.map((l) => l.giro));
  const massimo = Math.max(LINE_OF_DAY.minGiro, inCorso + 1);
  return tutte.filter((l) => l.giro <= massimo).sort((a, b) => cmp(a.id, b.id));
}

/**
 * SPEC_V2 3.1: in un giro di N giorni ogni linea esce una volta, e mai la stessa due giorni di fila. `ids` in ordine
 * alfabetico e senza doppioni.
 */
export function sceltaPerData(ids: readonly string[], giorno: string): string | undefined {
  const n = ids.length;
  const d = Date.parse(`${giorno}T00:00:00Z`) / 86_400_000;
  if (n === 0 || !Number.isFinite(d)) return undefined;
  const resto = (x: number): number => ((x % n) + n) % n;
  if (n <= 2) return ids[resto(d)];
  const giro = Math.floor(d / n);
  const ordine = (g: number): string[] => ids.map((id) => ({ id, h: fnv1a32(`${g}:${id}`) }))
    .sort((a, b) => a.h - b.h || cmp(a.id, b.id)).map((x) => x.id);
  const questo = ordine(giro);
  // Con più di due linee lo scambio delle prime due non tocca l'ultima: il giro precedente si guarda senza ricorsione.
  if (questo[0] === ordine(giro - 1)[n - 1]) [questo[0], questo[1]] = [questo[1]!, questo[0]!];
  return questo[resto(d)];
}

/**
 * La linea di `giorno` (giorno locale). Se `salvata` è di oggi e la linea c'è ancora, vale quella. `memo` è da salvare.
 * `undefined` = non c'è nessuna linea adatta.
 */
export function lineaDelGiorno<A extends AlberoLinee>(o: {
  alberi: readonly A[]; giorno: string; studiate?: ReadonlySet<string>; salvata?: MemoLinea | undefined;
}): { linea: Linea<A>; memo: MemoLinea } | undefined {
  if (o.salvata?.giorno === o.giorno) {
    const linea = lineeAdatte(o.alberi).find((l) => l.id === o.salvata!.lineaId);
    if (linea) return { linea, memo: o.salvata };
  }
  const candidate = lineeCandidate(o.alberi, o.studiate);
  const ids = candidate.map((l) => l.id);
  let id = sceltaPerData(ids, o.giorno);
  if (id === undefined) return undefined;
  // L'insieme cambia con lo studio: se esce di nuovo quella salvata in un altro giorno, si passa alla successiva.
  if (o.salvata && o.salvata.giorno !== o.giorno && o.salvata.lineaId === id && ids.length > 1) id = ids[(ids.indexOf(id) + 1) % ids.length]!;
  return { linea: candidate.find((l) => l.id === id)!, memo: { giorno: o.giorno, lineaId: id, mossa: 0 } };
}

export interface DomandaLinea {
  /** `item` di `answers`: quante semimosse sono state giocate prima della mia. */
  item: string;
  cardId: string;
  key: string;
  color: Color;
  /** Posizione in cui devo muovere, e le mosse dall'inizio per arrivarci. */
  fen: string;
  mosse: string[];
  uci: string;
}

/** Le mie mosse della linea, in ordine. */
export function domandeLinea(linea: Linea<AlberoLinee>): DomandaLinea[] {
  const { albero } = linea;
  return linea.posizioni.map((p) => {
    const mosse: string[] = [];
    for (let i: number | undefined = p.nodo; i !== undefined && i > 0; i = albero.nodes[i]!.parent) mosse.push(albero.nodes[i]!.via!);
    mosse.reverse();
    return {
      item: String(mosse.length), cardId: p.cardId, key: albero.nodes[p.nodo]!.key, color: albero.color,
      fen: mosse.reduce((f, m) => applicaUci(f, m), INITIAL_FEN), mosse, uci: p.uci,
    };
  });
}

/** «Fatta»: oggi c'è la risposta all'ultima mia mossa di questa linea. */
export function lineaFatta(o: { answers: readonly ExtraAnswer[]; linea: Linea<AlberoLinee>; giorno: string; timeZone: string }): boolean {
  const ultima = domandeLinea(o.linea).at(-1)!.item;
  return o.answers.some((a) => a.kind === 'linea' && a.ref === o.linea.id && a.item === ultima && localDay(Date.parse(a.ts), o.timeZone) === o.giorno);
}
