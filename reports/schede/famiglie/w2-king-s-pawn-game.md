# Scheda dei fatti (ridotta: linea principale ed errori utili): King's Pawn Game (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w2-king-s-pawn-game`
- Mosse da spiegare (segnate DA SPIEGARE): 13
- Metriche: solidità 3 cp, popolarità 68.8%, posizioni da imparare 23, copertura alla mossa 5 8.1%, S 0.16, T 0.00

## Obiettivo e piani

- Linea più giocata dai Maestri: c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 26%, c5d4 26%, d7d5 17%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nf3 60%, Nero Nc6 30%, Bianco Nd4 25%, Nero Nf6 20%, Bianco Nc3 18%, Bianco Bb5 13%
- Struttura alla fine della linea: {"centralPawns":3,"doubled":[],"halfOpenFiles":["b:c","w:d"],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1e3 e7e5 d4b3]]. Qui le due parti sono in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1e3 e7e5 d4b3]]. Qui le due parti sono in equilibrio [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
- La tua mossa: **e4** (regola: identita) — DA SPIEGARE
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
- Avversario: **e5** (60.0%, 23393442 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero risponde a tono: il suo pedone in e5 occupa il centro e controlla d4 [[f:1]][[f:2]]. Lasciando e7, apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in e5 si mette di fronte a quello bianco [[f:1]]. Da lì controlla la casa d4 [[f:2]]. La mossa più frequente del Bianco è [[l:Q:g1f3]] [[f:4]]. Quel cavallo attacca subito il pedone in e5, che nessun pezzo protegge [[f:5]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8c6]], che difende il pedone [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [6] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 2: 1. e4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5
  - +0.13: Nc3 Nc6 Nf3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6
  - +0.11: Bc4 Nf6 Nc3 Nc6 d3 Bb4 Nf3 d6 O-O Bxc3
  - -0.03: d3 Nc6 Nf3 Nf6 c4 Bc5 Be2 O-O O-O d6
  - -0.04: d4 exd4 Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5
- Fascia: 23348562 partite; vince il Bianco 51.1%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: Nf3 65.1%, Bc4 10.7%, d4 5.8%, Nc3 5.5%, Qh5 4.1%
- La tua mossa: **d3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d3 difende il pedone in e4 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 [[f:2]].
  - Approfondita: Il pedone in d3 copre il pedone in e4 [[f:1]]. La casa d2 si libera e l'alfiere in c1 ha la linea aperta [[f:2]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:b8c6]] [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"p","da":"d3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"a":"g1f3","b":"d2d3","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 5: 1. e4 e5 2. d3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.08: Nc6 Nc3 Bb4 Ne2 Nge7 a3 Bxc3+ Nxc3 d5 exd5
  - -0.06: Nf6 f4 exf4 Bxf4 Nc6 Be2 Bc5 Nc3 d5 e5
  - 0.00: Bc5 Nf3 d6 Nc3 Nc6 Na4 Nge7 Be2 O-O Nxc5
  - +0.12: d5 exd5 Qxd5 Nc3 Bb4 Ne2 Nc6 a3 Bxc3+ Nxc3
- Fascia: 556745 partite; vince il Bianco 45.9%, patta 4.6%, vince il Nero 49.4%
- Mosse più giocate: Nc6 32.8%, Nf6 25.6%, Bc5 11.4%, d6 8.6%, d5 8.1%
- Avversario: **Nc6** (32.8%, 182703 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e difende il pedone in e5 [[f:1]][[f:2]]. Controlla anche la casa d4 [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo di b8 in c6 [[f:1]]. Da lì protegge il pedone in e5 [[f:2]]. Tiene d'occhio anche d4 [[f:3]]. L'analisi la mette al primo posto, con [[l:P:g8f6]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:a2a3]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 8: 1. e4 e5 2. d3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.04: a3 d5 exd5 Qxd5 Nc3 Qe6 Nf3 Bd7 g3 Nd4
  - -0.04: Nc3 Bb4 Ne2 Nge7 a3 Bxc3+ Nxc3 d5 exd5 Nxd5
  - -0.14: Nf3 Nf6 c4 Bc5 Be2 d6 Nc3 Bg4 Nd2 Bxe2
- Fascia: 189122 partite; vince il Bianco 45.3%, patta 4.5%, vince il Nero 50.1%
- Mosse più giocate: Nf3 35.5%, c3 13.1%, Nc3 13.0%, f4 8.7%, Be3 5.7%
- La tua mossa: **a3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in a3 controlla la casa b4, dove il cavallo in c6 non può andare tranquillo [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a3 sorveglia b4, una delle case del cavallo in c6 [[f:1]]. L'analisi la sceglie per prima, con [[l:P:b1c3]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d7d5]] [[f:5]]. Quella spinta sfida il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a2a3"} [4] {"a":"a2a3","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [6] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 15: 1. e4 e5 2. d3 Nc6 3. a3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -0.08: d5 exd5 Qxd5 Nc3 Qd6 Nf3 Be6 Be2 f5 O-O
  - -0.07: g6 Nf3 Bg7 b4 Nd4 Nxd4 exd4 Nd2 Ne7 Be2
  - -0.02: Nf6 c4 a5 Be3 g6 Nc3 d6 Be2 Bg7 Nf3
- Fascia: 8423 partite; vince il Bianco 48.5%, patta 4.6%, vince il Nero 46.9%
- Mosse più giocate: Nf6 48.4%, Bc5 21.0%, d6 7.7%, d5 5.5%, Nd4 4.1%
- Avversario: **Nf6** (48.4%, 4077 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'altro cavallo, in f6 [[f:1]]. Da lì guarda d5 ed e4 [[f:2]]. L'analisi preferisce [[l:P:d7d5]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:c2c4]], che controlla la casa d5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [7] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 22: 1. e4 e5 2. d3 Nc6 3. a3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - 0.00: c4 a5 Be3 d6 Nc3 g6 Nf3 Bg7 Be2 O-O
  - -0.16: Nc3 d5 Bg5 d4 Nd5 Qd6 Nxf6+ gxf6 Bd2 f5
  - -0.24: Be2 d5 exd5 Nxd5 Nf3 g6 d4 e4 Ne5 Bg7
  - -0.26: Bg5 h6 Bxf6 Qxf6 Nc3 Bc5 Nf3 Nd4 Nd5 Nxf3+
  - -0.27: Nf3 d5 exd5 Nxd5 Be2 g6 d4 e4 Ne5 Bg7
- Fascia: 6340 partite; vince il Bianco 48.0%, patta 4.8%, vince il Nero 47.2%
- Mosse più giocate: h3 37.6%, Bg5 15.1%, Nc3 12.4%, Nf3 9.1%, c3 8.7%
- La tua mossa: **c4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c4 controlla la casa d5 [[f:1]]. Lasciando c2, apre la strada alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco mette un pedone in c4, che controlla d5 [[f:1]]. La casa c2 si libera e la donna in d1 ha la linea aperta [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b1c3]] poco indietro [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:f8c5]] [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [4] {"a":"c2c4","b":"b1c3","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 30: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.05: Bc5 b4 Bd4 Ra2 d6 Nf3 O-O Be2 Bb6 O-O
  - 0.00: a5 Be3 g6 Be2 d6 Nf3 Bg7 Nc3 Bg4 O-O
  - +0.12: g6 g3 d6 Nc3 a5 Rb1 h5 h3 Nd7 b4
  - +0.13: d6 g3 g6 Nc3 a5 Rb1 h5 h3 Nd7 b4
  - +0.15: a6 Nf3 g6 Be2 d6 O-O Bg7 Nc3 O-O Be3
- Fascia: 1272 partite; vince il Bianco 51.0%, patta 3.7%, vince il Nero 45.3%
- Mosse più giocate: Bc5 49.1%, Nd4 17.6%, d6 16.5%, a6 2.8%, d5 2.8%
- Avversario: **Bc5** (49.1%, 624 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in c5 e controlla la casa d4 [[f:1]][[f:2]]. L'arrocco corto del Nero è più vicino [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in c5 [[f:1]]. Da lì guarda d4 [[f:2]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:3]]. L'analisi la mette al primo posto, con [[l:P:a7a5]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:b2b4]], con il pedone che attacca l'alfiere [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f8c5"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f8c5"} [5] {"a":"f8c5","b":"a7a5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b2b4"} [8] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b2b4"}

## Posizione 38: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.03: b4 Bd4 Ra2 d6 Be2 Bb6 Nf3 O-O O-O a5
  - -0.04: Be2 d6 Nf3 Nd4 Nc3 Nxf3+ Bxf3 O-O O-O c6
  - -0.04: Nc3 d6 Be2 Nd4 Nf3 Nxf3+ Bxf3 O-O O-O Be6
  - -0.17: h3 d6 Nc3 O-O g3 a6 b4 Ba7 Nf3 b5
  - -0.24: g3 d6
- Fascia: 886 partite; vince il Bianco 48.9%, patta 3.4%, vince il Nero 47.7%
- Mosse più giocate: h3 28.9%, b4 21.6%, Nf3 10.6%, Nc3 8.8%, Bg5 7.7%
- La tua mossa: **b4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in b4 attacca l'alfiere in c5, che vale più del pedone [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in b4 colpisce l'alfiere in c5 [[f:1]]. Controlla anche a5, una delle case del cavallo in c6 [[f:3]]. È la prima scelta dell'analisi, con [[l:P:f1e2]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c5d4]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b2b4"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"controlla-casa","params":{"casa":"a5","chi":"c6","da":"b4","pezzo":"n"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b2b4"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b2b4"} [5] {"a":"b2b4","b":"f1e2","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 40: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - 0.00: Bd4 Ra2 d6 Nf3 a6 Be2 O-O O-O h6 Nxd4
  - +0.38: Be7 Nf3 d6 Bb2 a6 g3 h5 h4 g6 Bg2
  - +0.52: Bf8 Nf3 d6 h3 h6 g3 Nh7 b5 Nb8 Nc3
  - +0.70: Bd6 Nf3 O-O g3 a5 b5 Ne7 Nc3 Bc5 Na4
  - +3.59: Bb6 c5 d5 cxb6 axb6 Nc3 dxe4 Be3 Nd5 Nxd5
- Fascia: 191 partite; vince il Bianco 49.2%, patta 2.6%, vince il Nero 48.2%
- Mosse più giocate: Bd4 70.7%, Bb6 13.1%, Be7 7.3%, Bd6 3.1%, Bxf2+ 1.6%
- Avversario: **Bd4** (70.7%, 135 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere in d4 si mette al sicuro dal pedone in b4 e attacca la torre in a1 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere in d4 è al riparo dal pedone [[f:1]]. Da d4 punta la torre in a1, che vale più dell'alfiere [[f:2]]. L'alfiere occupa anche il centro [[f:4]]. L'analisi la mette al primo posto, con [[l:P:c5e7]] poco indietro [[f:5]][[f:6]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:a1a2]] [[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d4","attaccante":"b4","con":"p","da":"c5","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"attacca","params":{"casa":"a1","con":"b","da":"d4","perche":"vale-di-piu","pezzo":"r"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [6] {"a":"c5d4","b":"c5e7","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a1a2"}

## Posizione 42: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - 0.00: Ra2 d6 Be2 Bb6 Nf3 a5 b5 Nd4 Nxd4 Bxd4
  - -2.82: b5 Bxa1 bxc6 bxc6 Nd2 d6 Ne2 c5 Nb3 Bd4
  - -4.67: g4 Bxa1 g5 Ng8 h4 d6 Bh3 Nd4 Nf3 Bxh3
  - -4.78: f4 Bxa1 f5 Nd4 g4 d5 cxd5 Nxd5 g5 Nf4
  - -4.81: h4 Bxa1 g4 h6 Bg2 d6 g5 Ng8 Ne2 Nd4
- Fascia: 138 partite; vince il Bianco 44.9%, patta 2.9%, vince il Nero 52.2%
- Mosse più giocate: Ra2 92.8%, b5 2.9%, Nc3 1.4%, Bd2 0.7%, Bg5 0.7%
- La tua mossa: **Ra2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La torre in a2 si toglie dall'attacco dell'alfiere in d4 [[f:1]]. Il prezzo: il Bianco rinuncia all'arrocco lungo [[f:2]].
  - Approfondita: La torre in a2 è al riparo dall'alfiere [[f:1]]. In a2 difende anche il pedone in f2 [[f:3]]. Il prezzo è la rinuncia all'arrocco lungo [[f:2]]. L'analisi la mette al primo posto: [[l:P:b4b5]] resta più indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:d7d6]] [[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a2","attaccante":"d4","con":"b","da":"a1","pezzo":"r"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"a1a2"} [2] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"a1a2"} [3] {"kind":"difende","params":{"attaccante":"d4","casa":"f2","chi":"b","con":"r","da":"a2","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"a1a2"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a1a2"} [5] {"a":"a1a2","b":"b4b5","distacco":"sensibile","pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","type":"migliore","uci":"d7d6"}

## Posizione 43: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4 6. Ra2

- FEN: `r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - -0.03: d6 Nf3 Bb6 Be2 O-O O-O a5 b5 Nd4 Nxd4
  - -0.02: a6 Nf3
  - 0.00: O-O Be2 d6 Nf3 Bb6 O-O a5 b5 Nd4 Nxd4
  - +0.07: h6 Nf3 a6 Be2 O-O Nxd4 Nxd4 Be3 Nxe2 Rxe2
  - +0.22: Qe7 Nf3 O-O b5 Nd8 Nxd4 exd4 Be2 a6 b6
- Fascia: 136 partite; vince il Bianco 46.3%, patta 4.4%, vince il Nero 49.3%
- Mosse più giocate: d6 46.3%, O-O 22.8%, a6 13.2%, a5 6.6%, Ng4 5.9%
- Avversario: **d6** (46.3%, 63 partite, solida) — DA SPIEGARE
  - Base (mossa): La casa d7 si libera e l'alfiere in c8 ha la linea aperta [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando d7, il pedone in d6 apre la strada all'alfiere in c8 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. L'alternativa [[l:P:a7a6]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:g1f3]], che sviluppa il cavallo [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","type":"effetto","uci":"d7d6"} [2] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"a7a6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","type":"migliore","uci":"g1f3"} [6] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","type":"effetto","uci":"g1f3"}

## Posizione 44: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4 6. Ra2 d6

- FEN: `r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 Bb6 Be2 a5 b5 Nd4 Nxd4 Bxd4 a4 Be6
  - 0.00: Be2 Bb6 Nf3 a5 b5 Nd4 Nxd4 Bxd4 a4 O-O
  - -0.29: Ne2 Bb6 Nbc3 O-O Na4 Bd4 Nac3 Be6 Nxd4 Nxd4
  - -0.30: g3 Bb6 Nf3 Bg4 Bg2 Nd4 h3 Bxf3 Bxf3 a5
  - -0.36: Nd2 Bb6 Ndf3 O-O g3 a5 b5 Ne7 Bg2 c6
- Fascia: 79 partite; vince il Bianco 48.1%, patta 3.8%, vince il Nero 48.1%
- Mosse più giocate: b5 24.1%, Nf3 21.5%, h3 13.9%, Bb2 11.4%, Be3 6.3%
- La tua mossa: **Nf3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:1]]. Da lì guarda d4 ed e5 [[f:2]]. L'analisi la mette al primo posto, con [[l:P:f1e2]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:d4b6]], con l'alfiere che controlla la casa d4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1e2","distacco":"minimo","pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -","type":"migliore","uci":"d4b6"} [7] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -","type":"effetto","uci":"d4b6"}

## Posizione 45: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4 6. Ra2 d6 7. Nf3

- FEN: `r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -0.13: Bb6 Be2 Bg4 O-O Bxf3 Bxf3 a5 b5 Nd4 Nc3
  - -0.07: Bg4 Be2 Bb6 O-O Bxf3 Bxf3 a5 b5 Nd4 Nc3
  - -0.01: O-O b5 Ne7 Nxd4 exd4 a4 a6 Ra3 c6 Be2
  - +0.05: a6 Be2 O-O O-O Be6 Nxd4 Nxd4 f4 exf4 Bxf4
  - +0.17: Nd7 b5 Ne7 Nxd4 exd4 Be2 O-O O-O a6 f4
- Fascia: 42 partite; vince il Bianco 50.0%, patta 2.4%, vince il Nero 47.6%
- Mosse più giocate: Bg4 42.9%, Ng4 16.7%, Be6 11.9%, a5 7.1%, Bb6 7.1%
- Fine della linea: dati-insufficienti
