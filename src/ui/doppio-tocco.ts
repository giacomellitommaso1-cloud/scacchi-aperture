// Protezione dal doppio tocco: dopo un tocco che fa comparire comandi nuovi, il tocco seguente non vale finché non sono
// disegnati e per un attimo ancora. Si confronta l'istante del tocco (`event.timeStamp`), non quello in cui lo si gestisce:
// su un dispositivo lento il disegno può durare più della protezione e il secondo tocco arriva in coda.
import { useLayoutEffect, useRef, useState } from 'preact/hooks';

export interface DoppioTocco {
  /** Da chiamare insieme al cambio di stato che fa comparire i comandi nuovi. */
  blocca: () => void;
  /** Vero se il tocco è avvenuto prima della fine della protezione (senza evento: adesso). */
  troppoPresto: (e?: Event) => boolean;
}

export function useDoppioTocco(ms: number, { alMontaggio = false, poi }: { alMontaggio?: boolean; poi?: () => void } = {}): DoppioTocco {
  const fino = useRef(alMontaggio ? Infinity : -Infinity);
  const blocco = useRef(alMontaggio ? 1 : 0);
  const [giro, setGiro] = useState(blocco.current);
  const poiRef = useRef(poi);
  poiRef.current = poi;
  useLayoutEffect(() => {
    if (giro === 0) return;
    const mio = blocco.current;
    // Un fotogramma e poi un compito in coda: a quel punto le novità sono sullo schermo.
    requestAnimationFrame(() => setTimeout(() => {
      if (mio !== blocco.current) return;
      fino.current = performance.now() + ms;
      poiRef.current?.();
    }, 0));
  }, [giro]);
  return {
    blocca: () => { fino.current = Infinity; setGiro(++blocco.current); },
    troppoPresto: (e) => (e?.timeStamp ?? performance.now()) < fino.current,
  };
}
