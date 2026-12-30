# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game (Nero, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b5-queen-s-pawn-game-d2d4` (classica-tattica), albero `b5-queen-s-pawn-game-d2d4`
- Mosse da spiegare (segnate DA SPIEGARE): 18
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
- Avversario: **d4** (30.1%, 584671 partite, solida) — DA SPIEGARE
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
- Fascia: 183980 partite; vince il Bianco 47.7%, patta 10.2%, vince il Nero 42.1%
- Mosse più giocate: c4 54.5%, Nf3 21.5%, Bf4 12.2%, Nc3 5.9%, e3 1.6%
- Avversario: **c4** (54.5%, 100341 partite, solida) — DA SPIEGARE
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
- Fascia: 100329 partite; vince il Bianco 48.3%, patta 10.3%, vince il Nero 41.4%
- Mosse più giocate: e6 48.0%, c6 31.1%, dxc4 10.9%, Nf6 2.9%, e5 2.5%
- La tua mossa: **c6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c6 difende il tuo pedone in d5, attaccato dal pedone in c4 [[f:1]]. È la porta della «Difesa Slava» («Slav Defense») [[f:2]].
  - Approfondita: Sostegno prima di tutto: il pedone in d5 era attaccato, e il pedone in c6 lo difende [[f:1]]. La casa c7 si libera e si apre la strada alla donna in d8 [[f:3]]. La posizione si chiama «Difesa Slava» [[f:2]]. Il Bianco può rispondere con [[l:Q:b1c3]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"9a02478e7c","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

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
- Avversario: **Nf3** (40.2%, 14692 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Modern Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 16,8% dei casi [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 41,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"c1785c05a5","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":16.83488498970451,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":41.25393934137104,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 11: 1. d4 d5 2. c4 c6 3. Nf3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.22: Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 Bd3 O-O O-O
  - +0.31: e6 e3 Nf6 Bd3 dxc4 Bxc4 c5 O-O a6 Be2
  - +0.39: a6 Nc3 Nf6 c5 Nbd7 Bf4 Nh5 Bd2 Nhf6 Qc2
- Fascia: 17216 partite; vince il Bianco 49.9%, patta 9.9%, vince il Nero 40.2%
- Mosse più giocate: Nf6 84.3%, e6 8.4%, Bf5 3.2%, dxc4 1.5%, Bg4 1.1%
- La tua mossa: **Nf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 41,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 47% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e2e3]] [[f:8]], che lasciando e2 apre la strada all'alfiere in f1 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":41.25393934137104,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":3,"percent":47.03318402928286,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [9] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}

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
- Avversario: **Nc3** (44.4%, 9791 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 49,9% delle partite [[f:7]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 32,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"68d002883f","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":49.87448057233432,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":4,"percent":32.11051824508573,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 37: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: e6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O
  - +0.30: a6 c5 b6 cxb6 Nbd7 a3 Qxb6 Na4 Qa5+ Bd2
  - +0.33: dxc4 a4 e6 e3 c5 Bxc4 Nc6 Qe2 cxd4 exd4
- Fascia: 17475 partite; vince il Bianco 49.3%, patta 9.6%, vince il Nero 41.1%
- Mosse più giocate: e6 41.8%, dxc4 26.7%, Bf5 10.7%, a6 8.0%, g6 7.3%
- La tua mossa: **e6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 23,3% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c1g5]], compare nel 51,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"9e3eed4c9e","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":23.33746826915968,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"}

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
- Avversario: **Bg5** (52.5%, 6532 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 51,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 58,1% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":3,"percent":58.09028980487242,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 83: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.14: h6 Bxf6 Qxf6 e3 Nd7 Be2 Be7 O-O O-O Rc1
  - +0.24: Be7 e3 O-O Qc2 Nbd7 cxd5 Nxd5 Bxe7 Qxe7 Nxd5
  - +0.26: Nbd7 cxd5 exd5 Qc2 Be7 e3 O-O Bd3 h6 Bh4
- Fascia: 6777 partite; vince il Bianco 50.1%, patta 8.9%, vince il Nero 40.9%
- Mosse più giocate: Be7 34.4%, Nbd7 32.7%, h6 13.8%, dxc4 12.4%, Bb4 3.3%
- La tua mossa: **h6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h7h6]] si gioca nel 7,5% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g5h4]], che compare nel 72,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g5f6]] [[f:7]], che prende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":7.471143075149763,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":72.3344191096634,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f6"} [8] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5f6"}

## Posizione 106: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6

- FEN: `rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.14: Bxf6 Qxf6 e3 Nd7 Be2 Qd8 O-O Be7 Rc1 O-O
  - 0.00: Bh4 dxc4 e4 g5 Bg3 b5 Be2 Bb7 h4 g4
  - -0.23: Bd2 dxc4 a4 c5 e3 Nc6 Bxc4 cxd4 exd4 Nxd4
- Fascia: 934 partite; vince il Bianco 47.4%, patta 7.6%, vince il Nero 45.0%
- Mosse più giocate: Bh4 58.9%, Bxf6 39.3%, Bf4 1.3%, Bd2 0.4%, e3 0.1%
- Avversario: **Bh4** (58.9%, 550 partite, solida) — DA SPIEGARE
  - Base (mossa): Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Semi-Slav Defense: Anti-Moscow Gambit» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Semi-Slav Defense: Anti-Moscow Gambit» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g5f6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g5h4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 58,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:d5c4]], che compare nel 60,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8e7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5h4"} [2] {"openingId":"1e897279b5","pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5f6"} [5] {"a":"g5f6","b":"g5h4","distacco":"minimo","pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":58.886509635974306,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"level":5,"percent":60.798548094373864,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [8] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [9] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"}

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
- La tua mossa: **Be7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d5c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:f8e7]] si vede nel 18,5% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 94,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"d5c4","distacco":"minimo","pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":18.51179673321234,"pos":"rnbqkb1r/pp3pp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"frequenza","uci":"f8e7"} [7] {"level":5,"percent":94.57364341085271,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 148: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7

- FEN: `rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.11: e3 O-O Qc2 Nbd7 a3 c5 dxc5 Nxc5 Rd1 Bd7
  - +0.01: cxd5 exd5 Qc2 O-O e3 Ne4 Bxe7 Qxe7 Bd3 Nxc3
  - 0.00: a4 a5 Rc1 b6 e3 Na6 Be2 O-O O-O Nb4
  - -0.09: Bxf6 Bxf6 e3 O-O Qc2 dxc4 Bxc4 c5 dxc5 Nd7
- Fascia: 129 partite; vince il Bianco 41.1%, patta 9.3%, vince il Nero 49.6%
- Mosse più giocate: e3 94.6%, cxd5 1.6%, Qc2 1.6%, a3 0.8%, c5 0.8%
- Avversario: **e3** (94.6%, 122 partite, solida) — DA SPIEGARE
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c4d5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 94,6% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 45% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":94.57364341085271,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":5,"percent":44.969199178644764,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 167: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 Be7 7. e3

- FEN: `rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.11: O-O Qc2 Nbd7 a3 Ne8 Bxe7 Qxe7 Bd3 dxc4 Bxc4
  - +0.11: b6 Bd3 Bb7 Qc2 dxc4 Bxc4 O-O O-O Nbd7 Rfd1
  - +0.12: Nbd7 Bd3 dxc4 Bxc4 O-O O-O b6 Qc2 Bb7 Rfd1
  - +0.20: a6 Qc2 Nbd7 cxd5 exd5 Bd3 O-O O-O Re8 Bg3
- Fascia: 487 partite; vince il Bianco 51.1%, patta 10.7%, vince il Nero 38.2%
- Mosse più giocate: O-O 45.0%, Nbd7 39.2%, Ne4 4.1%, dxc4 2.9%, b6 2.7%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b7b6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nel 45% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:f1d3]]: la trovi nel 31,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"b7b6","distacco":"minimo","pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":44.969199178644764,"pos":"rnbqk2r/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":31.908831908831907,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"migliore","uci":"f1e2"} [8] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1e2"}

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
- Avversario: **Bd3** (31.9%, 112 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:f1e2]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1d3]] compare nel 31,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8d7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 46,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d5c4]] [[f:9]], che prende il pedone in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"f1d3","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":31.908831908831907,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":5,"percent":46.55172413793103,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [9] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"migliore","uci":"d5c4"} [10] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"d5c4"}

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
- La tua mossa: **dxc4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c6c5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:d5c4]] compare nel 26,7% delle partite tra giocatori da 2200 in su [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d3c4]], compare nel 98,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"d5c4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"d5c4"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"migliore","uci":"d5c4"} [5] {"a":"d5c4","b":"c6c5","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":26.72413793103448,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/3p4/2PP3B/2NBPN2/PP3PPP/R2QK2R b KQ -","type":"frequenza","uci":"d5c4"} [7] {"level":5,"percent":98.38709677419355,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","top":true,"type":"frequenza","uci":"d3c4"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"migliore","uci":"d3c4"}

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
- Avversario: **Bxc4** (98.4%, 61 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende in c4 un pedone con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c4 un pedone con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:h4f6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d3c4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 98,4% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:b7b5]], che compare nel 54,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8d7]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"effetto","uci":"d3c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"effetto","uci":"d3c4"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","type":"migliore","uci":"d3c4"} [5] {"a":"d3c4","b":"h4f6","distacco":"piccolo","pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":98.38709677419355,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2pP3B/2NBPN2/PP3PPP/R2QK2R w KQ -","top":true,"type":"frequenza","uci":"d3c4"} [7] {"level":5,"percent":54.285714285714285,"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"migliore","uci":"b8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p1pn1p/8/2BP3B/2N1PN2/PP3PPP/R2QK2R b KQ -","type":"effetto","uci":"b8d7"}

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
- La tua mossa: **Nbd7** (regola: migliore) — DA SPIEGARE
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
