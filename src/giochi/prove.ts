// Solo per i test dei giochi: depositi e archivi in memoria.
import type { ExtraAnswer, Run } from '../core/model/types';
import type { DepositoGioco, OpzioniGioco } from './partita';

export function depositoFinto(): DepositoGioco & { voci: Map<string, string> } {
  const voci = new Map<string, string>();
  return {
    voci,
    getItem: (k) => voci.get(k) ?? null,
    setItem: (k, v) => void voci.set(k, v),
    removeItem: (k) => void voci.delete(k),
  };
}

export function archivioFinto() {
  const risposte: ExtraAnswer[] = [];
  const runs: Run[] = [];
  const guasti = { risposte: false, runs: false };
  const storage: OpzioniGioco['storage'] = {
    answers: {
      add: async (a) => {
        if (guasti.risposte) throw new Error('pieno');
        const full = { ...a, id: `a${risposte.length}`, deviceId: 'd' };
        risposte.push(full);
        return full;
      },
    },
    runs: {
      add: async (r) => {
        if (guasti.runs) throw new Error('pieno');
        // Come l'archivio vero: un identificativo si scrive una volta sola.
        if (runs.some((x) => x.id === r.id)) throw new Error('doppio');
        const full: Run = { ...r, day: r.ts.slice(0, 10), deviceId: 'd' };
        runs.push(full);
        return full;
      },
      list: async () => [...runs],
    },
  };
  return { storage, risposte, runs, guasti };
}

export const RUN_1 = '11111111-1111-4111-8111-111111111111';
export const RUN_2 = '22222222-2222-4222-8222-222222222222';
