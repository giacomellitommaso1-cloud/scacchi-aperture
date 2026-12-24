# Riepilogo per l'utente — versione 1

Qui trovi che cosa fa l'app, come usarla, che cosa resta da decidere e da dove vengono i dati.

## Dove si trova
- **Indirizzo:** https://giacomellitommaso1-cloud.github.io/scacchi-aperture/
- **Installarla su Android:** apri l'indirizzo con Chrome, menu con i tre puntini, «Installa app». Guida completa in `docs/DEPLOY.md`.
- **Aggiornamenti:** arrivano quando unisci una pull request. Nell'app compare «Nuova versione pronta»: tocca «Aggiorna».
- **Progressi:** restano sul dispositivo. Telefono e PC non si sincronizzano: per spostarli usa il backup nelle Impostazioni.

## Da dove cominciare
1. Scegli il livello: per un rating di circa 1000 va bene il **2**.
2. In **Repertorio** scegli un'apertura con il Bianco e, con il Nero, una contro 1.e4 e una contro 1.d4.
3. Ogni giorno apri **Oggi** e premi «Inizia»: prima i ripassi, poi le posizioni nuove.

## Che cosa c'è
- **Esplora:** tutte le aperture, con ricerca per nome italiano, inglese o codice ECO; per ogni posizione le mosse più giocate alla tua fascia, la valutazione e la spiegazione.
- **Repertorio:** 5 livelli, ognuno con 6 proposte (2 con il Bianco, 2 contro 1.e4, 2 contro 1.d4) e altri repertori tra cui scegliere. Le linee si vedono in un albero e molte mosse si possono cambiare.
- **Allenamento:** ripetizione dilazionata. Quando sbagli vedi la risposta dell'avversario, il perché e la mossa giusta.
- **Spiegazioni:** 331 scritte con cura per le mosse principali; per le altre, automatiche dall'analisi del motore. Sempre in versione base e approfondita.
- **Puzzle:** quasi 23.000, per apertura e difficoltà, con la soluzione spiegata.
- **Corso di fondamenti:** esercizi per tema già attivi. Le lezioni sono pronte ma **nascoste finché non approvi i testi**.
- **Statistiche, backup, tema scuro, uso senza internet** dopo la prima apertura.
- **Motore più forte:** scaricamento facoltativo di circa 79 MB, meglio con il Wi-Fi.

## Che cosa serve da te
1. **Leggere e approvare i testi del corso** in `docs/CORSO_DA_APPROVARE.md`, compresi i nomi italiani delle aperture, i principi e il «Lessico dei giudizi». Finché non lo fai, le lezioni restano nascoste.
2. **Revocare il token di Lichess** (lichess.org, preferenze, token di accesso API): era passato in chat e non serve all'app.

## Decisioni da rivedere
Le abbiamo prese noi per non fermarci. L'elenco completo, con i motivi, è in `docs/DECISIONS.md` (segno **DA RIVEDERE**). Le più importanti per te:
- **Quanto studiare:** 10 posizioni nuove e 100 ripassi al giorno come punto di partenza; si cambia nelle Impostazioni.
- **Partite usate per le frequenze:** solo rapid e classical degli ultimi 12 mesi, perché giochi rapid.
- **Quando una mossa è accettabile:** entro 0,3 pedoni dalla migliore; si cambia in «Avanzate».
- **Che cosa conta come errore:** se la mossa perde poco, l'app dice «Nel repertorio c'è un'altra mossa» invece di «non funziona».
- **Mosse fuori repertorio:** al massimo una deviazione al giorno, per non allungare le sessioni.
- **Schede delle proposte:** niente punteggi a pallini, ma numeri e una riga «Sceglila se…».
- **Testi del coach:** citano una frequenza solo se è vera in tutti i livelli in cui la posizione compare.

## Limiti noti
- **Spiegazioni:** quelle automatiche sono corrette ma a volte povere: dicono che cosa fa la mossa, non sempre perché è importante. Le 331 scritte coprono le proposte dei livelli 1-3 e dieci famiglie ai livelli 2-3, non i livelli 4 e 5.
- **«Obiettivo e piani»:** c'è una scheda per tutte le 22 aperture dei repertori (e delle lezioni), con linea più giocata, case dei cavalli e degli alfieri, spinte di pedone e struttura. Il dato sull'arrocco per ora è «non disponibile» in tutte: in 15 non si può calcolare e nelle altre 7 si basa su meno di 20 partite su 100, troppo poche per presentarlo come regola. Le altre aperture di Esplora non hanno la scheda.
- **Nessun «sistema» per il Bianco:** avevi chiesto anche un'apertura a «sistema», per esempio il Londra. Scegliendo sempre le mosse migliori secondo il motore, nessuna apertura del Bianco ripete abbastanza spesso lo stesso schema: l'app lo dice invece di mettere un'etichetta falsa. Il Londra accelerato si può scegliere ai livelli 1, 2 e 3. Per i livelli 4 e 5 non c'è.
- **Tempi di pubblicazione:** dopo che unisci una pull request, i controlli possono durare circa un'ora prima che la nuova versione vada online.
- **Livello 5:** le partite sono molte meno, quindi più posizioni non hanno statistiche. In quei casi l'app lo dice.
- **Che cosa abbiamo provato:** l'app è stata provata con un browser automatico che imita telefono, tablet e PC, non su un telefono Android vero. La prova più importante è la tua.
- **iPhone:** non è stato provato.

## Fonti dei dati (dicembre 2026)
Stato: repertori, spiegazioni e confutazioni pubblicati per tutti e 5 i livelli (V1-025). Date e parametri esatti di ogni fonte: `public/data/sources.json`.
- Aperture e nomi: `lichess-org/chess-openings` (CC0), commit `48a8c0e`, preso il 2026-12-18.
- Mosse giocate per fascia: Opening Explorer di Lichess, partite rapid e classical, da 2025-12 a 2026-11; fasce 0 / 1000-1200 / 1400-1600 / 1800-2000 / 2200-2500; scaricate dal 2026-12-18.
- Valutazioni: archivio delle valutazioni di Lichess (versione del 2026-12-02) e cloud eval; dove mancano, Stockfish 19.0.2 eseguito dal team (2.000.000 di nodi, 1.000.000 per gli errori). Profondità minima 18, registrata per ogni posizione.
- Piani: database dei Maestri dell'explorer di Lichess, tutto l'archivio, preso tra il 2026-12-22 e il 2026-12-24.
- Puzzle: archivio puzzle di Lichess del 2026-12-01 (pubblico dominio).
- Riepiloghi con conteggi: `reports/data/`.
