# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game (Nero, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b2-queen-s-pawn-game-d2d4` (sistema), albero `b2-queen-s-pawn-game-d2d4`
- Mosse da spiegare (segnate DA SPIEGARE): 14
- Metriche: solidità -8 cp, popolarità 57.2%, posizioni da imparare 12, copertura alla mossa 5 0.3%, S 0.78, T 0.00
- Pro: Scelta più comune: i giocatori da 1000 a 1399 fanno queste mosse di partenza con una frequenza del 57%, contro una del 10% per «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b2-queen-s-pawn-game-d2d4","type":"metrica","value":0.5721341711635571} [2] {"metric":"popularity","treeId":"b2-indian-defense-d2d4","type":"metrica","value":0.10287150527497141}
- Pro: Schema più ripetitivo: le tue prime 5 mosse sono le stesse nel 78% delle linee, contro il 38% di «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b2-queen-s-pawn-game-d2d4","type":"metrica","value":0.7784040005454961} [2] {"metric":"S","treeId":"b2-indian-defense-d2d4","type":"metrica","value":0.3777610676047163}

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
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l2`: scripts/data-repertori.ts, scaricata il 2026-12-18T01:37:51.196Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
- Avversario: **d4** (20.9%, 11842812 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco apre al centro: il pedone in d4 lo occupa e tiene d'occhio la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il pedone in d4 occupa subito una casa del centro [[f:1]]. Da lì controlla e5 [[f:2]]. Il Nero risponde più spesso con [[l:Q:d7d5]], più di una volta su due [[f:4]]. Un'altra strada è [[l:Q:g8f6]], che sviluppa il cavallo e tiene d'occhio il centro [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 11842813 partite; vince il Bianco 51.0%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: d5 57.2%, Nf6 10.3%, e6 8.2%, e5 7.4%, d6 3.3%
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
- Fascia: 6761753 partite; vince il Bianco 51.5%, patta 4.2%, vince il Nero 44.3%
- Mosse più giocate: Bf4 26.2%, c4 24.8%, Nf3 15.4%, Nc3 12.6%, e3 11.1%
- Avversario: **Bf4** (26.2%, 1774794 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 [[f:1]][[f:2]]. Il Nero può subito farsi sentire con [[l:Q:c7c5]] [[f:3]].
  - Approfondita: Con questa mossa si arriva al «Sistema Londra accelerato» («Queen's Pawn Game: Accelerated London System») [[f:4]]. Da f4 l'alfiere controlla la casa e5 [[f:1]][[f:2]]. La risposta che si vede di più è [[l:Q:b8c6]] [[f:5]]. Il Nero ha però anche [[l:Q:c7c5]], che sfida subito il pedone in d4 [[f:3]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [5] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"}

## Posizione 3: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 1771017 partite; vince il Bianco 52.7%, patta 4.2%, vince il Nero 43.1%
- Mosse più giocate: Nc6 37.8%, Nf6 20.4%, Bf5 14.4%, e6 13.4%, c5 2.9%
- La tua mossa: **c5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in c5 sfida il pedone bianco in d4 [[f:1]]. La si vede di rado, ma è la prima scelta dell'analisi: un bel colpo da avere in tasca [[f:2]][[f:3]].
  - Approfondita: Il Nero colpisce di lato: il pedone in c5 sfida quello in d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:4]]. Il Bianco risponde più spesso con [[l:Q:e2e3]], che dà un sostegno al pedone in d4 [[f:5]][[f:6]]. Se il Bianco gioca [[l:Q:e2e3]], la tua mossa è [[l:rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:g8f6]]: fuori il cavallo [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [3] {"level":2,"percent":2.943393541676901,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [5] {"level":2,"percent":41.06854263713281,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [7] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 8: 1. d4 d5 2. Bf4 c5

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.06: e3 Nc6 Nf3 cxd4 exd4 Nf6 Nbd2 Qb6 Nb3 Bg4
  - 0.00: Nc3 Nc6 e4 cxd4 exd5 dxc3 dxc6 Qxd1+ Rxd1 bxc6
  - 0.00: c3 Nf6 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: dxc5 e6 e4 Nc6 exd5 exd5 Nc3 Nf6 Nb5 Bxc5
  - -0.04: Nf3 cxd4 c3 dxc3 Nxc3 e6 e4 dxe4 Qxd8+ Kxd8
- Fascia: 52595 partite; vince il Bianco 47.8%, patta 3.5%, vince il Nero 48.6%
- Mosse più giocate: e3 41.1%, c3 22.2%, dxc5 15.7%, Nf3 13.9%, Nc3 4.2%
- Avversario: **e3** (41.1%, 21600 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e3 dà un difensore al pedone in d4, attaccato da quello in c5 [[f:1]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco mette un pedone di sostegno in e3 [[f:1]]. Il Nero può rispondere con [[l:Q:b8c6]] [[f:3]]. Nel repertorio invece c'è [[l:Q:g8f6]], che sviluppa il cavallo [[f:4]]. Da lì tiene d'occhio la casa e4 [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"level":2,"percent":40.530267915082966,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [4] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 13: 1. d4 d5 2. Bf4 c5 3. e3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nf3 e6 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - 0.00: Nc6 Nf3 cxd4 exd4 Bf5 c4 e6 Nc3 Bb4 cxd5
  - 0.00: cxd4 exd4 Nc6 Nf3 Bf5 c4 e6 Nc3 Bb4 cxd5
- Fascia: 21574 partite; vince il Bianco 48.2%, patta 3.7%, vince il Nero 48.1%
- Mosse più giocate: Nc6 40.5%, cxd4 23.0%, e6 10.0%, Nf6 9.2%, c4 5.0%
- La tua mossa: **Nf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e controlla la casa e4 [[f:1]][[f:2]]. Il Nero mette così un altro pezzo al lavoro [[f:1]].
  - Approfondita: Il cavallo si sviluppa in f6 e da lì sorveglia e4 [[f:1]][[f:2]]. La risposta più frequente del Bianco è [[l:Q:c2c3]] [[f:3]]. Lasciando c2, quel pedone offre una strada alla donna bianca [[f:4]]. Se il Bianco gioca [[l:Q:c2c3]], la tua mossa è [[l:rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -:d8b6]], con la donna che punta subito il pedone in b2 [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [5] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 15: 1. d4 d5 2. Bf4 c5 3. e3 Nf6

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd2 Nc6 Ngf3 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: dxc5 e6 b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6
- Fascia: 14238 partite; vince il Bianco 44.8%, patta 3.2%, vince il Nero 52.0%
- Mosse più giocate: c3 47.3%, Nf3 21.3%, dxc5 10.8%, c4 4.7%, Bb5+ 4.3%
- Avversario: **c3** (47.3%, 6728 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco mette un pedone in c3 e, lasciando c2, apre la strada alla donna in d1 [[f:1]]. La tua mossa ora è [[l:Q:d8b6]]: la donna punta subito il pedone in b2 [[f:2]].
  - Approfondita: Qui c'è un particolare da notare: con [[l:Q:d8b6]] la donna nera attacca il pedone in b2, che nessun pezzo protegge [[f:2]]. La stessa mossa dà un difensore al tuo pedone in c5, attaccato da quello in d4 [[f:3]]. Due compiti con una mossa sola [[f:2]][[f:3]]. Molti però preferiscono prima [[l:Q:b8c6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"level":2,"percent":44.79727069938328,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"}

## Posizione 17: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Qb6 Qc2 Nc6 Nf3 g6 h3 Bf5 dxc5 Qxc5 Qb3
  - 0.00: Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2 Nd4 Ne4 Qc1
  - 0.00: e6 Nf3 Bd6 Bb5+ Nc6 O-O O-O Bxc6 bxc6 Bxd6
  - +0.14: Bg4 Nf3 Nc6 Nbd2 e6 Qb3 Qc8 Nh4 Bh5 h3
  - +0.21: Bd7 Nd2 Qb6 Ngf3 e6 Qc2 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 7621 partite; vince il Bianco 45.7%, patta 3.0%, vince il Nero 51.2%
- Mosse più giocate: Nc6 44.8%, e6 14.7%, Qb6 11.5%, cxd4 10.1%, Bf5 7.5%
- La tua mossa: **Qb6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna in b6 fa due lavori: attacca il pedone in b2, che nessuno protegge [[f:1]]. E intanto difende il tuo pedone in c5 [[f:2]].
  - Approfondita: La donna lavora su due fronti: punta il pedone in b2, rimasto senza difensori [[f:1]]. Nello stesso tempo dà sostegno al pedone in c5, sotto il tiro di d4 [[f:2]]. Il Bianco può rispondere con [[l:Q:d1c2]], che protegge b2 [[f:3]]. Se il Bianco gioca [[l:Q:d1b3]], una possibile continuazione è [[l:rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -:c5c4]], con il pedone che attacca la donna bianca [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [5] {"kind":"attacca","params":{"casa":"b3","con":"p","da":"c4","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/1QP1P3/PP3PPP/RN2KBNR b KQkq -","type":"effetto","uci":"c5c4"}

## Posizione 18: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Qb3 c4 Qc2 g6 Nf3 Bf5 Qc1 Nc6 h3 Bg7
  - -0.05: Qc2 Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7
  - -0.11: Qc1 Nc6 Nf3 Nh5 dxc5 Qxc5 Bc7 d4 Be2 dxe3
  - -0.21: Qe2 Nc6 dxc5 Qxc5 Nf3 g6 Nbd2 a6 Qd1 Bg7
  - -0.21: b3 cxd4 exd4 Bf5 Nf3 e6 a4 Nc6 Be2 h6
- Fascia: 880 partite; vince il Bianco 31.9%, patta 1.5%, vince il Nero 66.6%
- Mosse più giocate: Qc2 26.7%, Qb3 25.6%, b3 19.2%, Nf3 6.7%, Nd2 4.7%
- Avversario: **Qc2** (26.7%, 235 partite, solida) — DA SPIEGARE
  - Base (mossa): La donna bianca corre a proteggere il pedone in b2 e intanto guarda la casa e4 [[f:1]][[f:2]]. Il Nero può continuare a sviluppare: tocca al cavallo con [[l:Q:b8c6]] [[f:3]].
  - Approfondita: Il Bianco risolve il problema di b2 mettendoci la donna di guardia [[f:1]]. Da c2 la donna controlla anche la casa e4 [[f:2]]. La tua mossa è [[l:Q:b8c6]]. Il cavallo entra in gioco e tiene d'occhio d4 ed e5 [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 19: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.21: Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7 Bd3
  - -0.01: g6 a4 Nc6 a5 Qd8 Bb5 Nh5 dxc5 Bg7 Bg3
  - +0.10: Bd7 Nf3 Nh5 Be5 Nc6 h4 Nf6 Nbd2 e6 Bf4
  - +0.14: Nh5 Be5 Nc6 Be2 Nf6 Nf3 g6 dxc5 Qxc5 Bxf6
  - +0.17: e6 a4 Nc6 Be2 Bd7 Nd2 Rc8 Qb1 h6 Qa2
- Fascia: 258 partite; vince il Bianco 31.8%, patta 1.2%, vince il Nero 67.1%
- Mosse più giocate: Nc6 61.6%, e6 8.1%, g6 7.8%, Bf5 6.6%, cxd4 6.2%
- La tua mossa: **Nc6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Esce anche l'altro cavallo: da c6 controlla le case d4 ed e5 [[f:1]][[f:2]]. Un altro pezzo si unisce alla partita con lo sguardo al centro [[f:2]].
  - Approfondita: Il cavallo in c6 punta sulle case d4 ed e5 [[f:1]][[f:2]]. La risposta più frequente del Bianco è [[l:Q:g1f3]], poco meno di una volta su due [[f:3]]. Anche quel cavallo dà un difensore al pedone in d4 [[f:4]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -:g7g6]]: lasciando g7, il pedone fa strada all'alfiere in f8 [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"level":2,"percent":45.412844036697244,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 20: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 g6 h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5
  - -0.08: Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 e6 Ngf3 Bd7
  - -0.28: Be2 Bf5 dxc5 Bxc2 cxb6 e5 Bg3 axb6 Nf3 Nd7
- Fascia: 218 partite; vince il Bianco 24.8%, patta 1.8%, vince il Nero 73.4%
- Mosse più giocate: Nf3 45.4%, Nd2 27.5%, Bd3 15.6%, b3 2.3%, Na3 1.8%
- Avversario: **Nf3** (45.4%, 99 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo bianco esce in f3 e protegge il pedone in d4 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:g7g6]] [[f:4]].
  - Approfondita: Il Bianco fa uscire il cavallo in f3: da lì difende il pedone in d4, che il tuo pedone in c5 attacca [[f:2]]. Dalla stessa casa il cavallo guarda anche e5 [[f:1]][[f:3]]. La tua mossa è [[l:Q:g7g6]] [[f:4]]. Lasciando g7, quel pedone apre la strada all'alfiere in f8, che il turno dopo può entrare in gioco [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g7g6"} [5] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 21: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - 0.00: g6 Nbd2 Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3
  - 0.00: Nh5 Be5 f6 dxc5 Qxc5 Bd4 Qa5 b4 Qc7 c4
  - +0.08: cxd4 exd4 Bf5 Qb3 e6 Nbd2 Be7 Nh4 Qxb3 axb3
  - +0.15: Bg4 dxc5 Qxc5 Nbd2 Bxf3 Nxf3 e6 Rc1 Qb6 Bd3
  - +0.21: Bd7 Nbd2 Rc8 dxc5 Qxc5 Qb3 Nh5 Be5 f6 Bd4
- Fascia: 515 partite; vince il Bianco 27.8%, patta 2.7%, vince il Nero 69.5%
- Mosse più giocate: Bf5 32.4%, Nh5 19.2%, g6 17.1%, cxd4 8.2%, Bg4 8.2%
- La tua mossa: **g6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Lasciando g7, il pedone apre la strada all'alfiere in f8 [[f:1]]. Se il Bianco gioca [[l:Q:b1d2]], la tua mossa è [[l:r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -:f8g7]], e tra re e torre non resta nessun pezzo [[f:2]].
  - Approfondita: Con il pedone in g6 l'alfiere nero ha il suo posto pronto in g7 [[f:5]]. Una possibile continuazione è [[l:Q:b1d2]], con l'altro cavallo che entra in gioco [[f:3]][[f:4]]. In quel caso la tua mossa è [[l:r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -:f8g7]] [[f:5]]. A quel punto tra il re e la torre è tutto libero: l'arrocco corto è a portata di mano [[f:2]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1d2"} [4] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [5] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 22: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6

- FEN: `r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.01: Nbd2 Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3 f5
  - 0.00: h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5 Be3 f5
  - -0.08: a4 Bg7 Nbd2 Bf5 dxc5 Qxc5 Qb3 O-O Qb5 Qb6
  - -0.13: Na3 Bg7 Be2 a6 O-O O-O h3 Bf5 Qb3 Qa7
  - -0.22: Be2 Nh5 Be5 f6 Bg3 cxd4 cxd4 e5 Nc3 Bf5
- Fascia: 92 partite; vince il Bianco 23.9%, patta 2.2%, vince il Nero 73.9%
- Mosse più giocate: Nbd2 40.2%, Be2 16.3%, Bd3 13.0%, Ne5 8.7%, h3 7.6%
- Avversario: **Nbd2** (40.2%, 37 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco completa un altro passo di sviluppo: il cavallo esce in d2 e guarda la casa e4 [[f:1]][[f:2]]. Tu rispondi con [[l:Q:f8g7]] e anche l'alfiere entra in gioco [[f:3]].
  - Approfondita: Il secondo cavallo bianco esce in d2 e tiene d'occhio e4 [[f:1]][[f:2]]. Si avvicina così anche l'arrocco dalla parte della donna [[f:4]]. La tua mossa è [[l:Q:f8g7]], che fa uscire l'alfiere [[f:3]]. Intanto libera la strada per l'arrocco corto [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [4] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [5] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 23: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6 7. Nbd2

- FEN: `r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3 f5 Nb3
  - +0.04: Nh5 Be5 f6 dxc5 Qxc5 Nb3 Qb6 Bd4 Nxd4 cxd4
  - +0.18: Bf5 dxc5 Qxc5 Qb3 Na5 Qd1 Qc8 Nd4 a6 Qa4+
  - +0.22: cxd4 exd4 Nh5 Be3 Bg7 Be2 Qc7 Nb3 Nf4 Bf1
  - +0.25: Bd7 h3 Bg7 a4 Bf5 dxc5 Qxc5 Qb3 O-O g4
- Fascia: 49 partite; vince il Bianco 26.5%, patta 2.0%, vince il Nero 71.4%
- Mosse più giocate: Bf5 57.1%, Bg7 32.7%, Nh5 10.2%
- La tua mossa: **Bg7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g7 e l'ultima casa tra il re e la torre si libera [[f:1]][[f:2]]. Ora l'arrocco corto ha la strada libera [[f:2]].
  - Approfondita: Il Nero fa uscire l'alfiere in g7: tra il re e la torre dalla parte del re è tutto libero [[f:1]][[f:2]]. Per il Bianco una possibile continuazione è [[l:Q:h2h3]] [[f:3]]. In quel caso una possibile continuazione è [[l:r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN1P/PPQN1PP1/R3KB1R b KQkq -:e8g8]], e il re nero va al riparo [[f:4]]. Il Bianco può anche sviluppare l'alfiere con [[l:Q:f1d3]] o [[l:Q:f1e2]] [[f:5]][[f:6]]. Qui finisce la linea da imparare: bel lavoro.
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -","type":"migliore","uci":"h2h3"} [4] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN1P/PPQN1PP1/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [5] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -","type":"effetto","uci":"f1d3"} [6] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 24: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6 7. Nbd2 Bg7

- FEN: `r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.08: h3 O-O Be2 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.10: Be2 O-O h3 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.13: a4 Bf5 dxc5 Qxc5 Qb3 O-O Qb5 Nd7 Nb3 Bxc3+
- Fascia: 17 partite; vince il Bianco 29.4%, patta 0.0%, vince il Nero 70.6%
- Mosse più giocate: Bd3 35.3%, Be2 23.5%, b3 17.6%, Ne5 11.8%, c4 5.9%
- Fine della linea: dati-insufficienti
