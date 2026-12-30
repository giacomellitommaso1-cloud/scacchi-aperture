# Scheda dei fatti: Indian Defense (Nero, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b5-indian-defense-d2d4` (classica-tattica), albero `b5-indian-defense-d2d4`
- Metriche: solidità 4 cp, popolarità 49.8%, posizioni da imparare 103, copertura alla mossa 5 16.4%, S 0.18, T 0.00
- Pro: Scelta più comune: i giocatori da 2200 in su fanno queste mosse di partenza con una frequenza del 50%, contro una del 31% per «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b5-indian-defense-d2d4","type":"metrica","value":0.49778935503898775} [2] {"metric":"popularity","treeId":"b5-queen-s-pawn-game-d2d4","type":"metrica","value":0.3149429337182792}

## Obiettivo e piani

- Linea più giocata dai Maestri: c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6 Bh4 O-O e3 b6
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 14%, c7c5 6%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nf3 39%, Bianco Nc3 35%, Nero Bb4 13%, Nero Bg7 12%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:c2c4 e7e6 g1f3 d7d5 b1c3 f8e7 c1g5 h7h6 g5h4 e8g8 e2e3 b7b6]]. Qui le due parti sono in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:c2c4 e7e6 g1f3 d7d5 b1c3 f8e7 c1g5 h7h6 g5h4 e8g8 e2e3 b7b6]]. Qui le due parti sono in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l5`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:52.458Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l5`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:52.458Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 1943189 partite; vince il Bianco 47.5%, patta 9.4%, vince il Nero 43.1%
- Mosse più giocate: e4 53.0%, d4 30.1%, Nf3 7.1%, c4 5.9%, b3 1.1%
- Avversario: **d4** (30.1%, 584671 partite, solida)
  - Base (mossa): Il Bianco apre al centro: il pedone in d4 lo occupa e tiene d'occhio la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il pedone in d4 occupa subito una casa del centro [[f:1]]. Da lì controlla e5 [[f:2]]. Il Nero risponde più spesso con [[l:Q:d7d5]], più di una volta su due [[f:4]]. Un'altra strada è [[l:Q:g8f6]], che sviluppa il cavallo e tiene d'occhio il centro [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 584671 partite; vince il Bianco 47.6%, patta 9.7%, vince il Nero 42.7%
- Mosse più giocate: Nf6 49.8%, d5 31.5%, e6 4.8%, f5 2.5%, g6 2.4%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il Nero sviluppa subito il cavallo: da f6 sorveglia le case d5 ed e4, al centro [[f:1]][[f:2]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]].
  - Approfondita: Il cavallo esce in f6 e controlla d5 ed e4, due delle quattro case centrali [[f:1]][[f:2]]. Il Bianco può rispondere con [[l:Q:c1f4]], che sviluppa l'alfiere [[f:4]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:d7d5]]: un bel pedone al centro [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"057e31846b","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [5] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 2: 1. d4 Nf6

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.15: Nf3 e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6
  - +0.12: c4 e6 g3 Bb4+ Nd2 d5 Bg2 O-O Nf3 a5
  - +0.11: Bf4 e6 Nf3 c5 e3 d5 Nbd2 Qb6 Rb1 Bd6
- Fascia: 290874 partite; vince il Bianco 47.3%, patta 9.7%, vince il Nero 43.0%
- Mosse più giocate: c4 53.9%, Nf3 20.8%, Bf4 10.9%, Nc3 7.0%, Bg5 4.2%
- Avversario: **c4** (53.9%, 156646 partite, solida)
  - Base (mossa): Il pedone bianco in c4 controlla la casa d5 [[f:1]]. La tua risposta è [[l:Q:g7g6]], e lasciando g7 apre la strada all'alfiere in f8 [[f:2]].
  - Approfondita: Il pedone in c4 allarga il controllo del Bianco sul centro, puntato su d5 [[f:1]]. La casa c2 si libera e si apre la strada alla donna in d1 [[f:3]]. Se il tuo cavallo in f6 si mette in d5, può essere preso [[f:4]]. La tua mossa è [[l:Q:g7g6]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Nf3** (20.8%, 60645 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 16,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"38b3fb75bc","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.56473812659319,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Bf4** (10.9%, 31749 partite, solida)
  - Base (mossa): Il Bianco fa uscire presto l'alfiere: da f4 controlla la casa e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d5]], che piazza un pedone al centro [[f:3]].
  - Approfondita: L'alfiere si sviluppa in f4 e da lì guarda la casa e5, al centro [[f:1]][[f:2]]. La risposta più frequente del Nero è [[l:Q:g7g6]] [[f:4]]. Nel repertorio si continua invece con [[l:Q:d7d5]]: il pedone occupa d5 e controlla la casa e4 [[f:3]][[f:5]]. Lasciando d7, quel pedone apre anche la strada all'alfiere in c8 e alla donna in d8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":2,"percent":31.38436782822021,"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [6] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Nc3** (7.0%, 20224 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:b1c3]] si gioca nel 14,7% dei casi [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"b1c3","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":14.66709878335572,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":2,"percent":33.315676809156635,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Bg5** (4.2%, 12299 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in g5 [[f:1]]. Questa mossa porta alla posizione chiamata «Attacco Trompowsky» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in g5 [[f:1]]. Questa mossa porta alla posizione chiamata «Attacco Trompowsky» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:c1g5]] si vede nel 4,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f6e4]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 27,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [2] {"openingId":"b2727688da","pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":4.228291287636572,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1g5"} [7] {"level":5,"percent":27.8776539494021,"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 3: 1. d4 Nf6 2. c4

- FEN: `rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: e6 g3 Bb4+ Bd2 Be7 Bg2 O-O Nf3 d5 Qc2
  - +0.24: c6 Nf3 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.32: g6 f3 d6 e4 Bg7 Be3 c5 Nc3 O-O Nge2
  - +0.42: Nc6 Nf3 e6 a3 g6 b4 d6 e3 Bg7 Be2
  - +0.43: d6 Nc3 g6 h3 Bg7 e4 e5 d5 Nbd7 Bd3
- Fascia: 158837 partite; vince il Bianco 47.4%, patta 9.8%, vince il Nero 42.8%
- Mosse più giocate: e6 45.1%, g6 30.0%, c5 12.2%, e5 3.7%, d6 3.4%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): Il tuo pedone in g6 fa un passo piccolo sul lato. La casa g7 si libera per l'alfiere in f8 [[f:1]].
  - Approfondita: Niente scontro immediato al centro: lasciando g7, il pedone libera una casa sulla strada del tuo alfiere [[f:1]]. Prima il posto per l'alfiere, poi il resto. La posizione ha il nome «Indian Defense: West Indian Defense» [[f:2]]. L'analisi guarda anche a [[l:P:e7e6]], e la differenza è minima [[f:3]][[f:4]]. Se il Bianco spinge sul lato con [[l:Q:h2h4]], sappi che è una delle strade possibili [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"02fe1e4433","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"}

## Posizione 4: 1. d4 Nf6 2. Nf3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.11: d5 c4 e6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.20: e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.22: g6 c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3
  - +0.23: c6 c4 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.23: b6 g3 e6 c4 Ba6 b3 d5 Bg2 Nbd7 O-O
- Fascia: 68949 partite; vince il Bianco 46.9%, patta 10.4%, vince il Nero 42.6%
- Mosse più giocate: g6 30.9%, e6 27.2%, d5 24.1%, c5 8.9%, d6 4.4%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 33,1% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 23,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"d6a7b54507","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 5: 1. d4 Nf6 2. Bf4

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: d5 e3 e6 Nf3 c5 c3 Bd6 Bb5+ Nc6 O-O
  - 0.00: e6 e3 d5 Nf3 c5 c3 Bd6 Nbd2 O-O dxc5
  - +0.07: g6 e3 Bg7 c3 O-O Nf3 Nh5 Bg5 d5 Nbd2
- Fascia: 31730 partite; vince il Bianco 46.4%, patta 9.5%, vince il Nero 44.1%
- Mosse più giocate: d5 27.7%, g6 21.3%, e6 18.7%, c5 16.5%, d6 10.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 occupa il centro [[f:1]]. Da lì controlla la casa e4 [[f:2]].
  - Approfondita: Con il pedone in d5 il Nero lascia il suo segno al centro e tiene d'occhio e4 [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 e alla donna [[f:3]]. La risposta che vedrai più spesso è [[l:Q:e2e3]], in più di una partita su due [[f:4]]. Se il Bianco gioca [[l:Q:e2e3]], la tua mossa è [[l:rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:c7c5]]: il pedone in d4 viene subito sfidato [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":2,"percent":58.43445399451574,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 6: 1. d4 Nf6 2. Nc3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.11: d5 Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O h3
  - +0.30: e6 e4 d5 e5 Nfd7 f4 c5 Nf3 Be7 Be3
  - +0.40: g6 e4 d6 Bf4 Bg7 Qd2 c6 Nf3 O-O h4
  - +0.46: d6 e4 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O a4
  - +0.64: c5 d5 d6 e4 e6 Nge2 exd5 Nxd5 Nxd5 Qxd5
- Fascia: 20440 partite; vince il Bianco 48.6%, patta 8.4%, vince il Nero 43.0%
- Mosse più giocate: d5 62.3%, e6 13.6%, g6 12.1%, c5 5.8%, d6 4.1%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. La mossa [[l:P:d7d5]] compare nel 33,3% delle partite tra giocatori da 1000 a 1399 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:c1f4]], compare nel 43,8% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"6038c084a1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":33.259976846289945,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":43.801482541633284,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 7: 1. d4 Nf6 2. Bg5

- FEN: `rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: d5 e3 c5 Bxf6 gxf6 dxc5 Nc6 a3 e6 b4
  - +0.05: g6 Bxf6 exf6 c4 d5 cxd5 Qxd5 Nc3 Qa5 e3
  - +0.07: e6 e4 h6 Bxf6 Qxf6 Nc3 Bb4 Qd3 b6 O-O-O
  - +0.11: c5 d5 Ne4 Bf4 e6 f3 Bd6 Bxd6 Nxd6 e4
  - +0.16: c6 Nf3 d5 e3 Ne4 Bf4 Bf5 Nbd2 e6 Nxe4
- Fascia: 12293 partite; vince il Bianco 48.6%, patta 9.4%, vince il Nero 42.0%
- Mosse più giocate: Ne4 27.9%, d5 25.1%, e6 21.4%, g6 9.9%, c5 9.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g7g6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d7d5]] si gioca nel 25,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g5f6]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 49,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:9]], che lasciando e2 apre la strada all'alfiere in f1 e alla donna in d1 [[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":25.11185227365167,"pos":"rnbqkb1r/pppppppp/5n2/6B1/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":5,"percent":49.67251768404506,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g5f6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [10] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 8: 1. d4 Nf6 2. c4 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.28: h4 c6 Nc3 d5 cxd5 cxd5 Bf4 Bg7 e3 Nc6
  - +0.17: e3 Bg7 Be2 O-O Nf3 b6 O-O Bb7 Nc3 d5
  - +0.17: Nf3 Bg7 Nc3 d5 Qb3 dxc4 Qxc4 O-O e4 a6
  - +0.16: Nc3 d5 Bg5 Ne4 cxd5 Nxg5 h4 Ne4 Nxe4 Qxd5
  - +0.13: h3 Bg7 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
- Fascia: 48015 partite; vince il Bianco 47.7%, patta 9.5%, vince il Nero 42.8%
- Mosse più giocate: Nc3 77.0%, Nf3 12.4%, g3 5.8%, f3 2.8%, h4 1.2%
- Avversario: **Nc3** (77.0%, 36949 partite, solida)
  - Base (mossa): Il cavallo bianco esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d5]], che attacca il pedone in c4 [[f:3]].
  - Approfondita: Un cavallo in campo, puntato sul centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d7d5]]: il pedone in c4 non ha difensori e finisce sotto tiro [[f:7]][[f:3]]. Siamo nella «Difesa Indiana di Re» («King's Indian Defense») [[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:h2h4]], poco davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"1f603578a1","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"}
- Avversario: **Nf3** (12.4%, 5973 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:h2h4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g1f3]] si vede nel 13,4% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'87,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"6bc75ae373","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":13.361637565581033,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **g3** (5.8%, 2786 partite, solida)
  - Base (mossa): La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Fianchetto Variation, Immediate Fianchetto» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Fianchetto Variation, Immediate Fianchetto» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:h2h4]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g2g3]] si gioca nel 5,8% dei casi [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:f8g7]]: la trovi nell'83,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"4f8180167b","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [5] {"a":"h2h4","b":"g2g3","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":5.8023534312194105,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":5,"percent":83.06878306878306,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 9: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 21445 partite; vince il Bianco 46.9%, patta 10.7%, vince il Nero 42.4%
- Mosse più giocate: c4 31.4%, Bf4 18.4%, g3 17.0%, Bg5 9.0%, Nc3 7.7%
- Avversario: **c4** (31.4%, 6738 partite, solida)
  - Base (mossa): Il pedone in c4 tiene d'occhio la casa d5 al centro [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in c4 tiene d'occhio la casa d5 al centro [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c2c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 23,9% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nell'87,1% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"6bc75ae373","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [7] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":23.909637388498055,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [9] {"level":4,"percent":87.05477940749515,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [10] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **Bf4** (18.4%, 3942 partite, solida)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sistema Londra» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sistema Londra» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:e2e3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1f4]] si gioca nel 19,9% dei casi [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'85,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"62361e6616","pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"c1f4","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":19.91023664317505,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":85.07369732198464,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **g3** (17.0%, 3639 partite, solida)
  - Base (mossa): Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Indian Defense: Przepiorka Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Indian Defense: Przepiorka Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g2g3]] si gioca nel 13,7% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f8g7]], che compare nel 91,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"0a15660d2f","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":13.723556326818521,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":4,"percent":91.7255163224517,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Bg5** (9.0%, 1940 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Torre Attack: Fianchetto Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Torre Attack: Fianchetto Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:e2e3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c1g5]] si gioca nel 9% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f8g7]], compare nell'88,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"openingId":"a1380d4380","pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":9.046397761716017,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1g5"} [7] {"level":5,"percent":88.3130081300813,"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **Nc3** (7.7%, 1651 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e2e3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. La mossa [[l:P:b1c3]] compare nel 7,7% delle partite tra giocatori da 2200 in su [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d7d5]], compare nel 49,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1c3","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":7.698764280718116,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":5,"percent":49.10926365795725,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"}
- Avversario: **e3** (7.3%, 1568 partite, solida)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 23,5% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nell'89,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 10: 1. d4 Nf6 2. Bf4 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nd2 c5 e3 e6 Ngf3 Qb6 Rb1 cxd4 exd4 Bd7
  - +0.10: Nf3 c5 e3 e6 Nbd2 Qb6 Rb1 Bd7 dxc5 Bxc5
  - +0.10: e3 e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7
  - 0.00: c3 c5 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: h3 c5 e3 cxd4 exd4 Bf5 Nf3 Nc6 Bb5 Rc8
- Fascia: 19248 partite; vince il Bianco 47.3%, patta 9.9%, vince il Nero 42.8%
- Mosse più giocate: e3 83.1%, Nf3 12.1%, Nc3 2.8%, Nd2 0.7%, c3 0.5%
- Avversario: **e3** (83.1%, 15999 partite, solida)
  - Base (mossa): Il pedone in e3 protegge l'alfiere in f4, che prima non aveva difensori [[f:1]]. Un passo piccolo, ma utile [[f:1]].
  - Approfondita: Con un passo solo il Bianco mette al sicuro un pezzo: da e3 il pedone protegge l'alfiere in f4, rimasto finora scoperto [[f:1]]. Lasciando e2, libera anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Adesso tocca al Nero farsi sentire al centro. Il repertorio risponde con [[l:Q:c7c5]], che sfida il pedone in d4 [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **Nf3** (12.1%, 2338 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:b1d2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 23,6% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e7e6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 25,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"f42777e2b1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":23.617768343813943,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":25.348326703532553,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 11: 1. d4 Nf6 2. Nc3 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O Be2 c6
  - -0.11: Nf3 c5 dxc5 Nc6 e3 e6 Bd3 Bxc5 O-O O-O
  - -0.14: e3 a6 Nf3 e6 Bd3 c5 dxc5 Nbd7 O-O Nxc5
  - -0.15: Bg5 Nbd7 Nf3 e6 e4 h6 Bxf6 Nxf6 Qd3 c6
- Fascia: 20153 partite; vince il Bianco 46.3%, patta 9.4%, vince il Nero 44.4%
- Mosse più giocate: Bf4 69.7%, Bg5 17.3%, e4 8.6%, Nf3 2.6%, f3 0.8%
- Avversario: **Bf4** (69.7%, 14047 partite, solida)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Rapport-Jobava System» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c1f4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 54,6% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:c8f5]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 21,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:e7e6]] [[f:10]], che lasciando e7 apre la strada all'alfiere in f8 [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"abaebadfb1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [7] {"a":"c1f4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":54.61651778126121,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [9] {"level":3,"percent":21.16051317490104,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [11] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Bg5** (17.3%, 3482 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in g5 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in g5 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Richter-Veresov Attack» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:c1f4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. La mossa [[l:P:c1g5]] compare nel 17,3% delle partite tra giocatori da 2200 in su [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:e7e6]], che compare nel 28,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [3] {"openingId":"763caa843f","pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":17.277824641492582,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1g5"} [8] {"level":5,"percent":28.7478944413251,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 12: 1. d4 Nf6 2. Bg5 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e3 c5 Bxf6 gxf6 dxc5 e6 Nf3 Bxc5 Be2 Be7
  - -0.07: Nd2 c5 e3 Qb6 Ngf3 cxd4 exd4 Nc6 Nb3 Bf5
  - -0.10: c3 c5 e3 Qb6 Qc2 h6 dxc5 Qxc5 Bxf6 gxf6
- Fascia: 3817 partite; vince il Bianco 48.0%, patta 9.7%, vince il Nero 42.2%
- Mosse più giocate: Bxf6 49.7%, Nd2 23.2%, e3 18.8%, Nf3 3.3%, Nc3 2.1%
- Avversario: **Bxf6** (49.7%, 1896 partite, solida)
  - Base (mossa): L'alfiere prende il cavallo in f6 e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere prende il cavallo in f6 e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g5f6]] compare nel 49,7% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e7f6]], compare nel 70,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g5f6"} [2] {"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"g5f6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":49.67251768404506,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g5f6"} [6] {"level":5,"percent":70.67510548523207,"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7f6"} [7] {"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"e7f6"}
- Avversario: **Nd2** (23.2%, 884 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da d2 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da d2 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:b1d2]] si gioca nel 23,2% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:e7e6]], che compare nel 24,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1d2","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":23.159549384333246,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"b1d2"} [7] {"level":5,"percent":24.830699774266364,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 13: 1. d4 Nf6 2. c4 g6 3. Nc3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2
  - +0.52: d6 Nf3 Bg7 e4 O-O Be2 e5 O-O Bg4 d5
  - +0.53: Bg7 e4 d6 Be2 O-O Be3 Na6 h3 e5 d5
- Fascia: 38054 partite; vince il Bianco 47.8%, patta 9.4%, vince il Nero 42.7%
- Mosse più giocate: Bg7 67.9%, d5 29.4%, d6 2.1%, c5 0.4%, c6 0.1%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il tuo pedone in d5 attacca il pedone in c4, che non ha difensori [[f:1]]. E intanto occupi la casa d5, in pieno centro [[f:2]].
  - Approfondita: Ecco il colpo al centro: il pedone in d5 punta il pedone in c4, rimasto senza difesa [[f:1]]. Da d5 controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:4]]. Questa è la «Difesa Grünfeld» («Grünfeld Defense») [[f:5]]. L'analisi la mette davanti a [[l:P:d7d6]], di poco [[f:6]][[f:7]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"19be6816ef","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 14: 1. d4 Nf6 2. c4 g6 3. Nf3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.21: Bg7 Nc3 d5 cxd5 Nxd5 h3 O-O e4 Nxc3 bxc3
  - +0.48: c6 h3 Ne4 e3 Bg7 Bd3 d5 Nc3 Bf5 O-O
  - +0.49: d6 Nc3 Bg7 e4 O-O Be2 e5 O-O exd4 Nxd4
- Fascia: 13834 partite; vince il Bianco 46.9%, patta 10.0%, vince il Nero 43.1%
- Mosse più giocate: Bg7 90.6%, d5 3.4%, c5 3.0%, d6 2.2%, c6 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'87,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 56,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":3,"percent":56.89173305472117,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 15: 1. d4 Nf6 2. c4 g6 3. g3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: c6 Nf3 d5 cxd5 cxd5 Nc3 Bg7 Bg2 Nc6 Ne5
  - +0.29: c5 dxc5 Bg7 Nc3 Qa5 Bg2 Qxc5 Qa4 Ng4 Nh3
  - +0.30: Bg7 Bg2 c5 dxc5 Qa5+ Nc3 Qxc5 Qa4 Ng4 Nh3
  - +0.33: d6 Bg2 Bg7 Nc3 O-O Nf3 c5 d5 e6 O-O
- Fascia: 2835 partite; vince il Bianco 48.7%, patta 10.5%, vince il Nero 40.8%
- Mosse più giocate: Bg7 83.1%, c6 8.0%, d5 5.9%, c5 1.7%, d6 1.2%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in c6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c7c5]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c7c6]] si gioca nell'8% dei casi [[f:6]]. Aspettati [[l:Q:f1g2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'81,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"c7c5","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":7.971781305114639,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq -","type":"frequenza","uci":"c7c6"} [7] {"level":5,"percent":81.81818181818183,"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","type":"migliore","uci":"f1g2"}

## Posizione 16: 1. d4 Nf6 2. Nf3 g6 3. c4

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.21: Bg7 Nc3 d5 cxd5 Nxd5 h3 O-O e4 Nxc3 bxc3
  - +0.48: c6 h3 Ne4 e3 Bg7 Bd3 d5 Nc3 Bf5 O-O
  - +0.49: d6 Nc3 Bg7 e4 O-O Be2 e5 O-O exd4 Nxd4
- Fascia: 13834 partite; vince il Bianco 46.9%, patta 10.0%, vince il Nero 43.1%
- Mosse più giocate: Bg7 90.6%, d5 3.4%, c5 3.0%, d6 2.2%, c6 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'87,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 56,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":3,"percent":56.89173305472117,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 17: 1. d4 Nf6 2. Nf3 g6 3. Bf4

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.04: Bg7 c3 d6 h3 O-O e3 Nfd7 Be2 e5 Bh2
  - +0.11: d5 e3 Bg7 Nbd2 O-O Be2 c5 c3 Nbd7 h3
  - +0.33: c6 c4 Bg7 Nc3 d5 e3 O-O Be2 c5 dxc5
  - +0.36: Nh5 Bd2 Bg7 e4 c5 dxc5 Bxb2 Nc3 Bxa1 Qxa1
  - +0.37: d6 Nc3 Bg7 e4 O-O Qd2 Bg4 O-O-O Nbd7 Bh6
- Fascia: 4629 partite; vince il Bianco 46.6%, patta 11.0%, vince il Nero 42.4%
- Mosse più giocate: Bg7 86.5%, d6 6.0%, d5 3.7%, c5 3.2%, Nh5 0.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'85,1% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e3]], compare nel 63,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":85.07369732198464,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":63.39995943844784,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 18: 1. d4 Nf6 2. Nf3 g6 3. g3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - 0.00: d5 Bg2 Bg7 O-O O-O c4 c6 cxd5 cxd5 Nc3
  - 0.00: Bg7 Bg2 O-O O-O d5 c4 c6 cxd5 cxd5 Nc3
  - +0.12: c6 Bg2 Bg7 O-O O-O Nbd2 d5 Re1 Bf5 c3
  - +0.13: c5 c4 d5 cxd5 Bg7 Qa4+ Bd7 Qb3 Qb6 Nc3
  - +0.37: d6 Bg2 Bg7 O-O O-O c4 c6 Nc3 d5 cxd5
- Fascia: 3724 partite; vince il Bianco 44.0%, patta 12.2%, vince il Nero 43.8%
- Mosse più giocate: Bg7 93.2%, d5 2.7%, d6 1.5%, c5 1.1%, b6 0.9%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8g7]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7d5]] si gioca nel 4% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1g2]], compare nel 95,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"f8g7","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":4.028425494115035,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":95.7328657021774,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"}

## Posizione 19: 1. d4 Nf6 2. Nf3 g6 3. Bg5

- FEN: `rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - 0.00: Bg7 Nbd2 h6 Bh4 d6 e3 O-O c3 Qe8 a4
  - +0.04: d5 e3 Bg7 Be2 c5 O-O h6 Bf4 O-O c3
  - +0.16: d6 Nc3 d5 e3 Bg7 Be2 O-O O-O c6 h3
  - +0.20: h6 Bxf6 exf6 c4 Bb4+ Nfd2 d5 a3 Be7 c5
  - +0.21: c6 Nbd2 d5 e3 Bg7 Bd3 O-O O-O Nbd7 h3
- Fascia: 1968 partite; vince il Bianco 47.4%, patta 10.9%, vince il Nero 41.7%
- Mosse più giocate: Bg7 88.3%, Ne4 8.0%, d5 1.7%, d6 1.2%, h6 0.5%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce in g7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'88,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:b1d2]], che compare nel 56,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:9]], che lasciando e2 apre la strada all'alfiere in f1 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"b","da":"g7","pezzo":"n","stato":"attaccato"},"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":88.3130081300813,"pos":"rnbqkb1r/pppppp1p/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":5,"percent":56.58119658119658,"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [9] {"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [10] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 20: 1. d4 Nf6 2. Nf3 g6 3. Nc3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - 0.00: d5 Bf4 Bg7 e3 O-O Be2 c5 O-O b6 Nb5
  - +0.23: Bg7 e4 d5 exd5 Nxd5 Ne4 O-O c3 Nf6 Nxf6+
  - +0.38: d6 e4 Bg7 Be3 O-O Qd2 c6 Bh6 d5 Bxg7
  - +0.48: c6 e4 d6 a4 Bg7 h3 O-O Be2 Nbd7 O-O
  - +0.51: a6 e4 d6 h3 Bg7 Be3 O-O e5 Nfd7 e6
- Fascia: 1684 partite; vince il Bianco 50.2%, patta 8.9%, vince il Nero 40.9%
- Mosse più giocate: d5 49.1%, Bg7 45.0%, d6 4.0%, c5 1.7%, a6 0.1%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f8g7]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d7d5]] compare nel 49,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c1f4]], compare nel 72,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"f8g7","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":49.10926365795725,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"level":5,"percent":72.79411764705883,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 21: 1. d4 Nf6 2. Nf3 g6 3. e3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 O-O Be2 d6 Nc3 e5 dxe5 dxe5 Qxd8
  - +0.17: d6 c4 Bg7 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5
  - +0.32: e6 Nbd2 d6 Bd3 Bg7 e4 O-O O-O Nc6 Re1
- Fascia: 1987 partite; vince il Bianco 45.4%, patta 10.6%, vince il Nero 43.9%
- Mosse più giocate: Bg7 94.0%, d5 3.3%, d6 1.6%, c5 0.7%, b6 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'89,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 35,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":2,"percent":35.68560292901854,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 22: 1. d4 Nf6 2. Bf4 d5 3. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.01: c5 dxc5 Nc6 Bb5 Qa5+ Nc3 a6 Bxc6+ bxc6 Nf3
  - +0.03: e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - +0.11: Bf5 Bd3 Bxd3 cxd3 e6 Nc3 c6 Rc1 Be7 h3
  - +0.20: Bg4 Nf3 e6 Nbd2 Bd6 Bxd6 Qxd6 c4 Nbd7 Be2
  - +0.21: g6 c3 Bg7 Nd2 O-O Be2 c5 Ngf3 cxd4 cxd4
- Fascia: 15997 partite; vince il Bianco 47.4%, patta 10.2%, vince il Nero 42.4%
- Mosse più giocate: c5 45.5%, e6 26.9%, Bf5 12.9%, c6 5.7%, g6 4.8%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 va all'attacco del centro bianco: sfida il pedone in d4 [[f:1]]. Non è la mossa che si gioca più spesso, ma è la prima scelta dell'analisi [[f:2]][[f:3]].
  - Approfondita: Il Nero non si limita a guardare: il pedone in c5 sfida direttamente il pedone in d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:4]]. Se il Bianco gioca [[l:Q:d4c5]], quel pedone non lo puoi riprendere subito, e una possibile continuazione è [[l:rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:b8c6]], con il cavallo che entra in gioco [[f:5]][[f:6]]. La risposta più comune è però [[l:Q:c2c3]] [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [3] {"level":2,"percent":4.747110282971198,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [5] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d4c5"} [6] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [7] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"}

## Posizione 23: 1. d4 Nf6 2. Bf4 d5 3. Nf3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.04: c5 e3 e6 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.08: e6 e3 c5 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.13: g6 Nbd2 Bg7 e3 O-O Be2 b6 Ne5 c5 h4
  - +0.19: Nbd7 e3 e6 a4 c5 h3 Qb6 b3 a5 Be2
  - +0.20: Bf5 c4 dxc4 e3 e6 Bxc4 Bd6 Bg5 Nbd7 Nc3
- Fascia: 13959 partite; vince il Bianco 46.5%, patta 10.2%, vince il Nero 43.3%
- Mosse più giocate: c5 43.5%, e6 26.0%, Bf5 15.3%, c6 6.6%, g6 4.2%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c7c5]] compare nel 9,3% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 57% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":9.28265322529904,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":3,"percent":56.9518156424581,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 24: 1. d4 Nf6 2. Nc3 d5 3. Bf4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.10: e6 Nb5 Na6 e3 Be7 Nf3 O-O Be2 c6 Nc3
  - -0.04: c5 e3 cxd4 exd4 a6 Nf3 Nc6 Ne5 Bd7 Ne2
  - 0.00: a6 e3 e6 g4 Bb4 Ne2 Nxg4 Rg1 g5 Rxg4
  - 0.00: g6 e3 Bg7 Nb5 Na6 Nc3 Nb8
  - 0.00: Bf5 e3 e6 Bd3 Bg6 h4 a6 Qf3 c5 dxc5
- Fascia: 14583 partite; vince il Bianco 47.2%, patta 9.2%, vince il Nero 43.6%
- Mosse più giocate: a6 21.2%, e6 20.8%, c5 18.7%, c6 17.4%, Bf5 11.6%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Rapport-Jobava System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Rapport-Jobava System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e7e6]] si gioca nel 20,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 48,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c3b5]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"28b21abeec","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":20.540296720804285,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":48.64239222201041,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"c3b5"}

## Posizione 25: 1. d4 Nf6 2. Nc3 d5 3. Bg5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - -0.19: h6 Bxf6 exf6 Nf3 Bb4 e3 O-O Be2 Be6 O-O
  - -0.17: Nbd7 Nf3 e6 e4 h6 Bxf6 Nxf6 Qd3 Be7 Be2
  - -0.04: c5 e4 Nxe4 Nxe4 dxe4 dxc5 Qa5+ c3 Qxc5 Qa4+
  - -0.01: Bf5 e3 e6 Bd3 Bg6 e4 dxe4 Bxe4 Bxe4 Nxe4
  - 0.00: g6 Qd2 Bg7 f3 h6 Bh4 c5 dxc5 O-O O-O-O
- Fascia: 3562 partite; vince il Bianco 44.4%, patta 11.1%, vince il Nero 44.5%
- Mosse più giocate: e6 28.7%, Nbd7 18.4%, Bf5 15.2%, c6 10.7%, h6 7.2%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in h6 mette sotto tiro l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con questa mossa il pedone in h6 mette sotto tiro l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:h7h6]] si gioca nel 7,2% dei casi [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:g5h4]]: la trovi nel 48,6% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g5f6]] [[f:7]], che prende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqkb1r/ppp1ppp1/5n1p/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"b8d7","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":7.215047725996632,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":5,"percent":48.63813229571984,"pos":"rnbqkb1r/ppp1ppp1/5n1p/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbqkb1r/ppp1ppp1/5n1p/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g5f6"} [8] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1ppp1/5n1p/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g5f6"}

## Posizione 26: 1. d4 Nf6 2. Bg5 d5 3. Bxf6

- FEN: `rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.02: exf6 e3 Nd7 c4 dxc4 Bxc4 Bd6 Nf3 f5 Nc3
  - 0.00: gxf6 Nf3 c5 dxc5 e6 e3 Bxc5 Be2 Be7 O-O
  - +3.16: c5 Be5 Nc6 e3 cxd4 exd4 f6 Bg3 Qb6 Nc3
- Fascia: 1896 partite; vince il Bianco 50.9%, patta 8.6%, vince il Nero 40.5%
- Mosse più giocate: exf6 70.7%, gxf6 29.2%, c6 0.1%, e6 0.1%
- La tua mossa: **exf6** (regola: migliore)
  - Base (mossa): Il Nero prende in f6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in f6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g7f6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e7f6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 70,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e2e3]], compare nell'86% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7f6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f6","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7f6"} [3] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7f6"} [4] {"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"e7f6"} [6] {"a":"e7f6","b":"g7f6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":70.67510548523207,"pos":"rnbqkb1r/ppp1pppp/5B2/3p4/3P4/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7f6"} [8] {"level":5,"percent":85.97014925373134,"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 27: 1. d4 Nf6 2. Bg5 d5 3. Nd2

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.16: c5 dxc5 e6 e4 Bxc5 Qe2 h6 Bh4 Nc6 O-O-O
  - +0.06: Bf5 Bxf6 gxf6 Ngf3 Nc6 e3 e5 c3 Qd6 Nh4
  - +0.08: Nbd7 Ngf3 h6 Bf4 c5 e3 Qb6 Be2 Qxb2 c4
- Fascia: 886 partite; vince il Bianco 46.5%, patta 9.4%, vince il Nero 44.1%
- Mosse più giocate: e6 24.8%, c5 23.1%, Bf5 19.1%, Nbd7 11.6%, c6 7.2%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. In c5 il pedone è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:c8f5]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c7c5]] si gioca nel 23,1% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e2e3]], compare nel 52,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp2B1/3P4/8/PPPNPPPP/R2QKBNR w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp2B1/3P4/8/PPPNPPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"c8f5","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":23.13769751693002,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPPNPPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":5,"percent":52.19512195121951,"pos":"rnbqkb1r/pp2pppp/5n2/2pp2B1/3P4/8/PPPNPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp2B1/3P4/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 28: 1. d4 Nf6 2. c4 g6 3. Nc3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5
  - +0.19: cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Bg4
  - +0.11: h3 Bg7 cxd5 Nxd5 Nf3 O-O e4 Nxc3 bxc3 c5
  - +0.11: Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O
  - +0.08: Bd2 c5 cxd5 Nxd5 e4 Nxc3 Bxc3 cxd4 Bxd4 e5
- Fascia: 11510 partite; vince il Bianco 46.2%, patta 11.8%, vince il Nero 42.0%
- Mosse più giocate: cxd5 51.5%, Nf3 28.4%, Bg5 6.1%, e3 4.7%, Bf4 4.2%
- Avversario: **cxd5** (51.5%, 5932 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in d5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6d5]] [[f:2]][[f:3]].
  - Approfondita: Il pedone in c4 lascia il suo posto e prende quello in d5 [[f:1]]. La tua mossa è [[l:Q:f6d5]]: il cavallo si riprende il pedone [[f:3]]. Così il materiale torna uguale e il cavallo arriva al centro [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"level":3,"percent":97.01649175412294,"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Nf3** (28.4%, 3266 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g1f3]] si vede nel 21,9% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"359e35e26d","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":21.885004159209497,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":82.93697978596909,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **Bg5** (6.1%, 699 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Stockholm Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1g5]] si gioca nel 10% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f6e4]], compare nel 39,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [3] {"openingId":"fea61fdc0b","pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":9.98227784006655,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1g5"} [8] {"level":4,"percent":39.057440940160696,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f6e4"}
- Avversario: **e3** (4.7%, 538 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. La mossa [[l:P:e2e3]] compare nell'11% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nel 93,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"a":"g1f3","b":"e2e3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":10.96965532207313,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":4,"percent":93.9068100358423,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **Bf4** (4.2%, 479 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da f4 controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da f4 controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Brinckmann Attack» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:c1f4]] si vede nel 6,2% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nell'81,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"028e29c012","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"c1f4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":6.222045402485925,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [9] {"level":4,"percent":81.2276407456223,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [10] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 29: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Rb1 O-O
  - +0.22: h3 O-O Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
  - +0.14: e3 d6 Be2 Bf5 O-O O-O Nc3 Ne4 Nxe4 Bxe4
  - +0.13: g3 c6 Nc3 d5 Qb3 O-O Bg2 Qb6 O-O h6
  - 0.00: a3 O-O e3 c5 dxc5 Ne4 Be2 a5 Qd5 Nf6
- Fascia: 12924 partite; vince il Bianco 46.5%, patta 10.0%, vince il Nero 43.5%
- Mosse più giocate: Nc3 63.0%, g3 31.9%, e3 2.3%, Bf4 0.8%, Bg5 0.7%
- Avversario: **Nc3** (63.0%, 8145 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 63,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e8g8]], che compare nel 53,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che attacca il pedone in c4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"h2h3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":63.20802005012531,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":53.12536623304675,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **g3** (31.9%, 4128 partite, solida)
  - Base (mossa): Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Indiana di Re Fianchetto» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Indiana di Re Fianchetto» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:g2g3]] compare nel 31,9% delle partite tra giocatori da 2200 in su [[f:6]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 68,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"5ad56a6c3f","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":31.940575673166204,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":5,"percent":68.84341227868475,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 30: 1. d4 Nf6 2. c4 g6 3. g3 c6

- FEN: `rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.21: Bg2 d5 Nf3 Bg7 O-O O-O cxd5 cxd5 Nc3 Nc6
  - +0.16: Nf3 d5 Bg2 Bg7 O-O O-O cxd5 cxd5 Nc3 Nc6
  - +0.15: Nc3 d5 Nf3 Bg7 Qb3 O-O Bg2 Qb6 O-O Rd8
  - +0.04: b3 d5 Nf3 Bg7 Nbd2 O-O Bg2 a5 O-O Bf5
  - +0.03: Qa4 Bg7 Nf3 O-O Bg2 d6 O-O Bf5 Nc3 Ne4
- Fascia: 231 partite; vince il Bianco 42.9%, patta 11.3%, vince il Nero 45.9%
- Mosse più giocate: Bg2 81.8%, Nf3 10.0%, Nc3 4.3%, d5 2.6%, Qa4 1.3%
- Avversario: **Bg2** (81.8%, 189 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da g2 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da g2 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1g2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'81,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d7d5]], compare nel 93,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"g2","pezzo":"b"},"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","type":"migliore","uci":"f1g2"} [5] {"a":"f1g2","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":81.81818181818183,"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":5,"percent":93.87755102040816,"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 31: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Rb1 O-O
  - +0.22: h3 O-O Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
  - +0.14: e3 d6 Be2 Bf5 O-O O-O Nc3 Ne4 Nxe4 Bxe4
  - +0.13: g3 c6 Nc3 d5 Qb3 O-O Bg2 Qb6 O-O h6
  - 0.00: a3 O-O e3 c5 dxc5 Ne4 Be2 a5 Qd5 Nf6
- Fascia: 12924 partite; vince il Bianco 46.5%, patta 10.0%, vince il Nero 43.5%
- Mosse più giocate: Nc3 63.0%, g3 31.9%, e3 2.3%, Bf4 0.8%, Bg5 0.7%
- Avversario: **Nc3** (63.0%, 8145 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 63,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e8g8]], che compare nel 53,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che attacca il pedone in c4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"h2h3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":63.20802005012531,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":53.12536623304675,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **g3** (31.9%, 4128 partite, solida)
  - Base (mossa): Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Indiana di Re Fianchetto» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Indiana di Re Fianchetto» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:g2g3]] compare nel 31,9% delle partite tra giocatori da 2200 in su [[f:6]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 68,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"5ad56a6c3f","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":31.940575673166204,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":5,"percent":68.84341227868475,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 32: 1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.17: e3 c5 h3 Qb6 Qc1 O-O Be2 d6 O-O Nc6
  - +0.16: h3 c5 e3 d6 Be2 Qb6 Qc1 Nc6 c3 Be6
  - +0.12: c3 O-O e3 Nh5 Be5 f6 Bg3 d6 Be2 e5
  - 0.00: c4 c5 d5 b5 cxb5 a6 bxa6 Qb6 Nc3 O-O
  - 0.00: Nc3 d5 e3 O-O Nb5 Na6 Nc3
- Fascia: 4109 partite; vince il Bianco 45.7%, patta 11.2%, vince il Nero 43.1%
- Mosse più giocate: e3 63.0%, h3 12.7%, Nc3 12.4%, Nbd2 4.3%, c3 3.9%
- Avversario: **e3** (63.0%, 2588 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 63,4% delle partite [[f:7]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 53,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [3] {"openingId":"8f2a0b722c","pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"h2h3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":63.39995943844784,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"level":4,"percent":53.644462228587074,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 33: 1. d4 Nf6 2. Nf3 g6 3. g3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.06: Bg2 Bg7 c4 c6 cxd5 cxd5 Nc3 O-O O-O Ne4
  - 0.00: c4 c6 Bg2 Bg7 O-O O-O Qa4 a6 Rd1 b5
  - 0.00: a4 Bg7 Bg2 a5 O-O O-O c4 Nc6 Na3 Be6
- Fascia: 850 partite; vince il Bianco 49.8%, patta 11.8%, vince il Nero 38.5%
- Mosse più giocate: Bg2 96.6%, c4 2.7%, h4 0.2%, a3 0.1%, Nc3 0.1%
- Avversario: **Bg2** (96.6%, 821 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1g2]] compare nel 95,7% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nel 94,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"} [5] {"a":"f1g2","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":95.7328657021774,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":4,"percent":94.79783037475346,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 34: 1. d4 Nf6 2. Nf3 g6 3. Bg5 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.05: e3 d6 Be2 h6 Bh4 O-O O-O Nc6 Nbd2 e5
  - +0.04: Nbd2 h6 Bh4 O-O e3 d6 c3 Nc6 Be2 e5
  - +0.03: Nc3 O-O e3 d5 Be2 h6 Bh4 c5 dxc5 Qa5
  - 0.00: c3 c5 e3 Qb6 Qb3 O-O Nbd2 d6 Bd3 h6
  - -0.14: Bh4 c5 c3 O-O e3 Qb6 Qb3 d6 Nbd2 Qc7
- Fascia: 1755 partite; vince il Bianco 47.1%, patta 10.7%, vince il Nero 42.2%
- Mosse più giocate: Nbd2 56.6%, e3 27.4%, Nc3 4.6%, c3 3.6%, Bxf6 3.2%
- Avversario: **Nbd2** (56.6%, 993 partite, solida)
  - Base (mossa): Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:b1d2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 56,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:d7d5]], che compare nel 36,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1d2","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":56.58119658119658,"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"level":5,"percent":36.116700201207244,"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 35: 1. d4 Nf6 2. Nf3 g6 3. Nc3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - 0.00: Bf4 Bg7 e3 O-O Nb5 Na6 Nc3
  - 0.00: a4 Bg7 g3 O-O Bg2 a5 O-O Na6 e3 Bf5
  - 0.00: g3 Bg7 Bg2 O-O a4 a5 O-O Na6 e3 Bf5
  - -0.07: e3 Bg7 a4 O-O a5 Nc6 h3 b6 axb6 cxb6
  - -0.12: Qd3 Nc6 Bf4 Bg7 e3 O-O Be2 Ne4 Qb5 Nxc3
- Fascia: 952 partite; vince il Bianco 46.5%, patta 10.9%, vince il Nero 42.5%
- Mosse più giocate: Bf4 72.8%, Bg5 16.9%, e3 3.6%, e4 1.5%, g3 1.5%
- Avversario: **Bf4** (72.8%, 693 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Barry Attack» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a4]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c1f4]] compare nel 72,8% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f8g7]], compare nel 77,4% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"8fa5bd86e1","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [7] {"a":"c1f4","b":"a2a4","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":72.79411764705883,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [9] {"level":5,"percent":77.37704918032787,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [10] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 36: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.19: c4 O-O Be2 b6 O-O Bb7 Nc3 d5 cxd5 Nxd5
  - 0.00: Be2 d5 b4 O-O O-O a5 c3 Nbd7 a4 Re8
  - 0.00: a3 O-O c4 c5 dxc5 Ne4 Qd5 Nf6
- Fascia: 1936 partite; vince il Bianco 45.0%, patta 10.5%, vince il Nero 44.5%
- Mosse più giocate: Be2 32.3%, Bd3 31.6%, c4 17.3%, b3 9.7%, Nbd2 2.5%
- Fine della linea: copertura

## Posizione 37: 1. d4 Nf6 2. Bf4 d5 3. e3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd2 Nc6 Ngf3 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: dxc5 e6 b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6
- Fascia: 7929 partite; vince il Bianco 45.4%, patta 10.6%, vince il Nero 44.1%
- Mosse più giocate: c3 53.6%, Nf3 21.9%, dxc5 11.8%, Nc3 6.4%, Nd2 4.7%
- Avversario: **c3** (53.6%, 4253 partite, solida)
  - Base (mossa): Il Bianco mette un pedone in c3 e, lasciando c2, apre la strada alla donna in d1 [[f:1]]. La tua mossa ora è [[l:Q:d8b6]]: la donna punta subito il pedone in b2 [[f:2]].
  - Approfondita: Qui c'è un particolare da notare: con [[l:Q:d8b6]] la donna nera attacca il pedone in b2, che nessun pezzo protegge [[f:2]]. La stessa mossa dà un difensore al tuo pedone in c5, attaccato da quello in d4 [[f:3]]. Due compiti con una mossa sola [[f:2]][[f:3]]. Molti però preferiscono prima [[l:Q:b8c6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"level":2,"percent":44.79727069938328,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"}
- Avversario: **Nf3** (21.9%, 1735 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:b1d2]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:g1f3]] si vede nel 17,5% delle partite [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 64,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"2ccb0d7b22","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":17.49926964650891,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **dxc5** (11.8%, 939 partite, solida)
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1d2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:d4c5]] si vede nell'11,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 59,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e7e6]] [[f:8]], che lasciando e7 apre la strada all'alfiere in f8 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d4c5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d4c5"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":11.842603102534998,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"d4c5"} [7] {"level":5,"percent":59.148936170212764,"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [9] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 38: 1. d4 Nf6 2. Bf4 d5 3. Nf3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.11: e3 cxd4 exd4 Bf5 Ne5 Nfd7 Bd3 Bxd3 Nxd3 e6
  - -0.04: dxc5 e6 e3 Bxc5 c4 Nc6 Be2 O-O O-O dxc4
  - -0.10: c3 Nc6 a3 h6 h3 Qb6 b4 c4 a4 Qd8
- Fascia: 6097 partite; vince il Bianco 43.8%, patta 10.2%, vince il Nero 46.1%
- Mosse più giocate: e3 72.1%, c3 25.0%, dxc5 1.4%, Nbd2 0.7%, Nc3 0.4%
- Avversario: **e3** (72.1%, 4398 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c5]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 67,2% delle partite [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 64,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [3] {"openingId":"2ccb0d7b22","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":67.16602363154087,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 39: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.05: Nb5 Na6 e3 Be7 Nf3 O-O Be2 Bd7 Ne5 c5
  - -0.12: Nf3 a6 e3 c5 dxc5 Bxc5 Bd3 Nbd7 e4 e5
  - -0.25: e3 Bb4 a3 Bxc3+ bxc3 c5 a4 Qa5 Ra3 O-O
- Fascia: 4037 partite; vince il Bianco 47.2%, patta 9.1%, vince il Nero 43.7%
- Mosse più giocate: Nb5 45.7%, e3 44.6%, Nf3 5.4%, a3 1.7%, f3 1.0%
- Avversario: **Nb5** (45.7%, 1845 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:2]][[f:3]]. [[l:P:c3b5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 45,7% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8a6]], compare nel 74,9% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"c3b5"} [3] {"a":"c3b5","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":45.702254149120634,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3b5"} [5] {"level":5,"percent":74.8509485094851,"pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8a6"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"b8a6"}
- Avversario: **e3** (44.6%, 1799 partite, solida)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c3b5]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 54,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f8d6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 30,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8b4]] [[f:8]], che inchioda il cavallo in c3 al re [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"c3b5"} [5] {"a":"c3b5","b":"e2e3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":54.51926792426318,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":30.385880945258748,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8b4"} [9] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 40: 1. d4 Nf6 2. Nc3 d5 3. Bg5 h6

- FEN: `rnbqkb1r/ppp1ppp1/5n1p/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.11: Bxf6 exf6 e3 c6 Bd3 g6 Nf3 Bd6 Ne2 O-O
  - -0.17: Bh4 c5 Bxf6 gxf6 e4 dxe4 dxc5 f5 Qxd8+ Kxd8
  - -0.27: Bf4 a6 e3 e6 Nf3 c5 Be2 b5 O-O Bb7
  - -0.56: Bd2 e6 e3 c5 Nf3 Nc6 b3 a6 Be2 cxd4
  - -0.64: Bc1 c5 e3 e6 Nf3 a6 Be2 Nc6 O-O Qc7
- Fascia: 257 partite; vince il Bianco 39.3%, patta 12.1%, vince il Nero 48.6%
- Mosse più giocate: Bh4 48.6%, Bxf6 47.9%, Bf4 3.5%
- Fine della linea: copertura

## Posizione 41: 1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6

- FEN: `rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - 0.00: e3 Nd7 Nf3 g6 c4 dxc4 Bxc4 Bd6 Nbd2 c6
  - 0.00: Nf3 Nd7 e3 g6 c4 dxc4 Bxc4 Bd6 Nbd2 c6
  - -0.07: c3 Nd7 e3 a5 Nf3 g6 Bd3 Bg7 a4 O-O
  - -0.11: a3 c5 Nf3 c4 Nc3 f5 e3 Be7 Qd2 O-O
  - -0.11: Nd2 Be7 e3 g6 Bd3 c6 Ne2 Nd7 O-O O-O
- Fascia: 1340 partite; vince il Bianco 52.5%, patta 9.1%, vince il Nero 38.4%
- Mosse più giocate: e3 86.0%, Nf3 4.2%, g3 4.0%, c4 3.5%, c3 0.8%
- Avversario: **e3** (86.0%, 1152 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'86% delle partite [[f:5]]. Aspettati [[l:Q:f8d6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 48,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":85.97014925373134,"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":5,"percent":48.26388888888889,"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [7] {"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"f8d6"}

## Posizione 42: 1. d4 Nf6 2. Bg5 d5 3. Nd2 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp2B1/3P4/8/PPPNPPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.10: e3 cxd4 exd4 Qb6 Ngf3 Nc6 Nb3 Bg4 Be2 e6
  - -0.11: Bxf6 gxf6 dxc5 Na6 e3 Nxc5 Bb5+ Bd7 Bxd7+ Qxd7
  - -0.12: dxc5 e6 e3 Bxc5 Ngf3 Nc6 Bd3 h6 Bh4 O-O
  - -0.35: c3 cxd4 cxd4 Nc6 Bxf6 gxf6 e3 e5 Bb5 Rg8
  - -0.37: Ngf3 cxd4 Nxd4 e5 N4b3 h6 Bxf6 Qxf6 e4 d4
- Fascia: 205 partite; vince il Bianco 40.0%, patta 8.3%, vince il Nero 51.7%
- Mosse più giocate: e3 52.2%, dxc5 31.2%, c3 9.8%, Bxf6 6.8%
- Fine della linea: copertura

## Posizione 43: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.45: Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2
  - +1.90: Bg7 e4 c6 dxc6 O-O e5 Nd5 cxb7 Bxb7 Nf3
  - +1.95: a6 e4 Bg7 Be2 O-O f4 c6 dxc6 Nxc6 d5
  - +2.07: Bf5 f3 c6 e4 Bc8 dxc6 bxc6 Be3 Bg7 Bd3
  - +2.10: c6 dxc6 bxc6 Nf3 Bg7 e4 O-O Bc4 Bg4 Be3
- Fascia: 6063 partite; vince il Bianco 45.8%, patta 12.7%, vince il Nero 41.6%
- Mosse più giocate: Nxd5 99.7%, Bg7 0.2%, c6 0.0%
- La tua mossa: **Nxd5** (regola: migliore)
  - Base (mossa): Il tuo cavallo prende il pedone in d5 e il materiale torna uguale [[f:1]]. Attenzione: il Bianco può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Il cavallo si piazza al centro prendendo il pedone [[f:1]]. Siamo nella variante di cambio della Grünfeld («Grünfeld Defense: Exchange Variation») [[f:2]]. L'alternativa [[l:P:f8g7]] resta più indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:e2e4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"openingId":"684b3847b6","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [4] {"a":"f6d5","b":"f8g7","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 44: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.27: Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 Nc6 Be3
  - +0.42: c6 cxd5 cxd5 Bf4 Nc6 e3 Nh5 Be5 f6 Bg3
  - +0.64: e6 Bf4 Bg7 Rc1 a6 e3 O-O Qb3 Nc6 cxd5
  - +0.89: a6 cxd5 Nxd5 h4 Bg7 e4 Nxc3 bxc3 h6 Be3
- Fascia: 3636 partite; vince il Bianco 48.1%, patta 10.8%, vince il Nero 41.1%
- Mosse più giocate: Bg7 98.1%, c6 1.3%, dxc4 0.3%, c5 0.1%, e6 0.1%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'82,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 22,8% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"openingId":"378de6ba85","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":82.93697978596909,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":3,"percent":22.84940036900369,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 45: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.16: Ne4 Bf4 Nxc3 bxc3 c5 e3 Bg7 cxd5 Qxd5 Be2
  - +0.17: Bg7 Bxf6 Bxf6 cxd5 c5 dxc5 Nd7 e3 O-O Nf3
  - +0.22: c5 Bxf6 exf6 cxd5 Qb6 e3 cxd4 Qxd4 Qxd4 exd4
  - +0.42: c6 Bxf6 exf6 cxd5 cxd5 e3 Nc6 Nge2 Be6 Nf4
- Fascia: 701 partite; vince il Bianco 47.2%, patta 11.1%, vince il Nero 41.7%
- Mosse più giocate: Ne4 56.6%, Bg7 27.4%, c6 9.1%, dxc4 6.1%, Nbd7 0.4%
- La tua mossa: **Ne4** (regola: migliore)
  - Base (mossa): Il cavallo in e4 attacca l'alfiere in g5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in e4 attacca l'alfiere in g5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8g7]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f6e4]] compare nel 39,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c3e4]]: la trovi nel 71,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g5h4]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"n","da":"e4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8g7","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":39.057440940160696,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [7] {"level":4,"percent":71.20049124961622,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [8] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g5h4"} [9] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"e4","con":"n","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g5h4"}

## Posizione 46: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Bg7 Nf3 O-O cxd5 Nxd5 Bc4 Nb6 Be2 c5 O-O
  - +0.29: e6 Nf3 Bg7 Be2 O-O O-O Qe7 b3 Rd8 Bb2
  - +0.34: c6 Be2 Bg7 Nf3 O-O O-O Ne4 Qb3 a5 Qc2
  - +0.39: a6 cxd5 Nxd5 Bc4 Nxc3 bxc3 c5 Nf3 Bg7 a4
  - +0.48: Nc6 Nf3 Bg7 Be2 O-O O-O Bf5 b3 e6 Bb2
- Fascia: 577 partite; vince il Bianco 42.6%, patta 10.4%, vince il Nero 47.0%
- Mosse più giocate: Bg7 97.2%, c6 1.6%, c5 0.9%, a6 0.2%, dxc4 0.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 93,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g1f3]], che compare nel 59% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":93.9068100358423,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":59.04545454545455,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 47: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.20: Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Ne2
  - +0.37: c6 e3 Bg7 Nf3 O-O Be2 dxc4 Bxc4 Nbd7 Rc1
  - +0.59: a6 e3 c6 h3 Bg7 Nf3 O-O Rc1 dxc4 Bxc4
  - +0.69: dxc4 e4 Bg7 Bxc4 O-O Nf3 Bg4 Be2 Nfd7 O-O
- Fascia: 481 partite; vince il Bianco 46.6%, patta 12.7%, vince il Nero 40.7%
- Mosse più giocate: Bg7 90.9%, c6 6.4%, a6 1.5%, c5 1.0%, dxc4 0.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:c7c6]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'81,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e3]], compare nel 65% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":81.2276407456223,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":64.99395405078597,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 48: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. Nc3

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5 Qd2
  - +0.48: d6 e4 O-O Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.49: O-O e4 d6 Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.60: a5 e4 d6 Be2 O-O O-O e5 Be3 Bg4 dxe5
  - +0.63: Na6 e4 d6 h3 O-O Bg5 c5 d5 h6 Be3
- Fascia: 10855 partite; vince il Bianco 46.7%, patta 9.8%, vince il Nero 43.5%
- Mosse più giocate: O-O 52.4%, d6 24.0%, d5 21.7%, c5 0.8%, c6 0.5%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d6]], resta poco indietro [[f:7]][[f:8]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7d5]] si gioca nel 12,9% dei casi [[f:9]]. Aspettati soprattutto [[l:Q:c4d5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 24,4% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"378de6ba85","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":12.8924686504512,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [10] {"level":4,"percent":24.44430391753881,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 49: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.15: c6 Bg2 d5 O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5
  - +0.21: O-O Bg2 c6 Nc3 d5 cxd5 cxd5 Ne5 Nc6 O-O
  - +0.28: d5 cxd5 Nxd5 Bg2 Nb6 Nc3 O-O O-O Nc6 e3
- Fascia: 4349 partite; vince il Bianco 46.3%, patta 9.9%, vince il Nero 43.8%
- Mosse più giocate: O-O 68.8%, d6 16.9%, c6 6.9%, d5 3.5%, c5 2.3%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c7c6]] si gioca nel 6,9% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:f1g2]], che compare nel 91% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c6"} [3] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":6.921131294550471,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"c7c6"} [7] {"level":5,"percent":90.96385542168674,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 50: 1. d4 Nf6 2. c4 g6 3. g3 c6 4. Bg2

- FEN: `rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.21: d5 Nf3 Bg7 O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5
  - +0.51: Bg7 e4 d6 Nc3 O-O Nge2 a6 O-O e5 dxe5
  - +0.52: d6 e4 Bg7 Nc3 O-O Nge2 a6 O-O e5 dxe5
  - +0.66: a5 e4 d6 Ne2 Bg7 Nbc3 e5 h3 O-O O-O
  - +0.68: Na6 e4 d6 Ne2 e5 h3 exd4 Nxd4 Bg7 Be3
- Fascia: 196 partite; vince il Bianco 41.3%, patta 10.7%, vince il Nero 48.0%
- Mosse più giocate: d5 93.9%, Bg7 6.1%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:f8g7]], resta poco indietro [[f:6]][[f:7]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 93,9% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:g1f3]], compare nel 61,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [5] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"f8g7","distacco":"piccolo","pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":93.87755102040816,"pos":"rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/6P1/PP2PPBP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":5,"percent":61.63934426229508,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [10] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 51: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. Nc3

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5 Qd2
  - +0.48: d6 e4 O-O Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.49: O-O e4 d6 Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.60: a5 e4 d6 Be2 O-O O-O e5 Be3 Bg4 dxe5
  - +0.63: Na6 e4 d6 h3 O-O Bg5 c5 d5 h6 Be3
- Fascia: 10855 partite; vince il Bianco 46.7%, patta 9.8%, vince il Nero 43.5%
- Mosse più giocate: O-O 52.4%, d6 24.0%, d5 21.7%, c5 0.8%, c6 0.5%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d6]], resta poco indietro [[f:7]][[f:8]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7d5]] si gioca nel 12,9% dei casi [[f:9]]. Aspettati soprattutto [[l:Q:c4d5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 24,4% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"378de6ba85","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":12.8924686504512,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [10] {"level":4,"percent":24.44430391753881,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 52: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. g3

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.15: c6 Bg2 d5 O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5
  - +0.21: O-O Bg2 c6 Nc3 d5 cxd5 cxd5 Ne5 Nc6 O-O
  - +0.28: d5 cxd5 Nxd5 Bg2 Nb6 Nc3 O-O O-O Nc6 e3
- Fascia: 4349 partite; vince il Bianco 46.3%, patta 9.9%, vince il Nero 43.8%
- Mosse più giocate: O-O 68.8%, d6 16.9%, c6 6.9%, d5 3.5%, c5 2.3%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c7c6]] si gioca nel 6,9% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:f1g2]], che compare nel 91% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c6"} [3] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":6.921131294550471,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"c7c6"} [7] {"level":5,"percent":90.96385542168674,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 53: 1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: O-O Be2 d6 h3 b6 a4 Nbd7 Bh2 a6 O-O
  - 0.00: d6 h3 O-O Be2 b6 a4 Nbd7 Bh2 a6 O-O
  - +0.04: c5 Nc3 cxd4 exd4 O-O Be2 d5 O-O Nc6 Ne5
- Fascia: 3769 partite; vince il Bianco 46.1%, patta 10.9%, vince il Nero 43.0%
- Mosse più giocate: O-O 59.6%, d6 29.3%, d5 4.3%, c5 4.0%, b6 1.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 53,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1d3]], che compare nel 24,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:h2h3]] [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d7d6","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":53.644462228587074,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":24.305010208889588,"pos":"rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -","type":"migliore","uci":"h2h3"}

## Posizione 54: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 c6 O-O O-O b3 dxc4 bxc4 c5 Bb2
  - +0.16: c6 b3 Bg7 Bb2 Bf5 O-O O-O c4 Nbd7 cxd5
  - +0.33: a5 c4 dxc4 O-O Bg7 Na3 O-O Nxc4 a4 Bf4
  - +0.43: Nc6 O-O Bg7 b3 O-O Bb2 Re8 h3 b6 c4
- Fascia: 982 partite; vince il Bianco 50.3%, patta 11.6%, vince il Nero 38.1%
- Mosse più giocate: Bg7 98.4%, c6 1.2%, c5 0.2%, b6 0.1%, e6 0.1%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 94,8% delle partite [[f:6]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 75% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":94.79783037475346,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":75,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 55: 1. d4 Nf6 2. Nf3 g6 3. Bg5 Bg7 4. Nbd2

- FEN: `rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: O-O e3 d6 c3 Qe8 Bc4 Nc6 a4 e5 a5
  - 0.00: d6 e3 O-O c3 c5 Be2 h6 Bh4 cxd4 exd4
  - +0.07: h6 Bh4 O-O e3 Nc6 c3 d6 a4 e5 dxe5
- Fascia: 994 partite; vince il Bianco 48.7%, patta 11.3%, vince il Nero 40.0%
- Mosse più giocate: d5 36.1%, O-O 32.8%, d6 14.9%, h6 9.3%, c5 6.2%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:e8g8]] si vede nel 32,8% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:e2e4]], che compare nel 49,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:7]], che lasciando c2 apre la strada alla donna in d1 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d7d6","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":32.796780684104625,"pos":"rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":49.38650306748466,"pos":"rnbq1rk1/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"e2e4"} [7] {"pos":"rnbq1rk1/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R w KQ -","type":"migliore","uci":"c2c3"} [8] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbq1rk1/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R w KQ -","type":"effetto","uci":"c2c3"}

## Posizione 56: 1. d4 Nf6 2. Nf3 g6 3. Nc3 d5 4. Bf4

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Bg7 e3 O-O Be2 c5 O-O cxd4 exd4 Nc6 Ne5
  - +0.13: c6 h3 Bg7 e3 O-O Be2 c5 O-O Ne4 Nxe4
  - +0.27: Be6 e3 Bg7 Be2 Nh5 Bg5 h6 Bh4 Nd7 O-O
- Fascia: 915 partite; vince il Bianco 48.1%, patta 10.7%, vince il Nero 41.2%
- Mosse più giocate: Bg7 77.4%, c6 13.2%, a6 7.4%, c5 1.3%, Nh5 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Barry Attack» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 77,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e2e3]], compare nel 53,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"openingId":"89e6672eef","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":77.37704918032787,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":5,"percent":53.459119496855344,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 57: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Qb6 Qc2 Nc6 Nf3 g6 h3 Bf5 dxc5 Qxc5 Qb3
  - 0.00: Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2 Nd4 Ne4 Qc1
  - 0.00: e6 Nf3 Bd6 Bb5+ Nc6 O-O O-O Bxc6 bxc6 Bxd6
  - +0.14: Bg4 Nf3 Nc6 Nbd2 e6 Qb3 Qc8 Nh4 Bh5 h3
  - +0.21: Bd7 Nd2 Qb6 Ngf3 e6 Qc2 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 4487 partite; vince il Bianco 42.2%, patta 11.4%, vince il Nero 46.4%
- Mosse più giocate: Nc6 71.1%, Qb6 15.9%, e6 6.5%, cxd4 4.5%, Bf5 1.3%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 fa due lavori: attacca il pedone in b2, che nessuno protegge [[f:1]]. E intanto difende il tuo pedone in c5 [[f:2]].
  - Approfondita: La donna lavora su due fronti: punta il pedone in b2, rimasto senza difensori [[f:1]]. Nello stesso tempo dà sostegno al pedone in c5, sotto il tiro di d4 [[f:2]]. Il Bianco può rispondere con [[l:Q:d1c2]], che protegge b2 [[f:3]]. Se il Bianco gioca [[l:Q:d1b3]], una possibile continuazione è [[l:rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -:c5c4]], con il pedone che attacca la donna bianca [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [5] {"kind":"attacca","params":{"casa":"b3","con":"p","da":"c4","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"}

## Posizione 58: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. Nf3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6 O-O
  - +0.09: e6 c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4
  - +0.09: cxd4 exd4 Bf5 c4 Qb6 Qb3 dxc4 Bxc4 Qxb3 Bxb3
  - +0.17: Qb6 c4 cxd4 Qxd4 Nbd7 Nc3 Qxd4 exd4 dxc4 Bxc4
  - +0.19: Bd7 Be2 e6 O-O Nc6 h3 c4 c3 Be7 a4
- Fascia: 6132 partite; vince il Bianco 44.9%, patta 9.9%, vince il Nero 45.2%
- Mosse più giocate: Nc6 76.1%, Qb6 9.3%, e6 6.4%, cxd4 5.9%, Bg4 1.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 64,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 56,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":56.55064528744622,"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 59: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5

- FEN: `rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - 0.00: e6 b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6 cxb6
  - +0.09: Nbd7 Nf3 Nxc5 c4 e6 Nc3 Qa5 a3 Nce4 Be5
  - +0.10: g6 c4 Bg7 Nc3 Qa5 Rc1 dxc4 Bxc4 O-O Nf3
  - +0.11: Nc6 Bb5 a6 Bxc6+ bxc6 Nc3 Qa5 Nf3 Ne4 Qd4
  - +0.17: Bg4 Bb5+ Bd7 Be2 e6 Nf3 Bxc5 c4 Bc6 Ne5
- Fascia: 940 partite; vince il Bianco 50.4%, patta 9.8%, vince il Nero 39.8%
- Mosse più giocate: Nc6 59.1%, e6 26.1%, Qa5+ 12.3%, Nbd7 1.3%, a5 0.3%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:e7e6]] si gioca nel 26,1% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:b2b4]], compare nell'83,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"b8d7","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":26.063829787234045,"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":5,"percent":83.6734693877551,"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2b4"} [7] {"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b2b4"}

## Posizione 60: 1. d4 Nf6 2. Bf4 d5 3. Nf3 c5 4. e3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6 O-O
  - +0.09: e6 c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4
  - +0.09: cxd4 exd4 Bf5 c4 Qb6 Qb3 dxc4 Bxc4 Qxb3 Bxb3
  - +0.17: Qb6 c4 cxd4 Qxd4 Nbd7 Nc3 Qxd4 exd4 dxc4 Bxc4
  - +0.19: Bd7 Be2 e6 O-O Nc6 h3 c4 c3 Be7 a4
- Fascia: 6132 partite; vince il Bianco 44.9%, patta 9.9%, vince il Nero 45.2%
- Mosse più giocate: Nc6 76.1%, Qb6 9.3%, e6 6.4%, cxd4 5.9%, Bg4 1.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 64,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 56,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":56.55064528744622,"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 61: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. Nb5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.09: Na6 e3 Be7 Nf3 O-O Be2 c6 Nc3 c5 h3
  - 0.00: Bb4+ c3 Ba5 a4 a6 b4 Nc6 bxa5 axb5 axb5
  - +0.17: Bd6 Nxd6+ cxd6 e3 O-O c3 Nc6 Nf3 Re8 h3
- Fascia: 1845 partite; vince il Bianco 49.6%, patta 10.0%, vince il Nero 40.3%
- Mosse più giocate: Na6 74.9%, Bd6 12.7%, Bb4+ 12.1%, c6 0.2%, Be7 0.1%
- La tua mossa: **Na6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in a6: da lì difende il pedone in c7, che il cavallo in b5 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in a6: da lì difende il pedone in c7, che il cavallo in b5 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8a6]] compare nel 74,9% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 94% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"a6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8a6"} [2] {"kind":"difende","params":{"attaccante":"b5","casa":"c7","chi":"n","con":"n","da":"a6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8a6"} [3] {"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"b8a6"} [5] {"a":"b8a6","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":74.8509485094851,"pos":"rnbqkb1r/ppp2ppp/4pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8a6"} [7] {"level":5,"percent":93.9898624185373,"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 62: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - -0.22: Bb4 Ne2 O-O a3 Be7 Ng3 c5 dxc5 Bxc5 Bd3
  - 0.00: Nbd7 a3 a6 g4 b5 g5 Ne4 Nxe4 dxe4 Bg2
  - 0.00: a6 g4 Bb4 Ne2 Nxg4 Rg1 g5 Rxg4 gxf4 Nxf4
- Fascia: 1854 partite; vince il Bianco 45.7%, patta 8.5%, vince il Nero 45.8%
- Mosse più giocate: Bd6 33.2%, Bb4 25.7%, a6 14.8%, c5 11.4%, Be7 8.3%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8d7]], resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:f8b4]] compare nel 16,3% delle partite tra giocatori da 1800 a 2199 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1d3]], che compare nel 54,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g1e2]] [[f:9]], che difende il cavallo in c3 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"b8d7","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":16.254860903380198,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":54.820444047086866,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"difende","params":{"attaccante":"b4","casa":"c3","chi":"b","con":"n","da":"e2","pezzo":"n","stato":"attaccato"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 63: 1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6 4. e3

- FEN: `rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-cloud-eval`:
  - 0.00: Bd6 Nf3 f5 c4 dxc4 Qc2 b5 a4 c6 axb5
  - 0.00: Nd7 c4 dxc4 Bxc4 Bd6 Nf3 c6 O-O f5 d5
  - 0.00: c6 c4 dxc4 Bxc4 Bd6 Nf3 Nd7 O-O f5 d5
  - 0.00: g6 c4 dxc4 Bxc4 Bd6 Nf3 O-O O-O Nd7 Nc3
  - 0.00: f5 c4 dxc4 Bxc4 Bd6 Qc2 Qg5 g3 Qe7 Nc3
- Fascia: 1152 partite; vince il Bianco 53.1%, patta 9.2%, vince il Nero 37.7%
- Mosse più giocate: Bd6 48.3%, c6 13.3%, c5 10.8%, Bf5 8.5%, Be6 4.7%
- La tua mossa: **Bd6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da d6 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da d6 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8d6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 48,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c2c4]], compare nel 55,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"b8d7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":48.26388888888889,"pos":"rnbqkb1r/ppp2ppp/5p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"level":5,"percent":55.39568345323741,"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [9] {"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"}

## Posizione 64: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 O-O O-O Nc6
  - +0.18: Nf3 Bg7 e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4
  - +0.16: h3 Bg7 Nf3 Bf5 e3 c5 Bc4 Nxc3 bxc3 O-O
- Fascia: 6222 partite; vince il Bianco 45.9%, patta 12.7%, vince il Nero 41.5%
- Mosse più giocate: e4 78.0%, Bd2 9.7%, Nf3 5.0%, g3 1.9%, Na4 1.6%
- Avversario: **e4** (78.0%, 4851 partite, solida)
  - Base (mossa): Il pedone bianco in e4 attacca il tuo cavallo in d5, che vale più di un pedone [[f:1]]. La tua risposta è [[l:Q:d5c3]] [[f:2]].
  - Approfondita: Il Bianco costruisce il centro e intanto punta il tuo cavallo [[f:1]][[f:3]]. La tua mossa è [[l:Q:d5c3]]: il cavallo prende quello in c3 [[f:2]]. Lasciando e2, il pedone apre la strada all'alfiere in f1 e alla donna in d1 [[f:4]]. Controlla anche f5: se il tuo alfiere in c8 si mette lì, può essere preso [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}
- Avversario: **Bd2** (9.7%, 606 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d2: da lì difende il cavallo in c3, che il cavallo in d5 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d2: da lì difende il cavallo in c3, che il cavallo in d5 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e2e4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c1d2]] compare nel 9,7% delle partite tra giocatori da 2200 in su [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:f8g7]]: la trovi nel 77,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1d2"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"c3","chi":"n","con":"b","da":"d2","pezzo":"n","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1d2"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [5] {"a":"e2e4","b":"c1d2","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":9.73963355834137,"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1d2"} [7] {"level":5,"percent":77.06270627062707,"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **Nf3** (5.0%, 309 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:e2e4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:g1f3]] si vede nel 5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f8g7]], compare nel 90,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [5] {"a":"e2e4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":4.966248794599807,"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [7] {"level":5,"percent":90.2439024390244,"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 65: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7
  - +0.24: cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 O-O Be2 b6
  - +0.23: h3 O-O cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be2 cxd4
  - +0.20: h4 c6 cxd5 cxd5 Bf4 O-O Qb3 a6 e3 Nc6
- Fascia: 5932 partite; vince il Bianco 46.0%, patta 11.2%, vince il Nero 42.8%
- Mosse più giocate: cxd5 28.5%, Bg5 19.1%, Qb3 15.3%, Bf4 13.1%, e3 10.7%
- Avversario: **cxd5** (28.5%, 1689 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. La prima scelta dell'analisi è [[l:P:d1b3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:c4d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 28,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f6d5]], compare nel 99,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [4] {"a":"d1b3","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":28.47269049224545,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [6] {"level":5,"percent":99.65753424657534,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"}
- Avversario: **Bg5** (19.1%, 1133 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Petrosian System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d1b3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c1g5]] compare nel 19,1% delle partite tra giocatori da 2200 in su [[f:7]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 67,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"openingId":"a750522fe3","pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [6] {"a":"d1b3","b":"c1g5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":19.099797707349968,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1g5"} [8] {"level":5,"percent":67.49785038693035,"pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f6e4"}
- Avversario: **Qb3** (15.3%, 910 partite, solida)
  - Base (mossa): Il pedone in c4, sotto il tiro del pedone in d5, riceve la difesa della donna in b3 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Russian Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in c4, sotto il tiro del pedone in d5, riceve la difesa della donna in b3 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Russian Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c4d5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:d1b3]] compare nel 6,2% delle partite tra giocatori da 1800 a 2199 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d5c4]], compare nel 70% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1b3"} [2] {"openingId":"306b7c6a4f","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [5] {"a":"d1b3","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":6.168779840010117,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d1b3"} [7] {"level":4,"percent":69.98468606431854,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d5c4"}
- Avversario: **Bf4** (13.1%, 775 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Hungarian Attack» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:d1b3]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 2200 in su [[l:P:c1f4]] si vede nel 13,1% delle partite [[f:8]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'82,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"a1d720447f","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [7] {"a":"d1b3","b":"c1f4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":5,"percent":13.06473364801079,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [9] {"level":5,"percent":82.31292517006803,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [10] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}
- Avversario: **e3** (10.7%, 632 partite, solida)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Burille Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Burille Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d1b3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:e2e3]] si gioca nel 10,7% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e8g8]], compare nel 90% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"2848eb86d2","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [5] {"a":"d1b3","b":"e2e3","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":10.654079568442347,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":5,"percent":89.95594713656388,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 66: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5 Ne4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.12: Bh4 Nxc3 bxc3 dxc4 e3 Be6 Be2 Nd7 Nf3 Bg7
  - +0.09: Bf4 Nxc3 bxc3 c5 e3 Nc6 cxd5 Qxd5 Qf3 Qxf3
  - +0.05: h4 c5 e3 Bg7 cxd5 Nxc3 bxc3 cxd4 cxd4 Qxd5
  - +0.04: cxd5 Nxg5 h4 Ne4 Nxe4 Qxd5 Nc3 Qa5 h5 Bg7
- Fascia: 397 partite; vince il Bianco 46.6%, patta 10.6%, vince il Nero 42.8%
- Mosse più giocate: Bh4 35.3%, Bf4 30.7%, Nxe4 19.4%, cxd5 9.3%, h4 4.3%
- Avversario: **Bh4** (35.3%, 140 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del cavallo in e4: in h4 è al sicuro, e da lì difende il pedone in f2, che il cavallo in e4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del cavallo in e4: in h4 è al sicuro, e da lì difende il pedone in f2, che il cavallo in e4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g5f4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g5h4]] compare nel 35,3% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:e4c3]], che compare nell'87,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"e4","con":"n","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g5h4"} [2] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"h4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g5h4"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g5h4"} [5] {"a":"g5h4","b":"g5f4","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":35.26448362720403,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"level":5,"percent":87.85714285714286,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e4c3"} [8] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 67: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.10: cxd5 Nxd5 Nxd5 Qxd5 Ne2 c6 Nc3 Qd8 Bc4 b5
  - +0.04: Nxd5 Nxd5 cxd5 Qxd5 Ne2 c6 Nc3 Qd8 Bc4 O-O
  - +0.03: Nf3 O-O cxd5 Nxd5 Qb3 Nxc3 bxc3 c5 Be2 Nc6
- Fascia: 606 partite; vince il Bianco 42.9%, patta 10.2%, vince il Nero 46.9%
- Mosse più giocate: Nf3 61.2%, cxd5 12.2%, Qb3 7.6%, Bd2 5.9%, h3 4.1%
- Avversario: **Nf3** (61.2%, 371 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Burille Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Burille Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c4d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 59% delle partite [[f:7]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 75,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"2848eb86d2","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [6] {"a":"c4d5","b":"g1f3","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":59.04545454545455,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":75.15602979665795,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 68: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: e3 O-O cxd5 Nxd5 Nxd5 Qxd5 Bxc7 Na6 Bxa6 Qxg2
  - +0.07: Nf3 O-O Rc1 dxc4 e4 c5 dxc5 Qa5 Nd2 Be6
  - 0.00: Rc1 Nh5 Bd2 c5 e3 cxd4 exd4 dxc4 Nf3 O-O
  - -0.16: Be5 dxc4 e3 O-O Bxc4 c5 Nf3 Nc6 O-O cxd4
  - -0.32: c5 O-O Nf3 b6 cxb6 axb6 e3 Nh5 Bg5 h6
- Fascia: 490 partite; vince il Bianco 44.3%, patta 13.7%, vince il Nero 42.0%
- Mosse più giocate: e3 70.0%, Nf3 18.2%, c5 3.1%, Rc1 2.2%, h3 2.2%
- Avversario: **e3** (70.0%, 343 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e2e3]] compare nel 70% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 75,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":70,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":5,"percent":75.90673575129534,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 69: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. Nc3 d5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7
  - +0.24: cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 O-O Be2 b6
  - +0.23: h3 O-O cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be2 cxd4
  - +0.20: h4 c6 cxd5 cxd5 Bf4 O-O Qb3 a6 e3 Nc6
- Fascia: 5932 partite; vince il Bianco 46.0%, patta 11.2%, vince il Nero 42.8%
- Mosse più giocate: cxd5 28.5%, Bg5 19.1%, Qb3 15.3%, Bf4 13.1%, e3 10.7%
- Avversario: **cxd5** (28.5%, 1689 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. La prima scelta dell'analisi è [[l:P:d1b3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:c4d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 28,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f6d5]], compare nel 99,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [4] {"a":"d1b3","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":28.47269049224545,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [6] {"level":5,"percent":99.65753424657534,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"}

## Posizione 70: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 c6

- FEN: `rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.26: Nc3 d5 cxd5 cxd5 Bg2 O-O O-O Ne4 Ne5 Nxc3
  - +0.21: Bg2 O-O O-O d5 cxd5 cxd5 Nc3 Nc6 Bf4 Ne4
  - +0.21: Qb3 d5 Nc3 O-O Bg2 Qb6 O-O h6 Bd2 Be6
  - +0.07: b3 d5 Nbd2 O-O Bg2 Bf5 O-O a5 Nh4 Be6
  - +0.07: a4 O-O Bg2 d5 O-O Be6 Ng5 Bc8 Na3 Bf5
- Fascia: 332 partite; vince il Bianco 44.9%, patta 14.2%, vince il Nero 41.0%
- Mosse più giocate: Bg2 91.0%, Nc3 7.5%, d5 0.9%, Qa4 0.3%, Qb3 0.3%
- Avversario: **Bg2** (91.0%, 302 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f1g2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 91% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d7d5]], compare nel 74,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1g2","distacco":"minimo","pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":90.96385542168674,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":5,"percent":74.32762836185819,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 71: 1. d4 Nf6 2. c4 g6 3. g3 c6 4. Bg2 d5

- FEN: `rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.14: Nf3 Bg7 O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5 Nxc3
  - +0.13: Qb3 a5 cxd5 a4 Qd1 cxd5 Nc3 Nc6 Nf3 a3
  - +0.07: cxd5 cxd5 Nf3 Bg7 Nc3 Nc6 Ne5 Bd7 Bf4 e6
- Fascia: 305 partite; vince il Bianco 41.3%, patta 10.8%, vince il Nero 47.9%
- Mosse più giocate: Nf3 61.6%, cxd5 14.4%, Nc3 10.2%, b3 3.9%, Nd2 2.6%
- Avversario: **Nf3** (61.6%, 188 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1b3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g1f3]] compare nel 61,6% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 96,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1b3","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":61.63934426229508,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":5,"percent":96.30102040816327,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 72: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. Nc3 d5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7
  - +0.24: cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 O-O Be2 b6
  - +0.23: h3 O-O cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be2 cxd4
  - +0.20: h4 c6 cxd5 cxd5 Bf4 O-O Qb3 a6 e3 Nc6
- Fascia: 5932 partite; vince il Bianco 46.0%, patta 11.2%, vince il Nero 42.8%
- Mosse più giocate: cxd5 28.5%, Bg5 19.1%, Qb3 15.3%, Bf4 13.1%, e3 10.7%
- Avversario: **cxd5** (28.5%, 1689 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. La prima scelta dell'analisi è [[l:P:d1b3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:c4d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 28,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f6d5]], compare nel 99,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [4] {"a":"d1b3","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":28.47269049224545,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [6] {"level":5,"percent":99.65753424657534,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"}

## Posizione 73: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. g3 c6

- FEN: `rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.26: Nc3 d5 cxd5 cxd5 Bg2 O-O O-O Ne4 Ne5 Nxc3
  - +0.21: Bg2 O-O O-O d5 cxd5 cxd5 Nc3 Nc6 Bf4 Ne4
  - +0.21: Qb3 d5 Nc3 O-O Bg2 Qb6 O-O h6 Bd2 Be6
  - +0.07: b3 d5 Nbd2 O-O Bg2 Bf5 O-O a5 Nh4 Be6
  - +0.07: a4 O-O Bg2 d5 O-O Be6 Ng5 Bc8 Na3 Bf5
- Fascia: 332 partite; vince il Bianco 44.9%, patta 14.2%, vince il Nero 41.0%
- Mosse più giocate: Bg2 91.0%, Nc3 7.5%, d5 0.9%, Qa4 0.3%, Qb3 0.3%
- Avversario: **Bg2** (91.0%, 302 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f1g2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 91% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d7d5]], compare nel 74,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1g2","distacco":"minimo","pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":90.96385542168674,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":5,"percent":74.32762836185819,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 74: 1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3 O-O

- FEN: `rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.07: h3 c5 Be2 Nc6 c3 Qb6 Qc1 d5 O-O Bf5
  - +0.06: Be2 d6 O-O Nh5 Bg5 h6 Bh4 g5 Nfd2 Nf4
  - +0.06: c3 d6 h3 Nfd7 Bh2 e5 Be2 f5 O-O Nc6
  - 0.00: Nc3 c5 Be2 d5 O-O b6 Nb5 Nc6 Nc7 Rb8
  - 0.00: Nbd2 d6 c3 a5 a4 Nh5 Bg5 h6 Bh4 Qe8
- Fascia: 2245 partite; vince il Bianco 45.3%, patta 10.6%, vince il Nero 44.1%
- Mosse più giocate: h3 31.1%, Be2 29.0%, Nbd2 11.6%, Bd3 8.4%, c3 6.3%
- Fine della linea: copertura

## Posizione 75: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.13: O-O O-O c4 c6 cxd5 cxd5 Nc3 Ne4 Nd2 Nf6
  - +0.12: c4 c6 cxd5 cxd5 Nc3 O-O O-O Ne4 Nd2 Nf6
  - 0.00: Nbd2 O-O O-O a5 c4 c5 cxd5 cxd4 Nxd4 Nxd5
  - 0.00: Bf4 O-O O-O c5 dxc5 Nbd7 c4 Nxc5 cxd5 Nxd5
  - 0.00: c3 O-O O-O a5 Re1 Nbd7 a4 c6 Nbd2 c5
- Fascia: 1585 partite; vince il Bianco 48.3%, patta 11.6%, vince il Nero 40.1%
- Mosse più giocate: O-O 88.0%, c4 7.5%, c3 1.3%, Nbd2 1.0%, b3 0.6%
- Avversario: **O-O** (88.0%, 1395 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e1g1]] compare nell'88% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e8g8]], compare nel 93,1% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"c2c4","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":88.01261829652996,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":93.06102362204724,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 76: 1. d4 Nf6 2. Nf3 g6 3. Bg5 Bg7 4. Nbd2 O-O

- FEN: `rnbq1rk1/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.14: c3 d5 e3 Nbd7 h3 Re8 a4 e5 Be2 h6
  - +0.10: e3 d5 c3 c5 Be2 h6 Bf4 Nc6 Ne5 Nxe5
  - 0.00: e4 d5 exd5 Nxd5 c3 h6 Bh4 c5 dxc5 Nf4
- Fascia: 326 partite; vince il Bianco 51.5%, patta 11.0%, vince il Nero 37.4%
- Mosse più giocate: e4 49.4%, c3 38.3%, e3 11.3%, g3 0.3%, Bxf6 0.3%
- Fine della linea: copertura

## Posizione 77: 1. d4 Nf6 2. Nf3 g6 3. Nc3 d5 4. Bf4 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/3P1B2/2N2N2/PPP1PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - 0.00: e3 O-O Be2 c5 Qd2 cxd4 exd4 Nc6 Ne5 Bf5
  - 0.00: Nb5 Na6 e3 O-O Nc3 Nb8 Be2 c5 Qd2 cxd4
  - 0.00: Qd2 O-O e3 c5 Be2 cxd4 exd4 Nc6 Ne5 Bf5
- Fascia: 954 partite; vince il Bianco 45.7%, patta 10.3%, vince il Nero 44.0%
- Mosse più giocate: e3 53.5%, Qd2 20.4%, Nb5 13.5%, h3 5.2%, h4 3.2%
- Fine della linea: copertura

## Posizione 78: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Qb3 c4 Qc2 g6 Nf3 Bf5 Qc1 Nc6 h3 Bg7
  - -0.05: Qc2 Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7
  - -0.11: Qc1 Nc6 Nf3 Nh5 dxc5 Qxc5 Bc7 d4 Be2 dxe3
  - -0.21: Qe2 Nc6 dxc5 Qxc5 Nf3 g6 Nbd2 a6 Qd1 Bg7
  - -0.21: b3 cxd4 exd4 Bf5 Nf3 e6 a4 Nc6 Be2 h6
- Fascia: 715 partite; vince il Bianco 41.4%, patta 10.1%, vince il Nero 48.5%
- Mosse più giocate: Qb3 64.1%, Qc2 23.6%, b3 6.4%, Qc1 3.6%, Na3 1.8%
- Avversario: **Qb3** (64.1%, 458 partite, solida)
  - Base (mossa): La donna in b3 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La donna in b3 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d1b3]] compare nel 51,2% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5c4]], compare nel 79,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1b3"} [2] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [4] {"a":"d1b3","b":"d1c2","distacco":"minimo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":51.15263709395739,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [6] {"level":4,"percent":79.17643120187479,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"c5c4"} [7] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"migliore","uci":"c5c4"}
- Avversario: **Qc2** (23.6%, 169 partite, solida)
  - Base (mossa): La donna bianca corre a proteggere il pedone in b2 e intanto guarda la casa e4 [[f:1]][[f:2]]. Il Nero può continuare a sviluppare: tocca al cavallo con [[l:Q:b8c6]] [[f:3]].
  - Approfondita: Il Bianco risolve il problema di b2 mettendoci la donna di guardia [[f:1]]. Da c2 la donna controlla anche la casa e4 [[f:2]]. La tua mossa è [[l:Q:b8c6]]. Il cavallo entra in gioco e tiene d'occhio d4 ed e5 [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 79: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. Nf3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: Nbd2 e6 c3 Bd6 Bg3 O-O Bd3 a5 O-O Bxg3
  - +0.01: Be2 Nh5 Be5 cxd4 Bxd4 e6 O-O Nf6 c4 dxc4
  - -0.05: h3 e6 Bd3 a6 c3 Bd6 dxc5 Bxc5 Nbd2 Qe7
- Fascia: 5084 partite; vince il Bianco 45.6%, patta 10.0%, vince il Nero 44.4%
- Mosse più giocate: c3 49.8%, Nbd2 34.9%, Nc3 4.7%, Bb5 2.7%, Be2 2.7%
- Avversario: **c3** (49.8%, 2532 partite, solida)
  - Base (mossa): Lasciando c2, la mossa apre la strada alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando c2, la mossa apre la strada alla donna in d1 [[f:1]]. Il pedone in c3 controlla la casa b4: se il cavallo in c6 si mette lì, può essere preso [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1d2]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c2c3]] compare nel 49,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d8b6]], compare nel 62,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"c2c3","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":49.80330448465775,"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [7] {"level":5,"percent":62.58104998954194,"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"d8b6"}

## Posizione 80: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5 e6

- FEN: `rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6 cxb6 Qxb6
  - -0.16: Nf3 Bxc5 Bd3 Nc6 O-O O-O Nc3 h6 e4 Nxe4
  - -0.19: c4 Bxc5 Nf3 Nc6 a3 O-O Nc3 d4 exd4 Nxd4
  - -0.23: Bd3 Nbd7 Nf3 Nxc5 O-O Be7 Be2 a6 c4 dxc4
  - -0.24: a3 Bxc5 c4 O-O Nf3 dxc4 Qxd8 Rxd8 Bxc4 Nd5
- Fascia: 245 partite; vince il Bianco 46.9%, patta 10.2%, vince il Nero 42.9%
- Mosse più giocate: b4 83.7%, c3 4.9%, Nf3 4.5%, Bb5+ 2.0%, Nd2 1.2%
- Avversario: **b4** (83.7%, 205 partite, solida)
  - Base (mossa): Il pedone in b4 difende il pedone in c5, che l'alfiere in f8 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in b4 difende il pedone in c5, che l'alfiere in f8 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b2b4]] compare nell'83,7% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:a7a5]], compare nell'86,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f8","casa":"c5","chi":"b","con":"p","da":"b4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b2b4"} [2] {"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b2b4"} [4] {"a":"b2b4","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":83.6734693877551,"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2b4"} [6] {"level":5,"percent":86.34146341463415,"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"a7a5"} [7] {"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"a7a5"}

## Posizione 81: 1. d4 Nf6 2. Bf4 d5 3. Nf3 c5 4. e3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: Nbd2 e6 c3 Bd6 Bg3 O-O Bd3 a5 O-O Bxg3
  - +0.01: Be2 Nh5 Be5 cxd4 Bxd4 e6 O-O Nf6 c4 dxc4
  - -0.05: h3 e6 Bd3 a6 c3 Bd6 dxc5 Bxc5 Nbd2 Qe7
- Fascia: 5084 partite; vince il Bianco 45.6%, patta 10.0%, vince il Nero 44.4%
- Mosse più giocate: c3 49.8%, Nbd2 34.9%, Nc3 4.7%, Bb5 2.7%, Be2 2.7%
- Fine della linea: copertura

## Posizione 82: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. Nb5 Na6

- FEN: `r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - 0.00: e3 Be7 Nf3 O-O Be2 c6 Nc3 c5 O-O Nh5
  - -0.11: h4 c6 Nc3 Qb6 Rb1 Bb4 Nf3 Ne4 Bd2 Nxd2
  - -0.14: a3 Be7 e3 O-O Bd3 c6 Nc3 c5 g4 c4
- Fascia: 1381 partite; vince il Bianco 50.7%, patta 9.7%, vince il Nero 39.6%
- Mosse più giocate: e3 94.0%, Nf3 2.8%, a3 2.0%, a4 0.4%, c3 0.4%
- Avversario: **e3** (94.0%, 1298 partite, solida)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e2e3]] compare nel 94% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:c7c6]], che compare nel 67,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"h2h4","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":93.9898624185373,"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/8/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":5,"percent":67.4364896073903,"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c6"} [8] {"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8e7"} [9] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 83: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3 Bb4

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.17: Ne2 O-O a3 Be7 Ng3 c5 dxc5 Nfd7 Bd6 Nxc5
  - -0.25: a3 Bxc3+ bxc3 c5 c4 Qa5+ Qd2 Qxd2+ Kxd2 cxd4
  - -0.26: h4 c5 Ne2 cxd4 exd4 O-O h5 Nc6 a3 Be7
  - -0.27: Bd3 c5 dxc5 Nbd7 Nf3 Bxc3+ bxc3 Nxc5 O-O O-O
  - -0.30: h3 c5 Ne2 cxd4 exd4 O-O a3 Ba5 g3 Nc6
- Fascia: 526 partite; vince il Bianco 40.7%, patta 7.0%, vince il Nero 52.3%
- Mosse più giocate: Bd3 48.1%, Ne2 31.7%, a3 6.8%, f3 3.8%, Nf3 3.2%
- Avversario: **Bd3** (48.1%, 253 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g1e2]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1d3]] compare nel 48,1% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:c7c5]], compare nel 58,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"f1d3","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":48.09885931558935,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"level":5,"percent":58.10276679841897,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [8] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"migliore","uci":"c7c5"}

## Posizione 84: 1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6 4. e3 Bd6

- FEN: `rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: c4 dxc4 Bxc4 Nd7 Nf3 O-O O-O f5 Nbd2 c6
  - 0.00: Nd2 Nd7 c4 dxc4 Bxc4 O-O Ngf3 f5 O-O c6
  - 0.00: Nf3 Nd7 c4 dxc4 Bxc4 O-O O-O f5 Nbd2 c6
  - 0.00: a3 Nd7 c4 dxc4 Bxc4 O-O Nf3 f5 O-O Nf6
  - -0.11: h3 Nd7 Nf3 Qe7 c4 dxc4 Bxc4 Nb6 Nbd2 c6
- Fascia: 556 partite; vince il Bianco 51.3%, patta 9.4%, vince il Nero 39.4%
- Mosse più giocate: c4 55.4%, g3 16.2%, Bd3 12.6%, Nd2 8.1%, Nf3 3.2%
- Avversario: **c4** (55.4%, 308 partite, solida)
  - Base (mossa): Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b1d2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c2c4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 55,4% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d5c4]], compare nel 51,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"b1d2","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":55.39568345323741,"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/3P4/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [7] {"level":5,"percent":51.62337662337663,"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [8] {"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d5c4"}

## Posizione 85: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.26: Nxc3 bxc3 Bg7 Bg5 c5 Rc1 O-O Nf3 cxd4 cxd4
  - +0.91: Nb6 Be3 Bg7 h3 O-O Nf3 Nc6 Be2 f5 exf5
  - +1.03: Nf6 Nf3 Bg7 Qa4+ Bd7 Qb3 O-O e5 Ne8 Bg5
  - +2.69: Nb4 Qa4+ c6 Qxb4 e5 Qb3 exd4 Bc4 Qe7 Nce2
- Fascia: 4850 partite; vince il Bianco 45.2%, patta 12.5%, vince il Nero 42.3%
- Mosse più giocate: Nxc3 99.5%, Nb6 0.4%, Nf6 0.1%, Nb4 0.0%, Bg7 0.0%
- La tua mossa: **Nxc3** (regola: migliore)
  - Base (mossa): Il tuo cavallo prende il cavallo in c3, e il Bianco può riprendere [[f:1]]. Così il cavallo esce dal tiro del pedone senza ritirarsi.
  - Approfondita: Invece di ritirarti, scambi: il cavallo in d5 prende quello in c3 [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. La ritirata [[l:P:d5b6]] resta più indietro [[f:3]][[f:4]]. Per il Bianco una possibile continuazione è [[l:Q:b2c3]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"} [4] {"a":"d5c3","b":"d5b6","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 86: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. Bd2

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: c5 e4 Nxc3 Bxc3 cxd4 Bxd4 e5 Bxe5 Bb4+ Bc3
  - +0.28: Bg7 e4 Nxc3 Bxc3 O-O Qd2 c5 d5 e6 Bc4
  - +0.29: Nxc3 Bxc3 Bg7 e4 O-O Qd2 c5 d5 e6 Bc4
- Fascia: 606 partite; vince il Bianco 49.8%, patta 14.5%, vince il Nero 35.6%
- Mosse più giocate: Bg7 77.1%, c5 11.9%, Nb6 6.4%, Nxc3 4.1%, Nc6 0.2%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f8g7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c7c5]] compare nell'11,9% delle partite tra giocatori da 2200 in su [[f:7]]. Aspettati [[l:Q:e2e4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 63,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"f8g7","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":11.881188118811881,"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP1BPPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":5,"percent":63.888888888888886,"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 87: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. Nf3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.23: Bg7 e4 Nxc3 bxc3 c5 h3 O-O Be2 Nc6 Be3
  - +0.26: Nxc3 bxc3 Bg7 e4 c5 h3 cxd4 cxd4 O-O Be3
  - +0.50: c5 Na4 cxd4 Qxd4 Nf6 Qxd8+ Kxd8 Bf4 Nc6 e3
- Fascia: 369 partite; vince il Bianco 42.5%, patta 14.6%, vince il Nero 42.8%
- Mosse più giocate: Bg7 90.2%, Nxc3 8.7%, Nb6 0.8%, f5 0.3%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce in g7 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g7 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d5c3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8g7]] compare nel 90,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e2e4]], compare nel 63,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"d5c3","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":90.2439024390244,"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":5,"percent":63.20346320346321,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 88: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. cxd5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.36: Nxd5 e4 Nxc3 bxc3 c5 Be3 Bg4 Qa4+ Nd7 Be2
  - +1.50: Bf5 Ng5 h6 e4 hxg5 exf5 gxf5 Bxg5 Nxd5 Qf3
  - +1.85: a6 e4 O-O Bd3 c6 dxc6 Nxc6 d5 Na5 h3
  - +1.86: O-O e4 a6 Bd3 c6 dxc6 Nxc6 d5 Na5 O-O
  - +1.99: c6 dxc6 Nxc6 d5 Na5 e4 O-O e5 Nd7 Bf4
- Fascia: 1752 partite; vince il Bianco 45.3%, patta 13.0%, vince il Nero 41.7%
- Mosse più giocate: Nxd5 99.7%, O-O 0.3%, c5 0.1%
- La tua mossa: **Nxd5** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c8f5]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f6d5]] compare nel 99,7% delle partite [[f:6]]. Aspettati [[l:Q:e2e4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 63,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"bg7"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"c8f5","distacco":"sensibile","pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":99.65753424657534,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":5,"percent":63.20346320346321,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 89: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: Ne4 Bf4 Nxc3 bxc3 c5 e3 Nc6 cxd5 Qxd5 Be2
  - +0.28: dxc4 e4 h6 Be3 c5 Bxc4 Ng4 dxc5 Nxe3 Qxd8+
  - +0.31: c5 dxc5 Be6 Nd4 Nc6 Nxe6 fxe6 cxd5 Nxd5 Nxd5
  - +0.39: O-O Bxf6 Bxf6 cxd5 e6 Qb3 c5 dxc6 bxc6 e3
  - +0.42: c6 cxd5 Nxd5 e4 h6 Bh4 Nxc3 bxc3 Qa5 Rc1
- Fascia: 1163 partite; vince il Bianco 46.3%, patta 10.6%, vince il Nero 43.1%
- Mosse più giocate: Ne4 67.5%, c6 12.8%, dxc4 10.2%, O-O 7.8%, c5 0.7%
- La tua mossa: **Ne4** (regola: migliore)
  - Base (mossa): Il cavallo occupa e4, una casa del centro [[f:1]]. La casa f6 si libera e si allunga la linea davanti all'alfiere in g7 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo occupa e4, una casa del centro [[f:1]]. La casa f6 si libera e si allunga la linea davanti all'alfiere in g7 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d5c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f6e4]] compare nel 67,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c4d5]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 37,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g5f4]] [[f:8]], che controlla la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"bg7"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d5c4","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":67.49785038693035,"pos":"rnbqk2r/ppp1ppbp/5np1/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [7] {"level":5,"percent":37.8343949044586,"pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f4"} [9] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5f4"}

## Posizione 90: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.10: dxc4 Qxc4 O-O e4 a6 Be2 b5 Qb3 c5 dxc5
  - +0.39: c6 cxd5 cxd5 Bg5 Nc6 e3 e6 Bh4 h6 Ne5
  - +0.42: e6 Bg5 c5 cxd5 cxd4 Nxd4 O-O Rd1 exd5 g3
  - +0.48: c5 cxd5 cxd4 Nxd4 Nxd5 Nxd5 Bxd4 g3 O-O Bg2
  - +0.70: O-O cxd5 c5 dxc6 Nxc6 e3 Rb8 Bb5 Be6 Qd1
- Fascia: 912 partite; vince il Bianco 47.8%, patta 10.6%, vince il Nero 41.6%
- Mosse più giocate: dxc4 80.8%, c6 15.0%, O-O 2.1%, e6 1.2%, c5 0.7%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d5 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d5 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d5c4]] compare nel 70% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b3c4]], compare nel 99,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d5c4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d5c4"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d5c4"} [5] {"a":"d5c4","b":"c7c6","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":69.98468606431854,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [7] {"level":4,"percent":99.92700729927007,"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"b3c4"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"b3c4"}

## Posizione 91: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bf4

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - 0.00: O-O Rc1 dxc4 e3 Be6 Ng5 Bd5 e4 h6 exd5
  - +0.21: dxc4 e3 Nd5 Nxd5 Qxd5 Rc1 Qa5+ Qd2 Qxd2+ Nxd2
  - +0.31: c6 e3 O-O Be2 dxc4 Bxc4 Nbd7 O-O Nh5 Bg5
- Fascia: 882 partite; vince il Bianco 48.0%, patta 10.0%, vince il Nero 42.1%
- Mosse più giocate: O-O 82.3%, c6 6.9%, c5 6.8%, a6 1.4%, dxc4 1.0%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d5c4]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nell'82,3% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nell'81,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:a1c1]] [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d5c4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":82.31292517006803,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":81.36020151133502,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","type":"migliore","uci":"a1c1"}

## Posizione 92: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. e3

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: O-O cxd5 Nxd5 Bc4 Nb6 Be2 c5 O-O cxd4 Nxd4
  - +0.22: e6 Be2 O-O O-O Qe7 Rb1 a5 b3 b6 Bb2
  - +0.31: c6 Be2 O-O O-O Ne4 Qb3 b6 Rd1 Nxc3 Qxc3
  - +0.45: a6 cxd5 Nxd5 Bc4 Nxc3 bxc3 O-O a4 c5 O-O
  - +0.50: Nc6 cxd5 Nxd5 e4 Nxc3 bxc3 O-O Be2 Na5 O-O
- Fascia: 1135 partite; vince il Bianco 42.9%, patta 12.4%, vince il Nero 44.7%
- Mosse più giocate: O-O 90.0%, c5 4.8%, c6 2.8%, Bg4 1.1%, a6 0.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 75,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:f1e2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 26,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:7]], che prende il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"e7e6","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":75.15602979665795,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":26.40440838818307,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"c4d5"} [8] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"c4d5"}

## Posizione 93: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5 Ne4 5. Bh4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.11: c5 cxd5 Nxc3 bxc3 Qxd5 e3 Nc6 Qf3 Qf5 Bb5
  - +0.13: Nxc3 bxc3 dxc4 e3 Be6 Be2 Nd7 Nf3 Bg7 O-O
  - +0.29: Bg7 e3 c5 Nxd5 g5 Qf3 Nd2 Kxd2 gxh4 Qf4
- Fascia: 140 partite; vince il Bianco 55.0%, patta 7.1%, vince il Nero 37.9%
- Mosse più giocate: Nxc3 87.9%, c6 3.6%, c5 2.9%, g5 2.9%, Bg7 2.1%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4c3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c7c5]] si gioca nel 2,9% dei casi [[f:6]]. L'analisi risponde con [[l:Q:c4d5]] [[f:7]], che prende il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pp4/2PPn2B/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"e4c3","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":2.857142857142857,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p4/2PPn2B/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [7] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pp4/2PPn2B/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"c4d5"} [8] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pp4/2PPn2B/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 94: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3 Bg7 5. Nf3

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: O-O cxd5 Nxd5 Bc4 Nb6 Be2 c5 O-O cxd4 Nxd4
  - +0.22: e6 Be2 O-O O-O Qe7 Rb1 a5 b3 b6 Bb2
  - +0.31: c6 Be2 O-O O-O Ne4 Qb3 b6 Rd1 Nxc3 Qxc3
  - +0.45: a6 cxd5 Nxd5 Bc4 Nxc3 bxc3 O-O a4 c5 O-O
  - +0.50: Nc6 cxd5 Nxd5 e4 Nxc3 bxc3 O-O Be2 Na5 O-O
- Fascia: 1135 partite; vince il Bianco 42.9%, patta 12.4%, vince il Nero 44.7%
- Mosse più giocate: O-O 90.0%, c5 4.8%, c6 2.8%, Bg4 1.1%, a6 0.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 75,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:f1e2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 26,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:7]], che prende il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"e7e6","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":75.15602979665795,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":26.40440838818307,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"c4d5"} [8] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"c4d5"}

## Posizione 95: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4 Bg7 5. e3

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.18: c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Nf3 Nbd7 O-O
  - +0.23: O-O cxd5 Nxd5 Nxd5 Qxd5 Bxc7 Na6 Bxa6 Qxg2 Qf3
  - +0.35: c6 Nf3 O-O Be2 dxc4 Bxc4 Nbd7 O-O b5 Bd3
- Fascia: 386 partite; vince il Bianco 44.3%, patta 14.5%, vince il Nero 41.2%
- Mosse più giocate: O-O 75.9%, c5 16.6%, c6 4.9%, dxc4 0.8%, a6 0.5%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e8g8]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c7c5]] si gioca nel 16,6% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d4c5]], compare nel 63,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqk2r/pp2ppbp/5np1/2pp4/2PP1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"statico"} [4] {"pos":"rnbqk2r/pp2ppbp/5np1/2pp4/2PP1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":16.580310880829018,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":5,"percent":63.76811594202898,"pos":"rnbqk2r/pp2ppbp/5np1/2pp4/2PP1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [9] {"pos":"rnbqk2r/pp2ppbp/5np1/2pp4/2PP1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"migliore","uci":"d4c5"}

## Posizione 96: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. Nc3 d5 5. cxd5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.36: Nxd5 e4 Nxc3 bxc3 c5 Be3 Bg4 Qa4+ Nd7 Be2
  - +1.50: Bf5 Ng5 h6 e4 hxg5 exf5 gxf5 Bxg5 Nxd5 Qf3
  - +1.85: a6 e4 O-O Bd3 c6 dxc6 Nxc6 d5 Na5 h3
  - +1.86: O-O e4 a6 Bd3 c6 dxc6 Nxc6 d5 Na5 O-O
  - +1.99: c6 dxc6 Nxc6 d5 Na5 e4 O-O e5 Nd7 Bf4
- Fascia: 1752 partite; vince il Bianco 45.3%, patta 13.0%, vince il Nero 41.7%
- Mosse più giocate: Nxd5 99.7%, O-O 0.3%, c5 0.1%
- La tua mossa: **Nxd5** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c8f5]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f6d5]] compare nel 99,7% delle partite [[f:6]]. Aspettati [[l:Q:e2e4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 63,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"bg7"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"c8f5","distacco":"sensibile","pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":99.65753424657534,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":5,"percent":63.20346320346321,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 97: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 c6 5. Bg2

- FEN: `rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.10: d5 cxd5 cxd5 O-O O-O Nc3 Ne4 Ne5 Bf5 Bf4
  - +0.13: O-O Nc3 d5 Qb3 Qb6 O-O Rd8 Bd2 Bf5 Na4
  - +0.31: Qa5+ Nc3 d5 cxd5 cxd5 O-O O-O Qb3 Nc6 Rd1
- Fascia: 409 partite; vince il Bianco 46.5%, patta 13.9%, vince il Nero 39.6%
- Mosse più giocate: d5 74.3%, O-O 21.3%, d6 4.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d7d5]] compare nel 74,3% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 72,8% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:10]], che prende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":74.32762836185819,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":5,"percent":72.77867528271406,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [10] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c4d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 98: 1. d4 Nf6 2. c4 g6 3. g3 c6 4. Bg2 d5 5. Nf3

- FEN: `rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: Bg7 cxd5 cxd5 Nc3 O-O O-O Ne4 Ne5 Bf5 Bf4
  - +0.29: dxc4 a4 Bg7 O-O a5 Na3 Na6 Nxc4 Be6 Qb3
  - +0.35: Qb6 O-O Bg7 Nc3 O-O h3 Bf5 Re1 Re8 a4
  - +0.37: Bf5 O-O Bg7 a4 O-O Nc3 dxc4 a5 Na6 Qa4
  - +0.40: a5 cxd5 cxd5 Nc3 Bg7 O-O Nc6 Bf4 O-O Rc1
- Fascia: 784 partite; vince il Bianco 45.9%, patta 9.2%, vince il Nero 44.9%
- Mosse più giocate: Bg7 96.3%, dxc4 2.9%, a6 0.1%, Nbd7 0.1%, Bf5 0.1%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d5c4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8g7]] compare nel 96,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:e1g1]], che compare nel 72,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d5c4","distacco":"piccolo","pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":96.30102040816327,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":5,"percent":72.77867528271406,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c4d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 99: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. Nc3 d5 5. cxd5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.36: Nxd5 e4 Nxc3 bxc3 c5 Be3 Bg4 Qa4+ Nd7 Be2
  - +1.50: Bf5 Ng5 h6 e4 hxg5 exf5 gxf5 Bxg5 Nxd5 Qf3
  - +1.85: a6 e4 O-O Bd3 c6 dxc6 Nxc6 d5 Na5 h3
  - +1.86: O-O e4 a6 Bd3 c6 dxc6 Nxc6 d5 Na5 O-O
  - +1.99: c6 dxc6 Nxc6 d5 Na5 e4 O-O e5 Nd7 Bf4
- Fascia: 1752 partite; vince il Bianco 45.3%, patta 13.0%, vince il Nero 41.7%
- Mosse più giocate: Nxd5 99.7%, O-O 0.3%, c5 0.1%
- La tua mossa: **Nxd5** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c8f5]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f6d5]] compare nel 99,7% delle partite [[f:6]]. Aspettati [[l:Q:e2e4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 63,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"bg7"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"c8f5","distacco":"sensibile","pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":99.65753424657534,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":5,"percent":63.20346320346321,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 100: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. g3 c6 5. Bg2

- FEN: `rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.10: d5 cxd5 cxd5 O-O O-O Nc3 Ne4 Ne5 Bf5 Bf4
  - +0.13: O-O Nc3 d5 Qb3 Qb6 O-O Rd8 Bd2 Bf5 Na4
  - +0.31: Qa5+ Nc3 d5 cxd5 cxd5 O-O O-O Qb3 Nc6 Rd1
- Fascia: 409 partite; vince il Bianco 46.5%, patta 13.9%, vince il Nero 39.6%
- Mosse più giocate: d5 74.3%, O-O 21.3%, d6 4.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d7d5]] compare nel 74,3% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 72,8% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:10]], che prende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":74.32762836185819,"pos":"rnbqk2r/pp1pppbp/2p2np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":5,"percent":72.77867528271406,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [10] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c4d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 101: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2 Bg7 5. O-O

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.15: O-O c4 c6 Qa4 Be6 Nc3 Nbd7 cxd5 Nb6 Qc2
  - +0.17: c6 Nbd2 O-O Re1 Bf5 c3 a5 a4 Re8 Nh4
  - +0.31: Bf5 c4 c6 Ne5 O-O Nc3 Nbd7 Qb3 Nxe5 dxe5
  - +0.32: Nc6 c4 dxc4 Na3 a5 Nxc4 a4 Bf4 O-O Rc1
  - +0.35: Be6 c4 c6 Nc3 O-O cxd5 cxd5 Ne5 Nc6 Nxc6
- Fascia: 2032 partite; vince il Bianco 48.4%, patta 11.7%, vince il Nero 39.9%
- Mosse più giocate: O-O 93.1%, c6 3.8%, c5 1.0%, Nc6 0.4%, b6 0.3%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c7c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 93,1% delle partite [[f:5]]. Aspettati [[l:Q:c2c4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 72,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c7c6","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":93.06102362204724,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":72.35772357723577,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c2c4"} [7] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"c2c4"}

## Posizione 102: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.01: c4 Qc2 g6 h3 Nc6 Nf3 Bf5 Qc1 Bg7 Nbd2
  - +0.18: Nc6 Nd2 g6 Qxb6 axb6 h3 c4 g4 b5 Bg2
  - +0.21: e6 Nd2 Be7 Be2 O-O Ngf3 Qd8 Ne5 Nc6 O-O
  - +0.26: g6 Na3 Bg7 dxc5 Qd8 Bb5+ Bd7 Be2 Qc8 Nf3
  - +0.28: Qd8 Nf3 e6 Be2 Be7 Nbd2 O-O Ne5 Nc6 O-O
- Fascia: 463 partite; vince il Bianco 44.7%, patta 10.4%, vince il Nero 44.9%
- Mosse più giocate: c4 81.2%, Nc6 13.0%, Qxb3 2.2%, e6 1.9%, Bf5 0.9%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in c4 attacca la donna in b3, che vale più del pedone [[f:1]]. Lasciando c5, la mossa apre la strada alla donna in b6 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c4 attacca la donna in b3, che vale più del pedone [[f:1]]. Lasciando c5, la mossa apre la strada alla donna in b6 [[f:2]]. Il pedone in c4 controlla la casa d3: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b8c6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:c5c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 79,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b3c2]], compare nel 51,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b3","con":"p","da":"c4","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"} [2] {"kind":"apre","params":{"pezzi":"qb6"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"} [3] {"kind":"controlla-casa","params":{"casa":"d3","chi":"f1","da":"c4","pezzo":"b"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"migliore","uci":"c5c4"} [6] {"a":"c5c4","b":"b8c6","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":79.17643120187479,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"c5c4"} [8] {"level":4,"percent":51.248413034278464,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b3c2"} [9] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"migliore","uci":"b3c2"}

## Posizione 103: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.21: Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7 Bd3
  - -0.01: g6 a4 Nc6 a5 Qd8 Bb5 Nh5 dxc5 Bg7 Bg3
  - +0.10: Bd7 Nf3 Nh5 Be5 Nc6 h4 Nf6 Nbd2 e6 Bf4
  - +0.14: Nh5 Be5 Nc6 Be2 Nf6 Nf3 g6 dxc5 Qxc5 Bxf6
  - +0.17: e6 a4 Nc6 Be2 Bd7 Nd2 Rc8 Qb1 h6 Qa2
- Fascia: 171 partite; vince il Bianco 41.5%, patta 8.2%, vince il Nero 50.3%
- Mosse più giocate: Nc6 74.3%, g6 12.3%, cxd4 4.7%, Bf5 2.9%, e6 2.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Esce anche l'altro cavallo: da c6 controlla le case d4 ed e5 [[f:1]][[f:2]]. Un altro pezzo si unisce alla partita con lo sguardo al centro [[f:2]].
  - Approfondita: Il cavallo in c6 punta sulle case d4 ed e5 [[f:1]][[f:2]]. La risposta più frequente del Bianco è [[l:Q:g1f3]], poco meno di una volta su due [[f:3]]. Anche quel cavallo dà un difensore al pedone in d4 [[f:4]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -:g7g6]]: lasciando g7, il pedone fa strada all'alfiere in f8 [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"level":2,"percent":45.412844036697244,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 104: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. Nf3 Nc6 5. c3

- FEN: `r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Qb6 Qc2 Nh5 Be5 f6 dxc5 Qxc5 Bd4 Qa5 b4
  - 0.00: Nh5 dxc5 Nxf4 exf4 e6 b4 a5 Qd2 Bd7 Be2
  - +0.18: Bg4 Nbd2 e6 Qb3 Qc8 h3 Bh5 dxc5 Nd7 Be2
- Fascia: 4781 partite; vince il Bianco 43.4%, patta 10.5%, vince il Nero 46.0%
- Mosse più giocate: Qb6 62.6%, Bg4 10.5%, e6 9.2%, cxd4 6.5%, Bf5 6.2%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6h5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d8b6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 62,6% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:d1b3]]: la trovi nel 44,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1c2]] [[f:8]], che difende il pedone in b2 [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [3] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [5] {"a":"d8b6","b":"f6h5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":62.58104998954194,"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [7] {"level":5,"percent":44.5855614973262,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [8] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"d1c2"} [9] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"d1c2"}

## Posizione 105: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5 e6 5. b4

- FEN: `rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 35, fonte `lichess-cloud-eval`:
  - +0.10: a5 c3 Bd7 Nd2 axb4 cxb4 b6 cxb6 Bxb4 Bc7
  - +0.16: b6 cxb6 Qxb6 a3 a5 b5 Bb7 c4 Nbd7 Nf3
  - +0.19: Nc6 c3 a5 Bb5 Bd7 Qb3 Nh5 Ne2 g5 Bxc6
  - +0.39: Be7 a3 O-O Nd2 b6 cxb6 Qxb6 Ngf3 a5 b5
  - +0.73: Bd7 a3 b6 cxb6 axb6 Be5 Be7 Nd2 O-O Ngf3
- Fascia: 205 partite; vince il Bianco 47.8%, patta 10.2%, vince il Nero 42.0%
- Mosse più giocate: a5 86.3%, b6 4.9%, Nc6 4.9%, Bd7 2.4%, Be7 1.5%
- La tua mossa: **a5** (regola: migliore)
  - Base (mossa): Il pedone in a5 attacca il pedone in b4, che nessun pezzo protegge [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a5 attacca il pedone in b4, che nessun pezzo protegge [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b7b6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:a7a5]] compare nell'86,3% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c2c3]], compare nel 98,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"a7a5"} [2] {"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"a7a5"} [4] {"a":"a7a5","b":"b7b6","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":86.34146341463415,"pos":"rnbqkb1r/pp3ppp/4pn2/2Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"a7a5"} [6] {"level":5,"percent":98.87005649717514,"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [7] {"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c3"}

## Posizione 106: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. Nb5 Na6 5. e3

- FEN: `r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - -0.05: Be7 Nf3 O-O h3 c6 Nc3 Qb6 Qc1 c5 Be2
  - 0.00: c6 Nc3 Qb6 a3 c5 Rb1 Be7 g4 Bd7 g5
  - +0.17: Bb4+ c3 Be7 a4 c6 Na3 Qb6 Qc2 c5 Be2
  - +0.29: Bd7 a4 Be7 c3 O-O Bd3 Be8 h4 c6 Na3
  - +0.38: Ne4 Bd3 Bb4+ c3 Be7 a4 O-O Qc2 f5 Nh3
- Fascia: 1299 partite; vince il Bianco 51.2%, patta 9.7%, vince il Nero 39.1%
- Mosse più giocate: c6 67.4%, Be7 22.1%, Bd7 4.2%, c5 2.7%, Bb4+ 2.3%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:f8e7]] si gioca nel 22,1% dei casi [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nell'82,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f1e2]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c7c6","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":22.093918398768285,"pos":"r1bqkb1r/ppp2ppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"f8e7"} [7] {"level":5,"percent":82.05980066445183,"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","type":"migliore","uci":"f1e2"} [9] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 107: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3 Bb4 5. Bd3

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-cloud-eval`:
  - -0.31: c5 dxc5 Nbd7 Ne2 a6 Bg3 Bxc5 h3 b6 e4
  - -0.20: Nbd7 Ne2 Nh5 Bg3 c6 e4 Be7 f4 Nxg3 hxg3
  - -0.13: O-O Ne2 Nh5 Bg3 Nd7 e4 c6 a3 Be7 exd5
  - -0.05: a6 Nf3 c5 dxc5 Nbd7 O-O Nxc5 Ne2 Ba5 a3
  - 0.00: h6 Ne2 a6 a3 Be7 e4 c5 dxc5 Bxc5 exd5
- Fascia: 253 partite; vince il Bianco 40.3%, patta 5.9%, vince il Nero 53.8%
- Mosse più giocate: c5 58.1%, O-O 25.3%, Bxc3+ 5.1%, Nbd7 5.1%, c6 2.0%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in c5 sfida il pedone avversario in d4, al centro, e difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il pedone in c5 sfida il pedone avversario in d4, al centro, e difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c7c5]] compare nel 58,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d4c5]], compare nell'83% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"b4","chi":"","con":"p","da":"c5","pezzo":"b","stato":"scoperto"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"pos":"rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"b8d7","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":58.10276679841897,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [8] {"level":5,"percent":82.99319727891157,"pos":"rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [9] {"pos":"rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","type":"migliore","uci":"d4c5"}

## Posizione 108: 1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6 4. e3 Bd6 5. c4

- FEN: `rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.12: dxc4 Bxc4 Nd7 Qc2 O-O Nf3 g6 O-O Nb6 Bb3
  - +0.08: c6 cxd5 cxd5 Nc3 Be6 Bd3 g6 Qf3 Nc6 Nge2
  - +0.26: Bb4+ Nc3 dxc4 Qa4+ Nc6 Bxc4 O-O Nf3 Bd6 h3
  - +0.27: O-O cxd5 Bb4+ Nc3 Qxd5 Ne2 Qd8 a3 Bd6 g3
  - +0.27: Be7 cxd5 Qxd5 Nc3 Qd8 h4 O-O Qc2 c6 Bd3
- Fascia: 308 partite; vince il Bianco 55.5%, patta 8.8%, vince il Nero 35.7%
- Mosse più giocate: dxc4 51.6%, c6 39.0%, O-O 4.2%, Be6 2.6%, Bb4+ 1.6%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d5c4]] compare nel 51,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f1c4]], compare nel 96,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d5c4"} [4] {"a":"d5c4","b":"c7c6","distacco":"piccolo","pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":51.62337662337663,"pos":"rnbqk2r/ppp2ppp/3b1p2/3p4/2PP4/4P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [6] {"level":5,"percent":96.93251533742331,"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 109: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.18: bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 Nc6 d5 Ne5
  - -1.76: Qc2 Nxe4 Qxe4 Bg7 Nf3 O-O Bb5 c5 O-O cxd4
  - -2.97: Qd3 Na4 Nf3 Bg7 h4 h5 Qb3 Nb6 a4 a5
  - -3.20: Qf3 Na4 Bb5+ Bd7 Qb3 Nb6 Be2 Bg7 Nf3 O-O
- Fascia: 4827 partite; vince il Bianco 45.2%, patta 12.5%, vince il Nero 42.3%
- Mosse più giocate: bxc3 100.0%, Bc4 0.0%
- Avversario: **bxc3** (100.0%, 4826 partite, solida)
  - Base (mossa): Il Bianco prende il cavallo in c3 con il pedone e il materiale torna uguale [[f:1]]. Il pedone in c3 difende anche il pedone in d4 [[f:2]].
  - Approfondita: Il pedone in b2 prende in c3 [[f:1]]. Da lì difende il pedone in d4, che la tua donna guardava [[f:2]]. La casa b2 si libera e l'alfiere in c1 ha strada [[f:3]]. La tua mossa è [[l:Q:f8g7]], che mette in gioco l'alfiere [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 110: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. Bd2 c5

- FEN: `rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-cloud-eval`:
  - +0.14: e4 Nxc3 Bxc3 cxd4 Bxd4 e5 Bxe5 Bb4+ Bc3 Bxc3+
  - +0.13: Rc1 Nxc3 Bxc3 Bh6 e3 cxd4 Bb5+ Nc6 Qxd4 Qxd4
  - +0.11: dxc5 Bg7 Qa4+ Nc6 Rc1 O-O Nf3 Nxc3 Bxc3 Bxc3+
  - 0.00: Nf3 Bg7 Rc1 Nxc3 Bxc3 cxd4 Nxd4 O-O e3 Qd5
  - -0.14: Qa4+ Bd7 Qb3 Nxc3 Bxc3 cxd4 Bxd4 Nc6 Bc3 e5
- Fascia: 72 partite; vince il Bianco 31.9%, patta 22.2%, vince il Nero 45.8%
- Mosse più giocate: e4 63.9%, dxc5 30.6%, Rc1 1.4%, Nxd5 1.4%, e3 1.4%
- Avversario: **e4** (63.9%, 46 partite, solida)
  - Base (mossa): Con questa mossa il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:3]]. Il pedone in e4 controlla la casa f5: se l'alfiere in c8 si mette lì, può essere preso [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:a1c1]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e2e4]] compare nel 63,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d5c3]] [[f:9]], che prende il cavallo in c3 [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"a1c1","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":63.888888888888886,"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3P4/2N5/PP1BPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"d5c3"} [10] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"d5c3"}

## Posizione 111: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. Nf3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.12: e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4 cxd4 Qa5+
  - +0.11: h3 Nxc3 bxc3 c5 e4 Nc6 Be3 Qa5 Bd2 O-O
  - +0.05: e3 c5 Bc4 Nb6 Bb3 O-O O-O Bg4 dxc5 N6d7
- Fascia: 2079 partite; vince il Bianco 45.2%, patta 13.2%, vince il Nero 41.6%
- Mosse più giocate: e4 63.2%, e3 14.4%, Qb3 8.9%, Bd2 5.3%, g3 3.9%
- Fine della linea: copertura

## Posizione 112: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. cxd5 Nxd5

- FEN: `rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.12: e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4 cxd4 Qa5+
  - +0.11: h3 Nxc3 bxc3 c5 e4 Nc6 Be3 Qa5 Bd2 O-O
  - +0.05: e3 c5 Bc4 Nb6 Bb3 O-O O-O Bg4 dxc5 N6d7
- Fascia: 2079 partite; vince il Bianco 45.2%, patta 13.2%, vince il Nero 41.6%
- Mosse più giocate: e4 63.2%, e3 14.4%, Qb3 8.9%, Bd2 5.3%, g3 3.9%
- Avversario: **e4** (63.2%, 1314 partite, solida)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:3]]. Il pedone in e4 controlla la casa f5: se l'alfiere in c8 si mette lì, può essere preso [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:h2h3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:e2e4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 63,2% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d5c3]], compare nel 99,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"h2h3","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":63.20346320346321,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"level":5,"percent":99.23896499238964,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c3"} [10] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d5c3"}

## Posizione 113: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5 Ne4

- FEN: `rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Bf4 c5 cxd5 Nxc3 bxc3 Qxd5 e3 O-O Be2 cxd4
  - 0.00: Bh4 Nxc3 bxc3 dxc4 Qa4+ Qd7 Qxc4 b6 Bg3 c5
  - -0.04: cxd5 Nxg5 Nxg5 e6 Qd2 exd5 Qe3+ Kf8 Qf4 Bf6
- Fascia: 785 partite; vince il Bianco 44.2%, patta 10.8%, vince il Nero 45.0%
- Mosse più giocate: cxd5 37.8%, Bf4 26.0%, Bh4 21.8%, e3 6.2%, Nxd5 2.5%
- Avversario: **cxd5** (37.8%, 297 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:g5f4]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c4d5]] compare nel 37,8% delle partite [[f:5]]. Aspettati [[l:Q:e4g5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'81,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f4"} [4] {"a":"g5f4","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":37.8343949044586,"pos":"rnbqk2r/ppp1ppbp/6p1/3p2B1/2PPn3/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [6] {"level":5,"percent":81.87919463087249,"pos":"rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e4g5"} [7] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e4g5"}

## Posizione 114: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4

- FEN: `rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: Qxc4 O-O e4 a6 Qb3 b5 Be2 c5 dxc5 Bb7
  - -0.20: Qa4+ c6 Qxc4 b5 Qb3 Be6 Qc2 b4 Na4 Bf5
  - -0.32: Qb5+ c6 Qxc4 b5 Qb3 Be6 Qc2 b4 Na4 Bf5
  - -0.43: Qd1 O-O e3 a6 Bxc4 b5 Be2 c5 dxc5 Qxd1+
  - -0.55: Qc2 a6 e4 b5 Be2 Nc6 O-O Nxd4 Nxd4 Qxd4
- Fascia: 737 partite; vince il Bianco 47.2%, patta 11.0%, vince il Nero 41.8%
- Mosse più giocate: Qxc4 100.0%
- Avversario: **Qxc4** (100.0%, 737 partite, solida)
  - Base (mossa): Il Bianco prende in c4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in c4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. La donna in c4 tiene d'occhio la casa d5 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b3a4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b3c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e8g8]], compare nel 71,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"b3c4"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"q","da":"c4","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"b3c4"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"q"},"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"b3c4"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"b3c4"} [6] {"a":"b3c4","b":"b3a4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.92700729927007,"pos":"rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"b3c4"} [8] {"level":4,"percent":71.65850244926521,"pos":"rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 115: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bf4 O-O

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Rc1 dxc4 e4 c5 dxc5 Qa5 Nd2 Be6 Bxc4 Bxc4
  - 0.00: e3 c5 dxc5 Ne4 Rc1 Nd7 cxd5 Qa5 Qc2 Nxc3
  - -0.16: Qb3 c5 cxd5 cxd4 Nxd4 Nxd5 Nxd5 e5 Bxe5 Bxe5
  - -0.22: cxd5 Nxd5 Be5 Nxc3 bxc3 Bxe5 Nxe5 Nd7 Nxd7 Bxd7
  - -0.27: c5 b6 cxb6 axb6 e3 Nh5 Bg5 h6 Bh4 Bb7
- Fascia: 794 partite; vince il Bianco 46.3%, patta 9.9%, vince il Nero 43.7%
- Mosse più giocate: e3 81.4%, Rc1 8.7%, h3 3.5%, cxd5 2.1%, Qb3 1.6%
- Avversario: **e3** (81.4%, 646 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Hungarian Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:a1c1]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'81,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:c7c5]], compare nel 71,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","type":"effetto","uci":"e2e3"} [3] {"openingId":"81cae99e5b","pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","type":"nome"} [4] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","type":"migliore","uci":"a1c1"} [6] {"a":"a1c1","b":"e2e3","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":81.36020151133502,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"level":5,"percent":71.58018867924528,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","type":"migliore","uci":"c7c5"}

## Posizione 116: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. e3 O-O

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd5 Nxd5 Bc4 Nb6 Bb3 c5 O-O Bg4 dxc5 N6d7
  - 0.00: Qb3 e6 Be2 b6 O-O dxc4 Qxc4 Ba6 Qa4 Bxe2
  - 0.00: Bd2 e6 h3 c5 cxd5 cxd4 Nxd4 exd5 Be2 Nc6
  - 0.00: Be2 c5 dxc5 dxc4 O-O Qa5 Qd4 Be6 Ng5 Nc6
  - -0.03: h3 c5 Be2 cxd4 exd4 Nc6 O-O dxc4 Bxc4 Na5
- Fascia: 1140 partite; vince il Bianco 41.9%, patta 12.1%, vince il Nero 46.0%
- Mosse più giocate: cxd5 24.8%, Be2 22.8%, Bd3 15.7%, Qb3 13.5%, b3 6.6%
- Fine della linea: copertura

## Posizione 117: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5 Ne4 5. Bh4 c5

- FEN: `rnbqkb1r/pp2pp1p/6p1/2pp4/2PPn2B/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.08: cxd5 Nxc3 bxc3 Qxd5 e3 Nc6 Qf3 Qf5 Bb5 Bd7
  - +0.04: e3 Qa5 Nf3 Nxc3 Qd2 cxd4 Nxd4 Bg7 Qxc3 Qxc3+
  - -0.04: Nf3 Nc6 cxd5 Nxc3 bxc3 Qxd5 e3 cxd4 exd4 Bg7
  - -0.54: Rc1 Nxc3 bxc3 dxc4 e3 Be6 Nf3 Bg7 Be2 b5
  - -0.93: Nxe4 dxe4 e3 Bg7 Ne2 Nc6 d5 Bxb2 Rb1 Ne5
- Fascia: 4 partite; vince il Bianco 50.0%, patta 25.0%, vince il Nero 25.0%
- Mosse più giocate: cxd5 75.0%, e3 25.0%
- Fine della linea: dati-insufficienti

## Posizione 118: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3 Bg7 5. Nf3 O-O

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd5 Nxd5 Bc4 Nb6 Bb3 c5 O-O Bg4 dxc5 N6d7
  - 0.00: Qb3 e6 Be2 b6 O-O dxc4 Qxc4 Ba6 Qa4 Bxe2
  - 0.00: Bd2 e6 h3 c5 cxd5 cxd4 Nxd4 exd5 Be2 Nc6
  - 0.00: Be2 c5 dxc5 dxc4 O-O Qa5 Qd4 Be6 Ng5 Nc6
  - -0.03: h3 c5 Be2 cxd4 exd4 Nc6 O-O dxc4 Bxc4 Na5
- Fascia: 1140 partite; vince il Bianco 41.9%, patta 12.1%, vince il Nero 46.0%
- Mosse più giocate: cxd5 24.8%, Be2 22.8%, Bd3 15.7%, Qb3 13.5%, b3 6.6%
- Fine della linea: copertura

## Posizione 119: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4 Bg7 5. e3 c5

- FEN: `rnbqk2r/pp2ppbp/5np1/2pp4/2PP1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.23: dxc5 Qa5 Rc1 O-O cxd5 Nbd7 f3 Nxc5 e4 b5
  - -0.03: Nf3 O-O dxc5 Ne4 Rc1 Nd7 cxd5 Qa5 Qc2 Nxc3
  - -0.06: cxd5 Nxd5 Bxb8 Nxc3 bxc3 Rxb8 Qa4+ Bd7 Bb5 a6
- Fascia: 69 partite; vince il Bianco 33.3%, patta 15.9%, vince il Nero 50.7%
- Mosse più giocate: dxc5 63.8%, Nf3 26.1%, h3 2.9%, Rc1 1.4%, cxd5 1.4%
- Fine della linea: copertura

## Posizione 120: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. Nc3 d5 5. cxd5 Nxd5

- FEN: `rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.12: e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4 cxd4 Qa5+
  - +0.11: h3 Nxc3 bxc3 c5 e4 Nc6 Be3 Qa5 Bd2 O-O
  - +0.05: e3 c5 Bc4 Nb6 Bb3 O-O O-O Bg4 dxc5 N6d7
- Fascia: 2079 partite; vince il Bianco 45.2%, patta 13.2%, vince il Nero 41.6%
- Mosse più giocate: e4 63.2%, e3 14.4%, Qb3 8.9%, Bd2 5.3%, g3 3.9%
- Fine della linea: copertura

## Posizione 121: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 c6 5. Bg2 d5

- FEN: `rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd5 cxd5 Nc3 O-O O-O Ne4 Ne5 Bf5 Bf4 Nxc3
  - +0.15: O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Bf4 Nxc3
  - +0.14: b3 dxc4 bxc4 c5 Bb2 O-O Nbd2 cxd4 Nxd4 e5
- Fascia: 1238 partite; vince il Bianco 45.2%, patta 11.1%, vince il Nero 43.8%
- Mosse più giocate: O-O 72.8%, cxd5 12.4%, Nc3 5.3%, Nbd2 3.3%, b3 2.0%
- Avversario: **O-O** (72.8%, 901 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:c4d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 72,8% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'86,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"e1g1","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":72.77867528271406,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":86.8013468013468,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 122: 1. d4 Nf6 2. c4 g6 3. g3 c6 4. Bg2 d5 5. Nf3 Bg7

- FEN: `rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd5 cxd5 Nc3 O-O O-O Ne4 Ne5 Bf5 Bf4 Nxc3
  - +0.15: O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Bf4 Nxc3
  - +0.14: b3 dxc4 bxc4 c5 Bb2 O-O Nbd2 cxd4 Nxd4 e5
- Fascia: 1238 partite; vince il Bianco 45.2%, patta 11.1%, vince il Nero 43.8%
- Mosse più giocate: O-O 72.8%, cxd5 12.4%, Nc3 5.3%, Nbd2 3.3%, b3 2.0%
- Avversario: **O-O** (72.8%, 901 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:c4d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 72,8% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'86,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"e1g1","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":72.77867528271406,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":86.8013468013468,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 123: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. Nc3 d5 5. cxd5 Nxd5

- FEN: `rnbqk2r/ppp1ppbp/6p1/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.12: e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4 cxd4 Qa5+
  - +0.11: h3 Nxc3 bxc3 c5 e4 Nc6 Be3 Qa5 Bd2 O-O
  - +0.05: e3 c5 Bc4 Nb6 Bb3 O-O O-O Bg4 dxc5 N6d7
- Fascia: 2079 partite; vince il Bianco 45.2%, patta 13.2%, vince il Nero 41.6%
- Mosse più giocate: e4 63.2%, e3 14.4%, Qb3 8.9%, Bd2 5.3%, g3 3.9%
- Fine della linea: copertura

## Posizione 124: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. g3 c6 5. Bg2 d5

- FEN: `rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd5 cxd5 Nc3 O-O O-O Ne4 Ne5 Bf5 Bf4 Nxc3
  - +0.15: O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Bf4 Nxc3
  - +0.14: b3 dxc4 bxc4 c5 Bb2 O-O Nbd2 cxd4 Nxd4 e5
- Fascia: 1238 partite; vince il Bianco 45.2%, patta 11.1%, vince il Nero 43.8%
- Mosse più giocate: O-O 72.8%, cxd5 12.4%, Nc3 5.3%, Nbd2 3.3%, b3 2.0%
- Avversario: **O-O** (72.8%, 901 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:c4d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 72,8% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'86,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"e1g1","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":72.77867528271406,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":86.8013468013468,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 125: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2 Bg7 5. O-O O-O

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.09: c4 c6 cxd5 cxd5 Ne5 Bf5 Nc3 Nc6 Nxc6 bxc6
  - 0.00: c3 a5 a4 c6 Bf4 Nbd7 Re1 Nh5 Bd2 Nhf6
  - 0.00: Ne5 Bf5 c4 c5 Qb3 Nbd7 Qxb7 Rb8 Qxa7 Ra8
  - 0.00: a4 c5 dxc5 Na6 Nc3 Nxc5 a5 Bg4 Be3 Rc8
  - 0.00: Bf4 c5 c3 Ne4 c4 Qb6 Nbd2 Qxb2 Rb1 Qxa2
- Fascia: 3567 partite; vince il Bianco 47.3%, patta 12.2%, vince il Nero 40.5%
- Mosse più giocate: c4 72.4%, b3 7.5%, c3 5.0%, Nbd2 4.3%, Ne5 2.9%
- Avversario: **c4** (72.4%, 2581 partite, solida)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. In c4 il pedone è indifeso [[f:3]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c2c4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 72,4% delle partite [[f:8]]. Aspettati [[l:Q:c7c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 62,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","type":"statico"} [4] {"openingId":"d62c261fa3","pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","type":"nome"} [5] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"c2c4"} [7] {"a":"c2c4","b":"c2c3","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":72.35772357723577,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c2c4"} [9] {"level":5,"percent":62.941961307538364,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","top":true,"type":"frequenza","uci":"c7c6"} [10] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","type":"migliore","uci":"c7c6"}

## Posizione 126: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4

- FEN: `rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - 0.00: Qc2 g6 h3 Bf5 Qc1 Bg7 Nf3 Nc6 Be2 Nd7
  - -0.34: Qxb6 axb6 Na3 Nc6 Nb5 Ra5 a4 Bf5 Be2 e6
  - -0.85: Qa4+ Nc6 Qc2 Bf5 Qc1 Nh5 Bg3 Nxg3 hxg3 e5
  - -1.26: Qb4 Qc6 Qc5 Qxc5 dxc5 Nc6 b3 e5 Bg3 Ne4
  - -2.49: Bxc4 dxc4 Qxc4 Nc6 Nd2 Qxb2 Rb1 Qa3 Ngf3 e6
- Fascia: 376 partite; vince il Bianco 44.1%, patta 9.6%, vince il Nero 46.3%
- Mosse più giocate: Qc2 75.3%, Qxb6 24.7%
- Avversario: **Qc2** (75.3%, 283 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del pedone in c4: in c2 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: La donna si toglie dall'attacco del pedone in c4: in c2 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b3b6]], resta poco indietro [[f:4]][[f:5]]. [[l:P:b3c2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8c6]], che compare nel 48% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:8]], che lasciando g7 apre la strada all'alfiere in f8 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"c2","attaccante":"c4","con":"p","da":"b3","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b3c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b3c2"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"migliore","uci":"b3c2"} [5] {"a":"b3c2","b":"b3b6","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":51.248413034278464,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b3c2"} [7] {"level":4,"percent":47.980214344600164,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"g7g6"} [9] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 127: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2 Nc6

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 g6 h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5
  - -0.08: Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 e6 Ngf3 Bd7
  - -0.28: Be2 Bf5 dxc5 Bxc2 cxb6 e5 Bg3 axb6 Nf3 Nd7
- Fascia: 179 partite; vince il Bianco 45.3%, patta 7.3%, vince il Nero 47.5%
- Mosse più giocate: Nd2 50.3%, Nf3 41.9%, dxc5 1.7%, Bd3 1.7%, h3 1.7%
- Fine della linea: copertura

## Posizione 128: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. Nf3 Nc6 5. c3 Qb6

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Qc2 Nh5 Be5 f6 dxc5 Qxc5 Bd4 Qa5 b4 Qc7
  - -0.05: Qc1 cxd4 cxd4 Nh5 Nc3 Nxf4 exf4 e6 Bb5 Bd6
  - -0.15: b3 cxd4 exd4 Bf5 Bd3 Bxd3 Qxd3 e6 Nbd2 Nh5
- Fascia: 2992 partite; vince il Bianco 41.5%, patta 10.4%, vince il Nero 48.1%
- Mosse più giocate: Qb3 44.6%, Qc2 31.4%, Qc1 11.1%, b3 10.1%, Na3 1.7%
- Fine della linea: copertura

## Posizione 129: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5 e6 5. b4 a5

- FEN: `rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.06: c3 Nc6 Bb5 Bd7 Qb3 Nh5 Ne2 g5 Bxc6 bxc6
  - 0.00: Bxb8 Rxb8 a3 Bd7 c3 b6 cxb6 Qxb6 Nd2 Bd6
  - -0.12: a3 Nc6 b5 Ne7 c4 Ng6 Bd6 Bxd6 cxd6 Qxd6
  - -0.81: b5 Bxc5 Bd3 Nbd7 Nf3 Nh5 Nbd2 Nxf4 exf4 Bb4
  - -0.82: Bb5+ Bd7 Bxd7+ Nbxd7 c3 axb4 cxb4 b6 Ne2 bxc5
- Fascia: 177 partite; vince il Bianco 47.5%, patta 10.7%, vince il Nero 41.8%
- Mosse più giocate: c3 98.9%, a3 1.1%
- Avversario: **c3** (98.9%, 175 partite, solida)
  - Base (mossa): Il pedone in c3 difende il pedone in b4, che il pedone in a5 attacca, e controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c3 difende il pedone in b4, che il pedone in a5 attacca, e controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f4b8]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c2c3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 98,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:a5b4]], compare nel 49,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"a5","casa":"b4","chi":"p","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c3"} [6] {"a":"c2c3","b":"f4b8","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":98.87005649717514,"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/4P3/P1P2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"level":5,"percent":49.714285714285715,"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"a5b4"} [9] {"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"a5b4"}

## Posizione 130: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. Nb5 Na6 5. e3 Be7

- FEN: `r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - 0.00: Be2 c6 Nc3 O-O Nf3 c5 Ne5 Nd7 Nf3
  - 0.00: Nf3 O-O Be2 c6 Nc3 c5 Ne5 Nd7 Nf3 Nf6
  - -0.04: h3 c6 Nc3 Qb6 Qc1 c5 Nf3 Bd7 Be2 O-O
  - -0.17: h4 O-O Nf3 c6 Nc3 Qb6 Rb1 c5 a3 Bd7
  - -0.24: a4 c6 Nc3 Qb6 Nge2 Nh5 a5 Qd8 Bg3 Nxg3
- Fascia: 301 partite; vince il Bianco 42.9%, patta 9.0%, vince il Nero 48.2%
- Mosse più giocate: Nf3 82.1%, g4 3.3%, h4 3.3%, a4 2.7%, Bd3 2.3%
- Avversario: **Nf3** (82.1%, 247 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:f1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g1f3]] compare nell'82,1% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e8g8]], compare nel 92,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"g1f3","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":82.05980066445183,"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4P3/PPP2PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":5,"percent":92.66409266409266,"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 131: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3 Bb4 5. Bd3 c5

- FEN: `rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.35: dxc5 Nbd7 Ne2 Bxc5 h3 a6 e4 d4 Nb1 e5
  - -0.58: Bg5 c4 Bxf6 Qxf6 Be2 Nc6 Qd2 Bd7 a3 Ba5
  - -0.59: Bb5+ Bd7 Bxd7+ Nbxd7 Ne2 Qb6 Qd3 Nh5 dxc5 Bxc5
  - -0.62: Kf1 Bxc3 bxc3 Nc6 Qe1 O-O h4 h6 f3 Re8
  - -0.64: h4 Nc6 Bb5 O-O Ne2 Nh5 Bh2 Qxh4 Bxc6 bxc6
- Fascia: 147 partite; vince il Bianco 38.1%, patta 7.5%, vince il Nero 54.4%
- Mosse più giocate: dxc5 83.0%, a3 12.2%, Nf3 2.7%, Qf3 0.7%, Bb5+ 0.7%
- Avversario: **dxc5** (83.0%, 122 partite, solida)
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:f4g5]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d4c5]] compare nell'83% delle partite [[f:5]]. Aspettati [[l:Q:b8d7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 58,5% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","type":"effetto","uci":"d4c5"} [2] {"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","type":"migliore","uci":"d4c5"} [4] {"a":"d4c5","b":"f4g5","distacco":"piccolo","pos":"rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":82.99319727891157,"pos":"rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [6] {"level":5,"percent":58.536585365853654,"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"migliore","uci":"b8d7"}

## Posizione 132: 1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6 4. e3 Bd6 5. c4 dxc4

- FEN: `rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - 0.00: Bxc4 Nd7 Qc2 O-O Nf3 c6 O-O f5 a4 Nf6
  - -0.12: Nd2 c5 dxc5 Bxc5 Bxc4 Qe7 Ne2 O-O Rc1 Rd8
  - -0.13: Qc2 Nc6 a3 Na5 Nd2 c6 Nxc4 Nxc4 Bxc4 Qa5+
  - -0.18: Nc3 Be6 d5 Bc8 Nf3 O-O Nd2 a6 Nxc4 Bb4
  - -0.28: Qa4+
- Fascia: 163 partite; vince il Bianco 47.9%, patta 8.0%, vince il Nero 44.2%
- Mosse più giocate: Bxc4 96.9%, Nc3 1.8%, Nd2 0.6%, g3 0.6%
- Avversario: **Bxc4** (96.9%, 158 partite, solida)
  - Base (mossa): Con la presa del pedone in c4 il materiale dei due colori torna uguale [[f:1]]. Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con la presa del pedone in c4 il materiale dei due colori torna uguale [[f:1]]. Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1d2]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1c4]] compare nel 96,9% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 77,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f6f5]] [[f:9]], che controlla la casa e4 al centro [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"b1d2","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":96.93251533742331,"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2pP4/4P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":5,"percent":77.84810126582279,"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","type":"migliore","uci":"f6f5"} [10] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"p"},"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"f6f5"}

## Posizione 133: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.17: Bg7 Be3 c5 Qd2 Qa5 Rc1 cxd4 cxd4 Qxd2+ Bxd2
  - +0.28: c5 Bb5+ Bd7 Bxd7+ Nxd7 Nf3 Bg7 O-O Qa5 Bd2
  - +0.81: Nd7 h4 h5 Bc4 Bg7 Ne2 e5 Bg5 Bf6 f4
- Fascia: 4932 partite; vince il Bianco 45.3%, patta 12.4%, vince il Nero 42.3%
- Mosse più giocate: Bg7 91.0%, c5 9.0%, e5 0.0%, Qd7 0.0%, Bh6 0.0%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il tuo alfiere si sistema in g7 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone in g6 aveva fatto spazio, e ora l'alfiere lo occupa [[f:1]]. Da g7 guarda dritto al centro [[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. C'è anche [[l:P:c7c5]], che per l'analisi vale quasi lo stesso [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 134: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. Bd2 c5 6. e4

- FEN: `rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.23: Nxc3 Bxc3 cxd4 Bxd4 e5 Bc3 Nc6 Qxd8+ Kxd8 Bc4
  - +0.89: Nf6 dxc5 Bg7 Nf3 O-O Rc1 Bg4 Be2 Nc6 Be3
  - +1.01: Nc7 d5 Bg7 Be3 Nd7 Nf3 O-O h4 h5 Be2
  - +1.27: Nb6 dxc5 N6d7 Rc1 Nc6 Be3 Bg7 Nf3 O-O Qa4
  - +1.36: Nb4 d5 Bg7 h4 h5 Nf3 O-O Bg5 Nd7 Be2
- Fascia: 46 partite; vince il Bianco 32.6%, patta 21.7%, vince il Nero 45.7%
- Mosse più giocate: Nxc3 95.7%, cxd4 4.3%
- La tua mossa: **Nxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:d5f6]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d5c3]] si gioca nel 95,7% dei casi [[f:6]]. Per l'analisi la risposta è [[l:Q:d2c3]] [[f:7]], che prende il cavallo in c3 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/pp2pp1p/6p1/2p5/3PP3/2n5/PP1B1PPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"d5c3"} [5] {"a":"d5c3","b":"d5f6","distacco":"sensibile","pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":95.65217391304348,"pos":"rnbqkb1r/pp2pp1p/6p1/2pn4/3PP3/2N5/PP1B1PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"d5c3"} [7] {"pos":"rnbqkb1r/pp2pp1p/6p1/2p5/3PP3/2n5/PP1B1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"d2c3"} [8] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"b","preso":"n","riprende":"no"},"pos":"rnbqkb1r/pp2pp1p/6p1/2p5/3PP3/2n5/PP1B1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"d2c3"}

## Posizione 135: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. cxd5 Nxd5 6. e4

- FEN: `rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.31: Nxc3 bxc3 c5 Be3 Qa5 Qd2 Nc6 Rb1 cxd4 cxd4
  - +1.15: Nb6 h3 O-O Be3 Nc6 Qd2 f5 e5 Be6 h4
  - +1.61: Nf6 Bc4 O-O e5 Nfd7 e6 Nb6 exf7+ Kh8 Bb3
  - +3.61: Nb4 Qa4+ N8c6 d5 Bxc3+ bxc3 Nxd5 exd5 Qxd5 Bc4
  - +3.78: c6 exd5 cxd5 h3 O-O Be3 Nc6 Be2 f6 O-O
- Fascia: 1314 partite; vince il Bianco 44.6%, patta 13.9%, vince il Nero 41.5%
- Mosse più giocate: Nxc3 99.2%, Nb6 0.7%, Nf6 0.1%
- La tua mossa: **Nxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:d5b6]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d5c3]] compare nel 99,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:b2c3]], compare nel 99,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d5c3"} [5] {"a":"d5c3","b":"d5b6","distacco":"sensibile","pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":99.23896499238964,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c3"} [7] {"level":5,"percent":99.92331288343557,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 136: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5 Ne4 6. cxd5

- FEN: `rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.04: Nxg5 Nxg5 e6 Qd2 h6 Nf3 exd5 e3 O-O h3
  - +0.33: Nxc3 bxc3 Qxd5 e3 c5 Be2 cxd4 exd4 Nc6 O-O
  - +0.73: Bf5 e3 Nxc3 bxc3 Qxd5 Be2 c5 O-O cxd4 exd4
  - +1.08: h6 Nxe4 hxg5 Qa4+ c6 Nexg5 Bd7 d6 exd6 e3
  - +1.69: Nd6 e3 c6 dxc6 Nxc6 Be2 a6 O-O O-O Rc1
- Fascia: 298 partite; vince il Bianco 43.3%, patta 10.7%, vince il Nero 46.0%
- Mosse più giocate: Nxg5 81.9%, Nxc3 18.1%
- La tua mossa: **Nxg5** (regola: migliore)
  - Base (mossa): Il cavallo prende l'alfiere in g5 e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il cavallo prende l'alfiere in g5 e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:e4c3]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e4g5]] compare nell'81,9% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f3g5]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"g5","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e4g5"} [2] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e4g5"} [4] {"a":"e4g5","b":"e4c3","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":81.87919463087249,"pos":"rnbqk2r/ppp1ppbp/6p1/3P2B1/3Pn3/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e4g5"} [6] {"level":5,"percent":100,"pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3g5"} [7] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"f3g5"}

## Posizione 137: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4

- FEN: `rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: O-O e4 a6 Qb3 b5 Be2 c5 dxc5 Be6 Qc2
  - +0.25: Be6 Qa4+ Bd7 Qa3 Bc6 e3 O-O Be2 Nbd7 O-O
  - +0.27: Nc6 e4 O-O h3 e5 dxe5 Nd7 e6 fxe6 Be3
- Fascia: 758 partite; vince il Bianco 46.6%, patta 11.3%, vince il Nero 42.1%
- Mosse più giocate: O-O 76.3%, Be6 10.6%, a6 7.5%, c6 2.2%, Nc6 1.3%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8e6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 71,7% delle partite [[f:5]]. Aspettati [[l:Q:e2e4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'83,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c8e6","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":71.65850244926521,"pos":"rnbqk2r/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":83.57771260997067,"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","top":true,"type":"frequenza","uci":"e2e4"} [7] {"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","type":"migliore","uci":"e2e4"}

## Posizione 138: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bf4 O-O 6. e3

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.05: c5 dxc5 Ne4 Rc1 Nd7 cxd5 Qa5 Qc2 Nxc3 bxc3
  - +0.10: Be6 Qb3 c5 Qxb7 dxc4 Rd1 Nbd7 d5 Bg4 Bxc4
  - +0.36: c6 Be2 dxc4 Bxc4 Nbd7 O-O Nh5 Bg5 h6 Bh4
- Fascia: 848 partite; vince il Bianco 45.8%, patta 11.2%, vince il Nero 43.0%
- Mosse più giocate: c5 71.6%, c6 13.1%, a6 3.1%, Bg4 2.9%, dxc4 2.6%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c8e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c7c5]] compare nel 71,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d4c5]], compare nel 42,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbq1rk1/pp2ppbp/5np1/2pp4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"statico"} [4] {"pos":"rnbq1rk1/pp2ppbp/5np1/2pp4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"c8e6","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":71.58018867924528,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [8] {"level":5,"percent":42.49605055292259,"pos":"rnbq1rk1/pp2ppbp/5np1/2pp4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"d4c5"} [9] {"pos":"rnbq1rk1/pp2ppbp/5np1/2pp4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"migliore","uci":"d4c5"}

## Posizione 139: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 c6 5. Bg2 d5 6. O-O

- FEN: `rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.11: O-O b3 dxc4 bxc4 c5 Bb2 cxd4 Nxd4 Qb6 Qc1
  - +0.30: dxc4 a4 a5 Na3 Na6 Nxc4 Be6 Qb3 O-O Ng5
  - +0.31: Be6 Nc3 O-O h3 h6 Ne5 Nbd7 Nd3 Bf5 cxd5
  - +0.35: Bf5 Ne5 O-O Nc3 Nbd7 Qb3 Nxe5 dxe5 Ne4 cxd5
- Fascia: 1485 partite; vince il Bianco 45.7%, patta 10.0%, vince il Nero 44.3%
- Mosse più giocate: O-O 86.8%, dxc4 8.9%, e6 1.8%, Nbd7 0.7%, Bf5 0.6%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d5c4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nell'86,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c4d5]], compare nel 30,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"openingId":"ce6abf4369","pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [5] {"a":"e8g8","b":"d5c4","distacco":"piccolo","pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":86.8013468013468,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"level":5,"percent":30.103092783505154,"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c4d5"} [8] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"c4d5"}

## Posizione 140: 1. d4 Nf6 2. c4 g6 3. g3 c6 4. Bg2 d5 5. Nf3 Bg7 6. O-O

- FEN: `rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.11: O-O b3 dxc4 bxc4 c5 Bb2 cxd4 Nxd4 Qb6 Qc1
  - +0.30: dxc4 a4 a5 Na3 Na6 Nxc4 Be6 Qb3 O-O Ng5
  - +0.31: Be6 Nc3 O-O h3 h6 Ne5 Nbd7 Nd3 Bf5 cxd5
  - +0.35: Bf5 Ne5 O-O Nc3 Nbd7 Qb3 Nxe5 dxe5 Ne4 cxd5
- Fascia: 1485 partite; vince il Bianco 45.7%, patta 10.0%, vince il Nero 44.3%
- Mosse più giocate: O-O 86.8%, dxc4 8.9%, e6 1.8%, Nbd7 0.7%, Bf5 0.6%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d5c4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nell'86,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c4d5]], compare nel 30,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"openingId":"ce6abf4369","pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [5] {"a":"e8g8","b":"d5c4","distacco":"piccolo","pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":86.8013468013468,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"level":5,"percent":30.103092783505154,"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c4d5"} [8] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"c4d5"}

## Posizione 141: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. g3 c6 5. Bg2 d5 6. O-O

- FEN: `rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.11: O-O b3 dxc4 bxc4 c5 Bb2 cxd4 Nxd4 Qb6 Qc1
  - +0.30: dxc4 a4 a5 Na3 Na6 Nxc4 Be6 Qb3 O-O Ng5
  - +0.31: Be6 Nc3 O-O h3 h6 Ne5 Nbd7 Nd3 Bf5 cxd5
  - +0.35: Bf5 Ne5 O-O Nc3 Nbd7 Qb3 Nxe5 dxe5 Ne4 cxd5
- Fascia: 1485 partite; vince il Bianco 45.7%, patta 10.0%, vince il Nero 44.3%
- Mosse più giocate: O-O 86.8%, dxc4 8.9%, e6 1.8%, Nbd7 0.7%, Bf5 0.6%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d5c4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nell'86,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c4d5]], compare nel 30,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"openingId":"ce6abf4369","pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [5] {"a":"e8g8","b":"d5c4","distacco":"piccolo","pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":86.8013468013468,"pos":"rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"level":5,"percent":30.103092783505154,"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c4d5"} [8] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"c4d5"}

## Posizione 142: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2 Bg7 5. O-O O-O 6. c4

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.11: c6 cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Bf4 Nxc3 bxc3
  - +0.16: dxc4 Na3 c5 dxc5 c3 Nb5 Na6 Nxc3 Nxc5 Be3
  - +0.17: c5 cxd5 cxd4 Qxd4 Nxd5 Qh4 Nc6 Rd1 Qb6 Ng5
  - +0.46: Nc6 cxd5 Nxd5 e4 Nb6 d5 Na5 Qe1 Nac4 Nc3
  - +0.52: e6 Nc3 a5 h4 Nc6 b3 Ne4 Bb2 b6 e3
- Fascia: 2998 partite; vince il Bianco 47.8%, patta 11.9%, vince il Nero 40.3%
- Mosse più giocate: c6 62.9%, dxc4 21.2%, c5 6.8%, e6 4.6%, Nc6 1.9%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Lasciando c7, la mossa apre la strada alla donna in d8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando c7, la mossa apre la strada alla donna in d8 [[f:1]]. Questa mossa porta alla posizione chiamata «Neo-Grünfeld Defense: Classical Variation, Original Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d5c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c7c6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 62,9% delle partite [[f:6]]. Aspettati [[l:Q:c4d5]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 30,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","type":"effetto","uci":"c7c6"} [2] {"openingId":"ce6abf4369","pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"d5c4","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":62.941961307538364,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"level":5,"percent":30.103092783505154,"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c4d5"} [8] {"pos":"rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"c4d5"}

## Posizione 143: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4 6. Qc2

- FEN: `rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.05: g6 Nf3 Nc6 h3 Bf5 Qc1 Bg7 Be2 Nd7 O-O
  - +0.26: Bg4 b3 cxb3 axb3 e6 Bd3 Be7 Ne2 Nc6 b4
  - +0.38: Bd7 Nd2 Nc6 Ngf3 Nh5 Be5 f6 Bg3 e6 Be2
  - +0.39: Nc6 Nd2 g6 e4 Qd8 Be2 Bg7 e5 Bf5 Qc1
  - +0.43: e6 Nd2 Nbd7 b3 cxb3 axb3 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 284 partite; vince il Bianco 46.5%, patta 8.8%, vince il Nero 44.7%
- Mosse più giocate: Nc6 48.6%, g6 39.8%, Bf5 7.4%, Bg4 1.8%, e6 1.1%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:c8g4]], resta poco indietro [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:g7g6]] si vede nel 31,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:b1d2]], che compare nel 60,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g1f3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"c8g4","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":31.079967023907667,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":60.742705570291776,"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 144: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5 e6 5. b4 a5 6. c3

- FEN: `rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.02: axb4 cxb4 Bd7 Nd2 b6 cxb6 Bxb4 Bc7 Qe7 Nf3
  - +0.05: Bd7 Nd2 axb4 cxb4 b6 cxb6 Bxb4 Bc7 Qe7 Nf3
  - +0.19: Nc6 Bb5 Bd7 Qb3 Nh5 Ne2 g5 Bxc6 bxc6 Be5
  - +0.19: Ne4 Nf3 Nc6 b5 Nb8 Nbd2 Nxd2 Nxd2 Bxc5 Be2
  - +0.56: Be7 Nf3 O-O a3 Ne4 Bd3 axb4 Bxb8 Nxc5 Bg3
- Fascia: 175 partite; vince il Bianco 48.0%, patta 10.9%, vince il Nero 41.1%
- Mosse più giocate: axb4 49.7%, b6 17.1%, Bd7 13.1%, Nc6 11.4%, Ne4 5.1%
- La tua mossa: **axb4** (regola: migliore)
  - Base (mossa): Il Nero prende in b4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in b4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8d7]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:a5b4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 49,7% delle partite [[f:5]]. Aspettati [[l:Q:c3b4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 98,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"a5b4"} [2] {"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"a5b4"} [4] {"a":"a5b4","b":"c8d7","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":49.714285714285715,"pos":"rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P3B2/2P1P3/P4PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"a5b4"} [6] {"level":5,"percent":98.85057471264368,"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3b4"} [7] {"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c3b4"}

## Posizione 145: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. Nb5 Na6 5. e3 Be7 6. Nf3

- FEN: `r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - -0.08: O-O h3 c6 Nc3 c5 Be2 Qb6 Qc1 Bd7 a4
  - -0.06: c6 Nc3 Qb6 a3 c5 Ne5 O-O Be2 Nb8 dxc5
  - +0.17: Bd7 h3 O-O a4 Ne4 Nd2 Nxd2 Qxd2 f6 Be2
  - +0.17: Nh5 Be5 f6 Bg3 c6 Nc3 Qb6 a3 g6 b4
  - +0.22: Ne4 Nd2 Nxd2 Qxd2 O-O a3 c5 Be2 Bd7 a4
- Fascia: 259 partite; vince il Bianco 42.1%, patta 10.4%, vince il Nero 47.5%
- Mosse più giocate: O-O 92.7%, c6 5.8%, c5 0.8%, Bd7 0.4%, Nh5 0.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nel 92,7% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:f1d3]]: la trovi nel 24,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f1e2]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c7c6","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":92.66409266409266,"pos":"r1bqk2r/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":24.279835390946502,"pos":"r1bq1rk1/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"r1bq1rk1/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R w KQ -","type":"migliore","uci":"f1e2"} [8] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bq1rk1/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1e2"}

## Posizione 146: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3 Bb4 5. Bd3 c5 6. dxc5

- FEN: `rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - -0.13: Nbd7 Nf3 Nxc5 O-O Bxc3 bxc3 O-O c4 b6 cxd5
  - -0.10: O-O Nf3 Nbd7 O-O Bxc3 bxc3 Nxc5 c4 b6 cxd5
  - 0.00: h6 Nf3 Nbd7 O-O Bxc3 bxc3 Nxc5 a4 O-O a5
  - 0.00: a6 Nf3 Nbd7 O-O Nxc5 Ne2 Ba5 a3 Bc7 c4
  - +0.06: Nc6 Nf3 Nd7 O-O Bxc3 bxc3 Nxc5 c4 Nxd3 cxd3
- Fascia: 123 partite; vince il Bianco 39.8%, patta 8.1%, vince il Nero 52.0%
- Mosse più giocate: Nbd7 58.5%, Qa5 11.4%, Bxc5 8.9%, Nc6 8.9%, Bxc3+ 4.9%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il cavallo in d7 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo in d7 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e8g8]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b8d7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 58,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:g1e2]], compare nel 50% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"d7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"effetto","uci":"b8d7"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"effetto","uci":"b8d7"} [4] {"pos":"r1bqk2r/pp1n1ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","type":"migliore","uci":"b8d7"} [6] {"a":"b8d7","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":58.536585365853654,"pos":"rnbqk2r/pp3ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"level":5,"percent":50,"pos":"r1bqk2r/pp1n1ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1e2"} [9] {"pos":"r1bqk2r/pp1n1ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -","type":"migliore","uci":"g1e2"}

## Posizione 147: 1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6 4. e3 Bd6 5. c4 dxc4 6. Bxc4

- FEN: `rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - -0.01: f5 Nf3 Nd7 Nc3 O-O O-O g6 Qc2 c6 Rfd1
  - 0.00: c6 Nf3 Nd7 Qc2 O-O a3 g6 h4 Nb6 Bd3
  - 0.00: O-O Nf3 g6 O-O f5 Qc2 Nd7 Nc3 a6 Rfd1
  - 0.00: Nd7 Nc3 f5 Nf3 O-O O-O g6 Qc2 a6 Rfd1
  - 0.00: g6 Nf3 O-O O-O Nd7 Nc3 f5 Nb5 Be7 Qc2
- Fascia: 158 partite; vince il Bianco 48.1%, patta 8.2%, vince il Nero 43.7%
- Mosse più giocate: O-O 77.8%, c6 7.6%, Nd7 6.3%, f5 5.7%, a5 0.6%
- La tua mossa: **f5** (regola: migliore)
  - Base (mossa): Il pedone in f5 tiene d'occhio la casa e4 al centro [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in f5 tiene d'occhio la casa e4 al centro [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c7c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:f6f5]] si vede nel 5,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d1c2]] [[f:7]], che controlla la casa e4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"p"},"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"f6f5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"f6f5"} [3] {"pos":"rnbqk2r/ppp2ppp/3b4/5p2/2BP4/4P3/PP3PPP/RN1QK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","type":"migliore","uci":"f6f5"} [5] {"a":"f6f5","b":"c7c6","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":5.69620253164557,"pos":"rnbqk2r/ppp2ppp/3b1p2/8/2BP4/4P3/PP3PPP/RN1QK1NR b KQkq -","type":"frequenza","uci":"f6f5"} [7] {"pos":"rnbqk2r/ppp2ppp/3b4/5p2/2BP4/4P3/PP3PPP/RN1QK1NR w KQkq -","type":"migliore","uci":"d1c2"} [8] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnbqk2r/ppp2ppp/3b4/5p2/2BP4/4P3/PP3PPP/RN1QK1NR w KQkq -","type":"effetto","uci":"d1c2"}

## Posizione 148: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.17: Nf3 c5 Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2
  - +0.16: Be3 c5 Qd2 cxd4 cxd4 Nc6 Nf3 Bg4 Rd1 Bxf3
  - +0.14: Rb1 c5 Nf3 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2
- Fascia: 4486 partite; vince il Bianco 45.0%, patta 12.5%, vince il Nero 42.5%
- Mosse più giocate: Bc4 36.3%, Nf3 34.7%, Be3 15.7%, Bb5+ 2.6%, Rb1 2.2%
- Avversario: **Bc4** (36.3%, 1627 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Exchange Variation, Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Exchange Variation, Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. In questa posizione l'analisi preferisce [[l:P:g1f3]] [[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f1c4]] si vede nel 28% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c7c5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 71,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"6ce06238a2","pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"level":4,"percent":27.96090657512173,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [7] {"level":4,"percent":71.32674753032387,"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"}
- Avversario: **Nf3** (34.7%, 1555 partite, solida)
  - Base (mossa): Il cavallo bianco esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:c7c5]], che sfida il centro [[f:3]].
  - Approfondita: Il Bianco rinforza il centro: il cavallo in f3 protegge il pedone in d4, che la tua donna guardava [[f:1]]. Da f3 il cavallo controlla anche la casa e5 [[f:2]][[f:4]]. La tua mossa è [[l:Q:c7c5]], un colpo diretto contro il pedone in d4 [[f:3]]. Il nome della posizione è «Grünfeld Defense: Exchange Variation, Modern Exchange Variation» [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"openingId":"6cc5c9d889","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"nome"}
- Avversario: **Be3** (15.7%, 704 partite, solida)
  - Base (mossa): L'alfiere esce in e3 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e3 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:c1e3]] si vede nel 15,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:c7c5]], compare nel 77% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1e3","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":15.693267944716895,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":5,"percent":76.98863636363636,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"}

## Posizione 149: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. Bd2 c5 6. e4 Nxc3

- FEN: `rnbqkb1r/pp2pp1p/6p1/2p5/3PP3/2n5/PP1B1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.13: Bxc3 cxd4 Qxd4 Qxd4 Bxd4 f6 Bc4 e5 Be3 Bb4+
  - -0.52: bxc3 cxd4 Nf3 d3 Rc1 Bg7 Be3 Nc6 Bxd3 O-O
  - -1.82: Qc2 Nxe4 Qxe4 cxd4 Bb5+ Nc6 Rc1 Qb6 Bxc6+ bxc6
  - -2.79: Qf3 Na4 b3 Nb6 dxc5 N6d7 Bc3 e5 Bc4 Qe7
  - -4.89: Qb3 Nxe4 Bc4 e6 Bf4 Nc6 Nf3 Qa5+ Kf1 cxd4
- Fascia: 44 partite; vince il Bianco 31.8%, patta 20.5%, vince il Nero 47.7%
- Mosse più giocate: Bxc3 100.0%
- Fine della linea: dati-insufficienti

## Posizione 150: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. cxd5 Nxd5 6. e4 Nxc3

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.27: bxc3 c5 Be3 Qa5 Qd2 Nc6 Rb1 cxd4 cxd4 O-O
  - -1.92: Qc2 Nxe4 Qxe4 O-O Be3 c5 Bc4 Nc6 dxc5 Qa5+
  - -2.96: Qd3 Na4 Qc2 Nb6 Be3 O-O Rc1 Nc6 d5 Nb4
- Fascia: 1304 partite; vince il Bianco 44.5%, patta 14.0%, vince il Nero 41.6%
- Mosse più giocate: bxc3 99.9%, b3 0.1%
- Avversario: **bxc3** (99.9%, 1303 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Exchange Variation, Modern Exchange Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:d1c2]], che resta più indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b2c3]] compare nel 99,9% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:c7c5]], compare nel 76,7% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"b2c3"} [4] {"openingId":"6cc5c9d889","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"b2c3"} [7] {"a":"b2c3","b":"d1c2","distacco":"sensibile","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":99.92331288343557,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [9] {"level":5,"percent":76.6860664156111,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [10] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"}

## Posizione 151: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5 Ne4 6. cxd5 Nxg5

- FEN: `rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -0.13: Nxg5 e6 Qd2 h6 Nf3 exd5 h3 O-O e3 Re8
  - -2.72: Ne5 c5 e3 cxd4 exd4 f6 Nc4 Nf7 h4 O-O
  - -3.33: e3 Nxf3+ Qxf3 O-O Rc1 c5 dxc6 Nxc6 Be2 Kh8
  - -3.42: Nd2 c5 e3 cxd4 exd4 h5 Bd3 Na6 f4 Nh7
  - -3.47: Qa4+ Bd7 Qb3 Nxf3+ gxf3 c5 dxc5 Qa5 e4 Qxc5
- Fascia: 244 partite; vince il Bianco 41.4%, patta 10.7%, vince il Nero 48.0%
- Mosse più giocate: Nxg5 100.0%
- Avversario: **Nxg5** (100.0%, 244 partite, solida)
  - Base (mossa): Il Bianco prende in g5 un cavallo con un suo cavallo senza che l'avversario possa riprendere subito: da lì il cavallo controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in g5 un cavallo con un suo cavallo senza che l'avversario possa riprendere subito: da lì il cavallo controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f3e5]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f3g5]] compare nel 100% delle partite [[f:6]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'83,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"g5","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"f3g5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"g5","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"f3g5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"f3g5"} [5] {"a":"f3g5","b":"f3e5","distacco":"sensibile","pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":100,"pos":"rnbqk2r/ppp1ppbp/6p1/3P2n1/3P4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3g5"} [7] {"level":5,"percent":83.60655737704919,"pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 152: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O

- FEN: `rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.23: e4 a6 Be2 b5 Qb3 c5 dxc5 Bb7 O-O Nxe4
  - 0.00: Bf4 c6 e4 Qa5 Bd3 Bg4 Be3 Na6 O-O Nb4
  - -0.05: h3 Bf5 e3 a6 Qb3 Nc6 Be2 b5 Bd2 Qd6
  - -0.09: e3 a6 Be2 b5 Qb3 c5 dxc5 Nbd7 Qa3 Bb7
  - -0.12: g3 Be6 Qa4 Nd5 Bg2 Nb6 Qb5 Nc6 O-O Nxd4
- Fascia: 578 partite; vince il Bianco 46.4%, patta 11.2%, vince il Nero 42.4%
- Mosse più giocate: e4 90.3%, Bf4 5.9%, Bg5 2.6%, e3 0.5%, g3 0.3%
- Avversario: **e4** (90.3%, 522 partite, solida)
  - Base (mossa): Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:3]]. Ora l'alfiere in c8 non ha più libera la casa f5, controllata dal pedone in e4 [[f:4]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Russian Variation» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:c1f4]], anche se la differenza tra le due è piccola [[f:7]][[f:8]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e4]] compare nell'83,6% delle partite [[f:9]]. Aspettati [[l:Q:a7a6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 23,8% delle partite) e l'analisi la sceglie anche lei [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","type":"effetto","uci":"e2e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","type":"effetto","uci":"e2e4"} [4] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","type":"effetto","uci":"e2e4"} [5] {"openingId":"0388cfa581","pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","type":"nome"} [6] {"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","type":"migliore","uci":"e2e4"} [8] {"a":"e2e4","b":"c1f4","distacco":"piccolo","pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":83.57771260997067,"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QP4/2N2N2/PP2PPPP/R1B1KB1R w KQ -","top":true,"type":"frequenza","uci":"e2e4"} [10] {"level":4,"percent":23.788049605411498,"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","top":true,"type":"frequenza","uci":"a7a6"} [11] {"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","type":"migliore","uci":"a7a6"}

## Posizione 153: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bf4 O-O 6. e3 c5

- FEN: `rnbq1rk1/pp2ppbp/5np1/2pp4/2PP1B2/2N1PN2/PP3PPP/R2QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.01: dxc5 Ne4 Rc1 Nd7 cxd5 Qa5 Qc2 Nxc3 bxc3 Nxc5
  - -0.20: Be2 dxc4 Bxc4 cxd4 Qxd4 Nfd7 Qd1 Nb6 Bb3 Qxd1+
  - -0.21: h3 cxd4 exd4 b6 Be2 Bb7 Ne5 dxc4 O-O Nc6
  - -0.26: Rc1 cxd4 exd4 Bg4 Be2 dxc4 Bxc4 Bxf3 Qxf3 Nc6
  - -0.29: Qb3 cxd4 Nxd4 Nc6 cxd5 Na5 Qa3 Nxd5 Bg5 Bxd4
- Fascia: 633 partite; vince il Bianco 41.2%, patta 11.7%, vince il Nero 47.1%
- Mosse più giocate: dxc5 42.5%, Be2 28.4%, cxd5 14.5%, Bd3 3.2%, h3 3.2%
- Fine della linea: copertura

## Posizione 154: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 c6 5. Bg2 d5 6. O-O O-O

- FEN: `rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.10: cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Be3 Nxc3 bxc3 Nc6
  - +0.05: Qa4 Nbd7 cxd5 Nb6 Qd1 cxd5 Bf4 Bf5 Qb3 Rc8
  - 0.00: b3 dxc4 bxc4 c5 Bb2 cxd4 Nxd4 Qb6 Qc2 Nc6
  - 0.00: a4 Be6 cxd5 cxd5 Qb3 Nc6 Qxb7 Na5 Qa6 Bc8
  - 0.00: Ne5 dxc4 Na3 Ng4 Naxc4 Nxe5 Nxe5 Nd7 Nxd7 Qxd7
- Fascia: 3880 partite; vince il Bianco 47.0%, patta 11.6%, vince il Nero 41.4%
- Mosse più giocate: cxd5 30.1%, Nc3 29.4%, b3 11.3%, Nbd2 8.3%, Qb3 6.7%
- Fine della linea: copertura

## Posizione 155: 1. d4 Nf6 2. c4 g6 3. g3 c6 4. Bg2 d5 5. Nf3 Bg7 6. O-O O-O

- FEN: `rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.10: cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Be3 Nxc3 bxc3 Nc6
  - +0.05: Qa4 Nbd7 cxd5 Nb6 Qd1 cxd5 Bf4 Bf5 Qb3 Rc8
  - 0.00: b3 dxc4 bxc4 c5 Bb2 cxd4 Nxd4 Qb6 Qc2 Nc6
  - 0.00: a4 Be6 cxd5 cxd5 Qb3 Nc6 Qxb7 Na5 Qa6 Bc8
  - 0.00: Ne5 dxc4 Na3 Ng4 Naxc4 Nxe5 Nxe5 Nd7 Nxd7 Qxd7
- Fascia: 3880 partite; vince il Bianco 47.0%, patta 11.6%, vince il Nero 41.4%
- Mosse più giocate: cxd5 30.1%, Nc3 29.4%, b3 11.3%, Nbd2 8.3%, Qb3 6.7%
- Fine della linea: copertura

## Posizione 156: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. g3 c6 5. Bg2 d5 6. O-O O-O

- FEN: `rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.10: cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Be3 Nxc3 bxc3 Nc6
  - +0.05: Qa4 Nbd7 cxd5 Nb6 Qd1 cxd5 Bf4 Bf5 Qb3 Rc8
  - 0.00: b3 dxc4 bxc4 c5 Bb2 cxd4 Nxd4 Qb6 Qc2 Nc6
  - 0.00: a4 Be6 cxd5 cxd5 Qb3 Nc6 Qxb7 Na5 Qa6 Bc8
  - 0.00: Ne5 dxc4 Na3 Ng4 Naxc4 Nxe5 Nxe5 Nd7 Nxd7 Qxd7
- Fascia: 3880 partite; vince il Bianco 47.0%, patta 11.6%, vince il Nero 41.4%
- Mosse più giocate: cxd5 30.1%, Nc3 29.4%, b3 11.3%, Nbd2 8.3%, Qb3 6.7%
- Fine della linea: copertura

## Posizione 157: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2 Bg7 5. O-O O-O 6. c4 c6

- FEN: `rnbq1rk1/pp2ppbp/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.10: cxd5 cxd5 Nc3 Ne4 Ne5 Bf5 Be3 Nxc3 bxc3 Nc6
  - +0.05: Qa4 Nbd7 cxd5 Nb6 Qd1 cxd5 Bf4 Bf5 Qb3 Rc8
  - 0.00: b3 dxc4 bxc4 c5 Bb2 cxd4 Nxd4 Qb6 Qc2 Nc6
  - 0.00: a4 Be6 cxd5 cxd5 Qb3 Nc6 Qxb7 Na5 Qa6 Bc8
  - 0.00: Ne5 dxc4 Na3 Ng4 Naxc4 Nxe5 Nxe5 Nd7 Nxd7 Qxd7
- Fascia: 3880 partite; vince il Bianco 47.0%, patta 11.6%, vince il Nero 41.4%
- Mosse più giocate: cxd5 30.1%, Nc3 29.4%, b3 11.3%, Nbd2 8.3%, Qb3 6.7%
- Fine della linea: copertura

## Posizione 158: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6

- FEN: `rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 Nc6 h3 Bf5 Qc1 Bg7 Be2 Nd7 Nbd2 O-O
  - 0.00: Nd2 Bf5 Qc1 Nc6 h3 Bg7 Ngf3 O-O Be2 Nd7
  - 0.00: h3 Bf5 Qc1 Nc6 Nd2 Bg7 Ngf3 O-O Be2 Nd7
  - 0.00: Qc1 Nc6 h3 a5 b3 cxb3 axb3 Bg7 Nf3 O-O
  - 0.00: Be2 Nc6 Qc1 Bg7 h3 a5 b3 cxb3 axb3 Qxb3
- Fascia: 113 partite; vince il Bianco 33.6%, patta 8.0%, vince il Nero 58.4%
- Mosse più giocate: Nd2 75.2%, b3 9.7%, Nf3 8.0%, e4 4.4%, h3 1.8%
- Avversario: **Nd2** (75.2%, 85 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in d2, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in d2, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b1d2]] compare nel 75,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c8f5]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nell'83,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f8g7]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b1d2"} [4] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"b1d2","distacco":"minimo","pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":75.22123893805309,"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [8] {"level":5,"percent":83.52941176470588,"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [9] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","type":"migliore","uci":"f8g7"} [10] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 159: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5 e6 5. b4 a5 6. c3 axb4

- FEN: `rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.16: cxb4 Bd7 Nd2 b6 cxb6 Bxb4 Bc7 Qe7 Nf3 O-O
  - -0.39: Bxb8 b3 Qxb3 Rxb8 Bb5+ Bd7 Nf3 Qa5 a4 Bxb5
  - -0.87: Bb5+ Bd7 Bxd7+ Nbxd7 cxb4 b6 Nf3 bxc5 bxc5 Qa5+
  - -1.57: Qb3 bxc3 Nf3 Bxc5 Bb5+ Nc6 O-O O-O Nxc3 Bd7
  - -1.78: Nf3 Bxc5 Bd3 Nc6 O-O O-O cxb4 Nxb4 Be2 Qe7
- Fascia: 87 partite; vince il Bianco 49.4%, patta 11.5%, vince il Nero 39.1%
- Mosse più giocate: cxb4 98.9%, Bxb8 1.1%
- Avversario: **cxb4** (98.9%, 86 partite, solida)
  - Base (mossa): Il Bianco prende in b4 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone difende il pedone in c5, che l'alfiere in f8 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in b4 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone difende il pedone in c5, che l'alfiere in f8 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f4b8]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:c3b4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 98,9% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b7b6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 44,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8d7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c3b4"} [2] {"kind":"difende","params":{"attaccante":"f8","casa":"c5","chi":"b","con":"p","da":"b4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c3b4"} [3] {"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c3b4"} [5] {"a":"c3b4","b":"f4b8","distacco":"sensibile","pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":98.85057471264368,"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1p3B2/2P1P3/P4PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3b4"} [7] {"level":5,"percent":44.18604651162791,"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b6"} [8] {"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8d7"}

## Posizione 160: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. Nb5 Na6 5. e3 Be7 6. Nf3 O-O

- FEN: `r1bq1rk1/ppp1bppp/n3pn2/1N1p4/3P1B2/4PN2/PPP2PPP/R2QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-cloud-eval`:
  - 0.00: Be2 c6 Nc3 c5 Ne5 Nd7 Nf3
  - -0.12: h3 c6 Nc3 c5 Nb1 Qb6 Qc1 cxd4 exd4 Bd7
  - -0.15: a4 c6 Na3 Qb6 Qb1 c5 c3 Bd7 Nc2 Rac8
  - -0.15: h4 c6 Nc3 Qb6 Rb1 c5 a3 Bd7 Ne5 Be8
  - -0.20: a3 Bd7 Ne5 Be8 c4 c5 Nc3 Qb6 Rb1 Rd8
- Fascia: 243 partite; vince il Bianco 41.2%, patta 9.5%, vince il Nero 49.4%
- Mosse più giocate: Bd3 24.3%, h4 22.2%, Ne5 20.6%, Be2 10.7%, h3 7.0%
- Fine della linea: copertura

## Posizione 161: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3 Bb4 5. Bd3 c5 6. dxc5 Nbd7

- FEN: `r1bqk2r/pp1n1ppp/4pn2/2Pp4/1b3B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 35, fonte `lichess-cloud-eval`:
  - -0.31: Ne2 a6 Bg3 Bxc5 Nd4 O-O O-O Re8 Nb3 Bb4
  - -0.33: Nf3 O-O O-O Bxc3 bxc3 Nxc5 c4 b6 Nd4 Bb7
  - -0.42: Qd2 Nxc5 Nge2 O-O O-O Nfe4 Qd1 Nxc3 Nxc3 f6
  - -0.53: Bg5 h6 Bh4 Bxc3+ bxc3 e5 Ne2 O-O f4 Qa5
  - -0.64: Bg3 Bxc3+ bxc3 Nxc5 Ne2 O-O Bh4 e5 Ng3 Qa5
- Fascia: 72 partite; vince il Bianco 27.8%, patta 11.1%, vince il Nero 61.1%
- Mosse più giocate: Ne2 50.0%, Nf3 36.1%, Bd6 5.6%, a3 2.8%, Bb5 2.8%
- Fine della linea: copertura

## Posizione 162: 1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6 4. e3 Bd6 5. c4 dxc4 6. Bxc4 f5

- FEN: `rnbqk2r/ppp2ppp/3b4/5p2/2BP4/4P3/PP3PPP/RN1QK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-cloud-eval`:
  - 0.00: Qc2 c6 Nf3 O-O Nbd2 g6 h4 Nd7 h5 Kg7
  - 0.00: a4 Nd7 Nc3 O-O Nf3 c6 O-O g6 Qc2 Qe7
  - 0.00: Nf3 Nd7 O-O O-O Nc3 c6 Qc2 g6 Rfd1 Nf6
  - 0.00: Nc3 Nd7 Nf3 O-O a4 c6 O-O g6 Qc2 a5
  - 0.00: Bb3 Nd7 Nd2 O-O Ngf3 c6 O-O g6 Qc2 Nf6
- Fascia: 12 partite; vince il Bianco 41.7%, patta 0.0%, vince il Nero 58.3%
- Mosse più giocate: Nc3 41.7%, Nf3 25.0%, Ne2 16.7%, Bd3 8.3%, Qb3 8.3%
- Fine della linea: dati-insufficienti

## Posizione 163: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.20: O-O Ne2 c5 O-O Nc6 Be3 b6 Rc1 Bb7 Qd2
  - +0.24: c5 Ne2 O-O O-O Nc6 Be3 b6 Qd2 Bb7 Rac1
  - +0.44: a6 Be3 O-O Nf3 c5 O-O Bg4 Be2 b5 h3
  - +0.62: Nc6 Nf3 Na5 Be2 O-O O-O c5 h3 b6 Bf4
  - +0.74: Bd7 Nf3 c5 O-O O-O h3 b5 Be2 Nc6 Be3
- Fascia: 1632 partite; vince il Bianco 44.6%, patta 11.5%, vince il Nero 43.9%
- Mosse più giocate: c5 72.3%, O-O 27.1%, Nc6 0.2%, c6 0.2%, b6 0.1%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:e8g8]] si vede nel 27,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:g1e2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 72,8% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c1e3]] [[f:7]], che difende il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c7c5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":27.38526947605352,"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":72.8310502283105,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"migliore","uci":"c1e3"} [8] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"c1e3"}

## Posizione 164: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: c5 Rb1 O-O Be2 Bg4 O-O cxd4 cxd4 Bxf3 Bxf3
  - +0.45: Bg4 Qb3 c5 Bb5+ Nc6 d5 a6 dxc6 axb5 cxb7
  - +0.46: O-O Be2 c5 O-O Bg4 Be3 Qa5 Rb1 Qxc3 dxc5
- Fascia: 2921 partite; vince il Bianco 44.8%, patta 14.3%, vince il Nero 40.9%
- Mosse più giocate: c5 76.7%, O-O 21.1%, Bg4 2.1%, c6 0.1%, b6 0.0%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il tuo pedone in c5 sfida il pedone bianco in d4 [[f:1]]. Il centro del Bianco non resta in pace.
  - Approfondita: Ecco il contrattacco dal fianco: il pedone in c5 contro il pedone in d4 [[f:1]]. Lasciando c7, apre la strada alla donna in d8 [[f:2]]. L'alternativa [[l:P:c8g4]] resta poco indietro [[f:3]][[f:4]]. Il pedone in d4 adesso è sotto tiro [[f:1]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"c8g4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 165: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Be3

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.26: c5 Nf3 Qa5 Qd2 Nc6 Rb1 cxd4 cxd4 O-O Qxa5
  - +0.61: O-O Nf3 c5 Be2 cxd4 cxd4 Qa5+ Nd2 Qd8 Rc1
  - +0.69: e5 Nf3 Bg4 Be2 O-O O-O Nc6 d5 Na5 Nd2
  - +0.75: c6 h4 Qa5 Qd2 O-O Nf3 c5 Rc1 cxd4 cxd4
  - +0.81: Qd6 h4 e5 h5 O-O Nf3 Bg4 h6 Bf6 Rb1
- Fascia: 704 partite; vince il Bianco 44.6%, patta 10.8%, vince il Nero 44.6%
- Mosse più giocate: c5 77.0%, O-O 22.7%, c6 0.3%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e8g8]], resta poco indietro [[f:5]][[f:6]]. [[l:P:c7c5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 77% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:a1c1]]: la trovi nel 28,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d1d2]] [[f:9]], che difende il pedone in c3 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1B3/P4PPP/R2QKBNR w KQkq -","type":"statico"} [4] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1B3/P4PPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"e8g8","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":76.98863636363636,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P1B3/P4PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [8] {"level":5,"percent":28.155339805825243,"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1B3/P4PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"a1c1"} [9] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1B3/P4PPP/R2QKBNR w KQkq -","type":"migliore","uci":"d1d2"} [10] {"kind":"difende","params":{"attaccante":"","casa":"c3","chi":"","con":"q","da":"d2","pezzo":"p","stato":"scoperto"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1B3/P4PPP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d2"}

## Posizione 166: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. cxd5 Nxd5 6. e4 Nxc3 7. bxc3

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: c5 Rb1 O-O Be2 Bg4 O-O cxd4 cxd4 Bxf3 Bxf3
  - +0.45: Bg4 Qb3 c5 Bb5+ Nc6 d5 a6 dxc6 axb5 cxb7
  - +0.46: O-O Be2 c5 O-O Bg4 Be3 Qa5 Rb1 Qxc3 dxc5
- Fascia: 2921 partite; vince il Bianco 44.8%, patta 14.3%, vince il Nero 40.9%
- Mosse più giocate: c5 76.7%, O-O 21.1%, Bg4 2.1%, c6 0.1%, b6 0.0%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il tuo pedone in c5 sfida il pedone bianco in d4 [[f:1]]. Il centro del Bianco non resta in pace.
  - Approfondita: Ecco il contrattacco dal fianco: il pedone in c5 contro il pedone in d4 [[f:1]]. Lasciando c7, apre la strada alla donna in d8 [[f:2]]. L'alternativa [[l:P:c8g4]] resta poco indietro [[f:3]][[f:4]]. Il pedone in d4 adesso è sotto tiro [[f:1]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"c8g4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 167: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5 Ne4 6. cxd5 Nxg5 7. Nxg5

- FEN: `rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.13: e6 Qd2 exd5 Qe3+ Kf8 Qf4 Bf6 h4 h6 Nf3
  - 0.00: O-O Nf3 c6 Qb3 cxd5 Qxd5 Nc6 Qxd8 Rxd8 e3
  - +0.17: c6 dxc6 Nxc6 e3 e5 d5 Qxg5 dxc6 O-O h4
  - +0.24: e5 Nf3 exd4 Nxd4 O-O e3 c6 Bc4 cxd5 Bxd5
  - +0.54: Nd7 e3 O-O Nge4 Nb6 Qb3 a5 Bb5 a4 Bxa4
- Fascia: 244 partite; vince il Bianco 41.4%, patta 10.7%, vince il Nero 48.0%
- Mosse più giocate: e6 83.6%, e5 5.7%, O-O 5.7%, c6 4.1%, c5 0.4%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando e7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in e6 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando e7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'83,6% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:g5f3]]: la trovi nel 48% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1d2]] [[f:8]], che difende il cavallo in g5 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"e6"},"pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rnbqk2r/ppp2pbp/4p1p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":83.60655737704919,"pos":"rnbqk2r/ppp1ppbp/6p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":5,"percent":48.03921568627451,"pos":"rnbqk2r/ppp2pbp/4p1p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [8] {"pos":"rnbqk2r/ppp2pbp/4p1p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [9] {"kind":"difende","params":{"attaccante":"d8","casa":"g5","chi":"q","con":"q","da":"d2","pezzo":"n","stato":"attaccato"},"pos":"rnbqk2r/ppp2pbp/4p1p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"}

## Posizione 168: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4

- FEN: `rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: a6 Qb3 b5 Be2 c5 dxc5 Bb7 O-O Nxe4 Nxe4
  - +0.20: Nc6 Be2 e5 d5 Nd4 Nxd4 exd4 Qxd4 c6 Qc4
  - +0.35: Bg4 Be3 Nfd7 Rd1 Nc6 Qb5 Nb6 d5 Ne5 Be2
- Fascia: 546 partite; vince il Bianco 46.3%, patta 11.0%, vince il Nero 42.7%
- Mosse più giocate: a6 31.3%, Nc6 26.7%, c6 13.7%, Bg4 9.2%, Na6 6.2%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Russian Variation, Hungarian Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Russian Variation, Hungarian Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:a7a6]] compare nel 31,3% delle partite [[f:6]]. Aspettati [[l:Q:f1e2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 57,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","type":"effetto","uci":"a7a6"} [2] {"openingId":"093182c082","pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","type":"nome"} [3] {"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":31.318681318681318,"pos":"rnbq1rk1/ppp1ppbp/5np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R b KQ -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":5,"percent":57.38636363636363,"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [8] {"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","type":"migliore","uci":"f1e2"}

## Posizione 169: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6 7. Nd2

- FEN: `rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - 0.00: Bg7 Ngf3 O-O Be2 Bf5 Qc1 Nc6 h3 a5 a4
  - 0.00: Bf5 Qc1 Nc6 h3 Bg7 Ngf3 O-O Be2 a5 a4
  - +0.44: Be6 b3 Bf5 Qd1 cxb3 axb3 Bg7 h3 Ne4 g4
  - +0.53: Nc6 e4 Qd8 h3 Bg7 e5 Nd7 b3 cxb3 axb3
  - +0.55: h6 e4 Bg7 Be3 O-O exd5 Bf5 Qc1 Nxd5 Nxc4
- Fascia: 85 partite; vince il Bianco 37.6%, patta 10.6%, vince il Nero 51.8%
- Mosse più giocate: Bf5 83.5%, Bg7 15.3%, Nc6 1.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8f5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:f8g7]] compare nel 15,3% delle partite tra giocatori da 2200 in su [[f:6]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnb1k2r/pp2ppbp/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c8f5","distacco":"minimo","pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":15.294117647058824,"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR b KQkq -","type":"frequenza","uci":"f8g7"} [7] {"pos":"rnb1k2r/pp2ppbp/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 170: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5 e6 5. b4 a5 6. c3 axb4 7. cxb4

- FEN: `rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.09: Bd7 Nd2 b6 cxb6 Bxb4 Bc7 Qe7 Nf3 O-O Be2
  - +0.40: Nc6 Bb5 Bd7 Qb3 d4 Nf3 Nd5 Bxc6 Bxc6 O-O
  - +0.56: Be7 Bxb8 Rxb8 Bb5+ Bd7 Bxd7+ Qxd7 a3 b6 cxb6
- Fascia: 86 partite; vince il Bianco 48.8%, patta 11.6%, vince il Nero 39.5%
- Mosse più giocate: b6 44.2%, Bd7 29.1%, Nc6 24.4%, Ne4 1.2%, Nh5 1.2%
- La tua mossa: **Bd7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in d7 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in d7 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:b8c6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. La mossa [[l:P:c8d7]] compare nel 29,1% delle partite tra giocatori da 2200 in su [[f:5]]. L'analisi risponde con [[l:Q:b1d2]] [[f:6]], che porta in gioco il cavallo [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8d7"} [2] {"pos":"rn1qkb1r/1p1b1ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c8d7"} [4] {"a":"c8d7","b":"b8c6","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":29.069767441860467,"pos":"rnbqkb1r/1p3ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c8d7"} [6] {"pos":"rn1qkb1r/1p1b1ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [7] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rn1qkb1r/1p1b1ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 171: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O

- FEN: `rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: Be3 c5 Ne2 Nc6 O-O b6 Bb5 Na5 Rc1 Bd7
  - +0.17: Ne2 c5 Be3 Nc6 O-O b6 Bb5 Na5 Rc1 Bd7
  - 0.00: Rb1 c5 Ne2 Nc6 Be3 cxd4 cxd4 Qa5+ Qd2 Rd8
  - 0.00: h4 c5 Ne2 Nc6 Be3 cxd4 cxd4 Qa5+ Qd2 Qxd2+
  - 0.00: Nf3 c5 Be3 Nc6 O-O cxd4 cxd4 Bg4 d5 Ne5
- Fascia: 442 partite; vince il Bianco 43.0%, patta 10.6%, vince il Nero 46.4%
- Mosse più giocate: Ne2 83.0%, Be3 10.2%, Nf3 5.2%, Ba3 0.5%, f4 0.5%
- Avversario: **Ne2** (83.0%, 367 partite, solida)
  - Base (mossa): Il cavallo esce in e2 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo esce in e2 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:c1e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:g1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 72,8% delle partite [[f:7]]. Aspettati [[l:Q:c7c5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'84,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [4] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"g1e2","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":72.8310502283105,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"level":4,"percent":84.72135253600501,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"migliore","uci":"c7c5"}

## Posizione 172: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: h3 O-O Be2 cxd4 cxd4 Nc6 Be3 Qa5+ Bd2 Qa3
  - +0.16: Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 cxd4
  - +0.16: Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4
  - +0.08: Bb5+ Nc6 Rb1 O-O d5 Ne5 O-O a6 Be2 Nxf3+
  - 0.00: Bf4 Qa5 Bd2 O-O Be2 Bg4 O-O Rd8 Qc2 Bxf3
- Fascia: 2391 partite; vince il Bianco 45.5%, patta 14.1%, vince il Nero 40.4%
- Mosse più giocate: Be3 29.0%, Bb5+ 26.8%, Rb1 18.2%, Be2 10.4%, Bc4 6.3%
- Avversario: **Be3** (29.0%, 694 partite, solida)
  - Base (mossa): L'alfiere bianco esce in e3 e difende il pedone in d4, attaccato dal pedone in c5 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d8a5]] [[f:3]].
  - Approfondita: L'alfiere in e3 entra in gioco e protegge il centro [[f:1]][[f:2]]. Lasciando c1, apre la strada alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:d8a5]]: la donna attacca il pedone in c3, che non ha difensori [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:h2h3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [5] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [6] {"a":"h2h3","b":"c1e3","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"}
- Avversario: **Bb5+** (26.8%, 641 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in b5: da lì dà scacco al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in b5: da lì dà scacco al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:h2h3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:f1b5]] si vede nel 26,8% delle partite [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 62% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [6] {"a":"h2h3","b":"f1b5","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":26.808866583019658,"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"level":5,"percent":62.03125000000001,"pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **Rb1** (18.2%, 436 partite, solida)
  - Base (mossa): La torre in b1 occupa la colonna b, senza pedoni del Bianco [[f:1]]. Spostando la torre, il Bianco rinuncia all'arrocco dalla parte della donna [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: La torre in b1 occupa la colonna b, senza pedoni del Bianco [[f:1]]. Spostando la torre, il Bianco rinuncia all'arrocco dalla parte della donna [[f:2]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Exchange Variation, Modern Exchange Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:h2h3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:a1b1]] compare nel 18,2% delle partite tra giocatori da 2200 in su [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e8g8]], compare nel 66,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"colonna","params":{"casa":"b1","colonna":"b","tipo":"semiaperta"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"a1b1"} [2] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"a1b1"} [3] {"openingId":"b9b6653d3f","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","type":"nome"} [4] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [6] {"a":"h2h3","b":"a1b1","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":18.235048097030532,"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"a1b1"} [8] {"level":5,"percent":66.94214876033058,"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","type":"migliore","uci":"e8g8"}

## Posizione 173: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Be3 c5

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1B3/P4PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-cloud-eval`:
  - +0.26: Qd2 cxd4 cxd4 Nc6 Nf3 Bg4 Rd1 Bxf3 gxf3 O-O
  - +0.20: Nf3 Bg4 Qd2 cxd4 cxd4 Bxf3 gxf3 Nc6 Rd1 O-O
  - +0.17: Rc1 Qa5 Qd2 cxd4 cxd4 Qxd2+ Bxd2 O-O Nf3 Bg4
  - +0.07: h3 Qa5 Bd2 Qd8 Nf3 cxd4 cxd4 Bxd4 Bb5+ Nc6
  - +0.02: Rb1 Nc6 Bb5 cxd4 cxd4 O-O Ne2 Qa5+ Qd2 Qxd2+
- Fascia: 618 partite; vince il Bianco 44.5%, patta 11.7%, vince il Nero 43.9%
- Mosse più giocate: Rc1 28.2%, Qd2 24.8%, Nf3 15.0%, Bc4 14.9%, Bb5+ 11.7%
- Fine della linea: copertura

## Posizione 174: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. cxd5 Nxd5 6. e4 Nxc3 7. bxc3 c5

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: h3 O-O Be2 cxd4 cxd4 Nc6 Be3 Qa5+ Bd2 Qa3
  - +0.16: Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 cxd4
  - +0.16: Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4
  - +0.08: Bb5+ Nc6 Rb1 O-O d5 Ne5 O-O a6 Be2 Nxf3+
  - 0.00: Bf4 Qa5 Bd2 O-O Be2 Bg4 O-O Rd8 Qc2 Bxf3
- Fascia: 2391 partite; vince il Bianco 45.5%, patta 14.1%, vince il Nero 40.4%
- Mosse più giocate: Be3 29.0%, Bb5+ 26.8%, Rb1 18.2%, Be2 10.4%, Bc4 6.3%
- Fine della linea: copertura

## Posizione 175: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5 Ne4 6. cxd5 Nxg5 7. Nxg5 e6

- FEN: `rnbqk2r/ppp2pbp/4p1p1/3P2N1/3P4/2N5/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.06: Qd2 h6 Nf3 exd5 e3 c6 Bd3 O-O O-O Nd7
  - 0.00: Qc1 h6 Nf3 exd5 e3 O-O Bd3 Bg4 Ne5 Bxe5
  - -0.13: Nf3 exd5 e3 O-O Bd3 c6 O-O a5 h3 Nd7
  - -0.21: h4 exd5 Nf3 h5 Qb3 c6 e3 Nd7 Bd3 O-O
  - -0.25: Qa4+ c6 Nf3 exd5 e3 O-O Rc1 Re8 h3 Be6
- Fascia: 204 partite; vince il Bianco 41.2%, patta 10.3%, vince il Nero 48.5%
- Mosse più giocate: Nf3 48.0%, Qd2 33.3%, dxe6 14.2%, Nxf7 2.0%, h4 1.5%
- Fine della linea: copertura

## Posizione 176: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 a6

- FEN: `rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.14: Be2 b5 Qb3 c5 dxc5 Be6 Qc2 Nbd7 Be3 Rc8
  - +0.12: Qb3 b5 Be2 c5 dxc5 Be6 Qc2 Nbd7 Be3 Rc8
  - +0.10: e5 b5 Qb3 Nfd7 e6 fxe6 Be2 Nf6 O-O Qd6
  - 0.00: Bf4 b5 Qxc7 Qxc7 Bxc7 Bb7 Bd3 b4 Na4 Nxe4
  - -0.10: Qa4 c5 dxc5 Bd7 Qa3 Bc6 Nd2 Nbd7 Be2 Qc7
- Fascia: 176 partite; vince il Bianco 48.3%, patta 13.1%, vince il Nero 38.6%
- Mosse più giocate: Be2 57.4%, e5 15.3%, Bf4 7.4%, Qb3 6.8%, a4 5.7%
- Avversario: **Be2** (57.4%, 101 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c4b3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1e2]] compare nel 57,4% delle partite [[f:6]]. Aspettati [[l:Q:b7b5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"c4b3","distacco":"minimo","pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":57.38636363636363,"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP3PPP/R1B1KB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":5,"percent":100,"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","type":"migliore","uci":"b7b5"}

## Posizione 177: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6 7. Nd2 Bg7

- FEN: `rnb1k2r/pp2ppbp/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - 0.00: h3 O-O Ngf3 Nc6 Be2 Bf5 Qc1 a5 a4 Nd7
  - -0.01: Ngf3 Nc6 h3 O-O Be2 Bf5 Qc1 Nd7 g4 Bd3
  - -0.14: Be2 Bf5 Qc1 Nc6 h3 a5 b3 cxb3 axb3 e5
- Fascia: 13 partite; vince il Bianco 46.2%, patta 23.1%, vince il Nero 30.8%
- Mosse più giocate: e4 46.2%, Ngf3 23.1%, h3 15.4%, b3 7.7%, Qa4+ 7.7%
- Fine della linea: dati-insufficienti

## Posizione 178: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. dxc5 e6 5. b4 a5 6. c3 axb4 7. cxb4 Bd7

- FEN: `rn1qkb1r/1p1b1ppp/4pn2/2Pp4/1P3B2/4P3/P4PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.06: Nd2 b6 cxb6 Bxb4 Bc7 Qe7 Nf3 O-O Be2 Ba4
  - -0.17: a3 b6 cxb6 Bxb4+ Nd2 Ba5 Bc7 Qc8 Nf3 O-O
  - -0.20: a4 b6 Nd2 bxc5 bxc5 Bxc5 Ngf3 O-O Bb5 Qb6
  - -0.20: Nf3 b6 a4 bxc5 bxc5 Bxc5 Nbd2 O-O Bb5 Qb6
  - -0.43: Nc3 b6 Bd3 bxc5 bxc5 Bxc5 a4 O-O Nge2 Nh5
- Fascia: 25 partite; vince il Bianco 32.0%, patta 24.0%, vince il Nero 44.0%
- Mosse più giocate: Nd2 56.0%, a4 12.0%, Qb3 12.0%, Nc3 8.0%, Nf3 8.0%
- Fine della linea: dati-insufficienti

## Posizione 179: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2

- FEN: `rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.32: c5 O-O Nc6 Be3 b6 Rc1 Bb7 d5 Ne5 Bb3
  - +0.37: Nc6 O-O Na5 Bd3 c5 Be3 b6 Rc1 e5 dxe5
  - +0.52: e5 O-O exd4 cxd4 Nc6 e5 Na5 Bd3 Be6 Ba3
  - +0.52: Qd7 O-O b5 Bd3 c5 d5 e6 dxe6 Qxe6 Nf4
  - +0.61: Re8 O-O Nc6 Bg5 Na5 Bd3 c5 Rb1 a6 Be3
- Fascia: 367 partite; vince il Bianco 44.7%, patta 10.1%, vince il Nero 45.2%
- Mosse più giocate: c5 79.8%, Nc6 13.9%, b6 3.3%, c6 1.6%, a6 0.5%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. In c5 il pedone è indifeso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Exchange Variation, Spassky Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c7c5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'84,7% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 66,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"statico"} [4] {"openingId":"1dc2db8ec2","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"nome"} [5] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"migliore","uci":"c7c5"} [7] {"a":"c7c5","b":"b8c6","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":84.72135253600501,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"level":4,"percent":66.76319176319177,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"}

## Posizione 180: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Qa5 Qd2 Nc6 Rb1 cxd4 cxd4 O-O Bd3 Bg4 Qxa5
  - +0.16: Nc6 Rc1 cxd4 cxd4 O-O d5 Ne5 Nxe5 Bxe5 Be2
  - +0.18: Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 Nd7 Rxb7
- Fascia: 787 partite; vince il Bianco 43.3%, patta 16.1%, vince il Nero 40.5%
- Mosse più giocate: Qa5 38.8%, O-O 26.4%, Nc6 25.2%, Bg4 7.4%, cxd4 2.3%
- La tua mossa: **Qa5** (regola: migliore)
  - Base (mossa): La tua donna esce in a5 e attacca il pedone in c3, che non ha difensori [[f:1]]. Da lì difende anche il pedone in c5 [[f:2]].
  - Approfondita: La donna trova una casa attiva: da a5 punta il pedone in c3 [[f:1]]. Intanto protegge il pedone in c5, che il pedone in d4 stava guardando [[f:2]]. Attacco e difesa in una sola mossa [[f:1]][[f:2]]. L'analisi la mette appena davanti a [[l:P:b8c6]] [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"a5","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [3] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"} [4] {"a":"d8a5","b":"b8c6","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 181: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Bb5+

- FEN: `rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.21: Nc6 O-O O-O Be3 Bg4 d5 Ne5 Be2 Nxf3+ Bxf3
  - +0.38: Bd7 Rb1 Qa5 Bxd7+ Nxd7 O-O Nb6 Qb3 O-O Bd2
  - +0.75: Nd7 O-O a6 Bd3 O-O Bg5 b5 a4 cxd4 cxd4
  - +1.66: Kf8 O-O Nc6 d5 Ne5 Nxe5 Bxe5 Be3 Kg7 Rc1
  - +4.86: Qd7 Bxd7+ Bxd7 O-O O-O Be3 Rc8 dxc5 Bc6 Rb1
- Fascia: 640 partite; vince il Bianco 44.8%, patta 13.4%, vince il Nero 41.7%
- Mosse più giocate: Nc6 62.0%, Bd7 30.2%, Nd7 7.7%, Kf8 0.2%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo esce in c6 e da lì ferma lo scacco [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c6 e da lì ferma lo scacco [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c8d7]], resta poco indietro [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 62% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 70,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a1b1]] [[f:8]], che difende l'alfiere in b5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"n"},"pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"c8d7","distacco":"piccolo","pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":62.03125000000001,"pos":"rnbqk2r/pp2ppbp/6p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":70.2020202020202,"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a1b1"} [9] {"kind":"difende","params":{"attaccante":"","casa":"b5","chi":"","con":"r","da":"b1","pezzo":"b","stato":"scoperto"},"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","type":"effetto","uci":"a1b1"}

## Posizione 182: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: O-O Be2 Bg4 O-O cxd4 cxd4 Bxf3 Bxf3 Bxd4 e5
  - +0.45: cxd4 Bb5+ Bd7 cxd4 Qa5+ Qd2 Qxd2+ Bxd2 Bxb5 Rxb5
  - +0.52: Nc6 d5 Bxc3+ Bd2 Bxd2+ Qxd2 Nd4 Nxd4 cxd4 Qxd4
- Fascia: 484 partite; vince il Bianco 49.4%, patta 14.0%, vince il Nero 36.6%
- Mosse più giocate: O-O 66.9%, Nc6 19.4%, cxd4 5.8%, Qa5 4.5%, Bg4 2.1%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c5d4]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nel 66,9% delle partite [[f:5]]. Aspettati [[l:Q:f1e2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'82,5% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c5d4","distacco":"piccolo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":66.94214876033058,"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R b Kkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":82.5,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","type":"migliore","uci":"f1e2"}

## Posizione 183: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 a6 8. Be2

- FEN: `rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.17: b5 Qb3 c5 dxc5 Bb7 O-O Nxe4 Nxe4 Bxe4 Bf4
  - +0.56: e5 dxe5 Ng4 Bg5 Nxe5 Bxd8 Nxc4 O-O-O Be6 Ng5
  - +0.58: Be6 d5 b5 Qb4 Bc8 O-O Qd6 Qa5 Qb6 Qxb6
  - +0.78: Nbd7 e5 Nb6 exf6 Nxc4 fxg7 Kxg7 Bxc4 Bg4 Be2
  - +0.81: Nc6 O-O Bg4 d5 Na5 Qb4 Bxf3 Bxf3 c6 Bg5
- Fascia: 101 partite; vince il Bianco 46.5%, patta 15.8%, vince il Nero 37.6%
- Mosse più giocate: b5 100.0%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in b5 mette sotto tiro la donna in c4, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa il pedone in b5 mette sotto tiro la donna in c4, che vale più del pedone [[f:1]]. Ora il cavallo in c3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e7e5]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:b7b5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 100% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c4b3]], compare nell'84,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"b5","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","type":"effetto","uci":"b7b5"} [2] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","type":"effetto","uci":"b7b5"} [3] {"pos":"rnbq1rk1/2p1ppbp/p4np1/1p6/2QPP3/2N2N2/PP2BPPP/R1B1K2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","type":"migliore","uci":"b7b5"} [5] {"a":"b7b5","b":"e7e5","distacco":"piccolo","pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":100,"pos":"rnbq1rk1/1pp1ppbp/p4np1/8/2QPP3/2N2N2/PP2BPPP/R1B1K2R b KQ -","top":true,"type":"frequenza","uci":"b7b5"} [7] {"level":5,"percent":84.15841584158416,"pos":"rnbq1rk1/2p1ppbp/p4np1/1p6/2QPP3/2N2N2/PP2BPPP/R1B1K2R w KQ -","top":true,"type":"frequenza","uci":"c4b3"} [8] {"pos":"rnbq1rk1/2p1ppbp/p4np1/1p6/2QPP3/2N2N2/PP2BPPP/R1B1K2R w KQ -","type":"migliore","uci":"c4b3"}

## Posizione 184: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.21: Be3 Nc6 O-O b6 Qd2 Bb7 Rfd1 Na5 Bd3 Rc8
  - +0.17: O-O Nc6 Be3 b6 Qd2 Bb7 Rfd1 Na5 Bd3 Rc8
  - 0.00: d5 Nd7 a4 f5 d6+ Kh8 Bg5 Bf6 Bh6 Bg7
  - 0.00: f3 cxd4 cxd4 Nc6 Be3 Na5 Bd3 Nc6 Bc4
  - 0.00: h4 Nc6 Be3 cxd4 cxd4 Na5 Bb3 h5 O-O Nxb3
- Fascia: 784 partite; vince il Bianco 45.9%, patta 11.7%, vince il Nero 42.3%
- Mosse più giocate: O-O 68.0%, Be3 30.0%, h4 1.0%, Rb1 0.3%, d5 0.3%
- Avversario: **O-O** (68.0%, 533 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c1e3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e1g1]] compare nel 68% delle partite [[f:5]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 76,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"migliore","uci":"c1e3"} [4] {"a":"c1e3","b":"e1g1","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":67.98469387755102,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":76.67910447761194,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"migliore","uci":"b8c6"}
- Avversario: **Be3** (30.0%, 235 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3: da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3: da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c1e3]] compare nel 30% delle partite tra giocatori da 2200 in su [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8c6]], compare nel 64,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"effetto","uci":"c1e3"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"e1g1","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":29.97448979591837,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"frequenza","uci":"c1e3"} [8] {"level":5,"percent":64.21319796954315,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","type":"migliore","uci":"b8c6"}

## Posizione 185: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.17: Qd2 Nc6 Rb1 cxd4 cxd4 O-O Qxa5 Nxa5 Bd3 Bg4
  - +0.02: Nd2 O-O Be2 Qxc3 Rc1 Qb4 Rxc5 Nc6 Rc4 Qb2
  - 0.00: Bd2 Bg4 Rb1 Qxa2 d5 Nd7 Ra1 Qb2 Rb1
- Fascia: 305 partite; vince il Bianco 42.0%, patta 17.4%, vince il Nero 40.7%
- Mosse più giocate: Qd2 84.6%, Qb3 6.2%, Bd2 2.6%, Rc1 2.0%, Nd2 1.6%
- Avversario: **Qd2** (84.6%, 258 partite, solida)
  - Base (mossa): La donna bianca si mette in d2 e difende il pedone in a2 [[f:1]]. Con l'alfiere già uscito, anche l'arrocco lungo è più vicino [[f:2]].
  - Approfondita: La donna fa un passo per coprire il pedone in a2, che la tua donna guardava [[f:1]]. Libera anche la strada per l'arrocco lungo [[f:2]]. L'analisi la mette appena davanti a [[l:P:f3d2]] [[f:3]][[f:4]]. La tua mossa può essere [[l:Q:e8g8]], l'arrocco corto [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"a5","casa":"a2","chi":"q","con":"q","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"f3d2","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [6] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 186: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Bb5+ Nc6

- FEN: `r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.15: Rb1 O-O d5 a6 Be2 Ne5 Nxe5 Bxe5 O-O Bxc3
  - +0.10: O-O O-O Be3 Bg4 Bxc6 bxc6 Rc1 Qa5 Qc2 f5
  - 0.00: Bxc6+ bxc6 O-O cxd4 cxd4 c5 Be3 cxd4 Nxd4 O-O
  - 0.00: Bd2 cxd4 cxd4 Bxd4 Nxd4 Qxd4 Bxc6+ bxc6 O-O O-O
  - 0.00: d5 Qa5 Rb1 Bxc3+ Bd2 a6 Bxc6+ bxc6 dxc6 Be6
- Fascia: 396 partite; vince il Bianco 43.7%, patta 15.2%, vince il Nero 41.2%
- Mosse più giocate: O-O 70.2%, d5 12.9%, Bxc6+ 8.8%, Rb1 3.5%, Be3 1.8%
- Avversario: **O-O** (70.2%, 278 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:a1b1]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e1g1]] compare nel 70,2% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e8g8]], compare nel 78,1% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a1b1"} [4] {"a":"a1b1","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":70.2020202020202,"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":78.05755395683454,"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 187: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.18: Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4 Be3 Nc6
  - 0.00: h3 Nc6 d5 Ne5 Nxe5 Bxe5 Qc2 f5 Bd3 Qd6
  - 0.00: Bb5 cxd4 cxd4 Bg4 O-O Bxf3 Qxf3 Qxd4 Bb2 Qd8
- Fascia: 400 partite; vince il Bianco 45.5%, patta 15.0%, vince il Nero 39.5%
- Mosse più giocate: Be2 82.5%, Be3 7.2%, Bc4 3.5%, Qd2 2.8%, h3 1.8%
- Avversario: **Be2** (82.5%, 330 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:h2h3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:f1e2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'82,5% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 42,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c5d4]] [[f:8]], che prende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","type":"effetto","uci":"f1e2"} [3] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"h2h3","distacco":"piccolo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":82.5,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/1RBQKB1R w K -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":5,"percent":42.297650130548305,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","type":"migliore","uci":"c5d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","type":"effetto","uci":"c5d4"}

## Posizione 188: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 a6 8. Be2 b5

- FEN: `rnbq1rk1/2p1ppbp/p4np1/1p6/2QPP3/2N2N2/PP2BPPP/R1B1K2R w KQ -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.18: Qb3 c5 dxc5 Bb7 e5 Nfd7 Be3 Nxe5 Nxe5 Bxe5
  - -0.07: Qd3 c5 dxc5 Qxd3 Bxd3 Rd8 Ke2 Nc6 e5 Nd7
  - -0.75: Qb4 Nc6 Qc5 Qd6 Qxd6 exd6 Bg5 Re8 Rc1 Bb7
  - -0.81: Qc5 Bb7 Bg5 h6 Bh4 g5 Bg3 Nxe4 Nxe4 Bxe4
  - -3.07: Nxb5 axb5 Qc2 b4 e5 Nd5 h4 h5 O-O Bf5
- Fascia: 101 partite; vince il Bianco 46.5%, patta 15.8%, vince il Nero 37.6%
- Mosse più giocate: Qb3 84.2%, Qd3 14.9%, Qc5 1.0%
- Fine della linea: copertura

## Posizione 189: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.19: Nc6 Be3 b6 Qd2 Bb7 Rfd1 Rc8 Rac1 e6 Bg5
  - +0.23: e6 d5 exd5 Bxd5 Nd7 Be3 Nf6 Bxc5 Re8 Nf4
  - +0.37: Bg4 f3 Bd7 Rb1 Nc6 Be3 Qc7 h4 cxd4 cxd4
- Fascia: 536 partite; vince il Bianco 44.4%, patta 13.2%, vince il Nero 42.4%
- Mosse più giocate: Nc6 76.7%, cxd4 13.4%, Qc7 3.5%, Qa5 2.1%, Nd7 1.1%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8c6]] compare nel 76,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c1e3]], compare nel 95% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":76.67910447761194,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":95,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"migliore","uci":"c1e3"}

## Posizione 190: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. Be3

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.15: Nc6 O-O b6 Bb5 Bb7 Rc1 Na5 f3 Rc8 h4
  - +0.32: e6 O-O Nc6 Qd2 Qa5 Qb2 Qc7 Rad1 Bd7 h4
  - +0.41: cxd4 cxd4 Qa5+ Bd2 Qd8 O-O Nc6 Be3 Bg4 f3
- Fascia: 394 partite; vince il Bianco 45.9%, patta 9.6%, vince il Nero 44.4%
- Mosse più giocate: Nc6 64.2%, cxd4 18.5%, Qa5 9.4%, Qc7 5.3%, Bg4 1.0%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8c6]] compare nel 64,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e1g1]], compare nell'85,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"piccolo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":64.21319796954315,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R b KQ -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":85.48621190130625,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -","type":"migliore","uci":"e1g1"}

## Posizione 191: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.26: O-O Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+
  - +0.30: Nc6 Rb1 a6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 e6 Bd3
  - +0.38: cxd4 cxd4 Qxd2+ Kxd2 Nc6 Rb1 O-O Bd3 Rd8 d5
  - +0.39: Nd7 Bd3 b6 h4 cxd4 cxd4 Nc5 Bc4 Qxd2+ Nxd2
  - +0.45: Bg4 Rb1 a6 Rxb7 Nc6 Bc4 Rc8 Bd5 Bxf3 gxf3
- Fascia: 267 partite; vince il Bianco 41.9%, patta 17.2%, vince il Nero 40.8%
- Mosse più giocate: Nc6 55.8%, O-O 35.2%, cxd4 5.2%, Bg4 3.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto: il re in g8 e la torre in f8 [[f:1]]. Il re si toglie dal centro e la torre esce dall'angolo.
  - Approfondita: Con l'arrocco il re va al riparo dietro l'alfiere e la torre si avvicina al centro [[f:1]]. Una sola mossa sistema re e torre [[f:1]]. Tra questa mossa e [[l:P:b8c6]] l'analisi vede una differenza minima [[f:2]][[f:3]]. Se il Bianco gioca [[l:Q:a1c1]], la torre va a difendere il pedone in c3 [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"b8c6","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"migliore","uci":"a1c1"} [5] {"kind":"difende","params":{"attaccante":"a5","casa":"c3","chi":"q","con":"r","da":"c1","pezzo":"p","stato":"attaccato"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"a1c1"}

## Posizione 192: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Bb5+ Nc6 9. O-O

- FEN: `r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.11: O-O Be3 Bg4 Bxc6 bxc6 Rc1 Qa5 Qc2 f5 exf5
  - +0.32: cxd4 cxd4 O-O Be3 Bg4 Bxc6 bxc6 Rc1 Qa5 Qc2
  - +0.52: Qa5 Qb3 cxd4 cxd4 O-O Bxc6 bxc6 Ba3 Re8 Qe3
  - +0.56: a6 Bxc6+ bxc6 Qa4 cxd4 cxd4 O-O Bf4 Qd7 Rac1
  - +0.58: Bd7 Rb1 O-O Be2 Na5 Be3 Rc8 d5 e6 Bg5
- Fascia: 278 partite; vince il Bianco 47.5%, patta 13.7%, vince il Nero 38.8%
- Mosse più giocate: O-O 78.1%, cxd4 15.1%, Qa5 3.6%, a6 1.4%, Bd7 0.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c5d4]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 78,1% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:b5c6]]: la trovi nel 57,6% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c1e3]] [[f:7]], che difende il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c5d4","distacco":"piccolo","pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":78.05755395683454,"pos":"r1bqk2r/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":57.6036866359447,"pos":"r1bq1rk1/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 w - -","type":"migliore","uci":"c1e3"} [8] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 w - -","type":"effetto","uci":"c1e3"}

## Posizione 193: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.14: cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4 Bg5 h6 Be3
  - +0.22: Bg4 O-O cxd4 cxd4 Bxf3 Bxf3 Bxd4 Rxb7 Nc6 Qa4
  - +0.25: Nc6 d5 Ne5 Nxe5 Bxe5 Qd2 e6 f4 Bc7 O-O
- Fascia: 383 partite; vince il Bianco 46.7%, patta 14.6%, vince il Nero 38.6%
- Mosse più giocate: Nc6 42.3%, cxd4 34.5%, b6 9.4%, Qa5 8.4%, Bg4 3.4%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il pedone in c3, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il pedone in c3, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c8g4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:c5d4]] si vede nel 34,5% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c3d4]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","type":"effetto","uci":"c5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","type":"effetto","uci":"c5d4"} [3] {"pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"c8g4","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":34.46475195822455,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/3PP3/2P2N2/P3BPPP/1RBQK2R b K -","type":"frequenza","uci":"c5d4"} [7] {"level":5,"percent":100,"pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","top":true,"type":"frequenza","uci":"c3d4"} [8] {"pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","type":"migliore","uci":"c3d4"}

## Posizione 194: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6

- FEN: `r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.25: Be3 b6 Rc1 Bb7 Bb5 Rc8 Qd2 e6 Rfd1 Na5
  - -0.03: dxc5 Qc7 Nf4 Qe5 Qa4 e6 Bb5 Bd7 Nd3 Qf6
  - -0.09: Bd5 Na5 dxc5 Qc7 Be3 e6 Bb3 b6 cxb6 axb6
- Fascia: 420 partite; vince il Bianco 42.4%, patta 13.3%, vince il Nero 44.3%
- Mosse più giocate: Be3 95.0%, Bb2 1.9%, d5 1.9%, dxc5 0.5%, e5 0.5%
- Avversario: **Be3** (95.0%, 399 partite, solida)
  - Base (mossa): L'alfiere esce in e3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d4c5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c1e3]] compare nel 95% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c8g4]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 32,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b7b6]] [[f:9]], che difende il pedone in c5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"effetto","uci":"c1e3"} [4] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"d4c5","distacco":"piccolo","pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":95,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"level":5,"percent":32.69230769230769,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","top":true,"type":"frequenza","uci":"c8g4"} [9] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"b7b6"} [10] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"p","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"}

## Posizione 195: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. Be3 Nc6

- FEN: `r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.14: O-O b6 dxc5 Qc7 Nd4 Ne5 Nb5 Qb8 Be2 bxc5
  - 0.00: Rc1 cxd4 cxd4 Qa5+ Qd2 Qxd2+ Kxd2 Rd8 Rhd1 Bxd4
  - 0.00: h4 cxd4 cxd4 Qa5+ Kf1 h5 Rc1 Qa3 Rc3 Qd6
- Fascia: 689 partite; vince il Bianco 45.4%, patta 10.4%, vince il Nero 44.1%
- Mosse più giocate: O-O 85.5%, Rc1 5.8%, Qd2 4.4%, h4 2.8%, f3 0.6%
- Avversario: **O-O** (85.5%, 589 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a1c1]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'85,5% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 32,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b7b6]] [[f:7]], che difende il pedone in c5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"a1c1","distacco":"minimo","pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":85.48621190130625,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2QK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":32.69230769230769,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","top":true,"type":"frequenza","uci":"c8g4"} [7] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"b7b6"} [8] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"p","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"}

## Posizione 196: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O

- FEN: `rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.26: Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+ Bxc8
  - 0.00: Rb1 b6 Rc1 Nd7 Bd3 Ba6 Bxa6 Qxa6 Qe2 Qa4
  - 0.00: h4 Nc6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 Rd8 Bc4 Bd7
  - 0.00: Bc4 Bg4 Rb1 Nc6 Rb5 Qc7 d5 Bxf3 gxf3 Nd4
  - -0.13: Bd3 Rd8 Rc1 Bg4 Ng5 Nc6 d5 Ne5 h3 Nxd3+
- Fascia: 115 partite; vince il Bianco 32.2%, patta 20.0%, vince il Nero 47.8%
- Mosse più giocate: Rc1 40.9%, Be2 27.0%, Rb1 17.4%, Bc4 8.7%, Rd1 3.5%
- Fine della linea: copertura

## Posizione 197: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Bb5+ Nc6 9. O-O O-O

- FEN: `r1bq1rk1/pp2ppbp/2n3p1/1Bp5/3PP3/2P2N2/P4PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - +0.05: Be3 Bg4 Bxc6 bxc6 Rc1 Qa5 Qc2 f5 exf5 Bxf3
  - +0.01: Bxc6 bxc6 Qc2 cxd4 cxd4 Bg4 Ne5 Qxd4 Bb2 Qb6
  - 0.00: Ba3 cxd4 Bxc6 bxc6 cxd4 Bg4 Bc5 Rb8 Qa4 Bxf3
- Fascia: 217 partite; vince il Bianco 45.6%, patta 13.8%, vince il Nero 40.6%
- Mosse più giocate: Bxc6 57.6%, Be3 18.4%, d5 11.1%, Bb2 3.2%, Ba3 2.3%
- Fine della linea: copertura

## Posizione 198: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4

- FEN: `rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.10: cxd4 Qa5+ Bd2 Qxa2 O-O Bg4 Bg5 h6 Be3 Nc6
  - -0.27: Nxd4 b6 Bg5 Bb7 f3 Nd7 O-O Nc5 Qd2 a6
  - -2.22: c4 Na6 O-O Nc5 Bd3 Re8 Ba3 Nxd3 Qxd3 e5
- Fascia: 132 partite; vince il Bianco 43.9%, patta 12.9%, vince il Nero 43.2%
- Mosse più giocate: cxd4 100.0%
- Avversario: **cxd4** (100.0%, 132 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:f3d4]], resta poco indietro [[f:4]][[f:5]]. [[l:P:c3d4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 100% delle partite [[f:6]]. Aspettati [[l:Q:d8a5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 72,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","type":"effetto","uci":"c3d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","type":"effetto","uci":"c3d4"} [3] {"pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","type":"migliore","uci":"c3d4"} [5] {"a":"c3d4","b":"f3d4","distacco":"piccolo","pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":100,"pos":"rnbq1rk1/pp2ppbp/6p1/8/3pP3/2P2N2/P3BPPP/1RBQK2R w K -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"level":5,"percent":72.3404255319149,"pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","top":true,"type":"frequenza","uci":"d8a5"} [8] {"pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","type":"migliore","uci":"d8a5"}

## Posizione 199: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3

- FEN: `r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.20: b6 Rc1 Bb7 Bb5 Rc8 Bxc6 Bxc6 d5 Bd7 Qd2
  - +0.21: Na5 Bd3 b6 Rb1 cxd4 cxd4 e6 Qd2 Bb7 Bg5
  - +0.27: Bg4 f3 Bd7 Rb1 Qc7 Bf4 Qc8 d5 Na5 Bd3
  - +0.33: e6 dxc5 Ne5 Qxd8 Rxd8 Bb3 b6 cxb6 Ba6 Rfe1
  - +0.40: cxd4 cxd4 Na5 Bd3 Nc6 e5 Nb4 Be4 Nd5 Qb3
- Fascia: 988 partite; vince il Bianco 43.4%, patta 11.6%, vince il Nero 44.9%
- Mosse più giocate: Bg4 32.7%, b6 23.0%, cxd4 11.3%, Na5 10.8%, Qc7 9.7%
- La tua mossa: **b6** (regola: migliore)
  - Base (mossa): Il pedone in b6 difende il pedone in c5, che il pedone in d4 attacca [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in b6 difende il pedone in c5, che il pedone in d4 attacca [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c6a5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b7b6]] compare nel 23% delle partite tra giocatori da 2200 in su [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:d4c5]], che compare nel 29,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a1c1]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"p","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"} [3] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"b7b6"} [5] {"a":"b7b6","b":"c6a5","distacco":"minimo","pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":22.975708502024293,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"frequenza","uci":"b7b6"} [7] {"level":5,"percent":29.74137931034483,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"d4c5"} [8] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"migliore","uci":"a1c1"}

## Posizione 200: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. Be3 Nc6 10. O-O

- FEN: `r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.20: b6 Rc1 Bb7 Bb5 Rc8 Bxc6 Bxc6 d5 Bd7 Qd2
  - +0.21: Na5 Bd3 b6 Rb1 cxd4 cxd4 e6 Qd2 Bb7 Bg5
  - +0.27: Bg4 f3 Bd7 Rb1 Qc7 Bf4 Qc8 d5 Na5 Bd3
  - +0.33: e6 dxc5 Ne5 Qxd8 Rxd8 Bb3 b6 cxb6 Ba6 Rfe1
  - +0.40: cxd4 cxd4 Na5 Bd3 Nc6 e5 Nb4 Be4 Nd5 Qb3
- Fascia: 988 partite; vince il Bianco 43.4%, patta 11.6%, vince il Nero 44.9%
- Mosse più giocate: Bg4 32.7%, b6 23.0%, cxd4 11.3%, Na5 10.8%, Qc7 9.7%
- La tua mossa: **b6** (regola: migliore)
  - Base (mossa): Il pedone in b6 difende il pedone in c5, che il pedone in d4 attacca [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in b6 difende il pedone in c5, che il pedone in d4 attacca [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c6a5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b7b6]] compare nel 23% delle partite tra giocatori da 2200 in su [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:d4c5]], che compare nel 29,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a1c1]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"p","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"} [3] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"b7b6"} [5] {"a":"b7b6","b":"c6a5","distacco":"minimo","pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":22.975708502024293,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"frequenza","uci":"b7b6"} [7] {"level":5,"percent":29.74137931034483,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"d4c5"} [8] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"migliore","uci":"a1c1"}

## Posizione 201: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4

- FEN: `rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.12: Qa5+ Bd2 Qxa2 O-O Bg4 Be3 Nc6 d5 Bxf3 Bxf3
  - +0.30: Bg4 Be3 Qa5+ Qd2 Nc6 Qxa5 Nxa5 O-O Rac8 Rfc1
  - +0.76: b6 O-O Bb7 d5 Nd7 Be3 Qc7 Re1 Rac8 Qa4
  - +0.78: a6 O-O b5 a4 Bg4 d5 Nd7 axb5 axb5 Be3
  - +0.85: Nc6 d5 Ne5 O-O Nxf3+ Bxf3 Qa5 Qc2 Be5 Be2
- Fascia: 141 partite; vince il Bianco 44.7%, patta 12.8%, vince il Nero 42.6%
- Mosse più giocate: Qa5+ 72.3%, Nc6 15.6%, b6 5.7%, Bg4 4.3%, e6 1.4%
- La tua mossa: **Qa5+** (regola: migliore)
  - Base (mossa): La donna in a5 dà scacco al re e insieme attacca il pedone in a2, che nessun pezzo protegge, e controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in a5 dà scacco al re e insieme attacca il pedone in a2, che nessun pezzo protegge, e controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c8g4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d8a5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 72,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c1d2]], compare nel 62,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"a2","casa2":"","chi":"a5","chiPezzo":"q","con":"q","da":"a5","perche1":"senza-difesa","perche2":"","pezzo1":"p","pezzo2":"","scacco":"si"},"pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","type":"effetto","uci":"d8a5"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"a5","pezzo":"q"},"pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","type":"effetto","uci":"d8a5"} [3] {"pos":"rnb2rk1/pp2ppbp/6p1/q7/3PP3/5N2/P3BPPP/1RBQK2R w K -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","type":"migliore","uci":"d8a5"} [5] {"a":"d8a5","b":"c8g4","distacco":"piccolo","pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":72.3404255319149,"pos":"rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/1RBQK2R b K -","top":true,"type":"frequenza","uci":"d8a5"} [7] {"level":5,"percent":62.745098039215684,"pos":"rnb2rk1/pp2ppbp/6p1/q7/3PP3/5N2/P3BPPP/1RBQK2R w K -","top":true,"type":"frequenza","uci":"c1d2"} [8] {"pos":"rnb2rk1/pp2ppbp/6p1/q7/3PP3/5N2/P3BPPP/1RBQK2R w K -","type":"migliore","uci":"c1d2"}

## Posizione 202: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3 b6

- FEN: `r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.25: Rc1 Bb7 Bb5 Rc8 Qd2 Qd6 d5 Ne5 f4 Ng4
  - +0.23: Bb5 Bb7 Rc1 Rc8 Qd2 Qd6 d5 Ne5 f4 Ng4
  - +0.21: Qd2 Bb7 Rfd1 Na5 Bd3 Rc8 Rac1 e6 Bg5 Bf6
  - +0.14: f3 Bb7 Rc1 e6 Qd2 Qe7 Rfd1 Rfd8 Bg5 Bf6
  - +0.13: dxc5 Qc7 Nd4 Ne5 Nb5 Qb8 Be2 bxc5 Rb1 a6
- Fascia: 232 partite; vince il Bianco 34.9%, patta 12.9%, vince il Nero 52.2%
- Mosse più giocate: dxc5 29.7%, Qd2 22.4%, Rc1 15.5%, Rb1 8.2%, f3 5.2%
- Avversario: **dxc5** (29.7%, 69 partite, solida)
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:a1c1]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d4c5]] compare nel 29,7% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d8c7]], compare nell'87% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"effetto","uci":"d4c5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"effetto","uci":"d4c5"} [3] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"migliore","uci":"a1c1"} [5] {"a":"a1c1","b":"d4c5","distacco":"minimo","pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":29.74137931034483,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"d4c5"} [7] {"level":5,"percent":86.95652173913044,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","top":true,"type":"frequenza","uci":"d8c7"} [8] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"d8c7"}

## Posizione 203: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. Be3 Nc6 10. O-O b6

- FEN: `r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.25: Rc1 Bb7 Bb5 Rc8 Qd2 Qd6 d5 Ne5 f4 Ng4
  - +0.23: Bb5 Bb7 Rc1 Rc8 Qd2 Qd6 d5 Ne5 f4 Ng4
  - +0.21: Qd2 Bb7 Rfd1 Na5 Bd3 Rc8 Rac1 e6 Bg5 Bf6
  - +0.14: f3 Bb7 Rc1 e6 Qd2 Qe7 Rfd1 Rfd8 Bg5 Bf6
  - +0.13: dxc5 Qc7 Nd4 Ne5 Nb5 Qb8 Be2 bxc5 Rb1 a6
- Fascia: 232 partite; vince il Bianco 34.9%, patta 12.9%, vince il Nero 52.2%
- Mosse più giocate: dxc5 29.7%, Qd2 22.4%, Rc1 15.5%, Rb1 8.2%, f3 5.2%
- Fine della linea: copertura

## Posizione 204: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4 Qa5+

- FEN: `rnb2rk1/pp2ppbp/6p1/q7/3PP3/5N2/P3BPPP/1RBQK2R w K -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.17: Bd2 Qxa2 O-O Bd7 Rxb7 Rc8 Qa1 Qxa1 Rxa1 a5
  - +0.15: Qd2 Qxd2+ Bxd2 b6 Rc1 Bb7 Bd3 Rd8 Ke2 Bxd4
  - -0.82: Kf1 Qxa2 Be3 a5 Nd2 b5 Bxb5 Ba6 Bxa6 Nxa6
  - -1.08: Nd2 Bxd4 O-O Rd8 Qc2 Qc5 Qxc5 Bxc5 Nb3 Bb6
  - -5.01: Rb4 Qxb4+ Bd2 Qb2 O-O Bg4 d5 Qxa2 Bg5 Nd7
- Fascia: 102 partite; vince il Bianco 43.1%, patta 10.8%, vince il Nero 46.1%
- Mosse più giocate: Bd2 62.7%, Qd2 37.3%
- Fine della linea: copertura

## Posizione 205: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3 b6 11. dxc5

- FEN: `r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.11: Qc7 Nd4 Ne5 Nb5 Qb8 Be2 bxc5 f4 Ng4 Bxc5
  - +0.44: Bb7 cxb6 Na5 Bd3 axb6 Rb1 Ba6 Bxa6 Rxa6 Rxb6
  - +0.46: bxc5 Qxd8 Rxd8 Bxc5 Bb7 f3 Na5 Bb5 a6 Ba4
  - +0.57: Bd7 cxb6 axb6 Rb1 Ne5 Bxb6 Qc8 Bd5 Ba4 Qd2
  - +0.67: Na5 Qxd8 Rxd8 Bd5 Bb7 Bxb7 Nxb7 cxb6 axb6 a4
- Fascia: 69 partite; vince il Bianco 26.1%, patta 20.3%, vince il Nero 53.6%
- Mosse più giocate: Qc7 87.0%, bxc5 10.1%, Na5 1.4%, Ne5 1.4%
- La tua mossa: **Qc7** (regola: migliore)
  - Base (mossa): Con questa mossa la donna in c7 controlla la casa e5 al centro e difende il cavallo in c6, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa la donna in c7 controlla la casa e5 al centro e difende il cavallo in c6, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c8b7]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d8c7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'87% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:c5b6]]: la trovi nel 57,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e2d4]] [[f:8]], che occupa la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"c7","pezzo":"q"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"d8c7"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c6","chi":"","con":"q","da":"c7","pezzo":"n","stato":"scoperto"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"d8c7"} [3] {"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"d8c7"} [5] {"a":"d8c7","b":"c8b7","distacco":"piccolo","pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":86.95652173913044,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","top":true,"type":"frequenza","uci":"d8c7"} [7] {"level":5,"percent":57.377049180327866,"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"c5b6"} [8] {"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"migliore","uci":"e2d4"} [9] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"effetto","uci":"e2d4"}

## Posizione 206: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3 b6 11. dxc5 Qc7

- FEN: `r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.13: Nd4 Ne5 Nb5 Qb8 Be2 bxc5 f4 Ng4 Bxc5 a6
  - 0.00: Bf4 Be5 Bb5 Bb7 cxb6 axb6 Qc1 Na7 Bd3 Nc6
  - 0.00: cxb6 axb6 a4 Ne5 Bb5 Rd8 Qb3 Ng4 Bf4 Be5
  - 0.00: Bb5 Ne5 cxb6 axb6 a4 Rd8 Qb3 Ng4 Bf4 Be5
  - 0.00: Nf4 e6 Nd3 Bb7 f3 Rfd8 Qc2 Na5 Bb5 a6
- Fascia: 61 partite; vince il Bianco 26.2%, patta 21.3%, vince il Nero 52.5%
- Mosse più giocate: cxb6 57.4%, Nd4 36.1%, Rb1 3.3%, Qa4 3.3%
- Fine della linea: copertura
