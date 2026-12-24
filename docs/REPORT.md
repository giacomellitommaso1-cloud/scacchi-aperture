# Riepilogo per l'utente

Lo scrive il director alla fine di ogni versione, con linguaggio semplice: cosa c'è nell'app, come provarla, decisioni DA RIVEDERE, limiti noti e fonti dei dati usati.

## Fonti dei dati (dicembre 2026)
Stato: repertori, spiegazioni e confutazioni pubblicati per i livelli 1 e 2; statistiche di Esplora per tutti e 5 i livelli. Date e parametri esatti di ogni fonte: `public/data/sources.json`.
- Aperture e nomi: `lichess-org/chess-openings` (CC0), commit `48a8c0e`.
- Mosse giocate per fascia: Opening Explorer di Lichess, partite blitz, rapid e classical, finestra fissata in `src/core/params.ts`.
- Valutazioni: archivio delle valutazioni di Lichess e cloud eval; dove mancano, Stockfish 19 eseguito dal team con nodi fissi. Profondità minima 18, registrata per ogni posizione.
- Piani: database dei Maestri dell'explorer di Lichess.
- Puzzle: archivio puzzle di Lichess (pubblico dominio).
- Riepiloghi con conteggi: `reports/data/`.
