// Testi brevi delle schede di proposta (DESIGN 3.6, V1-077): «Sceglila se…», pro, contro e valori dei numeri.
// Funzioni pure: si ricava tutto dai numeri pubblicati con il repertorio (metriche, linee, ripiego), con le soglie di `params`.
// Nessun nome di apertura e nessun giudizio che i numeri non provino (Regola n.1).
import type { Proposal, RepertoireTree, TreeMetrics } from '../core/model/types';
import { COVERAGE_AT_MOVE, PROS_CONS_MIN_DIFF, WORD_SCALE_CP } from '../core/params';

export const MAX_PER_LATO = 2;

/** Vero se nessuna linea arriva alla mia 5ª mossa: la copertura (e il confronto sulle prime 5 mosse) non dice niente. */
export function lineeCorte(albero: Pick<RepertoireTree, 'color' | 'nodes'>): boolean {
  // `ply` = semimosse già giocate: la mia N-esima mossa parte da 2(N-1), più una con il Nero.
  const ply = 2 * (COVERAGE_AT_MOVE - 1) + (albero.color === 'b' ? 1 : 0);
  return !albero.nodes.some((n) => n.my !== undefined && n.ply >= ply);
}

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

const partite = (q: number): string => `${su100(q)} ${su100(q) === '1' || su100(q) === 'meno di 1' ? 'partita' : 'partite'} su 100`;

export const LINEE_CORTE = `Le linee si fermano prima della ${COVERAGE_AT_MOVE}ª mossa`;
export const testoCopertura = (q: number, corte: boolean): string =>
  (corte ? LINEE_CORTE : `${su100(q)} su 100 fino alla ${COVERAGE_AT_MOVE}ª mossa`);

interface Voce {
  metrica: 'theoryLoad' | 'coverage5' | 'popularity' | 'solidityCp' | 'S';
  soglia: number;
  /** `-1` = è meglio il valore più basso. */
  verso: 1 | -1;
  /** Vale solo se le linee di tutte e due arrivano alla 5ª mossa. */
  lunghe?: true;
  pro: string;
  contro: string;
  mio: (x: number) => string;
  altro: (x: number) => string;
  seVuoi: string;
}

/** In ordine di importanza per chi studia: quando i vantaggi sono più di due, restano i primi. */
const VOCI: readonly Voce[] = [
  { metrica: 'theoryLoad', soglia: PROS_CONS_MIN_DIFF.theoryLoad, verso: -1, pro: 'Meno da studiare', contro: 'Più da studiare', mio: (x) => `${x} posizioni`, altro: String, seVuoi: 'studiare meno posizioni' },
  { metrica: 'coverage5', soglia: PROS_CONS_MIN_DIFF.coverage5, verso: 1, lunghe: true, pro: 'Più prevedibile', contro: 'Meno prevedibile', mio: partite, altro: su100, seVuoi: 'più partite dentro le tue linee' },
  { metrica: 'popularity', soglia: PROS_CONS_MIN_DIFF.popularity, verso: 1, pro: 'La scelgono di più', contro: 'La scelgono di meno', mio: testoPopolarita, altro: su100, seVuoi: 'le mosse che scelgono più giocatori' },
  { metrica: 'solidityCp', soglia: PROS_CONS_MIN_DIFF.solidity, verso: 1, pro: 'Il computer la preferisce', contro: 'Il computer la preferisce meno', mio: (x) => `${pedoni(x)} pedoni dalla partenza`, altro: pedoni, seVuoi: 'la posizione che il computer preferisce' },
  { metrica: 'S', soglia: PROS_CONS_MIN_DIFF.S, verso: 1, lunghe: true, pro: 'Mosse più ripetitive', contro: 'Mosse meno ripetitive', mio: (x) => `stesse tue prime ${COVERAGE_AT_MOVE} mosse in ${partite(x)} preparate`, altro: su100, seVuoi: 'ripetere più spesso le stesse mosse' },
];

export interface TestiScheda {
  sceglila: string;
  pro: string[];
  contro: string[];
}

export interface Confronto { metrics: TreeMetrics; corte: boolean }

/** `altre`: le altre proposte della stessa casella (stesso colore e, con il Nero, stessa prima mossa). */
export function testiScheda(mia: Confronto, altre: readonly Confronto[]): TestiScheda {
  if (altre.length === 0) return { sceglila: 'È l’unica proposta qui: sceglila se ti piace la sua posizione.', pro: [], contro: [] };
  const pro: string[] = [];
  const contro: string[] = [];
  const seVuoi: string[] = [];
  const nomeAltre = altre.length === 1 ? 'l’altra' : 'la più vicina';
  for (const v of VOCI) {
    if (v.lunghe && (mia.corte || altre.some((a) => a.corte))) continue;
    const x = mia.metrics[v.metrica];
    // Vantaggio di `x` su ogni altra, con il segno del verso: conta solo se supera la soglia contro tutte.
    const scarti = altre.map((a) => ({ valore: a.metrics[v.metrica], d: (x - a.metrics[v.metrica]) * v.verso }));
    const vicino = scarti.reduce((p, s) => (Math.abs(s.d) < Math.abs(p.d) ? s : p));
    const frase = (titolo: string) => `${titolo}: ${v.mio(x)} (${nomeAltre}: ${v.altro(vicino.valore)})`;
    const conta = v.soglia - 1e-9;
    if (scarti.every((s) => s.d >= conta)) {
      if (pro.length < MAX_PER_LATO) { pro.push(frase(v.pro)); seVuoi.push(v.seVuoi); }
    } else if (scarti.every((s) => s.d <= -conta) && contro.length < MAX_PER_LATO) contro.push(frase(v.contro));
  }
  const sceglila = seVuoi.length > 0
    ? `Sceglila se vuoi ${seVuoi.join(' e ')}.`
    : `Nei numeri non ha un vantaggio netto ${altre.length === 1 ? 'sull’altra' : 'su tutte le altre'}: sceglila se ti piace di più la sua posizione.`;
  return { sceglila, pro, contro };
}

/** Testi di una proposta rispetto alle altre della sua casella, dagli alberi pubblicati. */
export function testiProposta(albero: RepertoireTree, alberi: readonly RepertoireTree[], proposte: readonly Proposal[]): TestiScheda {
  const confronto = (t: RepertoireTree): Confronto => ({ metrics: t.metrics, corte: lineeCorte(t) });
  const altre = alberi.filter((t) => t.id !== albero.id && t.color === albero.color && t.firstMove === albero.firstMove && proposte.some((p) => p.treeId === t.id));
  return testiScheda(confronto(albero), altre.map(confronto));
}

/** La nota di una proposta di ripiego (SPEC 3.6.4), detta in positivo; `null` se non è un ripiego. */
export function testoRipiego(p: Proposal): string | null {
  if (!p.fallback) return null;
  // Decide la classe vera della chiave: fuori da «sistema» (indice S sotto soglia) le mosse cambiano di più.
  if (p.fallback.keyClass === 'sistema') return 'Proposta come alternativa: qui ripeti spesso le stesse mosse.';
  return 'Proposta come alternativa: qui le tue mosse dipendono di più da cosa fa l’avversario.';
}
