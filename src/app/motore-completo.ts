// Collegamento tra il motore completo (`src/engine/completo.ts`) e `meta` di `storage` (V1-063).
// Le schermate (primo avvio V1-037, impostazioni V1-038) usano `gestoreMotoreCompleto()`;
// chi analizza posizioni usa `motoreAutomatico()` (completo se pronto, altrimenti lite).
import { creaGestoreMotoreCompleto, creaMotoreAutomatico } from '../engine';
import type { ArchivioMotore, GestoreMotoreCompleto, Motore, OpzioniMotoreAutomatico } from '../engine';
import { openStorage } from '../storage';
import type { Storage } from '../storage';

/** Lo stato del motore sta in `meta.engineFull` (dati del dispositivo, fuori dal backup). */
export function archivioMotoreMeta(meta: () => Promise<Storage['meta']>): ArchivioMotore {
  return {
    async leggi() {
      const m = await (await meta()).get();
      const e = m.engineFull;
      return { stato: e?.state ?? 'assente', pezziPresenti: e?.piecesPresent ?? [], versione: e?.version, avviiFalliti: e?.failedStarts ?? 0, avviiAbbandonati: e?.abandonedStarts ?? 0 };
    },
    async scrivi(d) {
      const engineFull: NonNullable<Parameters<Storage['meta']['update']>[0]['engineFull']> = { state: d.stato, piecesPresent: d.pezziPresenti, failedStarts: d.avviiFalliti, abandonedStarts: d.avviiAbbandonati ?? 0 };
      if (d.versione) engineFull.version = d.versione;
      await (await meta()).update({ engineFull });
    },
  };
}

let archivio: Promise<Storage> | null = null;
let gestore: GestoreMotoreCompleto | null = null;

/** L'archivio dell'app, aperto una volta sola (lo usano anche le schermate: profilo, persistenza). */
export function apriStorage(): Promise<Storage> {
  // Un'apertura fallita non resta in memoria: «Riprova» nelle schermate ci riprova davvero.
  return (archivio ??= openStorage().catch((e: unknown) => { archivio = null; throw e; }));
}

/** Il gestore unico dell'app: stato, avvia il download, annulla, rimuovi, osserva. */
export function gestoreMotoreCompleto(): GestoreMotoreCompleto {
  gestore ??= creaGestoreMotoreCompleto(archivioMotoreMeta(async () => (await apriStorage()).meta));
  return gestore;
}

/** Un motore che sceglie da solo la variante (completo se pronto, lite come riserva). */
export function motoreAutomatico(opzioni: OpzioniMotoreAutomatico = {}): Motore {
  return creaMotoreAutomatico(gestoreMotoreCompleto(), opzioni);
}
