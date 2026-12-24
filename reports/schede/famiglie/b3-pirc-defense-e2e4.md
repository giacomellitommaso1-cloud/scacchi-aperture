# Scheda dei fatti (ridotta: linea principale ed errori utili): Pirc Defense (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `b3-pirc-defense-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -15 cp, popolarità 3.7%, posizioni da imparare 35, copertura alla mossa 5 11.6%, S 0.17, T 0.02

## Obiettivo e piani

- Linea più giocata dai Maestri: d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Na6 O-O c5
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): e7e5 24%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nc3 81%, Nero Nf6 79%, Bianco Nf3 34%, Nero Bg7 23%, Nero Nd7 16%, Bianco Bc4 13%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:d2d4 g8f6 b1c3 g7g6 f2f4 f8g7 g1f3 e8g8 f1d3 b8a6 e1g1 c7c5]]. Qui il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:d2d4 g8f6 b1c3 g7g6 f2f4 f8g7 g1f3 e8g8 f1d3 b8a6 e1g1 c7c5]]. Qui il Bianco ha un leggero vantaggio [[f:1]]. Alla fine di questa linea il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r1bq1rk1/pp2ppbp/n2p1np1/2p5/3PPP2/2NB1N2/PPP3PP/R1BQ1RK1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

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
- La tua mossa: **d6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 controlla la casa e5 [[f:1]]. È la Difesa Pirc (Pirc Defense) [[f:2]].
  - Approfondita: Il pedone in d6 guarda e5 [[f:1]]. Lasciando d7, apre la strada all'alfiere in c8 [[f:3]]. L'analisi preferisce [[l:P:e7e5]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:d2d4]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"openingId":"df9f911a2d","pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [5] {"a":"e7e5","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 2: 1. e4 d6

- FEN: `rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.34: d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 a4 O-O
  - +0.30: Nc3 c5 Nge2 a6 d4 cxd4 Nxd4 Nf6 h3 e5
  - +0.25: Nf3 c5 d4 cxd4 Nxd4 Nf6 Nc3 a6 h3 e5
  - +0.15: Ne2 Nf6 Nbc3 e6 d4 d5 Ng3 c5 Bg5 cxd4
  - +0.12: c3 Nf6 Qc2 g6 Nf3 Bg7 d4 O-O Be2 c5
- Fascia: 1764633 partite; vince il Bianco 49.5%, patta 4.4%, vince il Nero 46.1%
- Mosse più giocate: d4 48.3%, Nf3 28.7%, Bc4 8.3%, Nc3 4.9%, f4 3.7%
- Avversario: **d4** (48.3%, 853019 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il Bianco mette il pedone in d4, al centro [[f:1]]. Da lì controlla e5 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b1c3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 3: 1. e4 d6 2. d4

- FEN: `rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Re1
  - +0.45: g6 Nc3
  - +0.49: e5 Nf3 exd4 Nxd4 Be7 Bf4 Nc6 Nc3 Nf6 Qd2
  - +0.52: a6 Nc3 e5 Nf3 exd4 Nxd4 Nf6 Bf4 Be7 Qd2
  - +0.61: c6 c4 d5 exd5 cxd5 Nf3 Nf6 Nc3 Nc6 Bg5
- Fascia: 967278 partite; vince il Bianco 50.2%, patta 4.4%, vince il Nero 45.4%
- Mosse più giocate: Nf6 56.6%, g6 10.6%, e6 8.1%, c6 7.6%, e5 5.3%
- La tua mossa: **Nf6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4 [[f:1]]. Controlla anche la casa d5 [[f:2]].
  - Approfondita: Il Nero sviluppa il cavallo in f6 [[f:3]]. Il pedone in e4 è sotto attacco [[f:1]]. Il cavallo controlla pure le case d5 ed e4 [[f:2]]. L'analisi la mette al primo posto, con [[l:P:g7g6]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:f1d3]], con l'alfiere che difende il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"g7g6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"}

## Posizione 6: 1. e4 d6 2. d4 Nf6

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: Bd3 e5 Nf3 exd4 Nxd4 g6 O-O Bg7 Bg5 O-O
  - +0.37: Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O a4 exd4
  - +0.30: Nd2 e5 c3 exd4 cxd4 Qe7 Bd3 Nxe4 Nxe4 d5
  - +0.29: f3 e6 Be3 Be7 c4 O-O Nc3 a6 Bd3 c5
  - +0.16: Qe2 e5 Nf3 c6 c3 Qc7 Qc2 Be7 Bd3 Bg4
- Fascia: 550809 partite; vince il Bianco 49.1%, patta 4.5%, vince il Nero 46.4%
- Mosse più giocate: Nc3 72.9%, Bd3 13.5%, e5 4.5%, f3 2.6%, Nf3 1.9%
- Avversario: **Nc3** (72.9%, 401449 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c3 e difende il pedone in e4, attaccato dal cavallo in f6 [[f:1]][[f:2]]. Controlla anche la casa d5 [[f:3]].
  - Approfondita: Il cavallo in c3 copre il pedone in e4 [[f:1]][[f:2]]. Da lì guarda d5 [[f:3]]. L'analisi preferisce [[l:P:f1d3]], con una differenza minima [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e7e5]], che sfida il pedone in d4 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [8] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e5"}

## Posizione 9: 1. e4 d6 2. d4 Nf6 3. Nc3

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: e5 Nf3 Nbd7 Bc4 Be7 a4 O-O O-O c6 Re1
  - +0.52: g6 Be3 Bg7 Qd2 c6 Bh6 Bxh6 Qxh6 Qa5 Bd3
  - +0.53: e6 Nf3 Nbd7 a4 Be7 Bd3 e5 O-O O-O h3
  - +0.53: Nbd7 f4 e5 Nf3 exd4 Qxd4 c6 Bd2 Qb6 O-O-O
  - +0.68: Nc6 d5 Nb8 h3 g6 Be3 Bg7 g4 c6 Bg2
- Fascia: 435682 partite; vince il Bianco 50.5%, patta 4.5%, vince il Nero 45.0%
- Mosse più giocate: g6 61.8%, c6 18.1%, Nbd7 6.3%, e5 5.7%, Nc6 2.1%
- La tua mossa: **g6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Lasciando g7, il pedone in g6 apre la linea all'alfiere in f8 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La casa g7 si libera e l'alfiere in f8 ha la strada aperta [[f:1]]. L'analisi preferisce [[l:P:e7e5]], con una differenza minima [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c1e3]], che sviluppa l'alfiere [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [4] {"a":"e7e5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1e3"} [6] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 16: 1. e4 d6 2. d4 Nf6 3. Nc3 g6

- FEN: `rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.51: Be3 c6 Nf3 Bg7 a4 O-O h3 Nbd7 Be2 e5
  - +0.43: Nf3 Bg7 Be3 O-O Qd2 c6 a4 Nbd7 h3 e5
  - +0.37: f3 Bg7 Be3 c6 a4 O-O Nge2 e5 dxe5 dxe5
- Fascia: 318863 partite; vince il Bianco 50.9%, patta 4.4%, vince il Nero 44.7%
- Mosse più giocate: Nf3 33.7%, Bg5 18.5%, f4 8.4%, Bc4 7.1%, Be3 6.7%
- Avversario: **Nf3** (33.7%, 107416 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e controlla la casa e5 [[f:1]][[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il secondo cavallo bianco va in gioco da f3 [[f:1]]. Da lì sorveglia e5 [[f:2]]. L'analisi preferisce [[l:P:c1e3]], e la differenza è minima [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:f8g7]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1e3"} [5] {"a":"c1e3","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 23: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3

- FEN: `rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.56: Bg7 Be3 a6 Qd2 b5 Bd3 O-O Bh6 Nc6 e5
  - +0.56: c6 Be3 Bg7 a4 Nbd7 Be2 O-O O-O e5 dxe5
  - +0.69: a6 Bc4 Nc6 d5 Nb8 a4 Bg4 h3 Bxf3 Qxf3
  - +0.89: Nc6 Be3 Bg7 Qd2 a6 d5 Nb8 Bh6 Bxh6 Qxh6
  - +1.10: a5 Be3 c6 Qd2 Na6 O-O-O Nc7 d5 Bg4 Be2
- Fascia: 179201 partite; vince il Bianco 49.7%, patta 4.9%, vince il Nero 45.5%
- Mosse più giocate: Bg7 92.1%, Bg4 4.8%, c6 1.0%, Nbd7 0.9%, Nc6 0.5%
- La tua mossa: **Bg7** (regola: identita) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g7 [[f:1]]. E l'arrocco corto del Nero è più vicino [[f:2]].
  - Approfondita: L'alfiere nero si sviluppa in g7 [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. L'analisi la mette al primo posto, con [[l:P:c7c6]] quasi allo stesso livello [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [4] {"a":"f8g7","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 34: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.44: Be3 O-O Qd2 c6 a4 Nbd7 h3 e5 dxe5 Nxe5
  - +0.41: Be2 O-O O-O e5 dxe5 dxe5 Nxe5 Nxe4 Nxe4 Qxd1
  - +0.34: a3 a6 Bc4 b5 Ba2 Nc6 h3 e6 O-O Bb7
  - +0.30: Bg5 c6 Qd2 O-O h4 h5 Bh6 b5 Bxg7 Kxg7
  - +0.24: h3 O-O Be3 d5 exd5 Nxd5 Nxd5 Qxd5 Be2 c5
- Fascia: 232159 partite; vince il Bianco 49.1%, patta 4.9%, vince il Nero 46.0%
- Mosse più giocate: Bc4 22.3%, Bd3 15.6%, Be3 14.7%, Bg5 14.0%, e5 11.4%
- Avversario: **Bc4** (22.3%, 51859 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in c4 e controlla la casa d5 [[f:1]][[f:2]]. L'arrocco corto del Bianco è più vicino [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4 [[f:1]]. Da lì guarda d5 [[f:2]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:3]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e8g8]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [5] {"a":"c1e3","b":"f1c4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 45: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.16: O-O Bb3 Bg4 h3 Bxf3 Qxf3 Nc6 Qd1 a6 Be3
  - +0.33: Nxe4 Bxf7+ Kxf7 Nxe4 Rf8 O-O Kg8 h3 b6 Re1
  - +0.47: c6 Bb3 O-O O-O Bg4 h3 Bxf3 Qxf3 Nbd7 a4
- Fascia: 91913 partite; vince il Bianco 50.5%, patta 4.6%, vince il Nero 44.9%
- Mosse più giocate: O-O 73.6%, Bg4 8.2%, c6 4.4%, Nxe4 3.4%, Nc6 2.3%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero arrocca corto, con il re in g8 e la torre in f8 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Re in g8 e torre in f8: il Nero arrocca [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:f6e4]], resta poco indietro [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:e1g1]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"f6e4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"}

## Posizione 53: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: O-O Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Nd7 c3 c5
  - +0.15: Bb3 Bg4 h3 Bxf3 Qxf3 Nc6 Be3 e5 dxe5 dxe5
  - +0.05: Qe2 Bg4 e5 dxe5 dxe5 Nfd7 e6 Ne5 exf7+ Kh8
- Fascia: 68486 partite; vince il Bianco 50.2%, patta 4.6%, vince il Nero 45.2%
- Mosse più giocate: O-O 53.5%, Bg5 11.7%, Be3 9.7%, h3 7.0%, Bf4 6.1%
- Avversario: **O-O** (53.5%, 36625 partite, solida) — DA SPIEGARE
  - Base (mossa): Anche il Bianco arrocca corto: re in g1 e torre in f1 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il re bianco si arrocca, con la torre in f1 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. L'alternativa [[l:P:c4b3]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:f6e4]] [[f:5]]. Con quella mossa il cavallo prende il pedone in e4, e il Bianco può riprendere [[f:6]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"c4b3","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"f6e4"} [6] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"f6e4"}

## Posizione 61: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - +0.17: Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Nd7 c3 c5 Bc2
  - +0.26: Bg4 h3 Bxf3 Qxf3 Nc6 Be3 e5 d5 Nd4 Qd1
  - +0.42: Nc6 d5 Nb8 a4 a5 Be3 e5 dxe6 Bxe6 Bxe6
  - +0.48: e6 Re1 Nc6 Bb5 h6 h3 Rb8 Rb1 Nd7 a4
  - +0.50: a5 e5 Ne8 h3 c6 a4 dxe5 dxe5 Qxd1 Rxd1
- Fascia: 41219 partite; vince il Bianco 50.9%, patta 4.9%, vince il Nero 44.2%
- Mosse più giocate: Bg4 23.5%, Nxe4 13.6%, Nbd7 13.5%, Nc6 12.0%, c6 10.9%
- La tua mossa: **Nxe4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il pedone in e4, e il Bianco può riprendere [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 prende il pedone in e4 [[f:1]]. Lasciando f6, apre la linea dell'alfiere in g7 [[f:3]]. È la prima scelta dell'analisi, con [[l:P:c8g4]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c3e4]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"f6e4"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPn3/2N2N2/PPP2PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"bg7"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"c8g4","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [6] {"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPn3/2N2N2/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"c3e4"}

## Posizione 62: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4

- FEN: `rnbq1rk1/ppp1ppbp/3p2p1/8/2BPn3/2N2N2/PPP2PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.12: Nxe4 d5 Bd3 dxe4 Bxe4 Nd7 c3 c5 Bc2 cxd4
  - 0.00: Bxf7+ Rxf7 Nxe4 h6 h3 Qf8 Re1 Rxf3 gxf3 Bxh3
  - -1.11: Re1 Nxc3 bxc3 h6 a4 a5 d5 Nd7 Nd4 Nc5
  - -1.12: a4 Nxc3 bxc3 c5 Re1 Qc7 Bg5 e6 Ba2 c4
  - -1.16: Ne2 Nf6 c3 Bg4 Ne1 c5 d5 Bd7 a4 Na6
- Fascia: 5589 partite; vince il Bianco 45.8%, patta 5.1%, vince il Nero 49.0%
- Mosse più giocate: Nxe4 83.3%, Bxf7+ 11.9%, Re1 1.5%, Qd3 0.5%, Nd5 0.4%
- Avversario: **Nxe4** (83.3%, 4655 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il cavallo in e4 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in c3 prende il cavallo in e4 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:c4f7]], è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d6d5]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPn3/2N2N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"c3e4"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPN3/5N2/PPP2PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPn3/2N2N2/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"c4f7","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPn3/2N2N2/PPP2PPP/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"d6d5"}

## Posizione 63: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4

- FEN: `rnbq1rk1/ppp1ppbp/3p2p1/8/2BPN3/5N2/PPP2PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.09: d5 Bd3 dxe4 Bxe4 Nd7 c3 c5 Bc2 cxd4 Nxd4
  - +3.94: a5 Be2 a4 Re1 h6 Bd2 a3 b4 e5 dxe5
  - +4.13: Nc6 Ng3 Bg4 c3 e5 dxe5 Bxf3 gxf3 Qh4 Be2
  - +4.15: Bg4 Be2 d5 Nc3 Nc6 Be3 e6 Ne1 Bf5 f4
  - +4.27: h6 Ng3 e5 dxe5 dxe5 Qxd8 Rxd8 h4 Nc6 h5
- Fascia: 4710 partite; vince il Bianco 45.2%, patta 5.2%, vince il Nero 49.6%
- Mosse più giocate: d5 100.0%, c5 0.0%, c6 0.0%
- La tua mossa: **d5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 attacca insieme l'alfiere in c4 e il cavallo in e4, entrambi senza difensori [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in d5 ha due bersagli [[f:1]]. Da d5 colpisce l'alfiere in c4 e il cavallo in e4 [[f:1]]. Occupa anche il centro [[f:3]]. L'analisi la mette al primo posto: [[l:P:a7a5]] resta più indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c4d3]], con l'alfiere che si mette in salvo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"c4","casa2":"e4","chi":"","chiPezzo":"","con":"p","da":"d5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d6d5"} [2] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d6d5"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"d6d5"} [5] {"a":"d6d5","b":"a7a5","distacco":"sensibile","pos":"rnbq1rk1/ppp1ppbp/3p2p1/8/2BPN3/5N2/PPP2PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [6] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"c4d3"} [7] {"kind":"mette-in-salvo","params":{"a":"d3","attaccante":"d5","con":"p","da":"c4","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"c4d3"}

## Posizione 64: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4 d5

- FEN: `rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.19: Bd3 dxe4 Bxe4 Nd7 c3 c5 Bc2 cxd4 Nxd4 a6
  - -0.16: Qd3 dxc4 Qxc4 Bg4 Neg5 h6 Ne5 hxg5 Nxg4 Qxd4
  - -0.17: Qe2 dxc4 Qxc4 Bg4 Neg5 h6 Ne5 hxg5 Nxg4 Qxd4
  - -0.20: Bxd5 Qxd5 Qd3 Bf5 Re1 Nc6 c4 Qd7 d5 e6
  - -0.22: Re1 dxc4 Bf4 Be6 h4 Bd5 h5 Re8 Qe2 Nc6
- Fascia: 4688 partite; vince il Bianco 45.4%, patta 5.2%, vince il Nero 49.4%
- Mosse più giocate: Bxd5 57.0%, Bd3 24.3%, Bb3 5.9%, Ned2 3.8%, Neg5 1.5%
- Avversario: **Bxd5** (57.0%, 2672 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere prende il pedone in d5, e il Nero può riprendere [[f:1]]. L'alfiere in d5 difende il cavallo in e4 [[f:2]].
  - Approfondita: L'alfiere in c4 prende il pedone in d5 [[f:1]]. Da d5 copre il cavallo in e4 [[f:2]]. L'analisi preferisce [[l:P:c4d3]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:d8d5]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"b","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"c4d5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"d5","pezzo":"n","stato":"scoperto"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"c4d5"} [3] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"c4d3"} [4] {"a":"c4d3","b":"c4d5","distacco":"piccolo","pos":"rnbq1rk1/ppp1ppbp/6p1/3p4/2BPN3/5N2/PPP2PPP/R1BQ1RK1 w - -","secondo":false,"type":"confronto"} [5] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"d8d5"}

## Posizione 65: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4 d5 8. Bxd5

- FEN: `rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - -0.26: Qxd5 Re1 Nc6 c3 Bf5 Ng3 Bg4 Bf4 Rac8 Ne4
  - +4.42: a5 Bc4 h6 Re1 Nc6 d5 Na7 Be3 b5 Bf1
  - +4.49: h6 Bb3 Nc6 c3 a5 Ba4 Bf5 Nc5 e5 Be3
  - +4.53: c5 dxc5 Qc7 c3 h6 Qe2 Nc6 Be3 Bg4 Ned2
  - +4.75: Nc6 Bxc6 bxc6 c3 Bf5 Nc5 Bg4 h3 Bxf3 Qxf3
- Fascia: 2671 partite; vince il Bianco 45.1%, patta 5.5%, vince il Nero 49.4%
- Mosse più giocate: Qxd5 99.9%, c6 0.1%, Qd6 0.0%, Qd7 0.0%
- La tua mossa: **Qxd5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna riprende in d5 e il materiale torna uguale [[f:1]]. Attacca anche il cavallo in e4 [[f:2]].
  - Approfondita: La donna nera prende l'alfiere in d5, e il materiale torna uguale [[f:1]]. Da d5 punta il cavallo in e4 [[f:2]]. Controlla anche le case d4, e4 ed e5 [[f:3]]. L'analisi la mette al primo posto: [[l:P:a7a5]] resta più indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:f1e1]], con la torre che difende il cavallo [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d8d5"} [2] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d8d5"} [3] {"kind":"controlla-centro","params":{"case":"d4 e4 e5","da":"d5","pezzo":"q"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d8d5"} [4] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"d8d5"} [5] {"a":"d8d5","b":"a7a5","distacco":"sensibile","pos":"rnbq1rk1/ppp1ppbp/6p1/3B4/3PN3/5N2/PPP2PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [6] {"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [8] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"q","con":"r","da":"e1","pezzo":"n","stato":"attaccato"},"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 66: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4 d5 8. Bxd5 Qxd5

- FEN: `rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.18: Re1 Nc6 c3 Bf5 Qe2 e5 dxe5 Nxe5 Nxe5 Qxe5
  - -0.23: Nc3 Qc4 d5 Rd8 Qe1 Re8 Ne5 Qh4 Qe2 Nd7
  - -0.30: Qd3 Bf5 Re1 Nc6 c4 Qd7 d5 e6 Bg5 exd5
  - -0.34: Qe2 Nc6 c3 e5 dxe5 Nxe5 Bf4 Bg4 Bxe5 Qxe5
  - -0.43: Ned2 Nc6 c3 b6 Re1 Re8 Qb3 Be6 Qd1 Na5
- Fascia: 2670 partite; vince il Bianco 45.1%, patta 5.5%, vince il Nero 49.4%
- Mosse più giocate: Nc3 56.7%, Re1 30.7%, Qd3 3.5%, Ng3 2.3%, Neg5 2.1%
- Avversario: **Nc3** (56.7%, 1514 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo torna in c3: si mette al sicuro dalla donna e la attacca [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in c3 si toglie dall'attacco della donna in d5 [[f:1]]. Così è lui ad attaccare la donna [[f:2]]. In c3 difende anche il pedone in a2 [[f:4]]. L'analisi preferisce [[l:P:f1e1]], con una differenza minima [[f:5]][[f:6]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:d5h5]], con la donna che si mette al sicuro [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"c3","attaccante":"d5","con":"q","da":"e4","pezzo":"n"},"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"e4c3"} [2] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"e4c3"} [3] {"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"effetto","uci":"e4c3"} [5] {"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [6] {"a":"f1e1","b":"e4c3","distacco":"minimo","pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3PN3/5N2/PPP2PPP/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [7] {"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"d5h5"} [8] {"kind":"mette-in-salvo","params":{"a":"h5","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d5h5"}

## Posizione 67: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4 d5 8. Bxd5 Qxd5 9. Nc3

- FEN: `rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.26: Qh5 h3 b6 Re1 Bb7 Rxe7 Bxf3 Qxf3 Qxf3 gxf3
  - -0.23: Qc4 d5 Bxc3 bxc3 Rd8 Qe1 Re8 Qd2 e5 Qd3
  - -0.21: Qf5 Re1 Nc6 Ne2 e5 c3 Re8 dxe5 Nxe5 Nxe5
  - -0.19: Qa5 d5 Rd8 Qe2 Re8 Bd2 c6 Qc4 b5 Qc5
  - 0.00: Qd6 Re1 Nc6 d5 Nb4 Bg5 Re8 Qd2 Bxc3 Qxc3
- Fascia: 1531 partite; vince il Bianco 45.9%, patta 5.9%, vince il Nero 48.2%
- Mosse più giocate: Qd8 39.1%, Qh5 18.4%, Qc4 13.4%, Qd6 9.7%, Qa5 9.5%
- La tua mossa: **Qh5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna in h5 si toglie dall'attacco del cavallo in c3 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: La donna nera in h5 è al riparo dal cavallo [[f:1]]. Da lì controlla ancora la casa d5 [[f:3]]. L'analisi la mette al primo posto, con [[l:P:d5c4]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:h2h3]] [[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h5","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d5h5"} [2] {"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P4/2N2N2/PPP2PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"h5","pezzo":"q"},"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"d5h5"} [4] {"pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"d5h5"} [5] {"a":"d5h5","b":"d5c4","distacco":"minimo","pos":"rnb2rk1/ppp1ppbp/6p1/3q4/3P4/2N2N2/PPP2PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [6] {"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P4/2N2N2/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"h2h3"}

## Posizione 68: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4 d5 8. Bxd5 Qxd5 9. Nc3 Qh5

- FEN: `rnb2rk1/ppp1ppbp/6p1/7q/3P4/2N2N2/PPP2PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -0.27: h3 b6 Re1 Bb7 Ne4 Qf5 Qe2 Re8 g4 Qd7
  - -0.44: Ne4 Bg4 c3 Bxf3 Qxf3 Qxf3 gxf3 Nc6 Bf4 e5
  - -0.44: Ne5 Qxd1 Rxd1 Rd8 Bf4 Na6 Rd2 g5 Be3 c5
  - -0.58: Re1 Bg4 h3 Bxf3 Qxf3 Qxf3 gxf3 Re8 Nb5 Na6
  - -0.62: Be3 Bg4 Ne4 Nc6 c3 Bxf3 Qxf3 Qxf3 gxf3 b6
- Fascia: 290 partite; vince il Bianco 42.8%, patta 7.9%, vince il Nero 49.3%
- Mosse più giocate: Bf4 24.8%, h3 18.6%, Re1 16.2%, Be3 10.3%, Ne5 7.6%
- Avversario: **Bf4** (24.8%, 72 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): L'alfiere in f4 è un errore [[f:1]]. La risposta è [[l:Q:c8g4]], che inchioda il cavallo in f3 [[f:2]][[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:c8g4]] [[f:2]]. L'alfiere esce in g4 [[f:4]]. Il cavallo in f3 resta inchiodato, perché dietro c'è la donna in d1 [[f:3]]. Il Nero ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":72,"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P4/2N2N2/PPP2PPP/R1BQ1RK1 w - -","type":"perdita","uci":"c1f4"} [2] {"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","type":"migliore","uci":"c8g4"} [3] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"c8g4"} [4] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"c8g4"} [5] {"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","scale":"leggero-vantaggio","side":"b","type":"valutazione"}

## Posizione 69: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4 d5 8. Bxd5 Qxd5 9. Nc3 Qh5 10. Bf4

- FEN: `rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -0.99: Bg4 Qd3 Bxf3 Qxf3 Qxf3 gxf3 Nc6 d5 Nd4 Kg2
  - -0.13: b6 Ne5 Qxd1 Raxd1 Bb7 Rfe1 Na6 a3 c6 d5
  - -0.07: Na6 Re1 Bg4 Rxe7 Bxf3 Qxf3 Qxf3 gxf3 Bxd4 Bxc7
  - -0.05: c5 d5 Bg4 Re1 e6 h3 Bxf3 Qxf3 Qxf3 gxf3
  - +0.03: Nc6 h3 Nxd4 Nxd4 Qxd1 Raxd1 e5 Bxe5 Bxe5 Nd5
- Fascia: 78 partite; vince il Bianco 37.2%, patta 14.1%, vince il Nero 48.7%
- Mosse più giocate: c6 53.8%, Bg4 30.8%, Na6 7.7%, Nc6 5.1%, Nd7 1.3%
- La tua mossa: **Bg4** (regola: punizione) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g4 e inchioda il cavallo in f3: dietro c'è la donna in d1 [[f:1]]. Il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: L'alfiere di c8 entra in gioco in g4 [[f:3]]. Il cavallo in f3 è inchiodato, perché alle sue spalle c'è la donna [[f:1]]. L'analisi la mette al primo posto: [[l:P:b7b6]] resta più indietro [[f:4]][[f:5]]. Il Nero ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:d4d5]] [[f:6]].
  - Fatti: [1] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"c8g4"} [2] {"pos":"rn3rk1/ppp1ppbp/6p1/7q/3P1Bb1/2N2N2/PPP2PPP/R2Q1RK1 w - -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"c8g4"} [4] {"pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","type":"migliore","uci":"c8g4"} [5] {"a":"c8g4","b":"b7b6","distacco":"sensibile","pos":"rnb2rk1/ppp1ppbp/6p1/7q/3P1B2/2N2N2/PPP2PPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [6] {"pos":"rn3rk1/ppp1ppbp/6p1/7q/3P1Bb1/2N2N2/PPP2PPP/R2Q1RK1 w - -","type":"migliore","uci":"d4d5"}

## Posizione 70: 1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Bc4 O-O 6. O-O Nxe4 7. Nxe4 d5 8. Bxd5 Qxd5 9. Nc3 Qh5 10. Bf4 Bg4

- FEN: `rn3rk1/ppp1ppbp/6p1/7q/3P1Bb1/2N2N2/PPP2PPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -0.88: d5 Rd8 Qe2 Bxc3 bxc3 Bxf3 gxf3 Rxd5 Qxe7 Nd7
  - -0.92: h3 Bxf3 Qxf3 Qxf3 gxf3 Nc6 d5 Nd4 Kg2 Rfd8
  - -0.92: Qd3 Bxf3 Qxf3 Qxf3 gxf3 Nc6 d5 Nd4 Kg2 Nxc2
  - -1.01: Bxc7 Nc6 Ne2 Bxf3 gxf3 Qxf3 c3 e5 Re1 Rac8
  - -1.07: Ne2 c5 dxc5 Nc6 Qd3 Rfd8 Qb3 Na5 Qb4 Bxf3
- Fascia: 25 partite; vince il Bianco 32.0%, patta 12.0%, vince il Nero 56.0%
- Mosse più giocate: Bxc7 68.0%, Re1 12.0%, h3 12.0%, Nd5 4.0%, Qd3 4.0%
- Fine della linea: dati-insufficienti
