# Scheda dei fatti: Indian Defense (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b3-indian-defense-d2d4` (classica-tattica), albero `b3-indian-defense-d2d4`
- Metriche: solidità 4 cp, popolarità 15.8%, posizioni da imparare 19, copertura alla mossa 5 1.4%, S 0.30, T 0.00
- Contro: Scelta meno comune: i giocatori da 1400 a 1799 fanno queste mosse di partenza con una frequenza del 16%, contro una del 51% per «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b3-indian-defense-d2d4","type":"metrica","value":0.15761707081919227} [2] {"metric":"popularity","treeId":"b3-queen-s-pawn-game-d2d4","type":"metrica","value":0.5075741356546705}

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
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l3`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:22:19.131Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 73748576 partite; vince il Bianco 49.5%, patta 4.3%, vince il Nero 46.2%
- Mosse più giocate: e4 65.5%, d4 23.9%, c4 2.6%, Nf3 2.4%, e3 1.2%
- Avversario: **d4** (23.9%, 17604451 partite, solida)
  - Base (mossa): Il Bianco apre al centro: il pedone in d4 lo occupa e tiene d'occhio la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il pedone in d4 occupa subito una casa del centro [[f:1]]. Da lì controlla e5 [[f:2]]. Il Nero risponde più spesso con [[l:Q:d7d5]], più di una volta su due [[f:4]]. Un'altra strada è [[l:Q:g8f6]], che sviluppa il cavallo e tiene d'occhio il centro [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 17604451 partite; vince il Bianco 50.3%, patta 4.4%, vince il Nero 45.3%
- Mosse più giocate: d5 50.8%, Nf6 15.8%, e6 8.7%, e5 6.9%, g6 3.7%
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
- Fascia: 2771195 partite; vince il Bianco 48.0%, patta 4.5%, vince il Nero 47.5%
- Mosse più giocate: c4 32.4%, Bf4 21.6%, Nf3 15.7%, Nc3 12.9%, e3 7.0%
- Avversario: **c4** (32.4%, 897480 partite, solida)
  - Base (mossa): Il pedone bianco in c4 controlla la casa d5 [[f:1]]. La tua risposta è [[l:Q:g7g6]], e lasciando g7 apre la strada all'alfiere in f8 [[f:2]].
  - Approfondita: Il pedone in c4 allarga il controllo del Bianco sul centro, puntato su d5 [[f:1]]. La casa c2 si libera e si apre la strada alla donna in d1 [[f:3]]. Se il tuo cavallo in f6 si mette in d5, può essere preso [[f:4]]. La tua mossa è [[l:Q:g7g6]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Bf4** (21.6%, 598624 partite, solida)
  - Base (mossa): Il Bianco fa uscire presto l'alfiere: da f4 controlla la casa e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d5]], che piazza un pedone al centro [[f:3]].
  - Approfondita: L'alfiere si sviluppa in f4 e da lì guarda la casa e5, al centro [[f:1]][[f:2]]. La risposta più frequente del Nero è [[l:Q:g7g6]] [[f:4]]. Nel repertorio si continua invece con [[l:Q:d7d5]]: il pedone occupa d5 e controlla la casa e4 [[f:3]][[f:5]]. Lasciando d7, quel pedone apre anche la strada all'alfiere in c8 e alla donna in d8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":2,"percent":31.38436782822021,"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [6] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Nf3** (15.7%, 434359 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 16,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"38b3fb75bc","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.56473812659319,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Nc3** (12.9%, 357629 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:b1c3]] si gioca nel 14,7% dei casi [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"b1c3","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":14.66709878335572,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":2,"percent":33.315676809156635,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **e3** (7.0%, 195369 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:e2e3]] si vede nel 7% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g7g6]], che compare nel 33,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"a":"g1f3","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":7.049991068834925,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":33.82337597813937,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 3: 1. d4 Nf6 2. c4

- FEN: `rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: e6 g3 Bb4+ Bd2 Be7 Bg2 O-O Nf3 d5 Qc2
  - +0.24: c6 Nf3 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.32: g6 f3 d6 e4 Bg7 Be3 c5 Nc3 O-O Nge2
  - +0.42: Nc6 Nf3 e6 a3 g6 b4 d6 e3 Bg7 Be2
  - +0.43: d6 Nc3 g6 h3 Bg7 e4 e5 d5 Nbd7 Bd3
- Fascia: 933555 partite; vince il Bianco 48.9%, patta 4.6%, vince il Nero 46.5%
- Mosse più giocate: g6 33.0%, e6 30.3%, d5 13.7%, d6 7.0%, e5 5.9%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): Il tuo pedone in g6 fa un passo piccolo sul lato. La casa g7 si libera per l'alfiere in f8 [[f:1]].
  - Approfondita: Niente scontro immediato al centro: lasciando g7, il pedone libera una casa sulla strada del tuo alfiere [[f:1]]. Prima il posto per l'alfiere, poi il resto. La posizione ha il nome «Indian Defense: West Indian Defense» [[f:2]]. L'analisi guarda anche a [[l:P:e7e6]], e la differenza è minima [[f:3]][[f:4]]. Se il Bianco spinge sul lato con [[l:Q:h2h4]], sappi che è una delle strade possibili [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"02fe1e4433","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"}

## Posizione 4: 1. d4 Nf6 2. Bf4

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: d5 e3 e6 Nf3 c5 c3 Bd6 Bb5+ Nc6 O-O
  - 0.00: e6 e3 d5 Nf3 c5 c3 Bd6 Nbd2 O-O dxc5
  - +0.07: g6 e3 Bg7 c3 O-O Nf3 Nh5 Bg5 d5 Nbd2
- Fascia: 598065 partite; vince il Bianco 47.7%, patta 4.4%, vince il Nero 47.9%
- Mosse più giocate: g6 29.3%, d5 24.4%, e6 18.4%, d6 14.6%, c5 6.6%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 occupa il centro [[f:1]]. Da lì controlla la casa e4 [[f:2]].
  - Approfondita: Con il pedone in d5 il Nero lascia il suo segno al centro e tiene d'occhio e4 [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 e alla donna [[f:3]]. La risposta che vedrai più spesso è [[l:Q:e2e3]], in più di una partita su due [[f:4]]. Se il Bianco gioca [[l:Q:e2e3]], la tua mossa è [[l:rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:c7c5]]: il pedone in d4 viene subito sfidato [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":2,"percent":58.43445399451574,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 5: 1. d4 Nf6 2. Nf3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.11: d5 c4 e6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.20: e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.22: g6 c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3
  - +0.23: c6 c4 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.23: b6 g3 e6 c4 Ba6 b3 d5 Bg2 Nbd7 O-O
- Fascia: 496059 partite; vince il Bianco 47.7%, patta 4.8%, vince il Nero 47.5%
- Mosse più giocate: g6 33.5%, d5 29.5%, e6 19.7%, d6 7.6%, c5 3.5%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 33,1% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 23,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"d6a7b54507","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 6: 1. d4 Nf6 2. Nc3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.11: d5 Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O h3
  - +0.30: e6 e4 d5 e5 Nfd7 f4 c5 Nf3 Be7 Be3
  - +0.40: g6 e4 d6 Bf4 Bg7 Qd2 c6 Nf3 O-O h4
  - +0.46: d6 e4 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O a4
  - +0.64: c5 d5 d6 e4 e6 Nge2 exd5 Nxd5 Nxd5 Qxd5
- Fascia: 362817 partite; vince il Bianco 49.1%, patta 4.0%, vince il Nero 46.9%
- Mosse più giocate: d5 32.9%, g6 31.2%, e6 21.6%, d6 5.7%, c5 2.6%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. La mossa [[l:P:d7d5]] compare nel 33,3% delle partite tra giocatori da 1000 a 1399 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:c1f4]], compare nel 43,8% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"6038c084a1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":33.259976846289945,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":43.801482541633284,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 7: 1. d4 Nf6 2. e3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 63, fonte `lichess-eval-archive`:
  - 0.00: e6 Nf3 d5 Bd3 Be7 O-O O-O Nbd2 c5 b3
  - 0.00: d5 Nf3 e6 Bd3 Be7 O-O O-O Nbd2 c5 b3
  - 0.00: b6 Nf3 d5 c4 e6 Bd3 Bb7 O-O dxc4 Bxc4
- Fascia: 201275 partite; vince il Bianco 46.1%, patta 4.8%, vince il Nero 49.1%
- Mosse più giocate: g6 33.8%, d5 29.1%, e6 20.2%, d6 6.5%, c5 3.9%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d7d5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:e7e6]] si vede nel 20,2% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 28% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f1d3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":20.211650726617812,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":27.97888991451619,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [9] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"}

## Posizione 8: 1. d4 Nf6 2. c4 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.28: h4 c6 Nc3 d5 cxd5 cxd5 Bf4 Bg7 e3 Nc6
  - +0.17: e3 Bg7 Be2 O-O Nf3 b6 O-O Bb7 Nc3 d5
  - +0.17: Nf3 Bg7 Nc3 d5 Qb3 dxc4 Qxc4 O-O e4 a6
  - +0.16: Nc3 d5 Bg5 Ne4 cxd5 Nxg5 h4 Ne4 Nxe4 Qxd5
  - +0.13: h3 Bg7 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
- Fascia: 313734 partite; vince il Bianco 47.8%, patta 4.6%, vince il Nero 47.6%
- Mosse più giocate: Nc3 72.3%, Nf3 13.4%, e3 3.9%, Bg5 3.2%, g3 2.2%
- Avversario: **Nc3** (72.3%, 226752 partite, solida)
  - Base (mossa): Il cavallo bianco esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d5]], che attacca il pedone in c4 [[f:3]].
  - Approfondita: Un cavallo in campo, puntato sul centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d7d5]]: il pedone in c4 non ha difensori e finisce sotto tiro [[f:7]][[f:3]]. Siamo nella «Difesa Indiana di Re» («King's Indian Defense») [[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:h2h4]], poco davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"1f603578a1","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"}
- Avversario: **Nf3** (13.4%, 41920 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:h2h4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g1f3]] si vede nel 13,4% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'87,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"6bc75ae373","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":13.361637565581033,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 9: 1. d4 Nf6 2. Bf4 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nd2 c5 e3 e6 Ngf3 Qb6 Rb1 cxd4 exd4 Bd7
  - +0.10: Nf3 c5 e3 e6 Nbd2 Qb6 Rb1 Bd7 dxc5 Bxc5
  - +0.10: e3 e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7
  - 0.00: c3 c5 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: h3 c5 e3 cxd4 exd4 Bf5 Nf3 Nc6 Bb5 Rc8
- Fascia: 666151 partite; vince il Bianco 50.0%, patta 4.7%, vince il Nero 45.3%
- Mosse più giocate: e3 61.0%, Nf3 23.6%, Nc3 8.5%, h3 3.1%, c3 0.9%
- Avversario: **e3** (61.0%, 406543 partite, solida)
  - Base (mossa): Il pedone in e3 protegge l'alfiere in f4, che prima non aveva difensori [[f:1]]. Un passo piccolo, ma utile [[f:1]].
  - Approfondita: Con un passo solo il Bianco mette al sicuro un pezzo: da e3 il pedone protegge l'alfiere in f4, rimasto finora scoperto [[f:1]]. Lasciando e2, libera anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Adesso tocca al Nero farsi sentire al centro. Il repertorio risponde con [[l:Q:c7c5]], che sfida il pedone in d4 [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **Nf3** (23.6%, 157330 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:b1d2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 23,6% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e7e6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 25,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"f42777e2b1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":23.617768343813943,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":25.348326703532553,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 10: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 169705 partite; vince il Bianco 46.4%, patta 4.8%, vince il Nero 48.8%
- Mosse più giocate: e3 23.3%, Bf4 20.2%, c4 14.9%, Nc3 13.2%, g3 8.5%
- Fine della linea: copertura

## Posizione 11: 1. d4 Nf6 2. Nc3 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O Be2 c6
  - -0.11: Nf3 c5 dxc5 Nc6 e3 e6 Bd3 Bxc5 O-O O-O
  - -0.14: e3 a6 Nf3 e6 Bd3 c5 dxc5 Nbd7 O-O Nxc5
  - -0.15: Bg5 Nbd7 Nf3 e6 e4 h6 Bxf6 Nxf6 Qd3 c6
- Fascia: 529490 partite; vince il Bianco 49.1%, patta 4.2%, vince il Nero 46.7%
- Mosse più giocate: Bf4 54.6%, Nf3 13.4%, Bg5 12.2%, e4 8.1%, e3 3.3%
- Avversario: **Bf4** (54.6%, 289189 partite, solida)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Rapport-Jobava System» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c1f4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 54,6% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:c8f5]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 21,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:e7e6]] [[f:10]], che lasciando e7 apre la strada all'alfiere in f8 [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"abaebadfb1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [7] {"a":"c1f4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":54.61651778126121,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [9] {"level":3,"percent":21.16051317490104,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [11] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 12: 1. d4 Nf6 2. e3 e6

- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 35, fonte `lichess-cloud-eval`:
  - +0.09: Bd3 d5 b3 b6 Nf3 Bd6 c4 O-O Bb2 Bb7
  - +0.08: Nf3 b6 Bd3 d5 O-O Bb7 c4 Bd6 b3 O-O
  - +0.06: b3 b6 Nf3 c5 Bd3 Bb7 O-O Nc6 Bb2 cxd4
  - +0.06: c4 Be7 Nf3 d5 b3 c5 cxd5 Nxd5 Bb2 O-O
  - +0.01: Nd2 d5 Ngf3 b6 b3 Bb7 Bb2 Bd6 Bd3 Ne4
- Fascia: 49834 partite; vince il Bianco 47.9%, patta 4.7%, vince il Nero 47.4%
- Mosse più giocate: Nf3 28.0%, Bd3 27.7%, c4 10.9%, f4 6.1%, a3 5.0%
- Fine della linea: copertura

## Posizione 13: 1. d4 Nf6 2. c4 g6 3. Nc3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2
  - +0.52: d6 Nf3 Bg7 e4 O-O Be2 e5 O-O Bg4 d5
  - +0.53: Bg7 e4 d6 Be2 O-O Be3 Na6 h3 e5 d5
- Fascia: 234988 partite; vince il Bianco 48.2%, patta 4.5%, vince il Nero 47.2%
- Mosse più giocate: Bg7 82.0%, d5 12.7%, d6 3.7%, c6 0.7%, e6 0.4%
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
- Fascia: 70391 partite; vince il Bianco 47.8%, patta 4.8%, vince il Nero 47.4%
- Mosse più giocate: Bg7 87.8%, d6 5.5%, d5 4.5%, c5 0.9%, c6 0.6%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'87,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 56,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":3,"percent":56.89173305472117,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 15: 1. d4 Nf6 2. Bf4 d5 3. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.01: c5 dxc5 Nc6 Bb5 Qa5+ Nc3 a6 Bxc6+ bxc6 Nf3
  - +0.03: e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - +0.11: Bf5 Bd3 Bxd3 cxd3 e6 Nc3 c6 Rc1 Be7 h3
  - +0.20: Bg4 Nf3 e6 Nbd2 Bd6 Bxd6 Qxd6 c4 Nbd7 Be2
  - +0.21: g6 c3 Bg7 Nd2 O-O Be2 c5 Ngf3 cxd4 cxd4
- Fascia: 406280 partite; vince il Bianco 50.2%, patta 4.7%, vince il Nero 45.1%
- Mosse più giocate: e6 26.1%, Bf5 22.4%, Nc6 18.8%, c5 9.5%, a6 6.6%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 va all'attacco del centro bianco: sfida il pedone in d4 [[f:1]]. Non è la mossa che si gioca più spesso, ma è la prima scelta dell'analisi [[f:2]][[f:3]].
  - Approfondita: Il Nero non si limita a guardare: il pedone in c5 sfida direttamente il pedone in d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:4]]. Se il Bianco gioca [[l:Q:d4c5]], quel pedone non lo puoi riprendere subito, e una possibile continuazione è [[l:rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:b8c6]], con il cavallo che entra in gioco [[f:5]][[f:6]]. La risposta più comune è però [[l:Q:c2c3]] [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [3] {"level":2,"percent":4.747110282971198,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [5] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d4c5"} [6] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [7] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"}

## Posizione 16: 1. d4 Nf6 2. Bf4 d5 3. Nf3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.04: c5 e3 e6 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.08: e6 e3 c5 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.13: g6 Nbd2 Bg7 e3 O-O Be2 b6 Ne5 c5 h4
  - +0.19: Nbd7 e3 e6 a4 c5 h3 Qb6 b3 a5 Be2
  - +0.20: Bf5 c4 dxc4 e3 e6 Bxc4 Bd6 Bg5 Nbd7 Nc3
- Fascia: 286082 partite; vince il Bianco 50.0%, patta 4.9%, vince il Nero 45.1%
- Mosse più giocate: e6 25.3%, Nc6 22.9%, Bf5 20.4%, c5 9.3%, Bg4 8.1%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c7c5]] compare nel 9,3% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 57% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":9.28265322529904,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":3,"percent":56.9518156424581,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 17: 1. d4 Nf6 2. Nc3 d5 3. Bf4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.10: e6 Nb5 Na6 e3 Be7 Nf3 O-O Be2 c6 Nc3
  - -0.04: c5 e3 cxd4 exd4 a6 Nf3 Nc6 Ne5 Bd7 Ne2
  - 0.00: a6 e3 e6 g4 Bb4 Ne2 Nxg4 Rg1 g5 Rxg4
  - 0.00: g6 e3 Bg7 Nb5 Na6 Nc3 Nb8
  - 0.00: Bf5 e3 e6 Bd3 Bg6 h4 a6 Qf3 c5 dxc5
- Fascia: 345847 partite; vince il Bianco 51.7%, patta 4.2%, vince il Nero 44.1%
- Mosse più giocate: Bf5 21.2%, a6 20.8%, e6 20.5%, Nc6 17.1%, c6 7.3%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Rapport-Jobava System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Rapport-Jobava System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e7e6]] si gioca nel 20,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 48,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c3b5]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"28b21abeec","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":20.540296720804285,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":48.64239222201041,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"c3b5"}

## Posizione 18: 1. d4 Nf6 2. c4 g6 3. Nc3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5
  - +0.19: cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Bg4
  - +0.11: h3 Bg7 cxd5 Nxd5 Nf3 O-O e4 Nxc3 bxc3 c5
  - +0.11: Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O
  - +0.08: Bd2 c5 cxd5 Nxd5 e4 Nxc3 Bxc3 cxd4 Bxd4 e5
- Fascia: 39671 partite; vince il Bianco 45.8%, patta 5.1%, vince il Nero 49.1%
- Mosse più giocate: cxd5 32.6%, Nf3 21.9%, Bg5 15.0%, e3 12.7%, Bf4 7.4%
- Avversario: **cxd5** (32.6%, 12950 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in d5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6d5]] [[f:2]][[f:3]].
  - Approfondita: Il pedone in c4 lascia il suo posto e prende quello in d5 [[f:1]]. La tua mossa è [[l:Q:f6d5]]: il cavallo si riprende il pedone [[f:3]]. Così il materiale torna uguale e il cavallo arriva al centro [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"level":3,"percent":97.01649175412294,"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Nf3** (21.9%, 8682 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g1f3]] si vede nel 21,9% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"359e35e26d","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":21.885004159209497,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":82.93697978596909,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 19: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Rb1 O-O
  - +0.22: h3 O-O Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
  - +0.14: e3 d6 Be2 Bf5 O-O O-O Nc3 Ne4 Nxe4 Bxe4
  - +0.13: g3 c6 Nc3 d5 Qb3 O-O Bg2 Qb6 O-O h6
  - 0.00: a3 O-O e3 c5 dxc5 Ne4 Be2 a5 Qd5 Nf6
- Fascia: 76570 partite; vince il Bianco 47.9%, patta 4.7%, vince il Nero 47.4%
- Mosse più giocate: Nc3 56.9%, g3 17.1%, e3 11.0%, Bg5 5.4%, Bf4 4.8%
- Fine della linea: copertura

## Posizione 20: 1. d4 Nf6 2. Bf4 d5 3. e3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd2 Nc6 Ngf3 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: dxc5 e6 b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6
- Fascia: 44439 partite; vince il Bianco 44.8%, patta 4.3%, vince il Nero 50.9%
- Mosse più giocate: c3 55.9%, Nf3 20.0%, dxc5 7.1%, c4 4.4%, Nc3 3.6%
- Avversario: **c3** (55.9%, 24853 partite, solida)
  - Base (mossa): Il Bianco mette un pedone in c3 e, lasciando c2, apre la strada alla donna in d1 [[f:1]]. La tua mossa ora è [[l:Q:d8b6]]: la donna punta subito il pedone in b2 [[f:2]].
  - Approfondita: Qui c'è un particolare da notare: con [[l:Q:d8b6]] la donna nera attacca il pedone in b2, che nessun pezzo protegge [[f:2]]. La stessa mossa dà un difensore al tuo pedone in c5, attaccato da quello in d4 [[f:3]]. Due compiti con una mossa sola [[f:2]][[f:3]]. Molti però preferiscono prima [[l:Q:b8c6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"level":2,"percent":44.79727069938328,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"}

## Posizione 21: 1. d4 Nf6 2. Bf4 d5 3. Nf3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.11: e3 cxd4 exd4 Bf5 Ne5 Nfd7 Bd3 Bxd3 Nxd3 e6
  - -0.04: dxc5 e6 e3 Bxc5 c4 Nc6 Be2 O-O O-O dxc4
  - -0.10: c3 Nc6 a3 h6 h3 Qb6 b4 c4 a4 Qd8
- Fascia: 28640 partite; vince il Bianco 44.4%, patta 4.5%, vince il Nero 51.1%
- Mosse più giocate: e3 57.0%, c3 28.8%, dxc5 7.4%, Nc3 2.1%, c4 2.0%
- Fine della linea: copertura

## Posizione 22: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.05: Nb5 Na6 e3 Be7 Nf3 O-O Be2 Bd7 Ne5 c5
  - -0.12: Nf3 a6 e3 c5 dxc5 Bxc5 Bd3 Nbd7 e4 e5
  - -0.25: e3 Bb4 a3 Bxc3+ bxc3 c5 a4 Qa5 Ra3 O-O
- Fascia: 110157 partite; vince il Bianco 48.7%, patta 4.3%, vince il Nero 47.1%
- Mosse più giocate: e3 48.6%, Nb5 22.3%, Nf3 12.4%, a3 10.1%, f3 2.8%
- Fine della linea: copertura

## Posizione 23: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.45: Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2
  - +1.90: Bg7 e4 c6 dxc6 O-O e5 Nd5 cxb7 Bxb7 Nf3
  - +1.95: a6 e4 Bg7 Be2 O-O f4 c6 dxc6 Nxc6 d5
  - +2.07: Bf5 f3 c6 e4 Bc8 dxc6 bxc6 Be3 Bg7 Bd3
  - +2.10: c6 dxc6 bxc6 Nf3 Bg7 e4 O-O Bc4 Bg4 Be3
- Fascia: 13340 partite; vince il Bianco 43.8%, patta 5.6%, vince il Nero 50.6%
- Mosse più giocate: Nxd5 97.0%, Bg7 2.7%, c6 0.1%, Bf5 0.0%, e6 0.0%
- La tua mossa: **Nxd5** (regola: migliore)
  - Base (mossa): Il tuo cavallo prende il pedone in d5 e il materiale torna uguale [[f:1]]. Attenzione: il Bianco può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Il cavallo si piazza al centro prendendo il pedone [[f:1]]. Siamo nella variante di cambio della Grünfeld («Grünfeld Defense: Exchange Variation») [[f:2]]. L'alternativa [[l:P:f8g7]] resta più indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:e2e4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"openingId":"684b3847b6","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [4] {"a":"f6d5","b":"f8g7","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 24: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.27: Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 Nc6 Be3
  - +0.42: c6 cxd5 cxd5 Bf4 Nc6 e3 Nh5 Be5 f6 Bg3
  - +0.64: e6 Bf4 Bg7 Rc1 a6 e3 O-O Qb3 Nc6 cxd5
  - +0.89: a6 cxd5 Nxd5 h4 Bg7 e4 Nxc3 bxc3 h6 Be3
- Fascia: 11774 partite; vince il Bianco 47.9%, patta 4.7%, vince il Nero 47.4%
- Mosse più giocate: Bg7 82.9%, dxc4 5.1%, c6 4.7%, e6 2.1%, Bg4 2.0%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'82,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 22,8% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"openingId":"378de6ba85","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":82.93697978596909,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":3,"percent":22.84940036900369,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 25: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Qb6 Qc2 Nc6 Nf3 g6 h3 Bf5 dxc5 Qxc5 Qb3
  - 0.00: Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2 Nd4 Ne4 Qc1
  - 0.00: e6 Nf3 Bd6 Bb5+ Nc6 O-O O-O Bxc6 bxc6 Bxd6
  - +0.14: Bg4 Nf3 Nc6 Nbd2 e6 Qb3 Qc8 Nh4 Bh5 h3
  - +0.21: Bd7 Nd2 Qb6 Ngf3 e6 Qc2 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 27217 partite; vince il Bianco 45.4%, patta 4.5%, vince il Nero 50.1%
- Mosse più giocate: Nc6 51.0%, e6 13.8%, Qb6 13.1%, cxd4 8.0%, Bf5 6.5%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 fa due lavori: attacca il pedone in b2, che nessuno protegge [[f:1]]. E intanto difende il tuo pedone in c5 [[f:2]].
  - Approfondita: La donna lavora su due fronti: punta il pedone in b2, rimasto senza difensori [[f:1]]. Nello stesso tempo dà sostegno al pedone in c5, sotto il tiro di d4 [[f:2]]. Il Bianco può rispondere con [[l:Q:d1c2]], che protegge b2 [[f:3]]. Se il Bianco gioca [[l:Q:d1b3]], una possibile continuazione è [[l:rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -:c5c4]], con il pedone che attacca la donna bianca [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [5] {"kind":"attacca","params":{"casa":"b3","con":"p","da":"c4","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"}

## Posizione 26: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 O-O O-O Nc6
  - +0.18: Nf3 Bg7 e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4
  - +0.16: h3 Bg7 Nf3 Bf5 e3 c5 Bc4 Nxc3 bxc3 O-O
- Fascia: 13395 partite; vince il Bianco 43.7%, patta 5.7%, vince il Nero 50.6%
- Mosse più giocate: e4 76.4%, Nxd5 10.5%, Nf3 6.8%, e3 1.6%, Bd2 1.2%
- Avversario: **e4** (76.4%, 10239 partite, solida)
  - Base (mossa): Il pedone bianco in e4 attacca il tuo cavallo in d5, che vale più di un pedone [[f:1]]. La tua risposta è [[l:Q:d5c3]] [[f:2]].
  - Approfondita: Il Bianco costruisce il centro e intanto punta il tuo cavallo [[f:1]][[f:3]]. La tua mossa è [[l:Q:d5c3]]: il cavallo prende quello in c3 [[f:2]]. Lasciando e2, il pedone apre la strada all'alfiere in f1 e alla donna in d1 [[f:4]]. Controlla anche f5: se il tuo alfiere in c8 si mette lì, può essere preso [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}

## Posizione 27: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7
  - +0.24: cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 O-O Be2 b6
  - +0.23: h3 O-O cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be2 cxd4
  - +0.20: h4 c6 cxd5 cxd5 Bf4 O-O Qb3 a6 e3 Nc6
- Fascia: 17344 partite; vince il Bianco 46.8%, patta 5.0%, vince il Nero 48.2%
- Mosse più giocate: e3 22.8%, Bg5 22.2%, cxd5 21.9%, Bf4 16.9%, g3 3.7%
- Fine della linea: copertura

## Posizione 28: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Qb3 c4 Qc2 g6 Nf3 Bf5 Qc1 Nc6 h3 Bg7
  - -0.05: Qc2 Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7
  - -0.11: Qc1 Nc6 Nf3 Nh5 dxc5 Qxc5 Bc7 d4 Be2 dxe3
  - -0.21: Qe2 Nc6 dxc5 Qxc5 Nf3 g6 Nbd2 a6 Qd1 Bg7
  - -0.21: b3 cxd4 exd4 Bf5 Nf3 e6 a4 Nc6 Be2 h6
- Fascia: 3574 partite; vince il Bianco 38.0%, patta 3.9%, vince il Nero 58.1%
- Mosse più giocate: Qb3 35.2%, Qc2 31.3%, b3 14.5%, Qc1 8.3%, Na3 2.7%
- Fine della linea: copertura

## Posizione 29: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.26: Nxc3 bxc3 Bg7 Bg5 c5 Rc1 O-O Nf3 cxd4 cxd4
  - +0.91: Nb6 Be3 Bg7 h3 O-O Nf3 Nc6 Be2 f5 exf5
  - +1.03: Nf6 Nf3 Bg7 Qa4+ Bd7 Qb3 O-O e5 Ne8 Bg5
  - +2.69: Nb4 Qa4+ c6 Qxb4 e5 Qb3 exd4 Bc4 Qe7 Nce2
- Fascia: 10238 partite; vince il Bianco 44.7%, patta 5.6%, vince il Nero 49.7%
- Mosse più giocate: Nxc3 94.0%, Nb6 3.1%, Nf6 2.6%, Nb4 0.2%, Bg7 0.0%
- La tua mossa: **Nxc3** (regola: migliore)
  - Base (mossa): Il tuo cavallo prende il cavallo in c3, e il Bianco può riprendere [[f:1]]. Così il cavallo esce dal tiro del pedone senza ritirarsi.
  - Approfondita: Invece di ritirarti, scambi: il cavallo in d5 prende quello in c3 [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. La ritirata [[l:P:d5b6]] resta più indietro [[f:3]][[f:4]]. Per il Bianco una possibile continuazione è [[l:Q:b2c3]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"} [4] {"a":"d5c3","b":"d5b6","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 30: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.18: bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 Nc6 d5 Ne5
  - -1.76: Qc2 Nxe4 Qxe4 Bg7 Nf3 O-O Bb5 c5 O-O cxd4
  - -2.97: Qd3 Na4 Nf3 Bg7 h4 h5 Qb3 Nb6 a4 a5
  - -3.20: Qf3 Na4 Bb5+ Bd7 Qb3 Nb6 Be2 Bg7 Nf3 O-O
- Fascia: 9620 partite; vince il Bianco 44.1%, patta 5.6%, vince il Nero 50.3%
- Mosse più giocate: bxc3 99.9%, b3 0.1%, Be3 0.0%, e5 0.0%
- Avversario: **bxc3** (99.9%, 9611 partite, solida)
  - Base (mossa): Il Bianco prende il cavallo in c3 con il pedone e il materiale torna uguale [[f:1]]. Il pedone in c3 difende anche il pedone in d4 [[f:2]].
  - Approfondita: Il pedone in b2 prende in c3 [[f:1]]. Da lì difende il pedone in d4, che la tua donna guardava [[f:2]]. La casa b2 si libera e l'alfiere in c1 ha strada [[f:3]]. La tua mossa è [[l:Q:f8g7]], che mette in gioco l'alfiere [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 31: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.17: Bg7 Be3 c5 Qd2 Qa5 Rc1 cxd4 cxd4 Qxd2+ Bxd2
  - +0.28: c5 Bb5+ Bd7 Bxd7+ Nxd7 Nf3 Bg7 O-O Qa5 Bd2
  - +0.81: Nd7 h4 h5 Bc4 Bg7 Ne2 e5 Bg5 Bf6 f4
- Fascia: 9912 partite; vince il Bianco 44.4%, patta 5.6%, vince il Nero 50.0%
- Mosse più giocate: Bg7 90.4%, c5 7.4%, e5 0.8%, c6 0.4%, e6 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il tuo alfiere si sistema in g7 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone in g6 aveva fatto spazio, e ora l'alfiere lo occupa [[f:1]]. Da g7 guarda dritto al centro [[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. C'è anche [[l:P:c7c5]], che per l'analisi vale quasi lo stesso [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 32: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.17: Nf3 c5 Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2
  - +0.16: Be3 c5 Qd2 cxd4 cxd4 Nc6 Nf3 Bg4 Rd1 Bxf3
  - +0.14: Rb1 c5 Nf3 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2
- Fascia: 8951 partite; vince il Bianco 44.2%, patta 5.5%, vince il Nero 50.3%
- Mosse più giocate: Nf3 46.3%, Bc4 15.2%, e5 8.9%, Be3 6.3%, Bd3 5.2%
- Avversario: **Nf3** (46.3%, 4145 partite, solida)
  - Base (mossa): Il cavallo bianco esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:c7c5]], che sfida il centro [[f:3]].
  - Approfondita: Il Bianco rinforza il centro: il cavallo in f3 protegge il pedone in d4, che la tua donna guardava [[f:1]]. Da f3 il cavallo controlla anche la casa e5 [[f:2]][[f:4]]. La tua mossa è [[l:Q:c7c5]], un colpo diretto contro il pedone in d4 [[f:3]]. Il nome della posizione è «Grünfeld Defense: Exchange Variation, Modern Exchange Variation» [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"openingId":"6cc5c9d889","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"nome"}

## Posizione 33: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: c5 Rb1 O-O Be2 Bg4 O-O cxd4 cxd4 Bxf3 Bxf3
  - +0.45: Bg4 Qb3 c5 Bb5+ Nc6 d5 a6 dxc6 axb5 cxb7
  - +0.46: O-O Be2 c5 O-O Bg4 Be3 Qa5 Rb1 Qxc3 dxc5
- Fascia: 7209 partite; vince il Bianco 44.8%, patta 5.7%, vince il Nero 49.4%
- Mosse più giocate: c5 56.1%, O-O 29.0%, Bg4 8.9%, Nc6 2.6%, c6 1.0%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il tuo pedone in c5 sfida il pedone bianco in d4 [[f:1]]. Il centro del Bianco non resta in pace.
  - Approfondita: Ecco il contrattacco dal fianco: il pedone in c5 contro il pedone in d4 [[f:1]]. Lasciando c7, apre la strada alla donna in d8 [[f:2]]. L'alternativa [[l:P:c8g4]] resta poco indietro [[f:3]][[f:4]]. Il pedone in d4 adesso è sotto tiro [[f:1]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"c8g4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 34: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: h3 O-O Be2 cxd4 cxd4 Nc6 Be3 Qa5+ Bd2 Qa3
  - +0.16: Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 cxd4
  - +0.16: Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4
  - +0.08: Bb5+ Nc6 Rb1 O-O d5 Ne5 O-O a6 Be2 Nxf3+
  - 0.00: Bf4 Qa5 Bd2 O-O Be2 Bg4 O-O Rd8 Qc2 Bxf3
- Fascia: 4292 partite; vince il Bianco 40.7%, patta 6.2%, vince il Nero 53.1%
- Mosse più giocate: Be3 25.9%, Bb5+ 16.8%, Bc4 16.0%, e5 9.5%, Bb2 8.7%
- Avversario: **Be3** (25.9%, 1110 partite, solida)
  - Base (mossa): L'alfiere bianco esce in e3 e difende il pedone in d4, attaccato dal pedone in c5 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d8a5]] [[f:3]].
  - Approfondita: L'alfiere in e3 entra in gioco e protegge il centro [[f:1]][[f:2]]. Lasciando c1, apre la strada alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:d8a5]]: la donna attacca il pedone in c3, che non ha difensori [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:h2h3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [5] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [6] {"a":"h2h3","b":"c1e3","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"}

## Posizione 35: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Qa5 Qd2 Nc6 Rb1 cxd4 cxd4 O-O Bd3 Bg4 Qxa5
  - +0.16: Nc6 Rc1 cxd4 cxd4 O-O d5 Ne5 Nxe5 Bxe5 Be2
  - +0.18: Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 Nd7 Rxb7
- Fascia: 1262 partite; vince il Bianco 39.2%, patta 7.2%, vince il Nero 53.6%
- Mosse più giocate: Nc6 34.7%, Qa5 23.0%, O-O 22.4%, Bg4 12.0%, cxd4 7.4%
- La tua mossa: **Qa5** (regola: migliore)
  - Base (mossa): La tua donna esce in a5 e attacca il pedone in c3, che non ha difensori [[f:1]]. Da lì difende anche il pedone in c5 [[f:2]].
  - Approfondita: La donna trova una casa attiva: da a5 punta il pedone in c3 [[f:1]]. Intanto protegge il pedone in c5, che il pedone in d4 stava guardando [[f:2]]. Attacco e difesa in una sola mossa [[f:1]][[f:2]]. L'analisi la mette appena davanti a [[l:P:b8c6]] [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"a5","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [3] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"} [4] {"a":"d8a5","b":"b8c6","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 36: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.17: Qd2 Nc6 Rb1 cxd4 cxd4 O-O Qxa5 Nxa5 Bd3 Bg4
  - +0.02: Nd2 O-O Be2 Qxc3 Rc1 Qb4 Rxc5 Nc6 Rc4 Qb2
  - 0.00: Bd2 Bg4 Rb1 Qxa2 d5 Nd7 Ra1 Qb2 Rb1
- Fascia: 289 partite; vince il Bianco 33.9%, patta 10.0%, vince il Nero 56.1%
- Mosse più giocate: Qd2 43.9%, Qb3 21.1%, Qc2 18.0%, Bd2 10.0%, Qd3 1.4%
- Avversario: **Qd2** (43.9%, 127 partite, solida)
  - Base (mossa): La donna bianca si mette in d2 e difende il pedone in a2 [[f:1]]. Con l'alfiere già uscito, anche l'arrocco lungo è più vicino [[f:2]].
  - Approfondita: La donna fa un passo per coprire il pedone in a2, che la tua donna guardava [[f:1]]. Libera anche la strada per l'arrocco lungo [[f:2]]. L'analisi la mette appena davanti a [[l:P:f3d2]] [[f:3]][[f:4]]. La tua mossa può essere [[l:Q:e8g8]], l'arrocco corto [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"a5","casa":"a2","chi":"q","con":"q","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"f3d2","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [6] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 37: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.26: O-O Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+
  - +0.30: Nc6 Rb1 a6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 e6 Bd3
  - +0.38: cxd4 cxd4 Qxd2+ Kxd2 Nc6 Rb1 O-O Bd3 Rd8 d5
  - +0.39: Nd7 Bd3 b6 h4 cxd4 cxd4 Nc5 Bc4 Qxd2+ Nxd2
  - +0.45: Bg4 Rb1 a6 Rxb7 Nc6 Bc4 Rc8 Bd5 Bxf3 gxf3
- Fascia: 130 partite; vince il Bianco 36.2%, patta 13.1%, vince il Nero 50.8%
- Mosse più giocate: Nc6 50.8%, O-O 25.4%, Bg4 13.1%, cxd4 8.5%, h6 1.5%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto: il re in g8 e la torre in f8 [[f:1]]. Il re si toglie dal centro e la torre esce dall'angolo.
  - Approfondita: Con l'arrocco il re va al riparo dietro l'alfiere e la torre si avvicina al centro [[f:1]]. Una sola mossa sistema re e torre [[f:1]]. Tra questa mossa e [[l:P:b8c6]] l'analisi vede una differenza minima [[f:2]][[f:3]]. Se il Bianco gioca [[l:Q:a1c1]], la torre va a difendere il pedone in c3 [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"b8c6","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"migliore","uci":"a1c1"} [5] {"kind":"difende","params":{"attaccante":"a5","casa":"c3","chi":"q","con":"r","da":"c1","pezzo":"p","stato":"attaccato"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"a1c1"}

## Posizione 38: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O

- FEN: `rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.26: Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+ Bxc8
  - 0.00: Rb1 b6 Rc1 Nd7 Bd3 Ba6 Bxa6 Qxa6 Qe2 Qa4
  - 0.00: h4 Nc6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 Rd8 Bc4 Bd7
  - 0.00: Bc4 Bg4 Rb1 Nc6 Rb5 Qc7 d5 Bxf3 gxf3 Nd4
  - -0.13: Bd3 Rd8 Rc1 Bg4 Ng5 Nc6 d5 Ne5 h3 Nxd3+
- Fascia: 41 partite; vince il Bianco 29.3%, patta 7.3%, vince il Nero 63.4%
- Mosse più giocate: Be2 48.8%, Bc4 14.6%, Bd3 9.8%, Rc1 7.3%, Rb1 4.9%
- Fine della linea: dati-insufficienti
