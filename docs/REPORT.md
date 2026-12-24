# Riepilogo per l'utente

Lo scrive il director alla fine di ogni versione, con linguaggio semplice: cosa c'è nell'app, come provarla, decisioni DA RIVEDERE, limiti noti e fonti dei dati usati.

## Fonti dei dati (dicembre 2026)
Stato: repertori, spiegazioni e confutazioni pubblicati per tutti e 5 i livelli (V1-025). Date e parametri esatti di ogni fonte: `public/data/sources.json`.
- Aperture e nomi: `lichess-org/chess-openings` (CC0), commit `48a8c0e`, preso il 2026-12-18.
- Mosse giocate per fascia: Opening Explorer di Lichess, partite rapid e classical, da 2025-12 a 2026-11; fasce 0 / 1000-1200 / 1400-1600 / 1800-2000 / 2200-2500; scaricate dal 2026-12-18.
- Valutazioni: archivio delle valutazioni di Lichess (versione del 2026-12-02) e cloud eval; dove mancano, Stockfish 19.0.2 eseguito dal team (2.000.000 di nodi, 1.000.000 per gli errori). Profondità minima 18, registrata per ogni posizione.
- Piani: database dei Maestri dell'explorer di Lichess, tutto l'archivio, preso tra il 2026-12-22 e il 2026-12-24.
- Puzzle: archivio puzzle di Lichess del 2026-12-01 (pubblico dominio).
- Riepiloghi con conteggi: `reports/data/`.
