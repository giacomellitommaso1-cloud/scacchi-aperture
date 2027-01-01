// Le parole della scacchiera (visibili e per chi legge lo schermo), nelle due lingue. Come `descrivi.ts` stanno fuori da
// `it.ts`: arrivano con il codice della scacchiera e non pesano sul primo caricamento. `src/board` le riceve, non le importa.
import type { TestiScacchiera, TipoSegno } from '../board';
import type { Lingua } from '.';

const ELENCO = (x: string[]): string => x.join(', ');

const SEGNI_IT: Record<TipoSegno, string> = { giusta: 'verde piena', errore: 'rossa tratteggiata', alternativa: 'blu puntinata', maestro: 'rossa del maestro' };
const LATO_IT = { bianco: 'bianco', nero: 'nero' };

const it: TestiScacchiera = {
  pezzi: { K: 'Re', Q: 'Donna', R: 'Torre', B: 'Alfiere', N: 'Cavallo', P: 'Pedone' },
  arroccoCorto: 'Arrocco corto',
  arroccoLungo: 'Arrocco lungo',
  vaIn: (pezzo, casa) => `${pezzo} in ${casa}`,
  prende: (pezzo, casa) => `${pezzo} prende in ${casa}`,
  promosso: (pezzo) => `, promosso a ${pezzo.toLowerCase()}`,
  scacco: '. Scacco',
  matto: '. Scacco matto',
  daA: (da, a) => `da ${da} a ${a}`,
  casaVuota: (casa) => `${casa}, vuota`,
  casaPiena: (casa, pezzo, bianco) => `${casa}, ${pezzo.toLowerCase()} ${bianco ? 'bianco' : 'nero'}`,
  elencoSegni: 'Frecce e cerchi sulla scacchiera',
  freccia: (tipo, mossa) => `Freccia ${SEGNI_IT[tipo]}: ${mossa}`,
  cerchio: (tipo, casa) => `Cerchio ${SEGNI_IT[tipo]}: ${casa}`,
  caselle: 'Caselle',
  etichetta: (o) => `Scacchiera, ${LATO_IT[o]} in basso`,
  sceltaPromozione: 'Scegli il pezzo per la promozione',
  selezionato: (casa, mosse) => `${casa} selezionato. Mosse possibili: ${ELENCO(mosse)}.`,
  nessunaMossa: (casa) => `${casa}: nessuna mossa possibile.`,
  selezioneAnnullata: 'Selezione annullata.',
  nonPossibile: 'Non è una mossa possibile.',
  campoMossa: 'Scrivi una mossa, per esempio e2e4',
  campoEsempio: 'es. e2e4 o Nf3',
  gioca: 'Gioca',
  scriviMossa: 'Scrivi una mossa, per esempio e2e4.',
  toccaA: (lato) => `Tocca al ${LATO_IT[lato]}.`,
  mossaIllegale: 'Mossa non legale in questa posizione.',
};

const SEGNI_EN: Record<TipoSegno, string> = { giusta: 'Solid green', errore: 'Dashed red', alternativa: 'Dotted blue', maestro: "Coach's red" };
const LATO_EN = { bianco: 'White', nero: 'Black' };

const en: TestiScacchiera = {
  pezzi: { K: 'King', Q: 'Queen', R: 'Rook', B: 'Bishop', N: 'Knight', P: 'Pawn' },
  arroccoCorto: 'Castles kingside',
  arroccoLungo: 'Castles queenside',
  vaIn: (pezzo, casa) => `${pezzo} to ${casa}`,
  prende: (pezzo, casa) => `${pezzo} takes on ${casa}`,
  promosso: (pezzo) => `, promoted to ${pezzo.toLowerCase()}`,
  scacco: '. Check',
  matto: '. Checkmate',
  daA: (da, a) => `from ${da} to ${a}`,
  casaVuota: (casa) => `${casa}, empty`,
  casaPiena: (casa, pezzo, bianco) => `${casa}, ${bianco ? 'white' : 'black'} ${pezzo.toLowerCase()}`,
  elencoSegni: 'Arrows and circles on the board',
  freccia: (tipo, mossa) => `${SEGNI_EN[tipo]} arrow: ${mossa}`,
  cerchio: (tipo, casa) => `${SEGNI_EN[tipo]} circle: ${casa}`,
  caselle: 'Squares',
  etichetta: (o) => `Chessboard, ${LATO_EN[o]} at the bottom`,
  sceltaPromozione: 'Choose the piece to promote to',
  selezionato: (casa, mosse) => `${casa} selected. Possible moves: ${ELENCO(mosse)}.`,
  nessunaMossa: (casa) => `${casa}: no possible moves.`,
  selezioneAnnullata: 'Selection cancelled.',
  nonPossibile: 'That move is not possible.',
  campoMossa: 'Type a move, for example e2e4',
  campoEsempio: 'e.g. e2e4 or Nf3',
  gioca: 'Play',
  scriviMossa: 'Type a move, for example e2e4.',
  toccaA: (lato) => `It is ${LATO_EN[lato]}'s turn.`,
  mossaIllegale: 'That move is not legal in this position.',
};

export const testiScacchiera: Record<Lingua, TestiScacchiera> = { it, en };
