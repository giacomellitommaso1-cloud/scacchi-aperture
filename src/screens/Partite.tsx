// Partite (DESIGN_V3 4.23, SPEC_ANALISI 1): le partite salvate (`#/partite`) e l'importazione (`#/partite/importa`).
import { useSotto } from './personalizza/Voci';
import { useMedia } from './usa-media';
import { Elenco } from './partite/Elenco';
import { Importa } from './partite/Importa';
import './partite/partite.css';

/** Come `partite.css`: da qui l'importazione sta a sinistra e l'elenco a destra (DESIGN_V3 4.23). */
const PC = '(min-width: 1024px) and (min-height: 501px)';

export function Partite() {
  const sotto = useSotto();
  const pc = useMedia(PC);
  return sotto === 'importa' ? <Importa /> : <Elenco pc={pc} />;
}
