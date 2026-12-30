// Caricamento di una schermata di progressi: si rifà tornando all'app e al cambio di giorno, senza far sparire ciò che c'è.
import { useEffect, useState } from 'preact/hooks';
import { DatiError } from '../data';
import { testo as frase } from '../testi';
import { msAlCambioGiorno } from './progressi-dati';
import { AVVISI } from './repertorio-dati';

export type Esito<T> = { stato: 'carico' } | { stato: 'errore'; testo: string } | { stato: 'pronto'; dati: T };

export function useDati<T>(carica: () => Promise<T>, dipendenze: readonly unknown[]): { esito: Esito<T>; riprova: () => void } {
  const [esito, setEsito] = useState<Esito<T>>({ stato: 'carico' });
  const [giro, setGiro] = useState(0);
  const riprova = () => { setEsito({ stato: 'carico' }); setGiro((g) => g + 1); };

  useEffect(() => {
    let vivo = true;
    carica().then(
      (dati) => { if (vivo) setEsito({ stato: 'pronto', dati }); },
      (e: unknown) => {
        if (!vivo) return;
        const testo = e instanceof DatiError ? e.testoUtente
          : e instanceof Error && (e.name === 'StorageError' || e.message === AVVISI.dati) ? e.message
            : frase('comune.datiGuasti');
        setEsito({ stato: 'errore', testo });
      },
    );
    return () => { vivo = false; };
  }, [giro, ...dipendenze]);

  useEffect(() => {
    let id = 0;
    const rifai = () => setGiro((g) => g + 1);
    const programma = () => { clearTimeout(id); id = window.setTimeout(() => { rifai(); programma(); }, msAlCambioGiorno() + 1000); };
    const visibile = () => { if (document.visibilityState === 'visible') { rifai(); programma(); } };
    programma();
    document.addEventListener('visibilitychange', visibile);
    return () => { clearTimeout(id); document.removeEventListener('visibilitychange', visibile); };
  }, []);

  return { esito, riprova };
}
