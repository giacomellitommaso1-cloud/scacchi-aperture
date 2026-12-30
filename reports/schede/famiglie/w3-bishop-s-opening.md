# Scheda dei fatti (ridotta: linea principale ed errori utili): Bishop's Opening (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w3-bishop-s-opening`
- Mosse da spiegare (segnate DA SPIEGARE): 22
- Metriche: solidità -19 cp, popolarità 7.6%, posizioni da imparare 67, copertura alla mossa 5 24.5%, S 0.12, T 0.11

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3 dxe4 Ng5 O-O Ncxe4
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 20%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 83%, Bianco Nf3 57%, Nero Nc6 43%, Bianco Bb3 19%, Nero Bc5 17%, Bianco Nc3 16%
- Struttura alla fine della linea: {"centralPawns":2,"doubled":[],"halfOpenFiles":["b:d","w:e"],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:g8f6 d2d3 c7c6 g1f3 d7d5 c4b3 f8d6 b1c3 d5e4 f3g5 e8g8 c3e4]]. Qui le due parti sono in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:g8f6 d2d3 c7c6 g1f3 d7d5 c4b3 f8d6 b1c3 d5e4 f3g5 e8g8 c3e4]]. Qui le due parti sono in equilibrio [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/pp3ppp/2pb1n2/4p1N1/4N3/1B1P4/PPP2PPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"}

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
- Fascia: 48306652 partite; vince il Bianco 49.3%, patta 4.2%, vince il Nero 46.5%
- Mosse più giocate: e5 49.8%, c5 14.3%, e6 8.9%, c6 8.6%, d5 8.0%
- Avversario: **e5** (49.8%, 24059273 partite, solida) — DA SPIEGARE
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
- Fascia: 24028081 partite; vince il Bianco 50.7%, patta 4.2%, vince il Nero 45.1%
- Mosse più giocate: Nf3 66.5%, Bc4 11.6%, Nc3 5.7%, d4 5.1%, f4 5.0%
- La tua mossa: **Bc4** (regola: identita) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in c4 e controlla la casa d5 [[f:1]][[f:2]]. È l'Apertura dell'Alfiere (Bishop's Opening) [[f:3]].
  - Approfondita: Il Bianco comincia dall'alfiere in c4 [[f:1]]. Da lì guarda d5 [[f:2]]. L'analisi preferisce [[l:P:g1f3]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"940ddf1d4d","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 7: 1. e4 e5 2. Bc4

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Bc5 Nf3 d6 d4 exd4 Nxd4 O-O O-O
  - +0.20: Nc6 Nf3 Bc5 O-O Nf6 d3 d6 c3 a6 a4
  - +0.21: Bc5 Nf3 Nc6 O-O Nf6 d3 d6 c3 O-O Re1
  - +0.22: d6 Nf3 Nf6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O
  - +0.41: c6 Nc3 Bc5 Qg4 g6 d3 d6 Qe2 Nf6 a4
- Fascia: 2794414 partite; vince il Bianco 50.3%, patta 4.1%, vince il Nero 45.6%
- Mosse più giocate: Nf6 36.9%, Nc6 30.6%, Bc5 13.2%, d6 8.5%, c6 2.4%
- Avversario: **Nf6** (36.9%, 1030957 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4 [[f:1]]. Controlla anche la casa d5 [[f:2]].
  - Approfondita: Il cavallo in f6 punta il pedone in e4 [[f:1]][[f:3]]. Controlla le case d5 ed e4 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b8c6]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:b1c3]], che difende il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 12: 1. e4 e5 2. Bc4 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nc3 Bc5 Nf3 d6 O-O O-O d4 exd4 Nxd4 Bg4
  - 0.00: d3 c6 Nf3 d5 Bb3 Bd6 Nc3 O-O O-O dxe4
  - -0.11: d4 exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O
  - -0.14: Qf3 c6 Nc3 b5 Bb3 b4 Na4 d6 Ne2 c5
  - -0.25: Qe2 Bc5 Nf3 O-O d3 c6 Be3 Bxe3 fxe3 d5
- Fascia: 1031228 partite; vince il Bianco 50.6%, patta 3.9%, vince il Nero 45.5%
- Mosse più giocate: d3 42.2%, Nf3 21.4%, Nc3 18.7%, d4 7.9%, Qf3 6.1%
- La tua mossa: **d4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco apre il centro con il pedone in d4 [[f:1]]. La casa d2 si libera: alfiere e donna hanno la strada aperta [[f:2]]. Il pedone controlla anche c5, una delle case dell'alfiere in f8 [[f:3]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 23: 1. e4 e5 2. Bc4 Nf6 3. d4

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.18: exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O Re1
  - +0.34: Nc6 d5 Nb8 Nc3 Bc5 Qf3 d6 Nge2 c6 h3
  - +0.67: d5 dxe5 dxc4 Qxd8+ Kxd8 exf6 gxf6 Be3 Be6 Nc3
  - +0.69: Qe7 Nf3 d5 dxe5 dxc4 exf6 Qxf6 Bg5 Qd6 Qe2
  - +0.82: Nxe4 dxe5 c6 Qe2 Qe7 Qxe4 d5 Qe2 dxc4 Nc3
- Fascia: 82502 partite; vince il Bianco 55.4%, patta 3.3%, vince il Nero 41.4%
- Mosse più giocate: exd4 48.3%, Nxe4 20.8%, d6 9.0%, Nc6 8.9%, d5 6.4%
- Avversario: **exd4** (48.3%, 39832 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e5 prende il pedone in d4, e il Bianco può riprendere [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero accetta lo scambio e prende il pedone in d4 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:b8c6]], resta più indietro [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:g1f3]], con il cavallo che attacca il pedone in d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e5d4"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"b8c6","distacco":"sensibile","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"}
- Avversario: **Nxe4** (20.8%, 17160 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in e4 è un errore [[f:1]]. Con [[l:Q:d4e5]] il Bianco prende il pedone in e5 e il materiale torna uguale [[f:2]][[f:3]].
  - Approfondita: Il cavallo nero si butta sul pedone in e4, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:d4e5]] [[f:2]]. Il pedone in d4 prende il pedone in e5, e il materiale torna uguale [[f:3]]. Dopo la mossa del cavallo il pedone nero in e5 è senza difensori [[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":100,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"perdita","uci":"f6e4"} [2] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"statico"} [5] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}
- Avversario: **d6** (9.0%, 7400 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il pedone in d6 è un errore [[f:1]]. La risposta è [[l:Q:d4e5]]: il Bianco prende il pedone in e5, e il Nero può riprendere [[f:2]][[f:3]].
  - Approfondita: La spinta in d6 è un errore per l'analisi [[f:1]]. La risposta è [[l:Q:d4e5]] [[f:2]]. Il pedone in d4 prende il pedone in e5, e il Nero può riprendere [[f:3]]. Lasciando d4, il Bianco apre anche la linea alla donna in d1 [[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":111,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"perdita","uci":"d7d6"} [2] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}
- Avversario: **d5** (6.4%, 5285 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il pedone in d5 è un errore [[f:1]]. Con [[l:Q:d4e5]] il Bianco prende il pedone in e5 [[f:2]][[f:3]].
  - Approfondita: Il Nero risponde al centro con d5, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:d4e5]] [[f:2]]. Il pedone in d4 prende il pedone in e5 [[f:3]]. Da e5 attacca anche il cavallo in f6 [[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":85,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"perdita","uci":"d7d5"} [2] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 34: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.25: Nf3 Bb4+ c3 dxc3 bxc3 Bc5 O-O d5 exd5 O-O
  - -0.61: Qxd4 Nc6 Qe3 Bb4+ c3 Ba5 Qe2 O-O Bg5 Nd4
  - -0.76: e5 d5 Bb3 Ne4 Ne2 Bc5 O-O Bg4 Qe1 c6
  - -0.98: Nd2 Bb4 Nf3 Nxe4 O-O Nf6 Re1+ Be7 Nb3 d5
  - -1.02: Bg5 Nc6 Nf3 Be7 O-O Nxe4 Bxe7 Nxe7 Re1 Nf6
- Fascia: 43939 partite; vince il Bianco 51.5%, patta 3.2%, vince il Nero 45.2%
- Mosse più giocate: e5 42.5%, Nf3 37.5%, Qxd4 13.2%, c3 3.0%, Bg5 2.1%
- La tua mossa: **Nf3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca il pedone in d4 [[f:1]]. L'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:3]]. Intanto attacca il pedone in d4 [[f:1]]. Controlla le case d4 ed e5 [[f:4]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. È la prima scelta dell'analisi, con [[l:P:d1d4]] poco indietro [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 35: 1. e4 e5 2. Bc4 Nf6 3. d4 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.97: dxe5 c6 Qe2 Nc5 a3 Be7 Nf3 O-O O-O b5
  - -0.38: Bd5 Nf6 dxe5 Nxd5 Qxd5 d6 Nf3 Nc6 Bg5 Be7
  - -0.80: Bd3 d5 dxe5 Bc5 Bxe4 Qh4 Qe2 Qxe4 Qxe4 dxe4
  - -1.23: Ne2 exd4 Qxd4 Nf6 Nbc3 Be7 Ng3 Nc6 Qd1 Ne5
  - -1.33: Nf3 d5 Bd3 exd4 Nxd4 Nc5 O-O Be7 Re1 Nxd3
- Fascia: 17151 partite; vince il Bianco 59.6%, patta 2.9%, vince il Nero 37.5%
- Mosse più giocate: dxe5 80.7%, Nf3 6.4%, Qf3 4.0%, Bxf7+ 3.8%, Qe2 2.2%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c4d5]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:d4e5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 38,6% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:f8c5]]: la trovi nel 25,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"c4d5","distacco":"sensibile","pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":38.58009095502779,"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":1,"percent":25.423728813559322,"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 36: 1. e4 e5 2. Bc4 Nf6 3. d4 d6

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.93: dxe5 dxe5 Qxd8+ Kxd8 Nf3 Nc6 Bxf7 Ke7 Bb3 Nxe4
  - +0.34: Nf3 exd4 Nxd4 Nxe4 Qe2 d5 Nd2 Bb4 c3 O-O
  - +0.19: Nc3 exd4 Qxd4 Nc6 Qd1 Be7 Nf3 O-O O-O Be6
  - 0.00: Bg5 Be7 Nc3 h6 Bxf6 Bxf6 dxe5 dxe5 Nd5 Nd7
  - 0.00: a3 Nxe4 dxe5 dxe5 Bxf7+ Kxf7 Qxd8 Bb4+ Qd2 Nxd2
- Fascia: 9690 partite; vince il Bianco 60.2%, patta 3.9%, vince il Nero 35.9%
- Mosse più giocate: dxe5 73.7%, Nf3 10.4%, Bg5 5.4%, Nc3 4.4%, c3 1.3%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d4e5]] compare nel 57,2% delle partite [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 62,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4P3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"g1f3","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":57.194982896237164,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":2,"percent":62.514970059880234,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4P3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4P3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d6e5"}

## Posizione 37: 1. e4 e5 2. Bc4 Nf6 3. d4 d5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.88: dxe5 dxc4 Qxd8+ Kxd8 exf6 gxf6 Nc3 Be6 Bf4 Kc8
  - +0.21: exd5 exd4 Nf3 Bb4+ c3 Qe7+ Be2 dxc3 Nxc3 O-O
  - -0.62: Bb5+ c6 dxe5 Nxe4 Bd3 Nc5 Nc3 Be7 Nf3 Bg4
  - -1.30: Bxd5 Nxd5 exd5 Qxd5 Nf3 Bg4 dxe5 Qxd1+ Kxd1 Nc6
  - -1.43: Bb3 Nxe4 Nf3 exd4 O-O c5 c3 Nc6 cxd4 c4
- Fascia: 5281 partite; vince il Bianco 59.4%, patta 3.6%, vince il Nero 37.1%
- Mosse più giocate: exd5 57.1%, dxe5 36.0%, Bb3 4.2%, Bxd5 1.3%, Bb5+ 0.9%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e4d5]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d4e5]] si gioca nel 36% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:f6e4]], che compare nel 52,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d5c4]] [[f:9]], che prende l'alfiere in c4 senza che si possa riprendere [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [6] {"a":"d4e5","b":"e4d5","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":36.015906078394245,"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"d4e5"} [8] {"level":3,"percent":52.29067930489732,"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d5c4"} [10] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"b","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d5c4"}

## Posizione 59: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.19: Bb4+ c3 dxc3 bxc3 d5 exd5 Bd6 O-O O-O Bg5
  - -0.12: Nxe4 Qxd4 Nf6 Nc3 Be7 Bg5 h6 Qh4 d5 O-O-O
  - 0.00: Nc6 e5 Ne4 Qe2 Nc5 O-O Ne6 c3 d5 exd6
- Fascia: 21935 partite; vince il Bianco 53.6%, patta 3.2%, vince il Nero 43.2%
- Mosse più giocate: Nxe4 21.9%, Nc6 18.4%, Bc5 16.5%, Bb4+ 9.8%, d6 8.2%
- Avversario: **Nxe4** (21.9%, 4810 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il pedone in e4 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 prende il pedone in e4 [[f:1]]. Lasciando f6, apre la linea della donna in d8 [[f:3]]. L'analisi preferisce [[l:P:f8b4]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:d1d4]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8b4"} [5] {"a":"f8b4","b":"f6e4","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1d4"}

## Posizione 84: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - 0.00: Qxd4 Nf6 Nc3 Be7 Bg5 h6 Bxf7+ Kxf7 Ne5+ Kf8
  - -0.68: O-O d5 Qxd4 Be6 Re1 Nf6 Bb3 Nc6 Qd3 Bd6
  - -1.05: Nxd4 d5 Bd3 Nc5 Be2 Be7 O-O Bf6 c3 O-O
  - -1.06: Bb3 d5 O-O Be7 Qxd4 Nf6 Qd1 O-O c4 dxc4
  - -1.11: Bd3 Nc5 Nxd4 d5 Be2 Be7 O-O Bf6 Be3 Ne6
- Fascia: 6202 partite; vince il Bianco 53.6%, patta 2.6%, vince il Nero 43.7%
- Mosse più giocate: Qxd4 59.5%, O-O 21.5%, Bxf7+ 4.6%, c3 3.9%, Qe2 3.5%
- La tua mossa: **Qxd4** (regola: identita) — DA SPIEGARE
  - Base (mossa): La donna prende il pedone in d4 e attacca il cavallo in e4 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: La donna bianca prende il pedone in d4 [[f:1]]. Dal centro punta il cavallo in e4 [[f:2]]. Difende anche il pedone in f2 [[f:4]]. Controlla le case d5, e4 ed e5 [[f:5]]. L'analisi la mette al primo posto: [[l:P:e1g1]] resta più indietro [[f:6]][[f:7]]. La posizione è in equilibrio [[f:3]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [5] {"kind":"controlla-centro","params":{"case":"d5 e4 e5","da":"d4","pezzo":"q"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [6] {"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1d4"} [7] {"a":"d1d4","b":"e1g1","distacco":"sensibile","pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"}

## Posizione 98: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4

- FEN: `rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Nc6 Qh4 Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O
  - 0.00: Nc5 O-O Ne6 Re1 Nc6 Qe4 Bb4 Nc3 Bxc3 bxc3
  - +0.24: d5 Qxd5 Qxd5 Bxd5 Bb4+ c3 Nf6 Bb3 Bd6 Nbd2
  - +1.12: Qe7 O-O Nc6 Qd1 Nc5 Bg5 f6 Be3 Ne6 Nc3
  - +1.21: f5 Nc3 Qf6 Qe3 c6 Nxe4 fxe4 Qxe4+ Qe7 Qxe7+
- Fascia: 3692 partite; vince il Bianco 56.7%, patta 2.4%, vince il Nero 40.8%
- Mosse più giocate: Nf6 43.9%, Qe7 26.4%, Nd6 19.8%, d5 4.0%, f5 2.1%
- Avversario: **Nf6** (43.9%, 1620 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo torna in f6, al sicuro dalla donna [[f:1]]. Controlla le case d5 ed e4 [[f:2]].
  - Approfondita: Il cavallo in e4, attaccato dalla donna in d4, rientra in f6 [[f:1]]. Da lì guarda d5 ed e4 [[f:2]]. L'analisi la mette al primo posto, con [[l:P:e4c5]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:b1c3]], che sviluppa il cavallo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f6","attaccante":"d4","con":"q","da":"e4","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","type":"effetto","uci":"e4f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","type":"effetto","uci":"e4f6"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","type":"migliore","uci":"e4f6"} [4] {"a":"e4f6","b":"e4c5","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 112: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - 0.00: Nc3 Be7 Bg5 h6 Qh4 c6 O-O-O d5 Rhe1 Be6
  - -0.50: Bg5 Nc6 Qe3+ Qe7 Bxf6 gxf6 O-O Qxe3 fxe3 b6
  - -0.70: O-O d5 Re1+ Be6 Bd3 Nc6 Qa4 Be7 Ba6 Qb8
- Fascia: 1618 partite; vince il Bianco 47.2%, patta 2.4%, vince il Nero 50.4%
- Mosse più giocate: O-O 47.5%, Bg5 21.6%, Nc3 17.5%, Ng5 8.4%, Ne5 2.5%
- La tua mossa: **Nc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco mette in gioco il cavallo di b1, in c3 [[f:1]]. Da lì guarda d5 ed e4 [[f:2]]. L'analisi la sceglie per prima, con [[l:P:c1g5]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:f8e7]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"f8e7"} [7] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 117: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.11: Be7 Bg5 h6 Qh4 c6 O-O-O d5 Rhe1 Be6 Bd3
  - 0.00: c6 Bg5 d5 O-O-O Be7 Rhe1 Be6 Bd3 Nbd7 Qh4
  - 0.00: Nc6 Qh4 Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O h6 Bxh6
  - 0.00: Qe7+ Be3 c6 O-O d5 Bd3 Be6 Rae1 Nbd7 Ng5
  - +0.54: d6 Ng5 Qe7+ Qe3 h6 Nxf7 Rh7 O-O Qxe3 fxe3
- Fascia: 285 partite; vince il Bianco 52.6%, patta 1.4%, vince il Nero 46.0%
- Mosse più giocate: Nc6 48.8%, Be7 23.5%, c6 9.8%, Bb4 5.6%, d6 3.5%
- Avversario: **Nc6** (48.8%, 139 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e attacca la donna in d4 [[f:1]]. Difende anche il pedone in a7 [[f:2]].
  - Approfondita: Il cavallo in c6 attacca subito la donna [[f:1]][[f:3]]. Intanto copre il pedone in a7 [[f:2]]. Controlla le case d4 ed e5 [[f:4]]. L'analisi preferisce [[l:P:f8e7]], con una differenza minima [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]]. Una possibile continuazione per il Bianco è [[l:Q:d4h4]] [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4h4"}

## Posizione 122: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-cloud-eval`:
  - 0.00: Qh4 Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O h6 Bxh6 gxh6
  - -0.25: Qd3 Be7 Bg5 h6 Bh4 d6 O-O-O O-O Rhe1 Kh8
  - -0.64: Qd1 Bb4 O-O Bxc3 bxc3 O-O Bg5 d5 Bb3 h6
  - -0.75: Qe3+ Be7 O-O O-O a3 d6 Re1 Bg4 Nd5 Nxd5
  - -0.78: Qd2 Be7 O-O O-O Re1 Na5 Bd3 d5 Qe2 Nc6
- Fascia: 139 partite; vince il Bianco 53.2%, patta 0.7%, vince il Nero 46.0%
- Mosse più giocate: Qh4 75.5%, Qd3 16.5%, Qe3+ 4.3%, Qd1 2.9%, Bg5 0.7%
- La tua mossa: **Qh4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna in h4 si toglie dall'attacco del cavallo in c6 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: La donna bianca in h4 è al riparo dal cavallo [[f:1]]. Da lì controlla la casa d4 [[f:3]]. L'analisi la mette al primo posto, con [[l:P:d4d3]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d8e7]], che dà scacco [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"d4h4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"h4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"d4h4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4h4"} [5] {"a":"d4h4","b":"d4d3","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"d8e7"} [7] {"kind":"scacco","params":{"da":"e7","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"d8e7"}

## Posizione 124: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - -0.04: Qe7+ Be3 d5 Nxd5 Nxd5 Bxd5 Qxh4 Nxh4 Nb4 Be4
  - 0.00: d5 Nxd5 Nxd5 Qxd8+ Nxd8 Bxd5 Be6 Be4 Nc6 O-O
  - 0.00: Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O h6 Bxh6 gxh6 Qxh6
  - 0.00: Ne7 Bg5 Ng6 Qd4 Be7 h4 h6 O-O-O d6 Bxf6
  - 0.00: h6 Bf4 Bb4 O-O-O Bxc3 bxc3 O-O Bxh6 gxh6 Bd3
- Fascia: 105 partite; vince il Bianco 53.3%, patta 0.0%, vince il Nero 46.7%
- Mosse più giocate: Be7 56.2%, Bc5 12.4%, Bb4 10.5%, d5 8.6%, Qe7+ 4.8%
- Avversario: **Be7** (56.2%, 59 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere di f8 esce in e7 [[f:1]]. E l'arrocco corto del Nero è più vicino [[f:2]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. L'analisi preferisce [[l:P:d8e7]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:c1g5]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"d8e7"} [4] {"a":"d8e7","b":"f8e7","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","secondo":false,"type":"confronto"} [5] {"pos":"r1bqk2r/ppppbppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk2r/ppppbppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 126: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4 Be7

- FEN: `r1bqk2r/ppppbppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.15: Bg5 d6 O-O-O Be6 Rhe1 Bxc4 Qxc4 O-O Bxf6 Bxf6
  - -0.38: O-O d5 Rd1 Be6 Bg5 h6 Bxf6 Bxf6 Qg3 Bxc3
  - -0.90: Bf4 O-O O-O-O d5 Kb1 Bd7 Bb3 Ne4 Qh5 Nxf2
  - -0.96: Bb3 d5 Bf4 Be6 Ng5 Qd7 O-O-O O-O-O Rhe1 h6
  - -1.04: Be3 d5 O-O-O O-O Bb3 a5 a4 Nb4 Bg5 Bf5
- Fascia: 59 partite; vince il Bianco 50.8%, patta 0.0%, vince il Nero 49.2%
- Mosse più giocate: Bg5 84.7%, O-O 6.8%, Qg3 6.8%, Qg5 1.7%
- La tua mossa: **Bg5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g5 [[f:1]]. E l'arrocco lungo del Bianco è più vicino [[f:2]].
  - Approfondita: Il Bianco sviluppa l'ultimo alfiere in g5 [[f:1]]. Sul lato di donna non restano pezzi tra re e torre, quindi l'arrocco lungo si avvicina [[f:2]]. L'analisi la mette al primo posto: [[l:P:e1g1]] resta più indietro [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:d7d6]], che controlla la casa e5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bqk2r/ppppbppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1bqk2r/ppppbppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"pos":"r1bqk2r/ppppbppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1g5"} [4] {"a":"c1g5","b":"e1g1","distacco":"sensibile","pos":"r1bqk2r/ppppbppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqk2r/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk2r/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"migliore","uci":"d7d6"} [7] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqk2r/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 128: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4 Be7 8. Bg5

- FEN: `r1bqk2r/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.10: d6 O-O-O Be6 Rhe1 Bxc4 Qxc4 O-O Bxf6 Bxf6 Nd5
  - +0.53: d5 Nxd5 Nxd5 O-O-O Be6 Bxd5 Bxd5 c4 Bxg5+ Nxg5
  - +0.64: O-O O-O-O Ne8 Rhe1 Bxg5+ Nxg5 h6 f4 d6 Qh5
  - +1.13: Kf8 O-O-O h6 Rhe1 Rh7 Qf4 hxg5 Nxg5 Rh5 Nxf7
  - +1.13: h6 O-O-O Kf8 Rhe1 Rh7 Qf4 hxg5 Nxg5 Rh5 Nxf7
- Fascia: 108 partite; vince il Bianco 59.3%, patta 0.9%, vince il Nero 39.8%
- Mosse più giocate: O-O 34.3%, h6 34.3%, d6 13.0%, d5 11.1%, Nb4 4.6%
- Avversario: **O-O** (34.3%, 37 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il re nero in g8 è un errore [[f:1]]. La risposta è [[l:Q:e1c1]]: arrocco lungo del Bianco [[f:2]][[f:3]].
  - Approfondita: Il Nero mette il re in g8, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:e1c1]] [[f:2]]. Il Bianco arrocca lungo: re in c1 e torre in d1 [[f:3]]. Il Bianco ha un leggero vantaggio [[f:4]].
  - Fatti: [1] {"minCp":54,"pos":"r1bqk2r/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"perdita","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -","type":"migliore","uci":"e1c1"} [3] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -","type":"effetto","uci":"e1c1"} [4] {"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 130: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4 Be7 8. Bg5 O-O

- FEN: `r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.82: O-O-O Ne8 Rhe1 Bxg5+ Nxg5 h6 f4 d6 Qh5 Nf6
  - 0.00: O-O h6 Bd3 d5 Bxh6 gxh6 Qxh6 Nb4 Qg5+ Kh8
  - 0.00: Bd3 h6 Bxh6 gxh6 Qxh6 Re8 Qg5+ Kf8 Qh6+
  - -0.58: Qg3 d6 O-O-O Nh5 Qh4 Bxg5+ Nxg5 Nf6 Rhe1 Bd7
  - -0.64: Rd1 d6 Bd3 Re8 O-O h6 Rfe1 Be6 Bc1 Bf8
- Fascia: 40 partite; vince il Bianco 60.0%, patta 0.0%, vince il Nero 40.0%
- Mosse più giocate: O-O-O 90.0%, Bd3 10.0%
- La tua mossa: **O-O-O** (regola: punizione) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca lungo: re in c1 e torre in d1 [[f:1]]. Le torri sono collegate [[f:2]].
  - Approfondita: Re in c1 e torre in d1: il Bianco arrocca dalla parte di donna [[f:1]]. Così le torri si collegano [[f:2]]. L'analisi la mette al primo posto: [[l:P:e1g1]] resta più indietro [[f:3]][[f:4]]. Il Bianco ha un vantaggio chiaro [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:f6e8]] [[f:6]]. Lasciando f6, il cavallo apre la linea all'alfiere in e7 [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -","type":"effetto","uci":"e1c1"} [2] {"kind":"collega-torri","params":{},"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -","type":"effetto","uci":"e1c1"} [3] {"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -","type":"migliore","uci":"e1c1"} [4] {"a":"e1c1","b":"e1g1","distacco":"sensibile","pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/R3K2R w KQ -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -","type":"migliore","uci":"f6e8"} [7] {"kind":"apre","params":{"pezzi":"be7"},"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -","type":"effetto","uci":"f6e8"}

## Posizione 131: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4 Be7 8. Bg5 O-O 9. O-O-O

- FEN: `r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +1.03: Ne8 Rhe1 Bxg5+ Nxg5 h6 f4 d6 g4 Na5 Bd3
  - +1.26: d6 Bd3 g6 Rhe1 Be6 g4 Nxg4 Rxe6 fxe6 Qxg4
  - +2.41: h6 Bxh6 Nh7 Qg3 Bf6 Nd5 d6 h4 Be6 h5
  - +3.00: Nb4 Rhe1 c6 a3 h6 Rxe7 Qxe7 Bxf6 Qxf6 Qxf6
  - +3.25: d5 Nxd5 Nxd5 Bxd5 Qd6 Bxf7+ Rxf7 Rxd6 Bxd6 Qc4
- Fascia: 54 partite; vince il Bianco 66.7%, patta 1.9%, vince il Nero 31.5%
- Mosse più giocate: d6 46.3%, h6 33.3%, Na5 5.6%, Re8 5.6%, a6 3.7%
- Avversario: **d6** (46.3%, 25 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 controlla la casa e5 [[f:1]]. Il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: Il Nero mette un pedone in d6, che controlla e5 [[f:1]]. Lasciando d7, apre la strada all'alfiere in c8 [[f:3]]. L'analisi preferisce [[l:P:f6e8]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un vantaggio chiaro [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c4d3]], con l'alfiere che controlla la casa e4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -","type":"effetto","uci":"d7d6"} [2] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -","type":"effetto","uci":"d7d6"} [4] {"pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -","type":"migliore","uci":"f6e8"} [5] {"a":"f6e8","b":"d7d6","distacco":"piccolo","pos":"r1bq1rk1/ppppbppp/2n2n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R b - -","secondo":true,"type":"confronto"} [6] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -","type":"migliore","uci":"c4d3"} [7] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -","type":"effetto","uci":"c4d3"}

## Posizione 132: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4 Be7 8. Bg5 O-O 9. O-O-O d6

- FEN: `r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +1.09: Bd3 g6 Rhe1 Be6 g4 Re8 Bf5 gxf5 gxf5 Bxf5
  - +0.20: Rhe1 Bf5 Qf4 Bg6 g4 Re8 a3 Qd7 h3 h6
  - -0.08: Rhg1 Ng4 h3 Bxg5+ Nxg5 h6 hxg4 Qxg5+ Qxg5 hxg5
  - -0.12: h3 Bf5 Rhe1 Bg6 Ne2 Nh5 Bxe7 Nxe7 Nf4 Nxf4
  - -0.21: Kb1 Bf5 Rhe1 Bg6 g4 Qd7 Qg3 Nxg4 Bxe7 Nxe7
- Fascia: 32 partite; vince il Bianco 68.8%, patta 3.1%, vince il Nero 28.1%
- Mosse più giocate: Bd3 46.9%, Rhe1 31.3%, h3 12.5%, Rde1 6.3%, Kb1 3.1%
- La tua mossa: **Bd3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere in d3 controlla la casa e4 [[f:1]]. Il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: L'alfiere in d3 tiene d'occhio e4 [[f:1]]. Lasciando c4, apre la strada alla donna in h4 [[f:3]]. L'analisi la sceglie per prima: [[l:P:h1e1]] resta più indietro [[f:4]][[f:5]]. Il Bianco ha un vantaggio chiaro [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:g7g6]] [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -","type":"effetto","uci":"c4d3"} [2] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/7Q/2NB1N2/PPP2PPP/2KR3R b - -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qh4"},"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -","type":"effetto","uci":"c4d3"} [4] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -","type":"migliore","uci":"c4d3"} [5] {"a":"c4d3","b":"h1e1","distacco":"sensibile","pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/2B4Q/2N2N2/PPP2PPP/2KR3R w - -","secondo":true,"type":"confronto"} [6] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/6B1/7Q/2NB1N2/PPP2PPP/2KR3R b - -","type":"migliore","uci":"g7g6"}

## Posizione 133: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4 Be7 8. Bg5 O-O 9. O-O-O d6 10. Bd3

- FEN: `r1bq1rk1/ppp1bppp/2np1n2/6B1/7Q/2NB1N2/PPP2PPP/2KR3R b - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +1.03: g6 Rhe1 Be6 g4 Nxg4 Rxe6 fxe6 Qxg4 Bxg5+ Nxg5
  - +1.71: h6 Bxh6 Ne5 Bg5 Nxd3+ Rxd3 Re8 Re1 Be6 Nd4
  - +1.77: h5 h3 Be6 Rhe1 Re8 g4 Nd7 Qxh5 Nf8 Be4
  - +3.69: Ne5 Bxh7+ Nxh7 Bxe7 Nxf3 gxf3 g5 Qe4 Bf5 Qe3
  - +4.10: Bg4 Bxf6 h5 Bxe7 Qxe7 Qxe7 Nxe7 Be4 Rab8 Rhe1
- Fascia: 17 partite; vince il Bianco 58.8%, patta 0.0%, vince il Nero 41.2%
- Mosse più giocate: h6 41.2%, g6 35.3%, a6 5.9%, Nb4 5.9%, Bg4 5.9%
- Fine della linea: dati-insufficienti
