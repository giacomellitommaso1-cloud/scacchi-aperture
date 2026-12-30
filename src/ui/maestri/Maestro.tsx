import { useEffect, useState } from 'preact/hooks';
import { caricaMaestro } from './carica';
import type { Disegno, Espressione, IdMaestro } from './tipi';
import '../hub.css';

interface Props {
  chi: IdMaestro;
  espressione: Espressione;
  /** Lato in px (DESIGN_V3 3.8: 64 accanto a una frase, 132 da solo, 96 nelle scelte). */
  lato?: number;
  /** Solo la testa (predefinito) o il busto intero. */
  testa?: boolean;
  /** Testo per chi non vede; senza, il disegno è solo decorativo. */
  nome?: string;
}

export function Maestro({ chi, espressione, lato = 64, testa = true, nome }: Props) {
  const [caricato, setCaricato] = useState<{ chi: IdMaestro; d: Disegno }>();
  useEffect(() => {
    let vivo = true;
    // Senza il disegno resta il riquadro vuoto (la frase accanto si legge comunque) e al ritorno della rete si riprova.
    // Se il browser ricorda il fallimento, il disegno torna alla prossima apertura dell'app.
    const prova = () => {
      caricaMaestro(chi).then(
        (d) => { if (vivo) setCaricato({ chi, d }); },
        () => { if (vivo) window.addEventListener('online', prova, { once: true }); },
      );
    };
    prova();
    return () => {
      vivo = false;
      window.removeEventListener('online', prova);
    };
  }, [chi]);
  const d = caricato?.chi === chi ? caricato.d : undefined;
  return (
    <svg
      class={`maestro-volto maestro-volto-${chi}`}
      width={lato}
      height={lato}
      viewBox={d && testa ? d.TESTA : '0 0 200 200'}
      role={nome ? 'img' : undefined}
      aria-label={nome}
      aria-hidden={nome ? undefined : 'true'}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: d ? d.disegno(espressione) : '' }}
    />
  );
}
