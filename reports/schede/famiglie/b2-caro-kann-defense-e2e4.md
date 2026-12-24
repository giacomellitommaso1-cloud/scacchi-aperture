# Scheda dei fatti (ridotta: linea principale ed errori utili): Caro-Kann Defense (Nero, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `b2-caro-kann-defense-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -12 cp, popolarità 6.4%, posizioni da imparare 25, copertura alla mossa 5 4.8%, S 0.29, T 0.00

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
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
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
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
- Avversario: **e4** (68.8%, 38973655 partite, solida) — DA SPIEGARE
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
- Fascia: 38973655 partite; vince il Bianco 50.3%, patta 4.0%, vince il Nero 45.7%
- Mosse più giocate: e5 60.0%, d5 9.5%, c5 7.7%, e6 6.6%, c6 6.4%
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
- Fascia: 2503307 partite; vince il Bianco 47.4%, patta 4.0%, vince il Nero 48.6%
- Mosse più giocate: d4 37.6%, Nf3 30.4%, Bc4 11.7%, Nc3 7.6%, e5 2.4%
- Avversario: **d4** (37.6%, 940819 partite, solida) — DA SPIEGARE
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
- Fascia: 1031987 partite; vince il Bianco 50.0%, patta 4.0%, vince il Nero 46.1%
- Mosse più giocate: d5 92.9%, e6 2.1%, d6 1.2%, Nf6 0.7%, b5 0.5%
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
- Fascia: 974957 partite; vince il Bianco 49.6%, patta 4.0%, vince il Nero 46.4%
- Mosse più giocate: e5 48.0%, Nc3 22.6%, exd5 21.2%, f3 2.7%, Nd2 1.7%
- Avversario: **e5** (48.0%, 467756 partite, solida) — DA SPIEGARE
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
- Fascia: 497763 partite; vince il Bianco 49.8%, patta 3.9%, vince il Nero 46.2%
- Mosse più giocate: Bf5 52.9%, c5 28.0%, e6 9.4%, f6 4.5%, Nd7 1.8%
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
- Fascia: 139519 partite; vince il Bianco 46.9%, patta 3.9%, vince il Nero 49.1%
- Mosse più giocate: c3 36.0%, Nf3 28.3%, dxc5 20.6%, Bb5+ 4.9%, Be3 4.1%
- Avversario: **c3** (36.0%, 50214 partite, solida) — DA SPIEGARE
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
- Fascia: 50611 partite; vince il Bianco 47.0%, patta 4.0%, vince il Nero 48.9%
- Mosse più giocate: Nc6 60.7%, cxd4 20.9%, Bf5 8.2%, e6 5.1%, c4 2.3%
- La tua mossa: **Nc6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo di b8 esce in c6 [[f:1]]. Da lì guarda d4 ed e5 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:c5d4]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:f1e2]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"c5d4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/8/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1e2"} [7] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 30: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6

- FEN: `r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be2 Bf5 Nf3 e6 O-O cxd4 Nxd4 Nge7 Nxf5 Nxf5
  - +0.15: a3 Bf5 Be3 e6 dxc5 f6 exf6 Nxf6 Bb5 Be7
  - +0.12: h3 Bf5 dxc5 Nxe5 Nf3 Nxf3+ Qxf3 Qd7 a4 a6
  - +0.05: Bb5 Qa5 Bxc6+ bxc6 dxc5 Qxc5 Ne2 Nh6 O-O Ng4
  - 0.00: Nf3 cxd4 cxd4 Bg4 Be2 e6 O-O Nge7 Nbd2 a5
- Fascia: 30717 partite; vince il Bianco 45.5%, patta 4.1%, vince il Nero 50.4%
- Mosse più giocate: Nf3 57.3%, Bb5 19.4%, Be3 6.5%, dxc5 4.8%, f4 4.0%
- Avversario: **Nf3** (57.3%, 17609 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e difende il pedone in d4, attaccato dal pedone in c5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa un cavallo in f3 [[f:1]]. Protegge il pedone in d4 [[f:2]]. L'analisi preferisce [[l:P:f1e2]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:c5d4]], con il pedone che prende il pedone, e il Bianco può riprendere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"g1f3","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [7] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"}

## Posizione 37: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3

- FEN: `r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-cloud-eval`:
  - 0.00: cxd4 cxd4 Bg4 Be3 e6 Bd3 Bb4+ Nc3 f6 h3
  - +0.41: a6 dxc5 Bg4 Qb3 Qc7 Qxd5 e6 Qe4 Bxf3 gxf3
  - +0.44: e6 Bd3 Nge7 h4 cxd4 cxd4 Nf5 Bxf5 exf5 Kf1
  - +0.45: Bg4 dxc5 a6 Qb3 Qc7 Qxd5 e6 Qe4 Bxf3 gxf3
  - +0.67: Qc7 dxc5 Bg4 Qxd5 e6 Qe4 Bxf3 gxf3 Bxc5 f4
- Fascia: 21970 partite; vince il Bianco 45.4%, patta 4.2%, vince il Nero 50.4%
- Mosse più giocate: Bg4 66.5%, cxd4 18.5%, Bf5 6.2%, e6 4.9%, a6 0.8%
- La tua mossa: **cxd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c5 prende il pedone in d4, e il Bianco può riprendere [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone nero prende in d4 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c3d4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"a7a6","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c3d4"}

## Posizione 39: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4

- FEN: `r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: cxd4 Bg4 Be3 e6 Bd3 Bb4+ Nc3 f6 h3 Bxf3
  - -0.21: Be2 dxc3 Nxc3 Bg4 Qxd5 Qxd5 Nxd5 O-O-O Ng5 Bxe2
  - -0.25: h3 dxc3 Nxc3 e6 Bd3 Nge7 Bg5 h6 Bd2 g6
  - -0.30: Bd3 dxc3 bxc3 a6 Nbd2 g5 h3 Bg7 Rb1 Nh6
  - -0.42: Bb5 dxc3 Nxc3 e6 O-O Ne7 Re1 a6 Bd3 Ng6
- Fascia: 4066 partite; vince il Bianco 43.9%, patta 4.1%, vince il Nero 51.9%
- Mosse più giocate: cxd4 90.0%, Nxd4 8.9%, Bb5 0.7%, c4 0.1%, Bd3 0.1%
- Avversario: **cxd4** (90.0%, 3661 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in c3 riprende in d4 e il materiale torna uguale [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in c3 prende il pedone in d4, e il materiale torna uguale [[f:1]]. In d4 il pedone difende quello in e5 dal cavallo in c6 [[f:3]]. L'analisi la sceglie per prima, con [[l:P:f1e2]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c8g4]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [2] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"p","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [4] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c3d4"} [5] {"a":"c3d4","b":"f1e2","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8g4"}

## Posizione 41: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4

- FEN: `r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: Bg4 Be2 e6 Nc3 Bxf3 Bxf3 Qb6 Be3 Qxb2 Bd2
  - +0.20: Bf5 Nc3 e6 Bd3 Bxd3 Qxd3 Bb4 h4 h6 O-O
  - +0.42: a6 Bd3 Bg4 Nbd2 Bh5 h3 e6 g4 Nb4 Bb1
  - +0.51: Be6 Nc3 Bg4 Be3 e6 h3 Bh5 a3 a6 Bd3
  - +0.54: h6 Qb3 e6 Nc3 Nge7 Bd3 Nf5 Ne2 Be7 Bd2
- Fascia: 8646 partite; vince il Bianco 45.2%, patta 4.3%, vince il Nero 50.6%
- Mosse più giocate: Bg4 77.9%, Bf5 8.6%, e6 7.8%, f6 1.7%, a6 1.2%
- La tua mossa: **Bg4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g4 e inchioda il cavallo in f3: dietro c'è la donna in d1 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere di c8 si sviluppa in g4 [[f:3]]. Il cavallo in f3 è inchiodato, perché alle sue spalle c'è la donna [[f:1]]. Lasciando c8, apre anche la linea della donna in d8 [[f:4]]. L'analisi la mette al primo posto, con [[l:P:c8f5]] poco indietro [[f:5]][[f:6]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c1e3]], che sviluppa l'alfiere [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [5] {"pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8g4"} [6] {"a":"c8g4","b":"c8f5","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2n5/3pP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [8] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 42: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4

- FEN: `r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-cloud-eval`:
  - 0.00: Be3 e6 Bd3 Bb4+ Nc3 f6 h3 Bxf3 Qxf3 fxe5
  - 0.00: Be2 e6 O-O Nge7 Nbd2 Bh5 h3 a5 Qb3 Bg6
  - 0.00: Nbd2 e6 h3 Bh5 Be2 Nge7 O-O a5 Qb3 Bg6
  - 0.00: Nc3 e6 Be2 Nge7 Nh4 Bxe2 Nxe2 Ng6 Nxg6 hxg6
  - -0.21: Bb5 e6 O-O Rc8 Nbd2 Qb6 Be2 Nge7 h3 Bf5
- Fascia: 7417 partite; vince il Bianco 43.8%, patta 4.2%, vince il Nero 52.0%
- Mosse più giocate: Be2 36.9%, Bb5 21.6%, Be3 16.5%, h3 11.6%, Nbd2 5.3%
- Avversario: **Be2** (36.9%, 2735 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in e2 [[f:1]]. E l'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. L'analisi preferisce [[l:P:c1e3]], con una differenza minima [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [4] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 43: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2

- FEN: `r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.02: e6 O-O Nge7 Nc3 Nf5 Ne1 Bxe2 Nxe2 Be7 Nf3
  - 0.00: Qb6 O-O e6 Nbd2 Nge7 h3 Bh5 a3 a6 Re1
  - +0.05: Bxf3 Bxf3 e6 O-O Nge7 Na3 Nf5 Nc2 h5 Be2
  - +0.17: a6 O-O e6 Nbd2 Bh5 h3 a5 Bb5 Qb6 a4
  - +0.24: Bh5 Nc3 e6 O-O Nge7 Nh4 Bxe2 Nxe2 Ng6 Nxg6
- Fascia: 3530 partite; vince il Bianco 43.0%, patta 4.1%, vince il Nero 53.0%
- Mosse più giocate: e6 74.6%, Bxf3 17.5%, Qb6 3.6%, f6 1.1%, Qa5+ 1.1%
- La tua mossa: **e6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e6 libera la linea dell'alfiere in f8 e della donna in d8: lasciando e7, si aprono entrambe [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e7 si libera: alfiere in f8 e donna in d8 hanno la strada aperta [[f:1]]. L'analisi la sceglie per prima, con [[l:P:d8b6]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:e1g1]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"d8b6","distacco":"minimo","pos":"r2qkbnr/pp2pppp/2n5/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 44: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6

- FEN: `r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: O-O Nge7 Nc3 Nf5 Ng5 Bxe2 Nxe2 Be7 Nf3 Rc8
  - 0.00: Nbd2 Nge7 O-O Bh5 h3 a5 Qb3 Bg6 Qb5 a4
  - -0.07: Nc3 Qb6 Be3 Nh6 O-O Nf5 Na4 Qc7 h3 Bxf3
  - -0.13: Be3 Nge7 Nc3 Nf5 O-O Qb6 h3 Bxf3 Bxf3 Be7
  - -0.13: Ng1 h5 h3 Bxe2 Nxe2 Nge7 O-O Nf5 Be3 h4
- Fascia: 3003 partite; vince il Bianco 41.8%, patta 4.0%, vince il Nero 54.2%
- Mosse più giocate: O-O 35.6%, h3 27.3%, Nc3 13.8%, Be3 5.9%, Bg5 4.2%
- Avversario: **O-O** (35.6%, 1070 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca corto: re in g1 e torre in f1 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il re bianco si arrocca, con la torre in f1 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. L'alternativa [[l:P:b1d2]] è quasi allo stesso livello [[f:4]]. La posizione resta in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:g8e7]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1d2","distacco":"minimo","pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 45: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O

- FEN: `r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Nge7 Nbd2 Bh5 h3 a5 a3 Nc8 Nb1 Bxf3 Bxf3
  - +0.03: Qb6 Nbd2 Bh5 a3 Nge7 h3 Rc8 Ra2 Bxf3 Nxf3
  - +0.09: Bxf3 Bxf3 Nge7 Na3 Nf5 Nc2 h5 Be2 Rc8 Rb1
  - +0.10: Bb4 h3 Bxf3 Bxf3 Nge7 Bg4 Ba5 Na3 Rc8 Nc2
  - +0.17: Bh5 Nc3 Nge7 Nh4 Bxe2 Nxe2 Ng6 Nf3 Be7 g3
- Fascia: 1452 partite; vince il Bianco 43.1%, patta 3.6%, vince il Nero 53.3%
- Mosse più giocate: Nge7 55.5%, Qb6 13.1%, Bb4 9.4%, Bxf3 8.1%, Be7 4.5%
- La tua mossa: **Nge7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo di g8 esce in e7 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero sviluppa il cavallo in e7 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. Anche [[l:P:d8b6]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:b1d2]], che sviluppa l'altro cavallo [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [2] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8e7"} [4] {"a":"g8e7","b":"d8b6","distacco":"minimo","pos":"r2qkbnr/pp3ppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"migliore","uci":"b1d2"} [6] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1d2"}

## Posizione 46: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7

- FEN: `r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: Nbd2 a5 h3 Bh5 Qb3 Bg6 Qb5 a4 b3 Ra5
  - -0.07: Nc3 Nf5 Ng5 Bxe2 Nxe2 Be7 Nf3 Rc8 Rb1 O-O
  - -0.17: Be3 Nf5 Nc3 Bh5 h3 Be7 g4 Nxe3 fxe3 Bg6
  - -0.30: a3 Nf5 Be3 g6 Nc3 h5 h3 Bxf3 Bxf3 Bh6
  - -0.33: Qa4 Bxf3 Bxf3 Nf5 Rd1 a6 Rd3 b5 Qd1 Qb6
- Fascia: 805 partite; vince il Bianco 41.6%, patta 3.2%, vince il Nero 55.2%
- Mosse più giocate: Nc3 24.2%, h3 24.2%, Bg5 19.5%, Be3 6.2%, Nbd2 4.7%
- Avversario: **Nc3** (24.2%, 195 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco mette in gioco il cavallo di b1, in c3 [[f:1]]. Da lì guarda d5 ed e4 [[f:2]]. L'analisi preferisce [[l:P:b1d2]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:e7f5]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"b1c3","distacco":"minimo","pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/5N2/PP2BPPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 b kq -","type":"migliore","uci":"e7f5"}

## Posizione 47: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. Nc3

- FEN: `r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.16: Nf5 Ne1 Bxe2 Nxe2 Be7 Nf3 O-O g3 Qe8 Nf4
  - 0.00: Rc8 Nh4 Bxe2 Nxe2 Ng6 Nf3 Be7 g3 O-O h4
  - +0.07: Qb6 Nh4 Bxe2 Nxe2 Ng6 Nxg6 hxg6 g3 O-O-O Rb1
  - +0.16: a5 h3 Bxf3 Bxf3 Nf5 Be3 g6 Qd2 Nxe3 Qxe3
  - +0.18: Qd7 Nh4 Bxe2 Nxe2 Ng6 Nxg6 hxg6 g3 O-O-O h4
- Fascia: 258 partite; vince il Bianco 37.2%, patta 4.3%, vince il Nero 58.5%
- Mosse più giocate: Nf5 81.0%, Ng6 5.8%, a6 5.0%, Bxf3 4.7%, Qb6 1.6%
- La tua mossa: **Nf5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo salta in f5 e controlla la casa d4 [[f:1]]. Lasciando e7, apre le linee dell'alfiere in f8 e della donna in d8 [[f:2]].
  - Approfondita: Da f5 il cavallo controlla la casa d4 [[f:1]]. La casa e7 si libera e alfiere e donna hanno la strada aperta [[f:2]]. L'analisi la mette al primo posto, con [[l:P:a8c8]] poco indietro [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:f3e1]] [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"f5","pezzo":"n"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 b kq -","type":"effetto","uci":"e7f5"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 b kq -","type":"effetto","uci":"e7f5"} [3] {"pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 b kq -","type":"migliore","uci":"e7f5"} [4] {"a":"e7f5","b":"a8c8","distacco":"piccolo","pos":"r2qkb1r/pp2nppp/2n1p3/3pP3/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 w kq -","type":"migliore","uci":"f3e1"}

## Posizione 48: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. Nc3 Nf5

- FEN: `r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.04: Ne1 Bxe2 Nxe2 Rc8 Nf3 Be7 Rb1 O-O a3 Qe8
  - -0.04: Ng5 Bxe2 Nxe2 Be7 Nf3 Rc8 Rb1 O-O a3 a6
  - -0.10: Be3 Be7 h3 Bh5 g4 Nxe3 fxe3 Bg6 Rc1 O-O
  - -0.30: Bg5 Be7 Be3 O-O h3 Bxf3 Bxf3 Bg5 Qd3 Rc8
  - -0.80: Bf4 Bxf3 Bxf3 Nfxd4 Bg4 a6 Na4 b5 Nc3 Rc8
- Fascia: 215 partite; vince il Bianco 37.2%, patta 4.2%, vince il Nero 58.6%
- Mosse più giocate: h3 27.0%, Be3 20.5%, Bg5 16.7%, a3 7.4%, Nb5 7.0%
- Avversario: **h3** (27.0%, 58 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il pedone in h3 è un errore [[f:1]]. Con [[l:Q:g4f3]] l'alfiere prende il cavallo, e il Bianco può riprendere [[f:2]][[f:3]]. Nella linea che segue il Nero guadagna materiale [[f:4]].
  - Approfondita: Il pedone in h3 attacca l'alfiere, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:g4f3]] [[f:2]]. L'alfiere prende il cavallo in f3, e il Bianco può riprendere [[f:3]]. Nella linea che segue il Nero resta con materiale in più [[f:4]]. Il Nero ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":150,"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N2/PP2BPPP/R1BQ1RK1 w kq -","type":"perdita","uci":"h2h3"} [2] {"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -","type":"migliore","uci":"g4f3"} [3] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -","type":"effetto","uci":"g4f3"} [4] {"base":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -","line":["g4f3","e2f3","f5d4"],"points":1,"side":"b","type":"materiale"} [5] {"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"}

## Posizione 49: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. Nc3 Nf5 10. h3

- FEN: `r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -1.54: Bxf3 Bxf3 Nfxd4 Bg4 g6 Be3 h5 Be2 Nf5 Bf4
  - +0.56: h5 hxg4 hxg4 Ng5 Be7 Nxe6 fxe6 Bxg4 Qd7 Bxf5
  - +3.60: Bh5 g4 Bg6 gxf5 Bxf5 Kh2 Be7 Bd3 Bxd3 Qxd3
  - +3.62: Bxh3 gxh3 a6 Kh1 g6 Be3 Bg7 Bd3 Nxe3 fxe3
  - +4.21: Qb6 hxg4 Nfxd4 Nxd4 Qxd4 Qxd4 Nxd4 Be3 Nc6 Bb5
- Fascia: 58 partite; vince il Bianco 32.8%, patta 6.9%, vince il Nero 60.3%
- Mosse più giocate: Bxf3 89.7%, Bh5 8.6%, Bxh3 1.7%
- La tua mossa: **Bxf3** (regola: punizione) — DA SPIEGARE
  - Base (mossa): L'alfiere prende il cavallo in f3, e il Bianco può riprendere [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: L'alfiere in g4 prende il cavallo in f3 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:h7h5]], resta più indietro [[f:4]]. Il Nero ha un vantaggio chiaro [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:e2f3]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -","type":"effetto","uci":"g4f3"} [2] {"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P4/2N2b1P/PP2BPP1/R1BQ1RK1 w kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -","type":"migliore","uci":"g4f3"} [4] {"a":"g4f3","b":"h7h5","distacco":"sensibile","pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P2b1/2N2N1P/PP2BPP1/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp3ppp/2n1p3/3pPn2/3P4/2N2b1P/PP2BPP1/R1BQ1RK1 w kq -","type":"migliore","uci":"e2f3"}

## Posizione 50: 1. e4 c6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 cxd4 6. cxd4 Bg4 7. Be2 e6 8. O-O Nge7 9. Nc3 Nf5 10. h3 Bxf3

- FEN: `r2qkb1r/pp3ppp/2n1p3/3pPn2/3P4/2N2b1P/PP2BPP1/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - -1.10: Bxf3 Nfxd4 Bg4 g6 Be3 h5 Be2 Nf5 Bf4 g5
  - -1.68: gxf3 Nfxd4 f4 Nxe2+ Nxe2 Bc5 Qb3 Qe7 Be3 O-O
  - -3.80: g4 Bxe2 Nxe2 Nh4 Be3 Be7 f4 Qd7 Ng3 f5
  - -3.87: a3 Bxe2 Nxe2 Be7 b4 Qd7 Qd3 O-O Bb2 f6
  - -3.99: Rb1 Be4 Nxe4 dxe4 Be3 Be7 Qb3 O-O Rfd1 Qb6
- Fascia: 53 partite; vince il Bianco 28.3%, patta 7.5%, vince il Nero 64.2%
- Mosse più giocate: Bxf3 98.1%, gxf3 1.9%
- Fine della linea: copertura
