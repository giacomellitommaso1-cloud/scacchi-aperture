import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { caricaScacchiera } from '../board';
import type { ControlloScacchiera, ProprietaScacchiera } from '../board';
import { linguaAttiva, testo } from '../testi';
import { apriStrato } from './indietro';

/**
 * Scacchiera con caricamento pigro (Chessground + chess.js arrivano con un `import()`).
 * Finché il codice non è arrivato mostra un riquadro quadrato vuoto, così la pagina non salta.
 * Proprietà: vedi `board/tipi.ts`.
 */
export function Scacchiera(p: ProprietaScacchiera) {
  const radice = useRef<HTMLDivElement>(null);
  const controllo = useRef<ControlloScacchiera | null>(null);
  const ultime = useRef(p);
  ultime.current = p;
  const [pronta, setPronta] = useState(false);
  // Le parole della scacchiera arrivano con il suo codice (fuori dal primo caricamento), nelle due lingue.
  const parole = useRef<typeof import('../testi/scacchiera').testiScacchiera | null>(null);
  const lingua = linguaAttiva.value;
  // Il richiamo `onMossa` è sempre l'ultimo ricevuto, senza ricreare la scacchiera.
  // Con la scelta della promozione aperta, il tasto Indietro la chiude.
  const lascia = useRef<(() => void) | null>(null);
  const onPromozione = (chiudi: (() => void) | null) => {
    lascia.current?.();
    lascia.current = chiudi ? apriStrato(chiudi) : null;
    ultime.current.onPromozione?.(chiudi);
  };
  const conRichiamo = (x: ProprietaScacchiera): ProprietaScacchiera => ({
    ...x, onMossa: (m) => ultime.current.onMossa?.(m), onPromozione,
    ...(x.onCasa ? { onCasa: (c: string) => ultime.current.onCasa?.(c) } : {}),
  });
  const [errore, setErrore] = useState(false);

  useEffect(() => {
    let attivo = true;
    Promise.all([caricaScacchiera(), import('../testi/scacchiera')])
      .then(([monta, { testiScacchiera }]) => {
        if (!attivo || !radice.current) return;
        parole.current = testiScacchiera;
        controllo.current = monta(radice.current, conRichiamo(ultime.current), testiScacchiera[linguaAttiva.value]);
        setPronta(true);
      })
      .catch(() => {
        if (attivo) setErrore(true);
      });
    return () => {
      attivo = false;
      lascia.current?.();
      controllo.current?.distruggi();
      controllo.current = null;
    };
  }, []);

  // A ogni cambio di proprietà (e quando la scacchiera diventa pronta) la aggiorno, fuori dal render. Subito dopo il
  // disegno e non al fotogramma dopo: un tasto premuto appena la pagina dice «tocca a te» non si deve perdere.
  useLayoutEffect(() => {
    if (parole.current) controllo.current?.aggiorna(conRichiamo(ultime.current), parole.current[lingua]);
  });

  return (
    <div ref={radice} class="scacchiera-radice" data-pronta={pronta ? 'si' : 'no'} style={{ width: '100%' }}>
      {!pronta && (
        <div
          role="status"
          style={{ aspectRatio: '1 / 1', width: '100%', maxWidth: `${p.latoMassimo ?? 640}px`, marginInline: 'auto' }}
        >
          {errore ? testo('comune.erroreScacchiera') : ''}
        </div>
      )}
    </div>
  );
}
