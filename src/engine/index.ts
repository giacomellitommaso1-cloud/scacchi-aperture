// Motore nel browser (V1-028). Importa solo `core` (SPEC 2).
export { creaMotore, FILE_MOTORE, SRC_MOTORE } from './motore';
export type { EsitoAnalisi, LavoratoreUci, Motore, MotivoNonDisponibile, OpzioniAnalisi, OpzioniMotore, VarianteMotore } from './motore';
export { daInfo, leggiInfo, normalizzaPv, ultimaLinea } from './uci';
export type { InfoMotore } from './uci';
export { ambienteBrowser, creaGestoreMotoreCompleto, creaMotoreAutomatico, formattaMb, MESSAGGI_ERRORE, MESSAGGI_NON_DISPONIBILE } from './completo';
export type {
  AmbienteMotore, ArchivioMotore, DatiMotoreCompleto, EsitoDownload, ErroreDownload, GestoreMotoreCompleto, Manifest,
  MotivoNonDisponibileCompleto, OpzioniMotoreAutomatico, StatoMotoreCompleto, StatoPersistito,
} from './completo';
