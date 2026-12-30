# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game (Nero, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b4-queen-s-pawn-game-d2d4` (classica-tattica), albero `b4-queen-s-pawn-game-d2d4`
- Mosse da spiegare (segnate DA SPIEGARE): 16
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
- Avversario: **d4** (27.1%, 8936601 partite, solida) — DA SPIEGARE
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
- Fascia: 3710969 partite; vince il Bianco 50.5%, patta 6.4%, vince il Nero 43.1%
- Mosse più giocate: c4 42.9%, Bf4 18.2%, Nf3 17.5%, Nc3 7.1%, e3 5.7%
- Avversario: **c4** (42.9%, 1592500 partite, solida) — DA SPIEGARE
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
- Fascia: 1594033 partite; vince il Bianco 51.3%, patta 6.4%, vince il Nero 42.3%
- Mosse più giocate: e6 35.4%, c6 26.6%, dxc4 16.3%, Nf6 10.9%, e5 4.4%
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
- Fascia: 524505 partite; vince il Bianco 50.6%, patta 6.9%, vince il Nero 42.6%
- Mosse più giocate: Nc3 50.2%, Nf3 21.1%, cxd5 14.9%, e3 8.7%, g3 1.4%
- Avversario: **Nc3** (50.2%, 263555 partite, solida) — DA SPIEGARE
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
- Fascia: 267752 partite; vince il Bianco 50.5%, patta 6.6%, vince il Nero 43.0%
- Mosse più giocate: Nf6 62.8%, e6 16.4%, Bf5 9.4%, dxc4 5.6%, a6 2.0%
- La tua mossa: **dxc4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo pedone prende il pedone in c4 [[f:1]]. Accetti quello che il Bianco ha messo sul piatto, e l'analisi è d'accordo [[f:2]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apri anche la strada alla donna in d8 [[f:3]]. Resta sul tavolo anche [[l:P:g8f6]], quasi allo stesso livello [[f:2]][[f:4]]. Se il Bianco gioca [[l:Q:e2e3]], il pedone in e3 difende la casa d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}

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
- Avversario: **a4** (40.7%, 10465 partite, solida) — DA SPIEGARE
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi preferisce [[l:P:e2e3]], e questa mossa resta poco indietro [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a2a4]] compare nel 40,7% delle partite [[f:4]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 19,9% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:6]], che sfida il pedone in d4 [[f:7]].
  - Fatti: [1] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [3] {"a":"e2e3","b":"a2a4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [4] {"level":4,"percent":40.66604492111603,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":19.893495625713197,"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"}

## Posizione 37: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5 f5
  - +0.26: Nf6 Nf3 e6 e3 c5 Bxc4 cxd4 exd4 Nc6 O-O
  - +0.32: Bg4 h3 Bh5 g4 Bg6 Nf3 Nf6 h4 e6 h5
- Fascia: 10516 partite; vince il Bianco 52.8%, patta 5.2%, vince il Nero 42.0%
- Mosse più giocate: Nf6 19.9%, Bd7 15.7%, e6 11.8%, e5 11.3%, Bf5 9.5%
- La tua mossa: **e5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e5 controlla la casa f4: se l'alfiere in c1 si mette lì, può essere preso [[f:3]]. Il pedone, in e5, è indifeso [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:g8f6]], resta poco indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e5]] si gioca nell'11,3% dei casi [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e2e3]], che compare nel 49,9% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"statico"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":11.297071129707113,"pos":"rnbqkbnr/pp2pppp/2p5/8/P1pP4/2N5/1P2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"e7e5"} [9] {"level":4,"percent":49.91582491582491,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 49: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. a4 e5

- FEN: `rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Nf3 exd4 Qxd4 Qxd4 Nxd4 Nd7 e4 Ne5 Bf4 f6
  - 0.00: dxe5 Qxd1+ Kxd1 Na6 e4 Be6 f4 Rd8+ Ke2 f5
  - -0.48: e3 exd4 exd4 Be6 Nf3 Bb4 Ne5 Qe7 Be3 Nd7
- Fascia: 1188 partite; vince il Bianco 37.9%, patta 6.6%, vince il Nero 55.6%
- Mosse più giocate: e3 49.9%, dxe5 21.0%, d5 15.6%, Nf3 12.3%, e4 0.7%
- Avversario: **e3** (49.9%, 593 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in e3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 49,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e5d4]], compare nell'80,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"e2e3","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":49.91582491582491,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N5/1P2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":80.67226890756302,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [8] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e5d4"}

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
- La tua mossa: **exd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c8e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e5d4]] compare nell'80,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e3d4]], compare nell'89,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e5d4"} [3] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"c8e6","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":80.67226890756302,"pos":"rnbqkbnr/pp3ppp/2p5/4p3/P1pP4/2N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":4,"percent":89.58333333333334,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e3d4"}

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
- Avversario: **exd4** (89.6%, 430 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1d4]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,6% delle partite [[f:7]]. Aspettati [[l:Q:c8e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 73,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e3d4"} [4] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e3d4"} [6] {"a":"e3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.58333333333334,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pp4/2N1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"level":4,"percent":73.54988399071925,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [9] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8e6"}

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
- La tua mossa: **Be6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa dell'alfiere in e6 [[f:1]]. Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il pedone in c4, sotto il tiro dell'alfiere in f1, riceve la difesa dell'alfiere in e6 [[f:1]]. Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8e7]], che resta più indietro [[f:5]][[f:6]]. [[l:P:c8e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 73,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nell'89,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f1","casa":"c4","chi":"b","con":"b","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [2] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8e6"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8e6"} [6] {"a":"c8e6","b":"d8e7","distacco":"sensibile","pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":73.54988399071925,"pos":"rnbqkbnr/pp3ppp/2p5/8/P1pP4/2N5/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"level":4,"percent":89.58990536277602,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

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
- Avversario: **Nf3** (89.6%, 284 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1h3]], resta poco indietro [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8b4]], compare nel 52,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"g1h3","distacco":"piccolo","pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.58990536277602,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N5/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":52.861952861952865,"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rn1qkbnr/pp3ppp/2p1b3/8/P1pP4/2N2N2/1P3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"}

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
- La tua mossa: **Bb4** (regola: migliore) — DA SPIEGARE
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
- Avversario: **Ne5** (39.5%, 62 partite, solida) — DA SPIEGARE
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
- La tua mossa: **Qe7** (regola: migliore) — DA SPIEGARE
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
