// Costanti condivise da vite.config.ts, scripts/build-size.mjs e dai test di budget.
// Cambiare qui, non nei singoli file.

// Sottocartella di GitHub Pages (docs/SPEC.md sezione 6): deve coincidere con l'URL pubblico.
export const BASE = '/scacchi-aperture/';

// Nome del pezzo JS che contiene la scacchiera (Chessground + chess.js).
// Vite lo scrive come assets/board-[hash].js grazie a codeSplitting in vite.config.ts.
export const BOARD_CHUNK = 'board';

// Motore completo (V1-063, SPEC 3.10.5): il wasm di Stockfish (99 MB) si divide in pezzi compressi con gzip,
// così il download si può riprendere e nessun file si avvicina ai limiti per file di GitHub.
export const ENGINE_FULL_PIECE_BYTES = 20_000_000;
