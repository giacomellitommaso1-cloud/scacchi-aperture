# Scheda dei fatti: Queen's Pawn Game (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b3-queen-s-pawn-game-d2d4` (classica-tattica), albero `b3-queen-s-pawn-game-d2d4`
- Metriche: solidità -8 cp, popolarità 50.8%, posizioni da imparare 19, copertura alla mossa 5 0.8%, S 0.24, T 0.00
- Pro: Scelta più comune: i giocatori da 1400 a 1799 fanno queste mosse di partenza con una frequenza del 51%, contro una del 16% per «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b3-queen-s-pawn-game-d2d4","type":"metrica","value":0.5075741356546705} [2] {"metric":"popularity","treeId":"b3-indian-defense-d2d4","type":"metrica","value":0.15761707081919227}

## Obiettivo e piani

- Linea più giocata dai Maestri: c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bh4 dxc4 e4 g5
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): c2c4 86%, d5c4 9%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 57%, Bianco Nf3 53%, Bianco Nc3 37%
- Struttura alla fine della linea: {"centralPawns":3,"doubled":["c4","c6"],"halfOpenFiles":["b:d","w:c"],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:c2c4 c7c6 g1f3 g8f6 b1c3 e7e6 c1g5 h7h6 g5h4 d5c4 e2e4 g7g5]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:c2c4 c7c6 g1f3 g8f6 b1c3 e7e6 c1g5 h7h6 g5h4 d5c4 e2e4 g7g5]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/pp3p2/2p1pn1p/6p1/2pPP2B/2N2N2/PP3PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l3`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:22:19.131Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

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
- La tua mossa: **d5** (regola: identita)
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 2: 1. d4 d5

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.27: c4 dxc4 Nf3 Nf6 e3 c5 Bxc4 e6 O-O a6
  - +0.16: Nf3 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O
  - +0.09: e3 Nf6 c4 e6 Nf3 Be7 Be2 dxc4 O-O c5
  - +0.05: Bf4 c5 e3 cxd4 exd4 Nc6 Nf3 Bf5 c4 e6
  - 0.00: c3 Nf6 Nf3 e6 Bf4 Bd6 e3 O-O Nbd2 c5
- Fascia: 8924148 partite; vince il Bianco 51.3%, patta 4.6%, vince il Nero 44.1%
- Mosse più giocate: c4 33.1%, Bf4 23.6%, Nf3 15.8%, Nc3 9.3%, e3 8.6%
- Avversario: **c4** (33.1%, 2954694 partite, solida)
  - Base (mossa): Il pedone bianco in c4 sfida il tuo pedone in d5 [[f:1]]. La tua risposta è [[l:Q:c7c6]], che dà sostegno al centro [[f:2]].
  - Approfondita: Il Bianco attacca il centro dal fianco: il pedone in c4 sfida quello in d5 [[f:1]]. La casa c2 si libera e la donna bianca in d1 ha strada [[f:3]]. Questo è il «Gambetto di Donna» («Queen's Gambit») [[f:4]]. La tua mossa è [[l:Q:c7c6]], e così il pedone in d5 è difeso [[f:2]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"}
- Avversario: **Bf4** (23.6%, 2104942 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 [[f:1]][[f:2]]. Il Nero può subito farsi sentire con [[l:Q:c7c5]] [[f:3]].
  - Approfondita: Con questa mossa si arriva al «Sistema Londra accelerato» («Queen's Pawn Game: Accelerated London System») [[f:4]]. Da f4 l'alfiere controlla la casa e5 [[f:1]][[f:2]]. La risposta che si vede di più è [[l:Q:b8c6]] [[f:5]]. Il Nero ha però anche [[l:Q:c7c5]], che sfida subito il pedone in d4 [[f:3]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [5] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"}
- Avversario: **Nf3** (15.8%, 1413727 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e controlla la casa e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:1]]. Da lì sorveglia e5 [[f:2]]. L'analisi preferisce [[l:P:c2c4]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]] [[f:6]]. Lasciando e7, quella mossa apre le linee dell'alfiere in f8 e della donna in d8 [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [7] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Nc3** (9.3%, 830890 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c2c4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:b1c3]] compare nel 12,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 51,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"6c33ec02e1","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":12.59589044438624,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":51.881225904791506,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **e3** (8.6%, 769406 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c2c4]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:e2e3]] si gioca nell'11,1% dei casi [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 30,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b7b6]] [[f:8]], che lasciando b7 apre la strada all'alfiere in c8 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"22df539a21","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"e2e3","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":11.074746445189582,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":30.820552603371098,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b7b6"} [9] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b7b6"}

## Posizione 3: 1. d4 d5 2. c4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 e3
  - +0.20: e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 h6 Bh4
  - +0.26: dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6
  - +0.40: c5 cxd5 Qxd5 Nf3 cxd4 Nc3 Qa5 Nxd4 Nf6 a3
  - +0.42: Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4 a3 Bxc3+ bxc3
- Fascia: 2957787 partite; vince il Bianco 53.2%, patta 4.5%, vince il Nero 42.4%
- Mosse più giocate: dxc4 28.2%, e6 24.4%, c6 18.2%, Nf6 15.9%, Bf5 3.7%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 difende il tuo pedone in d5, attaccato dal pedone in c4 [[f:1]]. È la porta della «Difesa Slava» («Slav Defense») [[f:2]].
  - Approfondita: Sostegno prima di tutto: il pedone in d5 era attaccato, e il pedone in c6 lo difende [[f:1]]. La casa c7 si libera e si apre la strada alla donna in d8 [[f:3]]. La posizione si chiama «Difesa Slava» [[f:2]]. Il Bianco può rispondere con [[l:Q:b1c3]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"9a02478e7c","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 4: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 2102500 partite; vince il Bianco 51.0%, patta 4.7%, vince il Nero 44.3%
- Mosse più giocate: Nc6 26.6%, Nf6 24.8%, Bf5 17.4%, e6 15.9%, c5 5.2%
- La tua mossa: **c5** (regola: identita)
  - Base (mossa): Il pedone in c5 sfida il pedone bianco in d4 [[f:1]]. La si vede di rado, ma è la prima scelta dell'analisi: un bel colpo da avere in tasca [[f:2]][[f:3]].
  - Approfondita: Il Nero colpisce di lato: il pedone in c5 sfida quello in d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:4]]. Il Bianco risponde più spesso con [[l:Q:e2e3]], che dà un sostegno al pedone in d4 [[f:5]][[f:6]]. Se il Bianco gioca [[l:Q:e2e3]], la tua mossa è [[l:rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:g8f6]]: fuori il cavallo [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [3] {"level":2,"percent":2.943393541676901,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [5] {"level":2,"percent":41.06854263713281,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [7] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 5: 1. d4 d5 2. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.05: e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.09: Nf6 c4 e6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.12: c5 c4 Nf6 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4
  - +0.16: Nd7 g3 Nb6 Nc3 Bf5 Nh4 e6 Nxf5 exf5 Qd3
  - +0.17: c6 Bf4 Bf5 c4 dxc4 Nbd2 Nf6 Nxc4 e6 a3
- Fascia: 1666845 partite; vince il Bianco 50.7%, patta 4.8%, vince il Nero 44.5%
- Mosse più giocate: Nc6 26.8%, Nf6 25.8%, e6 13.3%, Bf5 12.2%, Bg4 7.0%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e7e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:g8f6]] si vede nel 22,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 32,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:9]], che sfida il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"ac94cbc806","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":22.9056127238544,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":1,"percent":32.33600424314751,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [10] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 6: 1. d4 d5 2. Nc3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 64, fonte `lichess-eval-archive`:
  - -0.07: Nf6 Bf4 e6 Nb5 Na6 e3 Be7 Nf3 c6 Nc3
  - +0.03: Bf5 f3 Nf6 g4 Bg6 g5 Nh5 e4 dxe4 fxe4
  - +0.09: c5 e4 dxe4 d5 Nf6 Nge2 e6 Nf4 Nxd5 Ncxd5
- Fascia: 855464 partite; vince il Bianco 49.5%, patta 4.3%, vince il Nero 46.2%
- Mosse più giocate: Nf6 48.0%, e6 19.5%, Nc6 8.7%, Bf5 8.6%, c6 8.2%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8f5]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 51,9% delle partite [[f:8]]. Aspettati [[l:Q:c1f4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 43,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"6038c084a1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"c8f5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":51.881225904791506,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":43.801482541633284,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 7: 1. d4 d5 2. e3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.04: b6 c4 e6 g3 Bb7 Bg2 Nf6 cxd5 exd5 Nh3
  - +0.06: Nf6 c4 e6 Nf3 Nbd7 c5 a5 Nc3 Be7 Bd3
  - +0.09: Nd7 Nf3 Ngf6 b3 c5 Bb2 cxd4 exd4 g6 Nc3
  - +0.09: c6 Bd3 Nf6 Nf3 Bg4 h3 Bh5 Nbd2 e6 c4
  - +0.11: e6 Nf3 Nf6 Bd3 Be7 O-O O-O c4 dxc4 Bxc4
- Fascia: 804606 partite; vince il Bianco 48.9%, patta 4.8%, vince il Nero 46.2%
- Mosse più giocate: Nf6 26.8%, Nc6 21.5%, Bf5 16.0%, e6 15.4%, c5 5.8%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Apertura di pedone di Donna» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Apertura di pedone di Donna» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:b7b6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:g8f6]] si vede nel 24,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:g1f3]], compare nel 24,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"706720bfed","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b7b6"} [6] {"a":"b7b6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":24.269318528398973,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":24.657334112521916,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 8: 1. d4 d5 2. c4 c6

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.21: Nc3 Nf6 Nf3 e6 Bg5 h6 Bh4 Be7 e3 O-O
  - +0.20: Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 Nbd7
  - +0.18: cxd5 cxd5 Bf4 Nf6 e3 Nc6 Bb5 e6 Nc3 Bd6
  - +0.11: e3 Bf5 Nf3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O Be7
  - +0.08: g3 g6 Bg2 Nf6 Nf3 Bg7 b3 dxc4 bxc4 O-O
- Fascia: 681852 partite; vince il Bianco 50.9%, patta 4.8%, vince il Nero 44.3%
- Mosse più giocate: Nc3 50.6%, Nf3 16.8%, cxd5 12.9%, e3 10.0%, c5 3.7%
- Avversario: **Nc3** (50.6%, 345310 partite, solida)
  - Base (mossa): Il cavallo bianco esce in c3 e da lì controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:d5c4]] [[f:3]].
  - Approfondita: Un cavallo in campo che guarda il centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d5c4]]: il pedone lascia il centro e prende quello in c4 [[f:3]]. Così il pedone bianco in c4 sparisce e al suo posto c'è il tuo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], quasi allo stesso livello [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Nf3** (16.8%, 114789 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 16,8% dei casi [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 41,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"c1785c05a5","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":16.83488498970451,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":41.25393934137104,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **cxd5** (12.9%, 88211 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Slava Cambio» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Slava Cambio» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:c4d5]] si vede nel 12,9% delle partite [[f:6]]. Aspettati [[l:Q:c6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 91,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"openingId":"0d66e8c76e","pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c4d5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":12.93697165953902,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [7] {"level":3,"percent":91.81138063931081,"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c6d5"}

## Posizione 9: 1. d4 d5 2. Bf4 c5

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.06: e3 Nc6 Nf3 cxd4 exd4 Nf6 Nbd2 Qb6 Nb3 Bg4
  - 0.00: Nc3 Nc6 e4 cxd4 exd5 dxc3 dxc6 Qxd1+ Rxd1 bxc6
  - 0.00: c3 Nf6 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: dxc5 e6 e4 Nc6 exd5 exd5 Nc3 Nf6 Nb5 Bxc5
  - -0.04: Nf3 cxd4 c3 dxc3 Nxc3 e6 e4 dxe4 Qxd8+ Kxd8
- Fascia: 108898 partite; vince il Bianco 47.1%, patta 4.2%, vince il Nero 48.7%
- Mosse più giocate: e3 48.2%, c3 23.5%, Nf3 11.9%, dxc5 10.3%, Nc3 2.9%
- Avversario: **e3** (48.2%, 52534 partite, solida)
  - Base (mossa): Il pedone in e3 dà un difensore al pedone in d4, attaccato da quello in c5 [[f:1]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco mette un pedone di sostegno in e3 [[f:1]]. Il Nero può rispondere con [[l:Q:b8c6]] [[f:3]]. Nel repertorio invece c'è [[l:Q:g8f6]], che sviluppa il cavallo [[f:4]]. Da lì tiene d'occhio la casa e4 [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"level":2,"percent":40.530267915082966,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [4] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **c3** (23.5%, 25604 partite, solida)
  - Base (mossa): Il pedone in c3 difende il pedone in d4, che il pedone in c5 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in c3 difende il pedone in d4, che il pedone in c5 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 23,5% dei casi [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 51,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d8b6]] [[f:8]], che attacca il pedone in b2 [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"c2c3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":23.511910227919707,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [7] {"level":3,"percent":51.661457772030026,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [9] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 10: 1. d4 d5 2. Nf3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: c4 e6 Nc3 Be7 Bf4 O-O e3 Nbd7 Be2 dxc4
  - +0.04: e3 c5 Be2 Nc6 O-O cxd4 exd4 Bg4 h3 Bh5
  - +0.01: g3 Bf5 c4 e6 Nc3 h6 Bf4 Nbd7 cxd5 Nxd5
  - 0.00: a3 e6 e3 Be7 Be2 b6 b3 Bb7 Bb2 O-O
  - 0.00: c3 e6 Bf4 Bd6 Bg3 b6 e3 O-O Nbd2 c5
- Fascia: 575978 partite; vince il Bianco 49.2%, patta 5.0%, vince il Nero 45.8%
- Mosse più giocate: e3 30.7%, Bf4 22.4%, c4 12.5%, Nc3 10.0%, g3 7.8%
- Avversario: **e3** (30.7%, 176828 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c2c4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:e2e3]] si vede nel 21,4% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 37,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"613d590da3","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":21.377696955920516,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":1,"percent":37.06665401134234,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 11: 1. d4 d5 2. Nc3 Nf6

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

## Posizione 12: 1. d4 d5 2. e3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nf3 c5 Be2 Nc6 O-O Bf5 c4 dxc4 Bxc4 e6
  - +0.04: c4 e6 Nf3 Be7 Nc3 O-O a3 b6 cxd5 exd5
  - 0.00: h3 b6 Bb5+ c6 Be2 e6 Nf3 Nbd7 b3 Ne4
  - 0.00: Be2 e6 Nf3 b6 b3 Bd6 O-O Bb7 c4 O-O
  - -0.03: a3 Bf5 c4 e6 Nf3 Nbd7 Nc3 c6 Nh4 Bg4
- Fascia: 274140 partite; vince il Bianco 48.0%, patta 4.8%, vince il Nero 47.2%
- Mosse più giocate: Nf3 24.5%, Bd3 23.5%, c4 17.6%, h3 7.1%, f4 5.3%
- Fine della linea: copertura

## Posizione 13: 1. d4 d5 2. c4 c6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: dxc4 e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3
  - +0.22: Nf6 cxd5 cxd5 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+
  - +0.22: e6 Nf3 Nf6 e3 Nbd7 Be2 Bd6 Qc2 O-O O-O
  - +0.47: a6 e4 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bb4+ Bd2
- Fascia: 347638 partite; vince il Bianco 51.5%, patta 4.6%, vince il Nero 43.9%
- Mosse più giocate: Nf6 50.9%, Bf5 17.7%, e6 16.4%, dxc4 7.7%, a6 1.7%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il tuo pedone prende il pedone in c4 [[f:1]]. Accetti quello che il Bianco ha messo sul piatto, e l'analisi è d'accordo [[f:2]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apri anche la strada alla donna in d8 [[f:3]]. Resta sul tavolo anche [[l:P:g8f6]], quasi allo stesso livello [[f:2]][[f:4]]. Se il Bianco gioca [[l:Q:e2e3]], il pedone in e3 difende la casa d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 14: 1. d4 d5 2. c4 c6 3. Nf3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.22: Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 Bd3 O-O O-O
  - +0.31: e6 e3 Nf6 Bd3 dxc4 Bxc4 c5 O-O a6 Be2
  - +0.39: a6 Nc3 Nf6 c5 Nbd7 Bf4 Nh5 Bd2 Nhf6 Qc2
- Fascia: 138348 partite; vince il Bianco 51.8%, patta 4.6%, vince il Nero 43.5%
- Mosse più giocate: Nf6 41.3%, Bf5 17.6%, Bg4 15.3%, e6 11.4%, dxc4 6.1%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 41,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 47% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e2e3]] [[f:8]], che lasciando e2 apre la strada all'alfiere in f1 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":41.25393934137104,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":3,"percent":47.03318402928286,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [9] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 15: 1. d4 d5 2. c4 c6 3. cxd5

- FEN: `rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 37, fonte `lichess-eval-archive`:
  - +0.20: cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3 Na5 Qa4+
  - +0.55: Nf6 dxc6 Nxc6 Nf3 e5 dxe5 Qxd1+ Kxd1 Ng4 Ke1
  - +1.50: Qxd5 Nc3 Qa5 e4 Nf6 Bd3 g6 Nf3 Bg4 h3
  - +1.53: a6 dxc6 Nxc6 Nf3 Nf6 Nc3 e5 d5 Ne7 e4
  - +1.63: Qa5+ Bd2 Qxd5 Nf3 Nf6 Nc3 Qd8 e4 Bg4 Qb3
- Fascia: 88220 partite; vince il Bianco 50.6%, patta 5.2%, vince il Nero 44.2%
- Mosse più giocate: cxd5 91.8%, Qxd5 6.5%, Qa5+ 1.0%, Nf6 0.4%, c5 0.1%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g8f6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c6d5]] compare nel 91,8% delle partite [[f:6]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 68,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c6d5"} [3] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c6d5"} [5] {"a":"c6d5","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":91.81138063931081,"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [7] {"level":3,"percent":68.40800762631078,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 16: 1. d4 d5 2. Bf4 c5 3. e3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nf3 e6 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - 0.00: Nc6 Nf3 cxd4 exd4 Bf5 c4 e6 Nc3 Bb4 cxd5
  - 0.00: cxd4 exd4 Nc6 Nf3 Bf5 c4 e6 Nc3 Bb4 cxd5
- Fascia: 52497 partite; vince il Bianco 48.1%, patta 4.2%, vince il Nero 47.7%
- Mosse più giocate: Nc6 47.5%, cxd4 18.9%, e6 9.1%, Nf6 8.7%, c4 3.8%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e controlla la casa e4 [[f:1]][[f:2]]. Il Nero mette così un altro pezzo al lavoro [[f:1]].
  - Approfondita: Il cavallo si sviluppa in f6 e da lì sorveglia e4 [[f:1]][[f:2]]. La risposta più frequente del Bianco è [[l:Q:c2c3]] [[f:3]]. Lasciando c2, quel pedone offre una strada alla donna bianca [[f:4]]. Se il Bianco gioca [[l:Q:c2c3]], la tua mossa è [[l:rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -:d8b6]], con la donna che punta subito il pedone in b2 [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [5] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 17: 1. d4 d5 2. Bf4 c5 3. c3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Qb6 Nf3 Nc6 Qb3 Nf6 dxc5 Qxc5 Nbd2 e6 e3
  - 0.00: Nc6 Nf3 Qb6 Qb3 Nf6 dxc5 Qxc5 Nbd2 e6 e3
  - 0.00: Nf6 e3 Nc6 Nf3 Qb6 Qc2 Nh5 Be5 f6 dxc5
- Fascia: 27837 partite; vince il Bianco 48.3%, patta 4.3%, vince il Nero 47.4%
- Mosse più giocate: Nc6 51.7%, cxd4 13.5%, e6 9.5%, Nf6 8.2%, Qb6 5.8%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d8b6]] si vede nel 5,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d1b3]], compare nel 35,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"a":"d8b6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":5.844739016416999,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"d8b6"} [7] {"level":3,"percent":35.22516964836521,"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [8] {"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"}

## Posizione 18: 1. d4 d5 2. Nf3 Nf6 3. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: c5 Be2 Nc6 O-O e6 dxc5 Bxc5 a3 Bb6 c4
  - +0.09: e6 Bd3 c5 b3 Be7 Bb2 O-O O-O b6 Qe2
  - +0.10: b6 b3 e6 Bb2 Be7 Bd3 O-O O-O c5 Qe2
- Fascia: 246184 partite; vince il Bianco 49.0%, patta 4.9%, vince il Nero 46.1%
- Mosse più giocate: e6 23.6%, Bg4 19.7%, Nc6 17.2%, Bf5 16.3%, c5 7.2%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:e7e6]] si gioca nel 20,8% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:f1d3]], compare nel 40,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"7e27d54375","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":20.750232174517304,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":2,"percent":40.30625687760574,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 19: 1. d4 d5 2. Nc3 Nf6 3. Bf4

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

## Posizione 20: 1. d4 d5 2. c4 c6 3. Nc3 dxc4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3
  - +0.11: e4 b5 a4 b4 Na2 Nf6 e5 Nd5 Bxc4 e6
  - 0.00: Nf3 b5 a4 b4 Ne4 Nf6 Nxf6+ exf6 e4 Qe7
  - 0.00: a4 e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5
  - 0.00: g3 Nf6 Nf3 b5 Bg2 e6 O-O Bb7 Ne5 a6
- Fascia: 50324 partite; vince il Bianco 54.7%, patta 4.1%, vince il Nero 41.2%
- Mosse più giocate: e4 47.4%, a4 21.7%, e3 15.3%, Nf3 8.5%, Bf4 4.8%
- Avversario: **e4** (47.4%, 23846 partite, solida)
  - Base (mossa): Il pedone bianco in e4 occupa il centro [[f:1]]. La tua risposta è [[l:Q:b7b5]], che difende il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: Il Bianco costruisce un centro grande, con il pedone in e4 che guarda d5 [[f:1]][[f:4]]. La tua mossa è [[l:Q:b7b5]], un pedone che va in soccorso di quello in c4 [[f:3]]. La casa e2 si libera e il Bianco ha più spazio per l'alfiere in f1 e la donna in d1 [[f:5]]. Se il tuo alfiere in c8 si mette in f5, può essere preso [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"level":3,"percent":57.36255602615239,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [3] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [6] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}

## Posizione 21: 1. d4 d5 2. c4 c6 3. Nf3 Nf6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.24: e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 dxc4 Nxg6 hxg6
  - +0.21: Nc3 e6 Bg5 Be7 e3 h6 Bh4 O-O Bd3 dxc4
  - +0.21: g3 Bg4 Bg2 e6 Qb3 Qb6 h3 Bxf3 Bxf3 Be7
  - +0.13: cxd5 cxd5 Nc3 Nc6 Bf4 Bf5 e3 e6 Be2 Bb4
  - +0.13: Qb3 dxc4 Qxc4 Bf5 g3 e6 Bg2 Be7 Nc3 Nbd7
- Fascia: 83052 partite; vince il Bianco 50.6%, patta 5.0%, vince il Nero 44.4%
- Mosse più giocate: Nc3 47.0%, g3 14.3%, e3 13.2%, Bg5 8.3%, cxd5 6.3%
- Fine della linea: copertura

## Posizione 22: 1. d4 d5 2. c4 c6 3. cxd5 cxd5

- FEN: `rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3 Na5 Qa4+ Bd7
  - +0.17: Bf4 Nc6 e3 Nf6 Nc3 Bf5 Qb3 Na5 Bb5+ Bd7
  - +0.10: Nf3 Nf6 Nc3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7
- Fascia: 89165 partite; vince il Bianco 50.1%, patta 5.2%, vince il Nero 44.8%
- Mosse più giocate: Nc3 68.4%, Nf3 13.6%, Bf4 8.3%, e3 5.2%, g3 1.1%
- Fine della linea: copertura

## Posizione 23: 1. d4 d5 2. Bf4 c5 3. e3 Nf6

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

## Posizione 24: 1. d4 d5 2. Bf4 c5 3. c3 Qb6

- FEN: `rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - 0.00: Qb3 Nf6 Nf3 Nc6 Na3 c4 Qxb6 axb6 Nb5 Ra5
  - 0.00: Nf3 Nf6 Qb3 Nc6 Na3 c4 Qxb6 axb6 Nb5 Ra5
  - -0.06: Nd2 Nf6 Ngf3 cxd4 cxd4 Nc6 e3 Nh5 Bg3 Nxg3
  - -0.09: Qc2 cxd4 cxd4 Nc6 Nf3 Nb4 Qb3 Bf5 Na3 Rc8
  - -0.12: Qc1 Nf6 e3 Nc6 Be2 Bf5 Nf3 e6 O-O cxd4
- Fascia: 1621 partite; vince il Bianco 39.8%, patta 3.6%, vince il Nero 56.6%
- Mosse più giocate: Qb3 35.2%, Qc2 26.3%, b3 16.9%, Qd2 6.4%, Qc1 3.7%
- Fine della linea: copertura

## Posizione 25: 1. d4 d5 2. Nf3 Nf6 3. e3 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.04: Bd3 Be7 O-O O-O b3 b6 Nbd2 Bb7 Bb2 Nbd7
  - 0.00: b3 Bb4+ c3 Be7 Bd3 b6 Qe2 Bb7 O-O O-O
  - 0.00: Be2 Be7 O-O O-O b3 b6 c4 Bb7 Nc3 dxc4
  - 0.00: Nbd2 Be7 Bd3 O-O b3 a5 a3 b6 c4 c5
- Fascia: 127578 partite; vince il Bianco 49.9%, patta 5.1%, vince il Nero 45.0%
- Mosse più giocate: Bd3 48.7%, c4 14.1%, Be2 7.7%, Nbd2 6.1%, a3 5.0%
- Fine della linea: copertura

## Posizione 26: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.05: Nb5 Na6 e3 Be7 Nf3 O-O Be2 Bd7 Ne5 c5
  - -0.12: Nf3 a6 e3 c5 dxc5 Bxc5 Bd3 Nbd7 e4 e5
  - -0.25: e3 Bb4 a3 Bxc3+ bxc3 c5 a4 Qa5 Ra3 O-O
- Fascia: 110157 partite; vince il Bianco 48.7%, patta 4.3%, vince il Nero 47.1%
- Mosse più giocate: e3 48.6%, Nb5 22.3%, Nf3 12.4%, a3 10.1%, f3 2.8%
- Fine della linea: copertura

## Posizione 27: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-eval-archive`:
  - +0.08: b5 a4 b4 Nb1 Ba6 Qc2 Nf6 Nd2 Qxd4 Ngf3
  - +0.55: e5 dxe5 Qxd1+ Kxd1 Nd7 Nf3 Nh6 h3 b5 a4
  - +1.27: Nf6 Bxc4 b5 Bd3 Qxd4 Nf3 Qd8 e5 b4 exf6
  - +1.43: e6 Bxc4 b5 Bb3 b4 Nce2 Nf6 e5 Nd5 Nh3
  - +1.53: Nd7 Bxc4 e5 Nf3 exd4 Qxd4 f6 Bf4 Bc5 Qd2
- Fascia: 24319 partite; vince il Bianco 53.9%, patta 4.0%, vince il Nero 42.1%
- Mosse più giocate: b5 57.4%, e6 15.1%, Nf6 12.9%, e5 4.0%, Be6 3.2%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Il pedone in b5 difende il tuo pedone in c4, attaccato dall'alfiere in f1 [[f:1]]. Lasciando b7, apre anche la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Il pedone in c4 era nel mirino dell'alfiere, e ora ha il suo difensore [[f:1]]. Intanto la casa b7 si libera per l'alfiere in c8 [[f:2]]. Il pedone in b5 controlla anche la casa a4: se il cavallo in c3 va lì, può essere preso [[f:3]]. Il Bianco può continuare con [[l:Q:a2a4]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 28: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3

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

## Posizione 29: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.21: a4 b4 Na2 Nf6 e5 Nd5 Bxc4 a5 Nf3 e6
  - 0.00: Nf3 Nf6 Be2 a5 O-O e6 Qc2 Be7 a4 b4
  - 0.00: Be2 a5 Nf3 Nf6 O-O e6 Qc2 Be7 a4 b4
  - -0.11: e5 e6 Nf3 a5 Bg5 Be7 h4 a4 Ne4 Qd5
  - -0.19: g3 e6 Bg2 b4 Na4 Nf6 Nf3 Ba6 O-O Nbd7
- Fascia: 21057 partite; vince il Bianco 49.8%, patta 3.9%, vince il Nero 46.3%
- Mosse più giocate: a4 43.3%, Nf3 19.8%, a3 11.7%, d5 11.6%, Bf4 3.5%
- Avversario: **a4** (43.3%, 9109 partite, solida)
  - Base (mossa): Il Bianco spinge sul lato, in a4, contro il tuo pedone in b5. La tua risposta è [[l:Q:b5b4]], che attacca il cavallo in c3 [[f:1]].
  - Approfondita: Il pedone bianco in a4 va a stuzzicare i tuoi pedoni sul lato. La tua mossa è [[l:Q:b5b4]]: invece di difendere, il pedone avanza e attacca il cavallo in c3 [[f:1]]. Il cavallo vale più di un pedone, quindi il Bianco ha un pezzo sotto tiro [[f:1]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], poco indietro rispetto ad a4 [[f:2]][[f:3]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"g1f3","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 30: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6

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

## Posizione 31: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.16: b4 Nb1 Ba6 Qc2 Qxd4 Nf3 Qb6 Be3 Qc7 Nbd2
  - +0.51: a6 axb5 cxb5 Nxb5 axb5 Rxa8 Bb7 Ra1 e6 Ne2
  - +0.53: Qb6 Be3 Qb7 axb5 cxb5 g3 e6 Nf3 Nf6 Bg2
  - +0.57: Qa5 Bd2 b4 Na2 e6 Bxc4 Nf6 e5 Ne4 Nf3
  - +0.69: e5 axb5 exd4 Bxc4 Nf6 Nge2 Bc5 Na4 Bb4+ Bd2
- Fascia: 12821 partite; vince il Bianco 53.1%, patta 4.0%, vince il Nero 42.8%
- Mosse più giocate: Bd7 25.2%, b4 19.5%, a6 16.7%, Ba6 11.6%, Qa5 8.5%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca il cavallo in c3, che vale più di un pedone [[f:1]]. Il cavallo è sotto tiro e il Bianco è obbligato a tenerne conto [[f:1]].
  - Approfondita: Invece di difendere, spingi avanti. Il pedone in b4 attacca il cavallo [[f:1]]. L'alternativa [[l:P:a7a6]] resta poco indietro [[f:2]][[f:3]]. Il Bianco può salvare il cavallo con [[l:Q:c3b1]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b5b4"} [3] {"a":"b5b4","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3b1"} [5] {"kind":"mette-in-salvo","params":{"a":"b1","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3b1"}

## Posizione 32: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.09: Nb1 Ba6 Qc2 Qxd4 Nf3 Qd7 Nbd2 c3 bxc3 Bxf1
  - 0.00: Na2 Nf6 e5 Nd5 Bxc4 a5 Nf3 e6 Bg5 Qb6
  - 0.00: Nce2 Ba6 Nf3 e6 Bf4 Nf6 Ng3 Be7 Rc1 c3
  - -1.85: Bxc4 bxc3 bxc3 Nf6 Qc2 e6 Nf3 Ba6 Bxa6 Nxa6
  - -1.98: Qf3 bxc3 Bxc4 e6 bxc3 Qa5 Ne2 Ba6 Bxa6 Qxa6
- Fascia: 2499 partite; vince il Bianco 46.5%, patta 3.8%, vince il Nero 49.7%
- Mosse più giocate: Na2 64.2%, Nb1 22.2%, Nce2 12.4%, Bxc4 1.0%, Nb5 0.1%
- Avversario: **Na2** (64.2%, 1604 partite, solida)
  - Base (mossa): Il cavallo bianco si ritrova in a2, al riparo dal pedone, e a sua volta attacca il pedone in b4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:g8f6]] [[f:3]][[f:4]].
  - Approfondita: Il cavallo scappa sul bordo, ma non si limita a fuggire [[f:1]]. Da a2 punta il pedone in b4, che non ha difensori [[f:2]]. La tua mossa è [[l:Q:g8f6]]: esce un cavallo e attacca il pedone in e4 [[f:3]][[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:c3b1]], appena davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a2","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [2] {"kind":"attacca","params":{"casa":"b4","con":"n","da":"a2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [3] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [5] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3b1"} [6] {"a":"c3b1","b":"c3a2","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 33: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.09: Nf6 e5 Nd5 Bxc4 e6 Nf3 a5 Bg5 Qb6 Nc1
  - +0.13: a5 Bxc4 Nf6 e5 Nd5 Nf3 e6 Bg5 Qb6 Nc1
  - +0.15: e6 Bxc4 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 a5
  - +0.40: Bb7 Nxb4 c5 dxc5 Qxd1+ Kxd1 e6 c6 Nxc6 Nxc6
  - +0.44: Qb6 Bxc4 Nf6 Qd3 e6 Bg5 c5 Nc1 Ba6 Bxf6
- Fascia: 1603 partite; vince il Bianco 47.7%, patta 4.1%, vince il Nero 48.2%
- Mosse più giocate: b3 46.6%, Nf6 9.5%, a5 9.2%, Qa5 7.5%, e6 7.5%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il tuo cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]][[f:2]]. Sviluppo e pressione insieme.
  - Approfondita: Lasci per un momento il pedone in b4 e guardi al centro: il cavallo in f6 punta il pedone in e4 [[f:1]]. Da f6 controlla le case d5 ed e4 [[f:2]][[f:3]]. Si può giocare anche [[l:P:a7a5]]: per l'analisi la differenza è minima [[f:4]][[f:5]]. Il Bianco può rispondere spingendo il pedone, con [[l:Q:e4e5]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a5","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 34: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2 Nf6

- FEN: `rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.02: e5 Nd5 Bxc4 e6 Nf3 Be7 Bd2 a5 Nc1 Ba6
  - -0.21: Bxc4 Nxe4 Nxb4 e6 Nc2 Qa5+ Bd2 Qxd2+ Qxd2 Nxd2
  - -0.23: Nf3 Nxe4 Bxc4 Nd6 Bb3 a5 O-O e6 Bf4 Be7
  - -0.25: Nxb4 Nxe4 Bxc4 e6 Nc2 Qa5+ Bd2 Nxd2 Qxd2 Qxd2+
  - -0.51: Be3 Nxe4 Bxc4 Nd6 Bd3 a5 Nc1 g6 Nf3 Nf5
- Fascia: 153 partite; vince il Bianco 20.9%, patta 2.6%, vince il Nero 76.5%
- Mosse più giocate: e5 61.4%, Bxc4 13.1%, Nxb4 11.1%, f3 11.1%, Qf3 1.3%
- Avversario: **e5** (61.4%, 94 partite, solida)
  - Base (mossa): Il pedone bianco avanza per salvarsi e attacca il tuo cavallo in f6 [[f:1]][[f:2]]. La tua risposta è [[l:Q:f6d5]] [[f:3]].
  - Approfondita: Il pedone in e4 era attaccato: ora è al sicuro in e5 [[f:1]]. Da lì punta il tuo cavallo in f6, che vale più di un pedone [[f:2]]. La tua mossa è [[l:Q:f6d5]], con il cavallo che si sposta al centro [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:f1c4]], poco indietro rispetto alla spinta [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/p3pppp/2p2n2/4P3/PppP4/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [4] {"pos":"rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"f1c4","distacco":"piccolo","pos":"rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 35: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2 Nf6 7. e5

- FEN: `rnbqkb1r/p3pppp/2p2n2/4P3/PppP4/8/NP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.11: Nd5 Bxc4 e6 Nf3 Be7 Bd2 a5 Nc1 O-O Nb3
  - +0.77: Nfd7 e6 fxe6 Bxc4 a5 Bxe6 Nf6 Bxc8 Qxc8 Nf3
  - +0.77: Ng8 Nxb4 e6 Nc2 Ba6 Ne3 Ne7 Bxc4 Nd5 Bxa6
  - +0.91: Bg4 f3 Be6 exf6 exf6 Ne2 g5 Ng3 h5 h4
  - +0.93: b3 Nc3 Nd5 Bxc4 e6 Nf3 Qb6 Ng5 h6 Nge4
- Fascia: 93 partite; vince il Bianco 23.7%, patta 3.2%, vince il Nero 73.1%
- Mosse più giocate: Nd5 92.5%, Ne4 4.3%, b3 1.1%, Nbd7 1.1%, Bg4 1.1%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il tuo cavallo si mette in d5, al centro, e si salva dal pedone in e5 [[f:1]][[f:2]]. Da lì difende anche il pedone in b4 [[f:3]].
  - Approfondita: Il cavallo era attaccato e trova una casa comoda al centro [[f:1]][[f:2]]. Da d5 protegge il pedone in b4, che il cavallo in a2 stava guardando [[f:3]]. L'analisi la preferisce a [[l:P:f6d7]], che resta più indietro [[f:4]][[f:5]]. Il Bianco può rispondere con [[l:Q:f1c4]] [[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/p3pppp/2p2n2/4P3/PppP4/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"rnbqkb1r/p3pppp/2p2n2/4P3/PppP4/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [3] {"kind":"difende","params":{"attaccante":"a2","casa":"b4","chi":"n","con":"n","da":"d5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/p3pppp/2p2n2/4P3/PppP4/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [4] {"pos":"rnbqkb1r/p3pppp/2p2n2/4P3/PppP4/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"f6d7","distacco":"sensibile","pos":"rnbqkb1r/p3pppp/2p2n2/4P3/PppP4/8/NP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PppP4/8/NP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 36: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2 Nf6 7. e5 Nd5

- FEN: `rnbqkb1r/p3pppp/2p5/3nP3/PppP4/8/NP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.04: Bxc4 e6 Nf3 a5 Bg5 Qb6 Nc1 h6 Be3 Be7
  - -0.65: Be3 Be6 Nf3 b3 Nc3 Na6 Nd2 Nab4 Rc1 Nxc3
  - -0.69: Bd2 b3 Nc3 Nb4 Rc1 Qxd4 Nf3 Nd3+ Bxd3 Qxd3
  - -1.14: f4 b3 Nc3 Nxc3 bxc3 Qa5 Bb2 Be6 f5 Bd5
  - -1.21: Bg5 b3 Nc3 Nxc3 bxc3 Be6 Nf3 Qa5 Nd2 Qxc3
- Fascia: 86 partite; vince il Bianco 20.9%, patta 3.5%, vince il Nero 75.6%
- Mosse più giocate: Bxc4 100.0%
- Avversario: **Bxc4** (100.0%, 86 partite, solida)
  - Base (mossa): L'alfiere bianco prende il pedone in c4 e il materiale torna uguale [[f:1]]. La tua risposta nel repertorio è [[l:Q:a7a5]] [[f:2]][[f:3]].
  - Approfondita: Il Bianco recupera il pedone in c4, e con la stessa mossa l'alfiere entra in gioco [[f:1]][[f:4]]. Da c4 l'alfiere controlla la casa d5, dove sta il tuo cavallo [[f:5]]. Nel repertorio la tua mossa è [[l:Q:a7a5]], che difende il pedone in b4 [[f:2]][[f:3]]. L'alternativa bianca [[l:P:c1e3]] resta più indietro [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PppP4/8/NP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PpBP4/8/NP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"a7a5"} [3] {"kind":"difende","params":{"attaccante":"a2","casa":"b4","chi":"n","con":"p","da":"a5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PpBP4/8/NP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"a7a5"} [4] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PppP4/8/NP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [5] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PppP4/8/NP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [6] {"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PppP4/8/NP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [7] {"a":"f1c4","b":"c1e3","distacco":"sensibile","pos":"rnbqkb1r/p3pppp/2p5/3nP3/PppP4/8/NP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 37: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2 Nf6 7. e5 Nd5 8. Bxc4

- FEN: `rnbqkb1r/p3pppp/2p5/3nP3/PpBP4/8/NP3PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.10: a5 Nf3 e6 Bg5 Qb6 Nc1 h6 Be3 Be7 O-O
  - +0.11: e6 Nf3 a5 Bg5 Qb6 Nc1 h6 Be3 Be7 O-O
  - +0.24: h6 Nf3 e6 Bd2 a5 Nc1 Be7 Nb3 Ba6 Bxa6
  - +0.25: Ba6 b3 e6 Nf3 Bb7 Ng5 h6 Qh5 g6 Qh3
  - +0.39: Qb6 Nf3 a5 Be3 e6 Nc1 Nd7 O-O Ba6 Bxa6
- Fascia: 84 partite; vince il Bianco 19.0%, patta 3.6%, vince il Nero 77.4%
- Mosse più giocate: e6 78.6%, a5 7.1%, Bf5 4.8%, Ba6 2.4%, Be6 2.4%
- La tua mossa: **a5** (regola: migliore)
  - Base (mossa): Il pedone in a5 difende il tuo pedone in b4, attaccato dal cavallo in a2 [[f:1]]. Una mossa semplice che tiene il pedone avanzato.
  - Approfondita: Il pedone in b4 ha bisogno di un sostegno, e il pedone in a5 glielo dà [[f:1]]. Il cavallo in a2 lo stava guardando, ora ha un difensore [[f:1]]. C'è anche [[l:P:e7e6]], che per l'analisi vale quasi lo stesso [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:g1f3]], che porta in gioco un cavallo [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"a2","casa":"b4","chi":"n","con":"p","da":"a5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PpBP4/8/NP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"a7a5"} [2] {"pos":"rnbqkb1r/p3pppp/2p5/3nP3/PpBP4/8/NP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"a7a5"} [3] {"a":"a7a5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/p3pppp/2p5/3nP3/PpBP4/8/NP3PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnbqkb1r/4pppp/2p5/p2nP3/PpBP4/8/NP3PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/4pppp/2p5/p2nP3/PpBP4/8/NP3PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 38: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2 Nf6 7. e5 Nd5 8. Bxc4 a5

- FEN: `rnbqkb1r/4pppp/2p5/p2nP3/PpBP4/8/NP3PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.18: Nf3 e6 Bg5 Qb6 Nc1 h6 Be3 Be7 Nb3 O-O
  - 0.00: Bg5 h6 Bh4 Be6 Nc1 Nf4 Bxe6 Nxe6 Nge2 g5
  - -0.21: Be3 e6 Nc1 Nxe3 fxe3 Be7 Nf3 Nd7 Nb3 Bb7
  - -0.24: Ne2 e6 Be3 Nxe3 fxe3 Be7 Nac1 Nd7 Nf4 O-O
  - -0.27: Qe2 e6 Be3 Nxe3 fxe3 Be7 Nf3 O-O Nc1 c5
- Fascia: 33 partite; vince il Bianco 27.3%, patta 15.2%, vince il Nero 57.6%
- Mosse più giocate: Nf3 75.8%, Bxd5 6.1%, Qf3 6.1%, h3 6.1%, b3 3.0%
- Fine della linea: dati-insufficienti
