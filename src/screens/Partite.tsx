// Partite (DESIGN_V3 4.23, SPEC_ANALISI 1): le partite salvate (`#/partite`) e l'importazione (`#/partite/importa`).
import { useSotto } from './personalizza/Voci';
import { Elenco } from './partite/Elenco';
import { Importa } from './partite/Importa';
import './partite/partite.css';

export function Partite() {
  return useSotto() === 'importa' ? <Importa /> : <Elenco />;
}
