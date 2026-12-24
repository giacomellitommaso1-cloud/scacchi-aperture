// Punto d'ingresso del modulo `board`. NON importa Chessground né chess.js in modo statico:
// la scacchiera vera si carica con `import()` (pezzo `board-*.js`), così il primo caricamento resta leggero.
import type { ControlloScacchiera, ProprietaScacchiera } from './tipi';

export type {
  CerchioScacchiera,
  ControlloScacchiera,
  EsitoLinea,
  FrecciaScacchiera,
  LineaScacchiera,
  ProprietaScacchiera,
  StileScacchiera,
  TipoSegno,
  TipoSuono,
} from './tipi';
export type { MossaUtente, Orientamento, PezzoPromozione } from './logica';

type Monta = (contenitore: HTMLElement, proprieta: ProprietaScacchiera) => ControlloScacchiera;

let caricamento: Promise<Monta> | null = null;

/** Scarica il codice della scacchiera (una sola volta). Si può chiamare in anticipo per scaldare la cache. */
export function caricaScacchiera(): Promise<Monta> {
  caricamento ??= import('./scacchiera').then(
    (m) => m.montaScacchiera,
    (e) => {
      caricamento = null;
      throw e;
    },
  );
  return caricamento;
}
