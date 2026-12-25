# Scheda dei fatti (ridotta: linea principale ed errori utili): Caro-Kann Defense (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `b3-caro-kann-defense-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -12 cp, popolarità 8.6%, posizioni da imparare 39, copertura alla mossa 5 17.9%, S 0.17, T 0.00

## Obiettivo e piani

- Linea più giocata dai Maestri: d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O Ne7 Nbd2 h6
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 86%, d5e4 27%, e4d5 16%, c6d5 16%, c2c4 9%, c6c5 7%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Bf5 39%, Bianco Nc3 34%, Bianco Nf3 28%, Bianco Ne4 27%, Bianco Ng3 15%, Nero Bg6 15%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:d2d4 d7d5 e4e5 c8f5 g1f3 e7e6 f1e2 b8d7 e1g1 g8e7 b1d2 h7h6]]. Qui il vantaggio è del Bianco, ma è leggero [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:d2d4 d7d5 e4e5 c8f5 g1f3 e7e6 f1e2 b8d7 e1g1 g8e7 b1d2 h7h6]]. Qui il vantaggio è del Bianco, ma è leggero [[f:1]]. Alla fine di questa linea il Bianco ha un leggero vantaggio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r2qkb1r/pp1nnpp1/2p1p2p/3pPb2/3P4/5N2/PPPNBPPP/R1BQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 73748576 partite; vince il Bianco 49.5%, patta 4.3%, vince il Nero 46.2%
- Mosse più giocate: e4 65.5%, d4 23.9%, c4 2.6%, Nf3 2.4%, e3 1.2%
- Avversario: **e4** (65.5%, 48306652 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, apre la strada all'alfiere in f1 e alla donna in d1 [[f:3]].
  - Approfondita: Un pedone si piazza subito al centro, in e4 [[f:1]]. Da lì ha l'occhio su d5 [[f:2]]. La risposta che si vede di più è [[l:Q:e7e5]] [[f:4]]. Il Nero ha anche [[l:Q:c7c5]], che dal fianco controlla la casa d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"level":2,"percent":60.0237314154908,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [5] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 1: 1. e4

- FEN: `rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5
  - +0.27: c6 d4 d5 e5 c5 Nf3 cxd4 Nxd4 Nc6 Nxc6
  - +0.32: c5 Nf3 Nc6 Bb5 e6 O-O Nge7 d4 cxd4 Nxd4
  - +0.40: e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+
  - +0.45: d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 a4 Be7 Bc4
- Fascia: 48306652 partite; vince il Bianco 49.3%, patta 4.2%, vince il Nero 46.5%
- Mosse più giocate: e5 49.8%, c5 14.3%, e6 8.9%, c6 8.6%, d5 8.0%
- La tua mossa: **c6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in c6 controlla la casa d5 [[f:1]]. È la Difesa Caro-Kann (Caro-Kann Defense) [[f:2]].
  - Approfondita: Il pedone in c6 guarda d5 [[f:1]]. La casa c7 si libera e la donna in d8 ha la linea aperta [[f:3]]. Il pedone controlla anche b5, una delle case dell'alfiere in f1 [[f:4]]. L'analisi preferisce [[l:P:e7e5]], con una differenza minima [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:7]]. Una possibile continuazione per il Bianco è [[l:Q:d2d4]] [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"f67df0f28b","pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"kind":"controlla-casa","params":{"casa":"b5","chi":"f1","da":"c6","pezzo":"b"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"c7c6","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [8] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 2: 1. e4 c6

- FEN: `rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.31: d4 d5 e5 c5 Nf3 cxd4 Nxd4 Nc6 Nxc6 bxc6
  - +0.22: Nf3 d5 Nc3 dxe4 Nxe4 Nf6 Qe2 Nxe4 Qxe4 Qa5
  - +0.19: Nc3 d5 Nf3 dxe4 Nxe4 Nf6 Qe2 Nxe4 Qxe4 Qa5
  - +0.19: d3 d5 Nf3 dxe4 dxe4 Qxd1+ Kxd1 Nf6 Nbd2 g6
  - +0.17: c3 d5 e5 Bf5 d4 e6 Nf3 c5 Be3 Qb6
- Fascia: 4144786 partite; vince il Bianco 46.9%, patta 4.4%, vince il Nero 48.7%
- Mosse più giocate: d4 44.3%, Nf3 29.2%, Bc4 8.8%, Nc3 6.1%, f4 3.2%
- Avversario: **d4** (44.3%, 1834792 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il Bianco mette il pedone in d4 [[f:1]]. Da lì controlla e5 [[f:2]]. L'analisi la sceglie per prima, con [[l:P:g1f3]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:d7d5]] [[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 3: 1. e4 c6 2. d4

- FEN: `rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 e5 c5 dxc5 e6 a3 Bxc5 Qg4 Ne7 Bd3
  - +0.52: a6 Bd3 d5 e5 c5 dxc5 e6 Nc3 Bd7 Qg4
  - +0.53: d6 Nc3 e5 f4 Be7 Nf3 exd4 Qxd4 Nf6 b3
  - +0.63: e6 Nf3 d5 Nbd2 Nf6 e5 Nfd7 c3 c5 Bd3
  - +0.63: g6 Be2 Bg7 f4 d5 e5 Nh6 c3 O-O Nf3
- Fascia: 1965597 partite; vince il Bianco 48.7%, patta 4.4%, vince il Nero 46.9%
- Mosse più giocate: d5 94.3%, e6 1.8%, d6 1.7%, g6 0.5%, Nf6 0.3%
- La tua mossa: **d5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Si aprono le strade: lasciando d7, il Nero libera l'alfiere in c8 e la donna in d8 [[f:2]].
  - Approfondita: Ora il pedone in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera: alfiere in c8 e donna in d8 hanno la strada aperta [[f:2]]. Controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. La posizione è in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 6: 1. e4 c6 2. d4 d5

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.27: Nd2 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O
  - +0.25: e5 Bf5 Be2 e6 Nf3 c5 Be3 cxd4 Nxd4 Ne7
  - +0.25: Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O
  - +0.20: f3 e6 Nc3 Nd7 a3 b5 Bd3 a6 Be3 dxe4
  - +0.15: exd5 cxd5 Bd3 Nc6 c3 e5 dxe5 Nxe5 Qe2 Qe7
- Fascia: 1885138 partite; vince il Bianco 48.5%, patta 4.4%, vince il Nero 47.1%
- Mosse più giocate: e5 47.3%, exd5 24.6%, Nc3 20.8%, f3 2.8%, Nd2 2.4%
- Avversario: **e5** (47.3%, 890840 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone si spinge in e5 e si toglie dall'attacco del pedone in d5 [[f:1]]. È la variante di Avanzamento [[f:2]].
  - Approfondita: Il Bianco non scambia: il pedone in e5 si mette al sicuro [[f:1]]. Da lì controlla f6, una delle case del cavallo in g8 [[f:3]]. L'analisi preferisce [[l:P:b1d2]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Il nome è Caro-Kann Avanzamento (Caro-Kann Defense: Advance Variation) [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c8f5]] [[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"openingId":"b068ea3b3f","pos":"rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [3] {"kind":"controlla-casa","params":{"casa":"f6","chi":"g8","da":"e5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 9: 1. e4 c6 2. d4 d5 3. e5

- FEN: `rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.15: Bf5 Nf3 e6 c3 c5 Be2 Nc6 O-O a6 Be3
  - +0.23: c5 dxc5 e6 a3 Bxc5 Qg4 Ne7 Bd3 Nd7 Nf3
  - +0.43: e6 c3 c5 Nf3 Nc6 Bd3 Nge7 O-O cxd4 cxd4
  - +0.57: a6 Bd3 c5 dxc5 e6 Nc3 Qc7 Na4 Bd7 Nb6
- Fascia: 914419 partite; vince il Bianco 47.1%, patta 4.3%, vince il Nero 48.6%
- Mosse più giocate: Bf5 57.2%, c5 33.7%, e6 4.8%, f6 1.6%, a6 0.8%
- La tua mossa: **c5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in c5 sfida il pedone in d4 [[f:1]]. Attenzione: in c5 non ha difensori [[f:2]].
  - Approfondita: Il pedone in c5 sfida quello in d4 [[f:1]]. Il pedone in c5 però resta senza difensori [[f:2]]. L'analisi preferisce [[l:P:c8f5]], con una differenza minima [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]]. Una possibile continuazione è [[l:Q:g1f3]], con il cavallo che difende il pedone in d4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c6c5"} [2] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [4] {"a":"c8f5","b":"c6c5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 16: 1. e4 c6 2. d4 d5 3. e5 c5

- FEN: `rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.32: Nf3 cxd4 Nxd4 Nc6 Nxc6 bxc6 Bd3 e6 O-O Ne7
  - +0.28: dxc5 e6 a3 Bxc5 Qg4 Ne7 Nf3 Ng6 Bd3 Nc6
  - +0.21: c3 Nc6 Be2 Bf5 Nf3 e6 O-O Bg6 Be3 cxd4
  - +0.12: Nc3 Nc6 dxc5 e6 Nf3 Bxc5 Bd3 f6 Qe2 fxe5
  - 0.00: c4 cxd4 Nf3 e6 cxd5 Qxd5 Qxd4 Nc6 Qa4 Bb4+
- Fascia: 308171 partite; vince il Bianco 44.8%, patta 4.3%, vince il Nero 50.9%
- Mosse più giocate: c3 53.0%, Nf3 21.4%, dxc5 11.6%, Bb5+ 5.1%, Be3 3.4%
- Avversario: **c3** (53.0%, 163423 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in c3 difende il pedone in d4, attaccato dal pedone in c5 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco sostiene il centro con il pedone in c3 [[f:1]]. Lasciando c2, apre la linea della donna in d1 [[f:3]]. L'analisi preferisce [[l:P:g1f3]], e la differenza è minima [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:b8c6]] [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c2c3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 23: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3

- FEN: `rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: Nc6 Be2 a6 a3 Bf5 Be3 e6 Nd2 Be7 Ngf3
  - +0.53: cxd4 cxd4 Nc6 Nc3 Bf5 Be3 e6 Rc1 Nge7 a3
  - +0.56: e6 Nf3 Nc6 Be2 Nge7 Na3 cxd4 cxd4 Nf5 O-O
  - +0.69: Bd7 Nf3 cxd4 cxd4 Nc6 Nc3 Bg4 Be3 e6 h3
  - +0.80: Qc7 Be3 e6 Bd3 Nc6 Ne2 f6 f4 Nh6 O-O
- Fascia: 164985 partite; vince il Bianco 44.5%, patta 4.5%, vince il Nero 51.0%
- Mosse più giocate: Nc6 72.1%, cxd4 16.4%, Bf5 6.0%, e6 3.0%, a6 1.1%
- La tua mossa: **Nc6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo di b8 esce in c6 [[f:1]]. Da lì guarda d4 ed e5 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:c5d4]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:f1e2]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"c5d4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1e2"} [7] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 34: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6

- FEN: `r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be2 Bf5 Nf3 e6 O-O cxd4 Nxd4 Nge7 Nxf5 Nxf5
  - +0.15: a3 Bf5 Be3 e6 dxc5 f6 exf6 Nxf6 Bb5 Be7
  - +0.12: h3 Bf5 dxc5 Nxe5 Nf3 Nxf3+ Qxf3 Qd7 a4 a6
  - +0.05: Bb5 Qa5 Bxc6+ bxc6 dxc5 Qxc5 Ne2 Nh6 O-O Ng4
  - 0.00: Nf3 cxd4 cxd4 Bg4 Be2 e6 O-O Nge7 Nbd2 a5
- Fascia: 118856 partite; vince il Bianco 43.5%, patta 4.5%, vince il Nero 52.0%
- Mosse più giocate: Nf3 56.0%, Bb5 21.2%, Be3 7.5%, f4 5.3%, h3 3.0%
- Avversario: **Nf3** (56.0%, 66555 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e difende il pedone in d4, attaccato dal pedone in c5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa un cavallo in f3 [[f:1]]. Protegge il pedone in d4 [[f:2]]. L'analisi preferisce [[l:P:f1e2]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:c5d4]], con il pedone che prende il pedone, e il Bianco può riprendere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"g1f3","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [7] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"}

## Posizione 45: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3

- FEN: `r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-cloud-eval`:
  - 0.00: cxd4 cxd4 Bg4 Be3 e6 Bd3 Bb4+ Nc3 f6 h3
  - +0.41: a6 dxc5 Bg4 Qb3 Qc7 Qxd5 e6 Qe4 Bxf3 gxf3
  - +0.44: e6 Bd3 Nge7 h4 cxd4 cxd4 Nf5 Bxf5 exf5 Kf1
  - +0.45: Bg4 dxc5 a6 Qb3 Qc7 Qxd5 e6 Qe4 Bxf3 gxf3
  - +0.67: Qc7 dxc5 Bg4 Qxd5 e6 Qe4 Bxf3 gxf3 Bxc5 f4
- Fascia: 78577 partite; vince il Bianco 42.1%, patta 4.4%, vince il Nero 53.4%
- Mosse più giocate: Bg4 70.2%, cxd4 22.4%, Bf5 3.1%, e6 2.1%, Qb6 0.8%
- La tua mossa: **cxd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c5 prende il pedone in d4, e il Bianco può riprendere [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone nero prende in d4 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c3d4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"a7a6","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c3d4"}

## Posizione 54: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4

- FEN: `r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: cxd4 Bg4 Be3 e6 Bd3 Bb4+ Nc3 f6 h3 Bxf3
  - -0.21: Be2 dxc3 Nxc3 Bg4 Qxd5 Qxd5 Nxd5 O-O-O Ng5 Bxe2
  - -0.25: h3 dxc3 Nxc3 e6 Bd3 Nge7 Bg5 h6 Bd2 g6
  - -0.30: Bd3 dxc3 bxc3 a6 Nbd2 g5 h3 Bg7 Rb1 Nh6
  - -0.42: Bb5 dxc3 Nxc3 e6 O-O Ne7 Re1 a6 Bd3 Ng6
- Fascia: 17658 partite; vince il Bianco 40.5%, patta 4.5%, vince il Nero 55.0%
- Mosse più giocate: cxd4 93.6%, Nxd4 5.6%, Bb5 0.5%, c4 0.1%, Be2 0.1%
- Avversario: **cxd4** (93.6%, 16535 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in c3 riprende in d4 e il materiale torna uguale [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in c3 prende il pedone in d4, e il materiale torna uguale [[f:1]]. In d4 il pedone difende quello in e5 dal cavallo in c6 [[f:3]]. L'analisi la sceglie per prima, con [[l:P:f1e2]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c8g4]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [2] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"p","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [4] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c3d4"} [5] {"a":"c3d4","b":"f1e2","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8g4"}

## Posizione 63: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4

- FEN: `r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: Bg4 Be2 e6 Nc3 Bxf3 Bxf3 Qb6 Be3 Qxb2 Bd2
  - +0.20: Bf5 Nc3 e6 Bd3 Bxd3 Qxd3 Bb4 h4 h6 O-O
  - +0.42: a6 Bd3 Bg4 Nbd2 Bh5 h3 e6 g4 Nb4 Bb1
  - +0.51: Be6 Nc3 Bg4 Be3 e6 h3 Bh5 a3 a6 Bd3
  - +0.54: h6 Qb3 e6 Nc3 Nge7 Bd3 Nf5 Ne2 Be7 Bd2
- Fascia: 29296 partite; vince il Bianco 42.0%, patta 4.4%, vince il Nero 53.6%
- Mosse più giocate: Bg4 89.7%, Bf5 3.8%, e6 3.4%, a6 1.0%, Qb6 0.9%
- La tua mossa: **Bg4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g4 e inchioda il cavallo in f3: dietro c'è la donna in d1 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere di c8 si sviluppa in g4 [[f:3]]. Il cavallo in f3 è inchiodato, perché alle sue spalle c'è la donna [[f:1]]. Lasciando c8, apre anche la linea della donna in d8 [[f:4]]. L'analisi la mette al primo posto, con [[l:P:c8f5]] poco indietro [[f:5]][[f:6]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c1e3]], che sviluppa l'alfiere [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [5] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8g4"} [6] {"a":"c8g4","b":"c8f5","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [8] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 67: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4

- FEN: `r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-cloud-eval`:
  - 0.00: Be3 e6 Bd3 Bb4+ Nc3 f6 h3 Bxf3 Qxf3 fxe5
  - 0.00: Be2 e6 O-O Nge7 Nbd2 Bh5 h3 a5 Qb3 Bg6
  - 0.00: Nbd2 e6 h3 Bh5 Be2 Nge7 O-O a5 Qb3 Bg6
  - 0.00: Nc3 e6 Be2 Nge7 Nh4 Bxe2 Nxe2 Ng6 Nxg6 hxg6
  - -0.21: Bb5 e6 O-O Rc8 Nbd2 Qb6 Be2 Nge7 h3 Bf5
- Fascia: 28560 partite; vince il Bianco 41.0%, patta 4.4%, vince il Nero 54.5%
- Mosse più giocate: Be2 40.6%, Bb5 21.7%, Be3 20.4%, h3 6.5%, Nbd2 4.2%
- Avversario: **Be2** (40.6%, 11591 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in e2 [[f:1]]. E l'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. L'analisi preferisce [[l:P:c1e3]], con una differenza minima [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [4] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 71: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2

- FEN: `r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.02: e6 O-O Nge7 Nc3 Nf5 Ne1 Bxe2 Nxe2 Be7 Nf3
  - 0.00: Qb6 O-O e6 Nbd2 Nge7 h3 Bh5 a3 a6 Re1
  - +0.05: Bxf3 Bxf3 e6 O-O Nge7 Na3 Nf5 Nc2 h5 Be2
  - +0.17: a6 O-O e6 Nbd2 Bh5 h3 a5 Bb5 Qb6 a4
  - +0.24: Bh5 Nc3 e6 O-O Nge7 Nh4 Bxe2 Nxe2 Ng6 Nxg6
- Fascia: 14866 partite; vince il Bianco 39.8%, patta 4.2%, vince il Nero 55.9%
- Mosse più giocate: e6 82.0%, Bxf3 10.8%, Qb6 5.6%, Qa5+ 0.5%, f6 0.3%
- La tua mossa: **e6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e6 libera la linea dell'alfiere in f8 e della donna in d8: lasciando e7, si aprono entrambe [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e7 si libera: alfiere in f8 e donna in d8 hanno la strada aperta [[f:1]]. L'analisi la sceglie per prima, con [[l:P:d8b6]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:e1g1]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"d8b6","distacco":"minimo","pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 72: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6

- FEN: `r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: O-O Nge7 Nc3 Nf5 Ng5 Bxe2 Nxe2 Be7 Nf3 Rc8
  - 0.00: Nbd2 Nge7 O-O Bh5 h3 a5 Qb3 Bg6 Qb5 a4
  - -0.07: Nc3 Qb6 Be3 Nh6 O-O Nf5 Na4 Qc7 h3 Bxf3
  - -0.13: Be3 Nge7 Nc3 Nf5 O-O Qb6 h3 Bxf3 Bxf3 Be7
  - -0.13: Ng1 h5 h3 Bxe2 Nxe2 Nge7 O-O Nf5 Be3 h4
- Fascia: 13851 partite; vince il Bianco 39.1%, patta 4.3%, vince il Nero 56.6%
- Mosse più giocate: O-O 41.2%, h3 23.4%, Nc3 12.5%, a3 7.3%, Be3 6.8%
- Avversario: **O-O** (41.2%, 5707 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca corto: re in g1 e torre in f1 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il re bianco si arrocca, con la torre in f1 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. L'alternativa [[l:P:b1d2]] è quasi allo stesso livello [[f:4]]. La posizione resta in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:g8e7]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1d2","distacco":"minimo","pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 73: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O

- FEN: `r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Nge7 Nbd2 Bh5 h3 a5 a3 Nc8 Nb1 Bxf3 Bxf3
  - +0.03: Qb6 Nbd2 Bh5 a3 Nge7 h3 Rc8 Ra2 Bxf3 Nxf3
  - +0.09: Bxf3 Bxf3 Nge7 Na3 Nf5 Nc2 h5 Be2 Rc8 Rb1
  - +0.10: Bb4 h3 Bxf3 Bxf3 Nge7 Bg4 Ba5 Na3 Rc8 Nc2
  - +0.17: Bh5 Nc3 Nge7 Nh4 Bxe2 Nxe2 Ng6 Nf3 Be7 g3
- Fascia: 8224 partite; vince il Bianco 40.5%, patta 4.2%, vince il Nero 55.3%
- Mosse più giocate: Nge7 67.0%, Qb6 13.9%, Bb4 7.3%, Bxf3 5.5%, Be7 1.5%
- La tua mossa: **Nge7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo di g8 esce in e7 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero sviluppa il cavallo in e7 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. Anche [[l:P:d8b6]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:b1d2]], che sviluppa l'altro cavallo [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [2] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8e7"} [4] {"a":"g8e7","b":"d8b6","distacco":"minimo","pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"migliore","uci":"b1d2"} [6] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1d2"}

## Posizione 74: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7

- FEN: `r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: Nbd2 a5 h3 Bh5 Qb3 Bg6 Qb5 a4 b3 Ra5
  - -0.07: Nc3 Nf5 Ng5 Bxe2 Nxe2 Be7 Nf3 Rc8 Rb1 O-O
  - -0.17: Be3 Nf5 Nc3 Bh5 h3 Be7 g4 Nxe3 fxe3 Bg6
  - -0.30: a3 Nf5 Be3 g6 Nc3 h5 h3 Bxf3 Bxf3 Bh6
  - -0.33: Qa4 Bxf3 Bxf3 Nf5 Rd1 a6 Rd3 b5 Qd1 Qb6
- Fascia: 5533 partite; vince il Bianco 39.0%, patta 4.3%, vince il Nero 56.7%
- Mosse più giocate: h3 24.6%, Nc3 22.6%, Bg5 20.3%, Be3 8.3%, a3 6.6%
- Avversario: **h3** (24.6%, 1363 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il pedone in h3 è un errore [[f:1]]. Con [[l:Q:g4f3]] l'alfiere prende il cavallo, e il Bianco può riprendere [[f:2]][[f:3]].
  - Approfondita: Il pedone in h3 attacca l'alfiere, ma l'analisi considera questa mossa un errore [[f:1]]. La risposta è [[l:Q:g4f3]] [[f:2]]. L'alfiere prende il cavallo in f3, e il Bianco può riprendere [[f:3]]. Nella linea che segue il Nero guadagna materiale [[f:4]]. Il Nero ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":66,"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"perdita","uci":"h2h3"} [2] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -","type":"migliore","uci":"g4f3"} [3] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -","type":"effetto","uci":"g4f3"} [4] {"base":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -","line":["g4f3","e2f3","d8b6","c1e3","b6b2"],"points":1,"side":"b","type":"materiale"} [5] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"}

## Posizione 75: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. h3

- FEN: `r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.66: Bxf3 Bxf3 Qb6 Be3 Qxb2 Nd2 Nf5 Nb3 Qa3 Rb1
  - +0.37: Bh5 g4 Bg6 Nc3 a6 Be3 h5 Ng5 hxg4 hxg4
  - +0.52: Bf5 Nc3 h6 Bf4 Nc8 Bd3 Bxd3 Qxd3 Nb6 b3
  - +2.76: h5 hxg4 hxg4 Ng5 Nf5 Bxg4 Nfxd4 Nc3 Be7 Nh3
  - +2.84: Bxh3 gxh3 Ng6 Nc3 f6 Bd3 fxe5 Nxe5 Ngxe5 dxe5
- Fascia: 1363 partite; vince il Bianco 39.1%, patta 4.8%, vince il Nero 56.1%
- Mosse più giocate: Bxf3 83.1%, Bh5 15.8%, Bf5 1.0%, h5 0.1%
- La tua mossa: **Bxf3** (regola: punizione) — DA SPIEGARE
  - Base (mossa): L'alfiere prende il cavallo in f3, e il Bianco può riprendere [[f:1]]. Il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: L'alfiere in g4 prende il cavallo in f3 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:g4h5]], resta più indietro [[f:4]]. Il Nero ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:e2f3]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -","type":"effetto","uci":"g4f3"} [2] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5b1P/PP2BPP1/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -","type":"migliore","uci":"g4f3"} [4] {"a":"g4f3","b":"g4h5","distacco":"sensibile","pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N1P/PP2BPP1/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5b1P/PP2BPP1/RNBQ1RK1 w kq -","type":"migliore","uci":"e2f3"}

## Posizione 76: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. h3 Bxf3

- FEN: `r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5b1P/PP2BPP1/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.79: Bxf3 Qb6 Be3 Qxb2 Nd2 Nf5 Nb3 Qa3 Rb1 Qa4
  - -1.87: gxf3 Nf5 f4 Nfxd4 Nc3 Nxe2+ Nxe2 Be7 Be3 O-O
  - -3.81: Nc3 Bxe2 Nxe2 Qb6 Be3 Nf5 Ng3 Nxg3 fxg3 Be7
  - -4.39: Be3 Bxe2 Qxe2 Nf5 Rd1 Be7 f4 O-O Nc3 Nxe3
  - -4.58: Bg5 Bxe2 Qxe2 Nxd4 Qd1 Ndc6 Nc3 Qd7 Rc1 Ng6
- Fascia: 1137 partite; vince il Bianco 38.9%, patta 4.7%, vince il Nero 56.5%
- Mosse più giocate: Bxf3 99.8%, gxf3 0.2%
- Avversario: **Bxf3** (99.8%, 1135 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere riprende in f3 e il materiale torna uguale [[f:1]]. Controlla le case d5 ed e4 [[f:2]].
  - Approfondita: L'alfiere in e2 prende l'alfiere in f3, e il materiale torna uguale [[f:1]]. Da lì guarda d5 ed e4 [[f:2]]. L'analisi la preferisce a [[l:P:g2f3]], che resta più indietro [[f:3]][[f:4]]. Il Nero ha un leggero vantaggio [[f:5]]. Una possibile continuazione è [[l:Q:d8b6]], con la donna che controlla d4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"uguale","pezzo":"b","preso":"b","riprende":"no"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5b1P/PP2BPP1/RNBQ1RK1 w kq -","type":"effetto","uci":"e2f3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f3","pezzo":"b"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5b1P/PP2BPP1/RNBQ1RK1 w kq -","type":"effetto","uci":"e2f3"} [3] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5b1P/PP2BPP1/RNBQ1RK1 w kq -","type":"migliore","uci":"e2f3"} [4] {"a":"e2f3","b":"g2f3","distacco":"sensibile","pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5b1P/PP2BPP1/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","type":"migliore","uci":"d8b6"} [7] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"q"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","type":"effetto","uci":"d8b6"}

## Posizione 77: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. h3 Bxf3 10. Bxf3

- FEN: `r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.82: Qb6 Be3 Qxb2 Nd2 Nf5 Nb3 Qa3 Rb1 Nxe3 fxe3
  - -0.38: Nf5 Be3 g6 Nc3 Bg7 Qd2 O-O Rad1 Rc8 Be2
  - -0.27: g6 Be3 Bg7 Nc3 Nf5 Bg4 Nxe3 fxe3 O-O Qd3
  - -0.14: Rc8 Na3 Qb6 Nc2 g6 Bg4 h5 Be2 Nf5 Bd3
  - -0.07: a6 Na3 Qb6 Nc2 g6 Qd3 Nf5 Rd1 h5 b4
- Fascia: 2784 partite; vince il Bianco 36.5%, patta 4.6%, vince il Nero 58.9%
- Mosse più giocate: Nf5 94.0%, Qb6 4.0%, Ng6 1.3%, g6 0.3%, a6 0.2%
- La tua mossa: **Qb6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna esce in b6 e controlla la casa d4 [[f:1]]. L'arrocco lungo del Nero è più vicino [[f:2]].
  - Approfondita: La donna nera va sul lato, in b6, e controlla d4 [[f:1]]. Tra il re e la torre sul lato di donna non restano pezzi, quindi l'arrocco lungo si avvicina [[f:2]]. L'analisi la mette al primo posto, con [[l:P:e7f5]] poco indietro [[f:3]][[f:4]]. Il Nero ha un leggero vantaggio [[f:5]]. Nella linea che segue il Nero guadagna materiale [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:c1e3]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"q"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","type":"effetto","uci":"d8b6"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","type":"effetto","uci":"d8b6"} [3] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","type":"migliore","uci":"d8b6"} [4] {"a":"d8b6","b":"e7f5","distacco":"piccolo","pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r3kb1r/pp2nppp/1qn1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"base":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 b kq -","line":["d8b6","c1e3","b6b2"],"points":1,"side":"b","type":"materiale"} [7] {"pos":"r3kb1r/pp2nppp/1qn1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 w kq -","type":"migliore","uci":"c1e3"}

## Posizione 78: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. h3 Bxf3 10. Bxf3 Qb6

- FEN: `r3kb1r/pp2nppp/1qn1p3/3pP3/3P4/5B1P/PP3PP1/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.81: Be3 Qxb2 Nd2 Nf5 Nb3 Qa3 Rb1 Nxe3 fxe3 Be7
  - -1.53: Nc3 Qxd4 Qb3 Qb4 Qxb4 Nxb4 Nb5 Kd7 Nd6 f5
  - -1.85: Re1 Qxd4 Nc3 Ng6 Qxd4 Nxd4 Bd1 Bc5 Kf1 a6
  - -1.86: g3 Qxd4 Qxd4 Nxd4 Bd1 Nec6 f4 g5 fxg5 Nxe5
  - -1.90: Kh2 Qxd4 Qxd4 Nxd4 Bd1 Nec6 f4 g5 fxg5 Nxe5
- Fascia: 177 partite; vince il Bianco 37.9%, patta 2.8%, vince il Nero 59.3%
- Mosse più giocate: Be3 35.6%, Nc3 23.2%, b3 22.6%, Qa4 5.6%, Qb3 4.0%
- Fine della linea: copertura
