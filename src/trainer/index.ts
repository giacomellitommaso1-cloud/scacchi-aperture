// Allenamento (V1-032, V1-033). La schermata usa: `dati()` per gli alberi, `preparaPiano` per la coda, `creaSessione` per giocare,
// `sessione.uscita()` per l'avversario fuori repertorio; Oggi e Statistiche usano `calcolaStatistiche`.
export { calcolaConfutazione, SPIEGAZIONE_NON_DISPONIBILE } from './confutazione';
export type { Confutazione } from './confutazione';
export { creaFuoriRepertorio, principiDellaPosizione, scegliUscita } from './fuori';
export type { FuoriRepertorio, OpzioniFuori, PrincipioCalcolato, StatoFuori, Suggerimento } from './fuori';
export { calcolaStatistiche } from './statistiche';
export type { ErroreFrequente, GiornoGrafico, OpzioniStatistiche, Statistiche } from './statistiche';
export { fenDopo, idScheda, indicizza } from './indice';
export type { Indice, PosizioneRepertorio } from './indice';
export { allineaSchede, MESSAGGIO_SOLO_RIPASSI, pianoImpara, pianoMirato, preparaPiano } from './piano';
export { calcolaMappaErrori, daAllenare } from './mappa-errori';
export type { AperturaMappa, MappaErrori, OpzioniMappa, PeriodoMappa, PosizioneMappa } from './mappa-errori';
export type { Modo, OggiPreparato, OpzioniPiano, TappaPiano } from './piano';
export { nomiLinee } from './nomi';
export type { NomeLinea } from './nomi';
export { calcolaProposta, creaProvaIniziale, programmaDaMinuti } from './partenza';
export type { DomandaProva, EsitoProva, ProvaIniziale, PuntoProva } from './partenza';
export { creaLaSoGia } from './la-so-gia';
export type { DomandaLaSo, LaSoGia } from './la-so-gia';
export { creaSessione } from './sessione';
export type {
  ErroreSessione, Momento, OpzioniSessione, Passo, Sezione, Progresso, Riepilogo, SessioneAllenamento, SpiegazioneMossa, StatoSessione,
} from './sessione';
