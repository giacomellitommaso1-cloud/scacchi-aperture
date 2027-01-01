// «Crediti e licenze» (DESIGN 3.11): l'unico punto dell'app in cui compaiono le fonti dei dati e le librerie.
// Il contenuto viene da `data/manual/crediti.json`, controllato da `npm run validate` (V12).
import crediti from '../../data/manual/crediti.json';
import { Icona } from '../ui/Icona';

interface Voce {
  id?: string;
  nome: string;
  uso?: string;
  licenza: string;
  link: string;
}
interface DatiCrediti {
  progetto: Voce;
  fonti: Voce[];
  librerie: Voce[];
}
const DATI = crediti as unknown as DatiCrediti;
/** Fonti di contenuti non pubblicati (schermate rimandate, vedi `vite.config.ts`): restano nel file, non in pagina. */
const NON_PUBBLICATE = new Set(['lichess-broadcast']);

function Elenco({ titolo, voci }: { titolo: string; voci: Voce[] }) {
  return (
    <section class="impo-gruppo" aria-labelledby={`cr-${titolo}`}>
      <h2 class="impo-titolo-sezione" id={`cr-${titolo}`}>{titolo}</h2>
      <ul class="crediti-elenco">
        {voci.map((v) => (
          <li key={v.id ?? v.nome} class="scheda crediti-voce">
            <h3 class="scheda-titolo">{v.nome}</h3>
            {v.uso && <p class="scheda-desc">{v.uso}</p>}
            <p class="crediti-licenza"><span class="crediti-etichetta">Licenza: </span>{v.licenza}</p>
            <a class="crediti-link" href={v.link} target="_blank" rel="noopener noreferrer">{v.link.replace(/^https:\/\//, '')}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Crediti() {
  const p = DATI.progetto;
  return (
    <>
      <a class="pulsante pulsante-testuale impo-indietro" href="#/impostazioni"><Icona nome="freccia" dimensione={20} />Impostazioni</a>
      <h1 id="titolo-pagina" tabIndex={-1}>Crediti e licenze</h1>
      <div class="impo-colonna">
        <section class="scheda" aria-label="Il progetto">
          <h2 class="scheda-titolo">{p.nome}</h2>
          <p class="crediti-licenza"><span class="crediti-etichetta">Licenza: </span>{p.licenza}</p>
          <a class="crediti-link" href={p.link} target="_blank" rel="noopener noreferrer">{p.link.replace(/^https:\/\//, '')}</a>
        </section>
        <Elenco titolo="Dati" voci={DATI.fonti.filter((v) => !NON_PUBBLICATE.has(v.id ?? ''))} />
        <Elenco titolo="Librerie e materiali" voci={DATI.librerie} />
      </div>
    </>
  );
}
