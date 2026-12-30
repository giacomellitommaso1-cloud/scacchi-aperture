# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b3-queen-s-pawn-game-d2d4` (classica-tattica), albero `b3-queen-s-pawn-game-d2d4`
- Mosse da spiegare (segnate DA SPIEGARE): 16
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
- Avversario: **d4** (23.9%, 17604451 partite, solida) — DA SPIEGARE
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
- La tua mossa: **d5** (regola: identita) — DA SPIEGARE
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
- Avversario: **c4** (33.1%, 2954694 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone bianco in c4 sfida il tuo pedone in d5 [[f:1]]. La tua risposta è [[l:Q:c7c6]], che dà sostegno al centro [[f:2]].
  - Approfondita: Il Bianco attacca il centro dal fianco: il pedone in c4 sfida quello in d5 [[f:1]]. La casa c2 si libera e la donna bianca in d1 ha strada [[f:3]]. Questo è il «Gambetto di Donna» («Queen's Gambit») [[f:4]]. La tua mossa è [[l:Q:c7c6]], e così il pedone in d5 è difeso [[f:2]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"}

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
- La tua mossa: **c6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c6 difende il tuo pedone in d5, attaccato dal pedone in c4 [[f:1]]. È la porta della «Difesa Slava» («Slav Defense») [[f:2]].
  - Approfondita: Sostegno prima di tutto: il pedone in d5 era attaccato, e il pedone in c6 lo difende [[f:1]]. La casa c7 si libera e si apre la strada alla donna in d8 [[f:3]]. La posizione si chiama «Difesa Slava» [[f:2]]. Il Bianco può rispondere con [[l:Q:b1c3]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"9a02478e7c","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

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
- Avversario: **Nc3** (50.6%, 345310 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo bianco esce in c3 e da lì controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:d5c4]] [[f:3]].
  - Approfondita: Un cavallo in campo che guarda il centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d5c4]]: il pedone lascia il centro e prende quello in c4 [[f:3]]. Così il pedone bianco in c4 sparisce e al suo posto c'è il tuo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], quasi allo stesso livello [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 13: 1. d4 d5 2. c4 c6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: dxc4 e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3
  - +0.22: Nf6 cxd5 cxd5 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+
  - +0.22: e6 Nf3 Nf6 e3 Nbd7 Be2 Bd6 Qc2 O-O O-O
  - +0.47: a6 e4 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bb4+ Bd2
- Fascia: 347638 partite; vince il Bianco 51.5%, patta 4.6%, vince il Nero 43.9%
- Mosse più giocate: Nf6 50.9%, Bf5 17.7%, e6 16.4%, dxc4 7.7%, a6 1.7%
- La tua mossa: **dxc4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo pedone prende il pedone in c4 [[f:1]]. Accetti quello che il Bianco ha messo sul piatto, e l'analisi è d'accordo [[f:2]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apri anche la strada alla donna in d8 [[f:3]]. Resta sul tavolo anche [[l:P:g8f6]], quasi allo stesso livello [[f:2]][[f:4]]. Se il Bianco gioca [[l:Q:e2e3]], il pedone in e3 difende la casa d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}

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
- Avversario: **e4** (47.4%, 23846 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone bianco in e4 occupa il centro [[f:1]]. La tua risposta è [[l:Q:b7b5]], che difende il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: Il Bianco costruisce un centro grande, con il pedone in e4 che guarda d5 [[f:1]][[f:4]]. La tua mossa è [[l:Q:b7b5]], un pedone che va in soccorso di quello in c4 [[f:3]]. La casa e2 si libera e il Bianco ha più spazio per l'alfiere in f1 e la donna in d1 [[f:5]]. Se il tuo alfiere in c8 si mette in f5, può essere preso [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"level":3,"percent":57.36255602615239,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [3] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [6] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}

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
- La tua mossa: **b5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in b5 difende il tuo pedone in c4, attaccato dall'alfiere in f1 [[f:1]]. Lasciando b7, apre anche la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Il pedone in c4 era nel mirino dell'alfiere, e ora ha il suo difensore [[f:1]]. Intanto la casa b7 si libera per l'alfiere in c8 [[f:2]]. Il pedone in b5 controlla anche la casa a4: se il cavallo in c3 va lì, può essere preso [[f:3]]. Il Bianco può continuare con [[l:Q:a2a4]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"p","da":"b5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [3] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pPP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b7b5"} [4] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"}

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
- Avversario: **a4** (43.3%, 9109 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco spinge sul lato, in a4, contro il tuo pedone in b5. La tua risposta è [[l:Q:b5b4]], che attacca il cavallo in c3 [[f:1]].
  - Approfondita: Il pedone bianco in a4 va a stuzzicare i tuoi pedoni sul lato. La tua mossa è [[l:Q:b5b4]]: invece di difendere, il pedone avanza e attacca il cavallo in c3 [[f:1]]. Il cavallo vale più di un pedone, quindi il Bianco ha un pezzo sotto tiro [[f:1]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], poco indietro rispetto ad a4 [[f:2]][[f:3]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/p3pppp/2p5/1p6/P1pPP3/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b5b4"} [2] {"pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"g1f3","distacco":"piccolo","pos":"rnbqkbnr/p3pppp/2p5/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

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
- La tua mossa: **b4** (regola: migliore) — DA SPIEGARE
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
- Avversario: **Na2** (64.2%, 1604 partite, solida) — DA SPIEGARE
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
- La tua mossa: **Nf6** (regola: migliore) — DA SPIEGARE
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
- Avversario: **e5** (61.4%, 94 partite, solida) — DA SPIEGARE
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
- La tua mossa: **Nd5** (regola: migliore) — DA SPIEGARE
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
- Avversario: **Bxc4** (100.0%, 86 partite, solida) — DA SPIEGARE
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
- La tua mossa: **a5** (regola: migliore) — DA SPIEGARE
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
