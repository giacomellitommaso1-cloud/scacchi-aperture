// L'ordine della storia (ripassi e tentativi dei puzzle). Di norma è quello delle date; quando l'orologio del dispositivo
// torna indietro le date restano quelle vere e l'ordine lo tiene `ordine`, scritto da `storage`.
export interface InStoria { ts: string; ordine?: number }

/** Dal più vecchio. Senza `ordine` = prima di chi lo ha. */
export const perStoria = (a: InStoria, b: InStoria): number =>
  (a.ordine ?? 0) - (b.ordine ?? 0) || Date.parse(a.ts) - Date.parse(b.ts);

/** `ordine` di un record nuovo rispetto a quelli già salvati; `undefined` = non serve, basta la data. */
export function prossimoOrdine(precedenti: readonly InStoria[], ts: string): number | undefined {
  const ultimo = precedenti.reduce<InStoria | undefined>((m, r) => (m === undefined || perStoria(r, m) > 0 ? r : m), undefined);
  if (!ultimo || (ultimo.ordine === undefined && !(Date.parse(ts) < Date.parse(ultimo.ts)))) return undefined;
  return (ultimo.ordine ?? 0) + 1;
}
