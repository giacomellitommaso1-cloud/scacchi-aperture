# SPEC — Puzzle con punteggio, di tutti i tipi (versione 2)

Richiesta dell'utente (2026-12-28): «i problemi non devono essere solo sulle aperture, devono essere alla chess.com, con un punteggio scalabile, con posizioni varie di tutti i tipi». Dettagli scelti dal director, **DA RIVEDERE**.

## 1. Raccolta generale
- Fonte: archivio puzzle di Lichess (CC0), stesso filtro di qualità di SPEC 3.11.
- Selezione deterministica, senza legami con le aperture: per ogni fascia di 100 punti da 400 a 2900, fino a **2.000** puzzle, bilanciati per tema (tattica, matti, finali, difesa, posizionali: tutti i temi dell'archivio), fase di gioco e colore. Dove l'archivio non basta si prende ciò che c'è e si riporta il numero. Mai puzzle doppi.
- File `public/data/puzzles/g-<rating>.json.gz`, uno per fascia (<= 400 KB), voce `general` nell'indice con conteggi per fascia e per tema. Obiettivo <= 5 MB in tutto. Le raccolte per apertura e per tema restano.

## 2. Punteggio personale
- **Glicko-2** (algoritmo pubblico di Glickman, registrare la fonte): partenza 1000, incertezza 200 (era 350: il primo errore toglieva 276 punti, scoraggiante), volatilità 0,06; ogni puzzle vale come una partita contro il suo rating. Risolto = tutte le mosse giuste al primo tentativo senza aiuto; altrimenti sbagliato. Conta solo il primo tentativo di ciascun puzzle. Finché l'incertezza è sopra 110 si mostra «provvisorio».
- Il punteggio è interno all'app: si dice che non equivale al rating delle partite né a quello di altri siti.
- Si salva con ogni tentativo il punteggio dopo la risposta; i tentativi v1 restano nella storia ma non danno punteggio.

## 3. Scelta del prossimo puzzle
Rating vicino al mio (finestra ±100, che si allarga con l'incertezza e se mancano puzzle), mai già visto finché ce ne sono, temi alternati (mai tre volte di fila lo stesso tema principale). Deterministica con seme.

## 4. Schermata Puzzle
Primario: **«Risolvi»**, puzzle con punteggio, tutti i tipi mescolati; il tema non si rivela prima della soluzione. Punteggio grande, variazione dopo ogni risposta (+8 / −6), grafico semplice. Sotto, senza punteggio: «Scegli un tema», «Dalle mie aperture», «Rivedi i puzzle sbagliati». Niente classifiche, niente avanzamento automatico: dopo ogni puzzle un «Avanti» scelto dall'utente.
