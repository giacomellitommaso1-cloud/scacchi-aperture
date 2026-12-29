// Che cosa si è già giocato, ricavato da `answers` (SPEC_V2 6.6, DESIGN_V2 5.1). Funzioni pure.
// `risposte` in ordine di tempo, come le dà `storage.answers.list`.
import type { ExtraAnswer, GuessIndexEntry } from '../core/model/types';

export interface Conteggio {
  /** Senza le `senza-analisi`. */
  totale: number;
  /** `giusta` ed `equivalente`. */
  buone: number;
  /** Uguali alla partita. */
  uguali: number;
}

export function conta(risposte: readonly Pick<ExtraAnswer, 'result'>[]): Conteggio {
  const c = risposte.filter((r) => r.result !== 'senza-analisi');
  return {
    totale: c.length,
    buone: c.filter((r) => r.result === 'giusta' || r.result === 'equivalente').length,
    uguali: c.filter((r) => r.result === 'giusta').length,
  };
}

function perRun(risposte: readonly ExtraAnswer[]): Map<string, ExtraAnswer[]> {
  const run = new Map<string, ExtraAnswer[]>();
  for (const r of risposte) {
    if (r.kind !== 'maestri' || r.ref === undefined) continue;
    const gia = run.get(r.run);
    if (gia) gia.push(r); else run.set(r.run, [r]);
  }
  return run;
}

/** «Già giocata: [g] su [t]»: per partita, l'ultimo giro finito. */
export function partiteGiocate(risposte: readonly ExtraAnswer[], voci: readonly GuessIndexEntry[]): Map<string, Conteggio> {
  const domande = new Map(voci.map((v) => [v.id, v.questions]));
  const finite = [...perRun(risposte).values()]
    .filter((r) => r.length >= (domande.get(r[0]!.ref!) ?? Infinity))
    .sort((a, b) => Date.parse(a.at(-1)!.ts) - Date.parse(b.at(-1)!.ts));
  return new Map(finite.map((r) => [r[0]!.ref!, conta(r)]));
}

/** La partita da riprendere: quella dell'ultima risposta, se non è finita e c'è ancora nei dati. */
export function partitaAMeta(risposte: readonly ExtraAnswer[], voci: readonly GuessIndexEntry[]): { id: string; run: string } | null {
  const ultima = risposte.filter((r) => r.kind === 'maestri' && r.ref !== undefined).at(-1);
  const voce = ultima && voci.find((v) => v.id === ultima.ref);
  if (!ultima || !voce || perRun(risposte).get(ultima.run)!.length >= voce.questions) return null;
  return { id: voce.id, run: ultima.run };
}

/** «Inizia una partita»: una mai finita, prima tra le mie aperture; `null` = le ho giocate tutte. */
export function prossimaPartita(
  voci: readonly GuessIndexEntry[], risposte: readonly ExtraAnswer[], mieFamiglie: ReadonlySet<string> = new Set(),
): GuessIndexEntry | null {
  const giocate = partiteGiocate(risposte, voci);
  const nuove = voci.filter((v) => !giocate.has(v.id));
  return nuove.find((v) => mieFamiglie.has(v.family)) ?? nuove[0] ?? null;
}
