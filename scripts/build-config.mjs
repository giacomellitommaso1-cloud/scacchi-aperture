// Costanti condivise da vite.config.ts, scripts/build-size.mjs e dai test di budget.
// Cambiare qui, non nei singoli file.

// Sottocartella di GitHub Pages (docs/SPEC.md sezione 6): deve coincidere con l'URL pubblico.
export const BASE = '/scacchi-aperture/';

// Nome del pezzo JS che contiene la scacchiera (Chessground + chess.js).
// Vite lo scrive come assets/board-[hash].js grazie a codeSplitting in vite.config.ts.
export const BOARD_CHUNK = 'board';
