# Scheda dei fatti: Queen's Pawn Game (Nero, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b4-queen-s-pawn-game-d2d4` (classica-tattica), albero `b4-queen-s-pawn-game-d2d4`
- Metriche: solidità -8 cp, popolarità 41.6%, posizioni da imparare 42, copertura alla mossa 5 5.1%, S 0.12, T 0.00
- Pro: Scelta più comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 42%, contro una del 28% per «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b4-queen-s-pawn-game-d2d4","type":"metrica","value":0.41558279086391003} [2] {"metric":"popularity","treeId":"b4-indian-defense-d2d4","type":"metrica","value":0.2830560206217083}
- Contro: Cambi mosse più spesso: le tue prime 5 mosse sono le stesse solo nel 12% delle linee, contro il 42% di «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b4-queen-s-pawn-game-d2d4","type":"metrica","value":0.1163650715915099} [2] {"metric":"S","treeId":"b4-indian-defense-d2d4","type":"metrica","value":0.4202820915759726}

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
- `explorer-l4`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:01.409Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l4`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:01.409Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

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
- Fascia: 3710969 partite; vince il Bianco 50.5%, patta 6.4%, vince il Nero 43.1%
- Mosse più giocate: c4 42.9%, Bf4 18.2%, Nf3 17.5%, Nc3 7.1%, e3 5.7%
- Avversario: **c4** (42.9%, 1592500 partite, solida)
  - Base (mossa): Il pedone bianco in c4 sfida il tuo pedone in d5 [[f:1]]. La tua risposta è [[l:Q:c7c6]], che dà sostegno al centro [[f:2]].
  - Approfondita: Il Bianco attacca il centro dal fianco: il pedone in c4 sfida quello in d5 [[f:1]]. La casa c2 si libera e la donna bianca in d1 ha strada [[f:3]]. Questo è il «Gambetto di Donna» («Queen's Gambit») [[f:4]]. La tua mossa è [[l:Q:c7c6]], e così il pedone in d5 è difeso [[f:2]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"}
- Avversario: **Bf4** (18.2%, 676141 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 [[f:1]][[f:2]]. Il Nero può subito farsi sentire con [[l:Q:c7c5]] [[f:3]].
  - Approfondita: Con questa mossa si arriva al «Sistema Londra accelerato» («Queen's Pawn Game: Accelerated London System») [[f:4]]. Da f4 l'alfiere controlla la casa e5 [[f:1]][[f:2]]. La risposta che si vede di più è [[l:Q:b8c6]] [[f:5]]. Il Nero ha però anche [[l:Q:c7c5]], che sfida subito il pedone in d4 [[f:3]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [5] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"}
- Avversario: **Nf3** (17.5%, 650112 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e controlla la casa e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:1]]. Da lì sorveglia e5 [[f:2]]. L'analisi preferisce [[l:P:c2c4]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]] [[f:6]]. Lasciando e7, quella mossa apre le linee dell'alfiere in f8 e della donna in d8 [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [7] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Nc3** (7.1%, 263876 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c2c4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:b1c3]] compare nel 12,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 51,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"6c33ec02e1","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":12.59589044438624,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":51.881225904791506,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **e3** (5.7%, 213273 partite, solida)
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
- Fascia: 1594033 partite; vince il Bianco 51.3%, patta 6.4%, vince il Nero 42.3%
- Mosse più giocate: e6 35.4%, c6 26.6%, dxc4 16.3%, Nf6 10.9%, e5 4.4%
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
- Fascia: 675712 partite; vince il Bianco 49.5%, patta 6.5%, vince il Nero 44.0%
- Mosse più giocate: Nf6 33.1%, e6 17.7%, Bf5 15.1%, Nc6 13.4%, c5 8.8%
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
- Fascia: 773025 partite; vince il Bianco 50.2%, patta 6.9%, vince il Nero 42.9%
- Mosse più giocate: Nf6 38.8%, e6 14.8%, Nc6 13.7%, Bf5 11.0%, c6 7.1%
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
- Fascia: 273007 partite; vince il Bianco 49.9%, patta 5.6%, vince il Nero 44.5%
- Mosse più giocate: Nf6 48.5%, e6 19.6%, c6 11.7%, Bf5 8.5%, Nc6 4.7%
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
- Fascia: 225583 partite; vince il Bianco 48.6%, patta 6.3%, vince il Nero 45.1%
- Mosse più giocate: Nf6 35.4%, e6 16.3%, Bf5 15.3%, Nc6 11.1%, c5 7.6%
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
- Fascia: 524505 partite; vince il Bianco 50.6%, patta 6.9%, vince il Nero 42.6%
- Mosse più giocate: Nc3 50.2%, Nf3 21.1%, cxd5 14.9%, e3 8.7%, g3 1.4%
- Avversario: **Nc3** (50.2%, 263555 partite, solida)
  - Base (mossa): Il cavallo bianco esce in c3 e da lì controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:d5c4]] [[f:3]].
  - Approfondita: Un cavallo in campo che guarda il centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d5c4]]: il pedone lascia il centro e prende quello in c4 [[f:3]]. Così il pedone bianco in c4 sparisce e al suo posto c'è il tuo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], quasi allo stesso livello [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Nf3** (21.1%, 110441 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 16,8% dei casi [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 41,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"c1785c05a5","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":16.83488498970451,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":41.25393934137104,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **cxd5** (14.9%, 78340 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Slava Cambio» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Slava Cambio» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:c4d5]] si vede nel 12,9% delle partite [[f:6]]. Aspettati [[l:Q:c6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 91,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"openingId":"0d66e8c76e","pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c4d5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":12.93697165953902,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [7] {"level":3,"percent":91.81138063931081,"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c6d5"}
- Avversario: **e3** (8.7%, 45494 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e2e3]] si gioca nell'8,7% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:g8f6]], che compare nel 58,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c8f5]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"e2e3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":8.673701871288166,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":4,"percent":58.43032278088144,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [8] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8f5"}

## Posizione 9: 1. d4 d5 2. Bf4 c5

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.06: e3 Nc6 Nf3 cxd4 exd4 Nf6 Nbd2 Qb6 Nb3 Bg4
  - 0.00: Nc3 Nc6 e4 cxd4 exd5 dxc3 dxc6 Qxd1+ Rxd1 bxc6
  - 0.00: c3 Nf6 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: dxc5 e6 e4 Nc6 exd5 exd5 Nc3 Nf6 Nb5 Bxc5
  - -0.04: Nf3 cxd4 c3 dxc3 Nxc3 e6 e4 dxe4 Qxd8+ Kxd8
- Fascia: 59789 partite; vince il Bianco 45.7%, patta 6.2%, vince il Nero 48.1%
- Mosse più giocate: e3 63.7%, c3 20.5%, Nf3 6.1%, dxc5 5.8%, Nc3 1.6%
- Avversario: **e3** (63.7%, 38105 partite, solida)
  - Base (mossa): Il pedone in e3 dà un difensore al pedone in d4, attaccato da quello in c5 [[f:1]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco mette un pedone di sostegno in e3 [[f:1]]. Il Nero può rispondere con [[l:Q:b8c6]] [[f:3]]. Nel repertorio invece c'è [[l:Q:g8f6]], che sviluppa il cavallo [[f:4]]. Da lì tiene d'occhio la casa e4 [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"level":2,"percent":40.530267915082966,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [4] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **c3** (20.5%, 12228 partite, solida)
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
- Fascia: 428532 partite; vince il Bianco 48.5%, patta 7.4%, vince il Nero 44.1%
- Mosse più giocate: e3 27.5%, Bf4 23.3%, c4 20.2%, g3 11.6%, Bg5 7.0%
- Avversario: **e3** (27.5%, 117701 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c2c4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:e2e3]] si vede nel 21,4% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 37,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"613d590da3","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":21.377696955920516,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":1,"percent":37.06665401134234,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **Bf4** (23.3%, 99995 partite, solida)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c2c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c1f4]] si vede nel 23,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e7e6]], che compare nel 28,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"f42777e2b1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"c1f4","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":23.33431342350163,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":28.426512828592553,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **c4** (20.2%, 86373 partite, solida)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. In c4 il pedone è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:c2c4]] si vede nel 7,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d5c4]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 24,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":7.53053815039212,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":24.907829104315766,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **g3** (11.6%, 49773 partite, solida)
  - Base (mossa): Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:c2c4]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g2g3]] si gioca nell'11,6% dei casi [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 24,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8f5]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"bfd6e747ca","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g2g3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":11.614768558707402,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":4,"percent":24.362181090545274,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [9] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"}

## Posizione 11: 1. d4 d5 2. Nc3 Nf6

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

## Posizione 12: 1. d4 d5 2. e3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nf3 c5 Be2 Nc6 O-O Bf5 c4 dxc4 Bxc4 e6
  - +0.04: c4 e6 Nf3 Be7 Nc3 O-O a3 b6 cxd5 exd5
  - 0.00: h3 b6 Bb5+ c6 Be2 e6 Nf3 Nbd7 b3 Ne4
  - 0.00: Be2 e6 Nf3 b6 b3 Bd6 O-O Bb7 c4 O-O
  - -0.03: a3 Bf5 c4 e6 Nf3 Nbd7 Nc3 c6 Nh4 Bg4
- Fascia: 113058 partite; vince il Bianco 47.2%, patta 6.5%, vince il Nero 46.3%
- Mosse più giocate: Bd3 37.6%, Nf3 21.7%, c4 15.8%, f4 10.7%, h3 4.9%
- Avversario: **Bd3** (37.6%, 42485 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Stonewall Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Stonewall Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1d3]] compare nel 37,6% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e7e6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 27% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"openingId":"5d427812d5","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"f1d3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":37.57805728033399,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":26.972165968068573,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 13: 1. d4 d5 2. c4 c6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: dxc4 e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3
  - +0.22: Nf6 cxd5 cxd5 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+
  - +0.22: e6 Nf3 Nf6 e3 Nbd7 Be2 Bd6 Qc2 O-O O-O
  - +0.47: a6 e4 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bb4+ Bd2
- Fascia: 267752 partite; vince il Bianco 50.5%, patta 6.6%, vince il Nero 43.0%
- Mosse più giocate: Nf6 62.8%, e6 16.4%, Bf5 9.4%, dxc4 5.6%, a6 2.0%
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
- Fascia: 134381 partite; vince il Bianco 52.4%, patta 6.9%, vince il Nero 40.7%
- Mosse più giocate: Nf6 58.8%, e6 12.7%, Bf5 11.3%, Bg4 7.6%, dxc4 4.3%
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
- Fascia: 78389 partite; vince il Bianco 50.6%, patta 7.7%, vince il Nero 41.7%
- Mosse più giocate: cxd5 94.5%, Qxd5 4.6%, Nf6 0.6%, Qa5+ 0.2%, e6 0.1%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g8f6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c6d5]] compare nel 91,8% delle partite [[f:6]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 68,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c6d5"} [3] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c6d5"} [5] {"a":"c6d5","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":91.81138063931081,"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [7] {"level":3,"percent":68.40800762631078,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 16: 1. d4 d5 2. c4 c6 3. e3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: Bf5 Nf3 e6 Bd3 Bxd3 Qxd3 Be7 O-O Nf6 Nbd2
  - +0.17: Nf6 Nf3 Bf5 Nc3 e6 Nh4 Be4 f3 Bg6 Bd2
  - +0.30: e6 Nf3 Nf6 Bd3 dxc4 Bxc4 c5 O-O Nc6 a3
- Fascia: 51552 partite; vince il Bianco 47.9%, patta 7.4%, vince il Nero 44.7%
- Mosse più giocate: Nf6 58.4%, Bf5 20.0%, e6 12.8%, dxc4 2.8%, a6 1.9%
- La tua mossa: **Bf5** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c8f5]] si vede nel 20% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 56,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c4d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [5] {"a":"c8f5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":19.98564556176288,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":4,"percent":56.94918006169832,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 17: 1. d4 d5 2. Bf4 c5 3. e3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nf3 e6 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - 0.00: Nc6 Nf3 cxd4 exd4 Bf5 c4 e6 Nc3 Bb4 cxd5
  - 0.00: cxd4 exd4 Nc6 Nf3 Bf5 c4 e6 Nc3 Bb4 cxd5
- Fascia: 38094 partite; vince il Bianco 46.8%, patta 6.2%, vince il Nero 47.0%
- Mosse più giocate: Nc6 59.7%, cxd4 15.1%, Nf6 8.5%, e6 5.6%, Qb6 4.7%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e controlla la casa e4 [[f:1]][[f:2]]. Il Nero mette così un altro pezzo al lavoro [[f:1]].
  - Approfondita: Il cavallo si sviluppa in f6 e da lì sorveglia e4 [[f:1]][[f:2]]. La risposta più frequente del Bianco è [[l:Q:c2c3]] [[f:3]]. Lasciando c2, quel pedone offre una strada alla donna bianca [[f:4]]. Se il Bianco gioca [[l:Q:c2c3]], la tua mossa è [[l:rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -:d8b6]], con la donna che punta subito il pedone in b2 [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [5] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 18: 1. d4 d5 2. Bf4 c5 3. c3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Qb6 Nf3 Nc6 Qb3 Nf6 dxc5 Qxc5 Nbd2 e6 e3
  - 0.00: Nc6 Nf3 Qb6 Qb3 Nf6 dxc5 Qxc5 Nbd2 e6 e3
  - 0.00: Nf6 e3 Nc6 Nf3 Qb6 Qc2 Nh5 Be5 f6 dxc5
- Fascia: 13748 partite; vince il Bianco 44.3%, patta 6.7%, vince il Nero 49.0%
- Mosse più giocate: Nc6 61.0%, cxd4 11.1%, Nf6 8.5%, Qb6 7.5%, e6 7.0%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d8b6]] si vede nel 5,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d1b3]], compare nel 35,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"a":"d8b6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":5.844739016416999,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"d8b6"} [7] {"level":3,"percent":35.22516964836521,"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [8] {"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"}

## Posizione 19: 1. d4 d5 2. Nf3 Nf6 3. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: c5 Be2 Nc6 O-O e6 dxc5 Bxc5 a3 Bb6 c4
  - +0.09: e6 Bd3 c5 b3 Be7 Bb2 O-O O-O b6 Qe2
  - +0.10: b6 b3 e6 Bb2 Be7 Bd3 O-O O-O c5 Qe2
- Fascia: 144214 partite; vince il Bianco 47.2%, patta 7.2%, vince il Nero 45.7%
- Mosse più giocate: e6 25.4%, Bf5 19.5%, Bg4 18.8%, c5 13.2%, g6 6.5%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:e7e6]] si gioca nel 20,8% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:f1d3]], compare nel 40,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"7e27d54375","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":20.750232174517304,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":2,"percent":40.30625687760574,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 20: 1. d4 d5 2. Nf3 Nf6 3. Bf4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.04: c5 e3 e6 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.08: e6 e3 c5 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.13: g6 Nbd2 Bg7 e3 O-O Be2 b6 Ne5 c5 h4
  - +0.19: Nbd7 e3 e6 a4 c5 h3 Qb6 b3 a5 Be2
  - +0.20: Bf5 c4 dxc4 e3 e6 Bxc4 Bd6 Bg5 Nbd7 Nc3
- Fascia: 165022 partite; vince il Bianco 48.1%, patta 7.2%, vince il Nero 44.7%
- Mosse più giocate: e6 28.4%, Bf5 21.9%, c5 19.6%, Nc6 8.5%, Bg4 6.0%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 28,4% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nell'80,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b1d2]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":28.426512828592553,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":80.91528622352695,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [8] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 21: 1. d4 d5 2. Nf3 Nf6 3. c4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.22: e6 Nc3 Be7 Bf4 O-O e3 b6 Bd3 Ba6 cxd5
  - +0.23: c6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Nd2 dxc4 Bxf6
  - +0.25: dxc4 e3 e6 Bxc4 c5 O-O Nc6 a3 a6 dxc5
  - +0.33: c5 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4 a6 g3
  - +0.56: g6 cxd5 Bg7 Qa4+ c6 dxc6 Nxc6 e3 Bd7 Qb3
- Fascia: 114046 partite; vince il Bianco 51.4%, patta 7.0%, vince il Nero 41.6%
- Mosse più giocate: e6 41.1%, c6 28.0%, dxc4 9.4%, Bf5 6.1%, Bg4 5.8%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c7c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 31% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 35,5% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.987322048303707,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 22: 1. d4 d5 2. Nf3 Nf6 3. g3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.06: Bf5 c4 e6 Nc3 h6 Bg2 c6 O-O Nbd7 Qb3
  - +0.09: c5 Bg2 cxd4 O-O e6 Nxd4 e5 Nb3 Be6 e4
  - +0.10: c6 c4 g6 Bg2 Bg7 O-O O-O cxd5 cxd5 Nc3
  - +0.11: g6 c4 c6 Bg2 Bg7 O-O O-O Ne5 dxc4 Nxc4
  - +0.12: Bg4 Bg2 e6 c4 c6 O-O Nbd7 Qb3 Qb6 c5
- Fascia: 51974 partite; vince il Bianco 48.7%, patta 8.1%, vince il Nero 43.2%
- Mosse più giocate: e6 24.4%, Bf5 21.3%, g6 11.3%, c5 10.9%, Bg4 10.2%
- La tua mossa: **Bf5** (regola: migliore)
  - Base (mossa): L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c8f5]] si gioca nel 21,3% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:f1g2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 93,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che sfida il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [5] {"a":"c8f5","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":21.324123600261668,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":4,"percent":93.57987037743042,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 23: 1. d4 d5 2. Nc3 Nf6 3. Bf4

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

## Posizione 24: 1. d4 d5 2. e3 Nf6 3. Bd3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - -0.15: c5 Nf3 Nc6 O-O Bg4 Be2 e6 h3 Bxf3 Bxf3
  - 0.00: g6 Nf3 Bg7 O-O c5 dxc5 O-O c4 dxc4 Bxc4
  - 0.00: Nc6 Nf3 Nb4 Be2 Bf5 Na3 e6 O-O h5 Bd2
- Fascia: 42466 partite; vince il Bianco 48.8%, patta 6.0%, vince il Nero 45.2%
- Mosse più giocate: e6 27.0%, c5 19.8%, Bg4 17.3%, Nc6 13.5%, g6 9.7%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. In c5 il pedone è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g7g6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c7c5]] si vede nel 19,8% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nell'85,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d4c5]] [[f:9]], che prende il pedone in c5 senza che si possa riprendere [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":19.811143032072717,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/3BP3/PPP2PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":4,"percent":85.37762961259915,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4c5"} [10] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4c5"}

## Posizione 25: 1. d4 d5 2. c4 c6 3. Nc3 dxc4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3
  - +0.11: e4 b5 a4 b4 Na2 Nf6 e5 Nd5 Bxc4 e6
  - 0.00: Nf3 b5 a4 b4 Ne4 Nf6 Nxf6+ exf6 e4 Qe7
  - 0.00: a4 e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5
  - 0.00: g3 Nf6 Nf3 b5 Bg2 e6 O-O Bb7 Ne5 a6
- Fascia: 25734 partite; vince il Bianco 51.3%, patta 5.4%, vince il Nero 43.3%
- Mosse più giocate: a4 40.7%, e4 33.1%, e3 15.6%, Nf3 5.9%, Bf4 3.0%
- Avversario: **a4** (40.7%, 10465 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi preferisce [[l:P:e2e3]], e questa mossa resta poco indietro [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a2a4]] compare nel 40,7% delle partite [[f:4]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 19,9% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:6]], che sfida il pedone in d4 [[f:7]].
  - Fatti: [1] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [3] {"a":"e2e3","b":"a2a4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [4] {"level":4,"percent":40.66604492111603,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":19.893495625713197,"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"}
- Avversario: **e4** (33.1%, 8521 partite, solida)
  - Base (mossa): Il pedone bianco in e4 occupa il centro [[f:1]]. La tua risposta è [[l:Q:b7b5]], che difende il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: Il Bianco costruisce un centro grande, con il pedone in e4 che guarda d5 [[f:1]][[f:4]]. La tua mossa è [[l:Q:b7b5]], un pedone che va in soccorso di quello in c4 [[f:3]]. La casa e2 si libera e il Bianco ha più spazio per l'alfiere in f1 e la donna in d1 [[f:5]]. Se il tuo alfiere in c8 si mette in f5, può essere preso [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"level":3,"percent":57.36255602615239,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [3] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [6] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}
- Avversario: **e3** (15.6%, 4024 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:e2e3]] compare nel 15,6% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:b7b5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 62,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"e2e4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":15.636900598430092,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":62.44520214320507,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b7b5"}

## Posizione 26: 1. d4 d5 2. c4 c6 3. Nf3 Nf6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.24: e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 dxc4 Nxg6 hxg6
  - +0.21: Nc3 e6 Bg5 Be7 e3 h6 Bh4 O-O Bd3 dxc4
  - +0.21: g3 Bg4 Bg2 e6 Qb3 Qb6 h3 Bxf3 Bxf3 Be7
  - +0.13: cxd5 cxd5 Nc3 Nc6 Bf4 Bf5 e3 e6 Be2 Bb4
  - +0.13: Qb3 dxc4 Qxc4 Bf5 g3 e6 Bg2 Be7 Nc3 Nbd7
- Fascia: 116715 partite; vince il Bianco 50.9%, patta 7.4%, vince il Nero 41.7%
- Mosse più giocate: Nc3 49.9%, g3 18.5%, e3 12.7%, cxd5 6.0%, Bg5 4.0%
- Avversario: **Nc3** (49.9%, 58211 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 49,9% delle partite [[f:7]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 32,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"68d002883f","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":49.87448057233432,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":4,"percent":32.11051824508573,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 27: 1. d4 d5 2. c4 c6 3. cxd5 cxd5

- FEN: `rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3 Na5 Qa4+ Bd7
  - +0.17: Bf4 Nc6 e3 Nf6 Nc3 Bf5 Qb3 Na5 Bb5+ Bd7
  - +0.10: Nf3 Nf6 Nc3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7
- Fascia: 79885 partite; vince il Bianco 50.1%, patta 7.7%, vince il Nero 42.2%
- Mosse più giocate: Nc3 69.7%, Nf3 12.7%, Bf4 11.6%, e3 2.4%, Bg5 1.3%
- Avversario: **Nc3** (69.7%, 55675 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1f4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 69,7% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8f6]], compare nel 51,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1f4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":69.69393503160794,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":51.875407235332446,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 28: 1. d4 d5 2. c4 c6 3. e3 Bf5

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.15: cxd5 cxd5 Qb3 Qd7 Nf3 Nc6 Nc3 e6 Bd2 Bd6
  - +0.13: Nf3 e6 Bd3 Bxd3 Qxd3 Be7 O-O Nf6 b3 Nbd7
  - +0.13: Bd3 Bxd3 Qxd3 e6 Nf3 Nf6 O-O Be7 Rd1 O-O
- Fascia: 12318 partite; vince il Bianco 47.3%, patta 6.9%, vince il Nero 45.8%
- Mosse più giocate: Nc3 56.9%, Nf3 16.4%, cxd5 5.7%, Bd3 5.5%, Qb3 5.1%
- Avversario: **Nc3** (56.9%, 7015 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c4d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 56,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 70,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"b1c3","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":56.94918006169832,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":70.86146920401065,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 29: 1. d4 d5 2. Bf4 c5 3. e3 Nf6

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

## Posizione 30: 1. d4 d5 2. Bf4 c5 3. c3 Qb6

- FEN: `rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - 0.00: Qb3 Nf6 Nf3 Nc6 Na3 c4 Qxb6 axb6 Nb5 Ra5
  - 0.00: Nf3 Nf6 Qb3 Nc6 Na3 c4 Qxb6 axb6 Nb5 Ra5
  - -0.06: Nd2 Nf6 Ngf3 cxd4 cxd4 Nc6 e3 Nh5 Bg3 Nxg3
  - -0.09: Qc2 cxd4 cxd4 Nc6 Nf3 Nb4 Qb3 Bf5 Na3 Rc8
  - -0.12: Qc1 Nf6 e3 Nc6 Be2 Bf5 Nf3 e6 O-O cxd4
- Fascia: 1029 partite; vince il Bianco 39.1%, patta 6.7%, vince il Nero 54.2%
- Mosse più giocate: Qb3 49.4%, Qc2 16.9%, b3 12.5%, Qd2 8.3%, Qc1 5.2%
- Fine della linea: copertura

## Posizione 31: 1. d4 d5 2. Nf3 Nf6 3. e3 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.04: Bd3 Be7 O-O O-O b3 b6 Nbd2 Bb7 Bb2 Nbd7
  - 0.00: b3 Bb4+ c3 Be7 Bd3 b6 Qe2 Bb7 O-O O-O
  - 0.00: Be2 Be7 O-O O-O b3 b6 c4 Bb7 Nc3 dxc4
  - 0.00: Nbd2 Be7 Bd3 O-O b3 a5 a3 b6 c4 c5
- Fascia: 82016 partite; vince il Bianco 49.1%, patta 6.9%, vince il Nero 44.1%
- Mosse più giocate: Bd3 64.0%, c4 10.8%, Be2 7.4%, a3 5.1%, Nbd2 4.0%
- Avversario: **Bd3** (64.0%, 52517 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b2b3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f1d3]] compare nel 40,3% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:f8d6]], che compare nel 26,9% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"openingId":"11859019f2","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [7] {"a":"f1d3","b":"b2b3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":40.30625687760574,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"level":2,"percent":26.930498773507765,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"}

## Posizione 32: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.09: Nbd2 c5 e3 Qb6 Rb1 Bd7 dxc5 Bxc5 c4 O-O
  - +0.08: e3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3 Bb5
  - 0.00: c3 Bd6 e3 O-O Bd3 c5 O-O Bxf4 exf4 cxd4
- Fascia: 95380 partite; vince il Bianco 49.7%, patta 6.9%, vince il Nero 43.4%
- Mosse più giocate: e3 80.9%, Nbd2 5.4%, h3 5.2%, c3 3.4%, Nc3 2.0%
- Avversario: **e3** (80.9%, 77177 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1d2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nell'80,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f8d6]], che compare nel 35,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":80.91528622352695,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":35.150327360441075,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 33: 1. d4 d5 2. Nf3 Nf6 3. c4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7
  - +0.08: g3 Bb4+ Bd2 Be7 Bg2 c6 O-O O-O Qc2 Nbd7
  - +0.08: cxd5 exd5 Nc3 c6 Qc2 g6 Bg5 Be7 e3 Bf5
- Fascia: 216885 partite; vince il Bianco 50.1%, patta 7.5%, vince il Nero 42.4%
- Mosse più giocate: Nc3 38.0%, g3 31.7%, Bg5 13.5%, e3 7.4%, cxd5 4.5%
- Fine della linea: copertura

## Posizione 34: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5

- FEN: `rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: c4 e6 Nc3 h6 Bg2 c6 Qb3 Qb6 c5 Qxb3
  - 0.00: Bg2 e6 c4 c6 Qb3 Qb6 Nc3 Qxb3 axb3 h6
  - 0.00: Nh4 Be4 f3 Bg6 c4 e6 cxd5 Bxb1 dxe6 Bg6
- Fascia: 13115 partite; vince il Bianco 48.0%, patta 7.8%, vince il Nero 44.2%
- Mosse più giocate: Bg2 93.6%, c4 2.5%, Nbd2 1.2%, c3 1.0%, Nh4 0.4%
- Avversario: **Bg2** (93.6%, 12273 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c2c4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1g2]] compare nel 93,6% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 67% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h7h6]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"f1g2","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":93.57987037743042,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":4,"percent":67.0231496576459,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 35: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6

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

## Posizione 36: 1. d4 d5 2. e3 Nf6 3. Bd3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P4/3BP3/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.13: dxc5 e5 b4 a5 c3 Nc6 a3 d4 cxd4 exd4
  - -0.13: Nf3 Nc6 c4 cxd4 exd4 Bg4 cxd5 Qxd5 Be2 e6
  - -0.14: c4 cxd4 exd4 Nc6 Nf3 Bg4 cxd5 Bxf3 Qxf3 Nxd4
  - -0.25: Nd2 Nc6 Ngf3 c4 Be2 Bf5 c3 e6 b3 b5
  - -0.25: c3 Nc6 dxc5 e6 b4 a5 Qb3 b6 Bb5 Qc7
- Fascia: 8699 partite; vince il Bianco 45.7%, patta 5.9%, vince il Nero 48.4%
- Mosse più giocate: c3 85.4%, b3 6.3%, dxc5 4.0%, Nf3 1.4%, f4 1.2%
- Fine della linea: copertura

## Posizione 37: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5 f5
  - +0.26: Nf6 Nf3 e6 e3 c5 Bxc4 cxd4 exd4 Nc6 O-O
  - +0.32: Bg4 h3 Bh5 g4 Bg6 Nf3 Nf6 h4 e6 h5
- Fascia: 10516 partite; vince il Bianco 52.8%, patta 5.2%, vince il Nero 42.0%
- Mosse più giocate: Nf6 19.9%, Bd7 15.7%, e6 11.8%, e5 11.3%, Bf5 9.5%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e5 controlla la casa f4: se l'alfiere in c1 si mette lì, può essere preso [[f:3]]. Il pedone, in e5, è indifeso [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:g8f6]], resta poco indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e5]] si gioca nell'11,3% dei casi [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e2e3]], che compare nel 49,9% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"statico"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":11.297071129707113,"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"e7e5"} [9] {"level":4,"percent":49.91582491582491,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 38: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-eval-archive`:
  - +0.08: b5 a4 b4 Nb1 Ba6 Qc2 Nf6 Nd2 Qxd4 Ngf3
  - +0.55: e5 dxe5 Qxd1+ Kxd1 Nd7 Nf3 Nh6 h3 b5 a4
  - +1.27: Nf6 Bxc4 b5 Bd3 Qxd4 Nf3 Qd8 e5 b4 exf6
  - +1.43: e6 Bxc4 b5 Bb3 b4 Nce2 Nf6 e5 Nd5 Nh3
  - +1.53: Nd7 Bxc4 e5 Nf3 exd4 Qxd4 f6 Bf4 Bc5 Qd2
- Fascia: 8627 partite; vince il Bianco 49.0%, patta 5.1%, vince il Nero 45.9%
- Mosse più giocate: b5 64.3%, Nf6 15.8%, e6 9.7%, e5 4.5%, g6 1.3%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Il pedone in b5 difende il tuo pedone in c4, attaccato dall'alfiere in f1 [[f:1]]. Lasciando b7, apre anche la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Il pedone in c4 era nel mirino dell'alfiere, e ora ha il suo difensore [[f:1]]. Intanto la casa b7 si libera per l'alfiere in c8 [[f:2]]. Il pedone in b5 controlla anche la casa a4: se il cavallo in c3 va lì, può essere preso [[f:3]]. Il Bianco può continuare con [[l:Q:a2a4]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 39: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1
  - +0.46: e5 Bxc4 exd4 exd4 Nf6 Nf3 Be7 O-O O-O Re1
  - +0.48: Be6 Nf3 Nf6 Be2 Bf5 Bxc4 e6 O-O Be7 Nh4
  - +0.57: e6 Bxc4 b5 Bd3 a6 Nf3 c5 Ne5 Bb7 Be4
  - +0.58: Nd7 Bxc4 e5 Nf3 exd4 Qxd4 Qf6 O-O Bc5 Qd1
- Fascia: 4106 partite; vince il Bianco 52.5%, patta 6.6%, vince il Nero 41.0%
- Mosse più giocate: b5 62.4%, Nf6 12.5%, Bf5 10.8%, e6 4.8%, Be6 4.4%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa del pedone in b5 [[f:1]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa del pedone in b5 [[f:1]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Ora il cavallo in c3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e7e5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b7b5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 62,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:a2a4]], compare nel 65% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b7b5"} [6] {"a":"b7b5","b":"e7e5","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":62.44520214320507,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"level":4,"percent":65.00177116542685,"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [9] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 40: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: e6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O
  - +0.30: a6 c5 b6 cxb6 Nbd7 a3 Qxb6 Na4 Qa5+ Bd2
  - +0.33: dxc4 a4 e6 e3 c5 Bxc4 Nc6 Qe2 cxd4 exd4
- Fascia: 144121 partite; vince il Bianco 50.7%, patta 7.0%, vince il Nero 42.3%
- Mosse più giocate: e6 32.1%, Bf5 23.3%, Bg4 14.5%, dxc4 12.6%, g6 7.3%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 23,3% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c1g5]], compare nel 51,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"9e3eed4c9e","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":23.33746826915968,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 41: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3

- FEN: `rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.17: Nf6 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+ Bd7 Qc2
  - +0.21: e6 Bf4 Bd6 Bg3 Qb6 Bxd6 Qxd6 e3 Nc6 Bd3
  - +0.23: Nc6 e4 Nf6 e5 Ne4 Be3 Bf5 g4 Nxc3 bxc3
  - +0.35: a6 Bg5 Nc6 e3 Bf5 g4 Bd7 Bg2 Qa5 a3
- Fascia: 70598 partite; vince il Bianco 49.3%, patta 7.8%, vince il Nero 42.9%
- Mosse più giocate: Nf6 51.9%, Nc6 23.5%, e6 11.1%, Bf5 6.8%, a6 4.3%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,9% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 36,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":51.875407235332446,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":36.20998001192272,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [10] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 42: 1. d4 d5 2. c4 c6 3. e3 Bf5 4. Nc3

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.10: e6 Nf3 Be7 Bd3 Bxd3 Qxd3 Nf6 b3 Nbd7 O-O
  - +0.21: Nf6 Nf3 e6 Nh4 Bg6 Be2 dxc4 Nxg6 hxg6 Bxc4
  - +0.67: Bc8 Nf3 Nf6 Bd3 g6 O-O Bg7 Bd2 O-O h3
  - +0.68: dxc4 Bxc4 e6 e4 Bg6 h4 h6 Nge2 Nf6 f3
  - +0.84: Qd7 Nf3 Bg4 h3 Bxf3 Qxf3 e6 a3 Be7 g4
- Fascia: 9774 partite; vince il Bianco 48.2%, patta 6.9%, vince il Nero 44.9%
- Mosse più giocate: e6 70.9%, Nf6 24.5%, dxc4 1.2%, a6 1.1%, Nd7 0.8%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 70,9% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 42,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"g8f6","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":70.86146920401065,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":42.42502585315408,"pos":"rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 43: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3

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

## Posizione 44: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. Nf3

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

## Posizione 45: 1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.03: b6 Nbd2 c5 b3 cxd4 exd4 Ba6 c4 Bd6 O-O
  - +0.08: Nbd7 b3 b6 Bb2 Bd6 O-O O-O Ne5 Bb7 a4
  - +0.10: Be7 b3 b6 Nbd2 Bb7 Bb2 c5 O-O O-O Ne5
  - +0.10: c5 b3 Be7 O-O O-O Bb2 b6 dxc5 Bxc5 Nbd2
  - +0.11: Bd6 b3 O-O O-O b6 c4 Bb7 cxd5 exd5 Ba3
- Fascia: 55823 partite; vince il Bianco 50.4%, patta 6.6%, vince il Nero 42.9%
- Mosse più giocate: c5 45.0%, Bd6 19.7%, Be7 16.8%, Nbd7 4.0%, b6 3.3%
- La tua mossa: **b6** (regola: migliore)
  - Base (mossa): Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:b7b6]] si vede nel 3,3% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1d2]]: la trovi nel 35,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b2b3]] [[f:7]], che lasciando b2 apre la strada all'alfiere in c1 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7b6"} [2] {"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b7b6"} [4] {"a":"b7b6","b":"b8d7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":3.265679021191982,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b7b6"} [6] {"level":4,"percent":35.888324873096444,"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2b3"} [8] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2b3"}

## Posizione 46: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4
  - +0.11: Bd6 Bxd6 Qxd6 c4 O-O Nbd2 c5 cxd5 Nxd5 dxc5
  - +0.14: h6 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5 Bc4 Qa5+ Nfd2
  - +0.18: Nbd7 h3 Be7 a4 O-O Bd3 b6 O-O Bb7 c3
  - +0.24: Be7 c4 O-O Nc3 b6 cxd5 Nxd5 Nxd5 Qxd5 a3
- Fascia: 139296 partite; vince il Bianco 50.3%, patta 6.7%, vince il Nero 43.0%
- Mosse più giocate: Bd6 35.2%, c5 33.4%, Be7 12.4%, Nbd7 3.8%, a6 3.3%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8d6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c7c5]] si vede nel 33,4% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 73,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"f8d6","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":33.424506087755574,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [7] {"level":4,"percent":73.34095476923645,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 47: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2

- FEN: `rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: h6 c4 c6 Nc3 e6 Qb3 Qb6 c5 Qxb3 axb3
  - 0.00: e6 c4 c6 Nc3 h6 Qb3 Qb6 c5 Qxb3 axb3
  - +0.16: c6 Nh4 Be6 O-O g6 Nd2 Bg7 c3 O-O Re1
  - +0.20: h5 O-O e6 c3 c6 Nbd2 Be7 Ng5 h4 e4
  - +0.36: Nbd7 c4 c6 cxd5 cxd5 Nc3 e6 O-O Bb4 Qb3
- Fascia: 15335 partite; vince il Bianco 48.3%, patta 7.7%, vince il Nero 44.0%
- Mosse più giocate: e6 67.0%, c6 9.5%, h6 9.2%, Nc6 7.1%, Nbd7 1.9%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:h7h6]] si vede nel 9,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 67,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c2c4]] [[f:7]], che sfida il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"c1","da":"h6","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"e7e6","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":9.155526573198564,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":67.3953488372093,"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c4"} [8] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 48: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. e3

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

## Posizione 49: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5

- FEN: `rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Nf3 exd4 Qxd4 Qxd4 Nxd4 Nd7 e4 Ne5 Bf4 f6
  - 0.00: dxe5 Qxd1+ Kxd1 Na6 e4 Be6 f4 Rd8+ Ke2 f5
  - -0.48: e3 exd4 exd4 Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7
- Fascia: 1188 partite; vince il Bianco 37.9%, patta 6.6%, vince il Nero 55.6%
- Mosse più giocate: e3 49.9%, dxe5 21.0%, d5 15.6%, Nf3 12.3%, e4 0.7%
- Avversario: **e3** (49.9%, 593 partite, solida)
  - Base (mossa): Il pedone in e3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in e3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 49,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e5d4]], compare nell'80,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"e2e3","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":49.91582491582491,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":80.67226890756302,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [8] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 50: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.21: a4 b4 Na2 Nf6 e5 Nd5 Bxc4 a5 Nf3 e6
  - 0.00: Nf3 Nf6 Be2 a5 O-O e6 Qc2 Be7 a4 b4
  - 0.00: Be2 a5 Nf3 Nf6 O-O e6 Qc2 Be7 a4 b4
  - -0.11: e5 e6 Nf3 a5 Bg5 Be7 h4 a4 Ne4 Qd5
  - -0.19: g3 e6 Bg2 b4 Na4 Nf6 Nf3 Ba6 O-O Nbd7
- Fascia: 6723 partite; vince il Bianco 46.2%, patta 4.6%, vince il Nero 49.2%
- Mosse più giocate: a4 49.8%, Nf3 15.3%, a3 12.6%, d5 10.9%, b3 2.3%
- Avversario: **a4** (49.8%, 3348 partite, solida)
  - Base (mossa): Il Bianco spinge sul lato, in a4, contro il tuo pedone in b5. La tua risposta è [[l:Q:b5b4]], che attacca il cavallo in c3 [[f:1]].
  - Approfondita: Il pedone bianco in a4 va a stuzzicare i tuoi pedoni sul lato. La tua mossa è [[l:Q:b5b4]]: invece di difendere, il pedone avanza e attacca il cavallo in c3 [[f:1]]. Il cavallo vale più di un pedone, quindi il Bianco ha un pezzo sotto tiro [[f:1]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], poco indietro rispetto ad a4 [[f:2]][[f:3]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"g1f3","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 51: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.31: a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1 Qa5
  - -0.09: Nf3 Nf6 a4 b4 Nb1 Ba6 Be2 g6 Nbd2 c5
  - -0.26: b3 cxb3 axb3 Nf6 Nf3 a5 Bd2 e6 Bd3 Nbd7
  - -0.43: Be2 Bb7 Nf3 e6 O-O Nf6 e4 Nbd7 a3 Be7
  - -0.54: g3 Nf6 Bg2 Ba6 Nf3 Nbd7 O-O e6 Ne5 Nxe5
- Fascia: 2823 partite; vince il Bianco 51.3%, patta 6.0%, vince il Nero 42.6%
- Mosse più giocate: a4 65.0%, Nxb5 14.5%, Qf3 7.6%, Nf3 5.8%, a3 3.1%
- Avversario: **a4** (65.0%, 1835 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1f3]], resta poco indietro [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a2a4]] compare nel 65% delle partite [[f:4]]. Aspettati [[l:Q:b5b4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 38,6% delle partite) e l'analisi la sceglie anche lei [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"g1f3","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":65.00177116542685,"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":38.589211618257266,"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b5b4"} [6] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b5b4"}

## Posizione 52: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: Bg5 h6 Bxf6 Qxf6 e3 g6 Qc2 Nd7 cxd5 exd5
  - +0.15: e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O Bd6
  - +0.03: cxd5 exd5 Bf4 Bf5 e3 Nbd7 Be2 Qb6 Qc1 h6
  - 0.00: g3 dxc4 Bg2 b5 Ne5 a6 O-O Bb7 b3 cxb3
  - 0.00: a4 Bb4 g3 Nbd7 Bg2 b6 O-O O-O Na2 Bd6
- Fascia: 99084 partite; vince il Bianco 49.9%, patta 7.1%, vince il Nero 43.0%
- Mosse più giocate: Bg5 53.7%, e3 18.8%, Bf4 8.5%, cxd5 7.2%, g3 5.8%
- Avversario: **Bg5** (53.7%, 53164 partite, solida)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 51,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 58,1% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":3,"percent":58.09028980487242,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 53: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.26: Bf4 Nc6 Nf3 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.19: Nf3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.01: e3 Nc6 Nf3 e6 Bd3 Bd6 O-O O-O b3 a6
  - 0.00: a3 Bf5 Nf3 Nc6 Bf4 e6 Qb3 a6 e3 Nh5
  - 0.00: h3 Nc6 Nf3 Ne4 Bf4 Qa5 Qb3 e5 Bxe5 Bb4
- Fascia: 57034 partite; vince il Bianco 48.6%, patta 7.8%, vince il Nero 43.6%
- Mosse più giocate: Nf3 36.2%, Bf4 28.1%, Bg5 17.9%, g3 6.6%, e3 4.5%
- Fine della linea: copertura

## Posizione 54: 1. d4 d5 2. c4 c6 3. e3 Bf5 4. Nc3 e6

- FEN: `rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.14: Nf3 Be7 Bd3 Bxd3 Qxd3 Nf6 O-O O-O h3 Nbd7
  - +0.10: Be2 Nf6 Nf3 h6 O-O Be7 Bd3 dxc4 Bxc4 b5
  - +0.01: Bd3 Bxd3 Qxd3 Qg5 g3 Nf6 cxd5 exd5 Nge2 Bd6
  - 0.00: h3 Nd7 Nf3 Ngf6 Bd3 Bg6 O-O Ne4 Qc2 f5
  - 0.00: a4 Nf6 Bd3 Bxd3 Qxd3 Bb4 Nf3 Nbd7 O-O O-O
- Fascia: 7736 partite; vince il Bianco 48.0%, patta 6.5%, vince il Nero 45.5%
- Mosse più giocate: Nf3 42.4%, a3 16.9%, cxd5 9.6%, Bd3 8.2%, Qb3 7.8%
- Fine della linea: copertura

## Posizione 55: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6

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

## Posizione 56: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. Nf3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: Nbd2 e6 c3 Bd6 Bg3 O-O Bd3 a5 O-O Bxg3
  - +0.01: Be2 Nh5 Be5 cxd4 Bxd4 e6 O-O Nf6 c4 dxc4
  - -0.05: h3 e6 Bd3 a6 c3 Bd6 dxc5 Bxc5 Nbd2 Qe7
- Fascia: 23013 partite; vince il Bianco 43.3%, patta 6.9%, vince il Nero 49.8%
- Mosse più giocate: c3 56.6%, Nbd2 14.9%, Bb5 8.3%, Nc3 4.8%, c4 4.7%
- Fine della linea: copertura

## Posizione 57: 1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 b6

- FEN: `rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: b3 Bb7 O-O Bd6 c4 O-O Bb2 Nbd7 Qe2 c5
  - 0.00: c4 Bd6 O-O Bb7 b3 O-O Bb2 Nbd7 Qe2 c5
  - 0.00: O-O Bb7 b3 Bd6 c4 O-O Bb2 Nbd7 Qe2 c5
- Fascia: 1970 partite; vince il Bianco 43.0%, patta 7.0%, vince il Nero 50.0%
- Mosse più giocate: Nbd2 35.9%, O-O 28.0%, b3 21.7%, c3 5.3%, Qe2 3.0%
- Fine della linea: copertura

## Posizione 58: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5

- FEN: `rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.16: Nbd2 Nc6 c3 Bd6 Bg3 O-O Bd3 a5 O-O b6
  - 0.00: c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4 O-O
  - 0.00: h3 Qb6 Qc1 Bd7 a4 Bd6 a5 Qc6 dxc5 Qxc5
  - 0.00: Be2 Qb6 b3 cxd4 exd4 Bd6 Qc1 Bxf4 Qxf4 Nc6
  - 0.00: Bd3 Qb6 b3 Bd6 Bg3 O-O O-O Bxg3 hxg3 Nc6
- Fascia: 54233 partite; vince il Bianco 48.8%, patta 6.8%, vince il Nero 44.4%
- Mosse più giocate: c3 73.3%, Nbd2 8.1%, c4 5.1%, Nc3 2.8%, Bb5+ 2.7%
- Avversario: **c3** (73.3%, 39775 partite, solida)
  - Base (mossa): Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:b1d2]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c2c3]] compare nel 73,3% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8c6]], che compare nel 57,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f8d6]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [4] {"a":"b1d2","b":"c2c3","distacco":"piccolo","pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":73.34095476923645,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [6] {"level":4,"percent":57.43660855784469,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8d6"} [8] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"}

## Posizione 59: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2 h6

- FEN: `rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: c4 c6 Nc3 e6 Qb3 Qb6 c5 Qxb3 axb3 Be7
  - -0.01: O-O c6 c4 e6 Nc3 Be7 Nd2 Nbd7 e4 dxe4
  - -0.10: b3 e6 O-O c6 c4 Be7 Bb2 Qb6 Nc3 O-O
  - -0.10: Ne5 c6 c4 e6 O-O Be7 Nc3 Nbd7 Qb3 Nxe5
  - -0.17: h3 e6 c4 Be7 Qb3 Nc6 O-O O-O Bd2 Qc8
- Fascia: 2150 partite; vince il Bianco 45.2%, patta 8.7%, vince il Nero 46.1%
- Mosse più giocate: O-O 67.4%, c4 11.5%, Nbd2 5.7%, c3 5.5%, a3 3.3%
- Fine della linea: copertura

## Posizione 60: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. e3 Bb4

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

## Posizione 61: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3

- FEN: `rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.65: exd4 exd4 Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4
  - -0.26: Be6 Nf3 Nd7 Be2 Ngf6 dxe5 Ng4 Nd4 Ngxe5 f4
  - +0.13: Nf6 Bxc4 exd4 exd4 Bb4 Nf3 Qe7+ Ne5 O-O O-O
  - +0.15: Bb4 Bxc4 exd4 exd4 Nf6 Nf3 Qe7+ Ne5 O-O O-O
  - +0.29: Nd7 Bxc4 Ngf6 Nf3 exd4 exd4 Nb6 Bb3 Bb4 O-O
- Fascia: 595 partite; vince il Bianco 40.7%, patta 6.1%, vince il Nero 53.3%
- Mosse più giocate: exd4 80.7%, Be6 11.6%, Bb4 5.0%, Nf6 2.2%, c5 0.2%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c8e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e5d4]] compare nell'80,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e3d4]], compare nell'89,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e5d4"} [3] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"c8e6","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":80.67226890756302,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":4,"percent":89.58333333333334,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e3d4"}

## Posizione 62: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.16: b4 Nb1 Ba6 Qc2 Qxd4 Nf3 Qb6 Be3 Qc7 Nbd2
  - +0.51: a6 axb5 cxb5 Nxb5 axb5 Rxa8 Bb7 Ra1 e6 Ne2
  - +0.53: Qb6 Be3 Qb7 axb5 cxb5 g3 e6 Nf3 Nf6 Bg2
  - +0.57: Qa5 Bd2 b4 Na2 e6 Bxc4 Nf6 e5 Ne4 Nf3
  - +0.69: e5 axb5 exd4 Bxc4 Nf6 Nge2 Bc5 Na4 Bb4+ Bd2
- Fascia: 4142 partite; vince il Bianco 49.6%, patta 4.8%, vince il Nero 45.6%
- Mosse più giocate: Bd7 31.3%, b4 30.0%, Qb6 11.3%, a6 7.3%, Ba6 6.4%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca il cavallo in c3, che vale più di un pedone [[f:1]]. Il cavallo è sotto tiro e il Bianco è obbligato a tenerne conto [[f:1]].
  - Approfondita: Invece di difendere, spingi avanti. Il pedone in b4 attacca il cavallo [[f:1]]. L'alternativa [[l:P:a7a6]] resta poco indietro [[f:2]][[f:3]]. Il Bianco può salvare il cavallo con [[l:Q:c3b1]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b5b4"} [3] {"a":"b5b4","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3b1"} [5] {"kind":"mette-in-salvo","params":{"a":"b1","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3b1"}

## Posizione 63: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.20: b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1 Qa5 Qc2
  - +0.31: Qb6 axb5 cxb5 b3 e6 bxc4 Bb4 Bd2 bxc4 Bxc4
  - +0.89: Qa5 Bd2 b4 Na2 e6 Bxc4 Nd7 Nc1 Ngf6 Qe2
  - +1.14: bxa4 Bxc4 Nf6 Nf3 e6 O-O Be7 Qxa4 O-O e4
  - +1.18: Qd7 Nf3 e6 Ne5 Qb7 Qf3 Bb4 Be2 Nf6 O-O
- Fascia: 1928 partite; vince il Bianco 53.8%, patta 5.9%, vince il Nero 40.2%
- Mosse più giocate: b4 38.6%, Bd7 29.3%, Qb6 9.2%, a6 6.8%, Ba6 5.9%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca il cavallo in c3, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in b4 attacca il cavallo in c3, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:b5b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c3a2]], che compare nel 50,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c3e4]] [[f:7]], che mette al sicuro il cavallo [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b5b4"} [4] {"a":"b5b4","b":"d8b6","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":38.589211618257266,"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b5b4"} [6] {"level":4,"percent":50.67204301075269,"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3a2"} [7] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [8] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"}

## Posizione 64: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.14: h6 Bxf6 Qxf6 e3 Nd7 Be2 Be7 O-O O-O Rc1
  - +0.24: Be7 e3 O-O Qc2 Nbd7 cxd5 Nxd5 Bxe7 Qxe7 Nxd5
  - +0.26: Nbd7 cxd5 exd5 Qc2 Be7 e3 O-O Bd3 h6 Bh4
- Fascia: 61597 partite; vince il Bianco 49.7%, patta 7.1%, vince il Nero 43.2%
- Mosse più giocate: Be7 55.7%, Nbd7 21.7%, h6 7.5%, dxc4 5.4%, Bb4 4.7%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h7h6]] si gioca nel 7,5% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g5h4]], che compare nel 72,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g5f6]] [[f:7]], che prende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":7.471143075149763,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":72.3344191096634,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f6"} [8] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5f6"}

## Posizione 65: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3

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

## Posizione 66: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3

- FEN: `rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bd6 Bd3 O-O Ne5 Qb6 Nd2 Qxb2 Ng4 Ne8 Bxd6
  - +0.06: Qb6 Qc2 Bd6 Bxd6 Qxd6 Nbd2 Nbd7 c4 O-O Be2
  - +0.08: Be7 Bd3 Nh5 dxc5 Bxc5 Bg5 Be7 Bxe7 Qxe7 O-O
  - +0.10: Nc6 Nbd2 Bd6 Bg3 O-O Bd3 b6 e4 Be7 e5
  - +0.11: Bd7 Nbd2 Qb6 Qc2 Bd6 Bxd6 Qxd6 Bd3 Nc6 dxc5
- Fascia: 50480 partite; vince il Bianco 49.2%, patta 7.2%, vince il Nero 43.6%
- Mosse più giocate: Nc6 57.4%, Bd6 12.1%, cxd4 8.9%, c4 5.4%, Qb6 4.9%
- La tua mossa: **Bd6** (regola: migliore)
  - Base (mossa): L'alfiere esce in d6 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d6 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f8d6]] si vede nel 12,1% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f4g3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 39,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1b5]] [[f:9]], che dà scacco al re [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"d8b6","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":12.105784469096672,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"f8d6"} [8] {"level":4,"percent":39.35565382185723,"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f4g3"} [9] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 67: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4

- FEN: `rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.50: exd4 Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5
  - -0.90: Qxd4 Qxd4 exd4 Be6 Nf3 Na6 Be3 Nf6 Ng5 Bd5
  - -2.27: Bxc4 dxc3 Bxf7+ Ke7 Qb3 c2 Bd2 Nf6 Nf3 Ne4
  - -2.96: Nb1 d3 g3 Na6 Bg2 Bb4+ Bd2 Qf6 Nc3 Nc5
  - -3.21: Na2 d3 b3 Na6 bxc4 Bb4+ Nxb4 Nxb4 f3 Nc2+
- Fascia: 480 partite; vince il Bianco 36.7%, patta 6.0%, vince il Nero 57.3%
- Mosse più giocate: exd4 89.6%, Qxd4 7.1%, Bxc4 3.1%, e4 0.2%
- Avversario: **exd4** (89.6%, 430 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1d4]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,6% delle partite [[f:7]]. Aspettati [[l:Q:c8e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 73,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e3d4"} [6] {"a":"e3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.58333333333334,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"level":4,"percent":73.54988399071925,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [9] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8e6"}

## Posizione 68: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.09: Nb1 Ba6 Qc2 Qxd4 Nf3 Qd7 Nbd2 c3 bxc3 Bxf1
  - 0.00: Na2 Nf6 e5 Nd5 Bxc4 a5 Nf3 e6 Bg5 Qb6
  - 0.00: Nce2 Ba6 Nf3 e6 Bf4 Nf6 Ng3 Be7 Rc1 c3
  - -1.85: Bxc4 bxc3 bxc3 Nf6 Qc2 e6 Nf3 Ba6 Bxa6 Nxa6
  - -1.98: Qf3 bxc3 Bxc4 e6 bxc3 Qa5 Ne2 Ba6 Bxa6 Qxa6
- Fascia: 1242 partite; vince il Bianco 42.4%, patta 4.8%, vince il Nero 52.7%
- Mosse più giocate: Na2 70.0%, Nb1 19.2%, Nce2 9.8%, Bxc4 0.7%, Ra2 0.1%
- Avversario: **Na2** (70.0%, 870 partite, solida)
  - Base (mossa): Il cavallo bianco si ritrova in a2, al riparo dal pedone, e a sua volta attacca il pedone in b4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:g8f6]] [[f:3]][[f:4]].
  - Approfondita: Il cavallo scappa sul bordo, ma non si limita a fuggire [[f:1]]. Da a2 punta il pedone in b4, che non ha difensori [[f:2]]. La tua mossa è [[l:Q:g8f6]]: esce un cavallo e attacca il pedone in e4 [[f:3]][[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:c3b1]], appena davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a2","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [2] {"kind":"attacca","params":{"casa":"b4","con":"n","da":"a2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [3] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [5] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3b1"} [6] {"a":"c3b1","b":"c3a2","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 69: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4 b4

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.23: Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1 Qa5 Qc2 Nf6
  - 0.00: Nb1 Ba6 Nd2 c3 bxc3 bxc3 Ne4 Bxf1 Kxf1 Nf6
  - -0.17: Na2 e6 Bxc4 Nf6 Nf3 Bb7 Bd2 a5 Nc1 Be7
  - -0.28: Nce2 c5 Bd2 Nf6 Nf3 e6 Nf4 cxd4 Bxc4 dxe3
  - -2.47: Bxc4 bxc3 bxc3 Qa5 Ne2 Ba6 Bxa6 Qxa6 O-O Nf6
- Fascia: 744 partite; vince il Bianco 47.7%, patta 7.8%, vince il Nero 44.5%
- Mosse più giocate: Na2 50.7%, Ne4 39.0%, Nb1 9.3%, Nb5 0.9%, Nce2 0.1%
- Fine della linea: copertura

## Posizione 70: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6

- FEN: `rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.14: Bxf6 Qxf6 e3 Nd7 Be2 Qd8 O-O Be7 Rc1 O-O
  - 0.00: Bh4 dxc4 e4 g5 Bg3 b5 Be2 Bb7 h4 g4
  - -0.23: Bd2 dxc4 a4 c5 e3 Nc6 Bxc4 cxd4 exd4 Nxd4
- Fascia: 4605 partite; vince il Bianco 46.3%, patta 7.2%, vince il Nero 46.5%
- Mosse più giocate: Bh4 72.3%, Bxf6 23.1%, Bf4 3.6%, Bd2 0.4%, e3 0.4%
- Fine della linea: copertura

## Posizione 71: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4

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
- Avversario: **Qxb6** (48.2%, 1139 partite, solida)
  - Base (mossa): Il Bianco prende in b6 una donna con una sua donna, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in b6 una donna con una sua donna, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:b3c2]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:b3b6]] si gioca nel 48,2% dei casi [[f:5]]. Aspettati [[l:Q:a7b6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 99,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b6","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"effetto","uci":"b3b6"} [2] {"pos":"rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"migliore","uci":"b3c2"} [4] {"a":"b3c2","b":"b3b6","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":48.201438848920866,"pos":"rnb1kb1r/pp2pppp/1q3n2/3p4/2pP1B2/1QP1P3/PP3PPP/RN2KBNR w KQkq -","type":"frequenza","uci":"b3b6"} [6] {"level":4,"percent":99.91220368744513,"pos":"rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"a7b6"} [7] {"pos":"rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -","type":"migliore","uci":"a7b6"}

## Posizione 72: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3 Bd6

- FEN: `rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.02: Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4 O-O O-O cxd4
  - 0.00: Nbd2 O-O Bg3 Qc7 Be2 Bxg3 hxg3 Nbd7 c4 cxd4
  - 0.00: Bg3 O-O Nbd2 Qc7 Be2 Bxg3 hxg3 Nbd7 c4 cxd4
  - 0.00: Bd3 O-O dxc5 Bxc5 O-O Nc6 Nbd2 Bd6 Bg3 Bxg3
  - 0.00: dxc5 Bxc5 Bd3 Nc6 O-O O-O Nbd2 Bd6 Bg3 Bxg3
- Fascia: 6332 partite; vince il Bianco 44.1%, patta 7.5%, vince il Nero 48.4%
- Mosse più giocate: Bg3 39.4%, Ne5 26.2%, Bxd6 12.2%, Bg5 8.3%, Bd3 4.6%
- Fine della linea: copertura

## Posizione 73: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4

- FEN: `rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.54: Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6
  - +0.04: Qe7+ Be2 Bg4 Be3 Bxe2 Qxe2 Nf6 Nf3 g6 O-O
  - +0.18: Bb4 Bxc4 Nf6 Nf3 Qe7+ Ne5 O-O O-O Be6 Re1
  - +0.20: Nf6 Bxc4 Bb4 Nf3 Qe7+ Ne5 O-O O-O Nbd7 Re1
  - +0.26: Bd6 Bxc4 Nf6 Nf3 O-O O-O Bf5 h3 Nbd7 Nh4
- Fascia: 431 partite; vince il Bianco 37.6%, patta 6.3%, vince il Nero 56.1%
- Mosse più giocate: Be6 73.5%, Bb4 10.9%, Nf6 9.7%, Qe7+ 3.0%, c5 2.3%
- La tua mossa: **Be6** (regola: migliore)
  - Base (mossa): Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa dell'alfiere in e6 [[f:1]]. Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa dell'alfiere in e6 [[f:1]]. Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8e7]], che resta più indietro [[f:5]][[f:6]]. [[l:P:c8e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 73,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nell'89,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"b","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [2] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8e6"} [6] {"a":"c8e6","b":"d8e7","distacco":"sensibile","pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":73.54988399071925,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"level":4,"percent":89.58990536277602,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 74: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.09: Nf6 e5 Nd5 Bxc4 e6 Nf3 a5 Bg5 Qb6 Nc1
  - +0.13: a5 Bxc4 Nf6 e5 Nd5 Nf3 e6 Bg5 Qb6 Nc1
  - +0.15: e6 Bxc4 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 a5
  - +0.40: Bb7 Nxb4 c5 dxc5 Qxd1+ Kxd1 e6 c6 Nxc6 Nxc6
  - +0.44: Qb6 Bxc4 Nf6 Qd3 e6 Bg5 c5 Nc1 Ba6 Bxf6
- Fascia: 870 partite; vince il Bianco 43.3%, patta 4.8%, vince il Nero 51.8%
- Mosse più giocate: b3 31.6%, Nf6 19.0%, a5 14.5%, e5 12.6%, e6 11.4%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il tuo cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]][[f:2]]. Sviluppo e pressione insieme.
  - Approfondita: Lasci per un momento il pedone in b4 e guardi al centro: il cavallo in f6 punta il pedone in e4 [[f:1]]. Da f6 controlla le case d5 ed e4 [[f:2]][[f:3]]. Si può giocare anche [[l:P:a7a5]]: per l'analisi la differenza è minima [[f:4]][[f:5]]. Il Bianco può rispondere spingendo il pedone, con [[l:Q:e4e5]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a5","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 75: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qc2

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

## Posizione 76: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qxb6

- FEN: `rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.26: axb6 Na3 Nc6 Nb5 Ra5 a4 Bf5 Be2 e6 Bc7
  - +6.98: Nc6 Qc7 e6 Bd6 Bxd6 Qxd6 Ne4 Qa3 Bd7 f3
  - +7.16: e6 Qb5+ Nc6 Nd2 a6 Qa4 Nh5 Bg5 h6 Bh4
- Fascia: 1139 partite; vince il Bianco 35.0%, patta 9.5%, vince il Nero 55.5%
- Mosse più giocate: axb6 99.9%, a6 0.1%
- La tua mossa: **axb6** (regola: migliore)
  - Base (mossa): Con la presa della donna in b6 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: Con la presa della donna in b6 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b8c6]], la differenza è sensibile [[f:3]][[f:4]]. [[l:P:a7b6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,9% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:b1d2]], che compare nel 43,1% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g1f3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b6","conto":"uguale","pezzo":"p","preso":"q","riprende":"no"},"pos":"rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"a7b6"} [2] {"pos":"rnb1kb1r/1p2pppp/1p3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -","type":"migliore","uci":"a7b6"} [4] {"a":"a7b6","b":"b8c6","distacco":"sensibile","pos":"rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":99.91220368744513,"pos":"rnb1kb1r/pp2pppp/1Q3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"a7b6"} [6] {"level":4,"percent":43.14236111111111,"pos":"rnb1kb1r/1p2pppp/1p3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"rnb1kb1r/1p2pppp/1p3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnb1kb1r/1p2pppp/1p3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 77: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6

- FEN: `rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.51: Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6
  - -0.67: Nh3 Bd6 Be2 Nf6 Ng5 Bd5 O-O O-O Nf3 Qc7
  - -0.83: Be2 Bb4 Nf3 Ne7 O-O Nd7 Nd2 Nf5 Nxc4 Nf6
  - -0.99: Nge2 Bd6 Nf4 Bxf4 Bxf4 Ne7 Be2 O-O Qd2 Na6
  - -1.21: h3 Bb4 Nf3 Nd7 Be2 a5 O-O Ngf6 Na2 Bd6
- Fascia: 317 partite; vince il Bianco 33.8%, patta 5.0%, vince il Nero 61.2%
- Mosse più giocate: Nf3 89.6%, Be3 3.8%, Bf4 1.9%, Nge2 1.6%, a5 1.3%
- Avversario: **Nf3** (89.6%, 284 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1h3]], resta poco indietro [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8b4]], compare nel 52,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"g1h3","distacco":"piccolo","pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.58990536277602,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":52.861952861952865,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 78: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2 Nf6

- FEN: `rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.02: e5 Nd5 Bxc4 e6 Nf3 Be7 Bd2 a5 Nc1 Ba6
  - -0.21: Bxc4 Nxe4 Nxb4 e6 Nc2 Qa5+ Bd2 Qxd2+ Qxd2 Nxd2
  - -0.23: Nf3 Nxe4 Bxc4 Nd6 Bb3 a5 O-O e6 Bf4 Be7
  - -0.25: Nxb4 Nxe4 Bxc4 e6 Nc2 Qa5+ Bd2 Nxd2 Qxd2 Qxd2+
  - -0.51: Be3 Nxe4 Bxc4 Nd6 Bd3 a5 Nc1 g6 Nf3 Nf5
- Fascia: 165 partite; vince il Bianco 26.7%, patta 4.2%, vince il Nero 69.1%
- Mosse più giocate: e5 58.8%, Bxc4 15.8%, f3 15.8%, Nxb4 7.3%, Qf3 1.2%
- Fine della linea: copertura

## Posizione 79: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6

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

## Posizione 80: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qxb6 axb6

- FEN: `rnb1kb1r/1p2pppp/1p3n2/3p4/2pP1B2/2P1P3/PP3PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.30: Nf3 Nc6 Na3 Bf5 Nb5 Ra5 a4 e6 Be2 Kd7
  - -0.36: Na3 Nc6 Nb5 Ra5 a4 Bf5 Be2 e6 Nf3 Be7
  - -0.43: Be2 Nc6 Nf3 Bf5 Nbd2 b5 Nh4 Bd7 O-O h6
  - -0.46: Nd2 b5 Be2 Nc6 Bf3 Bf5 Bg5 e6 Bxf6 gxf6
  - -0.48: h3 h5 Na3 Nc6 Nb5 Ra5 a4 Bf5 Nf3 e6
- Fascia: 1152 partite; vince il Bianco 35.1%, patta 9.5%, vince il Nero 55.5%
- Mosse più giocate: Nd2 43.1%, Nf3 23.4%, Bxb8 10.2%, a3 9.2%, Na3 6.9%
- Fine della linea: copertura

## Posizione 81: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6 7. Nf3

- FEN: `rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.47: Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6 dxe5
  - -0.32: Nf6 Ne5 Qe7 Be2 Nbd7 Nf3 Qd8 Nd2 Bd6 O-O
  - -0.25: Ne7 a5 Na6 Ng5 Bd5 Be2 Bxg2 Bxc4 Bd5 Nxd5
  - -0.21: Na6 Be2 Nf6 O-O Be7 Ne5 Qc7 Re1 O-O Bxc4
  - -0.17: a5 Ne5 Bd6 Be3 Bxe5 dxe5 Qxd1+ Rxd1 Ne7 Be2
- Fascia: 297 partite; vince il Bianco 35.7%, patta 5.1%, vince il Nero 59.3%
- Mosse più giocate: Bb4 52.9%, Nf6 28.3%, Nd7 7.7%, h6 4.0%, Be7 2.0%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 52,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3e5]], compare nel 39,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [5] {"a":"f8b4","b":"g8f6","distacco":"minimo","pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":52.861952861952865,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [7] {"level":4,"percent":39.490445859872615,"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 82: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6 7. Nf3 Bb4

- FEN: `rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.57: Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6 dxe5 Ne7
  - -0.78: Be2 Ne7 O-O Nd7 Nd2 Nf5 Nxc4 Nf6 Be3 Qe7
  - -0.92: Qc2 Ne7 Be2 a5 O-O Nd7 Na2 b5 d5 Bxd5
  - -0.98: Bg5 Ne7 Be2 O-O O-O Na6 Qc1 h6 Bh4 Bd5
  - -1.06: h3 Nf6 Be2 Nbd7 Qc2 O-O O-O a5 Ne5 Nb6
- Fascia: 157 partite; vince il Bianco 31.8%, patta 5.1%, vince il Nero 63.1%
- Mosse più giocate: Ne5 39.5%, Be2 28.7%, Bd2 11.5%, Ng5 7.0%, Be3 5.7%
- Avversario: **Ne5** (39.5%, 62 partite, solida)
  - Base (mossa): Il cavallo occupa e5, una casa del centro [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il cavallo occupa e5, una casa del centro [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3e5]] compare nel 39,5% delle partite [[f:6]]. Aspettati [[l:Q:d8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 48,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"f1e2","distacco":"piccolo","pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":39.490445859872615,"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [7] {"level":4,"percent":48.38709677419355,"pos":"rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [8] {"pos":"rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d8e7"}

## Posizione 83: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6 7. Nf3 Bb4 8. Ne5

- FEN: `rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.70: Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6 dxe5 Ne7 O-O
  - -0.51: Qd5 Nxc4 Nf6 Qd2 Qd8 Be2 O-O O-O Nbd7 Qd3
  - -0.50: Qa5 Bd2 Ne7 Nxc4 Qc7 Bd3 O-O Qc2 h6 O-O
  - -0.47: c5 d5 Qxd5 Qxd5 Bxd5 Bd2 Bxc3 Bxc3 Ne7 Bxc4
  - -0.44: Nd7 Bxc4 Qe7 O-O Nxe5 Bxe6 Qxe6 dxe5 Ne7 a5
- Fascia: 62 partite; vince il Bianco 25.8%, patta 3.2%, vince il Nero 71.0%
- Mosse più giocate: Qe7 48.4%, b5 17.7%, Nf6 12.9%, Qd5 9.7%, Nd7 4.8%
- La tua mossa: **Qe7** (regola: migliore)
  - Base (mossa): La donna in e7 difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]].
  - Approfondita: La donna in e7 difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8d5]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:d8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 48,4% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"b4","chi":"","con":"q","da":"e7","pezzo":"b","stato":"scoperto"},"pos":"rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d8e7"} [2] {"pos":"rn2k1nr/pp2qppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d8e7"} [4] {"a":"d8e7","b":"d8d5","distacco":"piccolo","pos":"rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":48.38709677419355,"pos":"rn1qk1nr/pp3ppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [6] {"pos":"rn2k1nr/pp2qppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [7] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rn2k1nr/pp2qppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 84: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6 7. Nf3 Bb4 8. Ne5 Qe7

- FEN: `rn2k1nr/pp2qppp/2p1b3/4N3/PbpP4/2N5/1P3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - -0.47: Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6 dxe5 Ne7 O-O O-O
  - -0.69: Be2 f6 Nf3 Na6 O-O O-O-O Qc2 Qd7 d5 cxd5
  - -0.99: Qc2 f6 Nf3 Qf7 Be2 Ne7 O-O Qg6 Qe4 Qxe4
  - -1.01: a5 f6 Nf3 Qf7 Be2 Na6 O-O Ne7 Bd2 O-O-O
  - -1.18: Nf3 Nf6 Be2 Nbd7 O-O O-O Nd2 Rfd8 Nxc4 Nf8
- Fascia: 30 partite; vince il Bianco 20.0%, patta 3.3%, vince il Nero 76.7%
- Mosse più giocate: Be3 50.0%, Be2 40.0%, Bxc4 6.7%, Nxc4 3.3%
- Fine della linea: dati-insufficienti
