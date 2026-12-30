# Scheda dei fatti: Queen's Pawn Game (Nero, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b5-queen-s-pawn-game-d2d4` (classica-tattica), albero `b5-queen-s-pawn-game-d2d4`
- Metriche: solidità -8 cp, popolarità 31.5%, posizioni da imparare 97, copertura alla mossa 5 16.6%, S 0.12, T 0.00
- Contro: Scelta meno comune: i giocatori da 2200 in su fanno queste mosse di partenza con una frequenza del 31%, contro una del 50% per «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b5-queen-s-pawn-game-d2d4","type":"metrica","value":0.3149429337182792} [2] {"metric":"popularity","treeId":"b5-indian-defense-d2d4","type":"metrica","value":0.49778935503898775}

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
- `explorer-l5`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:52.458Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l5`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:52.458Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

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
- Fascia: 183980 partite; vince il Bianco 47.7%, patta 10.2%, vince il Nero 42.1%
- Mosse più giocate: c4 54.5%, Nf3 21.5%, Bf4 12.2%, Nc3 5.9%, e3 1.6%
- Avversario: **c4** (54.5%, 100341 partite, solida)
  - Base (mossa): Il pedone bianco in c4 sfida il tuo pedone in d5 [[f:1]]. La tua risposta è [[l:Q:c7c6]], che dà sostegno al centro [[f:2]].
  - Approfondita: Il Bianco attacca il centro dal fianco: il pedone in c4 sfida quello in d5 [[f:1]]. La casa c2 si libera e la donna bianca in d1 ha strada [[f:3]]. Questo è il «Gambetto di Donna» («Queen's Gambit») [[f:4]]. La tua mossa è [[l:Q:c7c6]], e così il pedone in d5 è difeso [[f:2]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"}
- Avversario: **Nf3** (21.5%, 39632 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e controlla la casa e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:1]]. Da lì sorveglia e5 [[f:2]]. L'analisi preferisce [[l:P:c2c4]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]] [[f:6]]. Lasciando e7, quella mossa apre le linee dell'alfiere in f8 e della donna in d8 [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [7] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Bf4** (12.2%, 22475 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 [[f:1]][[f:2]]. Il Nero può subito farsi sentire con [[l:Q:c7c5]] [[f:3]].
  - Approfondita: Con questa mossa si arriva al «Sistema Londra accelerato» («Queen's Pawn Game: Accelerated London System») [[f:4]]. Da f4 l'alfiere controlla la casa e5 [[f:1]][[f:2]]. La risposta che si vede di più è [[l:Q:b8c6]] [[f:5]]. Il Nero ha però anche [[l:Q:c7c5]], che sfida subito il pedone in d4 [[f:3]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [5] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"}
- Avversario: **Nc3** (5.9%, 10836 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c2c4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:b1c3]] compare nel 12,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 51,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"6c33ec02e1","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":12.59589044438624,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":51.881225904791506,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 3: 1. d4 d5 2. c4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 e3
  - +0.20: e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 h6 Bh4
  - +0.26: dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6
  - +0.40: c5 cxd5 Qxd5 Nf3 cxd4 Nc3 Qa5 Nxd4 Nf6 a3
  - +0.42: Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4 a3 Bxc3+ bxc3
- Fascia: 100329 partite; vince il Bianco 48.3%, patta 10.3%, vince il Nero 41.4%
- Mosse più giocate: e6 48.0%, c6 31.1%, dxc4 10.9%, Nf6 2.9%, e5 2.5%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 difende il tuo pedone in d5, attaccato dal pedone in c4 [[f:1]]. È la porta della «Difesa Slava» («Slav Defense») [[f:2]].
  - Approfondita: Sostegno prima di tutto: il pedone in d5 era attaccato, e il pedone in c6 lo difende [[f:1]]. La casa c7 si libera e si apre la strada alla donna in d8 [[f:3]]. La posizione si chiama «Difesa Slava» [[f:2]]. Il Bianco può rispondere con [[l:Q:b1c3]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"9a02478e7c","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 4: 1. d4 d5 2. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.05: e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.09: Nf6 c4 e6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.12: c5 c4 Nf6 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4
  - +0.16: Nd7 g3 Nb6 Nc3 Bf5 Nh4 e6 Nxf5 exf5 Qd3
  - +0.17: c6 Bf4 Bf5 c4 dxc4 Nbd2 Nf6 Nxc4 e6 a3
- Fascia: 49605 partite; vince il Bianco 47.2%, patta 10.6%, vince il Nero 42.2%
- Mosse più giocate: Nf6 63.5%, e6 11.9%, c6 7.1%, c5 6.0%, Bf5 5.3%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e7e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:g8f6]] si vede nel 22,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 32,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:9]], che sfida il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"ac94cbc806","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":22.9056127238544,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":1,"percent":32.33600424314751,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [10] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 5: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 22458 partite; vince il Bianco 47.5%, patta 9.6%, vince il Nero 42.9%
- Mosse più giocate: Nf6 46.6%, c5 21.4%, e6 12.0%, Bf5 7.7%, c6 6.5%
- La tua mossa: **c5** (regola: identita)
  - Base (mossa): Il pedone in c5 sfida il pedone bianco in d4 [[f:1]]. La si vede di rado, ma è la prima scelta dell'analisi: un bel colpo da avere in tasca [[f:2]][[f:3]].
  - Approfondita: Il Nero colpisce di lato: il pedone in c5 sfida quello in d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:4]]. Il Bianco risponde più spesso con [[l:Q:e2e3]], che dà un sostegno al pedone in d4 [[f:5]][[f:6]]. Se il Bianco gioca [[l:Q:e2e3]], la tua mossa è [[l:rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:g8f6]]: fuori il cavallo [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [3] {"level":2,"percent":2.943393541676901,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [5] {"level":2,"percent":41.06854263713281,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [7] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 6: 1. d4 d5 2. Nc3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 64, fonte `lichess-eval-archive`:
  - -0.07: Nf6 Bf4 e6 Nb5 Na6 e3 Be7 Nf3 c6 Nc3
  - +0.03: Bf5 f3 Nf6 g4 Bg6 g5 Nh5 e4 dxe4 fxe4
  - +0.09: c5 e4 dxe4 d5 Nf6 Nge2 e6 Nf4 Nxd5 Ncxd5
- Fascia: 11407 partite; vince il Bianco 47.0%, patta 9.8%, vince il Nero 43.2%
- Mosse più giocate: Nf6 65.1%, e6 11.4%, c6 10.1%, Bf5 5.3%, c5 4.2%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8f5]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 51,9% delle partite [[f:8]]. Aspettati [[l:Q:c1f4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 43,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"6038c084a1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"c8f5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":51.881225904791506,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":43.801482541633284,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 7: 1. d4 d5 2. c4 c6

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.21: Nc3 Nf6 Nf3 e6 Bg5 h6 Bh4 Be7 e3 O-O
  - +0.20: Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 Nbd7
  - +0.18: cxd5 cxd5 Bf4 Nf6 e3 Nc6 Bb5 e6 Nc3 Bd6
  - +0.11: e3 Bf5 Nf3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O Be7
  - +0.08: g3 g6 Bg2 Nf6 Nf3 Bg7 b3 dxc4 bxc4 O-O
- Fascia: 36559 partite; vince il Bianco 49.0%, patta 9.8%, vince il Nero 41.1%
- Mosse più giocate: Nf3 40.2%, Nc3 36.9%, cxd5 16.4%, e3 3.7%, g3 1.8%
- Avversario: **Nf3** (40.2%, 14692 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 16,8% dei casi [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 41,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"c1785c05a5","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":16.83488498970451,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":41.25393934137104,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Nc3** (36.9%, 13495 partite, solida)
  - Base (mossa): Il cavallo bianco esce in c3 e da lì controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:d5c4]] [[f:3]].
  - Approfondita: Un cavallo in campo che guarda il centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d5c4]]: il pedone lascia il centro e prende quello in c4 [[f:3]]. Così il pedone bianco in c4 sparisce e al suo posto c'è il tuo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], quasi allo stesso livello [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}
- Avversario: **cxd5** (16.4%, 5988 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Slava Cambio» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Slava Cambio» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:c4d5]] si vede nel 12,9% delle partite [[f:6]]. Aspettati [[l:Q:c6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 91,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"openingId":"0d66e8c76e","pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c4d5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":12.93697165953902,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [7] {"level":3,"percent":91.81138063931081,"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c6d5"}
- Avversario: **e3** (3.7%, 1348 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e2e3]] si gioca nell'8,7% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:g8f6]], che compare nel 58,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c8f5]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"e2e3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":8.673701871288166,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":4,"percent":58.43032278088144,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [8] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8f5"}

## Posizione 8: 1. d4 d5 2. Nf3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: c4 e6 Nc3 Be7 Bf4 O-O e3 Nbd7 Be2 dxc4
  - +0.04: e3 c5 Be2 Nc6 O-O cxd4 exd4 Bg4 h3 Bh5
  - +0.01: g3 Bf5 c4 e6 Nc3 h6 Bf4 Nbd7 cxd5 Nxd5
  - 0.00: a3 e6 e3 Be7 Be2 b6 b3 Bb7 Bb2 O-O
  - 0.00: c3 e6 Bf4 Bd6 Bg3 b6 e3 O-O Nbd2 c5
- Fascia: 48109 partite; vince il Bianco 47.0%, patta 11.0%, vince il Nero 42.0%
- Mosse più giocate: c4 36.3%, Bf4 24.2%, e3 16.6%, g3 11.9%, Bg5 5.1%
- Avversario: **c4** (36.3%, 17452 partite, solida)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. In c4 il pedone è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:c2c4]] si vede nel 7,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d5c4]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 24,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":7.53053815039212,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":24.907829104315766,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Bf4** (24.2%, 11624 partite, solida)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: London System» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c2c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c1f4]] si vede nel 23,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e7e6]], che compare nel 28,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"f42777e2b1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"c1f4","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":23.33431342350163,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":28.426512828592553,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **e3** (16.6%, 7996 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c2c4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:e2e3]] si vede nel 21,4% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 37,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"613d590da3","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":21.377696955920516,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":1,"percent":37.06665401134234,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **g3** (11.9%, 5723 partite, solida)
  - Base (mossa): Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:c2c4]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g2g3]] si gioca nell'11,6% dei casi [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 24,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8f5]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"bfd6e747ca","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g2g3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":11.614768558707402,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":4,"percent":24.362181090545274,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [9] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"}
- Avversario: **Bg5** (5.1%, 2448 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Torre Attack» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Torre Attack» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c2c4]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:c1g5]] compare nel 5,1% delle partite tra giocatori da 2200 in su [[f:6]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 34,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"openingId":"5228752232","pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":5.088444989503003,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1g5"} [7] {"level":5,"percent":34.6677030703459,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f6e4"}

## Posizione 9: 1. d4 d5 2. Bf4 c5

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.06: e3 Nc6 Nf3 cxd4 exd4 Nf6 Nbd2 Qb6 Nb3 Bg4
  - 0.00: Nc3 Nc6 e4 cxd4 exd5 dxc3 dxc6 Qxd1+ Rxd1 bxc6
  - 0.00: c3 Nf6 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: dxc5 e6 e4 Nc6 exd5 exd5 Nc3 Nf6 Nb5 Bxc5
  - -0.04: Nf3 cxd4 c3 dxc3 Nxc3 e6 e4 dxe4 Qxd8+ Kxd8
- Fascia: 4813 partite; vince il Bianco 44.2%, patta 9.6%, vince il Nero 46.2%
- Mosse più giocate: e3 78.6%, c3 9.6%, Nc3 3.9%, e4 3.7%, dxc5 2.5%
- Avversario: **e3** (78.6%, 3783 partite, solida)
  - Base (mossa): Il pedone in e3 dà un difensore al pedone in d4, attaccato da quello in c5 [[f:1]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco mette un pedone di sostegno in e3 [[f:1]]. Il Nero può rispondere con [[l:Q:b8c6]] [[f:3]]. Nel repertorio invece c'è [[l:Q:g8f6]], che sviluppa il cavallo [[f:4]]. Da lì tiene d'occhio la casa e4 [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"level":2,"percent":40.530267915082966,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [4] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **c3** (9.6%, 461 partite, solida)
  - Base (mossa): Il pedone in c3 difende il pedone in d4, che il pedone in c5 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in c3 difende il pedone in d4, che il pedone in c5 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 23,5% dei casi [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 51,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d8b6]] [[f:8]], che attacca il pedone in b2 [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"c2c3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":23.511910227919707,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [7] {"level":3,"percent":51.661457772030026,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [9] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 10: 1. d4 d5 2. Nc3 Nf6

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

## Posizione 11: 1. d4 d5 2. c4 c6 3. Nf3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.22: Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 Bd3 O-O O-O
  - +0.31: e6 e3 Nf6 Bd3 dxc4 Bxc4 c5 O-O a6 Be2
  - +0.39: a6 Nc3 Nf6 c5 Nbd7 Bf4 Nh5 Bd2 Nhf6 Qc2
- Fascia: 17216 partite; vince il Bianco 49.9%, patta 9.9%, vince il Nero 40.2%
- Mosse più giocate: Nf6 84.3%, e6 8.4%, Bf5 3.2%, dxc4 1.5%, Bg4 1.1%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 41,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 47% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e2e3]] [[f:8]], che lasciando e2 apre la strada all'alfiere in f1 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":41.25393934137104,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":3,"percent":47.03318402928286,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [9] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 12: 1. d4 d5 2. c4 c6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: dxc4 e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3
  - +0.22: Nf6 cxd5 cxd5 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+
  - +0.22: e6 Nf3 Nf6 e3 Nbd7 Be2 Bd6 Qc2 O-O O-O
  - +0.47: a6 e4 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bb4+ Bd2
- Fascia: 14026 partite; vince il Bianco 48.4%, patta 9.2%, vince il Nero 42.4%
- Mosse più giocate: Nf6 83.7%, e6 9.0%, dxc4 3.7%, Bf5 1.4%, e5 1.0%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il tuo pedone prende il pedone in c4 [[f:1]]. Accetti quello che il Bianco ha messo sul piatto, e l'analisi è d'accordo [[f:2]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apri anche la strada alla donna in d8 [[f:3]]. Resta sul tavolo anche [[l:P:g8f6]], quasi allo stesso livello [[f:2]][[f:4]]. Se il Bianco gioca [[l:Q:e2e3]], il pedone in e3 difende la casa d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 13: 1. d4 d5 2. c4 c6 3. cxd5

- FEN: `rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 37, fonte `lichess-eval-archive`:
  - +0.20: cxd5 Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3 Na5 Qa4+
  - +0.55: Nf6 dxc6 Nxc6 Nf3 e5 dxe5 Qxd1+ Kxd1 Ng4 Ke1
  - +1.50: Qxd5 Nc3 Qa5 e4 Nf6 Bd3 g6 Nf3 Bg4 h3
  - +1.53: a6 dxc6 Nxc6 Nf3 Nf6 Nc3 e5 d5 Ne7 e4
  - +1.63: Qa5+ Bd2 Qxd5 Nf3 Nf6 Nc3 Qd8 e4 Bg4 Qb3
- Fascia: 5998 partite; vince il Bianco 49.5%, patta 11.1%, vince il Nero 39.3%
- Mosse più giocate: cxd5 98.4%, Qxd5 0.8%, Nf6 0.7%, Qa5+ 0.1%, c5 0.0%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g8f6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c6d5]] compare nel 91,8% delle partite [[f:6]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 68,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c6d5"} [3] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c6d5"} [5] {"a":"c6d5","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":91.81138063931081,"pos":"rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [7] {"level":3,"percent":68.40800762631078,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 14: 1. d4 d5 2. c4 c6 3. e3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: Bf5 Nf3 e6 Bd3 Bxd3 Qxd3 Be7 O-O Nf6 Nbd2
  - +0.17: Nf6 Nf3 Bf5 Nc3 e6 Nh4 Be4 f3 Bg6 Bd2
  - +0.30: e6 Nf3 Nf6 Bd3 dxc4 Bxc4 c5 O-O Nc6 a3
- Fascia: 1484 partite; vince il Bianco 46.2%, patta 10.5%, vince il Nero 43.3%
- Mosse più giocate: Nf6 82.5%, Bf5 8.4%, e6 6.8%, g6 0.7%, a6 0.5%
- La tua mossa: **Bf5** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c8f5]] si vede nel 20% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 56,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c4d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [5] {"a":"c8f5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":19.98564556176288,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/4P3/PP3PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":4,"percent":56.94918006169832,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 15: 1. d4 d5 2. Nf3 Nf6 3. c4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.22: e6 Nc3 Be7 Bf4 O-O e3 b6 Bd3 Ba6 cxd5
  - +0.23: c6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Nd2 dxc4 Bxf6
  - +0.25: dxc4 e3 e6 Bxc4 c5 O-O Nc6 a3 a6 dxc5
  - +0.33: c5 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4 a6 g3
  - +0.56: g6 cxd5 Bg7 Qa4+ c6 dxc6 Nxc6 e3 Bd7 Qb3
- Fascia: 18278 partite; vince il Bianco 48.7%, patta 10.9%, vince il Nero 40.5%
- Mosse più giocate: e6 51.8%, c6 32.4%, dxc4 8.3%, g6 2.6%, c5 1.6%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c7c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 31% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 35,5% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.987322048303707,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 16: 1. d4 d5 2. Nf3 Nf6 3. Bf4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.04: c5 e3 e6 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.08: e6 e3 c5 Be2 Qb6 b3 Bd6 dxc5 Qxc5 Bxd6
  - +0.13: g6 Nbd2 Bg7 e3 O-O Be2 b6 Ne5 c5 h4
  - +0.19: Nbd7 e3 e6 a4 c5 h3 Qb6 b3 a5 Be2
  - +0.20: Bf5 c4 dxc4 e3 e6 Bxc4 Bd6 Bg5 Nbd7 Nc3
- Fascia: 13959 partite; vince il Bianco 46.5%, patta 10.2%, vince il Nero 43.3%
- Mosse più giocate: c5 43.5%, e6 26.0%, Bf5 15.3%, c6 6.6%, g6 4.2%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 28,4% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nell'80,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b1d2]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":28.426512828592553,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":80.91528622352695,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [8] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 17: 1. d4 d5 2. Nf3 Nf6 3. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: c5 Be2 Nc6 O-O e6 dxc5 Bxc5 a3 Bb6 c4
  - +0.09: e6 Bd3 c5 b3 Be7 Bb2 O-O O-O b6 Qe2
  - +0.10: b6 b3 e6 Bb2 Be7 Bd3 O-O O-O c5 Qe2
- Fascia: 8846 partite; vince il Bianco 46.1%, patta 10.7%, vince il Nero 43.2%
- Mosse più giocate: e6 26.7%, c5 24.4%, Bf5 18.3%, Bg4 11.7%, c6 8.5%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:e7e6]] si gioca nel 20,8% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:f1d3]], compare nel 40,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"7e27d54375","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":20.750232174517304,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":2,"percent":40.30625687760574,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 18: 1. d4 d5 2. Nf3 Nf6 3. g3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.06: Bf5 c4 e6 Nc3 h6 Bg2 c6 O-O Nbd7 Qb3
  - +0.09: c5 Bg2 cxd4 O-O e6 Nxd4 e5 Nb3 Be6 e4
  - +0.10: c6 c4 g6 Bg2 Bg7 O-O O-O cxd5 cxd5 Nc3
  - +0.11: g6 c4 c6 Bg2 Bg7 O-O O-O Ne5 dxc4 Nxc4
  - +0.12: Bg4 Bg2 e6 c4 c6 O-O Nbd7 Qb3 Qb6 c5
- Fascia: 6003 partite; vince il Bianco 46.9%, patta 12.3%, vince il Nero 40.8%
- Mosse più giocate: e6 27.1%, Bf5 23.9%, c5 14.7%, g6 12.4%, c6 12.2%
- La tua mossa: **Bf5** (regola: migliore)
  - Base (mossa): L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c8f5]] si gioca nel 21,3% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:f1g2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 93,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che sfida il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [5] {"a":"c8f5","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":21.324123600261668,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":4,"percent":93.57987037743042,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 19: 1. d4 d5 2. Nf3 Nf6 3. Bg5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.12: Ne4 Be3 e6 c3 Be7 g3 Nf6 Bg2 O-O O-O
  - -0.06: c5 Bxf6 gxf6 dxc5 e6 e3 Bxc5 Be2 Be7 O-O
  - 0.00: e6 e3 c5 Nbd2 Nbd7 a4 Be7 Be2 h6 Bf4
  - +0.11: g6 c4 Ne4 Bf4 c5 e3 Qa5+ Nbd2 Bg7 cxd5
  - +0.13: c6 e3 Ne4 Bf4 Bf5 Nbd2 Nxd2 Qxd2 e6 Bd3
- Fascia: 2573 partite; vince il Bianco 45.1%, patta 11.4%, vince il Nero 43.5%
- Mosse più giocate: Ne4 34.7%, e6 26.0%, Bf5 10.5%, c5 7.7%, Nbd7 7.3%
- La tua mossa: **Ne4** (regola: identita)
  - Base (mossa): Il Nero mette il cavallo in e4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Torre Attack, Gossip Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero mette il cavallo in e4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Torre Attack, Gossip Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c7c5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f6e4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 34,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:g5f4]], compare nel 52,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"openingId":"f83400a146","pos":"rnbqkb1r/ppp1pppp/8/3p2B1/3Pn3/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3p2B1/3Pn3/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":34.6677030703459,"pos":"rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [7] {"level":5,"percent":52.63157894736842,"pos":"rnbqkb1r/ppp1pppp/8/3p2B1/3Pn3/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5f4"} [8] {"pos":"rnbqkb1r/ppp1pppp/8/3p2B1/3Pn3/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"g5f4"}

## Posizione 20: 1. d4 d5 2. Bf4 c5 3. e3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nf3 e6 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - 0.00: Nc6 Nf3 cxd4 exd4 Bf5 c4 e6 Nc3 Bb4 cxd5
  - 0.00: cxd4 exd4 Nc6 Nf3 Bf5 c4 e6 Nc3 Bb4 cxd5
- Fascia: 3783 partite; vince il Bianco 44.3%, patta 9.4%, vince il Nero 46.3%
- Mosse più giocate: Nc6 66.3%, cxd4 19.7%, Nf6 8.2%, Qb6 2.8%, e6 2.3%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e controlla la casa e4 [[f:1]][[f:2]]. Il Nero mette così un altro pezzo al lavoro [[f:1]].
  - Approfondita: Il cavallo si sviluppa in f6 e da lì sorveglia e4 [[f:1]][[f:2]]. La risposta più frequente del Bianco è [[l:Q:c2c3]] [[f:3]]. Lasciando c2, quel pedone offre una strada alla donna bianca [[f:4]]. Se il Bianco gioca [[l:Q:c2c3]], la tua mossa è [[l:rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -:d8b6]], con la donna che punta subito il pedone in b2 [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [5] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 21: 1. d4 d5 2. Bf4 c5 3. c3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Qb6 Nf3 Nc6 Qb3 Nf6 dxc5 Qxc5 Nbd2 e6 e3
  - 0.00: Nc6 Nf3 Qb6 Qb3 Nf6 dxc5 Qxc5 Nbd2 e6 e3
  - 0.00: Nf6 e3 Nc6 Nf3 Qb6 Qc2 Nh5 Be5 f6 dxc5
- Fascia: 523 partite; vince il Bianco 39.2%, patta 11.7%, vince il Nero 49.1%
- Mosse più giocate: Nc6 65.4%, cxd4 15.1%, Qb6 8.2%, Nf6 7.6%, e6 3.3%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d8b6]] si vede nel 5,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d1b3]], compare nel 35,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"a":"d8b6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":5.844739016416999,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"d8b6"} [7] {"level":3,"percent":35.22516964836521,"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [8] {"pos":"rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"}

## Posizione 22: 1. d4 d5 2. Nc3 Nf6 3. Bf4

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

## Posizione 23: 1. d4 d5 2. Nc3 Nf6 3. Bg5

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

## Posizione 24: 1. d4 d5 2. c4 c6 3. Nf3 Nf6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.24: e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 dxc4 Nxg6 hxg6
  - +0.21: Nc3 e6 Bg5 Be7 e3 h6 Bh4 O-O Bd3 dxc4
  - +0.21: g3 Bg4 Bg2 e6 Qb3 Qb6 h3 Bxf3 Bxf3 Be7
  - +0.13: cxd5 cxd5 Nc3 Nc6 Bf4 Bf5 e3 e6 Be2 Bb4
  - +0.13: Qb3 dxc4 Qxc4 Bf5 g3 e6 Bg2 Be7 Nc3 Nbd7
- Fascia: 22068 partite; vince il Bianco 49.1%, patta 11.0%, vince il Nero 39.8%
- Mosse più giocate: Nc3 44.4%, e3 19.3%, g3 17.1%, Qc2 7.3%, cxd5 6.3%
- Avversario: **Nc3** (44.4%, 9791 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 49,9% delle partite [[f:7]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 32,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"68d002883f","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":49.87448057233432,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":4,"percent":32.11051824508573,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **e3** (19.3%, 4255 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Slav Defense: Quiet Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Slav Defense: Quiet Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e2e3]] si gioca nel 12,7% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:c8g4]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 35,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8f5]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"448d3c285c","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":12.65047337531594,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":35.05363488426156,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [9] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"}
- Avversario: **g3** (17.1%, 3767 partite, solida)
  - Base (mossa): La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:g2g3]] si vede nel 17,1% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:c8f5]], che compare nel 39% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:7]], che lasciando g7 apre la strada all'alfiere in f8 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":17.069965560993296,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [6] {"level":5,"percent":38.9847215377033,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [7] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [8] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"}
- Avversario: **Qc2** (7.3%, 1615 partite, solida)
  - Base (mossa): Con questa mossa la donna in c2 difende il pedone in c4, che il pedone in d5 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa la donna in c2 difende il pedone in c4, che il pedone in d5 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e2e3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:d1c2]] si vede nel 7,3% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:g7g6]], compare nel 33,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1c2"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":7.318288925140474,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d1c2"} [7] {"level":5,"percent":33.452593917710196,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"g7g6"}
- Avversario: **cxd5** (6.3%, 1384 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:c4d5]] si vede nel 6,3% delle partite [[f:5]]. Aspettati [[l:Q:c6d5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 97,1% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":6.27152437919159,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c4d5"} [6] {"level":5,"percent":97.06723891273248,"pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [7] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c6d5"}

## Posizione 25: 1. d4 d5 2. c4 c6 3. Nc3 dxc4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3
  - +0.11: e4 b5 a4 b4 Na2 Nf6 e5 Nd5 Bxc4 e6
  - 0.00: Nf3 b5 a4 b4 Ne4 Nf6 Nxf6+ exf6 e4 Qe7
  - 0.00: a4 e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5
  - 0.00: g3 Nf6 Nf3 b5 Bg2 e6 O-O Bb7 Ne5 a6
- Fascia: 604 partite; vince il Bianco 44.4%, patta 8.4%, vince il Nero 47.2%
- Mosse più giocate: a4 47.0%, e3 25.5%, e4 19.5%, Nf3 5.6%, Bf4 1.3%
- Avversario: **a4** (47.0%, 284 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi preferisce [[l:P:e2e3]], e questa mossa resta poco indietro [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a2a4]] compare nel 40,7% delle partite [[f:4]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 19,9% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:6]], che sfida il pedone in d4 [[f:7]].
  - Fatti: [1] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [3] {"a":"e2e3","b":"a2a4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [4] {"level":4,"percent":40.66604492111603,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":19.893495625713197,"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"}
- Avversario: **e3** (25.5%, 154 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:e2e3]] compare nel 15,6% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:b7b5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 62,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"e2e4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":15.636900598430092,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":62.44520214320507,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b7b5"}
- Avversario: **e4** (19.5%, 118 partite, solida)
  - Base (mossa): Il pedone bianco in e4 occupa il centro [[f:1]]. La tua risposta è [[l:Q:b7b5]], che difende il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: Il Bianco costruisce un centro grande, con il pedone in e4 che guarda d5 [[f:1]][[f:4]]. La tua mossa è [[l:Q:b7b5]], un pedone che va in soccorso di quello in c4 [[f:3]]. La casa e2 si libera e il Bianco ha più spazio per l'alfiere in f1 e la donna in d1 [[f:5]]. Se il tuo alfiere in c8 si mette in f5, può essere preso [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"level":3,"percent":57.36255602615239,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [3] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [6] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}
- Avversario: **Nf3** (5.6%, 34 partite, solida)
  - Base (mossa): Il cavallo in f3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e2e3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 5,6% delle partite tra giocatori da 2200 in su [[f:7]]. Aspettati [[l:Q:b7b5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 35,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"g1f3","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":5.629139072847682,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":5,"percent":35.59322033898305,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7b5"}

## Posizione 26: 1. d4 d5 2. c4 c6 3. cxd5 cxd5

- FEN: `rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: Nc3 Nf6 Bf4 Nc6 e3 Bf5 Qb3 Na5 Qa4+ Bd7
  - +0.17: Bf4 Nc6 e3 Nf6 Nc3 Bf5 Qb3 Na5 Bb5+ Bd7
  - +0.10: Nf3 Nf6 Nc3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7
- Fascia: 6208 partite; vince il Bianco 49.4%, patta 10.9%, vince il Nero 39.6%
- Mosse più giocate: Nc3 61.7%, Bf4 25.0%, Nf3 9.8%, Bg5 2.9%, g3 0.3%
- Avversario: **Nc3** (61.7%, 3829 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1f4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 69,7% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8f6]], compare nel 51,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1f4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":69.69393503160794,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":51.875407235332446,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Bf4** (25.0%, 1552 partite, solida)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:c1f4]] si vede nel 25% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 51,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8f6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1f4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":25,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [7] {"level":5,"percent":51.65644171779141,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Nf3** (9.8%, 607 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:g1f3]] compare nel 9,8% delle partite tra giocatori da 2200 in su [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 52,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":9.77770618556701,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [7] {"level":5,"percent":52.25806451612903,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 27: 1. d4 d5 2. c4 c6 3. e3 Bf5

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.15: cxd5 cxd5 Qb3 Qd7 Nf3 Nc6 Nc3 e6 Bd2 Bd6
  - +0.13: Nf3 e6 Bd3 Bxd3 Qxd3 Be7 O-O Nf6 b3 Nbd7
  - +0.13: Bd3 Bxd3 Qxd3 e6 Nf3 Nf6 O-O Be7 Rd1 O-O
- Fascia: 161 partite; vince il Bianco 44.7%, patta 12.4%, vince il Nero 42.9%
- Mosse più giocate: Nc3 53.4%, Nf3 22.4%, Qb3 8.1%, cxd5 6.2%, Bd3 6.2%
- Avversario: **Nc3** (53.4%, 86 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c4d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 56,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 70,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"b1c3","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":56.94918006169832,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/4P3/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":70.86146920401065,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 28: 1. d4 d5 2. Nf3 Nf6 3. c4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7
  - +0.08: g3 Bb4+ Bd2 Be7 Bg2 c6 O-O O-O Qc2 Nbd7
  - +0.08: cxd5 exd5 Nc3 c6 Qc2 g6 Bg5 Be7 e3 Bf5
- Fascia: 42589 partite; vince il Bianco 47.6%, patta 10.9%, vince il Nero 41.5%
- Mosse più giocate: Nc3 45.1%, g3 38.3%, Bg5 6.6%, e3 4.9%, cxd5 3.4%
- Avversario: **Nc3** (45.1%, 19197 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 35,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8b4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"ee00c6724f","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":35.2991191162404,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **g3** (38.3%, 16322 partite, solida)
  - Base (mossa): Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g2g3]] si gioca nel 38,3% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 35,6% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d5c4]] [[f:7]], che prende il pedone in c4 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"g2g3"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":38.32444997534575,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"g2g3"} [6] {"level":5,"percent":35.59080847475492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"d5c4"} [8] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"}

## Posizione 29: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.09: Nbd2 c5 e3 Qb6 Rb1 Bd7 dxc5 Bxc5 c4 O-O
  - +0.08: e3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3 Bb5
  - 0.00: c3 Bd6 e3 O-O Bd3 c5 O-O Bxf4 exf4 cxd4
- Fascia: 6599 partite; vince il Bianco 48.2%, patta 10.0%, vince il Nero 41.8%
- Mosse più giocate: e3 83.2%, Nbd2 8.1%, h3 4.2%, c3 2.5%, c4 0.8%
- Avversario: **e3** (83.2%, 5488 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1d2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nell'80,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f8d6]], che compare nel 35,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":80.91528622352695,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":35.150327360441075,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 30: 1. d4 d5 2. Nf3 Nf6 3. e3 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.04: Bd3 Be7 O-O O-O b3 b6 Nbd2 Bb7 Bb2 Nbd7
  - 0.00: b3 Bb4+ c3 Be7 Bd3 b6 Qe2 Bb7 O-O O-O
  - 0.00: Be2 Be7 O-O O-O b3 b6 c4 Bb7 Nc3 dxc4
  - 0.00: Nbd2 Be7 Bd3 O-O b3 a5 a3 b6 c4 c5
- Fascia: 4478 partite; vince il Bianco 48.0%, patta 9.6%, vince il Nero 42.4%
- Mosse più giocate: Bd3 73.7%, c4 8.6%, Nbd2 6.7%, Be2 4.6%, b3 4.1%
- Avversario: **Bd3** (73.7%, 3300 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Colle System» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b2b3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f1d3]] compare nel 40,3% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:f8d6]], che compare nel 26,9% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"openingId":"11859019f2","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [7] {"a":"f1d3","b":"b2b3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":40.30625687760574,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"level":2,"percent":26.930498773507765,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"}

## Posizione 31: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5

- FEN: `rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: c4 e6 Nc3 h6 Bg2 c6 Qb3 Qb6 c5 Qxb3
  - 0.00: Bg2 e6 c4 c6 Qb3 Qb6 Nc3 Qxb3 axb3 h6
  - 0.00: Nh4 Be4 f3 Bg6 c4 e6 cxd5 Bxb1 dxe6 Bg6
- Fascia: 1489 partite; vince il Bianco 45.5%, patta 12.7%, vince il Nero 41.8%
- Mosse più giocate: Bg2 90.5%, c4 7.7%, Nh4 0.9%, Nbd2 0.3%, Ne5 0.1%
- Avversario: **Bg2** (90.5%, 1348 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c2c4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1g2]] compare nel 93,6% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 67% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h7h6]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"f1g2","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":93.57987037743042,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":4,"percent":67.0231496576459,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 32: 1. d4 d5 2. Nf3 Nf6 3. Bg5 Ne4

- FEN: `rnbqkb1r/ppp1pppp/8/3p2B1/3Pn3/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.08: Bf4 c5 e3 Qb6 Nc3 Qa5 Bb5+ Bd7 Bxd7+ Nxd7
  - -0.08: Bh4 c5 dxc5 g6 Nbd2 Nxc5 e3 Bg7 c3 O-O
  - -0.09: Be3 e6 c3 Be7 g3 O-O Nbd2 Nf6 Bf4 c5
- Fascia: 893 partite; vince il Bianco 39.1%, patta 12.4%, vince il Nero 48.5%
- Mosse più giocate: Bf4 52.6%, Bh4 32.5%, h4 8.3%, e3 2.5%, Nbd2 2.4%
- Fine della linea: copertura

## Posizione 33: 1. d4 d5 2. Bf4 c5 3. e3 Nf6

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

## Posizione 34: 1. d4 d5 2. Bf4 c5 3. c3 Qb6

- FEN: `rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2P5/PP2PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - 0.00: Qb3 Nf6 Nf3 Nc6 Na3 c4 Qxb6 axb6 Nb5 Ra5
  - 0.00: Nf3 Nf6 Qb3 Nc6 Na3 c4 Qxb6 axb6 Nb5 Ra5
  - -0.06: Nd2 Nf6 Ngf3 cxd4 cxd4 Nc6 e3 Nh5 Bg3 Nxg3
  - -0.09: Qc2 cxd4 cxd4 Nc6 Nf3 Nb4 Qb3 Bf5 Na3 Rc8
  - -0.12: Qc1 Nf6 e3 Nc6 Be2 Bf5 Nf3 e6 O-O cxd4
- Fascia: 43 partite; vince il Bianco 25.6%, patta 14.0%, vince il Nero 60.5%
- Mosse più giocate: Qb3 62.8%, b3 11.6%, Qc2 9.3%, Qc1 4.7%, Nd2 2.3%
- Fine della linea: dati-insufficienti

## Posizione 35: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6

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

## Posizione 36: 1. d4 d5 2. Nc3 Nf6 3. Bg5 h6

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

## Posizione 37: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: e6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O
  - +0.30: a6 c5 b6 cxb6 Nbd7 a3 Qxb6 Na4 Qa5+ Bd2
  - +0.33: dxc4 a4 e6 e3 c5 Bxc4 Nc6 Qe2 cxd4 exd4
- Fascia: 17475 partite; vince il Bianco 49.3%, patta 9.6%, vince il Nero 41.1%
- Mosse più giocate: e6 41.8%, dxc4 26.7%, Bf5 10.7%, a6 8.0%, g6 7.3%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 23,3% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c1g5]], compare nel 51,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"9e3eed4c9e","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":23.33746826915968,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 38: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: Bf5 Nc3 e6 Nh4 Be4 f3 Bg6 Qb3 Qb6 Nxg6
  - +0.24: a6 Be2 Bf5 Nc3 e6 Nh4 Be4 O-O Be7 f3
  - +0.27: e6 Nbd2 Be7 Bd3 O-O O-O Nbd7 b3 b6 Bb2
- Fascia: 5289 partite; vince il Bianco 49.2%, patta 12.4%, vince il Nero 38.4%
- Mosse più giocate: e6 32.5%, Bf5 30.2%, Bg4 17.9%, g6 10.7%, a6 5.8%
- La tua mossa: **Bf5** (regola: migliore)
  - Base (mossa): L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Quiet Variation, Schallopp Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Quiet Variation, Schallopp Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a6]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c8f5]] compare nel 30,2% delle partite tra giocatori da 2200 in su [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:b1c3]], compare nel 65,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [3] {"openingId":"7e615d2d4e","pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":30.17583664208735,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8f5"} [8] {"level":5,"percent":65.11145671332297,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 39: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. g3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.08: g6 Bg2 Bg7 O-O O-O cxd5 cxd5 Nc3 Ne4 Ne5
  - +0.10: Bg4 Bg2 e6 Qb3 Qb6 h3 Bh5 O-O Be7 Nc3
  - +0.21: Bf5 Nc3 e6 Qb3 Qb6 c5 Qxb3 axb3 Be7 Bf4
- Fascia: 4058 partite; vince il Bianco 47.3%, patta 10.3%, vince il Nero 42.4%
- Mosse più giocate: Bf5 39.0%, e6 18.4%, dxc4 15.2%, g6 13.4%, Bg4 9.0%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c8g4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g7g6]] si gioca nel 13,4% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f1g2]], compare nel 92,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"c8g4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":13.405618531296204,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":5,"percent":92.33333333333333,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"}

## Posizione 40: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Qc2

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.10: g6 e3 Bg7 Be2 O-O O-O dxc4 Bxc4 c5 Rd1
  - +0.18: dxc4 Qxc4 Bf5 g3 e6 Bg2 Be7 Nbd2 O-O Nh4
  - +0.30: e6 Nbd2 Be7 g3 O-O Bg2 b6 O-O Bb7 e4
- Fascia: 1677 partite; vince il Bianco 51.2%, patta 11.0%, vince il Nero 37.7%
- Mosse più giocate: g6 33.5%, e6 27.8%, dxc4 20.0%, Bg4 11.3%, a6 3.1%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d5c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g7g6]] compare nel 33,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:c1f4]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 42,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:7]], che lasciando e2 apre la strada all'alfiere in f1 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"d5c4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":33.452593917710196,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"level":5,"percent":42.45115452930728,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [7] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"e2e3"} [8] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 41: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. cxd5

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.20: cxd5 Nc3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2
  - +1.11: Bf5 dxc6 Nxc6 Nc3 e6 e3 Bb4 Be2 O-O O-O
  - +1.14: Qxd5 Nc3 Qa5 Bd2 Nbd7 Qb3 Qb6 Qc2 Qc7 g3
  - +1.28: Bg4 Ne5 cxd5 Nxg4 Nxg4 e4 Nf6 e5 Nfd7 Be3
  - +1.47: Nxd5 e4 Nc7 Nc3 g6 Be2 Bg7 Be3 O-O h4
- Fascia: 1398 partite; vince il Bianco 49.4%, patta 14.0%, vince il Nero 36.6%
- Mosse più giocate: cxd5 97.1%, Nxd5 2.3%, c5 0.2%, Qa5+ 0.1%, Qc7 0.1%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slava Cambio» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slava Cambio» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c8f5]], la differenza è sensibile [[f:5]][[f:6]]. [[l:P:c6d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 97,1% delle partite [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'85,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6d5"} [3] {"openingId":"6bd9a917ec","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c6d5"} [6] {"a":"c6d5","b":"c8f5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":97.06723891273248,"pos":"rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [8] {"level":5,"percent":85.70820927264994,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 42: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5 f5
  - +0.26: Nf6 Nf3 e6 e3 c5 Bxc4 cxd4 exd4 Nc6 O-O
  - +0.32: Bg4 h3 Bh5 g4 Bg6 Nf3 Nf6 h4 e6 h5
- Fascia: 284 partite; vince il Bianco 42.3%, patta 8.1%, vince il Nero 49.6%
- Mosse più giocate: e5 50.7%, Nf6 29.2%, Bd7 3.5%, e6 2.5%, g6 2.1%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e5 controlla la casa f4: se l'alfiere in c1 si mette lì, può essere preso [[f:3]]. Il pedone, in e5, è indifeso [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:g8f6]], resta poco indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e5]] si gioca nell'11,3% dei casi [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e2e3]], che compare nel 49,9% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"statico"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":11.297071129707113,"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"e7e5"} [9] {"level":4,"percent":49.91582491582491,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 43: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1
  - +0.46: e5 Bxc4 exd4 exd4 Nf6 Nf3 Be7 O-O O-O Re1
  - +0.48: Be6 Nf3 Nf6 Be2 Bf5 Bxc4 e6 O-O Be7 Nh4
  - +0.57: e6 Bxc4 b5 Bd3 a6 Nf3 c5 Ne5 Bb7 Be4
  - +0.58: Nd7 Bxc4 e5 Nf3 exd4 Qxd4 Qf6 O-O Bc5 Qd1
- Fascia: 153 partite; vince il Bianco 48.4%, patta 9.2%, vince il Nero 42.5%
- Mosse più giocate: b5 71.2%, Nf6 13.7%, e5 7.8%, Be6 3.9%, Bf5 1.3%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa del pedone in b5 [[f:1]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa del pedone in b5 [[f:1]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Ora il cavallo in c3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e7e5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b7b5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 62,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:a2a4]], compare nel 65% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b7b5"} [6] {"a":"b7b5","b":"e7e5","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":62.44520214320507,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"level":4,"percent":65.00177116542685,"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [9] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 44: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-eval-archive`:
  - +0.08: b5 a4 b4 Nb1 Ba6 Qc2 Nf6 Nd2 Qxd4 Ngf3
  - +0.55: e5 dxe5 Qxd1+ Kxd1 Nd7 Nf3 Nh6 h3 b5 a4
  - +1.27: Nf6 Bxc4 b5 Bd3 Qxd4 Nf3 Qd8 e5 b4 exf6
  - +1.43: e6 Bxc4 b5 Bb3 b4 Nce2 Nf6 e5 Nd5 Nh3
  - +1.53: Nd7 Bxc4 e5 Nf3 exd4 Qxd4 f6 Bf4 Bc5 Qd2
- Fascia: 118 partite; vince il Bianco 45.8%, patta 7.6%, vince il Nero 46.6%
- Mosse più giocate: b5 77.1%, e5 10.2%, Nf6 7.6%, e6 4.2%, g6 0.8%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Il pedone in b5 difende il tuo pedone in c4, attaccato dall'alfiere in f1 [[f:1]]. Lasciando b7, apre anche la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Il pedone in c4 era nel mirino dell'alfiere, e ora ha il suo difensore [[f:1]]. Intanto la casa b7 si libera per l'alfiere in c8 [[f:2]]. Il pedone in b5 controlla anche la casa a4: se il cavallo in c3 va lì, può essere preso [[f:3]]. Il Bianco può continuare con [[l:Q:a2a4]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 45: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. Nf3

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.12: b5 a4 b4 Ne4 Nf6 Nxf6+ exf6 e4 Qe7 Be2
  - +0.20: Nf6 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2
  - +0.29: e6 e3 b5 a4 Bb4 Bd2 Qb6 Ne4 Be7 b3
  - +0.50: a6 a4 Nf6 e3 Bg4 Bxc4 e6 O-O Nbd7 a5
  - +0.60: a5 e3 b5 a4 Qb6 axb5 cxb5 Ne5 e6 b3
- Fascia: 59 partite; vince il Bianco 54.2%, patta 8.5%, vince il Nero 37.3%
- Mosse più giocate: b5 35.6%, Nf6 32.2%, e6 13.6%, g6 6.8%, Bg4 3.4%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Lasciando b7, la mossa dà più spazio all'alfiere in c8 [[f:1]]. Il pedone in b5 difende il pedone in c4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Lasciando b7, la mossa dà più spazio all'alfiere in c8 [[f:1]]. Il pedone in b5 difende il pedone in c4, che prima nessun pezzo proteggeva [[f:2]]. Il pedone in b5 controlla la casa a4: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b7b5]] compare nel 35,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"p","da":"b5","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7b5"} [6] {"a":"b7b5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":35.59322033898305,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 46: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3

- FEN: `rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.17: Nf6 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+ Bd7 Qc2
  - +0.21: e6 Bf4 Bd6 Bg3 Qb6 Bxd6 Qxd6 e3 Nc6 Bd3
  - +0.23: Nc6 e4 Nf6 e5 Ne4 Be3 Bf5 g4 Nxc3 bxc3
  - +0.35: a6 Bg5 Nc6 e3 Bf5 g4 Bd7 Bg2 Qa5 a3
- Fascia: 4794 partite; vince il Bianco 46.7%, patta 11.1%, vince il Nero 42.2%
- Mosse più giocate: Nf6 68.2%, Nc6 22.9%, e6 4.3%, e5 1.8%, a6 1.3%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,9% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 36,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":51.875407235332446,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":36.20998001192272,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [10] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 47: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Bf4

- FEN: `rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.14: Nf6 e3 Nc6 Bb5 Bd7 Nc3 a6 Bd3 Bg4 Qb3
  - +0.18: Nc6 e3 Nf6 Nc3 a6 Bd3 Bg4 Nge2 e6 O-O
  - +0.20: a6 e3 Nf6 Bd3 Nc6 Nf3 Bg4 O-O e6 Nbd2
  - +0.22: e6 e3 Qb6 Qc2 Nc6 Nc3 Bd7 a3 Nf6 Nf3
  - +0.30: Qb6 Nc3 e6 Rb1 Bd6 Nh3 Nf6 e3 Bxf4 Nxf4
- Fascia: 1630 partite; vince il Bianco 52.8%, patta 10.3%, vince il Nero 36.9%
- Mosse più giocate: Nc6 51.7%, Nf6 37.4%, e6 4.0%, Bf5 2.7%, Qb6 2.5%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:g8f6]] compare nel 37,4% delle partite tra giocatori da 2200 in su [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nel 59,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1c3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":37.423312883435585,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P1B2/8/PP2PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":5,"percent":59.472049689441,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 48: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nf3

- FEN: `rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: Nf6 Nc3 a6 Bf4 Nc6 e3 Bg4 h3 Bxf3 Qxf3
  - +0.23: Nc6 Bf4 Bf5 e3 e6 Bb5 Ne7 O-O Rc8 h3
  - +0.24: a6 Bf4 Nc6 Nc3 Nf6 e3 Bg4 h3 Bxf3 Qxf3
  - +0.24: Qb6 Nc3 Nf6 Bd2 e6 e3 Nc6 Rb1 a6 Bd3
  - +0.28: e6 Nc3 Bd6 e4 dxe4 Nxe4 Be7 Bd3 Nf6 O-O
- Fascia: 1550 partite; vince il Bianco 45.0%, patta 19.2%, vince il Nero 35.8%
- Mosse più giocate: Nf6 52.3%, Nc6 41.5%, e6 2.5%, Bf5 2.0%, g6 0.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slava Cambio» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slava Cambio» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 52,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:b1c3]], compare nell'85,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"6bd9a917ec","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":52.25806451612903,"pos":"rnbqkbnr/pp2pppp/8/3p4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":5,"percent":85.70820927264994,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 49: 1. d4 d5 2. c4 c6 3. e3 Bf5 4. Nc3

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.10: e6 Nf3 Be7 Bd3 Bxd3 Qxd3 Nf6 b3 Nbd7 O-O
  - +0.21: Nf6 Nf3 e6 Nh4 Bg6 Be2 dxc4 Nxg6 hxg6 Bxc4
  - +0.67: Bc8 Nf3 Nf6 Bd3 g6 O-O Bg7 Bd2 O-O h3
  - +0.68: dxc4 Bxc4 e6 e4 Bg6 h4 h6 Nge2 Nf6 f3
  - +0.84: Qd7 Nf3 Bg4 h3 Bxf3 Qxf3 e6 a3 Be7 g4
- Fascia: 99 partite; vince il Bianco 42.4%, patta 13.1%, vince il Nero 44.4%
- Mosse più giocate: e6 78.8%, Nf6 20.2%, dxc4 1.0%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 70,9% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 42,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"g8f6","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":70.86146920401065,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":42.42502585315408,"pos":"rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 50: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.15: c5 cxd5 cxd4 Qxd4 exd5 e4 dxe4 Qxd8+ Kxd8 Ng5
  - +0.15: Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7 Qd4
  - +0.19: Be7 Bf4 O-O e3 b6 Bd3 dxc4 Bxc4 Ba6 Bxa6
- Fascia: 26782 partite; vince il Bianco 48.3%, patta 10.2%, vince il Nero 41.5%
- Mosse più giocate: Be7 36.6%, Bb4 19.1%, c6 15.1%, c5 9.5%, Nbd7 6.1%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Semi-Tarrasch Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c7c5]] si vede nel 14% delle partite [[f:7]]. Aspettati [[l:Q:c4d5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 33% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"openingId":"50594a49dd","pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":13.958259639193491,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":4,"percent":32.992248062015506,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [9] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c4d5"}

## Posizione 51: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.16: dxc4 Bg2 c5 O-O Nc6 Ne5 Bd7 Na3 cxd4 Naxc4
  - +0.16: Bb4+ Bd2 Be7 Bg2 O-O Qc2 c6 O-O b6 Ne5
  - +0.23: c6 Bg2 Be7 b3 O-O O-O b6 Bb2 Nbd7 Re1
  - +0.25: Nbd7 Bg2 Bb4+ Nc3 dxc4 O-O O-O Qc2 Nd5 a4
  - +0.25: Be7 Bg2 c6 O-O O-O b3 b6 Bb2 Bb7 Nc3
- Fascia: 18974 partite; vince il Bianco 47.7%, patta 11.7%, vince il Nero 40.6%
- Mosse più giocate: Be7 35.6%, dxc4 17.9%, Bb4+ 16.3%, c6 10.5%, c5 7.2%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:d5c4]] si vede nel 17,9% delle partite [[f:6]]. Aspettati [[l:Q:f1g2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'87,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"migliore","uci":"d5c4"} [5] {"a":"d5c4","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":17.92452830188679,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -","type":"frequenza","uci":"d5c4"} [7] {"level":5,"percent":87.53920729968634,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"}

## Posizione 52: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4
  - +0.11: Bd6 Bxd6 Qxd6 c4 O-O Nbd2 c5 cxd5 Nxd5 dxc5
  - +0.14: h6 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5 Bc4 Qa5+ Nfd2
  - +0.18: Nbd7 h3 Be7 a4 O-O Bd3 b6 O-O Bb7 c3
  - +0.24: Be7 c4 O-O Nc3 b6 cxd5 Nxd5 Nxd5 Qxd5 a3
- Fascia: 9326 partite; vince il Bianco 48.6%, patta 10.3%, vince il Nero 41.2%
- Mosse più giocate: Bd6 46.5%, c5 36.5%, Be7 8.3%, Nbd7 2.1%, a6 1.5%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8d6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c7c5]] si vede nel 33,4% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 73,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"f8d6","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":33.424506087755574,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [7] {"level":4,"percent":73.34095476923645,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 53: 1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.03: b6 Nbd2 c5 b3 cxd4 exd4 Ba6 c4 Bd6 O-O
  - +0.08: Nbd7 b3 b6 Bb2 Bd6 O-O O-O Ne5 Bb7 a4
  - +0.10: Be7 b3 b6 Nbd2 Bb7 Bb2 c5 O-O O-O Ne5
  - +0.10: c5 b3 Be7 O-O O-O Bb2 b6 dxc5 Bxc5 Nbd2
  - +0.11: Bd6 b3 O-O O-O b6 c4 Bb7 cxd5 exd5 Ba3
- Fascia: 3334 partite; vince il Bianco 48.2%, patta 9.4%, vince il Nero 42.4%
- Mosse più giocate: c5 46.1%, Bd6 21.5%, Be7 18.2%, b6 7.2%, Nbd7 2.7%
- La tua mossa: **b6** (regola: migliore)
  - Base (mossa): Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:b7b6]] si vede nel 3,3% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1d2]]: la trovi nel 35,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b2b3]] [[f:7]], che lasciando b2 apre la strada all'alfiere in c1 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7b6"} [2] {"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b7b6"} [4] {"a":"b7b6","b":"b8d7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":3.265679021191982,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b7b6"} [6] {"level":4,"percent":35.888324873096444,"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2b3"} [8] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2b3"}

## Posizione 54: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2

- FEN: `rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: h6 c4 c6 Nc3 e6 Qb3 Qb6 c5 Qxb3 axb3
  - 0.00: e6 c4 c6 Nc3 h6 Qb3 Qb6 c5 Qxb3 axb3
  - +0.16: c6 Nh4 Be6 O-O g6 Nd2 Bg7 c3 O-O Re1
  - +0.20: h5 O-O e6 c3 c6 Nbd2 Be7 Ng5 h4 e4
  - +0.36: Nbd7 c4 c6 cxd5 cxd5 Nc3 e6 O-O Bb4 Qb3
- Fascia: 1497 partite; vince il Bianco 44.8%, patta 12.5%, vince il Nero 42.7%
- Mosse più giocate: e6 68.4%, h6 14.0%, c6 11.8%, Nbd7 2.2%, Nc6 1.7%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:h7h6]] si vede nel 9,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 67,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c2c4]] [[f:7]], che sfida il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"c1","da":"h6","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"e7e6","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":9.155526573198564,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":67.3953488372093,"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c4"} [8] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 55: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3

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

## Posizione 56: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. Nf3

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

## Posizione 57: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5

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

## Posizione 58: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5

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

## Posizione 59: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. e3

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

## Posizione 60: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: Bg5 h6 Bxf6 Qxf6 e3 g6 Qc2 Nd7 cxd5 exd5
  - +0.15: e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O Bd6
  - +0.03: cxd5 exd5 Bf4 Bf5 e3 Nbd7 Be2 Qb6 Qc1 h6
  - 0.00: g3 dxc4 Bg2 b5 Ne5 a6 O-O Bb7 b3 cxb3
  - 0.00: a4 Bb4 g3 Nbd7 Bg2 b6 O-O O-O Na2 Bd6
- Fascia: 12432 partite; vince il Bianco 49.9%, patta 9.2%, vince il Nero 40.9%
- Mosse più giocate: Bg5 52.5%, e3 23.0%, cxd5 9.1%, g3 7.0%, Bf4 4.6%
- Avversario: **Bg5** (52.5%, 6532 partite, solida)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 51,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 58,1% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":3,"percent":58.09028980487242,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"}
- Avversario: **e3** (23.0%, 2859 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Main Line» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Main Line» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c1g5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:e2e3]] si gioca nel 23% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:b8d7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 50,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f8d6]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"d59f87d7a1","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [5] {"a":"c1g5","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":22.997104247104247,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":5,"percent":50.84830339321357,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8d6"} [9] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8d6"}
- Avversario: **cxd5** (9.1%, 1130 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:c1g5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:c4d5]] si vede nel 9,1% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e6d5]], compare nell'87% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [4] {"a":"c1g5","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":9.08944658944659,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c4d5"} [6] {"level":5,"percent":86.99115044247787,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [7] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 61: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.14: Nc3 e6 Nh4 Bg6 Nxg6 hxg6 g3 Nbd7 Bg2 Bb4
  - +0.13: Bd3 Bxd3 Qxd3 e6 Nc3 Be7 O-O O-O b3 Nbd7
  - +0.10: cxd5 cxd5 Qb3 Qc7 Bd2 Nc6 Bb5 e6 O-O Be7
- Fascia: 1929 partite; vince il Bianco 46.7%, patta 13.0%, vince il Nero 40.3%
- Mosse più giocate: Nc3 65.1%, cxd5 15.0%, Bd3 7.9%, Qb3 7.1%, Nbd2 1.7%
- Avversario: **Nc3** (65.1%, 1256 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1d3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 56,5% delle partite [[f:6]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'82,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1d3","distacco":"minimo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":56.484641638225256,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":82.26633425843173,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 62: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. g3 g6

- FEN: `rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.15: Bg2 Bg7 O-O O-O cxd5 cxd5 Nc3 Nc6 Ne5 Bf5
  - +0.15: cxd5 cxd5 Bg2 Bg7 O-O Nc6 Nc3 O-O Bf4 Ne4
  - +0.12: b3 Bg7 Bg2 O-O Bb2 Bf5 O-O Nbd7 cxd5 cxd5
  - +0.07: a4 Bg7 Bg2 O-O O-O Be6 Ng5 Bc8 Na3 Bf5
  - 0.00: Ne5 dxc4 Bg2 Bg7 Nxc4 Be6 Ne5 O-O O-O Qc8
- Fascia: 600 partite; vince il Bianco 48.3%, patta 9.2%, vince il Nero 42.5%
- Mosse più giocate: Bg2 92.3%, cxd5 3.5%, Nc3 1.8%, Nbd2 1.2%, b3 0.5%
- Avversario: **Bg2** (92.3%, 554 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1g2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 92,3% delle partite [[f:6]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 96,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"} [5] {"a":"f1g2","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":92.33333333333333,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [7] {"level":5,"percent":96.30102040816327,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 63: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Qc2 g6

- FEN: `rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5N2/PPQ1PPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.15: e3 Bg7 Be2 O-O O-O dxc4 Bxc4 c5 Rd1 Bf5
  - +0.15: Nc3 Bg7 cxd5 cxd5 Bf4 Nc6 e3 O-O h3 Bf5
  - +0.12: cxd5 cxd5 Nc3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7
  - +0.01: g3 Bg7 Bg2 O-O O-O Qb6 Nc3 Bf5 Qb3 Rd8
  - 0.00: Bd2 Bg7 e3 O-O cxd5 cxd5 Bd3 Nc6 O-O Bg4
  - 0.00: Bf4 dxc4 Qxc4 Be6 Qc1 Bg7 Nc3 c5 dxc5 O-O
- Fascia: 563 partite; vince il Bianco 44.8%, patta 11.9%, vince il Nero 43.3%
- Mosse più giocate: Bf4 42.5%, cxd5 26.3%, e3 11.4%, g3 8.0%, Nbd2 6.6%
- Fine della linea: copertura

## Posizione 64: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. cxd5 cxd5

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Nc3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.15: Bf4 Qb6 Qc2 Nc6 Nc3 a6 Na4 Qa5+ Bd2 Qd8
  - +0.03: e3 Nc6 Nc3 e6 a3 Bd6 b4 O-O Bb2 Qe7
  - 0.00: a3 Nc6 Bf4 Bf5 Nc3 e6 e3 Be7 Be2 O-O
  - 0.00: Bd2 Nc6 Nc3 e6 e3 Bd6 Bd3 O-O O-O h6
- Fascia: 2351 partite; vince il Bianco 47.3%, patta 15.9%, vince il Nero 36.8%
- Mosse più giocate: Nc3 85.7%, Bf4 6.8%, g3 4.3%, Bg5 1.6%, e3 1.1%
- Avversario: **Nc3** (85.7%, 2015 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1f4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'85,7% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 73,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1f4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":85.70820927264994,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":5,"percent":73.36744639376218,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 65: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5

- FEN: `rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Nf3 exd4 Qxd4 Qxd4 Nxd4 Nd7 e4 Ne5 Bf4 f6
  - 0.00: dxe5 Qxd1+ Kxd1 Na6 e4 Be6 f4 Rd8+ Ke2 f5
  - -0.48: e3 exd4 exd4 Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7
- Fascia: 144 partite; vince il Bianco 35.4%, patta 6.9%, vince il Nero 57.6%
- Mosse più giocate: e3 51.4%, dxe5 32.6%, Nf3 11.8%, d5 3.5%, Be3 0.7%
- Avversario: **e3** (51.4%, 74 partite, solida)
  - Base (mossa): Il pedone in e3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in e3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 49,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e5d4]], compare nell'80,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"e2e3","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":49.91582491582491,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":80.67226890756302,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [8] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e5d4"}
- Avversario: **dxe5** (32.6%, 47 partite, solida)
  - Base (mossa): Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:d4e5]] compare nel 32,6% delle partite tra giocatori da 2200 in su [[f:6]]. L'analisi risponde con [[l:Q:d8d1]] [[f:7]], che dà scacco al re [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"d4e5","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":32.63888888888889,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"d4e5"} [7] {"pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d8d1"} [8] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d1"}

## Posizione 66: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.31: a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1 Qa5
  - -0.09: Nf3 Nf6 a4 b4 Nb1 Ba6 Be2 g6 Nbd2 c5
  - -0.26: b3 cxb3 axb3 Nf6 Nf3 a5 Bd2 e6 Bd3 Nbd7
  - -0.43: Be2 Bb7 Nf3 e6 O-O Nf6 e4 Nbd7 a3 Be7
  - -0.54: g3 Nf6 Bg2 Ba6 Nf3 Nbd7 O-O e6 Ne5 Nxe5
- Fascia: 110 partite; vince il Bianco 44.5%, patta 9.1%, vince il Nero 46.4%
- Mosse più giocate: a4 89.1%, Nxb5 8.2%, Nf3 1.8%, b3 0.9%
- Avversario: **a4** (89.1%, 98 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1f3]], resta poco indietro [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a2a4]] compare nel 65% delle partite [[f:4]]. Aspettati [[l:Q:b5b4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 38,6% delle partite) e l'analisi la sceglie anche lei [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"g1f3","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":65.00177116542685,"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":38.589211618257266,"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b5b4"} [6] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b5b4"}

## Posizione 67: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.21: a4 b4 Na2 Nf6 e5 Nd5 Bxc4 a5 Nf3 e6
  - 0.00: Nf3 Nf6 Be2 a5 O-O e6 Qc2 Be7 a4 b4
  - 0.00: Be2 a5 Nf3 Nf6 O-O e6 Qc2 Be7 a4 b4
  - -0.11: e5 e6 Nf3 a5 Bg5 Be7 h4 a4 Ne4 Qd5
  - -0.19: g3 e6 Bg2 b4 Na4 Nf6 Nf3 Ba6 O-O Nbd7
- Fascia: 106 partite; vince il Bianco 36.8%, patta 6.6%, vince il Nero 56.6%
- Mosse più giocate: a4 66.0%, Nf3 15.1%, a3 5.7%, d5 5.7%, e5 2.8%
- Avversario: **a4** (66.0%, 70 partite, solida)
  - Base (mossa): Il Bianco spinge sul lato, in a4, contro il tuo pedone in b5. La tua risposta è [[l:Q:b5b4]], che attacca il cavallo in c3 [[f:1]].
  - Approfondita: Il pedone bianco in a4 va a stuzzicare i tuoi pedoni sul lato. La tua mossa è [[l:Q:b5b4]]: invece di difendere, il pedone avanza e attacca il cavallo in c3 [[f:1]]. Il cavallo vale più di un pedone, quindi il Bianco ha un pezzo sotto tiro [[f:1]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], poco indietro rispetto ad a4 [[f:2]][[f:3]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"g1f3","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 68: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. Nf3 b5

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.11: a4 b4 Ne4 Nf6 Ng3 Ba6 e4 e6 Bg5 Qa5
  - 0.00: e4 Nf6 Be2 e6 O-O Bb7 a4 a6 b3 b4
  - -0.03: g3 Nf6 Bg2 e6 Ne5 a6 a4 Bb7 O-O Be7
  - -0.07: Ne5 Bb7 a4 a6 g3 e6 Bg2 Nf6 O-O Be7
  - -0.08: e3 Nf6 a4 b4 Nb1 Ba6 Nbd2 c3 bxc3 bxc3
- Fascia: 21 partite; vince il Bianco 38.1%, patta 4.8%, vince il Nero 57.1%
- Mosse più giocate: a4 33.3%, e4 33.3%, g3 19.0%, Bf4 4.8%, e3 4.8%
- Fine della linea: dati-insufficienti

## Posizione 69: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.26: Bf4 Nc6 Nf3 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.19: Nf3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.01: e3 Nc6 Nf3 e6 Bd3 Bd6 O-O O-O b3 a6
  - 0.00: a3 Bf5 Nf3 Nc6 Bf4 e6 Qb3 a6 e3 Nh5
  - 0.00: h3 Nc6 Nf3 Ne4 Bf4 Qa5 Qb3 e5 Bxe5 Bb4
- Fascia: 5277 partite; vince il Bianco 46.0%, patta 12.2%, vince il Nero 41.8%
- Mosse più giocate: Bf4 43.6%, Nf3 37.6%, Bg5 8.5%, f3 4.9%, g3 3.1%
- Avversario: **Bf4** (43.6%, 2299 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1f4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 43,6% delle partite [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 55,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":43.566420314572674,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":5,"percent":55.857988165680474,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **Nf3** (37.6%, 1986 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c1f4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:g1f3]] si vede nel 37,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8c6]], compare nel 73,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [5] {"a":"c1f4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":37.63501989766913,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [7] {"level":5,"percent":73.36744639376218,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 70: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Bf4 Nf6

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-cloud-eval`:
  - +0.24: Nc3 Nc6 e3 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.24: e3 Nc6 Nc3 Bg4 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.14: Nf3 Qb6 Qc2 Nc6 Nc3 a6 Na4 Qb4+ Bd2 Nxd4
  - +0.13: Qb3 Nc6 e3 Nh5 Be5 f6 Bg3 e6 Nc3 Bd7
  - 0.00: Nd2 Qb6 e3 Qxb2 Ngf3 Bf5 Nh4 Bc2 Qc1 Qc3
- Fascia: 644 partite; vince il Bianco 53.4%, patta 10.9%, vince il Nero 35.7%
- Mosse più giocate: e3 59.5%, Nc3 36.8%, Nf3 3.6%, Nd2 0.2%
- Avversario: **e3** (59.5%, 383 partite, solida)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 59,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 63,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":59.472049689441,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PP2PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":5,"percent":63.366336633663366,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 71: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nf3 Nf6

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Nc3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6
  - +0.15: Bf4 Qb6 Qc2 Nc6 Nc3 a6 Na4 Qa5+ Bd2 Qd8
  - +0.03: e3 Nc6 Nc3 e6 a3 Bd6 b4 O-O Bb2 Qe7
  - 0.00: a3 Nc6 Bf4 Bf5 Nc3 e6 e3 Be7 Be2 O-O
  - 0.00: Bd2 Nc6 Nc3 e6 e3 Bd6 Bd3 O-O O-O h6
- Fascia: 2351 partite; vince il Bianco 47.3%, patta 15.9%, vince il Nero 36.8%
- Mosse più giocate: Nc3 85.7%, Bf4 6.8%, g3 4.3%, Bg5 1.6%, e3 1.1%
- Fine della linea: copertura

## Posizione 72: 1. d4 d5 2. c4 c6 3. e3 Bf5 4. Nc3 e6

- FEN: `rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.14: Nf3 Be7 Bd3 Bxd3 Qxd3 Nf6 O-O O-O h3 Nbd7
  - +0.10: Be2 Nf6 Nf3 h6 O-O Be7 Bd3 dxc4 Bxc4 b5
  - +0.01: Bd3 Bxd3 Qxd3 Qg5 g3 Nf6 cxd5 exd5 Nge2 Bd6
  - 0.00: h3 Nd7 Nf3 Ngf6 Bd3 Bg6 O-O Ne4 Qc2 f5
  - 0.00: a4 Nf6 Bd3 Bxd3 Qxd3 Bb4 Nf3 Nbd7 O-O O-O
- Fascia: 92 partite; vince il Bianco 41.3%, patta 13.0%, vince il Nero 45.7%
- Mosse più giocate: Nf3 45.7%, Qb3 14.1%, Bd3 9.8%, a3 7.6%, g4 5.4%
- Fine della linea: copertura

## Posizione 73: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3 c5

- FEN: `rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: cxd5 cxd4 Qxd4 exd5 Bg5 Be7 e3 Nc6 Qd3 Qb6
  - +0.09: e3 Nc6 a3 dxc4 Bxc4 a6 Bd3 cxd4 exd4 Be7
  - 0.00: Bf4 cxd4 Nxd4 a6 cxd5 Nxd5 Nxd5 Qxd5 Nb3 Bb4+
- Fascia: 2788 partite; vince il Bianco 44.9%, patta 12.7%, vince il Nero 42.4%
- Mosse più giocate: cxd5 61.4%, e3 20.3%, Bg5 12.1%, dxc5 3.5%, g3 1.2%
- Avversario: **cxd5** (61.4%, 1712 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Semi-Tarrasch Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Semi-Tarrasch Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c4d5]] compare nel 33% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e6d5]], che compare nel 53,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c5d4]] [[f:8]], che prende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"openingId":"78cf00ec46","pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":32.992248062015506,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [7] {"level":4,"percent":53.772405168820335,"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"}

## Posizione 74: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: Bg2 c5 O-O Nc6 dxc5 Qxd1 Rxd1 Bxc5 Nbd2 c3
  - +0.10: Qa4+ Nbd7 Qxc4 b6 Bg2 Bb7 O-O a6 Qd3 c5
  - 0.00: Nc3 a6 Bg2 b5 Ne5 Ra7 Bc6+ Bd7 Bg2
  - -0.17: Qc2 a6 Qxc4 b5 Qd3 c5 dxc5 Qxd3 exd3 Bxc5
  - -0.30: e3 b5 a4 b4 Bxc4 Bb7 O-O Be7 a5 a6
- Fascia: 3507 partite; vince il Bianco 41.8%, patta 12.7%, vince il Nero 45.5%
- Mosse più giocate: Bg2 87.5%, Qa4+ 8.8%, Qc2 1.5%, Ne5 0.8%, a4 0.5%
- Avversario: **Bg2** (87.5%, 3070 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Questa mossa porta alla posizione chiamata «Catalana aperta» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d1a4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1g2]] compare nell'87,5% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:c7c5]]: la trovi nel 31,2% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"openingId":"c5a5587554","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","type":"migliore","uci":"f1g2"} [6] {"a":"f1g2","b":"d1a4","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":87.53920729968634,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"level":5,"percent":31.203931203931205,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c7c5"}

## Posizione 75: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5

- FEN: `rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.16: Nbd2 Nc6 c3 Bd6 Bg3 O-O Bd3 a5 O-O b6
  - 0.00: c3 Bd6 Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4 O-O
  - 0.00: h3 Qb6 Qc1 Bd7 a4 Bd6 a5 Qc6 dxc5 Qxc5
  - 0.00: Be2 Qb6 b3 cxd4 exd4 Bd6 Qc1 Bxf4 Qxf4 Nc6
  - 0.00: Bd3 Qb6 b3 Bd6 Bg3 O-O O-O Bxg3 hxg3 Nc6
- Fascia: 4206 partite; vince il Bianco 45.7%, patta 9.8%, vince il Nero 44.4%
- Mosse più giocate: c3 70.0%, Nbd2 18.7%, Nc3 4.8%, c4 1.9%, Be2 1.7%
- Avversario: **c3** (70.0%, 2944 partite, solida)
  - Base (mossa): Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:b1d2]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c2c3]] compare nel 73,3% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8c6]], che compare nel 57,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f8d6]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"b1d2"} [4] {"a":"b1d2","b":"c2c3","distacco":"piccolo","pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":73.34095476923645,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [6] {"level":4,"percent":57.43660855784469,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8d6"} [8] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"}

## Posizione 76: 1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 b6

- FEN: `rnbqkb1r/p1p2ppp/1p2pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: b3 Bb7 O-O Bd6 c4 O-O Bb2 Nbd7 Qe2 c5
  - 0.00: c4 Bd6 O-O Bb7 b3 O-O Bb2 Nbd7 Qe2 c5
  - 0.00: O-O Bb7 b3 Bd6 c4 O-O Bb2 Nbd7 Qe2 c5
- Fascia: 253 partite; vince il Bianco 39.5%, patta 9.9%, vince il Nero 50.6%
- Mosse più giocate: Nbd2 30.8%, b3 30.4%, O-O 24.9%, Ne5 4.7%, c3 3.6%
- Fine della linea: copertura

## Posizione 77: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2 h6

- FEN: `rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: c4 c6 Nc3 e6 Qb3 Qb6 c5 Qxb3 axb3 Be7
  - -0.01: O-O c6 c4 e6 Nc3 Be7 Nd2 Nbd7 e4 dxe4
  - -0.10: b3 e6 O-O c6 c4 Be7 Bb2 Qb6 Nc3 O-O
  - -0.10: Ne5 c6 c4 e6 O-O Be7 Nc3 Nbd7 Qb3 Nxe5
  - -0.17: h3 e6 c4 Be7 Qb3 Nc6 O-O O-O Bd2 Qc8
- Fascia: 239 partite; vince il Bianco 44.8%, patta 15.5%, vince il Nero 39.7%
- Mosse più giocate: O-O 75.7%, c4 19.2%, Nbd2 1.3%, b3 0.8%, c3 0.8%
- Avversario: **O-O** (75.7%, 181 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:c2c4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 75,7% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e7e6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nell'80,5% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c7c6]] [[f:7]], che lasciando c7 apre la strada alla donna in d8 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c4"} [4] {"a":"c2c4","b":"e1g1","distacco":"minimo","pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":75.73221757322176,"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":80.46511627906978,"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"c7c6"} [8] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"c7c6"}

## Posizione 78: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6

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

## Posizione 79: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. Nf3 Nc6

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

## Posizione 80: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5 e6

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

## Posizione 81: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5 Na6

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

## Posizione 82: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. e3 Bb4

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

## Posizione 83: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.14: h6 Bxf6 Qxf6 e3 Nd7 Be2 Be7 O-O O-O Rc1
  - +0.24: Be7 e3 O-O Qc2 Nbd7 cxd5 Nxd5 Bxe7 Qxe7 Nxd5
  - +0.26: Nbd7 cxd5 exd5 Qc2 Be7 e3 O-O Bd3 h6 Bh4
- Fascia: 6777 partite; vince il Bianco 50.1%, patta 8.9%, vince il Nero 40.9%
- Mosse più giocate: Be7 34.4%, Nbd7 32.7%, h6 13.8%, dxc4 12.4%, Bb4 3.3%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h7h6]] si gioca nel 7,5% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g5h4]], che compare nel 72,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g5f6]] [[f:7]], che prende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":7.471143075149763,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":72.3344191096634,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f6"} [8] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5f6"}

## Posizione 84: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: Bd6 Bd3 dxc4 Bxc4 b5 Bd3 Nbd7 O-O O-O Qc2
  - +0.17: Nbd7 Qc2 Bd6 Bd3 dxc4 Bxc4 b5 Bd3 O-O O-O
  - +0.18: a6 b3 Bb4 Bd2 Nbd7 Bd3 Bd6 O-O O-O Qc2
  - +0.20: Be7 Bd3 dxc4 Bxc4 c5 O-O O-O dxc5 Qxd1 Rxd1
  - +0.28: b6 Bd3 Bb7 O-O Nbd7 Qe2 Be7 b3 O-O Bb2
- Fascia: 6012 partite; vince il Bianco 51.0%, patta 10.1%, vince il Nero 38.9%
- Mosse più giocate: Nbd7 50.8%, Bd6 20.6%, Be7 15.3%, Bb4 6.5%, a6 2.9%
- La tua mossa: **Bd6** (regola: migliore)
  - Base (mossa): L'alfiere esce in d6 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d6 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:f8d6]] si vede nel 20,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f1d3]], compare nel 49,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"b8d7","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":20.625415834996673,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8d6"} [8] {"level":5,"percent":49.378881987577635,"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 85: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. cxd5

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.04: exd5 Bf4 Bf5 e3 Nbd7 Bd3 Bxd3 Qxd3 Bb4 O-O
  - +0.25: cxd5 Bg5 h6 Bh4 Nc6 e3 Be7 Rc1 Qb6 Bb5
  - +0.76: Nxd5 e4 Nxc3 bxc3 c5 Rb1 cxd4 cxd4 Be7 Bd3
  - +1.29: Bb4 dxe6 Bxe6 Bd2 O-O e3 Bf5 Be2 Bd6 Nh4
  - +1.72: c5 dxe6 Bxe6 e4 cxd4 Nxd4 Nc6 Bb5 Bd7 O-O
- Fascia: 1130 partite; vince il Bianco 50.2%, patta 10.7%, vince il Nero 39.1%
- Mosse più giocate: exd5 87.0%, cxd5 12.2%, Nxd5 0.4%, e5 0.2%, Bb4 0.1%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c6d5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e6d5]] compare nell'87% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c1g5]], che compare nel 63,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d1c2]] [[f:9]], che controlla la casa e4 al centro [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e6d5"} [6] {"a":"e6d5","b":"c6d5","distacco":"piccolo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":86.99115044247787,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3P4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":5,"percent":63.25788197251415,"pos":"rnbqkb1r/pp3ppp/2p2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1c2"} [10] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnbqkb1r/pp3ppp/2p2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1c2"}

## Posizione 86: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.22: e6 Nh4 Bg6 Be2 Nbd7 O-O Be7 g3 a6 Nxg6
  - +0.37: a6 Bd2 dxc4 Bxc4 e6 O-O Bd6 Nh4 O-O Nxf5
  - +0.44: dxc4 Bxc4 e6 Nh4 Bg6 Nxg6 hxg6 g3 Nbd7 O-O
  - +0.52: Nbd7 cxd5 cxd5 Nh4 Be6 Qb3 Qb6 Bd2 a6 Bd3
  - +0.58: Qc7 cxd5 Nxd5 Nxd5 cxd5 Bd2 Nc6 Rc1 Qd7 b4
- Fascia: 1824 partite; vince il Bianco 45.8%, patta 12.4%, vince il Nero 41.8%
- Mosse più giocate: e6 93.2%, Nbd7 2.6%, a6 1.2%, dxc4 1.2%, h6 1.0%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Il pedone in e6 difende l'alfiere in f5, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Il pedone in e6 difende l'alfiere in f5, che prima nessun pezzo proteggeva [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Quiet Variation, Schallopp Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nell'82,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1d3]], che compare nel 19,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f3h4]] [[f:9]], che lasciando f3 apre la strada alla donna in d1 [[f:10]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f5","chi":"","con":"p","da":"e6","pezzo":"b","stato":"scoperto"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"a8be27b4ff","pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":82.26633425843173,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"level":4,"percent":19.797755685454625,"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3h4"} [10] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3h4"}

## Posizione 87: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. g3 g6 5. Bg2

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

## Posizione 88: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. cxd5 cxd5 5. Nc3

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nc6 Bf4 a6 e3 Bg4 Be2 e6 O-O Bd6 Bxd6
  - +0.14: a6 Bf4 Nc6 e3 Bg4 Be2 e6 O-O Bd6 Bxd6
  - +0.17: e6 Bf4 Bd6 Bxd6 Qxd6 Rc1 Nc6 e3 Bd7 Bd3
  - +0.21: Bd7 a3 e6 Bf4 Qb6 Qc2 Bd6 Bxd6 Qxd6 e3
  - +0.29: Qb6 Ne5 Nc6 e3 e6 f4 Bd7 Bd3 Be7 Bd2
- Fascia: 4104 partite; vince il Bianco 46.5%, patta 14.6%, vince il Nero 38.8%
- Mosse più giocate: Nc6 73.4%, e6 11.4%, a6 5.6%, Bf5 4.8%, g6 3.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8c6]] compare nel 73,4% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c1f4]], compare nel 74,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":73.36744639376218,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":74.71823770491804,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 89: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3

- FEN: `rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.65: exd4 exd4 Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4
  - -0.26: Be6 Nf3 Nd7 Be2 Ngf6 dxe5 Ng4 Nd4 Ngxe5 f4
  - +0.13: Nf6 Bxc4 exd4 exd4 Bb4 Nf3 Qe7+ Ne5 O-O O-O
  - +0.15: Bb4 Bxc4 exd4 exd4 Nf6 Nf3 Qe7+ Ne5 O-O O-O
  - +0.29: Nd7 Bxc4 Ngf6 Nf3 exd4 exd4 Nb6 Bb3 Bb4 O-O
- Fascia: 74 partite; vince il Bianco 32.4%, patta 2.7%, vince il Nero 64.9%
- Mosse più giocate: exd4 90.5%, Be6 5.4%, Nd7 1.4%, e4 1.4%, Bb4 1.4%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c8e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e5d4]] compare nell'80,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e3d4]], compare nell'89,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e5d4"} [3] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"c8e6","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":80.67226890756302,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":4,"percent":89.58333333333334,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e3d4"}

## Posizione 90: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. dxe5

- FEN: `rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - 0.00: Qxd1+ Kxd1 Na6 e4 Be6 f4 O-O-O+ Ke2 Nb4 Nf3
  - +0.62: Nd7 f4 Qa5 e3 Nc5 Bxc4 b5 Ba2 b4 Nce2
  - +0.63: Qa5 e4 Bb4 Bd2 Qxe5 Nf3 Qe7 Bxc4 Bg4 O-O
  - +0.86: Qe7 Nf3 Be6 Ne4 Qd7 Bd2 Na6 Bc3 O-O-O e3
  - +1.06: Qc7 e4 Be6 f4 g6 Nf3 Na6 Ng5 Rd8 Bd2
- Fascia: 47 partite; vince il Bianco 42.6%, patta 10.6%, vince il Nero 46.8%
- Mosse più giocate: Qxd1+ 100.0%
- La tua mossa: **Qxd1+** (regola: migliore)
  - Base (mossa): Il Nero prende in d1 una donna con una sua donna (l'avversario può riprendere): da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d1 una donna con una sua donna (l'avversario può riprendere): da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b8d7]], che resta più indietro [[f:4]][[f:5]]. La mossa [[l:P:d8d1]] compare nel 100% delle partite tra giocatori da 2200 in su [[f:6]]. Per l'analisi la risposta è [[l:Q:e1d1]] [[f:7]], che prende la donna in d1 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d1"} [2] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d1"} [3] {"pos":"rnb1kbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BqKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d8d1"} [5] {"a":"d8d1","b":"b8d7","distacco":"sensibile","pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":100,"pos":"rnbqkbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d8d1"} [7] {"pos":"rnb1kbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BqKBNR w KQkq -","type":"migliore","uci":"e1d1"} [8] {"kind":"cattura","params":{"casa":"d1","conto":"uguale","pezzo":"k","preso":"q","riprende":"no"},"pos":"rnb1kbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BqKBNR w KQkq -","type":"effetto","uci":"e1d1"}

## Posizione 91: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.20: b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1 Qa5 Qc2
  - +0.31: Qb6 axb5 cxb5 b3 e6 bxc4 Bb4 Bd2 bxc4 Bxc4
  - +0.89: Qa5 Bd2 b4 Na2 e6 Bxc4 Nd7 Nc1 Ngf6 Qe2
  - +1.14: bxa4 Bxc4 Nf6 Nf3 e6 O-O Be7 Qxa4 O-O e4
  - +1.18: Qd7 Nf3 e6 Ne5 Qb7 Qf3 Bb4 Be2 Nf6 O-O
- Fascia: 99 partite; vince il Bianco 46.5%, patta 9.1%, vince il Nero 44.4%
- Mosse più giocate: b4 84.8%, Bd7 7.1%, Qb6 3.0%, bxa4 2.0%, a6 1.0%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca il cavallo in c3, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in b4 attacca il cavallo in c3, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:b5b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c3a2]], che compare nel 50,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c3e4]] [[f:7]], che mette al sicuro il cavallo [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b5b4"} [4] {"a":"b5b4","b":"d8b6","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":38.589211618257266,"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b5b4"} [6] {"level":4,"percent":50.67204301075269,"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3a2"} [7] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [8] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"}

## Posizione 92: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4

- FEN: `rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.16: b4 Nb1 Ba6 Qc2 Qxd4 Nf3 Qb6 Be3 Qc7 Nbd2
  - +0.51: a6 axb5 cxb5 Nxb5 axb5 Rxa8 Bb7 Ra1 e6 Ne2
  - +0.53: Qb6 Be3 Qb7 axb5 cxb5 g3 e6 Nf3 Nf6 Bg2
  - +0.57: Qa5 Bd2 b4 Na2 e6 Bxc4 Nf6 e5 Ne4 Nf3
  - +0.69: e5 axb5 exd4 Bxc4 Nf6 Nge2 Bc5 Na4 Bb4+ Bd2
- Fascia: 101 partite; vince il Bianco 41.6%, patta 7.9%, vince il Nero 50.5%
- Mosse più giocate: b4 69.3%, a6 9.9%, Qb6 7.9%, Bd7 5.0%, Nf6 4.0%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca il cavallo in c3, che vale più di un pedone [[f:1]]. Il cavallo è sotto tiro e il Bianco è obbligato a tenerne conto [[f:1]].
  - Approfondita: Invece di difendere, spingi avanti. Il pedone in b4 attacca il cavallo [[f:1]]. L'alternativa [[l:P:a7a6]] resta poco indietro [[f:2]][[f:3]]. Il Bianco può salvare il cavallo con [[l:Q:c3b1]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b5b4"} [3] {"a":"b5b4","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3b1"} [5] {"kind":"mette-in-salvo","params":{"a":"b1","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3b1"}

## Posizione 93: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.16: Nc6 e3 Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 Rc8 Nf3
  - +0.22: a6 e3 Nc6 Bd3 Bg4 Nge2 e6 O-O Bd6 Bxd6
  - +0.22: e6 e3 Bd6 Bg3 Nc6 Bd3 Bxg3 hxg3 h6 Nf3
- Fascia: 2535 partite; vince il Bianco 48.2%, patta 12.5%, vince il Nero 39.3%
- Mosse più giocate: Nc6 55.9%, a6 24.3%, e6 11.6%, Bf5 3.9%, g6 1.8%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 55,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e2e3]], compare nell'86,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":55.857988165680474,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":86.33846153846154,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 94: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Nf3

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nc6 Bf4 a6 e3 Bg4 Be2 e6 O-O Bd6 Bxd6
  - +0.14: a6 Bf4 Nc6 e3 Bg4 Be2 e6 O-O Bd6 Bxd6
  - +0.17: e6 Bf4 Bd6 Bxd6 Qxd6 Rc1 Nc6 e3 Bd7 Bd3
  - +0.21: Bd7 a3 e6 Bf4 Qb6 Qc2 Bd6 Bxd6 Qxd6 e3
  - +0.29: Qb6 Ne5 Nc6 e3 e6 f4 Bd7 Bd3 Be7 Bd2
- Fascia: 4104 partite; vince il Bianco 46.5%, patta 14.6%, vince il Nero 38.8%
- Mosse più giocate: Nc6 73.4%, e6 11.4%, a6 5.6%, Bf5 4.8%, g6 3.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8c6]] compare nel 73,4% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c1f4]], compare nel 74,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":73.36744639376218,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":74.71823770491804,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 95: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Bf4 Nf6 5. e3

- FEN: `rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.24: a6 Nc3 Nc6 Nf3 Bg4 h3 Bxf3 Qxf3 e6 Bd3
  - +0.25: Nc6 Nc3 Bf5 Qb3 Na5 Bb5+ Bd7 Qc2 Rc8 Bd3
  - +0.33: e6 Bd3 Bd6 Bg3 Nc6 Nc3 O-O Nf3 b6 Rc1
  - +0.42: Qb6 Nc3 Bg4 Bb5+ Nc6 Qb3 Bd7 Nf3 e6 O-O
  - +0.43: Bd7 Nc3 e6 Bd3 Be7 Nf3 O-O O-O Qb6 Qe2
- Fascia: 404 partite; vince il Bianco 54.0%, patta 11.4%, vince il Nero 34.7%
- Mosse più giocate: Nc6 63.4%, e6 15.6%, a6 7.2%, Bf5 4.7%, g6 4.5%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 controlla la casa b5: se l'alfiere in f1 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a6 controlla la casa b5: se l'alfiere in f1 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:a7a6]] si gioca nel 7,2% dei casi [[f:5]]. L'analisi risponde con [[l:Q:b1c3]] [[f:6]], che porta in gioco il cavallo [[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"f1","da":"a6","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":7.1782178217821775,"pos":"rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"pos":"rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 96: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3 c5 5. cxd5

- FEN: `rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd4 Qxd4 exd5 e4 dxe4 Qxd8+ Kxd8 Ng5 Be6 Nxe6+
  - +0.23: Nxd5 e4 Nxc3 bxc3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2
  - +0.34: exd5 Bg5 Be6 Bxf6 Qxf6 e4 dxe4 Nxe4 Qf4 Bb5+
  - +1.25: a6 dxe6 Bxe6 e4 cxd4 Nxd4 Nc6 Nxc6 Qxd1+ Kxd1
  - +1.32: Be7 dxe6 Bxe6 e4 cxd4 Nxd4 O-O Be3 Qb6 Nxe6
- Fascia: 1712 partite; vince il Bianco 45.8%, patta 13.7%, vince il Nero 40.5%
- Mosse più giocate: Nxd5 43.0%, exd5 37.1%, cxd4 19.6%, e5 0.1%, c4 0.1%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando c5, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando c5, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f6d5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c5d4]] compare nel 19,6% delle partite tra giocatori da 2200 in su [[f:6]]. Aspettati [[l:Q:d1d4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 67,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"f6d5","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":19.626168224299064,"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c5d4"} [7] {"level":5,"percent":67.55952380952381,"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"}

## Posizione 97: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.21: Be7 Qa4+ c6 Qxc4 b5 Qd3 Nbd7 O-O O-O a3
  - +0.24: Bb4+ Bd2 a5 Qc1 Bxd2+ Qxd2 c6 a4 b5 axb5
  - +0.27: a6 O-O Nc6 e3 Bd7 Qe2 b5 b3 cxb3 axb3
  - +0.28: c5 O-O Nc6 dxc5 Qxd1 Rxd1 Bxc5 Nbd2 c3 bxc3
  - +0.34: Nc6 Qa4 Bb4+ Bd2 Nd5 Bxb4 Nxb4 O-O Rb8 Na3
- Fascia: 3663 partite; vince il Bianco 43.1%, patta 12.3%, vince il Nero 44.6%
- Mosse più giocate: c5 31.2%, Bb4+ 21.7%, a6 12.3%, Nc6 11.7%, Bd7 7.4%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Questa mossa porta alla posizione chiamata «Catalan Opening: Open Defense, Classical Line» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f8e7]] compare nel 5,3% delle partite tra giocatori da 2200 in su [[f:7]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 73,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"openingId":"1c0c12f2fb","pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":5.268905268905269,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8e7"} [8] {"level":5,"percent":73.42657342657343,"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"}

## Posizione 98: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3

- FEN: `rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bd6 Bd3 O-O Ne5 Qb6 Nd2 Qxb2 Ng4 Ne8 Bxd6
  - +0.06: Qb6 Qc2 Bd6 Bxd6 Qxd6 Nbd2 Nbd7 c4 O-O Be2
  - +0.08: Be7 Bd3 Nh5 dxc5 Bxc5 Bg5 Be7 Bxe7 Qxe7 O-O
  - +0.10: Nc6 Nbd2 Bd6 Bg3 O-O Bd3 b6 e4 Be7 e5
  - +0.11: Bd7 Nbd2 Qb6 Qc2 Bd6 Bxd6 Qxd6 Bd3 Nc6 dxc5
- Fascia: 3748 partite; vince il Bianco 44.8%, patta 10.6%, vince il Nero 44.6%
- Mosse più giocate: Nc6 60.6%, Bd6 24.2%, Qb6 5.8%, cxd4 2.3%, Be7 2.0%
- La tua mossa: **Bd6** (regola: migliore)
  - Base (mossa): L'alfiere esce in d6 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d6 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f8d6]] si vede nel 12,1% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f4g3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 39,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1b5]] [[f:9]], che dà scacco al re [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"d8b6","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":12.105784469096672,"pos":"rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"f8d6"} [8] {"level":4,"percent":39.35565382185723,"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f4g3"} [9] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 99: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2 h6 5. O-O

- FEN: `rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - -0.10: c6 c4 e6 Nfd2 Be7 Nc3 O-O e4 dxe4 Ndxe4
  - -0.09: e6 c4 c6 Nc3 Be7 Nd2 O-O e4 dxe4 Ndxe4
  - +0.17: Bh7 c4 c6 cxd5 cxd5 Nc3 e6 Bf4 Nc6 Nb5
  - +0.30: Nbd7 c4 c6 cxd5 cxd5 Nc3 e6 Qb3 Qb6 Qxb6
  - +0.38: a5 c4 e6 Qb3 Ra6 Bf4 Rb6 Qa4+ Nc6 Ne5
- Fascia: 215 partite; vince il Bianco 44.2%, patta 16.3%, vince il Nero 39.5%
- Mosse più giocate: e6 80.5%, c6 13.5%, Nbd7 3.3%, Qc8 0.9%, g5 0.9%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:c7c6]] si vede nel 13,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:c2c4]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 70,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f1e1]] [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"c7c6"} [2] {"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"c7c6"} [4] {"a":"c7c6","b":"e7e6","distacco":"minimo","pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":13.488372093023257,"pos":"rn1qkb1r/ppp1ppp1/5n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 b kq -","type":"frequenza","uci":"c7c6"} [6] {"level":5,"percent":70.37037037037037,"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c2c4"} [7] {"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 100: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3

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

## Posizione 101: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2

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

## Posizione 102: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. Nf3 Nc6 5. c3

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

## Posizione 103: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5 e6 5. b4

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

## Posizione 104: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5 Na6 5. e3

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

## Posizione 105: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. e3 Bb4 5. Bd3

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

## Posizione 106: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6

- FEN: `rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.14: Bxf6 Qxf6 e3 Nd7 Be2 Qd8 O-O Be7 Rc1 O-O
  - 0.00: Bh4 dxc4 e4 g5 Bg3 b5 Be2 Bb7 h4 g4
  - -0.23: Bd2 dxc4 a4 c5 e3 Nc6 Bxc4 cxd4 exd4 Nxd4
- Fascia: 934 partite; vince il Bianco 47.4%, patta 7.6%, vince il Nero 45.0%
- Mosse più giocate: Bh4 58.9%, Bxf6 39.3%, Bf4 1.3%, Bd2 0.4%, e3 0.1%
- Avversario: **Bh4** (58.9%, 550 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Semi-Slav Defense: Anti-Moscow Gambit» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Semi-Slav Defense: Anti-Moscow Gambit» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g5f6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g5h4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 58,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:d5c4]], che compare nel 60,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8e7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5h4"} [2] {"openingId":"1e897279b5","pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f6"} [5] {"a":"g5f6","b":"g5h4","distacco":"minimo","pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":58.886509635974306,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"level":5,"percent":60.798548094373864,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [8] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [9] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"}
- Avversario: **Bxf6** (39.3%, 367 partite, solida)
  - Base (mossa): L'alfiere prende il cavallo in f6 e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: L'alfiere prende il cavallo in f6 e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g5h4]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:g5f6]] si vede nel 39,3% delle partite [[f:5]]. Aspettati [[l:Q:d8f6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 98,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5f6"} [2] {"pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f6"} [4] {"a":"g5f6","b":"g5h4","distacco":"minimo","pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":39.29336188436831,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"frequenza","uci":"g5f6"} [6] {"level":5,"percent":98.36512261580381,"pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8f6"} [7] {"pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8f6"}

## Posizione 107: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Bd6

- FEN: `rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.27: Bd3 dxc4 Bxc4 b5 Bd3 Nbd7 Qc2 Bb7 e4 e5
  - +0.24: Qc2 Nbd7 Be2 O-O O-O dxc4 Bxc4 a6 a4 c5
  - +0.23: Be2 Nbd7 Qc2 dxc4 Bxc4 O-O O-O a6 a4 c5
  - +0.18: b3 Nbd7 Qc2 O-O Be2 b6 O-O Bb7 Bb2 Re8
  - +0.10: h3 Nbd7 Bd3 O-O O-O dxc4 Bxc4 b5 Bd3 b4
- Fascia: 1288 partite; vince il Bianco 51.5%, patta 9.8%, vince il Nero 38.7%
- Mosse più giocate: Bd3 49.4%, Qc2 20.7%, Be2 12.0%, b3 7.2%, c5 2.5%
- Avversario: **Bd3** (49.4%, 636 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da d3 controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da d3 controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1c2]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1d3]] compare nel 49,4% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 44,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d5c4]] [[f:9]], che prende il pedone in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"a":"f1d3","b":"d1c2","distacco":"minimo","pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":49.378881987577635,"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":5,"percent":44.677661169415295,"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d5c4"} [10] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d5c4"}

## Posizione 108: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. cxd5 exd5

- FEN: `rnbqkb1r/pp3ppp/2p2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.05: Qc2 g6 Bg5 Be7 e3 Bf5 Bd3 Bxd3 Qxd3 O-O
  - +0.02: Bf4 Bf5 e3 Nbd7 Bd3 Bxd3 Qxd3 Bb4 O-O O-O
  - 0.00: Qb3 Qb6 Qc2 g6 e4 dxe4 Bg5 Be7 Bxf6 Bxf6
- Fascia: 2474 partite; vince il Bianco 46.8%, patta 11.8%, vince il Nero 41.4%
- Mosse più giocate: Bg5 63.3%, Bf4 14.5%, Qc2 11.3%, g3 6.0%, e3 3.5%
- Fine della linea: copertura

## Posizione 109: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6

- FEN: `rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: Nh4 Bg6 Nxg6 hxg6 Qb3 Qb6 Be2 Nbd7 O-O Qxb3
  - +0.06: Bd3 Bg6 Ne5 Bxd3 Qxd3 Be7 O-O O-O b3 Nbd7
  - +0.06: Qb3 Qb6 Nh4 Be4 Bd2 Qxb3 axb3 Bc2 c5 Bxb3
  - +0.03: Be2 h6 O-O Be7 Bd3 Bxd3 Qxd3 O-O b3 Nbd7
  - 0.00: h3 Nbd7 Bd3 Bg6 O-O Bb4 Bxg6 hxg6 Qb3 a5
- Fascia: 2033 partite; vince il Bianco 45.5%, patta 12.2%, vince il Nero 42.2%
- Mosse più giocate: Nh4 38.9%, Bd3 25.6%, Qb3 14.0%, Be2 8.8%, cxd5 4.5%
- Avversario: **Nh4** (38.9%, 791 partite, solida)
  - Base (mossa): Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1d3]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:f3h4]] si vede nel 10,3% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f5g6]], compare nel 55,5% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3h4"} [2] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP3N/2N1P3/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3h4"} [4] {"a":"f3h4","b":"f1d3","distacco":"minimo","pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":10.334087127192047,"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f3h4"} [6] {"level":4,"percent":55.532617671345996,"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP3N/2N1P3/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [7] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP3N/2N1P3/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f5g6"}

## Posizione 110: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. g3 g6 5. Bg2 Bg7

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

## Posizione 111: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. cxd5 cxd5 5. Nc3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.20: Bf4 Bf5 e3 e6 Bb5 Nd7 O-O Be7 h3 O-O
  - +0.08: e3 e6 Bd3 Bd6 O-O O-O h3 e5 dxe5 Nxe5
  - +0.06: Bd2 e6 e3 Bd6 Bd3 O-O O-O b6 Qe2 h6
  - 0.00: h3 Ne4 e3 a6 Be2 Bf5 Nh4 Bd7 Nf3
  - 0.00: Ne5 e6 a3 Be7 Bf4 Nh5 Bd2 Nf6
- Fascia: 3904 partite; vince il Bianco 44.9%, patta 15.4%, vince il Nero 39.6%
- Mosse più giocate: Bf4 74.7%, Bg5 9.9%, g3 5.3%, e3 4.2%, a3 2.2%
- Avversario: **Bf4** (74.7%, 2917 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1f4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 74,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:a7a6]], compare nel 36,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"e2e3","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":74.71823770491804,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":5,"percent":36.15975422427035,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [9] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 112: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4

- FEN: `rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.50: exd4 Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5
  - -0.90: Qxd4 Qxd4 exd4 Be6 Nf3 Na6 Be3 Nf6 Ng5 Bd5
  - -2.27: Bxc4 dxc3 Bxf7+ Ke7 Qb3 c2 Bd2 Nf6 Nf3 Ne4
  - -2.96: Nb1 d3 g3 Na6 Bg2 Bb4+ Bd2 Qf6 Nc3 Nc5
  - -3.21: Na2 d3 b3 Na6 bxc4 Bb4+ Nxb4 Nxb4 f3 Nc2+
- Fascia: 67 partite; vince il Bianco 32.8%, patta 3.0%, vince il Nero 64.2%
- Mosse più giocate: exd4 97.0%, Bxc4 3.0%
- Avversario: **exd4** (97.0%, 65 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1d4]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,6% delle partite [[f:7]]. Aspettati [[l:Q:c8e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 73,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e3d4"} [6] {"a":"e3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.58333333333334,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"level":4,"percent":73.54988399071925,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [9] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8e6"}

## Posizione 113: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. dxe5 Qxd1+

- FEN: `rnb1kbnr/pp3ppp/2p5/4P3/P1p5/2N5/1P2PPPP/R1BqKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - 0.00: Kxd1 Be6 e4 f6 f4 fxe5 f5 Bf7 Nf3 Nd7
  - -0.07: Nxd1 Bb4+ Bd2 Bxd2+ Kxd2 Nd7 Nf3 Nc5 Nd4 Be6
- Fascia: 47 partite; vince il Bianco 42.6%, patta 10.6%, vince il Nero 46.8%
- Mosse più giocate: Kxd1 63.8%, Nxd1 36.2%
- Fine della linea: dati-insufficienti

## Posizione 114: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4 b4

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.23: Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1 Qa5 Qc2 Nf6
  - 0.00: Nb1 Ba6 Nd2 c3 bxc3 bxc3 Ne4 Bxf1 Kxf1 Nf6
  - -0.17: Na2 e6 Bxc4 Nf6 Nf3 Bb7 Bd2 a5 Nc1 Be7
  - -0.28: Nce2 c5 Bd2 Nf6 Nf3 e6 Nf4 cxd4 Bxc4 dxe3
  - -2.47: Bxc4 bxc3 bxc3 Qa5 Ne2 Ba6 Bxa6 Qxa6 O-O Nf6
- Fascia: 84 partite; vince il Bianco 45.2%, patta 9.5%, vince il Nero 45.2%
- Mosse più giocate: Ne4 57.1%, Na2 26.2%, Nb1 16.7%
- Avversario: **Ne4** (57.1%, 48 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in b4: in e4 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in b4: in e4 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c3b1]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 57,1% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d8d5]] [[f:7]], che attacca il cavallo in e4 [[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"} [3] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [5] {"a":"c3e4","b":"c3b1","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":57.14285714285714,"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [7] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [8] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d5"}
- Avversario: **Na2** (26.2%, 22 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in b4: in a2 è al sicuro, e da lì attacca il pedone in b4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in b4: in a2 è al sicuro, e da lì attacca il pedone in b4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c3e4]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. La mossa [[l:P:c3a2]] compare nel 26,2% delle partite tra giocatori da 2200 in su [[f:6]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a2","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [2] {"kind":"attacca","params":{"casa":"b4","con":"n","da":"a2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [3] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [5] {"a":"c3e4","b":"c3a2","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":26.190476190476193,"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c3a2"} [7] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 115: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.09: Nb1 Ba6 Qc2 Qxd4 Nf3 Qd7 Nbd2 c3 bxc3 Bxf1
  - 0.00: Na2 Nf6 e5 Nd5 Bxc4 a5 Nf3 e6 Bg5 Qb6
  - 0.00: Nce2 Ba6 Nf3 e6 Bf4 Nf6 Ng3 Be7 Rc1 c3
  - -1.85: Bxc4 bxc3 bxc3 Nf6 Qc2 e6 Nf3 Ba6 Bxa6 Nxa6
  - -1.98: Qf3 bxc3 Bxc4 e6 bxc3 Qa5 Ne2 Ba6 Bxa6 Qxa6
- Fascia: 70 partite; vince il Bianco 41.4%, patta 8.6%, vince il Nero 50.0%
- Mosse più giocate: Na2 72.9%, Nb1 21.4%, Nce2 5.7%
- Avversario: **Na2** (72.9%, 51 partite, solida)
  - Base (mossa): Il cavallo bianco si ritrova in a2, al riparo dal pedone, e a sua volta attacca il pedone in b4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:g8f6]] [[f:3]][[f:4]].
  - Approfondita: Il cavallo scappa sul bordo, ma non si limita a fuggire [[f:1]]. Da a2 punta il pedone in b4, che non ha difensori [[f:2]]. La tua mossa è [[l:Q:g8f6]]: esce un cavallo e attacca il pedone in e4 [[f:3]][[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:c3b1]], appena davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a2","attaccante":"b4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [2] {"kind":"attacca","params":{"casa":"b4","con":"n","da":"a2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3a2"} [3] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [5] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3b1"} [6] {"a":"c3b1","b":"c3a2","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/2N5/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 116: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: e3 Bf5 Qb3 Na5 Bb5+ Bd7 Qc2 e6 Bd3 Nc6
  - +0.13: Nf3 Bf5 e3 e6 Be2 Ne4 Qb3 Qb6 Qxb6 axb6
  - +0.11: Rc1 Bf5 e3 Rc8 Nf3 e6 Be2 Bd6 Bxd6 Qxd6
  - 0.00: a3 Bf5 Nf3 e6 Qb3 a6 e3 Be7 Qxb7 Na5
- Fascia: 1625 partite; vince il Bianco 45.5%, patta 12.8%, vince il Nero 41.7%
- Mosse più giocate: e3 86.3%, Nf3 11.1%, Rc1 1.4%, a3 0.4%, Nb5 0.3%
- Avversario: **e3** (86.3%, 1403 partite, solida)
  - Base (mossa): Il pedone in e3 difende il pedone in d4, che il cavallo in c6 attacca [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in e3 difende il pedone in d4, che il cavallo in c6 attacca [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e2e3]] compare nell'86,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 41,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c8f5]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":86.33846153846154,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":5,"percent":41.615226337448554,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"} [9] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"}

## Posizione 117: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Nf3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.20: Bf4 Bf5 e3 e6 Bb5 Nd7 O-O Be7 h3 O-O
  - +0.08: e3 e6 Bd3 Bd6 O-O O-O h3 e5 dxe5 Nxe5
  - +0.06: Bd2 e6 e3 Bd6 Bd3 O-O O-O b6 Qe2 h6
  - 0.00: h3 Ne4 e3 a6 Be2 Bf5 Nh4 Bd7 Nf3
  - 0.00: Ne5 e6 a3 Be7 Bf4 Nh5 Bd2 Nf6
- Fascia: 3904 partite; vince il Bianco 44.9%, patta 15.4%, vince il Nero 39.6%
- Mosse più giocate: Bf4 74.7%, Bg5 9.9%, g3 5.3%, e3 4.2%, a3 2.2%
- Avversario: **Bf4** (74.7%, 2917 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1f4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 74,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:a7a6]], compare nel 36,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"e2e3","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":74.71823770491804,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":5,"percent":36.15975422427035,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [9] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 118: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Bf4 Nf6 5. e3 a6

- FEN: `rnbqkb1r/1p2pppp/p4n2/3p4/3P1B2/4P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.27: Nc3 Nc6 Be2 Bf5 Nf3 e6 Qb3 Nh5 Bg5 Qc7
  - +0.25: Nf3 Nc6 Bd3 Bg4 Nbd2 e6 Rc1 Bd6 Bxd6 Qxd6
  - +0.25: Bd3 Nc6 Nf3 Bg4 Nbd2 e6 Rc1 Bd6 Bxd6 Qxd6
  - +0.22: Be2 Nc6 Nc3 Bf5 Nf3 e6 Qb3 Nh5 Bg5 Qc7
  - +0.21: Nd2 Nc6 Bd3 Nb4 Bb1 Bg4 Ngf3 e6 O-O Nc6
- Fascia: 30 partite; vince il Bianco 50.0%, patta 10.0%, vince il Nero 40.0%
- Mosse più giocate: Nc3 80.0%, Bd3 20.0%
- Fine della linea: dati-insufficienti

## Posizione 119: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3 c5 5. cxd5 cxd4

- FEN: `rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Qxd4 exd5 e4 dxe4 Qxd8+ Kxd8 Ng5 Be6 Nxe6+ fxe6
  - +0.02: Qa4+ Bd7 Qxd4 exd5 Nxd5 Qa5+ Nc3 Nc6 Qd1 Ne4
  - +0.01: Nxd4 Nxd5 Bd2 Be7 e3 O-O Be2 e5 Nf3 Nc6
  - -1.71: Nb1 Qa5+ Bd2 Qxd5 Qa4+ Nc6 e3 dxe3 Bxe3 Bb4+
  - -1.73: dxe6 dxc3 exf7+ Ke7 Qc2 Qd5 bxc3 Nc6 Ng5 Bf5
- Fascia: 336 partite; vince il Bianco 38.4%, patta 12.5%, vince il Nero 49.1%
- Mosse più giocate: Qxd4 67.6%, Nxd4 19.3%, Qa4+ 11.6%, dxe6 1.5%
- Avversario: **Qxd4** (67.6%, 227 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna difende il pedone in d5, che la donna in d8 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna difende il pedone in d5, che la donna in d8 attacca [[f:1]][[f:2]]. La donna in d4 tiene d'occhio le case e4 ed e5 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1a4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d1d4]] compare nel 67,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e6d5]], compare nell'87,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d5","chi":"q","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"d4","pezzo":"q"},"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [6] {"a":"d1d4","b":"d1a4","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":67.55952380952381,"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3p4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":5,"percent":87.87878787878788,"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [9] {"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 120: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2 Be7

- FEN: `rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: Qa4+ c6 Qxc4 b5 Qc2 O-O Nbd2 Bb7 Nb3 Nbd7
  - +0.17: O-O O-O Qc2 a6 a4 Bd7 Qxc4 Bc6 Bg5 Nbd7
  - +0.11: Nc3 O-O Ne5 c5 dxc5 Qxd1+ Nxd1 Bxc5 O-O Nc6
  - 0.00: Ne5 c5 Na3 Qxd4 Qa4+ Bd7 Nxd7 Qxd7 Qxd7+ Nbxd7
  - -0.06: Na3 Bb4+ Bd2 Bxa3 bxa3 O-O O-O b5 a4 a6
- Fascia: 429 partite; vince il Bianco 47.6%, patta 12.4%, vince il Nero 40.1%
- Mosse più giocate: O-O 73.4%, Qa4+ 10.7%, Ne5 7.5%, Qc2 4.2%, Nbd2 1.9%
- Avversario: **O-O** (73.4%, 315 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:d1a4]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 73,4% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 76,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","type":"migliore","uci":"d1a4"} [4] {"a":"d1a4","b":"e1g1","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":73.42657342657343,"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":76.82539682539684,"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 121: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3 Bd6

- FEN: `rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.02: Bb5+ Nc6 Bxc6+ bxc6 Bxd6 Qxd6 Qa4 O-O O-O cxd4
  - 0.00: Nbd2 O-O Bg3 Qc7 Be2 Bxg3 hxg3 Nbd7 c4 cxd4
  - 0.00: Bg3 O-O Nbd2 Qc7 Be2 Bxg3 hxg3 Nbd7 c4 cxd4
  - 0.00: Bd3 O-O dxc5 Bxc5 O-O Nc6 Nbd2 Bd6 Bg3 Bxg3
  - 0.00: dxc5 Bxc5 Bd3 Nc6 O-O O-O Nbd2 Bd6 Bg3 Bxg3
- Fascia: 947 partite; vince il Bianco 41.2%, patta 9.3%, vince il Nero 49.5%
- Mosse più giocate: Bg3 43.1%, Ne5 20.1%, Bxd6 15.7%, Nbd2 6.7%, Bg5 5.7%
- Avversario: **Bg3** (43.1%, 408 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. La prima scelta dell'analisi è [[l:P:f1b5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:2]][[f:3]]. [[l:P:f4g3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 43,1% delle partite [[f:4]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:d8c7]]: la trovi nel 40,9% delle partite [[f:5]]. L'analisi risponde con [[l:Q:e8g8]] [[f:6]], che arrocca [[f:7]].
  - Fatti: [1] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","type":"migliore","uci":"f1b5"} [3] {"a":"f1b5","b":"f4g3","distacco":"minimo","pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","secondo":false,"type":"confronto"} [4] {"level":5,"percent":43.083421330517425,"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f4g3"} [5] {"level":5,"percent":40.903686087990486,"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8c7"} [6] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [7] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 122: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2 h6 5. O-O c6

- FEN: `rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.02: Re1 e6 c4 Nbd7 Nfd2 Be7 Nc3 O-O e4 dxe4
  - +0.01: c4 e6 Nc3 Nbd7 Qb3 Qb6 c5 Qxb3 axb3 a6
  - 0.00: Nfd2 e6 c4 Be7 Nc3 Nbd7 Qb3 Qb6 c5 Qxb3
- Fascia: 324 partite; vince il Bianco 44.8%, patta 13.9%, vince il Nero 41.4%
- Mosse più giocate: c4 70.4%, b3 9.6%, Nbd2 6.8%, c3 2.8%, Bf4 2.5%
- Avversario: **c4** (70.4%, 228 partite, solida)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Il pedone, in c4, è indifeso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:f1e1]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c2c4]] compare nel 70,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e7e6]], compare nel 93,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"statico"} [4] {"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [6] {"a":"f1e1","b":"c2c4","distacco":"minimo","pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":70.37037037037037,"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/3P4/5NP1/PPP1PPBP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c2c4"} [8] {"level":5,"percent":93.86503067484662,"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e7e6"}

## Posizione 123: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4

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

## Posizione 124: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 g6 h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5
  - -0.08: Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 e6 Ngf3 Bd7
  - -0.28: Be2 Bf5 dxc5 Bxc2 cxb6 e5 Bg3 axb6 Nf3 Nd7
- Fascia: 179 partite; vince il Bianco 45.3%, patta 7.3%, vince il Nero 47.5%
- Mosse più giocate: Nd2 50.3%, Nf3 41.9%, dxc5 1.7%, Bd3 1.7%, h3 1.7%
- Fine della linea: copertura

## Posizione 125: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. Nf3 Nc6 5. c3 Qb6

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Qc2 Nh5 Be5 f6 dxc5 Qxc5 Bd4 Qa5 b4 Qc7
  - -0.05: Qc1 cxd4 cxd4 Nh5 Nc3 Nxf4 exf4 e6 Bb5 Bd6
  - -0.15: b3 cxd4 exd4 Bf5 Bd3 Bxd3 Qxd3 e6 Nbd2 Nh5
- Fascia: 2992 partite; vince il Bianco 41.5%, patta 10.4%, vince il Nero 48.1%
- Mosse più giocate: Qb3 44.6%, Qc2 31.4%, Qc1 11.1%, b3 10.1%, Na3 1.7%
- Fine della linea: copertura

## Posizione 126: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5 e6 5. b4 a5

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

## Posizione 127: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5 Na6 5. e3 Be7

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

## Posizione 128: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. e3 Bb4 5. Bd3 c5

- FEN: `rnbqk2r/pp3ppp/4pn2/2pp4/1b1P1B2/2NBP3/PPP2PPP/R2QK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.35: dxc5 Nbd7 Ne2 Bxc5 h3 a6 e4 d4 Nb1 e5
  - -0.58: Bg5 c4 Bxf6 Qxf6 Be2 Nc6 Qd2 Bd7 a3 Ba5
  - -0.59: Bb5+ Bd7 Bxd7+ Nbxd7 Ne2 Qb6 Qd3 Nh5 dxc5 Bxc5
  - -0.62: Kf1 Bxc3 bxc3 Nc6 Qe1 O-O h4 h6 f3 Re8
  - -0.64: h4 Nc6 Bb5 O-O Ne2 Nh5 Bh2 Qxh4 Bxc6 bxc6
- Fascia: 147 partite; vince il Bianco 38.1%, patta 7.5%, vince il Nero 54.4%
- Mosse più giocate: dxc5 83.0%, a3 12.2%, Nf3 2.7%, Qf3 0.7%, Bb5+ 0.7%
- Fine della linea: copertura

## Posizione 129: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4

- FEN: `rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.25: Be7 e3 O-O Rc1 Nbd7 Bd3 dxc4 Bxc4 Nd5 Bxe7
  - +0.28: dxc4 e4 g5 Bg3 b5 Be2 Bb7 O-O Nbd7 Ne5
  - +0.35: Nbd7 e3 Be7 Bd3 O-O O-O dxc4 Bxc4 b6 Qe2
  - +0.35: g5 Bg3 Ne4 e3 Nxg3 hxg3 Nd7 Bd3 g4 Nd2
  - +0.38: a6 e3 Nbd7 Be2 Be7 a4 O-O O-O b6 a5
- Fascia: 551 partite; vince il Bianco 47.2%, patta 6.7%, vince il Nero 46.1%
- Mosse più giocate: dxc4 60.8%, Be7 18.5%, g5 8.9%, Nbd7 6.4%, Bb4 3.4%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d5c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:f8e7]] si vede nel 18,5% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 94,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"d5c4","distacco":"minimo","pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":18.51179673321234,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"frequenza","uci":"f8e7"} [7] {"level":5,"percent":94.57364341085271,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 130: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6

- FEN: `rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.18: Qxf6 e3 Nd7 Be2 Be7 O-O O-O Qd2 g6 Rad1
  - +0.55: gxf6 e3 Nd7 Rc1 f5 Qc2 Bd6 Bd3 dxc4 Bxc4
  - +2.80: Qb6 Be5 Qxb2 Rc1 dxc4 Nd2 b5 g3 Nd7 Bg2
  - +4.11: Qa5 Be5 Nd7 e3 Bb4 Qc1 Nxe5 Nxe5 O-O Be2
  - +4.45: Qc7 Be5 Qa5 e3 Nd7 Bg3 Bb4 Qc1 b6 cxd5
- Fascia: 367 partite; vince il Bianco 48.5%, patta 8.7%, vince il Nero 42.8%
- Mosse più giocate: Qxf6 98.4%, gxf6 1.6%
- La tua mossa: **Qxf6** (regola: migliore)
  - Base (mossa): Il Nero prende in f6 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Moscow Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in f6 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Moscow Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:g7f6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d8f6]] compare nel 98,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e2e3]], compare nel 77,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8f6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f6","pezzo":"q"},"pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8f6"} [3] {"openingId":"b6fb8712e0","pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"nome"} [4] {"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8f6"} [6] {"a":"d8f6","b":"g7f6","distacco":"piccolo","pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":98.36512261580381,"pos":"rnbqkb1r/pp3pp1/2p1pB1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8f6"} [8] {"level":5,"percent":77.3224043715847,"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 131: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Bd6 6. Bd3

- FEN: `rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.15: dxc4 Bxc4 b5 Bd3 Nbd7 Qc2 O-O O-O Bb7 a3
  - +0.25: O-O O-O Nbd7 e4 dxc4 Bxc4 e5 Be3 exd4 Bxd4
  - +0.44: Nbd7 e4 dxe4 Nxe4 Nxe4 Bxe4 O-O O-O e5 Nxe5
  - +0.51: c5 cxd5 exd5 dxc5 Bxc5 b3 Nc6 O-O O-O h3
- Fascia: 667 partite; vince il Bianco 55.8%, patta 9.1%, vince il Nero 35.1%
- Mosse più giocate: O-O 44.7%, Nbd7 35.8%, dxc4 14.4%, h6 2.2%, b6 1.2%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e8g8]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:d5c4]] si vede nel 14,4% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d3c4]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d5c4"} [4] {"a":"d5c4","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":14.3928035982009,"pos":"rnbqk2r/pp3ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"d5c4"} [6] {"level":5,"percent":100,"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d3c4"} [7] {"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d3c4"}

## Posizione 132: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6 6. Nh4

- FEN: `rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP3N/2N1P3/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.20: Bg6 Nxg6 hxg6 a3 Nbd7 g3 Be7 Be2 Qc7 cxd5
  - +0.29: Be4 f3 Bg6 Nxg6 hxg6 Qb3 Qb6 Bd2 Nbd7 Kf2
  - +0.47: Be7 Nxf5 exf5 h3 h5 Be2 Qd7 Bd2 h4 Rc1
- Fascia: 791 partite; vince il Bianco 47.5%, patta 12.9%, vince il Nero 39.6%
- Mosse più giocate: Bg6 49.1%, Bg4 25.5%, Be4 22.8%, Bb4 0.9%, Ne4 0.5%
- La tua mossa: **Bg6** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f5e4]], che però è quasi allo stesso livello [[f:2]][[f:3]]. [[l:P:f5g6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 49,1% delle partite [[f:4]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:h4g6]], che compare nel 49% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:c1d2]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"pos":"rn1qkb1r/pp3ppp/2p1pnb1/3p4/2PP3N/2N1P3/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP3N/2N1P3/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f5g6"} [3] {"a":"f5g6","b":"f5e4","distacco":"minimo","pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP3N/2N1P3/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":49.05183312262958,"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2PP3N/2N1P3/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [5] {"level":5,"percent":48.97959183673469,"pos":"rn1qkb1r/pp3ppp/2p1pnb1/3p4/2PP3N/2N1P3/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"h4g6"} [6] {"pos":"rn1qkb1r/pp3ppp/2p1pnb1/3p4/2PP3N/2N1P3/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1d2"} [7] {"kind":"sviluppa","params":{"a":"d2","da":"c1","pezzo":"b"},"pos":"rn1qkb1r/pp3ppp/2p1pnb1/3p4/2PP3N/2N1P3/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1d2"}

## Posizione 133: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. g3 g6 5. Bg2 Bg7 6. O-O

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

## Posizione 134: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. cxd5 cxd5 5. Nc3 Nc6 6. Bf4

- FEN: `r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: a6 e3 Bg4 h3 Bxf3 Qxf3 e6 Bd3 Nb4 Bb1
  - +0.21: Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 Rc8 e3 Nh5 Be5
  - +0.25: e6 e3 Bd6 Bg3 Bxg3 hxg3 Bd7 Bd3 Rc8 a3
- Fascia: 3255 partite; vince il Bianco 46.7%, patta 16.4%, vince il Nero 36.9%
- Mosse più giocate: a6 36.2%, Bf5 34.5%, e6 15.3%, Qb6 5.7%, Bg4 3.4%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c8f5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 36,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 66,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d1b3]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"c8f5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":36.15975422427035,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"level":5,"percent":66.43706950532248,"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1b3"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1b3"}

## Posizione 135: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4

- FEN: `rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.54: Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6
  - +0.04: Qe7+ Be2 Bg4 Be3 Bxe2 Qxe2 Nf6 Nf3 g6 O-O
  - +0.18: Bb4 Bxc4 Nf6 Nf3 Qe7+ Ne5 O-O O-O Be6 Re1
  - +0.20: Nf6 Bxc4 Bb4 Nf3 Qe7+ Ne5 O-O O-O Nbd7 Re1
  - +0.26: Bd6 Bxc4 Nf6 Nf3 O-O O-O Bf5 h3 Nbd7 Nh4
- Fascia: 65 partite; vince il Bianco 33.8%, patta 3.1%, vince il Nero 63.1%
- Mosse più giocate: Be6 95.4%, c5 1.5%, Bb4 1.5%, Nf6 1.5%
- La tua mossa: **Be6** (regola: migliore)
  - Base (mossa): Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa dell'alfiere in e6 [[f:1]]. Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa dell'alfiere in e6 [[f:1]]. Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8e7]], che resta più indietro [[f:5]][[f:6]]. [[l:P:c8e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 73,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nell'89,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"b","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [2] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8e6"} [6] {"a":"c8e6","b":"d8e7","distacco":"sensibile","pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":73.54988399071925,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"level":4,"percent":89.58990536277602,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 136: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4 b4 6. Ne4

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.35: Qd5 Nd2 c3 bxc3 bxc3 Nb1 Qa5 Qc2 Na6 Qxc3
  - +0.76: Nf6 Nxf6+ exf6 Bxc4 Bd6 Nf3 O-O O-O Re8 Qc2
  - +1.01: a5 Bxc4 Nf6 Qb3 e6 Nxf6+ Qxf6 Nf3 Bd6 O-O
  - +1.03: e6 Bxc4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 a5 Be7 Ne5
  - +1.08: Nd7 Bxc4 e6 Nf3 Ngf6 Nxf6+ Nxf6 Qe2 Be7 e4
- Fascia: 48 partite; vince il Bianco 45.8%, patta 14.6%, vince il Nero 39.6%
- Mosse più giocate: Qd5 75.0%, Bf5 8.3%, Ba6 6.3%, Nf6 6.3%, e5 2.1%
- La tua mossa: **Qd5** (regola: migliore)
  - Base (mossa): Con questa mossa la donna in d5 attacca il cavallo in e4, che nessun pezzo protegge, e difende il pedone in c4, che l'alfiere in f1 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa la donna in d5 attacca il cavallo in e4, che nessun pezzo protegge, e difende il pedone in c4, che l'alfiere in f1 attacca [[f:1]][[f:2]]. La donna occupa d5 al centro e controlla la casa e5 [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:g8f6]], resta poco indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d8d5]] si gioca nel 75% dei casi [[f:8]]. Per l'analisi la risposta è [[l:Q:e4d2]] [[f:9]], che mette al sicuro il cavallo [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [2] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"q","da":"d5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [3] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"q"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [4] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"d5","pezzo":"q"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [5] {"pos":"rnb1kbnr/p3pppp/2p5/3q4/PppPN3/4P3/1P3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [7] {"a":"d8d5","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":75,"pos":"rnbqkbnr/p3pppp/2p5/8/PppPN3/4P3/1P3PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d8d5"} [9] {"pos":"rnb1kbnr/p3pppp/2p5/3q4/PppPN3/4P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4d2"} [10] {"kind":"mette-in-salvo","params":{"a":"d2","attaccante":"d5","con":"q","da":"e4","pezzo":"n"},"pos":"rnb1kbnr/p3pppp/2p5/3q4/PppPN3/4P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4d2"}

## Posizione 137: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4 b4 6. Na2

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.04: e6 Bxc4 Nf6 b3 Nbd7 Bb2 Bd6 Nf3 O-O O-O
  - +0.09: a5 Bxc4 Nd7 Nf3 Bb7 O-O e6 b3 Ngf6 Bb2
  - +0.13: e5 Bxc4 Nd7 Nf3 e4 Nd2 Qg5 Nxe4 Qxg2 Ng3
  - +0.39: Qb6 a5 Qxa5 Bd2 e6 Nxb4 Qb5 Nc2 Nf6 Nf3
  - +0.44: Nf6 Nxb4 e5 Nc2 e4 Bxc4 Qa5+ Bd2 Qg5 Bf1
- Fascia: 22 partite; vince il Bianco 45.5%, patta 4.5%, vince il Nero 50.0%
- Mosse più giocate: e6 68.2%, b3 22.7%, a5 9.1%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a7a5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:e7e6]] si gioca nel 68,2% dei casi [[f:6]]. Per l'analisi la risposta è [[l:Q:f1c4]] [[f:7]], che prende il pedone in c4 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rnbqkbnr/p4ppp/2p1p3/8/PppP4/4P3/NP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"a7a5","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":68.18181818181817,"pos":"rnbqkbnr/p3pppp/2p5/8/PppP4/4P3/NP3PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"pos":"rnbqkbnr/p4ppp/2p1p3/8/PppP4/4P3/NP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [8] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqkbnr/p4ppp/2p1p3/8/PppP4/4P3/NP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 138: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2

- FEN: `rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.09: Nf6 e5 Nd5 Bxc4 e6 Nf3 a5 Bg5 Qb6 Nc1
  - +0.13: a5 Bxc4 Nf6 e5 Nd5 Nf3 e6 Bg5 Qb6 Nc1
  - +0.15: e6 Bxc4 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 a5
  - +0.40: Bb7 Nxb4 c5 dxc5 Qxd1+ Kxd1 e6 c6 Nxc6 Nxc6
  - +0.44: Qb6 Bxc4 Nf6 Qd3 e6 Bg5 c5 Nc1 Ba6 Bxf6
- Fascia: 51 partite; vince il Bianco 41.2%, patta 3.9%, vince il Nero 54.9%
- Mosse più giocate: Nf6 43.1%, e5 19.6%, a5 13.7%, e6 11.8%, b3 7.8%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il tuo cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]][[f:2]]. Sviluppo e pressione insieme.
  - Approfondita: Lasci per un momento il pedone in b4 e guardi al centro: il cavallo in f6 punta il pedone in e4 [[f:1]]. Da f6 controlla le case d5 ed e4 [[f:2]][[f:3]]. Si può giocare anche [[l:P:a7a5]]: per l'analisi la differenza è minima [[f:4]][[f:5]]. Il Bianco può rispondere spingendo il pedone, con [[l:Q:e4e5]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a5","distacco":"minimo","pos":"rnbqkbnr/p3pppp/2p5/8/PppPP3/8/NP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 139: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6 6. e3

- FEN: `r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.15: Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 e6 Nf3 Rc8 Bd3
  - +0.17: a6 Be2 Bf5 Nf3 e6 Qb3 Nh5 Bg5 Qc7 Ne5
  - +0.18: Bg4 Qb3 Na5 Qa4+ Bd7 Qc2 Rc8 Bd3 e6 Nf3
  - +0.30: e6 Bd3 Bd6 Bg3 O-O a3 Be7 Rc1 Bd7 h3
  - +0.38: Ne4 Nge2 g5 Bg3 Nxg3 Nxg3 e6 Nh5 Qe7 a3
- Fascia: 1944 partite; vince il Bianco 46.9%, patta 12.7%, vince il Nero 40.4%
- Mosse più giocate: a6 41.6%, Bf5 32.7%, e6 15.1%, Bg4 5.7%, Qb6 2.1%
- La tua mossa: **Bf5** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c8f5]] compare nel 32,7% delle partite tra giocatori da 2200 in su [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d1b3]], compare nel 48,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [4] {"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":32.66460905349795,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [8] {"level":5,"percent":48.44903988183161,"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [9] {"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"migliore","uci":"d1b3"}

## Posizione 140: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Nf3 Nc6 6. Bf4

- FEN: `r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: a6 e3 Bg4 h3 Bxf3 Qxf3 e6 Bd3 Nb4 Bb1
  - +0.21: Bf5 Qb3 Na5 Qa4+ Bd7 Qc2 Rc8 e3 Nh5 Be5
  - +0.25: e6 e3 Bd6 Bg3 Bxg3 hxg3 Bd7 Bd3 Rc8 a3
- Fascia: 3255 partite; vince il Bianco 46.7%, patta 16.4%, vince il Nero 36.9%
- Mosse più giocate: a6 36.2%, Bf5 34.5%, e6 15.3%, Qb6 5.7%, Bg4 3.4%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c8f5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 36,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 66,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d1b3]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"c8f5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":36.15975422427035,"pos":"r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"level":5,"percent":66.43706950532248,"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1b3"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1b3"}

## Posizione 141: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3 c5 5. cxd5 cxd4 6. Qxd4

- FEN: `rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.22: exd5 e4 Nc6 Bb5 dxe4 Qxd8+ Kxd8 Ng5 Ke8 O-O
  - +0.62: Nxd5 e4 Nxc3 Qxc3 Bd7 Bc4 Nc6 Bd2 Rc8 Rc1
  - +1.78: Be7 e4 exd5 Bb5+ Bd7 Bxd7+ Qxd7 exd5 O-O O-O
- Fascia: 231 partite; vince il Bianco 38.5%, patta 13.9%, vince il Nero 47.6%
- Mosse più giocate: exd5 87.9%, Nxd5 9.5%, Nc6 2.2%, Be7 0.4%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f6d5]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'87,9% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c1g5]], che compare nel 61,1% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e2e4]] [[f:9]], che sfida il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"e6d5"} [6] {"a":"e6d5","b":"f6d5","distacco":"piccolo","pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":87.87878787878788,"pos":"rnbqkb1r/pp3ppp/4pn2/3P4/3Q4/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":5,"percent":61.137440758293835,"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"e2e4"} [10] {"kind":"sfida-centro","params":{"casa":"d5","da":"e4"},"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"e2e4"}

## Posizione 142: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2 Be7 6. O-O

- FEN: `rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.19: O-O Qc2 a6 a4 Bd7 Rd1 Bc6 Nc3 Bxf3 Bxf3
  - +0.39: Bd7 Ne5 Bc6 Nxc6 Nxc6 e3 O-O Nd2 Na5 Qe2
  - +0.42: a5 Ne5 O-O Nxc4 c6 Nc3 a4 Bg5 h6 Bxf6
  - +0.42: c5 dxc5 O-O Qc2 Bxc5 Qxc4 Be7 Nc3 Nc6 Rd1
- Fascia: 315 partite; vince il Bianco 46.0%, patta 14.0%, vince il Nero 40.0%
- Mosse più giocate: O-O 76.8%, a6 4.8%, c6 4.8%, Nc6 4.1%, c5 2.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Catalan Opening: Open Defense, Classical Line» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Catalan Opening: Open Defense, Classical Line» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:c8d7]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nel 76,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d1c2]], compare nel 54,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"openingId":"e318fbcde1","pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"nome"} [3] {"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [5] {"a":"e8g8","b":"c8d7","distacco":"piccolo","pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":76.82539682539684,"pos":"rnbqk2r/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"level":5,"percent":54.59438677431757,"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"d1c2"} [8] {"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"d1c2"}

## Posizione 143: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3 Bd6 6. Bg3

- FEN: `rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: O-O Nbd2 Qc7 Be2 b6 Bxd6 Qxd6 Ne5 Nfd7 f4
  - +0.06: Qb6 Qc2 O-O Nbd2 h6 a4 Bd7 Be2 Rc8 a5
  - +0.10: Qc7 dxc5 Qxc5 c4 Bxg3 hxg3 dxc4 Nbd2 O-O Bxc4
  - +0.10: Be7 Nbd2 Nbd7 h3 O-O a4 b6 Bd3 Bb7 O-O
  - +0.16: Ne4 Bxd6 Qxd6 Nbd2 Nxd2 Qxd2 Nc6 Bd3 O-O O-O
- Fascia: 841 partite; vince il Bianco 44.2%, patta 8.4%, vince il Nero 47.3%
- Mosse più giocate: Qc7 40.9%, O-O 28.1%, Nc6 22.5%, Ne4 2.5%, Bxg3 2.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:e8g8]] si vede nel 28,1% delle partite [[f:5]]. Aspettati [[l:Q:b1d2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 62,1% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d8b6","distacco":"minimo","pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":28.061831153388823,"pos":"rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":62.10826210826211,"pos":"rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R w KQ -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R w KQ -","type":"migliore","uci":"b1d2"}

## Posizione 144: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2 h6 5. O-O c6 6. c4

- FEN: `rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.06: e6 Nc3 Be7 Qb3 Qb6 c5 Qxb3 axb3 O-O b4
  - +0.23: Bh7 Qb3 Qb6 Nc3 e6 c5 Qxb3 axb3 Be7 b4
  - +0.35: Nbd7 cxd5 cxd5 Qb3 e6 Qxb7 Be7 Nc3 O-O h4
  - +0.41: Qb6 Nc3 e6 c5 Qd8 b4 Be7 a4 O-O Bf4
  - +0.41: Qa5 Nc3 e6 Bd2 Qb6 c5 Qd8 b4 Be7 a4
- Fascia: 326 partite; vince il Bianco 45.7%, patta 13.5%, vince il Nero 40.8%
- Mosse più giocate: e6 93.9%, Nbd7 3.1%, dxc4 1.5%, Bxb1 0.9%, a6 0.3%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Il pedone in e6 difende l'alfiere in f5, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Il pedone in e6 difende l'alfiere in f5, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f5h7]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 93,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:b1c3]], compare nel 63% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"e7e6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f5","chi":"","con":"p","da":"e6","pezzo":"b","stato":"scoperto"},"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rn1qkb1r/pp3pp1/2p1pn1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"f5h7","distacco":"piccolo","pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":93.86503067484662,"pos":"rn1qkb1r/pp2ppp1/2p2n1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":5,"percent":63.04761904761905,"pos":"rn1qkb1r/pp3pp1/2p1pn1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rn1qkb1r/pp3pp1/2p1pn1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w kq -","type":"migliore","uci":"b1c3"}

## Posizione 145: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qc2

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

## Posizione 146: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5 e6 5. b4 a5 6. c3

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

## Posizione 147: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5 Na6 5. e3 Be7 6. Nf3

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

## Posizione 148: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7

- FEN: `rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.11: e3 O-O Qc2 Nbd7 a3 c5 dxc5 Nxc5 Rd1 Bd7
  - +0.01: cxd5 exd5 Qc2 O-O e3 Ne4 Bxe7 Qxe7 Bd3 Nxc3
  - 0.00: a4 a5 Rc1 b6 e3 Na6 Be2 O-O O-O Nb4
  - -0.09: Bxf6 Bxf6 e3 O-O Qc2 dxc4 Bxc4 c5 dxc5 Nd7
- Fascia: 129 partite; vince il Bianco 41.1%, patta 9.3%, vince il Nero 49.6%
- Mosse più giocate: e3 94.6%, cxd5 1.6%, Qc2 1.6%, a3 0.8%, c5 0.8%
- Avversario: **e3** (94.6%, 122 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c4d5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 94,6% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 45% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":94.57364341085271,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":5,"percent":44.969199178644764,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 149: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6 Qxf6

- FEN: `rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: e3 g6 Be2 Bg7 e4 dxe4 Nxe4 Qf4 Qc2 c5
  - +0.07: Qb3 dxc4 Qxc4 Nd7 e3 g6 Ne4 Qe7 Ne5 Qb4+
  - 0.00: Qa4 Nd7 e3 Be7 Bd3 Nb6 Qb3 Nxc4 Bxc4 dxc4
- Fascia: 366 partite; vince il Bianco 47.8%, patta 9.0%, vince il Nero 43.2%
- Mosse più giocate: e3 77.3%, e4 13.9%, cxd5 3.6%, Qb3 2.2%, a3 1.1%
- Avversario: **e3** (77.3%, 283 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1b3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 77,3% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:b8d7]]: la trovi nel 48,1% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1b3","distacco":"minimo","pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":77.3224043715847,"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":5,"percent":48.122866894197955,"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"g7g6"}

## Posizione 150: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Bd6 6. Bd3 dxc4

- FEN: `rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-eval-archive`:
  - +0.32: Bxc4 b5 Bb3 b4 Na4 Ba6 Qc2 Bb5 e4 Be7
  - -0.27: Bc2 Nbd7 O-O O-O a4 a5 Nd2 Nb6 Nf3 Nfd5
  - -0.41: Be2 b5 e4 Bb4 Qc2 Bb7 e5 Nd5 O-O Nd7
- Fascia: 96 partite; vince il Bianco 58.3%, patta 8.3%, vince il Nero 33.3%
- Mosse più giocate: Bxc4 100.0%
- Avversario: **Bxc4** (100.0%, 96 partite, solida)
  - Base (mossa): Il Bianco prende in c4 un pedone con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c4 un pedone con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d3c2]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d3c4]] compare nel 100% delle partite [[f:6]]. Aspettati [[l:Q:b7b5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 73,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d3c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d3c4"} [3] {"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d3c4"} [5] {"a":"d3c4","b":"d3c2","distacco":"sensibile","pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":100,"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2pP4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d3c4"} [7] {"level":5,"percent":73.52941176470588,"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b7b5"}

## Posizione 151: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6 6. Nh4 Bg6

- FEN: `rn1qkb1r/pp3ppp/2p1pnb1/3p4/2PP3N/2N1P3/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.25: Bd2 Nbd7 Nxg6 hxg6 Qb3 Qb6 Be2 Be7 h3 g5
  - +0.20: Nxg6 hxg6 Bd2 Nbd7 Qb3 Qb6 Be2 Be7 h3 g5
  - +0.19: Qb3 Qb6 Nxg6 hxg6 Bd2 Qxb3 axb3 a6 Be2 Nbd7
  - +0.17: Be2 dxc4 Nxg6 hxg6 Bxc4 Nbd7 g3 Bd6 Bf1 e5
  - +0.11: a3 Nbd7 Nxg6 hxg6 Bd2 Be7 cxd5 exd5 g4 g5
- Fascia: 392 partite; vince il Bianco 44.4%, patta 14.8%, vince il Nero 40.8%
- Mosse più giocate: Nxg6 49.0%, Be2 19.4%, Qb3 16.1%, Bd2 13.8%, g3 0.8%
- Fine della linea: copertura

## Posizione 152: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. g3 g6 5. Bg2 Bg7 6. O-O O-O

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

## Posizione 153: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. cxd5 cxd5 5. Nc3 Nc6 6. Bf4 a6

- FEN: `r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Qb3 e6 e3 Nh5 Be5 Nf6 Bg3 b5 Rc1 Be7
  - +0.17: Qc2 Qb6 Na4 Qa5+ Bd2 Qd8 e3 Ne4 Rc1 e6
  - +0.15: Rc1 Bf5 e3 e6 Qb3 Nh5 g4 Bxg4 Qxb7 Na5
  - +0.12: a3 Bg4 e3 e6 h3 Bh5 Be2 Bd6 Bxd6 Qxd6
  - +0.12: e3 Bg4 h3 Bxf3 Qxf3 e6 a3 Bd6 Bxd6 Qxd6
- Fascia: 1597 partite; vince il Bianco 47.5%, patta 15.2%, vince il Nero 37.3%
- Mosse più giocate: e3 66.4%, Rc1 24.4%, Ne5 4.1%, h3 2.6%, a3 1.3%
- Fine della linea: copertura

## Posizione 154: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6

- FEN: `rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.51: Nf3 Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6
  - -0.67: Nh3 Bd6 Be2 Nf6 Ng5 Bd5 O-O O-O Nf3 Qc7
  - -0.83: Be2 Bb4 Nf3 Ne7 O-O Nd7 Nd2 Nf5 Nxc4 Nf6
  - -0.99: Nge2 Bd6 Nf4 Bxf4 Bxf4 Ne7 Be2 O-O Qd2 Na6
  - -1.21: h3 Bb4 Nf3 Nd7 Be2 a5 O-O Ngf6 Na2 Bd6
- Fascia: 62 partite; vince il Bianco 35.5%, patta 3.2%, vince il Nero 61.3%
- Mosse più giocate: Nf3 98.4%, Nge2 1.6%
- Avversario: **Nf3** (98.4%, 61 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1h3]], resta poco indietro [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8b4]], compare nel 52,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"g1h3","distacco":"piccolo","pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.58990536277602,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":52.861952861952865,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 155: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4 b4 6. Ne4 Qd5

- FEN: `rnb1kbnr/p3pppp/2p5/3q4/PppPN3/4P3/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.24: Nd2 c3 bxc3 bxc3 Nb1 Qa5 Qc2 Na6 Qxc3 Nb4
  - +0.05: Ng3 Nf6 Be2 g6 Nf3 Ba6 O-O Bg7 Re1 O-O
  - -0.38: f3 e5 Qc2 Ba6 Nd2 exd4 exd4 Qxd4 Nxc4 Nf6
  - -0.96: Qf3 Nf6 Nxf6+ exf6 a5 Bd6 Ne2 O-O e4 Qb5
  - -1.24: Nc5 e5 Nf3 Bxc5 dxc5 Nf6 Nd2 Ba6 f3 c3
- Fascia: 36 partite; vince il Bianco 41.7%, patta 16.7%, vince il Nero 41.7%
- Mosse più giocate: Nd2 91.7%, Ng3 5.6%, Nc5 2.8%
- Fine della linea: dati-insufficienti

## Posizione 156: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3 b5 5. a4 b4 6. Na2 e6

- FEN: `rnbqkbnr/p4ppp/2p1p3/8/PppP4/4P3/NP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - 0.00: Bxc4 Nf6 Nf3 Bb7 b3 Nbd7 O-O Bd6 Qe2 O-O
  - -0.13: Bd2 a5 Bxc4 Nf6 Nf3 Nbd7 Nc1 Bb7 Qe2 Ne4
  - -0.27: Nf3 Qd5 a5 c5 Bd2 Nc6 Rc1 cxd4 Bxc4 Qxa5
  - -0.56: Be2 Qd5 Bf3 Qa5 Bd2 Nf6 Be2 Ba6 Nf3 Nbd7
  - -0.60: h4 Nf6 Bxc4 Bb7 Nf3 Nbd7 O-O Bd6 Qe2 c5
- Fascia: 15 partite; vince il Bianco 40.0%, patta 6.7%, vince il Nero 53.3%
- Mosse più giocate: Bxc4 93.3%, Nxb4 6.7%
- Fine della linea: dati-insufficienti

## Posizione 157: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e4 b5 5. a4 b4 6. Na2 Nf6

- FEN: `rnbqkb1r/p3pppp/2p2n2/8/PppPP3/8/NP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.02: e5 Nd5 Bxc4 e6 Nf3 Be7 Bd2 a5 Nc1 Ba6
  - -0.21: Bxc4 Nxe4 Nxb4 e6 Nc2 Qa5+ Bd2 Qxd2+ Qxd2 Nxd2
  - -0.23: Nf3 Nxe4 Bxc4 Nd6 Bb3 a5 O-O e6 Bf4 Be7
  - -0.25: Nxb4 Nxe4 Bxc4 e6 Nc2 Qa5+ Bd2 Nxd2 Qxd2 Qxd2+
  - -0.51: Be3 Nxe4 Bxc4 Nd6 Bd3 a5 Nc1 g6 Nf3 Nf5
- Fascia: 22 partite; vince il Bianco 40.9%, patta 0.0%, vince il Nero 59.1%
- Mosse più giocate: e5 63.6%, f3 22.7%, Bxc4 13.6%
- Fine della linea: dati-insufficienti

## Posizione 158: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6 6. e3 Bf5

- FEN: `r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-cloud-eval`:
  - +0.19: Qb3 Na5 Qa4+ Bd7 Qc2 e6 Nf3 Rc8 Bd3 Bb4
  - +0.09: Nf3 e6 Be2 Bb4 O-O O-O Nd2 h6 Qb3 a5
  - +0.04: Be2 e6 Nf3 Bb4 O-O O-O Nd2 h6 Qb3 Bd6
  - 0.00: Bb5 e6 Nf3 Nd7 O-O Be7 h3 O-O Qb3 Na5
  - 0.00: Rc1 Rc8 Nf3 e6 Be2 Bd6 Bxd6 Qxd6 O-O O-O
- Fascia: 677 partite; vince il Bianco 44.3%, patta 15.5%, vince il Nero 40.2%
- Mosse più giocate: Qb3 48.4%, Nf3 22.2%, Bd3 14.3%, Bb5 4.4%, Rc1 3.7%
- Avversario: **Qb3** (48.4%, 328 partite, solida)
  - Base (mossa): La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d1b3]] compare nel 48,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:c6a5]], compare nel 65,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"effetto","uci":"d1b3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"effetto","uci":"d1b3"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"effetto","uci":"d1b3"} [4] {"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [6] {"a":"d1b3","b":"g1f3","distacco":"minimo","pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":48.44903988183161,"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/2N1P3/PP3PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1b3"} [8] {"level":5,"percent":65.46546546546547,"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"c6a5"} [9] {"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","type":"migliore","uci":"c6a5"}

## Posizione 159: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Nf3 Nc6 6. Bf4 a6

- FEN: `r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Qb3 e6 e3 Nh5 Be5 Nf6 Bg3 b5 Rc1 Be7
  - +0.17: Qc2 Qb6 Na4 Qa5+ Bd2 Qd8 e3 Ne4 Rc1 e6
  - +0.15: Rc1 Bf5 e3 e6 Qb3 Nh5 g4 Bxg4 Qxb7 Na5
  - +0.12: a3 Bg4 e3 e6 h3 Bh5 Be2 Bd6 Bxd6 Qxd6
  - +0.12: e3 Bg4 h3 Bxf3 Qxf3 e6 a3 Bd6 Bxd6 Qxd6
- Fascia: 1597 partite; vince il Bianco 47.5%, patta 15.2%, vince il Nero 37.3%
- Mosse più giocate: e3 66.4%, Rc1 24.4%, Ne5 4.1%, h3 2.6%, a3 1.3%
- Avversario: **e3** (66.4%, 1061 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Il pedone in e3 difende l'alfiere in f4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d1b3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 66,4% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:c8g4]], compare nel 48,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1b3"} [5] {"a":"d1b3","b":"e2e3","distacco":"minimo","pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":66.43706950532248,"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":5,"percent":48.21037253469686,"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"c8g4"}

## Posizione 160: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3 c5 5. cxd5 cxd4 6. Qxd4 exd5

- FEN: `rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.15: e4 Nc6 Bb5 dxe4 Qxd8+ Kxd8 Ng5 Be6 Bf4 Bb4
  - +0.13: Bg5 Be7 Qd2 Be6 e3 O-O Bxf6 Bxf6 Rd1 Nc6
  - 0.00: Qa4+ Bd7 Qb3 Nc6 e3 Rc8 Be2 Na5 Qc2 Bb4
- Fascia: 211 partite; vince il Bianco 36.0%, patta 14.2%, vince il Nero 49.8%
- Mosse più giocate: Bg5 61.1%, e4 32.2%, e3 6.2%, Bf4 0.5%
- Avversario: **Bg5** (61.1%, 129 partite, solida)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e2e4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 61,1% delle partite [[f:7]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'82,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"e2e4"} [6] {"a":"e2e4","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":61.137440758293835,"pos":"rnbqkb1r/pp3ppp/5n2/3p4/3Q4/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":5,"percent":82.26950354609929,"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 161: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2 Be7 6. O-O O-O

- FEN: `rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.16: Qc2 a6 a4 Bd7 Qxc4 Bc6 Bg5 Nbd7 Nc3 h6
  - 0.00: Ne5 Nc6 Bxc6 bxc6 Nxc6 Qe8 Nxe7+ Qxe7 Qc2 c5
  - 0.00: Qa4 a6 Qxc4 b5 Qc2 Bb7 Bd2 Be4 Qc1 c6
  - 0.00: Na3 Bxa3 bxa3 b5 a4 a6 Ba3 Re8 Ne5 Nd5
  - -0.06: a4 Nc6 Na3 Na5 Qc2 Nb3 Rb1 Bd7 Qxc4 Na5
- Fascia: 5202 partite; vince il Bianco 43.0%, patta 14.2%, vince il Nero 42.7%
- Mosse più giocate: Qc2 54.6%, Ne5 24.7%, Qa4 8.2%, Nc3 3.7%, Na3 3.1%
- Avversario: **Qc2** (54.6%, 2840 partite, solida)
  - Base (mossa): La donna in c2 attacca il pedone in c4, che nessun pezzo protegge, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: La donna in c2 attacca il pedone in c4, che nessun pezzo protegge, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:f3e5]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d1c2]] compare nel 54,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:a7a6]], che compare nel 64,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"q","da":"c2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"effetto","uci":"d1c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"effetto","uci":"d1c2"} [3] {"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","type":"migliore","uci":"d1c2"} [5] {"a":"d1c2","b":"f3e5","distacco":"piccolo","pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":54.59438677431757,"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"d1c2"} [7] {"level":5,"percent":64.64398456681866,"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","type":"effetto","uci":"c7c6"}

## Posizione 162: 1. d4 d5 2. Nf3 Nf6 3. Bf4 e6 4. e3 c5 5. c3 Bd6 6. Bg3 O-O

- FEN: `rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/2P1PNB1/PP3PPP/RN1QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.03: Nbd2 Qc7 dxc5 Qxc5 b4 Qc7 c4 dxc4 Bxc4 Qe7
  - 0.00: Be2 b6 Nbd2 Bb7 O-O Qe7 Ne5 Nc6 Bd3 Qc7
  - -0.03: Qc2 b6 Nbd2 Bb7 Bd3 Qc7 Bxd6 Qxd6 e4 dxe4
  - -0.05: Bd3 Qc7 Bxd6 Qxd6 Ne5 Qb6 Qc2 Nc6 Nxc6 bxc6
  - -0.12: a4 Nc6 Nbd2 b6 Ne5 Bb7 Nxc6 Bxc6 Be2 Qe7
- Fascia: 351 partite; vince il Bianco 42.2%, patta 9.7%, vince il Nero 48.1%
- Mosse più giocate: Nbd2 62.1%, Bd3 31.6%, Ne5 2.8%, Be2 2.3%, dxc5 0.6%
- Fine della linea: copertura

## Posizione 163: 1. d4 d5 2. Nf3 Nf6 3. g3 Bf5 4. Bg2 h6 5. O-O c6 6. c4 e6

- FEN: `rn1qkb1r/pp3pp1/2p1pn1p/3p1b2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - 0.00: Nc3 Be7 Nd2 Nbd7 Re1 O-O e4 Nxe4 Ndxe4 dxe4
  - 0.00: Nfd2 Nbd7 Nc3 Be7 Re1 O-O e4 Nxe4 Ncxe4 dxe4
  - 0.00: Re1 Nbd7 Nfd2 Be7 Nc3 O-O e4 Nxe4 Ncxe4 dxe4
  - 0.00: Qb3 Qb6 Nc3 Be7 c5 Qxb3 axb3 a6 b4 O-O
  - -0.10: b3 Nbd7 Nc3 Be7 Nd2 Qb6 e4 dxe4 Ndxe4 Nxe4
- Fascia: 1050 partite; vince il Bianco 44.4%, patta 14.8%, vince il Nero 40.9%
- Mosse più giocate: Nc3 63.0%, Qb3 13.0%, Nbd2 7.2%, b3 5.0%, cxd5 3.5%
- Fine della linea: copertura

## Posizione 164: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6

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

## Posizione 165: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5 e6 5. b4 a5 6. c3 axb4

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

## Posizione 166: 1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5 Na6 5. e3 Be7 6. Nf3 O-O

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

## Posizione 167: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7 7. e3

- FEN: `rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.11: O-O Qc2 Nbd7 a3 Ne8 Bxe7 Qxe7 Bd3 dxc4 Bxc4
  - +0.11: b6 Bd3 Bb7 Qc2 dxc4 Bxc4 O-O O-O Nbd7 Rfd1
  - +0.12: Nbd7 Bd3 dxc4 Bxc4 O-O O-O b6 Qc2 Bb7 Rfd1
  - +0.20: a6 Qc2 Nbd7 cxd5 exd5 Bd3 O-O O-O Re8 Bg3
- Fascia: 487 partite; vince il Bianco 51.1%, patta 10.7%, vince il Nero 38.2%
- Mosse più giocate: O-O 45.0%, Nbd7 39.2%, Ne4 4.1%, dxc4 2.9%, b6 2.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b7b6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nel 45% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:f1d3]]: la trovi nel 31,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"b7b6","distacco":"minimo","pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":44.969199178644764,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":31.908831908831907,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"migliore","uci":"f1e2"} [8] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1e2"}

## Posizione 168: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6 Qxf6 7. e3

- FEN: `rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: g6 cxd5 exd5 Qb3 Bg7 Bd3 O-O O-O Qd8 Ne5
  - +0.13: Nd7 Be2 Be7 Rc1 O-O O-O Rd8 a3 g6 Re1
  - +0.17: Bd6 Be2 Nd7 O-O Qe7 Qc2 O-O a3 a6 c5
  - +0.23: Qd8 Bd3 g6 O-O Bg7 cxd5 exd5 Rc1 O-O b4
  - +0.29: Bb4 Bd3 dxc4 Bxc4 O-O O-O Bxc3 bxc3 Nd7 e4
- Fascia: 293 partite; vince il Bianco 49.8%, patta 8.9%, vince il Nero 41.3%
- Mosse più giocate: Nd7 48.1%, g6 21.5%, Bd6 19.1%, Bb4 6.8%, Qd8 1.7%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g7g6]] si gioca nel 21,5% dei casi [[f:4]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f1d3]], compare nel 41,3% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnb1kb1r/pp3p2/2p1pqpp/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"g7g6"} [3] {"a":"g7g6","b":"b8d7","distacco":"minimo","pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":21.501706484641637,"pos":"rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [5] {"level":5,"percent":41.269841269841265,"pos":"rnb1kb1r/pp3p2/2p1pqpp/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [6] {"pos":"rnb1kb1r/pp3p2/2p1pqpp/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 169: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Bd6 6. Bd3 dxc4 7. Bxc4

- FEN: `rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.25: b5 Bd3 Nbd7 O-O O-O Qc2 Bb7 e4 e5 h3
  - +0.56: c5 dxc5 Bxc5 Qxd8+ Kxd8 Ne5 Ke7 Nd3 Bb6 b3
  - +0.64: Nbd7 e4 b5 Bb3 b4 Na4 Be7 e5 Nd5 O-O
- Fascia: 102 partite; vince il Bianco 57.8%, patta 7.8%, vince il Nero 34.3%
- Mosse più giocate: b5 73.5%, Nbd7 12.7%, O-O 10.8%, c5 1.0%, Qc7 1.0%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Il pedone in b5 attacca l'alfiere in c4, che vale più del pedone [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in b5 attacca l'alfiere in c4, che vale più del pedone [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Ora il cavallo in c3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c6c5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b7b5]] compare nel 73,5% delle partite [[f:7]]. Aspettati [[l:Q:c4d3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'80% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"b5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b7b5"} [6] {"a":"b7b5","b":"c6c5","distacco":"piccolo","pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":73.52941176470588,"pos":"rnbqk2r/pp3ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"level":5,"percent":80,"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4d3"} [9] {"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c4d3"}

## Posizione 170: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6 7. Nf3

- FEN: `rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.47: Bb4 Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6 dxe5
  - -0.32: Nf6 Ne5 Qe7 Be2 Nbd7 Nf3 Qd8 Nd2 Bd6 O-O
  - -0.25: Ne7 a5 Na6 Ng5 Bd5 Be2 Bxg2 Bxc4 Bd5 Nxd5
  - -0.21: Na6 Be2 Nf6 O-O Be7 Ne5 Qc7 Re1 O-O Bxc4
  - -0.17: a5 Ne5 Bd6 Be3 Bxe5 dxe5 Qxd1+ Rxd1 Ne7 Be2
- Fascia: 63 partite; vince il Bianco 34.9%, patta 3.2%, vince il Nero 61.9%
- Mosse più giocate: Bb4 58.7%, Nd7 20.6%, Nf6 17.5%, Be7 1.6%, h6 1.6%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 52,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3e5]], compare nel 39,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [5] {"a":"f8b4","b":"g8f6","distacco":"minimo","pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":52.861952861952865,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [7] {"level":4,"percent":39.490445859872615,"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 171: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6 6. e3 Bf5 7. Qb3

- FEN: `r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.26: Na5 Bb5+ Bd7 Qc2 e6 Bd3 Rc8 Nf3 Bb4 O-O
  - +0.46: Qb6 Qxb6 axb6 a3 e6 Rc1 Be7 Nf3 h5 Nb5
  - +0.72: Bc8 Nb5 e5 Bxe5 Bb4+ Nc3 Ne4 Bd3 Bxc3+ bxc3
  - +0.77: Qc8 a3 a6 Rc1 e6 Na4 Nd7 Nf3 b5 Qc3
  - +1.00: Qd7 Nf3 a6 Be2 e6 O-O Bd6 Bxd6 Qxd6 Qxb7
- Fascia: 333 partite; vince il Bianco 49.5%, patta 14.4%, vince il Nero 36.0%
- Mosse più giocate: Na5 65.5%, Qb6 15.9%, Qd7 14.1%, Qc8 1.5%, e6 1.2%
- La tua mossa: **Na5** (regola: migliore)
  - Base (mossa): Il cavallo in a5 attacca la donna in b3, che vale più del cavallo, e difende il pedone in b7, che la donna in b3 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo in a5 attacca la donna in b3, che vale più del cavallo, e difende il pedone in b7, che la donna in b3 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d8b6]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c6a5]] compare nel 65,5% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:b3a4]]: la trovi nel 73,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f1b5]] [[f:8]], che dà scacco al re [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b3","con":"n","da":"a5","perche":"vale-di-piu","pezzo":"q"},"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","type":"effetto","uci":"c6a5"} [2] {"kind":"difende","params":{"attaccante":"b3","casa":"b7","chi":"q","con":"n","da":"a5","pezzo":"p","stato":"attaccato"},"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","type":"effetto","uci":"c6a5"} [3] {"pos":"r2qkb1r/pp2pppp/5n2/n2p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","type":"migliore","uci":"c6a5"} [5] {"a":"c6a5","b":"d8b6","distacco":"piccolo","pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":65.46546546546547,"pos":"r2qkb1r/pp2pppp/2n2n2/3p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"c6a5"} [7] {"level":5,"percent":73.39449541284404,"pos":"r2qkb1r/pp2pppp/5n2/n2p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR w KQkq -","top":true,"type":"frequenza","uci":"b3a4"} [8] {"pos":"r2qkb1r/pp2pppp/5n2/n2p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR w KQkq -","type":"migliore","uci":"f1b5"} [9] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r2qkb1r/pp2pppp/5n2/n2p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 172: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Nf3 Nc6 6. Bf4 a6 7. e3

- FEN: `r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-cloud-eval`:
  - +0.07: Bg4 h3 Bxf3 Qxf3 e6 Bd3 Nb4 Bb1 Bd6 Bg5
  - +0.21: Nh5 Be5 Nf6 Bxf6 exf6 g3 Be6 Bg2 Bd6 Nd2
  - +0.29: e6 Bd3 Bd6 Bg5 h6 Bh4 Bd7 O-O Rc8 Rc1
  - +0.43: g6 h3 Ne4 Bd3 Nxc3 bxc3 Bg7 O-O O-O Re1
  - +0.44: Bd7 h3 e6 Bd3 Be7 O-O Rc8 Rc1 O-O a3
- Fascia: 1369 partite; vince il Bianco 46.0%, patta 12.6%, vince il Nero 41.4%
- Mosse più giocate: Bg4 48.2%, Bf5 24.0%, e6 18.3%, Qb6 3.7%, g6 3.5%
- La tua mossa: **Bg4** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g4: da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. La casa c8 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g4: da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. La casa c8 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6h5]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c8g4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 48,2% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:f1e2]]: la trovi nel 51% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:9]], che attacca l'alfiere in g4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"effetto","uci":"c8g4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"effetto","uci":"c8g4"} [4] {"pos":"r2qkb1r/1p2pppp/p1n2n2/3p4/3P1Bb1/2N1PN2/PP3PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"c8g4"} [6] {"a":"c8g4","b":"f6h5","distacco":"minimo","pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":48.21037253469686,"pos":"r1bqkb1r/1p2pppp/p1n2n2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"level":5,"percent":51.047904191616766,"pos":"r2qkb1r/1p2pppp/p1n2n2/3p4/3P1Bb1/2N1PN2/PP3PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [9] {"pos":"r2qkb1r/1p2pppp/p1n2n2/3p4/3P1Bb1/2N1PN2/PP3PPP/R2QKB1R w KQkq -","type":"migliore","uci":"h2h3"} [10] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qkb1r/1p2pppp/p1n2n2/3p4/3P1Bb1/2N1PN2/PP3PPP/R2QKB1R w KQkq -","type":"effetto","uci":"h2h3"}

## Posizione 173: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3 c5 5. cxd5 cxd4 6. Qxd4 exd5 7. Bg5

- FEN: `rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.14: Be7 Qd3 O-O e3 h6 Bh4 Na6 Nd4 Bd7 Qd1
  - +0.39: Be6 Bxf6 Qxf6 Qxf6 gxf6 O-O-O Nc6 Nxd5 O-O-O Nc3
  - +0.52: Nbd7 e3 Bc5 Qd3 Qb6 Be2 O-O O-O Qxb2 Rfc1
- Fascia: 141 partite; vince il Bianco 37.6%, patta 8.5%, vince il Nero 53.9%
- Mosse più giocate: Be7 82.3%, Nc6 14.2%, Be6 3.5%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): L'alfiere esce in e7 e da lì difende il cavallo in f6, che la donna in d4 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e7 e da lì difende il cavallo in f6, che la donna in d4 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c8e6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8e7]] compare nell'82,3% delle partite [[f:7]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'86,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"f6","chi":"q","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [4] {"pos":"rnbqk2r/pp2bppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"c8e6","distacco":"piccolo","pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":82.26950354609929,"pos":"rnbqkb1r/pp3ppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"level":5,"percent":86.36363636363636,"pos":"rnbqk2r/pp2bppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqk2r/pp2bppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 174: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2 Be7 6. O-O O-O 7. Qc2

- FEN: `rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.10: c6 Qxc4 b5 Qc2 Bb7 Nc3 Nbd7 Rd1 Qb6 Ne5
  - +0.13: a6 a4 Bd7 Qxc4 Bc6 Bf4 Bd6 Bg5 Nbd7 Nc3
  - +0.22: b5 a4 Bb7 axb5 a6 Nc3 axb5 Rxa8 Bxa8 Nxb5
  - +0.29: Bd7 Qxc4 Bc6 Nc3 Nd5 a4 a5 Qb3 Ra6 Bd2
  - +0.32: b6 Ne5 Qxd4 Bxa8 Qxe5 Bf3 Nd5 Qxc4 Bf6 Nd2
- Fascia: 2851 partite; vince il Bianco 44.3%, patta 13.5%, vince il Nero 42.1%
- Mosse più giocate: a6 64.6%, b5 15.0%, c6 5.6%, b6 4.1%, Bd7 4.0%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in c6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c7c6]] si gioca nel 5,6% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c2c4]], che compare nell'80,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a4]] [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","type":"effetto","uci":"c7c6"} [3] {"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"a7a6","distacco":"minimo","pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":5.647141353910908,"pos":"rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - -","type":"frequenza","uci":"c7c6"} [7] {"level":5,"percent":80.0925925925926,"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","top":true,"type":"frequenza","uci":"c2c4"} [8] {"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 175: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6 7. Nd2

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

## Posizione 176: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5 e6 5. b4 a5 6. c3 axb4 7. cxb4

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

## Posizione 177: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7 7. e3 O-O

- FEN: `rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.22: Be2 dxc4 Bxc4 c5 dxc5 Qxd1+ Rxd1 Nbd7 c6 bxc6
  - +0.21: Qb3 Nbd7 Be2 Ne4 Bxe7 Qxe7 O-O Nxc3 Qxc3 dxc4
  - +0.16: Bd3 dxc4 Bxc4 c5 dxc5 Qxd1+ Rxd1 Bxc5 O-O Bb4
  - +0.16: Qc2 b6 Be2 Ba6 b3 Nbd7 O-O c5 Bg3 dxc4
  - +0.12: Rc1 Nbd7 Bd3 dxc4 Bxc4 c5 O-O a6 a4 cxd4
- Fascia: 351 partite; vince il Bianco 45.0%, patta 13.4%, vince il Nero 41.6%
- Mosse più giocate: Bd3 31.9%, Rc1 24.2%, Qc2 22.5%, cxd5 7.4%, Be2 7.4%
- Avversario: **Bd3** (31.9%, 112 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:f1e2]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1d3]] compare nel 31,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8d7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 46,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d5c4]] [[f:9]], che prende il pedone in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"f1d3","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":31.908831908831907,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":5,"percent":46.55172413793103,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [9] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"migliore","uci":"d5c4"} [10] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"d5c4"}

## Posizione 178: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6 Qxf6 7. e3 g6

- FEN: `rnb1kb1r/pp3p2/2p1pqpp/3p4/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.22: Bd3 dxc4 Bxc4 Nd7 O-O Bg7 Ne4 Qe7 Qc2 O-O
  - +0.17: Qb3 Bg7 cxd5 exd5 Bd3 Nd7 O-O Qe7 h3 O-O
  - +0.15: cxd5 exd5 Rc1 Nd7 Bd3 Bd6 O-O Qd8 Qc2 Kf8
  - +0.11: a4 Bg7 Bd3 O-O O-O dxc4 Bxc4 Nd7 a5 Qe7
  - +0.10: Rc1 Nd7 cxd5 exd5 Bd3 Bd6 O-O Qd8 Qc2 Kf8
- Fascia: 63 partite; vince il Bianco 39.7%, patta 7.9%, vince il Nero 52.4%
- Mosse più giocate: Bd3 41.3%, Rc1 17.5%, Qc2 9.5%, Ne5 9.5%, Qb3 6.3%
- Fine della linea: copertura

## Posizione 179: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Bd6 6. Bd3 dxc4 7. Bxc4 b5

- FEN: `rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.28: Bd3 Nbd7 Qc2 O-O h3 Bb7 e4 e5 O-O Re8
  - +0.23: Be2 Nbd7 O-O O-O Qc2 Bb7 Rd1 Qc7 e4 e5
  - +0.14: Bb3 Ba6 O-O b4 Ne2 O-O Re1 c5 Ng3 Nc6
  - -0.03: Bf1 Nbd7 Bd3 O-O O-O Bb7 a3 a6 Ne4 Nxe4
- Fascia: 75 partite; vince il Bianco 60.0%, patta 5.3%, vince il Nero 34.7%
- Mosse più giocate: Bd3 80.0%, Bb3 13.3%, Be2 6.7%
- Avversario: **Bd3** (80.0%, 60 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in b5: in d3 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in b5: in d3 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c4e2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c4d3]] compare nell'80% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8d7]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d3","attaccante":"b5","con":"p","da":"c4","pezzo":"b"},"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c4d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c4d3"} [3] {"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c4d3"} [5] {"a":"c4d3","b":"c4e2","distacco":"minimo","pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":80,"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/2BP4/2N1PN2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4d3"} [7] {"level":5,"percent":43.333333333333336,"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b8d7"}

## Posizione 180: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5 5. e3 exd4 6. exd4 Be6 7. Nf3 Bb4

- FEN: `rn1qk1nr/pp3ppp/2p1b3/8/PbpP4/2N2N2/1P3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.57: Ne5 Qe7 Be3 Nd7 Bxc4 Nxe5 Bxe6 Qxe6 dxe5 Ne7
  - -0.78: Be2 Ne7 O-O Nd7 Nd2 Nf5 Nxc4 Nf6 Be3 Qe7
  - -0.92: Qc2 Ne7 Be2 a5 O-O Nd7 Na2 b5 d5 Bxd5
  - -0.98: Bg5 Ne7 Be2 O-O O-O Na6 Qc1 h6 Bh4 Bd5
  - -1.06: h3 Nf6 Be2 Nbd7 Qc2 O-O O-O a5 Ne5 Nb6
- Fascia: 37 partite; vince il Bianco 32.4%, patta 0.0%, vince il Nero 67.6%
- Mosse più giocate: Ne5 51.4%, Be2 27.0%, Ng5 8.1%, Bd2 5.4%, Be3 2.7%
- Fine della linea: dati-insufficienti

## Posizione 181: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6 6. e3 Bf5 7. Qb3 Na5

- FEN: `r2qkb1r/pp2pppp/5n2/n2p1b2/3P1B2/1QN1P3/PP3PPP/R3KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.19: Bb5+ Bd7 Qc2 e6 Bd3 Bb4 Nf3 O-O O-O Rc8
  - +0.17: Qa4+ Bd7 Qc2 e6 Bd3 Bb4 Nf3 O-O O-O Rc8
  - 0.00: Qd1 a6 Nf3 Qb6 Qa4+ Bd7 Qc2 Bf5 Qa4+
  - -0.27: Qb5+ Bd7 Qe2 Rc8 Qc2 e6 Bd3 Nh5 Bg3 b5
  - -3.49: Qa3 e5 Qa4+ Bd7 Bb5 exf4 Bxd7+ Nxd7 Nxd5 fxe3
- Fascia: 218 partite; vince il Bianco 46.3%, patta 15.1%, vince il Nero 38.5%
- Mosse più giocate: Qa4+ 73.4%, Bb5+ 25.2%, Qb5+ 0.9%, Na4 0.5%
- Fine della linea: copertura

## Posizione 182: 1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Nf3 Nc6 6. Bf4 a6 7. e3 Bg4

- FEN: `r2qkb1r/1p2pppp/p1n2n2/3p4/3P1Bb1/2N1PN2/PP3PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.19: h3 Bxf3 Qxf3 e6 Bd3 Bd6 Bg5 h6 Bh4 Nb4
  - +0.11: Rc1 e6 h3 Bxf3 Qxf3 Bd6 Bd3 Bxf4 Qxf4 Qb6
  - +0.08: Be2 e6 O-O Bd6 Bxd6 Qxd6 Na4 Rc8 Rc1 O-O
  - +0.07: Bd3 e6 O-O Bd6 Bxd6 Qxd6 h3 Bh5 Be2 O-O
  - +0.04: a3 e6 h3 Bh5 Rc1 Bd6 Bxd6 Qxd6 Be2 O-O
- Fascia: 668 partite; vince il Bianco 43.0%, patta 13.8%, vince il Nero 43.3%
- Mosse più giocate: Be2 51.0%, h3 20.1%, Qb3 14.4%, Bd3 10.6%, Rc1 3.1%
- Fine della linea: copertura

## Posizione 183: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Nc3 c5 5. cxd5 cxd4 6. Qxd4 exd5 7. Bg5 Be7

- FEN: `rnbqk2r/pp2bppp/5n2/3p2B1/3Q4/2N2N2/PP2PPPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.08: e3 O-O Bd3 Be6 Qa4 h6 Bh4 Qb6 O-O Nc6
  - +0.04: Qd2 Be6 e3 Nc6 Bb5 Rc8 O-O O-O Rfd1 Qb6
  - +0.02: Rd1 Nc6 Qa4 Qb6 Rd2 Be6 e3 Rd8 Bd3 h6
- Fascia: 132 partite; vince il Bianco 32.6%, patta 9.1%, vince il Nero 58.3%
- Mosse più giocate: e3 86.4%, Rd1 9.8%, O-O-O 1.5%, g3 1.5%, e4 0.8%
- Fine della linea: copertura

## Posizione 184: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2 Be7 6. O-O O-O 7. Qc2 c6

- FEN: `rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.28: a4 b6 Rd1 Bb7 Na3 Qc8 Nxc4 c5 dxc5 Bxc5
  - +0.27: Qxc4 b5 Qc2 Bb7 Nc3 Nbd7 Rd1 Qb6 Ne5 Rfd8
  - 0.00: Nbd2 b5 b3 cxb3 Nxb3 a5 Rd1 Nbd7 Ne5 Nxe5
  - 0.00: Rd1 b5 Nbd2 a5 b3 cxb3 Nxb3 Nbd7 Ne5 Nxe5
  - -0.13: Bg5 b5 b3 cxb3 axb3 a5 Rd1 Nd5 h4 h6
- Fascia: 216 partite; vince il Bianco 50.5%, patta 6.5%, vince il Nero 43.1%
- Mosse più giocate: Qxc4 80.1%, a4 13.9%, Rd1 2.8%, Nbd2 1.4%, e4 0.9%
- Avversario: **Qxc4** (80.1%, 173 partite, solida)
  - Base (mossa): Il Bianco prende in c4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in c4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. La donna in c4 tiene d'occhio la casa d5 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:a2a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:c2c4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'80,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b7b5]], compare nel 70,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"q","da":"c4","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"q"},"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","type":"effetto","uci":"c2c4"} [4] {"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","type":"migliore","uci":"a2a4"} [6] {"a":"a2a4","b":"c2c4","distacco":"minimo","pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":80.0925925925926,"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 w - -","top":true,"type":"frequenza","uci":"c2c4"} [8] {"level":5,"percent":70.32520325203252,"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","top":true,"type":"frequenza","uci":"b7b5"} [9] {"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","type":"migliore","uci":"b7b5"}

## Posizione 185: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qb3 c4 6. Qc2 g6 7. Nd2 Bg7

- FEN: `rnb1k2r/pp2ppbp/1q3np1/3p4/2pP1B2/2P1P3/PPQN1PPP/R3KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - 0.00: h3 O-O Ngf3 Nc6 Be2 Bf5 Qc1 a5 a4 Nd7
  - -0.01: Ngf3 Nc6 h3 O-O Be2 Bf5 Qc1 Nd7 g4 Bd3
  - -0.14: Be2 Bf5 Qc1 Nc6 h3 a5 b3 cxb3 axb3 e5
- Fascia: 13 partite; vince il Bianco 46.2%, patta 23.1%, vince il Nero 30.8%
- Mosse più giocate: e4 46.2%, Ngf3 23.1%, h3 15.4%, b3 7.7%, Qa4+ 7.7%
- Fine della linea: dati-insufficienti

## Posizione 186: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. dxc5 e6 5. b4 a5 6. c3 axb4 7. cxb4 Bd7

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

## Posizione 187: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7 7. e3 O-O 8. Bd3

- FEN: `rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.01: dxc4 Bxc4 c5 dxc5 Qxd1+ Rxd1 Nbd7 c6 bxc6 O-O
  - +0.05: c5 dxc5 dxc4 Bxc4 Qxd1+ Rxd1 Nbd7 c6 bxc6 O-O
  - +0.10: b6 Bxf6 Bxf6 cxd5 exd5 O-O Nd7 Qc2 Bb7 Rad1
  - +0.11: Nbd7 cxd5 exd5 Qc2 Re8 O-O Ne4 Bxe4 Bxh4 Bh7+
  - +0.13: Ne4 Bxe7 Nxc3 Bxd8 Nxd1 Rxd1 Rxd8 Rc1 Nd7 Ke2
- Fascia: 232 partite; vince il Bianco 48.7%, patta 11.6%, vince il Nero 39.7%
- Mosse più giocate: Nbd7 46.6%, dxc4 26.7%, b6 8.6%, Re8 5.2%, a6 3.4%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c6c5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:d5c4]] compare nel 26,7% delle partite tra giocatori da 2200 in su [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d3c4]], compare nel 98,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"d5c4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"d5c4"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"migliore","uci":"d5c4"} [5] {"a":"d5c4","b":"c6c5","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":26.72413793103448,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"frequenza","uci":"d5c4"} [7] {"level":5,"percent":98.38709677419355,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","top":true,"type":"frequenza","uci":"d3c4"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"migliore","uci":"d3c4"}

## Posizione 188: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Bd6 6. Bd3 dxc4 7. Bxc4 b5 8. Bd3

- FEN: `rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.35: Nbd7 O-O O-O Qc2 Bb7 a3 Re8 h3 e5 Bd2
  - +0.90: b4 Na4 Ba6 Bxa6 Nxa6 b3 O-O Bb2 Qa5 Rc1
  - +0.94: Ba6 Qc2 Qc7 e4 b4 Bxa6 Nxa6 Nd1 Be7 Bg5
  - +1.08: Be7 O-O b4 Ne4 Nxe4 Bxe4 O-O Ne5 a5 Qc2
- Fascia: 60 partite; vince il Bianco 58.3%, patta 5.0%, vince il Nero 36.7%
- Mosse più giocate: Nbd7 43.3%, Bb7 26.7%, a6 21.7%, O-O 6.7%, b4 1.7%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b5b4]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:b8d7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 43,3% delle partite [[f:6]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 59,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bqk2r/p2n1ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b8d7"} [5] {"a":"b8d7","b":"b5b4","distacco":"sensibile","pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":43.333333333333336,"pos":"rnbqk2r/p4ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"level":5,"percent":59.693877551020414,"pos":"r1bqk2r/p2n1ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bqk2r/p2n1ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 189: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2 Be7 6. O-O O-O 7. Qc2 c6 8. Qxc4

- FEN: `rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.19: b5 Qb3 Bb7 Rd1 Qb6 Nc3 Nbd7 a4 bxa4 Qc2
  - +0.53: a5 Qc2 b5 Nc3 Nbd7 Bg5 Bb7 Ne5 Nxe5 dxe5
  - +0.56: b6 Rd1 Bb7 Nc3 Nbd7 Ne5 Rc8 Qa4 a6 Qb3
  - +0.57: Qd5 Nbd2 Qxc4 Nxc4 Rd8 Rd1 b6 Nfe5 Nd5 a3
  - +0.63: h6 Qc2 Bd7 Ne5 Qc8 Rd1 Rd8 e4 Be8 Be3
- Fascia: 246 partite; vince il Bianco 51.6%, patta 10.2%, vince il Nero 38.2%
- Mosse più giocate: b5 70.3%, Nbd7 22.0%, b6 2.4%, Qd5 2.0%, Nd5 0.8%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in b5 mette sotto tiro la donna in c4, che vale più del pedone [[f:1]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa il pedone in b5 mette sotto tiro la donna in c4, che vale più del pedone [[f:1]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:a7a5]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b7b5]] compare nel 70,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c4c2]], che compare nel 75,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c4b3]] [[f:8]], che mette al sicuro la donna [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"b5","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","type":"effetto","uci":"b7b5"} [3] {"pos":"rnbq1rk1/p3bppp/2p1pn2/1p6/2QP4/5NP1/PP2PPBP/RNB2RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","type":"migliore","uci":"b7b5"} [5] {"a":"b7b5","b":"a7a5","distacco":"piccolo","pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":70.32520325203252,"pos":"rnbq1rk1/pp2bppp/2p1pn2/8/2QP4/5NP1/PP2PPBP/RNB2RK1 b - -","top":true,"type":"frequenza","uci":"b7b5"} [7] {"level":5,"percent":75.72254335260115,"pos":"rnbq1rk1/p3bppp/2p1pn2/1p6/2QP4/5NP1/PP2PPBP/RNB2RK1 w - -","top":true,"type":"frequenza","uci":"c4c2"} [8] {"pos":"rnbq1rk1/p3bppp/2p1pn2/1p6/2QP4/5NP1/PP2PPBP/RNB2RK1 w - -","type":"migliore","uci":"c4b3"} [9] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"b5","con":"p","da":"c4","pezzo":"q"},"pos":"rnbq1rk1/p3bppp/2p1pn2/1p6/2QP4/5NP1/PP2PPBP/RNB2RK1 w - -","type":"effetto","uci":"c4b3"}

## Posizione 190: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7 7. e3 O-O 8. Bd3 dxc4

- FEN: `rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.24: Bxc4 c5 dxc5 Qxd1+ Rxd1 Bxc5 O-O Bb4 Rc1 Rd8
  - -0.26: Bxf6 cxd3 Bxe7 Qxe7 Qxd3 b6 Qe4 Bb7 Qf4 Na6
  - -0.36: Bb1 Nbd7 Qc2 g6 a4 e5 O-O Nd5 Bg3 exd4
  - -0.71: Be2 b5 a4 Nd5 Bxe7 Qxe7 Ne5 Qb7 Ne4 Qc7
  - -0.95: Bc2 Nbd7 O-O Nd5 Bxe7 Qxe7 Ne5 Nxc3 bxc3 Nxe5
- Fascia: 62 partite; vince il Bianco 40.3%, patta 11.3%, vince il Nero 48.4%
- Mosse più giocate: Bxc4 98.4%, Bb1 1.6%
- Avversario: **Bxc4** (98.4%, 61 partite, solida)
  - Base (mossa): Il Bianco prende in c4 un pedone con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c4 un pedone con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:h4f6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d3c4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 98,4% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:b7b5]], che compare nel 54,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8d7]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"effetto","uci":"d3c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"effetto","uci":"d3c4"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"migliore","uci":"d3c4"} [5] {"a":"d3c4","b":"h4f6","distacco":"piccolo","pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":98.38709677419355,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","top":true,"type":"frequenza","uci":"d3c4"} [7] {"level":5,"percent":54.285714285714285,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"migliore","uci":"b8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"b8d7"}

## Posizione 191: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Bd6 6. Bd3 dxc4 7. Bxc4 b5 8. Bd3 Nbd7

- FEN: `r1bqk2r/p2n1ppp/2pbpn2/1p6/3P4/2NBPN2/PP3PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.30: O-O O-O Qc2 Bb7 e4 e5 h3 Re8 dxe5 Nxe5
  - +0.29: Qc2 O-O h3 Bb7 e4 e5 O-O Re8 dxe5 Nxe5
  - +0.22: b3 Bb7 O-O O-O Bb2 b4 Ne4 Nxe4 Bxe4 Nf6
  - +0.21: Nd2 Be7 Nce4 Bb7 Nxf6+ Nxf6 O-O O-O Nb3 c5
  - +0.21: h3 b4 Na4 c5 dxc5 Bxc5 Nxc5 Nxc5 Bb5+ Bd7
- Fascia: 196 partite; vince il Bianco 43.9%, patta 9.2%, vince il Nero 46.9%
- Mosse più giocate: O-O 59.7%, e4 21.9%, Ne4 5.6%, Qc2 4.1%, a3 3.6%
- Fine della linea: copertura

## Posizione 192: 1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. g3 dxc4 5. Bg2 Be7 6. O-O O-O 7. Qc2 c6 8. Qxc4 b5

- FEN: `rnbq1rk1/p3bppp/2p1pn2/1p6/2QP4/5NP1/PP2PPBP/RNB2RK1 w - -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.16: Qb3 Nbd7 Rd1 a5 Bg5 Bb7 Ne5 Nxe5 Bxf6 gxf6
  - +0.14: Qc2 Bb7 Nc3 Nbd7 Rd1 Qb6 Ne5 Rfd8 Nxd7 Rxd7
  - +0.02: Qd3 Nbd7 Bg5 Bb7 Nfd2 a5 Rd1 h6 Bxf6 Nxf6
  - -0.03: Qc3 Bb7 Ne5 b4 Qd3 Qc8 Nd2 Nbd7 Ndc4 c5
  - -5.35: Qc5 Bxc5 dxc5 Na6 Nbd2 Nxc5 Nb3 Nxb3 axb3 Bb7
- Fascia: 173 partite; vince il Bianco 48.0%, patta 11.6%, vince il Nero 40.5%
- Mosse più giocate: Qc2 75.7%, Qb3 12.1%, Qd3 11.6%, Qc3 0.6%
- Fine della linea: copertura

## Posizione 193: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7 7. e3 O-O 8. Bd3 dxc4 9. Bxc4

- FEN: `rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.11: Nbd7 Rc1 b5 Bd3 Bb7 O-O Rc8 a3 a5 Ne5
  - +0.16: b5 Bd3 Bb7 Rc1 Nbd7 O-O Rc8 a3 a5 Ne5
  - +0.16: c5 dxc5 Qxd1+ Rxd1 Bxc5 O-O Bb4 Rc1 Rd8 Ne4
  - +0.21: a6 O-O Nbd7 a4 c5 Qb3 cxd4 Nxd4 a5 Qc2
  - +0.27: b6 O-O Nbd7 Qe2 Bb7 Rac1 Nh5 Bxe7 Qxe7 Ba6
- Fascia: 70 partite; vince il Bianco 38.6%, patta 11.4%, vince il Nero 50.0%
- Mosse più giocate: b5 54.3%, Nbd7 14.3%, c5 14.3%, Nd5 14.3%, Qb6 2.9%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b7b5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b8d7]] compare nel 14,3% delle partite tra giocatori da 2200 in su [[f:6]]. Per l'analisi la risposta è [[l:Q:e1g1]] [[f:7]], che arrocca [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bq1rk1/pp1nbpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"migliore","uci":"b8d7"} [5] {"a":"b8d7","b":"b7b5","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":14.285714285714285,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"frequenza","uci":"b8d7"} [7] {"pos":"r1bq1rk1/pp1nbpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R w KQ -","type":"migliore","uci":"e1g1"} [8] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/pp1nbpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R w KQ -","type":"effetto","uci":"e1g1"}

## Posizione 194: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7 7. e3 O-O 8. Bd3 dxc4 9. Bxc4 Nbd7

- FEN: `r1bq1rk1/pp1nbpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R w KQ -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.26: O-O a6 a4 c5 Re1 b6 Qe2 Bb7 Red1 Qc7
  - +0.24: a4 c5 O-O cxd4 Nxd4 Ne5 Be2 Bd7 Qb3 Qb6
  - +0.17: Be2 b6 Qc2 Bb7 O-O Nd5 Bxe7 Qxe7 Nxd5 exd5
  - +0.17: Rc1 Nd5 Bg3 Nxc3 bxc3 b6 O-O Bb7 Qe2 c5
  - +0.04: Qc2 b5 Be2 Bb7 O-O Rc8 Rfd1 b4 Na4 c5
- Fascia: 17 partite; vince il Bianco 52.9%, patta 0.0%, vince il Nero 47.1%
- Mosse più giocate: O-O 88.2%, a4 5.9%, Bg3 5.9%
- Fine della linea: dati-insufficienti
