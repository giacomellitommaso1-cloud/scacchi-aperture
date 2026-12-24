# Scheda dei fatti (ridotta: linea principale ed errori utili): French Defense (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `b3-french-defense-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -28 cp, popolarità 8.9%, posizioni da imparare 33, copertura alla mossa 5 13.1%, S 0.20, T 0.01

## Obiettivo e piani

- Linea più giocata dai Maestri: d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 89%, c7c5 39%, e4d5 11%, e6d5 5%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nc3 45%, Nero Nf6 28%, Bianco Nd2 28%, Nero Bb4 20%, Nero Nd7 18%, Bianco Nf3 16%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":["c2","c3"],"halfOpenFiles":["w:b"],"isolated":["a3"],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:d2d4 d7d5 b1c3 f8b4 e4e5 c7c5 a2a3 b4c3 b2c3 g8e7 d1g4 e8g8]]. Qui il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:d2d4 d7d5 b1c3 f8b4 e4e5 c7c5 a2a3 b4c3 b2c3 g8e7 d1g4 e8g8]]. Qui il Bianco ha un leggero vantaggio [[f:1]]. Alla fine di questa linea il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/pp2nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)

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
- La tua mossa: **e6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. È la mossa che porta alla Difesa Francese («French Defense») [[f:2]].
  - Approfondita: Il Nero non mette il pedone in e5: lo ferma un passo prima, da dove guarda d5 [[f:1]]. Lasciando e7, allunga la strada davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Il Bianco può mettere un secondo pedone al centro con [[l:Q:d2d4]] [[f:4]]. Se il Bianco gioca [[l:Q:d2d4]], la tua mossa è [[l:Q:d2d4 d7d5]], che va a sfidare il pedone in e4 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"f5eca3f72a","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 2: 1. e4 e6

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6
  - +0.46: Nc3 c5 Nf3 a6 d4 cxd4 Nxd4 b5 Bd3 Bb7
  - +0.22: Nf3 d5 e5 c5 c3 d4 Na3 Nc6 Bd3 f5
  - +0.14: h3 d5 exd5 exd5 Nf3 Bd6 d4 Nf6 Bd3 O-O
  - 0.00: c3 d5 e5 d4 Nf3 Nc6 cxd4 Nge7 d5 Nxd5
- Fascia: 4297431 partite; vince il Bianco 47.2%, patta 4.4%, vince il Nero 48.3%
- Mosse più giocate: d4 46.2%, Nf3 29.7%, Nc3 5.3%, Bc4 5.1%, e5 3.5%
- Avversario: **d4** (46.2%, 1985395 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il Bianco mette un secondo pedone al centro, in d4 [[f:1]]. Da lì controlla e5 [[f:2]]. Controlla anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. L'analisi la sceglie per prima, con [[l:P:b1c3]] quasi allo stesso livello [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]]. Una possibile continuazione per il Nero è [[l:Q:d7d5]] [[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [8] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 3: 1. e4 e6 2. d4

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3
  - +0.46: a6 Bd3 d5 Nc3 c5 dxc5 Bxc5 exd5 exd5 Nxd5
  - +0.53: c5 d5 Nf6 Nc3 d6 dxe6 Bxe6 Nge2 Be7 Nf4
  - +0.53: Be7 e5 d5 Nf3 c5 c3 Bd7 Bd3 Nc6 O-O
  - +0.57: h6 Nc3 d5 Bd3 c5 exd5 exd5 dxc5 Bxc5 Bb5+
- Fascia: 2295727 partite; vince il Bianco 48.4%, patta 4.4%, vince il Nero 47.2%
- Mosse più giocate: d5 67.3%, c5 6.8%, d6 5.6%, c6 4.8%, b6 4.6%
- La tua mossa: **d5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Lasciando d7, si apre la linea della donna in d8 [[f:2]].
  - Approfondita: Il pedone nero in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera e la donna ha la linea aperta [[f:2]]. Il pedone controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 6: 1. e4 e6 2. d4 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6
  - +0.23: e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6
  - +0.21: Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd8 O-O Nc6
  - +0.18: exd5 exd5 Nf3 Nf6 Bd3 c5 c3 Be7 dxc5 Bxc5
  - -0.03: Bd3 dxe4 Bxe4 Nf6 Bf3 Be7 Ne2 O-O c4 c5
- Fascia: 1586643 partite; vince il Bianco 47.0%, patta 4.6%, vince il Nero 48.4%
- Mosse più giocate: e5 47.9%, exd5 28.2%, Nc3 16.5%, Nd2 3.2%, Bd3 1.7%
- Avversario: **e5** (47.9%, 760423 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e5 si toglie dall'attacco del pedone in d5 [[f:1]]. Controlla anche la casa d6 [[f:2]].
  - Approfondita: Invece di scambiare, il Bianco spinge in e5 e mette al sicuro il pedone [[f:1]]. Da e5 controlla d6: se l'alfiere in f8 si mette lì, può essere preso [[f:2]]. L'analisi preferisce [[l:P:b1c3]], con una differenza minima [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:c8d7]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"f8","da":"e5","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8d7"} [7] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8d7"}

## Posizione 9: 1. e4 e6 2. d4 d5 3. e5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.17: Bd7 c3 c5 Be2 Nc6 Nf3 cxd4 cxd4 Nge7 O-O
  - +0.18: c5 c3 Bd7 Nf3 Nc6 Be2 Nge7 O-O Ng6 Na3
  - +0.22: Ne7 c3 c5 Nf3 Nbc6 h4 cxd4 cxd4 Qb6 Bd3
  - +0.38: a6 c3 c5 Bd3 Bd7 Nf3 Nc6 a3 Qb6 dxc5
  - +0.52: Nh6 Bxh6 gxh6 Nf3 c5 Bb5+ Bd7 Bxd7+ Nxd7 c3
- Fascia: 878673 partite; vince il Bianco 45.1%, patta 4.3%, vince il Nero 50.6%
- Mosse più giocate: c5 81.2%, Nc6 5.8%, a6 2.4%, f6 2.1%, Bd7 2.0%
- La tua mossa: **Bd7** (regola: identita) — DA SPIEGARE
  - Base (mossa): L'alfiere di c8 esce in d7 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere di c8 si sviluppa in d7 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. Anche [[l:P:c7c5]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:f1e2]], che mette in gioco un alfiere [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8d7"} [2] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8d7"} [4] {"a":"c8d7","b":"c7c5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1e2"} [6] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 16: 1. e4 e6 2. d4 d5 3. e5 Bd7

- FEN: `rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Be2 c5 c3 Nc6 Nf3 Nge7 O-O cxd4 cxd4 Nf5
  - +0.26: Nf3 c5 c3 Nc6 Be2 Nge7 O-O Ng6 g3 f6
  - +0.18: c3 c5 Be2 Nc6 Nf3 Nge7 O-O Ng6 g3 f6
  - +0.18: a3 c5 c3 Nc6 Nf3 c4 Be2 f6 exf6 Nxf6
  - 0.00: Bd3 c5 dxc5 Nc6 Nf3 Bxc5 Nbd2 Qc7 Nb3 Nxe5
- Fascia: 17820 partite; vince il Bianco 46.2%, patta 4.1%, vince il Nero 49.7%
- Mosse più giocate: Nf3 55.1%, c3 10.5%, Nc3 7.6%, f4 6.8%, c4 5.5%
- Avversario: **Nf3** (55.1%, 9815 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo di g1 esce in f3 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:1]]. L'analisi preferisce [[l:P:f1e2]], ma la differenza è minima [[f:3]][[f:4]]. La posizione resta in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c7c5]] [[f:5]]. Quella spinta sfida il pedone in d4 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1e2"} [4] {"a":"f1e2","b":"g1f3","distacco":"minimo","pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [6] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 23: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3

- FEN: `rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.24: c5 c3 Nc6 Be2 Nge7 O-O Ng6 Be3 Be7 a3
  - +0.40: a6 c4 c5 cxd5 exd5 Nc3 Nc6 dxc5 Bxc5 Qxd5
  - +0.43: Ne7 b4 b6 c3 c5 h4 Nbc6 a3 Nf5 h5
  - +0.53: h6 c3 c5 Bd3 Nc6 O-O c4 Bc2 b5 b3
  - +0.58: a5 c4 dxc4 Bxc4 Bc6 O-O Nd7 Bd3 Nb6 Nc3
- Fascia: 13601 partite; vince il Bianco 45.4%, patta 4.1%, vince il Nero 50.5%
- Mosse più giocate: a6 56.0%, c5 32.5%, Nc6 3.9%, Ne7 1.9%, h6 1.4%
- La tua mossa: **c5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c5 sfida il pedone in d4 [[f:1]]. Lasciando c7, apre la strada alla donna in d8 [[f:2]].
  - Approfondita: Il pedone in c5 sfida quello in d4 [[f:1]]. La casa c7 si libera e la donna ha la linea aperta [[f:2]]. L'analisi la mette al primo posto, con [[l:P:a7a6]] poco indietro [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:c2c3]] [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"a7a6","distacco":"piccolo","pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c3"}

## Posizione 32: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5

- FEN: `rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.29: c3 Nc6 Be2 Nge7 O-O Ng6 Be3 Be7 a3 O-O
  - +0.21: Bd3 Nc6 dxc5 Bxc5 O-O Nge7 Nbd2 Nb4 Nb3 Nxd3
  - +0.16: dxc5 Bxc5 Bd3 Nc6 O-O Nge7 Nbd2 Nb4 Nb3 Nxd3
- Fascia: 8665 partite; vince il Bianco 42.3%, patta 3.8%, vince il Nero 54.0%
- Mosse più giocate: c3 44.1%, Nc3 14.8%, Be3 10.1%, c4 5.6%, Be2 5.0%
- Avversario: **c3** (44.1%, 3818 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone va a sostenere il centro da c3, e lasciando c2 apre la linea della donna [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La casa c2 si libera e la donna in d1 ha la linea aperta [[f:1]]. L'analisi la sceglie per prima [[f:3]]. L'alternativa [[l:P:f1d3]] è quasi allo stesso livello [[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:b8c6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c3"} [4] {"a":"c2c3","b":"f1d3","distacco":"minimo","pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 41: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3

- FEN: `rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - +0.32: Nc6 Be2 Nge7 O-O Ng6 Be3 Be7 a3 O-O Nbd2
  - +0.33: Qb6 Be2 Bb5 Bxb5+ Qxb5 Na3 Qd7 Nc2 cxd4 cxd4
  - +0.33: Ne7 Bd3 Nbc6 h4 Nf5 h5 cxd4 Bxf5 exf5 cxd4
  - +0.37: a6 Be2 Nc6 O-O cxd4 cxd4 Nge7 Na3 Nf5 Nc2
  - +0.52: Qc7 Be2 a6 O-O Nc6 Na3 Rc8 h4 cxd4 cxd4
- Fascia: 11797 partite; vince il Bianco 43.8%, patta 4.3%, vince il Nero 51.9%
- Mosse più giocate: Nc6 62.3%, Qb6 18.7%, cxd4 6.8%, a6 4.1%, c4 2.4%
- La tua mossa: **Nc6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo di b8 si sviluppa in c6 [[f:1]]. Da lì guarda d4 ed e5 [[f:2]]. L'analisi la mette al primo posto, con [[l:P:d8b6]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:f1e2]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d8b6","distacco":"minimo","pos":"rn1qkbnr/pp1b1ppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [7] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 48: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6

- FEN: `r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 62, fonte `lichess-eval-archive`:
  - +0.25: Be2 Nge7 Na3 cxd4 cxd4 Nf5 Nc2 Be7 O-O O-O
  - +0.17: a3 c4 Be2 Nge7 Nbd2 Nf5 O-O Be7 g4 Nh6
  - 0.00: h3 Qb6 Be2 cxd4 cxd4 Nh6 Nc3 Nf5 Na4 Qa5+
  - 0.00: Na3 cxd4 cxd4 Bxa3 bxa3 Qa5+ Bd2 Qxa3 Rb1 Nd8
  - 0.00: Bd3 cxd4 cxd4 Qb6 Be2 Nge7 Nc3 Nf5 Na4 Qa5+
- Fascia: 49971 partite; vince il Bianco 42.0%, patta 4.3%, vince il Nero 53.6%
- Mosse più giocate: Bb5 20.2%, Be2 19.9%, Bd3 16.9%, Be3 15.0%, a3 8.1%
- Avversario: **Bb5** (20.2%, 10096 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): L'alfiere in b5 è un errore [[f:1]]. Con [[l:Q:c6e5]] il cavallo prende il pedone in e5, e il Bianco può riprendere [[f:2]][[f:3]]. Nella linea che segue il Nero guadagna materiale [[f:4]].
  - Approfondita: L'alfiere bianco esce in b5, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:c6e5]] [[f:2]]. Il cavallo prende il pedone in e5, e il Bianco può riprendere [[f:3]]. Lasciando c6, il cavallo apre anche la linea all'alfiere in d7 [[f:5]]. Guardando tutta la linea, il Nero resta con materiale in più [[f:4]]. Il Nero ha un vantaggio chiaro [[f:6]].
  - Fatti: [1] {"minCp":172,"pos":"r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"perdita","uci":"f1b5"} [2] {"pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6e5"} [4] {"base":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","line":["c6e5","f3e5","d7b5"],"points":1,"side":"b","type":"materiale"} [5] {"kind":"apre","params":{"pezzi":"bd7"},"pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6e5"} [6] {"pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"}

## Posizione 55: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5

- FEN: `r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -1.47: Nxe5 Nxe5 Bxb5 a4 Ba6 dxc5 Bxc5 b4 Bd6 Nxf7
  - -0.10: cxd4 Bxc6 bxc6 cxd4 c5 O-O c4 b3 Rc8 Qc2
  - +0.02: Nge7 dxc5 Nxe5 Nxe5 Bxb5 a4 Bd7 O-O Ng6 Nxd7
  - +0.10: Qb6 Bxc6 bxc6 O-O a5 dxc5 Bxc5 c4 Ne7 Nc3
  - +0.12: Rc8 Bxc6 bxc6 O-O cxd4 cxd4 c5 Nc3 c4 Ne2
- Fascia: 23626 partite; vince il Bianco 40.4%, patta 4.5%, vince il Nero 55.1%
- Mosse più giocate: Nxe5 48.2%, Qb6 17.7%, a6 12.5%, cxd4 10.7%, Nge7 4.0%
- La tua mossa: **Nxe5** (regola: punizione) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il pedone in e5, e il Bianco può riprendere [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: Il cavallo in c6 prende il pedone in e5 [[f:1]]. Lasciando c6, apre la strada all'alfiere in d7 [[f:3]]. L'analisi preferisce questa mossa: [[l:P:c5d4]] resta più indietro [[f:4]][[f:5]]. Il Nero ha un vantaggio chiaro [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:f3e5]], con il cavallo che prende il cavallo senza che il Nero possa riprendere subito [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6e5"} [2] {"pos":"r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"bd7"},"pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6e5"} [4] {"pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6e5"} [5] {"a":"c6e5","b":"c5d4","distacco":"sensibile","pos":"r2qkbnr/pp1b1ppp/2n1p3/1BppP3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"} [7] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 57: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5

- FEN: `r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-eval-archive`:
  - -1.17: Nxe5 Bxb5 Na3 Bc6 O-O Nf6 Re1 cxd4 cxd4 Be7
  - -1.50: dxe5 Bxb5 a4 Qa5 Be3 Ba6 Bd2 Bd3 c4 Qa6
  - -1.50: dxe5 Bxb5 a4 Qa5 Be3 Ba6 Bd2 Bd3 c4 Qa6
  - -1.55: Bxd7+ Nxd7 c4 cxd4 O-O dxc4 Qxd4 Nb6 Qe4 Qd5
  - -1.55: Bxd7+ Nxd7 c4 cxd4 O-O dxc4 Qxd4 Nb6 Qe4 Qd5
  - -1.65: Be2 Nxf3+ Bxf3 cxd4 Qxd4 Ne7 O-O Nf5 Qd1 Bd6
  - -1.65: Be2 Nxf3+ Bxf3 cxd4 Qxd4 Ne7 O-O Nf5 Qd1 Bd6
- Fascia: 11355 partite; vince il Bianco 35.6%, patta 4.4%, vince il Nero 60.0%
- Mosse più giocate: Bxd7+ 60.6%, Nxe5 29.9%, dxe5 4.1%, Qa4 2.0%, Be2 1.2%
- Avversario: **Bxd7+** (60.6%, 6882 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere prende l'alfiere in d7 e dà scacco [[f:1]][[f:2]]. Il Nero ha comunque un vantaggio chiaro [[f:3]].
  - Approfondita: L'alfiere in b5 prende l'alfiere in d7, e il Nero può riprendere [[f:1]]. La mossa arriva con lo scacco [[f:2]]. L'analisi preferisce [[l:P:f3e5]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Nero ha un vantaggio chiaro [[f:3]]. Una possibile continuazione è [[l:Q:e5d7]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [2] {"kind":"scacco","params":{"da":"d7","pezzo":"b"},"pos":"r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [3] {"pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [4] {"pos":"r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"b5d7","distacco":"piccolo","pos":"r2qkbnr/pp1b1ppp/4p3/1Bppn3/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d7"}

## Posizione 59: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+

- FEN: `r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -1.57: Nxd7 c4 cxd4 O-O dxc4 Qxd4 Nb6 Be3 Qxd4 Bxd4
  - +3.55: Qxd7 Nxe5 Qb5 a4 Qa5 O-O cxd4 cxd4 Nf6 Qe2
  - +4.20: Kxd7 Nxe5+ Ke8 Qa4+ Ke7 dxc5 f6 Nd3 Kf7 Be3
  - +6.41: Ke7 Nxe5 cxd4 Ba4 f6 Nf3 Kf7 O-O Qc7 Nxd4
- Fascia: 6881 partite; vince il Bianco 34.5%, patta 4.6%, vince il Nero 60.9%
- Mosse più giocate: Nxd7 99.8%, Qxd7 0.2%
- La tua mossa: **Nxd7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo prende l'alfiere in d7 e para lo scacco [[f:1]][[f:2]]. Difende anche il pedone in c5 [[f:3]].
  - Approfondita: Il cavallo in e5 prende l'alfiere in d7 [[f:1]]. Così lo scacco è parato [[f:2]]. Intanto il pedone in c5, attaccato dal pedone in d4, riceve un difensore [[f:3]]. Da d7 il cavallo controlla la casa e5 [[f:4]]. L'analisi la mette al primo posto, e [[l:P:d8d7]] resta più indietro [[f:5]][[f:6]]. Il Nero ha un vantaggio chiaro [[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"","pezzo":"n","preso":"b","riprende":"no"},"pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d7"} [2] {"kind":"para-scacco","params":{"a":"d7","modo":"prende","pezzo":"n"},"pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d7"} [3] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"n","da":"d7","pezzo":"p","stato":"attaccato"},"pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d7"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d7"} [5] {"pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d7"} [6] {"a":"e5d7","b":"d8d7","distacco":"sensibile","pos":"r2qkbnr/pp1B1ppp/4p3/2ppn3/3P4/2P2N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"}

## Posizione 60: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+ Nxd7

- FEN: `r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - -1.53: c4 cxd4 O-O dxc4 Qxd4 Nb6 Be3 Qxd4 Bxd4 Ne7
  - -1.59: O-O Ngf6 c4 dxc4 Na3 c3 bxc3 Be7 Rb1 Qc8
  - -1.61: Be3 Ngf6 O-O Be7 Nbd2 O-O Ne5 Rc8 Ndf3 a6
  - -1.62: g3 cxd4 cxd4 Bd6 Nc3 Ne7 Bg5 Qb6 O-O Nc6
  - -1.66: Bf4 Be7 O-O Ngf6 a4 O-O a5 b5 dxc5 Nxc5
- Fascia: 6867 partite; vince il Bianco 34.6%, patta 4.6%, vince il Nero 60.8%
- Mosse più giocate: O-O 52.7%, dxc5 11.3%, Qa4 9.6%, Bg5 5.8%, Bf4 5.6%
- Avversario: **O-O** (52.7%, 3622 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca corto, con il re in g1 e la torre in f1 [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: Re in g1 e torre in f1: il Bianco arrocca [[f:1]]. L'analisi preferisce [[l:P:c3c4]], con una differenza minima [[f:3]][[f:4]]. Il Nero ha un vantaggio chiaro [[f:2]]. Una possibile continuazione è [[l:Q:g8f6]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c3c4"} [4] {"a":"c3c4","b":"e1g1","distacco":"minimo","pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"}

## Posizione 61: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+ Nxd7 8. O-O

- FEN: `r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 20, fonte `lichess-cloud-eval`:
  - -1.49: Ngf6 Bf4 Be7 a4 O-O h3 Qb6 Qe2 Rfc8 Rc1
  - -1.43: cxd4 Bf4 d3 Qxd3 Rc8 Qb5 Qb6 a4 a6 Qxb6
  - -1.42: Be7 c4 Ngf6 Nc3 cxd4 Qxd4 dxc4 Qxc4 O-O Rd1
  - -1.16: Bd6 c4 Ngf6 Nc3 cxd4 Nxd4 Nb6 cxd5 Nfxd5 Ndb5
  - -1.15: Qc7 c4 Ngf6 cxd5 Nxd5 Nc3 Nxc3 bxc3 Be7 d5
- Fascia: 4104 partite; vince il Bianco 34.7%, patta 4.8%, vince il Nero 60.5%
- Mosse più giocate: Ngf6 46.0%, cxd4 25.5%, Qb6 10.6%, Ne7 5.1%, Rc8 3.7%
- La tua mossa: **Ngf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'altro cavallo nero esce in f6 e controlla la casa e4 [[f:1]][[f:2]]. Il Nero ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il cavallo di g8 si sviluppa in f6 [[f:1]]. Da lì guarda e4 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:c5d4]] quasi allo stesso livello [[f:4]][[f:5]]. Il Nero ha un vantaggio chiaro [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:c1f4]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [4] {"pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c5d4","distacco":"minimo","pos":"r2qkbnr/pp1n1ppp/4p3/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c1f4"} [7] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c1f4"}

## Posizione 62: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+ Nxd7 8. O-O Ngf6

- FEN: `r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - -1.53: Bf4 Qb6 Qe2 Bd6 Ne5 cxd4 cxd4 O-O Be3 Rfc8
  - -1.55: c4 dxc4 Na3 c3 bxc3 Be7 Rb1 cxd4 cxd4 b6
  - -1.57: Qe2 Rc8 c4 dxc4 Qxc4 cxd4 Qxd4 Bc5 Qd3 O-O
  - -1.61: a4 Bd6 c4 cxd4 Nxd4 O-O cxd5 Nxd5 Nc3 N7f6
  - -1.64: Be3 Rc8 Nbd2 Be7 Qe2 O-O Rac1 Re8 h3 Qc7
- Fascia: 1889 partite; vince il Bianco 32.1%, patta 4.2%, vince il Nero 63.7%
- Mosse più giocate: Bg5 64.2%, Re1 10.0%, Ne5 5.5%, Qa4 3.7%, Nbd2 3.1%
- Avversario: **Bg5** (64.2%, 1212 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere in g5 inchioda il cavallo in f6: dietro c'è la donna in d8 [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: L'alfiere bianco di c1 esce in g5 [[f:3]]. Il cavallo in f6 è inchiodato, perché alle sue spalle c'è la donna [[f:1]]. L'analisi preferisce [[l:P:c1f4]], con una differenza minima [[f:4]][[f:5]]. Il Nero ha un vantaggio chiaro [[f:2]]. Una possibile continuazione è [[l:Q:h7h6]], con il pedone che attacca l'alfiere in g5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c1g5"} [2] {"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 b kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c1g5"} [4] {"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c1f4"} [5] {"a":"c1f4","b":"c1g5","distacco":"minimo","pos":"r2qkb1r/pp1n1ppp/4pn2/2pp4/3P4/2P2N2/PP3PPP/RNBQ1RK1 w kq -","secondo":false,"type":"confronto"} [6] {"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"migliore","uci":"h7h6"} [7] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"effetto","uci":"h7h6"}

## Posizione 63: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+ Nxd7 8. O-O Ngf6 9. Bg5

- FEN: `r2qkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 b kq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -1.66: h6 Bxf6 Nxf6 Qb3 Qb6 Qxb6 axb6 Re1 g6 Na3
  - -1.65: Be7 dxc5 Nxc5 Nbd2 O-O Be3 Qc7 c4 Rac8 Qe2
  - -1.65: a6 Nbd2 Be7 dxc5 Nxc5 b4 Ncd7 a3 h6 Be3
  - -1.59: cxd4 cxd4 Bd6 Re1 O-O Ne5 Qc7 Qe2 h6 Bf4
  - -1.54: Bd6 c4 h6 Bh4 dxc4 Na3 c3 Nc4 Be7 bxc3
- Fascia: 1248 partite; vince il Bianco 32.7%, patta 4.1%, vince il Nero 63.2%
- Mosse più giocate: Be7 48.6%, Qb6 19.9%, cxd4 12.7%, h6 10.7%, Bd6 4.2%
- La tua mossa: **h6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: Il pedone in h6 attacca l'alfiere [[f:1]]. L'alfiere vale più di un pedone [[f:1]]. È la prima scelta dell'analisi, con [[l:P:f8e7]] quasi allo stesso livello [[f:3]][[f:4]]. Il Nero ha un vantaggio chiaro [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:g5f6]], con l'alfiere che prende il cavallo [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 w kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"f8e7","distacco":"minimo","pos":"r2qkb1r/pp1n1ppp/4pn2/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 w kq -","type":"migliore","uci":"g5f6"} [6] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 w kq -","type":"effetto","uci":"g5f6"}

## Posizione 64: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+ Nxd7 8. O-O Ngf6 9. Bg5 h6

- FEN: `r2qkb1r/pp1n1pp1/4pn1p/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 w kq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -1.77: Bxf6 Nxf6 Qa4+ Qd7 Qa5 b6 Qa6 Bd6 Ne5 Qc7
  - -1.78: Bh4 Be7 Nbd2 O-O a4 cxd4 cxd4 Ne4 Bxe7 Qxe7
  - -1.79: Bf4 Qb6 Qe2 Bd6 dxc5 Qxc5 Bxd6 Qxd6 c4 Qa6
  - -1.80: Be3 Rc8 Nbd2 Bd6 c4 O-O dxc5 Bxc5 cxd5 Nxd5
  - -1.89: Bc1 Qc7 Be3 Bd6 dxc5 Bxc5 Bxc5 Qxc5 Re1 O-O
- Fascia: 134 partite; vince il Bianco 31.3%, patta 5.2%, vince il Nero 63.4%
- Mosse più giocate: Bh4 76.9%, Bxf6 17.2%, Be3 3.0%, Bf4 2.2%, Bc1 0.7%
- Avversario: **Bh4** (76.9%, 103 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere si ritira in h4 e si toglie dall'attacco del pedone in h6 [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: L'alfiere bianco scappa in h4, lontano dal pedone in h6 [[f:1]]. L'analisi preferisce [[l:P:g5f6]], con una differenza minima [[f:3]][[f:4]]. Il Nero ha un vantaggio chiaro [[f:2]]. Una possibile continuazione è [[l:Q:f8e7]] [[f:5]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 w kq -","type":"effetto","uci":"g5h4"} [2] {"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 b kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 w kq -","type":"migliore","uci":"g5f6"} [4] {"a":"g5f6","b":"g5h4","distacco":"minimo","pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp2B1/3P4/2P2N2/PP3PPP/RN1Q1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"migliore","uci":"f8e7"}

## Posizione 65: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+ Nxd7 8. O-O Ngf6 9. Bg5 h6 10. Bh4

- FEN: `r2qkb1r/pp1n1pp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 b kq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -1.84: Be7 dxc5 Nxc5 Nbd2 O-O Rc1 Rc8 Ne5 Re8 Re1
  - -1.71: cxd4 cxd4 Be7 Nc3 O-O Rc1 Rc8 a3 Nb6 Qb3
  - -1.66: a6 Qe2 Be7 dxc5 Nxc5 Nbd2 O-O Rfd1 Rc8 c4
  - -1.58: Bd6 c4 dxc4 Na3 c3 Nb5 Be7 Nxc3 cxd4 Qxd4
  - -1.57: Qc7 Nbd2 cxd4 cxd4 Bd6 Rc1 Qb6 Qa4 O-O Rc2
- Fascia: 103 partite; vince il Bianco 31.1%, patta 5.8%, vince il Nero 63.1%
- Mosse più giocate: Be7 39.8%, Qb6 25.2%, cxd4 14.6%, g5 10.7%, Bd6 7.8%
- La tua mossa: **Be7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere di f8 esce in e7 [[f:1]]. E l'arrocco corto è più vicino [[f:2]].
  - Approfondita: Il Nero sviluppa l'ultimo alfiere in e7 [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. L'analisi la mette al primo posto, con [[l:P:c5d4]] quasi allo stesso livello [[f:3]][[f:4]]. Il Nero ha un vantaggio chiaro [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:f1e1]], con la torre che controlla le case e4 ed e5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 b kq -","type":"migliore","uci":"f8e7"} [4] {"a":"f8e7","b":"c5d4","distacco":"minimo","pos":"r2qkb1r/pp1n1pp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qk2r/pp1nbpp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 w kq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [6] {"pos":"r2qk2r/pp1nbpp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 w kq -","type":"migliore","uci":"f1e1"} [7] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"e1","pezzo":"r"},"pos":"r2qk2r/pp1nbpp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 w kq -","type":"effetto","uci":"f1e1"}

## Posizione 66: 1. e4 e6 2. d4 d5 3. e5 Bd7 4. Nf3 c5 5. c3 Nc6 6. Bb5 Nxe5 7. Bxd7+ Nxd7 8. O-O Ngf6 9. Bg5 h6 10. Bh4 Be7

- FEN: `r2qk2r/pp1nbpp1/4pn1p/2pp4/3P3B/2P2N2/PP3PPP/RN1Q1RK1 w kq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -1.86: Re1 O-O Nbd2 cxd4 cxd4 Rc8 a3 Re8 Bg3 a5
  - -1.87: dxc5 Nxc5 Nbd2 O-O Ne5 Qb6 Ng4 Ncd7 Nxf6+ Nxf6
  - -1.87: a4 O-O Nbd2 cxd4 cxd4 Ne4 Bxe7 Qxe7 a5 Rac8
  - -1.88: Qd3 O-O a4 cxd4 cxd4 Ne4 Bxe7 Qxe7 Nbd2 Ndf6
  - -1.88: Nbd2 O-O Re1 cxd4 cxd4 Rc8 a3 Re8 Bg3 a5
- Fascia: 41 partite; vince il Bianco 31.7%, patta 4.9%, vince il Nero 63.4%
- Mosse più giocate: Nbd2 31.7%, Ne5 22.0%, Bxf6 9.8%, Bg3 9.8%, Re1 7.3%
- Fine della linea: dati-insufficienti
