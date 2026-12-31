import type { Impostazioni } from '../../app/impostazioni';

export interface PropsPagina {
  i: Impostazioni;
  salva: (patch: Partial<Impostazioni>) => void;
  /** L'ultimo salvataggio non è riuscito. */
  fallito: boolean;
}
