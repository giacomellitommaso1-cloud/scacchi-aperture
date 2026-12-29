// Testi brevi delle schede del repertorio (DESIGN 3.6, SPEC_UNICA 2). Funzioni pure: si ricava tutto dai numeri dell'indice
// (`rep/index`): solidità, quanto è giocata, posizioni fino a ogni traguardo. Nessun nome di apertura scritto a mano e nessun
// giudizio che i numeri non provino (Regola n.1).
import type { ConfrontoProposta, MetricheUnite, PropostaUnita } from '../core/model/types';
import { WORD_SCALE_CP } from '../core/params';

export const MAX_PER_LATO = 2;

/** «N su 100»; `meno di 1` per le quote piccole ma non nulle. */
const su100 = (q: number): string => (q > 0 && q < 0.01 ? 'meno di 1' : String(Math.round(q * 100)));
export const pedoni = (cp: number): string => (cp / 100).toLocaleString('it-IT', { maximumFractionDigits: 2, signDisplay: 'exceptZero' });

/** `cp` è un cambio (posizione dopo le mosse di partenza meno posizione iniziale), non la valutazione: non dice chi sta meglio. */
export function testoSolidita(cp: number): string {
  if (Math.abs(cp) < WORD_SCALE_CP.balanced) return 'quasi invariata';
  const poco = Math.abs(cp) < WORD_SCALE_CP.slight ? ' un po’' : '';
  return `${cp > 0 ? 'migliora' : 'cala'}${poco} per te`;
}

export function testoPopolarita(q: number): string {
  const n = su100(q);
  return `${n} ${n === '1' || n === 'meno di 1' ? 'volta' : 'volte'} su 100`;
}

/** Le mosse da imparare: quelle per cominciare (secondo traguardo) e tutte (SPEC_UNICA 2). */
export function testoDaStudiare(positions: MetricheUnite['positions']): string {
  const cominciare = positions[1] ?? 0;
  const tutte = positions[positions.length - 1] ?? 0;
  return cominciare > 0 ? `${cominciare} mosse per cominciare, ${tutte} in tutto` : `Linee lunghe fin dall’inizio, ${tutte} mosse in tutto`;
}

export interface TestiScheda {
  sceglila: string;
  pro: string[];
  contro: string[];
}

interface Voce {
  metric: ConfrontoProposta['metric'];
  pro: string;
  contro: string;
  mio: (x: number) => string;
  altro: (x: number) => string;
  seVuoi: string;
}

/** In ordine di importanza per chi studia: quando i punti sono più di due, restano i primi. */
const VOCI: readonly Voce[] = [
  { metric: 'positions', pro: 'Meno da studiare', contro: 'Più da studiare', mio: (x) => `${x} mosse in tutto`, altro: String, seVuoi: 'meno mosse da studiare' },
  { metric: 'popularity', pro: 'La scelgono di più', contro: 'La scelgono di meno', mio: testoPopolarita, altro: su100, seVuoi: 'le mosse che scelgono più giocatori' },
  { metric: 'solidity', pro: 'Il computer la preferisce', contro: 'Il computer la preferisce meno', mio: (x) => `${pedoni(x)} pedoni dalla partenza`, altro: pedoni, seVuoi: 'la posizione che il computer preferisce' },
];

/** `nomeDi`: il nome da mostrare di un albero dell'indice. */
export function testiProposta(p: PropostaUnita, nomeDi: (treeId: string) => string): TestiScheda {
  const frasi = (lista: readonly ConfrontoProposta[], titolo: (v: Voce) => string): { v: Voce; testo: string }[] =>
    VOCI.flatMap((v) => {
      const suoi = lista.filter((c) => c.metric === v.metric);
      if (suoi.length === 0) return [];
      const altri = suoi.map((c) => `${nomeDi(c.other.treeId)}: ${v.altro(c.other.value)}`).join('; ');
      return [{ v, testo: `${titolo(v)}: ${v.mio(suoi[0]!.value)} (${altri})` }];
    }).slice(0, MAX_PER_LATO);
  const pro = frasi(p.pros, (v) => v.pro);
  const contro = frasi(p.cons, (v) => v.contro);
  const sceglila = p.order === 1 ? 'Per cominciare.'
    : pro.length > 0 ? `Sceglila se vuoi ${pro.map((x) => x.v.seVuoi).join(' e ')}.`
      : 'Sceglila se ti piace di più la sua posizione.';
  return { sceglila, pro: pro.map((x) => x.testo), contro: contro.map((x) => x.testo) };
}
