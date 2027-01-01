// Parole di comodo per le prove della scacchiera: `board` non può importare `testi`, e le prove dei gesti non le leggono.
import type { TestiScacchiera } from './tipi';

const nome = (): string => 'x';
export const TESTI_FINTI: TestiScacchiera = {
  pezzi: { K: 'K', Q: 'Q', R: 'R', B: 'B', N: 'N', P: 'P' },
  arroccoCorto: 'x', arroccoLungo: 'x', vaIn: nome, prende: nome, promosso: nome, scacco: 'x', matto: 'x', daA: nome,
  casaVuota: nome, casaPiena: nome, elencoSegni: 'x', freccia: nome, cerchio: nome, caselle: 'x', etichetta: nome,
  sceltaPromozione: 'x', selezionato: nome, nessunaMossa: nome, selezioneAnnullata: 'x', nonPossibile: 'x',
  campoMossa: 'x', campoEsempio: 'x', gioca: 'x', scriviMossa: 'x', toccaA: nome, mossaIllegale: 'x',
};
