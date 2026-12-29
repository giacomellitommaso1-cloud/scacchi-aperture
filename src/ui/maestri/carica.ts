import type { Disegno, IdMaestro } from './tipi';

/** Un pezzo di codice per maestro: si scarica solo quello scelto (SPEC_HUB 3.3). */
const CARICATORI: Record<IdMaestro, () => Promise<Disegno>> = {
  ada: () => import('./ada'),
  bruno: () => import('./bruno'),
  tasso: () => import('./tasso'),
};

export const caricaMaestro = (chi: IdMaestro): Promise<Disegno> => CARICATORI[chi]();
