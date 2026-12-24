// Elenco delle mosse di una linea dalla posizione iniziale (DESIGN 4.10): su PC e tablet tabella «numero · bianco · nero»,
// su telefono fila orizzontale di chip con «1.» davanti a ogni coppia. Le mosse arrivano dai dati (SAN).
import { useEffect, useRef, useState } from 'preact/hooks';
import { Chip } from './Componenti';
import { MossaSan } from './MossaSan';
import { etichettaMosse, type Notazione } from './notazione';
import { TELEFONO_ORIZZONTALE } from './orizzontale';

interface Props {
  /** Mosse in SAN, a partire dalla prima del Bianco. */
  mosse: readonly string[];
  notazione: Notazione;
  /** Indice della mossa corrente (quella mostrata sulla scacchiera). */
  corrente: number;
  onScegli: (indice: number) => void;
  /** `auto`: chip sotto i 600 px, tabella oltre; gli altri valori la forzano (galleria). */
  forma?: 'auto' | 'tabella' | 'fila';
}

// Telefono, anche in orizzontale.
const QUERY = `(max-width: 599px), ${TELEFONO_ORIZZONTALE}`;

export function ElencoMosse({ mosse, notazione, corrente, onScegli, forma = 'auto' }: Props) {
  const [stretto, setStretto] = useState(() => typeof window.matchMedia === 'function' && window.matchMedia(QUERY).matches);
  const fila = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(QUERY);
    const aggiorna = () => setStretto(mq.matches);
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  const chip = forma === 'fila' || (forma === 'auto' && stretto);

  // La mossa corrente resta in vista nella fila (si scorre solo la fila, non la pagina).
  useEffect(() => {
    const f = fila.current;
    const el = f?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!f || !el) return;
    const dentro = el.getBoundingClientRect();
    const bordo = f.getBoundingClientRect();
    if (dentro.right > bordo.right) f.scrollLeft += dentro.right - bordo.right;
    else if (dentro.left < bordo.left) f.scrollLeft -= bordo.left - dentro.left;
  }, [corrente, chip, mosse]);

  const coppie = Array.from({ length: Math.ceil(mosse.length / 2) }, (_, i) => i);

  if (chip) {
    return (
      <ol class="mosse-fila" ref={fila} aria-label="Mosse">
        {coppie.map((n) => (
          <li key={n} class="mosse-coppia">
            <span class="mosse-numero">{n + 1}.</span>
            {[2 * n, 2 * n + 1].map((i) => mosse[i] !== undefined && (
              <Chip key={i} selezionato={i === corrente} onClick={() => onScegli(i)} etichetta={etichettaMosse([mosse[i]!], notazione)}>
                <MossaSan san={mosse[i]!} notazione={notazione} />
              </Chip>
            ))}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <table class="mosse-tabella">
      <caption class="solo-lettori">Mosse</caption>
      <colgroup><col class="mosse-col-numero" /><col /><col /></colgroup>
      <thead class="solo-lettori">
        <tr><th scope="col">Numero</th><th scope="col">Bianco</th><th scope="col">Nero</th></tr>
      </thead>
      <tbody>
        {coppie.map((n) => (
          <tr key={n}>
            <th scope="row" class="mosse-numero">{n + 1}.</th>
            {[2 * n, 2 * n + 1].map((i) => (
              <td key={i}>
                {mosse[i] !== undefined && (
                  <button
                    type="button"
                    class="mosse-cella"
                    aria-current={i === corrente ? 'step' : undefined}
                    aria-label={etichettaMosse([mosse[i]!], notazione)}
                    onClick={() => onScegli(i)}
                  >
                    <MossaSan san={mosse[i]!} notazione={notazione} />
                  </button>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
