// Avvio, pausa e ripresa dell'analisi di una partita (SPEC_ANALISI 2.1). Il lavoro è di `partite/analisi`.
// Nessuna analisi in sottofondo: uscendo o con l'app nascosta si ferma; quella fermata da sé riparte al ritorno.
// Riaprendo una partita lasciata a metà si aspetta «Riprendi» (batteria).
import { useEffect, useRef, useState } from 'preact/hooks';
import { apriStorage, motoreAutomatico } from '../../app/motore-completo';
import { GAME_ANALYSIS } from '../../core/analisi';
import type { PosizioneAnalizzata } from '../../core/analisi';
import type { ImportedGame } from '../../core/model/types';
import { dati } from '../../data';
import type { Motore } from '../../engine';
import { analizzaPartita, ANALYSIS_FORMAT, type EsitoAnalisiPartita } from '../../partite/analisi';
import { archivioAnalisi } from '../../partite/archivio';

export type StatoAnalisi = 'carico' | 'in-corso' | 'ferma' | 'completa' | 'parziale' | 'errore' | 'corta';

export interface Analizzata {
  stato: StatoAnalisi;
  positions: readonly PosizioneAnalizzata[];
  /** Solo mentre lavora, dalla prima posizione fatta. */
  avanzamento?: { passata: 1 | 2; fatte: number; totale: number };
  salvataggioFallito?: boolean;
}

const STATI: Record<EsitoAnalisiPartita['stato'], StatoAnalisi> = {
  completa: 'completa', parziale: 'parziale', fermata: 'ferma', errore: 'errore', 'troppo-corta': 'corta',
};

export function useAnalisi(partita: ImportedGame) {
  const [s, setS] = useState<Analizzata>({ stato: 'carico', positions: [] });
  const motore = useRef<Motore | null>(null);
  const dammiMotore = (): Motore => (motore.current ??= motoreAutomatico());
  const giro = useRef<AbortController | null>(null);
  const coda = useRef<Promise<unknown>>(Promise.resolve());
  const daSola = useRef(false);
  const vivo = useRef(true);

  const avvia = (): void => {
    if (giro.current || !vivo.current) return;
    if (document.hidden) {
      daSola.current = true;
      setS((x) => ({ ...x, stato: 'ferma' }));
      return;
    }
    const c = new AbortController();
    giro.current = c;
    setS((x) => ({ stato: 'in-corso', positions: x.positions }));
    // In coda: il giro di prima deve aver finito di salvare.
    coda.current = coda.current.then(async () => {
      const storage = await apriStorage();
      const e = await analizzaPartita(partita, {
        motore: dammiMotore(),
        archivio: archivioAnalisi(storage),
        datiApp: async (chiave) => (await dati().posizione(chiave))?.eval,
        avanzamento: ({ passata, fatte, totale, analisi }) => {
          if (vivo.current && giro.current === c) setS({ stato: 'in-corso', positions: [...analisi.positions], avanzamento: { passata, fatte, totale } });
        },
      }, c.signal);
      // Un giro nuovo è già partito: comanda lui.
      if (!vivo.current || (giro.current && giro.current !== c)) return;
      giro.current = null;
      setS({ stato: STATI[e.stato], positions: [...e.analisi.positions], salvataggioFallito: e.salvataggioFallito });
    }).catch(() => {
      if (giro.current !== c) return;
      giro.current = null;
      if (vivo.current) setS((x) => ({ stato: 'errore', positions: x.positions }));
    });
  };

  const ferma = (): void => {
    daSola.current = false;
    giro.current?.abort();
    giro.current = null;
    setS((x) => ({ stato: 'ferma', positions: x.positions }));
  };

  /** Chiude il motore se l'analisi è ferma (in «Riprova» ne serve un altro, e due insieme occupano troppa memoria). */
  const libera = (): void => {
    if (giro.current) return;
    coda.current = coda.current.then(() => {
      motore.current?.termina();
      motore.current = null;
    });
  };

  const avviaUltimo = useRef(avvia);
  avviaUltimo.current = avvia;

  useEffect(() => {
    vivo.current = true;
    (async () => {
      const storage = await apriStorage();
      const salvata = await storage.analyses.get(partita.id).catch(() => undefined);
      if (!vivo.current) return;
      const positions = salvata?.formatVersion === ANALYSIS_FORMAT ? salvata.positions : [];
      if (partita.moves.length < GAME_ANALYSIS.minPlies) setS({ stato: 'corta', positions });
      else if (positions.length && salvata!.complete) setS({ stato: 'completa', positions });
      else if (positions.length) setS({ stato: 'ferma', positions });
      else avviaUltimo.current();
    })().catch(() => { if (vivo.current) setS({ stato: 'errore', positions: [] }); });
    const visibilita = () => {
      if (document.hidden) {
        if (!giro.current) return;
        daSola.current = true;
        giro.current.abort();
        giro.current = null;
        setS((x) => ({ stato: 'ferma', positions: x.positions }));
      } else if (daSola.current) {
        daSola.current = false;
        avviaUltimo.current();
      }
    };
    document.addEventListener('visibilitychange', visibilita);
    return () => {
      vivo.current = false;
      document.removeEventListener('visibilitychange', visibilita);
      giro.current?.abort();
      void coda.current.finally(() => motore.current?.termina());
    };
  }, []);

  return { ...s, avvia, ferma, libera };
}
