# Scheda dei fatti: Indian Defense (Nero, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b4-indian-defense-d2d4` (classica-tattica), albero `b4-indian-defense-d2d4`
- Metriche: solidità 4 cp, popolarità 28.3%, posizioni da imparare 41, copertura alla mossa 5 6.0%, S 0.42, T 0.00
- Pro: Schema più ripetitivo: le tue prime 5 mosse sono le stesse nel 42% delle linee, contro il 12% di «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b4-indian-defense-d2d4","type":"metrica","value":0.4202820915759726} [2] {"metric":"S","treeId":"b4-queen-s-pawn-game-d2d4","type":"metrica","value":0.1163650715915099}
- Contro: Scelta meno comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 28%, contro una del 42% per «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b4-indian-defense-d2d4","type":"metrica","value":0.2830560206217083} [2] {"metric":"popularity","treeId":"b4-queen-s-pawn-game-d2d4","type":"metrica","value":0.41558279086391003}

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
- `explorer-l4`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:01.409Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l4`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:01.409Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 33023871 partite; vince il Bianco 49.0%, patta 5.8%, vince il Nero 45.2%
- Mosse più giocate: e4 60.8%, d4 27.1%, c4 3.9%, Nf3 3.3%, f4 1.2%
- Avversario: **d4** (27.1%, 8936601 partite, solida)
  - Base (mossa): Il Bianco apre al centro: il pedone in d4 lo occupa e tiene d'occhio la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il pedone in d4 occupa subito una casa del centro [[f:1]]. Da lì controlla e5 [[f:2]]. Il Nero risponde più spesso con [[l:Q:d7d5]], più di una volta su due [[f:4]]. Un'altra strada è [[l:Q:g8f6]], che sviluppa il cavallo e tiene d'occhio il centro [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 8936602 partite; vince il Bianco 49.4%, patta 6.2%, vince il Nero 44.4%
- Mosse più giocate: d5 41.6%, Nf6 28.3%, e6 7.8%, e5 4.2%, g6 3.6%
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
- Fascia: 2527759 partite; vince il Bianco 47.5%, patta 6.4%, vince il Nero 46.1%
- Mosse più giocate: c4 44.9%, Nf3 16.9%, Bf4 16.3%, Nc3 9.8%, e3 4.4%
- Avversario: **c4** (44.9%, 1133883 partite, solida)
  - Base (mossa): Il pedone bianco in c4 controlla la casa d5 [[f:1]]. La tua risposta è [[l:Q:g7g6]], e lasciando g7 apre la strada all'alfiere in f8 [[f:2]].
  - Approfondita: Il pedone in c4 allarga il controllo del Bianco sul centro, puntato su d5 [[f:1]]. La casa c2 si libera e si apre la strada alla donna in d1 [[f:3]]. Se il tuo cavallo in f6 si mette in d5, può essere preso [[f:4]]. La tua mossa è [[l:Q:g7g6]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Nf3** (16.9%, 428375 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 16,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"38b3fb75bc","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.56473812659319,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Bf4** (16.3%, 413212 partite, solida)
  - Base (mossa): Il Bianco fa uscire presto l'alfiere: da f4 controlla la casa e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d5]], che piazza un pedone al centro [[f:3]].
  - Approfondita: L'alfiere si sviluppa in f4 e da lì guarda la casa e5, al centro [[f:1]][[f:2]]. La risposta più frequente del Nero è [[l:Q:g7g6]] [[f:4]]. Nel repertorio si continua invece con [[l:Q:d7d5]]: il pedone occupa d5 e controlla la casa e4 [[f:3]][[f:5]]. Lasciando d7, quel pedone apre anche la strada all'alfiere in c8 e alla donna in d8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":2,"percent":31.38436782822021,"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [6] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Nc3** (9.8%, 248556 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:b1c3]] si gioca nel 14,7% dei casi [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"b1c3","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":14.66709878335572,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":2,"percent":33.315676809156635,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **e3** (4.4%, 111655 partite, solida)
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
- Fascia: 1170869 partite; vince il Bianco 47.4%, patta 6.5%, vince il Nero 46.1%
- Mosse più giocate: e6 36.4%, g6 32.0%, c5 9.1%, e5 7.8%, d5 5.4%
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
- Fascia: 487371 partite; vince il Bianco 47.8%, patta 7.1%, vince il Nero 45.1%
- Mosse più giocate: g6 32.6%, d5 26.5%, e6 23.6%, d6 6.8%, c5 6.2%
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
- Fascia: 412905 partite; vince il Bianco 47.3%, patta 6.2%, vince il Nero 46.5%
- Mosse più giocate: g6 24.2%, d5 23.8%, e6 20.2%, d6 14.8%, c5 11.8%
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
- Fascia: 251982 partite; vince il Bianco 49.0%, patta 5.4%, vince il Nero 45.6%
- Mosse più giocate: d5 39.8%, g6 24.2%, e6 22.1%, d6 5.4%, c5 4.2%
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
- Fascia: 114778 partite; vince il Bianco 45.7%, patta 6.4%, vince il Nero 48.0%
- Mosse più giocate: g6 30.6%, d5 29.0%, e6 22.5%, c5 7.0%, d6 6.0%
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
- Fascia: 378989 partite; vince il Bianco 46.9%, patta 6.5%, vince il Nero 46.6%
- Mosse più giocate: Nc3 80.0%, Nf3 11.0%, g3 3.2%, e3 1.8%, Bg5 1.0%
- Avversario: **Nc3** (80.0%, 303223 partite, solida)
  - Base (mossa): Il cavallo bianco esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d5]], che attacca il pedone in c4 [[f:3]].
  - Approfondita: Un cavallo in campo, puntato sul centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d7d5]]: il pedone in c4 non ha difensori e finisce sotto tiro [[f:7]][[f:3]]. Siamo nella «Difesa Indiana di Re» («King's Indian Defense») [[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:h2h4]], poco davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"1f603578a1","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"}
- Avversario: **Nf3** (11.0%, 41508 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:h2h4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g1f3]] si vede nel 13,4% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'87,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"6bc75ae373","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":13.361637565581033,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 9: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 160199 partite; vince il Bianco 47.1%, patta 7.0%, vince il Nero 45.9%
- Mosse più giocate: c4 23.9%, Bf4 19.9%, e3 15.5%, g3 13.7%, Nc3 8.5%
- Avversario: **c4** (23.9%, 38303 partite, solida)
  - Base (mossa): Il pedone in c4 tiene d'occhio la casa d5 al centro [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in c4 tiene d'occhio la casa d5 al centro [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «King's Indian Defense: Normal Variation, King's Knight Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c2c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 23,9% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nell'87,1% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"6bc75ae373","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [7] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":23.909637388498055,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [9] {"level":4,"percent":87.05477940749515,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [10] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **Bf4** (19.9%, 31896 partite, solida)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sistema Londra» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sistema Londra» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:e2e3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1f4]] si gioca nel 19,9% dei casi [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'85,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"62361e6616","pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"c1f4","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":19.91023664317505,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":85.07369732198464,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **e3** (15.5%, 24839 partite, solida)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 23,5% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nell'89,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **g3** (13.7%, 21985 partite, solida)
  - Base (mossa): Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Indian Defense: Przepiorka Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Indian Defense: Przepiorka Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g2g3]] si gioca nel 13,7% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f8g7]], che compare nel 91,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"0a15660d2f","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":13.723556326818521,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":4,"percent":91.7255163224517,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 10: 1. d4 Nf6 2. Bf4 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nd2 c5 e3 e6 Ngf3 Qb6 Rb1 cxd4 exd4 Bd7
  - +0.10: Nf3 c5 e3 e6 Nbd2 Qb6 Rb1 Bd7 dxc5 Bxc5
  - +0.10: e3 e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7
  - 0.00: c3 c5 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: h3 c5 e3 cxd4 exd4 Bf5 Nf3 Nc6 Bb5 Rc8
- Fascia: 321975 partite; vince il Bianco 48.4%, patta 6.7%, vince il Nero 45.0%
- Mosse più giocate: e3 69.8%, Nf3 20.2%, Nc3 5.0%, h3 2.4%, Nd2 0.8%
- Avversario: **e3** (69.8%, 224606 partite, solida)
  - Base (mossa): Il pedone in e3 protegge l'alfiere in f4, che prima non aveva difensori [[f:1]]. Un passo piccolo, ma utile [[f:1]].
  - Approfondita: Con un passo solo il Bianco mette al sicuro un pezzo: da e3 il pedone protegge l'alfiere in f4, rimasto finora scoperto [[f:1]]. Lasciando e2, libera anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Adesso tocca al Nero farsi sentire al centro. Il repertorio risponde con [[l:Q:c7c5]], che sfida il pedone in d4 [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **Nf3** (20.2%, 65092 partite, solida)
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
- Fascia: 232514 partite; vince il Bianco 48.4%, patta 5.7%, vince il Nero 45.9%
- Mosse più giocate: Bf4 62.5%, e4 13.5%, Bg5 11.4%, Nf3 6.1%, f3 2.1%
- Avversario: **Bf4** (62.5%, 145358 partite, solida)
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
- Fascia: 28890 partite; vince il Bianco 48.1%, patta 6.1%, vince il Nero 45.8%
- Mosse più giocate: Bd3 42.0%, Nf3 24.2%, f4 11.4%, c4 9.1%, a3 3.2%
- Avversario: **Bd3** (42.0%, 12126 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 42% delle partite [[f:6]]. Aspettati [[l:Q:d7d5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 47% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":41.9730010384216,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"level":4,"percent":46.95257731958763,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 13: 1. d4 Nf6 2. c4 g6 3. Nc3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2
  - +0.52: d6 Nf3 Bg7 e4 O-O Be2 e5 O-O Bg4 d5
  - +0.53: Bg7 e4 d6 Be2 O-O Be3 Na6 h3 e5 d5
- Fascia: 315436 partite; vince il Bianco 46.9%, patta 6.4%, vince il Nero 46.6%
- Mosse più giocate: Bg7 71.7%, d5 23.9%, d6 3.3%, c6 0.5%, c5 0.4%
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
- Fascia: 86109 partite; vince il Bianco 47.2%, patta 6.9%, vince il Nero 46.0%
- Mosse più giocate: Bg7 87.1%, d5 5.4%, d6 4.1%, c5 2.5%, c6 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'87,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 56,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":3,"percent":56.89173305472117,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 15: 1. d4 Nf6 2. Nf3 g6 3. c4

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.21: Bg7 Nc3 d5 cxd5 Nxd5 h3 O-O e4 Nxc3 bxc3
  - +0.48: c6 h3 Ne4 e3 Bg7 Bd3 d5 Nc3 Bf5 O-O
  - +0.49: d6 Nc3 Bg7 e4 O-O Be2 e5 O-O exd4 Nxd4
- Fascia: 86109 partite; vince il Bianco 47.2%, patta 6.9%, vince il Nero 46.0%
- Mosse più giocate: Bg7 87.1%, d5 5.4%, d6 4.1%, c5 2.5%, c6 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'87,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 56,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":87.82941000980239,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":3,"percent":56.89173305472117,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 16: 1. d4 Nf6 2. Nf3 g6 3. Bf4

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.04: Bg7 c3 d6 h3 O-O e3 Nfd7 Be2 e5 Bh2
  - +0.11: d5 e3 Bg7 Nbd2 O-O Be2 c5 c3 Nbd7 h3
  - +0.33: c6 c4 Bg7 Nc3 d5 e3 O-O Be2 c5 dxc5
  - +0.36: Nh5 Bd2 Bg7 e4 c5 dxc5 Bxb2 Nc3 Bxa1 Qxa1
  - +0.37: d6 Nc3 Bg7 e4 O-O Qd2 Bg4 O-O-O Nbd7 Bh6
- Fascia: 48170 partite; vince il Bianco 46.8%, patta 6.7%, vince il Nero 46.5%
- Mosse più giocate: Bg7 85.1%, d6 8.4%, d5 3.4%, c5 2.2%, c6 0.3%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'85,1% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e3]], compare nel 63,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":85.07369732198464,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":63.39995943844784,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 17: 1. d4 Nf6 2. Nf3 g6 3. e3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 O-O Be2 d6 Nc3 e5 dxe5 dxe5 Qxd8
  - +0.17: d6 c4 Bg7 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5
  - +0.32: e6 Nbd2 d6 Bd3 Bg7 e4 O-O O-O Nc6 Re1
- Fascia: 34613 partite; vince il Bianco 44.0%, patta 6.8%, vince il Nero 49.2%
- Mosse più giocate: Bg7 92.0%, d5 4.0%, d6 2.9%, c5 0.7%, b6 0.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'89,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 35,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":2,"percent":35.68560292901854,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 18: 1. d4 Nf6 2. Nf3 g6 3. g3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - 0.00: d5 Bg2 Bg7 O-O O-O c4 c6 cxd5 cxd5 Nc3
  - 0.00: Bg7 Bg2 O-O O-O d5 c4 c6 cxd5 cxd5 Nc3
  - +0.12: c6 Bg2 Bg7 O-O O-O Nbd2 d5 Re1 Bf5 c3
  - +0.13: c5 c4 d5 cxd5 Bg7 Qa4+ Bd7 Qb3 Qb6 Nc3
  - +0.37: d6 Bg2 Bg7 O-O O-O c4 c6 Nc3 d5 cxd5
- Fascia: 22515 partite; vince il Bianco 48.1%, patta 8.0%, vince il Nero 44.0%
- Mosse più giocate: Bg7 91.7%, d5 4.0%, d6 2.4%, c5 0.6%, c6 0.6%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8g7]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7d5]] si gioca nel 4% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1g2]], compare nel 95,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"f8g7","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":4.028425494115035,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":95.7328657021774,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"}

## Posizione 19: 1. d4 Nf6 2. Bf4 d5 3. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.01: c5 dxc5 Nc6 Bb5 Qa5+ Nc3 a6 Bxc6+ bxc6 Nf3
  - +0.03: e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - +0.11: Bf5 Bd3 Bxd3 cxd3 e6 Nc3 c6 Rc1 Be7 h3
  - +0.20: Bg4 Nf3 e6 Nbd2 Bd6 Bxd6 Qxd6 c4 Nbd7 Be2
  - +0.21: g6 c3 Bg7 Nd2 O-O Be2 c5 Ngf3 cxd4 cxd4
- Fascia: 224523 partite; vince il Bianco 48.8%, patta 6.7%, vince il Nero 44.4%
- Mosse più giocate: e6 28.9%, Bf5 22.6%, c5 20.5%, Nc6 6.9%, g6 5.7%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 va all'attacco del centro bianco: sfida il pedone in d4 [[f:1]]. Non è la mossa che si gioca più spesso, ma è la prima scelta dell'analisi [[f:2]][[f:3]].
  - Approfondita: Il Nero non si limita a guardare: il pedone in c5 sfida direttamente il pedone in d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:4]]. Se il Bianco gioca [[l:Q:d4c5]], quel pedone non lo puoi riprendere subito, e una possibile continuazione è [[l:rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:b8c6]], con il cavallo che entra in gioco [[f:5]][[f:6]]. La risposta più comune è però [[l:Q:c2c3]] [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [3] {"level":2,"percent":4.747110282971198,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [5] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d4c5"} [6] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2Pp4/5B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [7] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"}

## Posizione 20: 1. d4 Nf6 2. Bf4 d5 3. Nf3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.04: c5 e3 e6 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.08: e6 e3 c5 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.13: g6 Nbd2 Bg7 e3 O-O Be2 b6 Ne5 c5 h4
  - +0.19: Nbd7 e3 e6 a4 c5 h3 Qb6 b3 a5 Be2
  - +0.20: Bf5 c4 dxc4 e3 e6 Bxc4 Bd6 Bg5 Nbd7 Nc3
- Fascia: 165022 partite; vince il Bianco 48.1%, patta 7.2%, vince il Nero 44.7%
- Mosse più giocate: e6 28.4%, Bf5 21.9%, c5 19.6%, Nc6 8.5%, Bg4 6.0%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c7c5]] compare nel 9,3% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 57% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":9.28265322529904,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":3,"percent":56.9518156424581,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 21: 1. d4 Nf6 2. Nc3 d5 3. Bf4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.10: e6 Nb5 Na6 e3 Be7 Nf3 O-O Be2 c6 Nc3
  - -0.04: c5 e3 cxd4 exd4 a6 Nf3 Nc6 Ne5 Bd7 Ne2
  - 0.00: a6 e3 e6 g4 Bb4 Ne2 Nxg4 Rg1 g5 Rxg4
  - 0.00: g6 e3 Bg7 Nb5 Na6 Nc3 Nb8
  - 0.00: Bf5 e3 e6 Bd3 Bg6 h4 a6 Qf3 c5 dxc5
- Fascia: 161417 partite; vince il Bianco 49.3%, patta 5.8%, vince il Nero 44.9%
- Mosse più giocate: e6 21.0%, a6 18.8%, Bf5 18.5%, c6 17.6%, c5 10.4%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Rapport-Jobava System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Rapport-Jobava System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e7e6]] si gioca nel 20,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 48,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c3b5]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"28b21abeec","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":20.540296720804285,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":48.64239222201041,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"c3b5"}

## Posizione 22: 1. d4 Nf6 2. e3 e6 3. Bd3

- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.09: d5 Nf3 b6 c4 Bd6 O-O O-O Qc2 dxc4 Bxc4
  - +0.12: c5 Nf3 d5 b3 b6 O-O Bb7 Bb2 cxd4 Nxd4
  - +0.27: Nc6 Nf3 d5 Nbd2 Nb4 Bb5+ c6 Be2 c5 O-O
- Fascia: 12125 partite; vince il Bianco 50.9%, patta 5.3%, vince il Nero 43.7%
- Mosse più giocate: d5 47.0%, c5 25.2%, b6 15.7%, Be7 5.3%, Bb4+ 1.7%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio alla donna in d8 [[f:3]]. Il pedone in d5 controlla la casa c4: se l'alfiere in d3 si mette lì, può essere preso [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:c7c5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 47% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1d2]]: la trovi nel 49% delle partite [[f:9]]. L'analisi risponde con [[l:Q:b2b3]] [[f:10]], che lasciando b2 apre la strada all'alfiere in c1 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"controlla-casa","params":{"casa":"c4","chi":"d3","da":"d5","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d5"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":46.95257731958763,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":4,"percent":49.012218343383054,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b2b3"} [11] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b2b3"}

## Posizione 23: 1. d4 Nf6 2. c4 g6 3. Nc3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5
  - +0.19: cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Bg4
  - +0.11: h3 Bg7 cxd5 Nxd5 Nf3 O-O e4 Nxc3 bxc3 c5
  - +0.11: Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O
  - +0.08: Bd2 c5 cxd5 Nxd5 e4 Nxc3 Bxc3 cxd4 Bxd4 e5
- Fascia: 82947 partite; vince il Bianco 44.8%, patta 7.8%, vince il Nero 47.4%
- Mosse più giocate: cxd5 44.3%, Nf3 20.5%, e3 11.0%, Bg5 10.0%, Bf4 6.2%
- Avversario: **cxd5** (44.3%, 36713 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in d5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6d5]] [[f:2]][[f:3]].
  - Approfondita: Il pedone in c4 lascia il suo posto e prende quello in d5 [[f:1]]. La tua mossa è [[l:Q:f6d5]]: il cavallo si riprende il pedone [[f:3]]. Così il materiale torna uguale e il cavallo arriva al centro [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"level":3,"percent":97.01649175412294,"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Nf3** (20.5%, 17038 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g1f3]] si vede nel 21,9% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"359e35e26d","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":21.885004159209497,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":82.93697978596909,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **e3** (11.0%, 9099 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. La mossa [[l:P:e2e3]] compare nell'11% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nel 93,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"a":"g1f3","b":"e2e3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":10.96965532207313,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":4,"percent":93.9068100358423,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"}
- Avversario: **Bg5** (10.0%, 8280 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Stockholm Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1g5]] si gioca nel 10% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f6e4]], compare nel 39,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [3] {"openingId":"fea61fdc0b","pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":9.98227784006655,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1g5"} [8] {"level":4,"percent":39.057440940160696,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f6e4"}
- Avversario: **Bf4** (6.2%, 5161 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da f4 controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da f4 controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Brinckmann Attack» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:c1f4]] si vede nel 6,2% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nell'81,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"028e29c012","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"c1f4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":6.222045402485925,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [9] {"level":4,"percent":81.2276407456223,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [10] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 24: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Rb1 O-O
  - +0.22: h3 O-O Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
  - +0.14: e3 d6 Be2 Bf5 O-O O-O Nc3 Ne4 Nxe4 Bxe4
  - +0.13: g3 c6 Nc3 d5 Qb3 O-O Bg2 Qb6 O-O h6
  - 0.00: a3 O-O e3 c5 dxc5 Ne4 Be2 a5 Qd5 Nf6
- Fascia: 81795 partite; vince il Bianco 47.3%, patta 6.7%, vince il Nero 46.0%
- Mosse più giocate: Nc3 63.2%, g3 24.3%, e3 5.4%, Bf4 2.5%, Bg5 2.3%
- Avversario: **Nc3** (63.2%, 51701 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 63,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e8g8]], che compare nel 53,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che attacca il pedone in c4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"h2h3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":63.20802005012531,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":53.12536623304675,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 25: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Rb1 O-O
  - +0.22: h3 O-O Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
  - +0.14: e3 d6 Be2 Bf5 O-O O-O Nc3 Ne4 Nxe4 Bxe4
  - +0.13: g3 c6 Nc3 d5 Qb3 O-O Bg2 Qb6 O-O h6
  - 0.00: a3 O-O e3 c5 dxc5 Ne4 Be2 a5 Qd5 Nf6
- Fascia: 81795 partite; vince il Bianco 47.3%, patta 6.7%, vince il Nero 46.0%
- Mosse più giocate: Nc3 63.2%, g3 24.3%, e3 5.4%, Bf4 2.5%, Bg5 2.3%
- Avversario: **Nc3** (63.2%, 51701 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 63,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e8g8]], che compare nel 53,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che attacca il pedone in c4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"h2h3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":63.20802005012531,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":53.12536623304675,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 26: 1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.17: e3 c5 h3 Qb6 Qc1 O-O Be2 d6 O-O Nc6
  - +0.16: h3 c5 e3 d6 Be2 Qb6 Qc1 Nc6 c3 Be6
  - +0.12: c3 O-O e3 Nh5 Be5 f6 Bg3 d6 Be2 e5
  - 0.00: c4 c5 d5 b5 cxb5 a6 bxa6 Qb6 Nc3 O-O
  - 0.00: Nc3 d5 e3 O-O Nb5 Na6 Nc3
- Fascia: 44377 partite; vince il Bianco 46.8%, patta 6.6%, vince il Nero 46.6%
- Mosse più giocate: e3 63.4%, Nc3 11.2%, h3 6.8%, c3 6.7%, Nbd2 5.1%
- Avversario: **e3** (63.4%, 28135 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 63,4% delle partite [[f:7]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 53,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [3] {"openingId":"8f2a0b722c","pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"h2h3","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":63.39995943844784,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"level":4,"percent":53.644462228587074,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 27: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.19: c4 O-O Be2 b6 O-O Bb7 Nc3 d5 cxd5 Nxd5
  - 0.00: Be2 d5 b4 O-O O-O a5 c3 Nbd7 a4 Re8
  - 0.00: a3 O-O c4 c5 dxc5 Ne4 Qd5 Nf6
- Fascia: 34798 partite; vince il Bianco 44.1%, patta 6.7%, vince il Nero 49.2%
- Mosse più giocate: Bd3 38.3%, Be2 19.7%, c4 14.9%, b3 7.7%, Nbd2 4.9%
- Fine della linea: copertura

## Posizione 28: 1. d4 Nf6 2. Nf3 g6 3. g3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.06: Bg2 Bg7 c4 c6 cxd5 cxd5 Nc3 O-O O-O Ne4
  - 0.00: c4 c6 Bg2 Bg7 O-O O-O Qa4 a6 Rd1 b5
  - 0.00: a4 Bg7 Bg2 a5 O-O O-O c4 Nc6 Na3 Be6
- Fascia: 6843 partite; vince il Bianco 48.5%, patta 9.0%, vince il Nero 42.6%
- Mosse più giocate: Bg2 95.7%, c4 2.2%, c3 0.5%, Bg5 0.4%, b3 0.3%
- Avversario: **Bg2** (95.7%, 6551 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1g2]] compare nel 95,7% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nel 94,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"} [5] {"a":"f1g2","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":95.7328657021774,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":4,"percent":94.79783037475346,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 29: 1. d4 Nf6 2. Bf4 d5 3. e3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd2 Nc6 Ngf3 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: dxc5 e6 b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6
- Fascia: 51345 partite; vince il Bianco 44.5%, patta 6.9%, vince il Nero 48.6%
- Mosse più giocate: c3 65.7%, Nf3 17.5%, dxc5 5.1%, Nc3 4.1%, Nd2 3.0%
- Avversario: **c3** (65.7%, 33732 partite, solida)
  - Base (mossa): Il Bianco mette un pedone in c3 e, lasciando c2, apre la strada alla donna in d1 [[f:1]]. La tua mossa ora è [[l:Q:d8b6]]: la donna punta subito il pedone in b2 [[f:2]].
  - Approfondita: Qui c'è un particolare da notare: con [[l:Q:d8b6]] la donna nera attacca il pedone in b2, che nessun pezzo protegge [[f:2]]. La stessa mossa dà un difensore al tuo pedone in c5, attaccato da quello in d4 [[f:3]]. Due compiti con una mossa sola [[f:2]][[f:3]]. Molti però preferiscono prima [[l:Q:b8c6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"level":2,"percent":44.79727069938328,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"}
- Avversario: **Nf3** (17.5%, 8985 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:b1d2]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:g1f3]] si vede nel 17,5% delle partite [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 64,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"2ccb0d7b22","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":17.49926964650891,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 30: 1. d4 Nf6 2. Bf4 d5 3. Nf3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.11: e3 cxd4 exd4 Bf5 Ne5 Nfd7 Bd3 Bxd3 Nxd3 e6
  - -0.04: dxc5 e6 e3 Bxc5 c4 Nc6 Be2 O-O O-O dxc4
  - -0.10: c3 Nc6 a3 h6 h3 Qb6 b4 c4 a4 Qd8
- Fascia: 33176 partite; vince il Bianco 42.9%, patta 7.3%, vince il Nero 49.8%
- Mosse più giocate: e3 67.2%, c3 26.4%, dxc5 3.3%, c4 0.8%, Nc3 0.8%
- Avversario: **e3** (67.2%, 22283 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c5]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 67,2% delle partite [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 64,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [3] {"openingId":"2ccb0d7b22","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":67.16602363154087,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 31: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.05: Nb5 Na6 e3 Be7 Nf3 O-O Be2 Bd7 Ne5 c5
  - -0.12: Nf3 a6 e3 c5 dxc5 Bxc5 Bd3 Nbd7 e4 e5
  - -0.25: e3 Bb4 a3 Bxc3+ bxc3 c5 a4 Qa5 Ra3 O-O
- Fascia: 56934 partite; vince il Bianco 48.2%, patta 6.0%, vince il Nero 45.9%
- Mosse più giocate: e3 54.5%, Nb5 24.3%, Nf3 9.3%, a3 6.0%, f3 2.2%
- Avversario: **e3** (54.5%, 31040 partite, solida)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c3b5]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 54,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f8d6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 30,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8b4]] [[f:8]], che inchioda il cavallo in c3 al re [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"c3b5"} [5] {"a":"c3b5","b":"e2e3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":54.51926792426318,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":30.385880945258748,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8b4"} [9] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 32: 1. d4 Nf6 2. e3 e6 3. Bd3 d5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: b3 b6 Bb2 c5 Nf3 Bb7 O-O cxd4 Nxd4 Nbd7
  - +0.03: Nf3 c5 b3 Nc6 O-O b6 Bb2 Bb7 Nbd2 Be7
  - 0.00: c4 dxc4 Bxc4 c5 Nf3 cxd4 exd4 Nc6 O-O Be7
  - 0.00: Nd2 b6 Ngf3 c5 b3 cxd4 exd4 Ba6 c4 Bd6
  - -0.11: Be2 c5 Nf3 b6 b3 Bb7 Bb2 Nc6 O-O Rc8
- Fascia: 25208 partite; vince il Bianco 53.6%, patta 5.5%, vince il Nero 40.9%
- Mosse più giocate: Nd2 49.0%, f4 27.0%, Nf3 13.2%, c3 3.3%, Ne2 2.8%
- Fine della linea: copertura

## Posizione 33: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.45: Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2
  - +1.90: Bg7 e4 c6 dxc6 O-O e5 Nd5 cxb7 Bxb7 Nf3
  - +1.95: a6 e4 Bg7 Be2 O-O f4 c6 dxc6 Nxc6 d5
  - +2.07: Bf5 f3 c6 e4 Bc8 dxc6 bxc6 Be3 Bg7 Bd3
  - +2.10: c6 dxc6 bxc6 Nf3 Bg7 e4 O-O Bc4 Bg4 Be3
- Fascia: 37235 partite; vince il Bianco 44.2%, patta 8.8%, vince il Nero 47.0%
- Mosse più giocate: Nxd5 99.4%, Bg7 0.5%, c6 0.0%, Qxd5 0.0%, e6 0.0%
- La tua mossa: **Nxd5** (regola: migliore)
  - Base (mossa): Il tuo cavallo prende il pedone in d5 e il materiale torna uguale [[f:1]]. Attenzione: il Bianco può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Il cavallo si piazza al centro prendendo il pedone [[f:1]]. Siamo nella variante di cambio della Grünfeld («Grünfeld Defense: Exchange Variation») [[f:2]]. L'alternativa [[l:P:f8g7]] resta più indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:e2e4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"openingId":"684b3847b6","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [4] {"a":"f6d5","b":"f8g7","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 34: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.27: Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 Nc6 Be3
  - +0.42: c6 cxd5 cxd5 Bf4 Nc6 e3 Nh5 Be5 f6 Bg3
  - +0.64: e6 Bf4 Bg7 Rc1 a6 e3 O-O Qb3 Nc6 cxd5
  - +0.89: a6 cxd5 Nxd5 h4 Bg7 e4 Nxc3 bxc3 h6 Be3
- Fascia: 20700 partite; vince il Bianco 46.6%, patta 7.4%, vince il Nero 46.0%
- Mosse più giocate: Bg7 92.9%, c6 3.4%, dxc4 1.5%, Bg4 0.7%, e6 0.6%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'82,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 22,8% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"openingId":"378de6ba85","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":82.93697978596909,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":3,"percent":22.84940036900369,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 35: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Bg7 Nf3 O-O cxd5 Nxd5 Bc4 Nb6 Be2 c5 O-O
  - +0.29: e6 Nf3 Bg7 Be2 O-O O-O Qe7 b3 Rd8 Bb2
  - +0.34: c6 Be2 Bg7 Nf3 O-O O-O Ne4 Qb3 a5 Qc2
  - +0.39: a6 cxd5 Nxd5 Bc4 Nxc3 bxc3 c5 Nf3 Bg7 a4
  - +0.48: Nc6 Nf3 Bg7 Be2 O-O O-O Bf5 b3 e6 Bb2
- Fascia: 10323 partite; vince il Bianco 44.1%, patta 8.1%, vince il Nero 47.8%
- Mosse più giocate: Bg7 93.9%, c6 3.1%, dxc4 0.7%, e6 0.7%, c5 0.6%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 93,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g1f3]], che compare nel 59% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":93.9068100358423,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":59.04545454545455,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 36: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.16: Ne4 Bf4 Nxc3 bxc3 c5 e3 Bg7 cxd5 Qxd5 Be2
  - +0.17: Bg7 Bxf6 Bxf6 cxd5 c5 dxc5 Nd7 e3 O-O Nf3
  - +0.22: c5 Bxf6 exf6 cxd5 Qb6 e3 cxd4 Qxd4 Qxd4 exd4
  - +0.42: c6 Bxf6 exf6 cxd5 cxd5 e3 Nc6 Nge2 Be6 Nf4
- Fascia: 8339 partite; vince il Bianco 46.3%, patta 6.0%, vince il Nero 47.7%
- Mosse più giocate: Ne4 39.1%, Bg7 30.5%, c6 14.6%, dxc4 11.8%, e6 2.5%
- La tua mossa: **Ne4** (regola: migliore)
  - Base (mossa): Il cavallo in e4 attacca l'alfiere in g5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in e4 attacca l'alfiere in g5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8g7]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f6e4]] compare nel 39,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c3e4]]: la trovi nel 71,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g5h4]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"n","da":"e4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8g7","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":39.057440940160696,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [7] {"level":4,"percent":71.20049124961622,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [8] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g5h4"} [9] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"e4","con":"n","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g5h4"}

## Posizione 37: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.20: Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Ne2
  - +0.37: c6 e3 Bg7 Nf3 O-O Be2 dxc4 Bxc4 Nbd7 Rc1
  - +0.59: a6 e3 c6 h3 Bg7 Nf3 O-O Rc1 dxc4 Bxc4
  - +0.69: dxc4 e4 Bg7 Bxc4 O-O Nf3 Bg4 Be2 Nfd7 O-O
- Fascia: 5311 partite; vince il Bianco 47.3%, patta 6.5%, vince il Nero 46.3%
- Mosse più giocate: Bg7 81.2%, c6 10.1%, a6 4.3%, dxc4 1.6%, c5 1.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:c7c6]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nell'81,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e3]], compare nel 65% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":81.2276407456223,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":64.99395405078597,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 38: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. Nc3

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5 Qd2
  - +0.48: d6 e4 O-O Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.49: O-O e4 d6 Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.60: a5 e4 d6 Be2 O-O O-O e5 Be3 Bg4 dxe5
  - +0.63: Na6 e4 d6 h3 O-O Bg5 c5 d5 h6 Be3
- Fascia: 93861 partite; vince il Bianco 47.1%, patta 6.5%, vince il Nero 46.4%
- Mosse più giocate: O-O 53.1%, d6 29.5%, d5 12.9%, c6 1.8%, c5 0.8%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d6]], resta poco indietro [[f:7]][[f:8]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7d5]] si gioca nel 12,9% dei casi [[f:9]]. Aspettati soprattutto [[l:Q:c4d5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 24,4% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"378de6ba85","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":12.8924686504512,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [10] {"level":4,"percent":24.44430391753881,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 39: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. Nc3

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5 Qd2
  - +0.48: d6 e4 O-O Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.49: O-O e4 d6 Be2 e5 O-O Na6 Be3 Qe7 d5
  - +0.60: a5 e4 d6 Be2 O-O O-O e5 Be3 Bg4 dxe5
  - +0.63: Na6 e4 d6 h3 O-O Bg5 c5 d5 h6 Be3
- Fascia: 93861 partite; vince il Bianco 47.1%, patta 6.5%, vince il Nero 46.4%
- Mosse più giocate: O-O 53.1%, d6 29.5%, d5 12.9%, c6 1.8%, c5 0.8%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 mette sotto tiro il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d6]], resta poco indietro [[f:7]][[f:8]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7d5]] si gioca nel 12,9% dei casi [[f:9]]. Aspettati soprattutto [[l:Q:c4d5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 24,4% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"378de6ba85","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":12.8924686504512,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [10] {"level":4,"percent":24.44430391753881,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 40: 1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: O-O Be2 d6 h3 b6 a4 Nbd7 Bh2 a6 O-O
  - 0.00: d6 h3 O-O Be2 b6 a4 Nbd7 Bh2 a6 O-O
  - +0.04: c5 Nc3 cxd4 exd4 O-O Be2 d5 O-O Nc6 Ne5
- Fascia: 47483 partite; vince il Bianco 46.6%, patta 6.6%, vince il Nero 46.8%
- Mosse più giocate: O-O 53.6%, d6 33.3%, d5 5.4%, c5 2.5%, Nh5 1.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 53,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1d3]], che compare nel 24,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:h2h3]] [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d7d6","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":53.644462228587074,"pos":"rnbqk2r/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":24.305010208889588,"pos":"rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -","type":"migliore","uci":"h2h3"}

## Posizione 41: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 c6 O-O O-O b3 dxc4 bxc4 c5 Bb2
  - +0.16: c6 b3 Bg7 Bb2 Bf5 O-O O-O c4 Nbd7 cxd5
  - +0.33: a5 c4 dxc4 O-O Bg7 Na3 O-O Nxc4 a4 Bf4
  - +0.43: Nc6 O-O Bg7 b3 O-O Bb2 Re8 h3 b6 c4
- Fascia: 8112 partite; vince il Bianco 48.1%, patta 9.0%, vince il Nero 42.9%
- Mosse più giocate: Bg7 94.8%, c6 2.7%, c5 0.8%, e6 0.4%, Nc6 0.3%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 94,8% delle partite [[f:6]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 75% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":94.79783037475346,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":75,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 42: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Qb6 Qc2 Nc6 Nf3 g6 h3 Bf5 dxc5 Qxc5 Qb3
  - 0.00: Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2 Nd4 Ne4 Qc1
  - 0.00: e6 Nf3 Bd6 Bb5+ Nc6 O-O O-O Bxc6 bxc6 Bxd6
  - +0.14: Bg4 Nf3 Nc6 Nbd2 e6 Qb3 Qc8 Nh4 Bh5 h3
  - +0.21: Bd7 Nd2 Qb6 Ngf3 e6 Qc2 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 36096 partite; vince il Bianco 43.9%, patta 7.4%, vince il Nero 48.7%
- Mosse più giocate: Nc6 62.2%, Qb6 15.8%, e6 9.6%, cxd4 5.5%, Bf5 3.9%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 fa due lavori: attacca il pedone in b2, che nessuno protegge [[f:1]]. E intanto difende il tuo pedone in c5 [[f:2]].
  - Approfondita: La donna lavora su due fronti: punta il pedone in b2, rimasto senza difensori [[f:1]]. Nello stesso tempo dà sostegno al pedone in c5, sotto il tiro di d4 [[f:2]]. Il Bianco può rispondere con [[l:Q:d1c2]], che protegge b2 [[f:3]]. Se il Bianco gioca [[l:Q:d1b3]], una possibile continuazione è [[l:rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -:c5c4]], con il pedone che attacca la donna bianca [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [5] {"kind":"attacca","params":{"casa":"b3","con":"p","da":"c4","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"}

## Posizione 43: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. Nf3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6 O-O
  - +0.09: e6 c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4
  - +0.09: cxd4 exd4 Bf5 c4 Qb6 Qb3 dxc4 Bxc4 Qxb3 Bxb3
  - +0.17: Qb6 c4 cxd4 Qxd4 Nbd7 Nc3 Qxd4 exd4 dxc4 Bxc4
  - +0.19: Bd7 Be2 e6 O-O Nc6 h3 c4 c3 Be7 a4
- Fascia: 31255 partite; vince il Bianco 44.0%, patta 6.9%, vince il Nero 49.1%
- Mosse più giocate: Nc6 64.1%, Qb6 10.8%, e6 9.8%, cxd4 7.2%, Bg4 3.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 64,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 56,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":56.55064528744622,"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 44: 1. d4 Nf6 2. Bf4 d5 3. Nf3 c5 4. e3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6 O-O
  - +0.09: e6 c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4
  - +0.09: cxd4 exd4 Bf5 c4 Qb6 Qb3 dxc4 Bxc4 Qxb3 Bxb3
  - +0.17: Qb6 c4 cxd4 Qxd4 Nbd7 Nc3 Qxd4 exd4 dxc4 Bxc4
  - +0.19: Bd7 Be2 e6 O-O Nc6 h3 c4 c3 Be7 a4
- Fascia: 31255 partite; vince il Bianco 44.0%, patta 6.9%, vince il Nero 49.1%
- Mosse più giocate: Nc6 64.1%, Qb6 10.8%, e6 9.8%, cxd4 7.2%, Bg4 3.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 64,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 56,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":64.1273396256599,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":56.55064528744622,"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 45: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - -0.22: Bb4 Ne2 O-O a3 Be7 Ng3 c5 dxc5 Bxc5 Bd3
  - 0.00: Nbd7 a3 a6 g4 b5 g5 Ne4 Nxe4 dxe4 Bg2
  - 0.00: a6 g4 Bb4 Ne2 Nxg4 Rg1 g5 Rxg4 gxf4 Nxf4
- Fascia: 33430 partite; vince il Bianco 47.9%, patta 6.0%, vince il Nero 46.1%
- Mosse più giocate: Bd6 30.4%, c5 19.6%, Bb4 16.3%, a6 13.1%, Be7 8.6%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8d7]], resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:f8b4]] compare nel 16,3% delle partite tra giocatori da 1800 a 2199 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1d3]], che compare nel 54,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g1e2]] [[f:9]], che difende il cavallo in c3 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"b8d7","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":16.254860903380198,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":54.820444047086866,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"difende","params":{"attaccante":"b4","casa":"c3","chi":"b","con":"n","da":"e2","pezzo":"n","stato":"attaccato"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 46: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 O-O O-O Nc6
  - +0.18: Nf3 Bg7 e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4
  - +0.16: h3 Bg7 Nf3 Bf5 e3 c5 Bc4 Nxc3 bxc3 O-O
- Fascia: 37916 partite; vince il Bianco 44.1%, patta 8.8%, vince il Nero 47.1%
- Mosse più giocate: e4 84.2%, Nf3 5.1%, Nxd5 3.1%, Bd2 2.8%, g3 1.6%
- Avversario: **e4** (84.2%, 31925 partite, solida)
  - Base (mossa): Il pedone bianco in e4 attacca il tuo cavallo in d5, che vale più di un pedone [[f:1]]. La tua risposta è [[l:Q:d5c3]] [[f:2]].
  - Approfondita: Il Bianco costruisce il centro e intanto punta il tuo cavallo [[f:1]][[f:3]]. La tua mossa è [[l:Q:d5c3]]: il cavallo prende quello in c3 [[f:2]]. Lasciando e2, il pedone apre la strada all'alfiere in f1 e alla donna in d1 [[f:4]]. Controlla anche f5: se il tuo alfiere in c8 si mette lì, può essere preso [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}

## Posizione 47: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7
  - +0.24: cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 O-O Be2 b6
  - +0.23: h3 O-O cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be2 cxd4
  - +0.20: h4 c6 cxd5 cxd5 Bf4 O-O Qb3 a6 e3 Nc6
- Fascia: 31627 partite; vince il Bianco 45.7%, patta 7.6%, vince il Nero 46.7%
- Mosse più giocate: cxd5 24.4%, Bg5 20.6%, e3 19.0%, Bf4 16.1%, g3 6.2%
- Fine della linea: copertura

## Posizione 48: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.10: cxd5 Nxd5 Nxd5 Qxd5 Ne2 c6 Nc3 Qd8 Bc4 b5
  - +0.04: Nxd5 Nxd5 cxd5 Qxd5 Ne2 c6 Nc3 Qd8 Bc4 O-O
  - +0.03: Nf3 O-O cxd5 Nxd5 Qb3 Nxc3 bxc3 c5 Be2 Nc6
- Fascia: 11000 partite; vince il Bianco 43.7%, patta 8.2%, vince il Nero 48.1%
- Mosse più giocate: Nf3 59.0%, cxd5 9.6%, Bd3 6.1%, h3 6.0%, Bd2 4.3%
- Avversario: **Nf3** (59.0%, 6495 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Burille Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Three Knights Variation, Burille Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c4d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 59% delle partite [[f:7]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 75,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"2848eb86d2","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [6] {"a":"c4d5","b":"g1f3","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":59.04545454545455,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":75.15602979665795,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 49: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5 Ne4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.12: Bh4 Nxc3 bxc3 dxc4 e3 Be6 Be2 Nd7 Nf3 Bg7
  - +0.09: Bf4 Nxc3 bxc3 c5 e3 Nc6 cxd5 Qxd5 Qf3 Qxf3
  - +0.05: h4 c5 e3 Bg7 cxd5 Nxc3 bxc3 cxd4 cxd4 Qxd5
  - +0.04: cxd5 Nxg5 h4 Ne4 Nxe4 Qxd5 Nc3 Qa5 h5 Bg7
- Fascia: 3257 partite; vince il Bianco 40.7%, patta 5.4%, vince il Nero 53.9%
- Mosse più giocate: Nxe4 71.2%, Bh4 11.4%, Bf4 8.0%, Nf3 2.9%, cxd5 2.8%
- Avversario: **Nxe4** (71.2%, 2319 partite, solida)
  - Base (mossa): Il Bianco prende in e4 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in e4 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g5h4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 71,2% delle partite [[f:6]]. Aspettati [[l:Q:d5e4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"c3e4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"g5","chi":"","con":"n","da":"e4","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"c3e4"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g5h4"} [5] {"a":"g5h4","b":"c3e4","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":71.20049124961622,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPn3/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [7] {"level":4,"percent":100,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5e4"} [8] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"d5e4"}

## Posizione 50: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP1B2/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: e3 O-O cxd5 Nxd5 Nxd5 Qxd5 Bxc7 Na6 Bxa6 Qxg2
  - +0.07: Nf3 O-O Rc1 dxc4 e4 c5 dxc5 Qa5 Nd2 Be6
  - 0.00: Rc1 Nh5 Bd2 c5 e3 cxd4 exd4 dxc4 Nf3 O-O
  - -0.16: Be5 dxc4 e3 O-O Bxc4 c5 Nf3 Nc6 O-O cxd4
  - -0.32: c5 O-O Nf3 b6 cxb6 axb6 e3 Nh5 Bg5 h6
- Fascia: 4962 partite; vince il Bianco 46.7%, patta 6.3%, vince il Nero 47.0%
- Mosse più giocate: e3 65.0%, Nf3 13.1%, c5 6.0%, h3 4.2%, Qd2 3.4%
- Fine della linea: copertura

## Posizione 51: 1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. Nc3 d5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7
  - +0.24: cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 O-O Be2 b6
  - +0.23: h3 O-O cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be2 cxd4
  - +0.20: h4 c6 cxd5 cxd5 Bf4 O-O Qb3 a6 e3 Nc6
- Fascia: 31627 partite; vince il Bianco 45.7%, patta 7.6%, vince il Nero 46.7%
- Mosse più giocate: cxd5 24.4%, Bg5 20.6%, e3 19.0%, Bf4 16.1%, g3 6.2%
- Fine della linea: copertura

## Posizione 52: 1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. Nc3 d5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qb3 dxc4 Qxc4 O-O e4 a6 e5 b5 Qb3 Nfd7
  - +0.24: cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3 O-O Be2 b6
  - +0.23: h3 O-O cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be2 cxd4
  - +0.20: h4 c6 cxd5 cxd5 Bf4 O-O Qb3 a6 e3 Nc6
- Fascia: 31627 partite; vince il Bianco 45.7%, patta 7.6%, vince il Nero 46.7%
- Mosse più giocate: cxd5 24.4%, Bg5 20.6%, e3 19.0%, Bf4 16.1%, g3 6.2%
- Fine della linea: copertura

## Posizione 53: 1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3 O-O

- FEN: `rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.07: h3 c5 Be2 Nc6 c3 Qb6 Qc1 d5 O-O Bf5
  - +0.06: Be2 d6 O-O Nh5 Bg5 h6 Bh4 g5 Nfd2 Nf4
  - +0.06: c3 d6 h3 Nfd7 Bh2 e5 Be2 f5 O-O Nc6
  - 0.00: Nc3 c5 Be2 d5 O-O b6 Nb5 Nc6 Nc7 Rb8
  - 0.00: Nbd2 d6 c3 a5 a4 Nh5 Bg5 h6 Bh4 Qe8
- Fascia: 25468 partite; vince il Bianco 45.7%, patta 6.6%, vince il Nero 47.6%
- Mosse più giocate: Bd3 24.3%, Be2 18.1%, h3 14.0%, c3 12.7%, Nbd2 11.4%
- Fine della linea: copertura

## Posizione 54: 1. d4 Nf6 2. Nf3 g6 3. g3 d5 4. Bg2 Bg7

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.13: O-O O-O c4 c6 cxd5 cxd5 Nc3 Ne4 Nd2 Nf6
  - +0.12: c4 c6 cxd5 cxd5 Nc3 O-O O-O Ne4 Nd2 Nf6
  - 0.00: Nbd2 O-O O-O a5 c4 c5 cxd5 cxd4 Nxd4 Nxd5
  - 0.00: Bf4 O-O O-O c5 dxc5 Nbd7 c4 Nxc5 cxd5 Nxd5
  - 0.00: c3 O-O O-O a5 Re1 Nbd7 a4 c6 Nbd2 c5
- Fascia: 12616 partite; vince il Bianco 47.7%, patta 8.6%, vince il Nero 43.7%
- Mosse più giocate: O-O 75.0%, c4 8.5%, c3 6.0%, Nbd2 2.4%, b3 1.7%
- Fine della linea: copertura

## Posizione 55: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Qb3 c4 Qc2 g6 Nf3 Bf5 Qc1 Nc6 h3 Bg7
  - -0.05: Qc2 Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7
  - -0.11: Qc1 Nc6 Nf3 Nh5 dxc5 Qxc5 Bc7 d4 Be2 dxe3
  - -0.21: Qe2 Nc6 dxc5 Qxc5 Nf3 g6 Nbd2 a6 Qd1 Bg7
  - -0.21: b3 cxd4 exd4 Bf5 Nf3 e6 a4 Nc6 Be2 h6
- Fascia: 5726 partite; vince il Bianco 41.2%, patta 7.4%, vince il Nero 51.5%
- Mosse più giocate: Qb3 51.2%, Qc2 20.5%, Qc1 11.3%, b3 10.0%, Na3 4.2%
- Avversario: **Qb3** (51.2%, 2929 partite, solida)
  - Base (mossa): La donna in b3 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La donna in b3 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d1b3]] compare nel 51,2% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5c4]], compare nel 79,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1b3"} [2] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [4] {"a":"d1b3","b":"d1c2","distacco":"minimo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":51.15263709395739,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [6] {"level":4,"percent":79.17643120187479,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"c5c4"} [7] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"migliore","uci":"c5c4"}

## Posizione 56: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. Nf3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: Nbd2 e6 c3 Bd6 Bg3 O-O Bd3 a5 O-O Bxg3
  - +0.01: Be2 Nh5 Be5 cxd4 Bxd4 e6 O-O Nf6 c4 dxc4
  - -0.05: h3 e6 Bd3 a6 c3 Bd6 dxc5 Bxc5 Nbd2 Qe7
- Fascia: 23013 partite; vince il Bianco 43.3%, patta 6.9%, vince il Nero 49.8%
- Mosse più giocate: c3 56.6%, Nbd2 14.9%, Bb5 8.3%, Nc3 4.8%, c4 4.7%
- Fine della linea: copertura

## Posizione 57: 1. d4 Nf6 2. Bf4 d5 3. Nf3 c5 4. e3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: Nbd2 e6 c3 Bd6 Bg3 O-O Bd3 a5 O-O Bxg3
  - +0.01: Be2 Nh5 Be5 cxd4 Bxd4 e6 O-O Nf6 c4 dxc4
  - -0.05: h3 e6 Bd3 a6 c3 Bd6 dxc5 Bxc5 Nbd2 Qe7
- Fascia: 23013 partite; vince il Bianco 43.3%, patta 6.9%, vince il Nero 49.8%
- Mosse più giocate: c3 56.6%, Nbd2 14.9%, Bb5 8.3%, Nc3 4.8%, c4 4.7%
- Fine della linea: copertura

## Posizione 58: 1. d4 Nf6 2. Nc3 d5 3. Bf4 e6 4. e3 Bb4

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/1b1P1B2/2N1P3/PPP2PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.17: Ne2 O-O a3 Be7 Ng3 c5 dxc5 Nfd7 Bd6 Nxc5
  - -0.25: a3 Bxc3+ bxc3 c5 c4 Qa5+ Qd2 Qxd2+ Kxd2 cxd4
  - -0.26: h4 c5 Ne2 cxd4 exd4 O-O h5 Nc6 a3 Be7
  - -0.27: Bd3 c5 dxc5 Nbd7 Nf3 Bxc3+ bxc3 Nxc5 O-O O-O
  - -0.30: h3 c5 Ne2 cxd4 exd4 O-O a3 Ba5 g3 Nc6
- Fascia: 6711 partite; vince il Bianco 43.9%, patta 5.7%, vince il Nero 50.4%
- Mosse più giocate: Bd3 54.8%, Ne2 15.4%, a3 11.4%, Nf3 7.0%, Qd3 3.7%
- Fine della linea: copertura

## Posizione 59: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.26: Nxc3 bxc3 Bg7 Bg5 c5 Rc1 O-O Nf3 cxd4 cxd4
  - +0.91: Nb6 Be3 Bg7 h3 O-O Nf3 Nc6 Be2 f5 exf5
  - +1.03: Nf6 Nf3 Bg7 Qa4+ Bd7 Qb3 O-O e5 Ne8 Bg5
  - +2.69: Nb4 Qa4+ c6 Qxb4 e5 Qb3 exd4 Bc4 Qe7 Nce2
- Fascia: 31925 partite; vince il Bianco 44.0%, patta 8.8%, vince il Nero 47.2%
- Mosse più giocate: Nxc3 97.7%, Nb6 1.4%, Nf6 0.8%, Nb4 0.0%, Bg7 0.0%
- La tua mossa: **Nxc3** (regola: migliore)
  - Base (mossa): Il tuo cavallo prende il cavallo in c3, e il Bianco può riprendere [[f:1]]. Così il cavallo esce dal tiro del pedone senza ritirarsi.
  - Approfondita: Invece di ritirarti, scambi: il cavallo in d5 prende quello in c3 [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. La ritirata [[l:P:d5b6]] resta più indietro [[f:3]][[f:4]]. Per il Bianco una possibile continuazione è [[l:Q:b2c3]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"} [4] {"a":"d5c3","b":"d5b6","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 60: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3 Bg7 5. Nf3

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: O-O cxd5 Nxd5 Bc4 Nb6 Be2 c5 O-O cxd4 Nxd4
  - +0.22: e6 Be2 O-O O-O Qe7 Rb1 a5 b3 b6 Bb2
  - +0.31: c6 Be2 O-O O-O Ne4 Qb3 b6 Rd1 Nxc3 Qxc3
  - +0.45: a6 cxd5 Nxd5 Bc4 Nxc3 bxc3 O-O a4 c5 O-O
  - +0.50: Nc6 cxd5 Nxd5 e4 Nxc3 bxc3 O-O Be2 Na5 O-O
- Fascia: 14901 partite; vince il Bianco 44.2%, patta 8.3%, vince il Nero 47.4%
- Mosse più giocate: O-O 75.2%, c6 7.4%, Bg4 5.6%, c5 5.6%, e6 1.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 75,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:f1e2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 26,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:7]], che prende il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"e7e6","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":75.15602979665795,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":26.40440838818307,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"c4d5"} [8] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"c4d5"}

## Posizione 61: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5 Ne4 5. Nxe4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - -0.02: dxe4 e3 Bg7 Ne2 c5 Qd2 h6 Bf4 g5 Bxb8
  - +0.67: h6 Bxh6 Bxh6 cxd5 Qxd5 Nc3 Qa5 e3 c5 Bb5+
  - +1.89: f6 cxd5 fxg5 Qa4+ c6 dxc6 Nxc6 e3 Bd7 Be2
- Fascia: 2319 partite; vince il Bianco 37.4%, patta 5.3%, vince il Nero 57.4%
- Mosse più giocate: dxe4 100.0%
- La tua mossa: **dxe4** (regola: migliore)
  - Base (mossa): Con la presa del cavallo in e4 il materiale dei due colori torna uguale [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del cavallo in e4 il materiale dei due colori torna uguale [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:h7h6]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d5e4]] compare nel 100% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 67,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"d5e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"d5e4"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/6B1/2PPp3/8/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"d5e4"} [5] {"a":"d5e4","b":"h7h6","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":100,"pos":"rnbqkb1r/ppp1pp1p/6p1/3p2B1/2PPN3/8/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5e4"} [7] {"level":4,"percent":67.75721050365905,"pos":"rnbqkb1r/ppp1pp1p/6p1/6B1/2PPp3/8/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/ppp1pp1p/6p1/6B1/2PPp3/8/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 62: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.01: c4 Qc2 g6 h3 Nc6 Nf3 Bf5 Qc1 Bg7 Nbd2
  - +0.18: Nc6 Nd2 g6 Qxb6 axb6 h3 c4 g4 b5 Bg2
  - +0.21: e6 Nd2 Be7 Be2 O-O Ngf3 Qd8 Ne5 Nc6 O-O
  - +0.26: g6 Na3 Bg7 dxc5 Qd8 Bb5+ Bd7 Be2 Qc8 Nf3
  - +0.28: Qd8 Nf3 e6 Be2 Be7 Nbd2 O-O Ne5 Nc6 O-O
- Fascia: 2987 partite; vince il Bianco 42.1%, patta 8.0%, vince il Nero 49.9%
- Mosse più giocate: c4 79.2%, Nc6 8.9%, Qxb3 3.9%, Bf5 2.8%, e6 2.6%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in c4 attacca la donna in b3, che vale più del pedone [[f:1]]. Lasciando c5, la mossa apre la strada alla donna in b6 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c4 attacca la donna in b3, che vale più del pedone [[f:1]]. Lasciando c5, la mossa apre la strada alla donna in b6 [[f:2]]. Il pedone in c4 controlla la casa d3: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b8c6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:c5c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 79,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b3c2]], compare nel 51,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b3","con":"p","da":"c4","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"} [2] {"kind":"apre","params":{"pezzi":"qb6"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"} [3] {"kind":"controlla-casa","params":{"casa":"d3","chi":"f1","da":"c4","pezzo":"b"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"migliore","uci":"c5c4"} [6] {"a":"c5c4","b":"b8c6","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":79.17643120187479,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"c5c4"} [8] {"level":4,"percent":51.248413034278464,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b3c2"} [9] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"migliore","uci":"b3c2"}

## Posizione 63: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.18: bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 Nc6 d5 Ne5
  - -1.76: Qc2 Nxe4 Qxe4 Bg7 Nf3 O-O Bb5 c5 O-O cxd4
  - -2.97: Qd3 Na4 Nf3 Bg7 h4 h5 Qb3 Nb6 a4 a5
  - -3.20: Qf3 Na4 Bb5+ Bd7 Qb3 Nb6 Be2 Bg7 Nf3 O-O
- Fascia: 31202 partite; vince il Bianco 43.8%, patta 8.8%, vince il Nero 47.4%
- Mosse più giocate: bxc3 100.0%, b3 0.0%, Qd3 0.0%, Bc4 0.0%, Nf3 0.0%
- Avversario: **bxc3** (100.0%, 31188 partite, solida)
  - Base (mossa): Il Bianco prende il cavallo in c3 con il pedone e il materiale torna uguale [[f:1]]. Il pedone in c3 difende anche il pedone in d4 [[f:2]].
  - Approfondita: Il pedone in b2 prende in c3 [[f:1]]. Da lì difende il pedone in d4, che la tua donna guardava [[f:2]]. La casa b2 si libera e l'alfiere in c1 ha strada [[f:3]]. La tua mossa è [[l:Q:f8g7]], che mette in gioco l'alfiere [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 64: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. e3 Bg7 5. Nf3 O-O

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd5 Nxd5 Bc4 Nb6 Bb3 c5 O-O Bg4 dxc5 N6d7
  - 0.00: Qb3 e6 Be2 b6 O-O dxc4 Qxc4 Ba6 Qa4 Bxe2
  - 0.00: Bd2 e6 h3 c5 cxd5 cxd4 Nxd4 exd5 Be2 Nc6
  - 0.00: Be2 c5 dxc5 dxc4 O-O Qa5 Qd4 Be6 Ng5 Nc6
  - -0.03: h3 c5 Be2 cxd4 exd4 Nc6 O-O dxc4 Bxc4 Na5
- Fascia: 13066 partite; vince il Bianco 42.6%, patta 8.5%, vince il Nero 49.0%
- Mosse più giocate: Be2 26.4%, cxd5 20.4%, Bd3 20.1%, b3 7.0%, h3 6.3%
- Fine della linea: copertura

## Posizione 65: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5 Ne4 5. Nxe4 dxe4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/6B1/2PPp3/8/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.03: e3 c5 d5 h6 Bf4 Bg7 Qd2 Qb6 Rb1 g5
  - -0.12: Qd2 f6 Be3 e5 dxe5 Qxd2+ Bxd2 fxe5 h4 Bf5
  - -0.30: c5 Qd5 Bh4 e3 fxe3 Nc6 Nf3 Bh6 Bf2 e5
  - -0.44: Rc1 h6 Bd2 Qxd4 Qc2 Qf6 e3 Nc6 c5 Bg7
  - -0.47: Rb1 c5 d5 Bg7 Qd2 h6 Be3 Nd7 g3 O-O
- Fascia: 2323 partite; vince il Bianco 37.4%, patta 5.3%, vince il Nero 57.3%
- Mosse più giocate: e3 67.8%, Qc2 5.5%, Qd2 5.5%, f3 4.3%, g3 3.1%
- Fine della linea: copertura

## Posizione 66: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4

- FEN: `rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - 0.00: Qc2 g6 h3 Bf5 Qc1 Bg7 Nf3 Nc6 Be2 Nd7
  - -0.34: Qxb6 axb6 Na3 Nc6 Nb5 Ra5 a4 Bf5 Be2 e6
  - -0.85: Qa4+ Nc6 Qc2 Bf5 Qc1 Nh5 Bg3 Nxg3 hxg3 e5
  - -1.26: Qb4 Qc6 Qc5 Qxc5 dxc5 Nc6 b3 e5 Bg3 Ne4
  - -2.49: Bxc4 dxc4 Qxc4 Nc6 Nd2 Qxb2 Rb1 Qa3 Ngf3 e6
- Fascia: 2363 partite; vince il Bianco 40.4%, patta 8.2%, vince il Nero 51.4%
- Mosse più giocate: Qc2 51.2%, Qxb6 48.2%, Qa4+ 0.2%, Qb4 0.1%, Qd1 0.1%
- Avversario: **Qc2** (51.2%, 1211 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del pedone in c4: in c2 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: La donna si toglie dall'attacco del pedone in c4: in c2 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b3b6]], resta poco indietro [[f:4]][[f:5]]. [[l:P:b3c2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8c6]], che compare nel 48% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:8]], che lasciando g7 apre la strada all'alfiere in f8 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"c2","attaccante":"c4","con":"p","da":"b3","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b3c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b3c2"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"migliore","uci":"b3c2"} [5] {"a":"b3c2","b":"b3b6","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":51.248413034278464,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b3c2"} [7] {"level":4,"percent":47.980214344600164,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"g7g6"} [9] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 67: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.17: Bg7 Be3 c5 Qd2 Qa5 Rc1 cxd4 cxd4 Qxd2+ Bxd2
  - +0.28: c5 Bb5+ Bd7 Bxd7+ Nxd7 Nf3 Bg7 O-O Qa5 Bd2
  - +0.81: Nd7 h4 h5 Bc4 Bg7 Ne2 e5 Bg5 Bf6 f4
- Fascia: 31680 partite; vince il Bianco 43.8%, patta 8.9%, vince il Nero 47.3%
- Mosse più giocate: Bg7 90.1%, c5 9.4%, e5 0.2%, c6 0.2%, Nc6 0.0%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il tuo alfiere si sistema in g7 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone in g6 aveva fatto spazio, e ora l'alfiere lo occupa [[f:1]]. Da g7 guarda dritto al centro [[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. C'è anche [[l:P:c7c5]], che per l'analisi vale quasi lo stesso [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 68: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4 6. Qc2

- FEN: `rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.05: g6 Nf3 Nc6 h3 Bf5 Qc1 Bg7 Be2 Nd7 O-O
  - +0.26: Bg4 b3 cxb3 axb3 e6 Bd3 Be7 Ne2 Nc6 b4
  - +0.38: Bd7 Nd2 Nc6 Ngf3 Nh5 Be5 f6 Bg3 e6 Be2
  - +0.39: Nc6 Nd2 g6 e4 Qd8 Be2 Bg7 e5 Bf5 Qc1
  - +0.43: e6 Nd2 Nbd7 b3 cxb3 axb3 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 1213 partite; vince il Bianco 45.8%, patta 6.8%, vince il Nero 47.3%
- Mosse più giocate: Nc6 48.0%, g6 31.1%, Bf5 12.0%, Bg4 4.6%, e6 1.6%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:c8g4]], resta poco indietro [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:g7g6]] si vede nel 31,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:b1d2]], che compare nel 60,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g1f3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"c8g4","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":31.079967023907667,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":60.742705570291776,"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 69: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.17: Nf3 c5 Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2
  - +0.16: Be3 c5 Qd2 cxd4 cxd4 Nc6 Nf3 Bg4 Rd1 Bxf3
  - +0.14: Rb1 c5 Nf3 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2
- Fascia: 28547 partite; vince il Bianco 43.7%, patta 8.8%, vince il Nero 47.5%
- Mosse più giocate: Nf3 35.5%, Bc4 28.0%, Be3 11.3%, f4 4.0%, Bd3 3.8%
- Avversario: **Nf3** (35.5%, 10124 partite, solida)
  - Base (mossa): Il cavallo bianco esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:c7c5]], che sfida il centro [[f:3]].
  - Approfondita: Il Bianco rinforza il centro: il cavallo in f3 protegge il pedone in d4, che la tua donna guardava [[f:1]]. Da f3 il cavallo controlla anche la casa e5 [[f:2]][[f:4]]. La tua mossa è [[l:Q:c7c5]], un colpo diretto contro il pedone in d4 [[f:3]]. Il nome della posizione è «Grünfeld Defense: Exchange Variation, Modern Exchange Variation» [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"openingId":"6cc5c9d889","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"nome"}
- Avversario: **Bc4** (28.0%, 7982 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Exchange Variation, Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Exchange Variation, Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. In questa posizione l'analisi preferisce [[l:P:g1f3]] [[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f1c4]] si vede nel 28% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c7c5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 71,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"6ce06238a2","pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"level":4,"percent":27.96090657512173,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [7] {"level":4,"percent":71.32674753032387,"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 70: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6

- FEN: `rnb1kb1r/pp2pp1p/1q3np1/3p4/2pP1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 Nc6 h3 Bf5 Qc1 Bg7 Be2 Nd7 Nbd2 O-O
  - 0.00: Nd2 Bf5 Qc1 Nc6 h3 Bg7 Ngf3 O-O Be2 Nd7
  - 0.00: h3 Bf5 Qc1 Nc6 Nd2 Bg7 Ngf3 O-O Be2 Nd7
  - 0.00: Qc1 Nc6 h3 a5 b3 cxb3 axb3 Bg7 Nf3 O-O
  - 0.00: Be2 Nc6 Qc1 Bg7 h3 a5 b3 cxb3 axb3 Qxb3
- Fascia: 377 partite; vince il Bianco 33.4%, patta 5.0%, vince il Nero 61.5%
- Mosse più giocate: Nd2 60.7%, Nf3 17.2%, b3 8.5%, h3 4.0%, f3 3.2%
- Fine della linea: copertura

## Posizione 71: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: c5 Rb1 O-O Be2 Bg4 O-O cxd4 cxd4 Bxf3 Bxf3
  - +0.45: Bg4 Qb3 c5 Bb5+ Nc6 d5 a6 dxc6 axb5 cxb7
  - +0.46: O-O Be2 c5 O-O Bg4 Be3 Qa5 Rb1 Qxc3 dxc5
- Fascia: 17398 partite; vince il Bianco 42.7%, patta 9.3%, vince il Nero 48.0%
- Mosse più giocate: c5 73.2%, O-O 22.4%, Bg4 3.0%, Nc6 0.4%, c6 0.4%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il tuo pedone in c5 sfida il pedone bianco in d4 [[f:1]]. Il centro del Bianco non resta in pace.
  - Approfondita: Ecco il contrattacco dal fianco: il pedone in c5 contro il pedone in d4 [[f:1]]. Lasciando c7, apre la strada alla donna in d8 [[f:2]]. L'alternativa [[l:P:c8g4]] resta poco indietro [[f:3]][[f:4]]. Il pedone in d4 adesso è sotto tiro [[f:1]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"c8g4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 72: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.20: O-O Ne2 c5 O-O Nc6 Be3 b6 Rc1 Bb7 Qd2
  - +0.24: c5 Ne2 O-O O-O Nc6 Be3 b6 Qd2 Bb7 Rac1
  - +0.44: a6 Be3 O-O Nf3 c5 O-O Bg4 Be2 b5 h3
  - +0.62: Nc6 Nf3 Na5 Be2 O-O O-O c5 h3 b6 Bf4
  - +0.74: Bd7 Nf3 c5 O-O O-O h3 b5 Be2 Nc6 Be3
- Fascia: 7997 partite; vince il Bianco 47.8%, patta 8.5%, vince il Nero 43.7%
- Mosse più giocate: c5 71.3%, O-O 27.4%, e6 0.4%, Nc6 0.3%, c6 0.2%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:e8g8]] si vede nel 27,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:g1e2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 72,8% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c1e3]] [[f:7]], che difende il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c7c5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":27.38526947605352,"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":72.8310502283105,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"migliore","uci":"c1e3"} [8] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"c1e3"}

## Posizione 73: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: h3 O-O Be2 cxd4 cxd4 Nc6 Be3 Qa5+ Bd2 Qa3
  - +0.16: Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 cxd4
  - +0.16: Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4
  - +0.08: Bb5+ Nc6 Rb1 O-O d5 Ne5 O-O a6 Be2 Nxf3+
  - 0.00: Bf4 Qa5 Bd2 O-O Be2 Bg4 O-O Rd8 Qc2 Bxf3
- Fascia: 13624 partite; vince il Bianco 42.2%, patta 9.5%, vince il Nero 48.3%
- Mosse più giocate: Be3 33.7%, Bb5+ 19.6%, Bc4 11.1%, Rb1 7.9%, Be2 7.0%
- Avversario: **Be3** (33.7%, 4585 partite, solida)
  - Base (mossa): L'alfiere bianco esce in e3 e difende il pedone in d4, attaccato dal pedone in c5 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d8a5]] [[f:3]].
  - Approfondita: L'alfiere in e3 entra in gioco e protegge il centro [[f:1]][[f:2]]. Lasciando c1, apre la strada alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:d8a5]]: la donna attacca il pedone in c3, che non ha difensori [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:h2h3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [5] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [6] {"a":"h2h3","b":"c1e3","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"}

## Posizione 74: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O

- FEN: `rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: Be3 c5 Ne2 Nc6 O-O b6 Bb5 Na5 Rc1 Bd7
  - +0.17: Ne2 c5 Be3 Nc6 O-O b6 Bb5 Na5 Rc1 Bd7
  - 0.00: Rb1 c5 Ne2 Nc6 Be3 cxd4 cxd4 Qa5+ Qd2 Rd8
  - 0.00: h4 c5 Ne2 Nc6 Be3 cxd4 cxd4 Qa5+ Qd2 Qxd2+
  - 0.00: Nf3 c5 Be3 Nc6 O-O cxd4 cxd4 Bg4 d5 Ne5
- Fascia: 2190 partite; vince il Bianco 47.6%, patta 8.9%, vince il Nero 43.6%
- Mosse più giocate: Ne2 72.8%, Nf3 10.5%, Be3 10.4%, h3 1.5%, f4 0.7%
- Avversario: **Ne2** (72.8%, 1595 partite, solida)
  - Base (mossa): Il cavallo esce in e2 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo esce in e2 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:c1e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:g1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 72,8% delle partite [[f:7]]. Aspettati [[l:Q:c7c5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'84,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [4] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"g1e2","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":72.8310502283105,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"level":4,"percent":84.72135253600501,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"migliore","uci":"c7c5"}

## Posizione 75: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Qa5 Qd2 Nc6 Rb1 cxd4 cxd4 O-O Bd3 Bg4 Qxa5
  - +0.16: Nc6 Rc1 cxd4 cxd4 O-O d5 Ne5 Nxe5 Bxe5 Be2
  - +0.18: Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 Nd7 Rxb7
- Fascia: 5304 partite; vince il Bianco 40.9%, patta 10.0%, vince il Nero 49.0%
- Mosse più giocate: Nc6 36.5%, O-O 25.5%, Qa5 24.3%, Bg4 9.4%, cxd4 4.1%
- La tua mossa: **Qa5** (regola: migliore)
  - Base (mossa): La tua donna esce in a5 e attacca il pedone in c3, che non ha difensori [[f:1]]. Da lì difende anche il pedone in c5 [[f:2]].
  - Approfondita: La donna trova una casa attiva: da a5 punta il pedone in c3 [[f:1]]. Intanto protegge il pedone in c5, che il pedone in d4 stava guardando [[f:2]]. Attacco e difesa in una sola mossa [[f:1]][[f:2]]. L'analisi la mette appena davanti a [[l:P:b8c6]] [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"a5","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [3] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"} [4] {"a":"d8a5","b":"b8c6","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 76: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2

- FEN: `rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.32: c5 O-O Nc6 Be3 b6 Rc1 Bb7 d5 Ne5 Bb3
  - +0.37: Nc6 O-O Na5 Bd3 c5 Be3 b6 Rc1 e5 dxe5
  - +0.52: e5 O-O exd4 cxd4 Nc6 e5 Na5 Bd3 Be6 Ba3
  - +0.52: Qd7 O-O b5 Bd3 c5 d5 e6 dxe6 Qxe6 Nf4
  - +0.61: Re8 O-O Nc6 Bg5 Na5 Bd3 c5 Rb1 a6 Be3
- Fascia: 1597 partite; vince il Bianco 49.0%, patta 9.1%, vince il Nero 41.8%
- Mosse più giocate: c5 84.7%, Nc6 3.4%, c6 2.4%, Bg4 2.4%, b6 2.2%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. In c5 il pedone è indifeso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Exchange Variation, Spassky Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c7c5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'84,7% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 66,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"statico"} [4] {"openingId":"1dc2db8ec2","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"nome"} [5] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"migliore","uci":"c7c5"} [7] {"a":"c7c5","b":"b8c6","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":84.72135253600501,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"level":4,"percent":66.76319176319177,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"}

## Posizione 77: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.17: Qd2 Nc6 Rb1 cxd4 cxd4 O-O Qxa5 Nxa5 Bd3 Bg4
  - +0.02: Nd2 O-O Be2 Qxc3 Rc1 Qb4 Rxc5 Nc6 Rc4 Qb2
  - 0.00: Bd2 Bg4 Rb1 Qxa2 d5 Nd7 Ra1 Qb2 Rb1
- Fascia: 1289 partite; vince il Bianco 39.1%, patta 9.5%, vince il Nero 51.4%
- Mosse più giocate: Qd2 62.9%, Qb3 14.0%, Qc2 10.9%, Bd2 6.1%, Rc1 2.4%
- Avversario: **Qd2** (62.9%, 811 partite, solida)
  - Base (mossa): La donna bianca si mette in d2 e difende il pedone in a2 [[f:1]]. Con l'alfiere già uscito, anche l'arrocco lungo è più vicino [[f:2]].
  - Approfondita: La donna fa un passo per coprire il pedone in a2, che la tua donna guardava [[f:1]]. Libera anche la strada per l'arrocco lungo [[f:2]]. L'analisi la mette appena davanti a [[l:P:f3d2]] [[f:3]][[f:4]]. La tua mossa può essere [[l:Q:e8g8]], l'arrocco corto [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"a5","casa":"a2","chi":"q","con":"q","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"f3d2","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [6] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 78: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.21: Be3 Nc6 O-O b6 Qd2 Bb7 Rfd1 Na5 Bd3 Rc8
  - +0.17: O-O Nc6 Be3 b6 Qd2 Bb7 Rfd1 Na5 Bd3 Rc8
  - 0.00: d5 Nd7 a4 f5 d6+ Kh8 Bg5 Bf6 Bh6 Bg7
  - 0.00: f3 cxd4 cxd4 Nc6 Be3 Na5 Bd3 Nc6 Bc4
  - 0.00: h4 Nc6 Be3 cxd4 cxd4 Na5 Bb3 h5 O-O Nxb3
- Fascia: 3108 partite; vince il Bianco 48.8%, patta 8.9%, vince il Nero 42.3%
- Mosse più giocate: O-O 66.8%, Be3 29.2%, d5 1.5%, h4 0.6%, Rb1 0.5%
- Fine della linea: copertura

## Posizione 79: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.26: O-O Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+
  - +0.30: Nc6 Rb1 a6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 e6 Bd3
  - +0.38: cxd4 cxd4 Qxd2+ Kxd2 Nc6 Rb1 O-O Bd3 Rd8 d5
  - +0.39: Nd7 Bd3 b6 h4 cxd4 cxd4 Nc5 Bc4 Qxd2+ Nxd2
  - +0.45: Bg4 Rb1 a6 Rxb7 Nc6 Bc4 Rc8 Bd5 Bxf3 gxf3
- Fascia: 863 partite; vince il Bianco 40.7%, patta 10.8%, vince il Nero 48.6%
- Mosse più giocate: Nc6 59.3%, O-O 25.0%, Bg4 10.7%, cxd4 4.5%, Nd7 0.3%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto: il re in g8 e la torre in f8 [[f:1]]. Il re si toglie dal centro e la torre esce dall'angolo.
  - Approfondita: Con l'arrocco il re va al riparo dietro l'alfiere e la torre si avvicina al centro [[f:1]]. Una sola mossa sistema re e torre [[f:1]]. Tra questa mossa e [[l:P:b8c6]] l'analisi vede una differenza minima [[f:2]][[f:3]]. Se il Bianco gioca [[l:Q:a1c1]], la torre va a difendere il pedone in c3 [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"b8c6","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"migliore","uci":"a1c1"} [5] {"kind":"difende","params":{"attaccante":"a5","casa":"c3","chi":"q","con":"r","da":"c1","pezzo":"p","stato":"attaccato"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"a1c1"}

## Posizione 80: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O

- FEN: `rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.26: Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+ Bxc8
  - 0.00: Rb1 b6 Rc1 Nd7 Bd3 Ba6 Bxa6 Qxa6 Qe2 Qa4
  - 0.00: h4 Nc6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 Rd8 Bc4 Bd7
  - 0.00: Bc4 Bg4 Rb1 Nc6 Rb5 Qc7 d5 Bxf3 gxf3 Nd4
  - -0.13: Bd3 Rd8 Rc1 Bg4 Ng5 Nc6 d5 Ne5 h3 Nxd3+
- Fascia: 296 partite; vince il Bianco 45.6%, patta 9.8%, vince il Nero 44.6%
- Mosse più giocate: Be2 38.5%, Rc1 23.0%, Bc4 15.2%, Rb1 6.1%, Bd3 5.4%
- Avversario: **Be2** (38.5%, 114 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:a1c1]], e questa mossa resta poco indietro [[f:4]][[f:5]]. [[l:P:f1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 57,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c5d4]] [[f:8]], che prende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"migliore","uci":"a1c1"} [5] {"a":"a1c1","b":"f1e2","distacco":"piccolo","pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":38.513513513513516,"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":4,"percent":57.91505791505791,"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"migliore","uci":"c5d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"}

## Posizione 81: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O 10. Be2

- FEN: `rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.06: cxd4 cxd4 Qxd2+ Kxd2 Nc6 Rac1 Rd8 Rhd1 Nxd4 Nxd4
  - -0.04: Nc6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 Rd8 Rhd1 Nxd4 Nxd4
  - +0.07: Bg4 Rb1 Bxf3 gxf3 a6 Rc1 e6 d5 exd5 exd5
  - +0.11: Rd8 Rc1 cxd4 cxd4 Qxd2+ Bxd2 b6 Rc7 Na6 Rxc8
  - +0.13: b6 Rc1 Ba6 Bxa6 Nxa6 O-O cxd4 cxd4 Qxd2 Bxd2
- Fascia: 259 partite; vince il Bianco 39.4%, patta 8.9%, vince il Nero 51.7%
- Mosse più giocate: Nc6 57.9%, Rd8 17.0%, Bg4 12.4%, cxd4 11.2%, Nd7 0.8%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in e3, che vale più del pedone [[f:1]][[f:2]]. Lasciando c5, la mossa dà più spazio alla donna in a5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in e3, che vale più del pedone [[f:1]][[f:2]]. Lasciando c5, la mossa dà più spazio alla donna in a5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c5d4]] si vede nell'11,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c3d4]] [[f:8]], che prende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"} [2] {"kind":"attacca","params":{"casa":"e3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"b"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"} [3] {"kind":"apre","params":{"pezzi":"qa5"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"migliore","uci":"c5d4"} [6] {"a":"c5d4","b":"b8c6","distacco":"minimo","pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":11.196911196911197,"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"frequenza","uci":"c5d4"} [8] {"pos":"rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -","type":"migliore","uci":"c3d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -","type":"effetto","uci":"c3d4"}

## Posizione 82: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O 10. Be2 cxd4

- FEN: `rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - 0.00: cxd4 Qxd2+ Kxd2 Nc6 Rhd1 Rd8 Ke1 Bg4 Rab1 Bxf3
  - -0.40: Nxd4 Rd8 Rd1 b6 O-O Bb7 Bc4 Nd7 Ne6 fxe6
  - -1.09: Bxd4 Rd8 Qe3 e5 Bc5 Na6 Be7 Rd7 Bh4 Nc5
  - -4.53: Bf4 d3 O-O dxe2 Qxe2 Bg4 h3 Bxf3 Qxf3 Nc6
  - -4.63: Bg5 d3 O-O dxe2 Qxe2 Bg4 Bxe7 Re8 Bb4 Qa6
- Fascia: 29 partite; vince il Bianco 37.9%, patta 10.3%, vince il Nero 51.7%
- Mosse più giocate: cxd4 96.6%, Nxd4 3.4%
- Fine della linea: dati-insufficienti
