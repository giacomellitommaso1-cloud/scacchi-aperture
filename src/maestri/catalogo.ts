// Che cosa si è già giocato, ricavato da `answers` (SPEC_V2 6.6, DESIGN_V2 5.1). Funzioni pure.
// `risposte` in ordine di tempo, come le dà `storage.answers.list`.
import type { ExtraAnswer, GuessIndexEntry } from '../core/model/types';

/** Voce dell'indice con le semimosse che la partita chiede oggi (`LettoreMaestri.catalogo`). */
export type VoceMaestri = GuessIndexEntry & { plies: readonly number[] };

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

/** Le risposte del giro alle semimosse chieste oggi, e se ci sono tutte. */
function avanzamento(run: readonly ExtraAnswer[], voce: VoceMaestri): { valide: ExtraAnswer[]; finita: boolean } {
  const chieste = new Set(voce.plies.map(String));
  const valide = run.filter((r) => chieste.has(r.item!));
  return { valide, finita: new Set(valide.map((r) => r.item)).size >= chieste.size };
}

/** «Già giocata: [g] su [t]»: per partita, l'ultimo giro finito. */
export function partiteGiocate(risposte: readonly ExtraAnswer[], voci: readonly VoceMaestri[]): Map<string, Conteggio> {
  const perId = new Map(voci.map((v) => [v.id, v]));
  const finite = [...perRun(risposte).values()]
    .flatMap((run) => {
      const voce = perId.get(run[0]!.ref!);
      const a = voce && avanzamento(run, voce);
      return a?.finita ? [{ id: voce!.id, valide: a.valide, ts: Date.parse(run.at(-1)!.ts) }] : [];
    })
    .sort((a, b) => a.ts - b.ts);
  return new Map(finite.map((f) => [f.id, conta(f.valide)]));
}

/** La partita da riprendere: quella dell'ultima risposta, se non è finita e c'è ancora nei dati. */
export function partitaAMeta(risposte: readonly ExtraAnswer[], voci: readonly VoceMaestri[]): { id: string; run: string } | null {
  const ultima = risposte.filter((r) => r.kind === 'maestri' && r.ref !== undefined).at(-1);
  const voce = ultima && voci.find((v) => v.id === ultima.ref);
  if (!ultima || !voce || avanzamento(perRun(risposte).get(ultima.run)!, voce).finita) return null;
  return { id: voce.id, run: ultima.run };
}

/** «Inizia una partita»: una mai finita, prima tra le mie aperture; `null` = le ho giocate tutte. */
export function prossimaPartita(
  voci: readonly VoceMaestri[], risposte: readonly ExtraAnswer[], mieFamiglie: ReadonlySet<string> = new Set(),
): VoceMaestri | null {
  const giocate = partiteGiocate(risposte, voci);
  const nuove = voci.filter((v) => !giocate.has(v.id));
  return nuove.find((v) => mieFamiglie.has(v.family)) ?? nuove[0] ?? null;
}
