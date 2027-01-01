// «Disegna» (H37): il modo di fare frecce e caselle col dito, dove non c'è il tasto destro. Solo su dispositivi a tocco.
// Lo stato vive nella schermata che lo usa: uscendo si spegne da sé.
import { useEffect, useState } from 'preact/hooks';
import { testo } from '../testi';
import { Pulsante } from './Componenti';
import { Icona } from './Icona';
import './disegna.css';

const TOCCO = '(any-pointer: coarse)';

/**
 * `proprieta` va sulla `Scacchiera`, `pulsante` nella barra in alto, `barra` vicino alla scacchiera (non sopra: compare
 * solo a disegno acceso, con «Cancella i segni», e non deve spostarla). Che il disegno è acceso lo dice il pulsante premuto;
 * la frase intera è per il lettore di schermo. `spegni` serve a chi passa a un esercizio sulla stessa scacchiera.
 */
export function useDisegna() {
  const [tocco, setTocco] = useState(() => window.matchMedia(TOCCO).matches);
  // `null`: mai usato, niente da annunciare.
  const [acceso, setAcceso] = useState<boolean | null>(null);
  const [cancella, setCancella] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia(TOCCO);
    const aggiorna = () => setTocco(mq.matches);
    aggiorna();
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  const attivo = tocco && acceso === true;
  return {
    proprieta: { modoDisegna: attivo, cancellaSegni: cancella },
    attivo,
    spegni: () => setAcceso((a) => (a === null ? null : false)),
    pulsante: tocco ? (
      <button
        type="button" class="pulsante-icona disegna-pulsante" aria-pressed={attivo} aria-label={testo('disegna.attiva')}
        title={testo('disegna.attiva')} onClick={() => setAcceso(!attivo)} data-testid="disegna"
      >
        <Icona nome="disegna" />
      </button>
    ) : null,
    barra: tocco ? (
      <div class={attivo ? 'disegna-barra' : 'solo-lettori'}>
        <p role="status" class="solo-lettori" data-testid="disegna-stato">{acceso === null ? '' : testo(attivo ? 'disegna.accesa' : 'disegna.spenta')}</p>
        {attivo && <Pulsante variante="secondario" onClick={() => setCancella((n) => n + 1)} data-testid="disegna-cancella">{testo('disegna.cancella')}</Pulsante>}
      </div>
    ) : null,
  };
}
