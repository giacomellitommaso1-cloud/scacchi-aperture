// Il nome di un'apertura sullo schermo (V2-034): una regola sola per elenco, ricerca, scheda, posizione e linee. Se la
// variante non ha il nome italiano ma la famiglia sì: famiglia in italiano e variante originale. Nulla si traduce.
import type { Opening } from '../core/model/types';
import { linguaAttiva } from '../testi';

export interface NomeMostrato {
  nome: string;
  /** La parte rimasta in inglese dopo la famiglia italiana («Open»). */
  variante?: string;
  /** Il nome originale, da scrivere sotto dove c'è posto, se ciò che si mostra è diverso. */
  originale?: string;
  /** Tutto il nome è quello inglese, dentro una pagina in italiano. */
  inglese: boolean;
}

const fatte = new WeakMap<readonly Opening[], ReadonlyMap<string, string>>();

/** Nome italiano delle famiglie che i dati ne hanno uno (la riga con il nome della famiglia). */
export function famiglieItaliane(aperture: readonly Opening[]): ReadonlyMap<string, string> {
  let f = fatte.get(aperture);
  if (!f) fatte.set(aperture, (f = new Map(aperture.flatMap((a) => (a.nameIt && a.name === a.family ? [[a.family, a.nameIt] as const] : [])))));
  return f;
}

export function nomeMostrato(a: Pick<Opening, 'name' | 'nameIt' | 'family'>, famiglie: ReadonlyMap<string, string>): NomeMostrato {
  if (linguaAttiva.value === 'en') return { nome: a.name, inglese: false };
  if (a.nameIt) return { nome: a.nameIt, inglese: false, ...(a.nameIt !== a.name ? { originale: a.name } : {}) };
  const famiglia = famiglie.get(a.family);
  if (!famiglia || !a.name.startsWith(a.family)) return { nome: a.name, inglese: true };
  const variante = a.name.slice(a.family.length).replace(/^[:,]\s*/, '');
  return { nome: famiglia, inglese: false, ...(variante ? { variante } : {}), ...(famiglia !== a.name ? { originale: a.name } : {}) };
}

/**
 * Il nome di una linea (`nomiLinee`) con la stessa regola di tutte le schermate. Senza riga in `openings` (la chiave
 * dell'albero) vale ciò che ha il nome stesso.
 */
export function nomeDiLinea(
  n: { nome: string; originale?: string }, perNome: ReadonlyMap<string, Opening> | undefined, famiglie: ReadonlyMap<string, string>,
): NomeMostrato {
  const originale = n.originale ?? n.nome;
  return nomeMostrato(perNome?.get(originale) ?? { name: originale, ...(n.originale ? { nameIt: n.nome } : {}), family: originale.split(':')[0]! }, famiglie);
}

export const testoNome = (n: NomeMostrato): string => (n.variante ? `${n.nome}: ${n.variante}` : n.nome);

/** Il nome, con la parte inglese segnata per chi legge lo schermo. */
export function Nome({ n }: { n: NomeMostrato }) {
  if (n.inglese) return <span lang="en">{n.nome}</span>;
  return <>{n.nome}{n.variante && <>: <span lang="en">{n.variante}</span></>}</>;
}
