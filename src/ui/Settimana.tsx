// Settimana e serie (DESIGN_V3 3.5): giorni della serie e sette caselle. Tutta la riga apre le regole.
import { useId } from 'preact/hooks';
import { testo, type ChiaveTesto } from '../testi';
import { Icona } from './Icona';
import './hub.css';

export type StatoGiorno = 'vale' | 'riposo' | 'vuoto' | 'futuro';

const GIORNI = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'] as const;

/** Una casella: la spunta, la `R` del riposo o niente. `oggi`: bordo spesso, anche se già valido. */
export function CasellaGiorno({ stato, oggi = false }: { stato: StatoGiorno; oggi?: boolean }) {
  return (
    <span class={`casella-giorno casella-${stato}${oggi ? ' casella-oggi' : ''}`}>
      {stato === 'vale' && <Icona nome="spunta" dimensione={16} />}
      {stato === 'riposo' && testo('settimana.R')}
    </span>
  );
}

interface Props {
  /** Giorni della serie; 0 mostra «Comincia oggi». */
  giorni: number;
  /** Da lunedì a domenica. */
  stati: readonly StatoGiorno[];
  /** Indice di oggi in `stati`. */
  oggi: number;
  onRegole: () => void;
}

export function Settimana({ giorni, stati, oggi, onRegole }: Props) {
  const id = useId();
  const iniziali = testo('settimana.iniziali').split(' ');
  const parola = (s: StatoGiorno, i: number) => testo(`settimana.${i === oggi && s === 'vuoto' ? 'inCorso' : s}` as ChiaveTesto);
  return (
    <>
      <button type="button" class="settimana" aria-label={testo('settimana.nome', { n: stati.filter((s) => s === 'vale').length })} aria-describedby={id} onClick={onRegole}>
        <span class="settimana-serie">
          {giorni > 0
            ? <><b>{giorni}</b> <span>{testo('oggi.giorni', { n: giorni })}</span></>
            : <span class="settimana-comincia">{testo('oggi.comincia')}</span>}
        </span>
        <span class="settimana-caselle" aria-hidden="true">
          {stati.map((s, i) => (
            <span key={i} class="settimana-giorno">
              <span class="settimana-iniziale">{iniziali[i]}</span>
              <CasellaGiorno stato={s} oggi={i === oggi} />
            </span>
          ))}
        </span>
      </button>
      <ul class="solo-lettori" id={id}>
        {giorni > 0 && <li>{giorni} {testo('oggi.giorni', { n: giorni })}</li>}
        {stati.map((s, i) => <li key={i}>{testo(`settimana.${GIORNI[i]!}`)}: {parola(s, i)}</li>)}
      </ul>
    </>
  );
}
