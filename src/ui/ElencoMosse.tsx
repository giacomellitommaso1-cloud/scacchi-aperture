// Elenco delle mosse di una linea dalla posizione iniziale (DESIGN 4.10): su PC e tablet tabella «numero · bianco · nero»,
// su telefono fila orizzontale di chip con «1.» davanti a ogni coppia. Le mosse arrivano dai dati (SAN).
import { useEffect, useRef, useState } from 'preact/hooks';
import { testo } from '../testi';
import { Chip } from './Componenti';
import type { Giudizio } from './GraficoPartita';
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
  /** `auto`: chip sotto i 600 px, tabella oltre. `striscia`: la riga di DESIGN_V3 3.10. */
  forma?: 'auto' | 'tabella' | 'fila' | 'striscia';
  /** Striscia e tabella: giudizi per indice di mossa. */
  giudizi?: Readonly<Record<number, Giudizio>>;
  /** Giudizi non ancora certi: il segno è vuoto e si dice «Provvisorio». */
  provvisori?: ReadonlySet<number>;
  /** Solo striscia: mosse da leggere, non da toccare (allenamento). */
  soloLettura?: boolean;
}

const NOMI_GIUDIZI = { '?!': 'analisi.imprecisione', '?': 'analisi.errore', '??': 'analisi.grave' } as const;

// Telefono, anche in orizzontale.
const QUERY = `(max-width: 599px), ${TELEFONO_ORIZZONTALE}`;

export function ElencoMosse({ mosse, notazione, corrente, onScegli, forma = 'auto', giudizi = {}, provvisori, soloLettura = false }: Props) {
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

  // Striscia: la mossa corrente sta al centro.
  const striscia = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const f = striscia.current;
    const el = f?.querySelector<HTMLElement>('[aria-current]');
    if (f && el) f.scrollLeft += el.getBoundingClientRect().left + el.offsetWidth / 2 - (f.getBoundingClientRect().left + f.clientWidth / 2);
  }, [corrente, forma, mosse]);

  const coppie = Array.from({ length: Math.ceil(mosse.length / 2) }, (_, i) => i);
  const segno = (i: number) => {
    const g = giudizi[i];
    if (!g) return null;
    const vuoto = provvisori?.has(i) ?? false;
    return (
      <span class={`striscia-giudizio${g === '?!' ? ' striscia-avviso' : ''}${vuoto ? ' striscia-vuoto' : ''}`}>
        <span aria-hidden="true">{g}</span>
        <span class="solo-lettori">, {testo(NOMI_GIUDIZI[g])}{vuoto && g !== '?!' ? `, ${testo('analisi.provvisorio')}` : ''}</span>
      </span>
    );
  };

  if (forma === 'striscia') {
    return (
      <ol class="striscia" ref={striscia} aria-label={testo('mosse.striscia')} tabIndex={soloLettura ? 0 : undefined}>
        {mosse.map((san, i) => {
          const dentro = (
            <>
              <MossaSan san={san} notazione={notazione} />
              {segno(i)}
            </>
          );
          const ora = i === corrente ? 'step' : undefined;
          return (
            <li key={i}>
              {i % 2 === 0 && <span class="striscia-numero">{i / 2 + 1}.</span>}
              {soloLettura
                ? <span class="striscia-mossa" aria-current={ora}>{dentro}</span>
                : <button type="button" class="striscia-mossa" aria-current={ora} onClick={() => onScegli(i)}>{dentro}</button>}
            </li>
          );
        })}
      </ol>
    );
  }

  if (chip) {
    return (
      <ol class="mosse-fila" ref={fila} aria-label={testo('ui.mosse')}>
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
      <caption class="solo-lettori">{testo('ui.mosse')}</caption>
      <colgroup><col class="mosse-col-numero" /><col /><col /></colgroup>
      <thead class="solo-lettori">
        <tr><th scope="col">{testo('ui.numero')}</th><th scope="col">{testo('colore.bianco')}</th><th scope="col">{testo('colore.nero')}</th></tr>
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
                    aria-label={giudizi[i]
                      ? `${etichettaMosse([mosse[i]!], notazione)}, ${testo(NOMI_GIUDIZI[giudizi[i]!])}${provvisori?.has(i) && giudizi[i] !== '?!' ? `, ${testo('analisi.provvisorio')}` : ''}`
                      : etichettaMosse([mosse[i]!], notazione)}
                    onClick={() => onScegli(i)}
                  >
                    <MossaSan san={mosse[i]!} notazione={notazione} />{segno(i)}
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
