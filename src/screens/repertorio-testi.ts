// Testi brevi delle schede del repertorio (DESIGN 3.6, SPEC_UNICA 2). Funzioni pure: si ricava tutto dai numeri dell'indice
// (`rep/index`): solidità, quanto è giocata, posizioni fino a ogni traguardo. Nessun nome di apertura scritto a mano e nessun
// giudizio che i numeri non provino (Regola n.1). Le parole stanno in `src/testi`, nelle due lingue.
import type { ConfrontoProposta, MetricheUnite, PropostaUnita } from '../core/model/types';
import { WORD_SCALE_CP } from '../core/params';
import { linguaAttiva, testo, type ChiaveTesto } from '../testi';

export const MAX_PER_LATO = 2;

/** «N su 100»; `meno di 1` per le quote piccole ma non nulle. */
const su100 = (q: number): string => (q > 0 && q < 0.01 ? testo('numeri.menoDiUno') : String(Math.round(q * 100)));
export const pedoni = (cp: number): string =>
  (cp / 100).toLocaleString(linguaAttiva.value === 'en' ? 'en-GB' : 'it-IT', { maximumFractionDigits: 2, signDisplay: 'exceptZero' });

/** `cp` è un cambio (posizione dopo le mosse di partenza meno posizione iniziale), non la valutazione: non dice chi sta meglio. */
export function testoSolidita(cp: number): string {
  if (Math.abs(cp) < WORD_SCALE_CP.balanced) return testo('numeri.invariata');
  const poco = Math.abs(cp) < WORD_SCALE_CP.slight;
  return testo(cp > 0 ? (poco ? 'numeri.miglioraPoco' : 'numeri.migliora') : poco ? 'numeri.calaPoco' : 'numeri.cala');
}

export function testoPopolarita(q: number): string {
  const n = su100(q);
  return testo(n === '1' || n === testo('numeri.menoDiUno') ? 'numeri.volta' : 'numeri.volte', { q: n });
}

/** Le mosse da imparare: quelle per cominciare (secondo traguardo) e tutte (SPEC_UNICA 2). */
export function testoDaStudiare(positions: MetricheUnite['positions']): string {
  const inizio = positions[1] ?? 0;
  const tutte = positions[positions.length - 1] ?? 0;
  return inizio > 0 ? testo('numeri.cominciare', { inizio, tutte }) : testo('numeri.lunghe', { tutte });
}

export interface TestiScheda {
  sceglila: string;
  pro: string[];
  contro: string[];
}

interface Voce {
  metric: ConfrontoProposta['metric'];
  pro: ChiaveTesto;
  contro: ChiaveTesto;
  mio: (x: number) => string;
  altro: (x: number) => string;
  seVuoi: ChiaveTesto;
}

/** In ordine di importanza per chi studia: quando i punti sono più di due, restano i primi. */
const VOCI: readonly Voce[] = [
  { metric: 'positions', pro: 'numeri.menoStudio', contro: 'numeri.piuStudio', mio: (n) => testo('numeri.inTutto', { n }), altro: String, seVuoi: 'numeri.vuoiStudio' },
  { metric: 'popularity', pro: 'numeri.piuScelta', contro: 'numeri.menoScelta', mio: testoPopolarita, altro: su100, seVuoi: 'numeri.vuoiScelta' },
  { metric: 'solidity', pro: 'numeri.preferita', contro: 'numeri.menoPreferita', mio: (x) => testo('numeri.dallaPartenza', { n: pedoni(x) }), altro: pedoni, seVuoi: 'numeri.vuoiComputer' },
];

/** `nomeDi`: il nome da mostrare di un albero dell'indice. */
export function testiProposta(p: PropostaUnita, nomeDi: (treeId: string) => string): TestiScheda {
  const frasi = (lista: readonly ConfrontoProposta[], titolo: (v: Voce) => ChiaveTesto): { v: Voce; frase: string }[] =>
    VOCI.flatMap((v) => {
      const suoi = lista.filter((c) => c.metric === v.metric);
      if (suoi.length === 0) return [];
      const altri = suoi.map((c) => `${nomeDi(c.other.treeId)}: ${v.altro(c.other.value)}`).join('; ');
      return [{ v, frase: `${testo(titolo(v))}: ${v.mio(suoi[0]!.value)} (${altri})` }];
    }).slice(0, MAX_PER_LATO);
  const pro = frasi(p.pros, (v) => v.pro);
  const contro = frasi(p.cons, (v) => v.contro);
  const sceglila = p.order === 1 ? testo('numeri.sceglilaPrima')
    : pro.length > 0 ? testo('numeri.sceglila', { cose: pro.map((x) => testo(x.v.seVuoi)).join(testo('numeri.e')) })
      : testo('numeri.sceglilaGusto');
  return { sceglila, pro: pro.map((x) => x.frase), contro: contro.map((x) => x.frase) };
}
