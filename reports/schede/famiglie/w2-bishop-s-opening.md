# Scheda dei fatti (ridotta: linea principale ed errori utili): Bishop's Opening (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w2-bishop-s-opening`
- Mosse da spiegare (segnate DA SPIEGARE): 15
- Metriche: solidità -19 cp, popolarità 7.4%, posizioni da imparare 23, copertura alla mossa 5 10.0%, S 0.30, T 0.08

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
- La tua mossa: **Bc4** (regola: identita) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in c4 e controlla la casa d5 [[f:1]][[f:2]]. È l'Apertura dell'Alfiere (Bishop's Opening) [[f:3]].
  - Approfondita: Il Bianco comincia dall'alfiere in c4 [[f:1]]. Da lì guarda d5 [[f:2]]. L'analisi preferisce [[l:P:g1f3]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"940ddf1d4d","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 5: 1. e4 e5 2. Bc4

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Bc5 Nf3 d6 d4 exd4 Nxd4 O-O O-O
  - +0.20: Nc6 Nf3 Bc5 O-O Nf6 d3 d6 c3 a6 a4
  - +0.21: Bc5 Nf3 Nc6 O-O Nf6 d3 d6 c3 O-O Re1
  - +0.22: d6 Nf3 Nf6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O
  - +0.41: c6 Nc3 Bc5 Qg4 g6 d3 d6 Qe2 Nf6 a4
- Fascia: 2503915 partite; vince il Bianco 50.4%, patta 3.8%, vince il Nero 45.7%
- Mosse più giocate: Nf6 40.2%, Nc6 25.4%, Bc5 12.1%, d6 6.5%, c6 2.7%
- Avversario: **Nf6** (40.2%, 1006037 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4 [[f:1]]. Controlla anche la casa d5 [[f:2]].
  - Approfondita: Il cavallo in f6 punta il pedone in e4 [[f:1]][[f:3]]. Controlla le case d5 ed e4 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b8c6]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:b1c3]], che difende il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 8: 1. e4 e5 2. Bc4 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nc3 Bc5 Nf3 d6 O-O O-O d4 exd4 Nxd4 Bg4
  - 0.00: d3 c6 Nf3 d5 Bb3 Bd6 Nc3 O-O O-O dxe4
  - -0.11: d4 exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O
  - -0.14: Qf3 c6 Nc3 b5 Bb3 b4 Na4 d6 Ne2 c5
  - -0.25: Qe2 Bc5 Nf3 O-O d3 c6 Be3 Bxe3 fxe3 d5
- Fascia: 1006480 partite; vince il Bianco 49.3%, patta 3.8%, vince il Nero 46.9%
- Mosse più giocate: d3 31.4%, Nf3 25.2%, Nc3 20.2%, Qf3 9.3%, d4 5.4%
- La tua mossa: **d4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco apre il centro con il pedone in d4 [[f:1]]. La casa d2 si libera: alfiere e donna hanno la strada aperta [[f:2]]. Il pedone controlla anche c5, una delle case dell'alfiere in f8 [[f:3]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 13: 1. e4 e5 2. Bc4 Nf6 3. d4

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.18: exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O Re1
  - +0.34: Nc6 d5 Nb8 Nc3 Bc5 Qf3 d6 Nge2 c6 h3
  - +0.67: d5 dxe5 dxc4 Qxd8+ Kxd8 exf6 gxf6 Be3 Be6 Nc3
  - +0.69: Qe7 Nf3 d5 dxe5 dxc4 exf6 Qxf6 Bg5 Qd6 Qe2
  - +0.82: Nxe4 dxe5 c6 Qe2 Qe7 Qxe4 d5 Qe2 dxc4 Nc3
- Fascia: 55461 partite; vince il Bianco 53.4%, patta 3.2%, vince il Nero 43.4%
- Mosse più giocate: exd4 40.1%, Nxe4 22.2%, Nc6 12.5%, d6 10.2%, d5 6.9%
- Avversario: **exd4** (40.1%, 22221 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e5 prende il pedone in d4, e il Bianco può riprendere [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero accetta lo scambio e prende il pedone in d4 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:b8c6]], resta più indietro [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:g1f3]], con il cavallo che attacca il pedone in d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e5d4"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"b8c6","distacco":"sensibile","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"}
- Avversario: **Nxe4** (22.2%, 12322 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in e4 è un errore [[f:1]]. Con [[l:Q:d4e5]] il Bianco prende il pedone in e5 e il materiale torna uguale [[f:2]][[f:3]].
  - Approfondita: Il cavallo nero si butta sul pedone in e4, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:d4e5]] [[f:2]]. Il pedone in d4 prende il pedone in e5, e il materiale torna uguale [[f:3]]. Dopo la mossa del cavallo il pedone nero in e5 è senza difensori [[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":100,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"perdita","uci":"f6e4"} [2] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"statico"} [5] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}
- Avversario: **d6** (10.2%, 5668 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il pedone in d6 è un errore [[f:1]]. La risposta è [[l:Q:d4e5]]: il Bianco prende il pedone in e5, e il Nero può riprendere [[f:2]][[f:3]].
  - Approfondita: La spinta in d6 è un errore per l'analisi [[f:1]]. La risposta è [[l:Q:d4e5]] [[f:2]]. Il pedone in d4 prende il pedone in e5, e il Nero può riprendere [[f:3]]. Lasciando d4, il Bianco apre anche la linea alla donna in d1 [[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":111,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"perdita","uci":"d7d6"} [2] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 18: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.25: Nf3 Bb4+ c3 dxc3 bxc3 Bc5 O-O d5 exd5 O-O
  - -0.61: Qxd4 Nc6 Qe3 Bb4+ c3 Ba5 Qe2 O-O Bg5 Nd4
  - -0.76: e5 d5 Bb3 Ne4 Ne2 Bc5 O-O Bg4 Qe1 c6
  - -0.98: Nd2 Bb4 Nf3 Nxe4 O-O Nf6 Re1+ Be7 Nb3 d5
  - -1.02: Bg5 Nc6 Nf3 Be7 O-O Nxe4 Bxe7 Nxe7 Re1 Nf6
- Fascia: 25132 partite; vince il Bianco 49.3%, patta 2.9%, vince il Nero 47.8%
- Mosse più giocate: e5 32.1%, Qxd4 28.6%, Nf3 28.0%, Bg5 4.3%, c3 3.3%
- La tua mossa: **Nf3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca il pedone in d4 [[f:1]]. L'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:3]]. Intanto attacca il pedone in d4 [[f:1]]. Controlla le case d4 ed e5 [[f:4]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. È la prima scelta dell'analisi, con [[l:P:d1d4]] poco indietro [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 19: 1. e4 e5 2. Bc4 Nf6 3. d4 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.97: dxe5 c6 Qe2 Nc5 a3 Be7 Nf3 O-O O-O b5
  - -0.38: Bd5 Nf6 dxe5 Nxd5 Qxd5 d6 Nf3 Nc6 Bg5 Be7
  - -0.80: Bd3 d5 dxe5 Bc5 Bxe4 Qh4 Qe2 Qxe4 Qxe4 dxe4
  - -1.23: Ne2 exd4 Qxd4 Nf6 Nbc3 Be7 Ng3 Nc6 Qd1 Ne5
  - -1.33: Nf3 d5 Bd3 exd4 Nxd4 Nc5 O-O Be7 Re1 Nxd3
- Fascia: 12317 partite; vince il Bianco 58.3%, patta 2.9%, vince il Nero 38.8%
- Mosse più giocate: dxe5 65.6%, Qf3 9.6%, Nf3 6.5%, Qh5 6.4%, Bxf7+ 6.1%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c4d5]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:d4e5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 38,6% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:f8c5]]: la trovi nel 25,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"c4d5","distacco":"sensibile","pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":38.58009095502779,"pos":"rnbqkb1r/pppp1ppp/8/4p3/2BPn3/8/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":1,"percent":25.423728813559322,"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/8/4P3/2B1n3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 20: 1. e4 e5 2. Bc4 Nf6 3. d4 d6

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.93: dxe5 dxe5 Qxd8+ Kxd8 Nf3 Nc6 Bxf7 Ke7 Bb3 Nxe4
  - +0.34: Nf3 exd4 Nxd4 Nxe4 Qe2 d5 Nd2 Bb4 c3 O-O
  - +0.19: Nc3 exd4 Qxd4 Nc6 Qd1 Be7 Nf3 O-O O-O Be6
  - 0.00: Bg5 Be7 Nc3 h6 Bxf6 Bxf6 dxe5 dxe5 Nd5 Nd7
  - 0.00: a3 Nxe4 dxe5 dxe5 Bxf7+ Kxf7 Qxd8 Bb4+ Qd2 Nxd2
- Fascia: 8770 partite; vince il Bianco 56.1%, patta 4.2%, vince il Nero 39.7%
- Mosse più giocate: dxe5 57.2%, Nf3 14.3%, Bg5 8.6%, Nc3 7.0%, d5 3.2%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d4e5]] compare nel 57,2% delle partite [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 62,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4P3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"g1f3","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":57.194982896237164,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":2,"percent":62.514970059880234,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4P3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4P3/2B1P3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d6e5"}

## Posizione 26: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.19: Bb4+ c3 dxc3 bxc3 d5 exd5 Bd6 O-O O-O Bg5
  - -0.12: Nxe4 Qxd4 Nf6 Nc3 Be7 Bg5 h6 Qh4 d5 O-O-O
  - 0.00: Nc6 e5 Ne4 Qe2 Nc5 O-O Ne6 c3 d5 exd6
- Fascia: 11420 partite; vince il Bianco 53.4%, patta 2.8%, vince il Nero 43.9%
- Mosse più giocate: Nxe4 29.5%, Nc6 22.6%, Bc5 15.5%, d5 6.7%, c5 5.7%
- Avversario: **Nxe4** (29.5%, 3370 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il pedone in e4 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 prende il pedone in e4 [[f:1]]. Lasciando f6, apre la linea della donna in d8 [[f:3]]. L'analisi preferisce [[l:P:f8b4]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:d1d4]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8b4"} [5] {"a":"f8b4","b":"f6e4","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1d4"}

## Posizione 34: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - 0.00: Qxd4 Nf6 Nc3 Be7 Bg5 h6 Bxf7+ Kxf7 Ne5+ Kf8
  - -0.68: O-O d5 Qxd4 Be6 Re1 Nf6 Bb3 Nc6 Qd3 Bd6
  - -1.05: Nxd4 d5 Bd3 Nc5 Be2 Be7 O-O Bf6 c3 O-O
  - -1.06: Bb3 d5 O-O Be7 Qxd4 Nf6 Qd1 O-O c4 dxc4
  - -1.11: Bd3 Nc5 Nxd4 d5 Be2 Be7 O-O Bf6 Be3 Ne6
- Fascia: 4752 partite; vince il Bianco 54.7%, patta 2.5%, vince il Nero 42.8%
- Mosse più giocate: Qxd4 50.2%, O-O 17.7%, Ne5 6.0%, Nxd4 6.0%, Bxf7+ 5.7%
- La tua mossa: **Qxd4** (regola: identita) — DA SPIEGARE
  - Base (mossa): La donna prende il pedone in d4 e attacca il cavallo in e4 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: La donna bianca prende il pedone in d4 [[f:1]]. Dal centro punta il cavallo in e4 [[f:2]]. Difende anche il pedone in f2 [[f:4]]. Controlla le case d5, e4 ed e5 [[f:5]]. L'analisi la mette al primo posto: [[l:P:e1g1]] resta più indietro [[f:6]][[f:7]]. La posizione è in equilibrio [[f:3]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [5] {"kind":"controlla-centro","params":{"case":"d5 e4 e5","da":"d4","pezzo":"q"},"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [6] {"pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1d4"} [7] {"a":"d1d4","b":"e1g1","distacco":"sensibile","pos":"rnbqkb1r/pppp1ppp/8/8/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"}

## Posizione 38: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4

- FEN: `rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Nc6 Qh4 Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O
  - 0.00: Nc5 O-O Ne6 Re1 Nc6 Qe4 Bb4 Nc3 Bxc3 bxc3
  - +0.24: d5 Qxd5 Qxd5 Bxd5 Bb4+ c3 Nf6 Bb3 Bd6 Nbd2
  - +1.12: Qe7 O-O Nc6 Qd1 Nc5 Bg5 f6 Be3 Ne6 Nc3
  - +1.21: f5 Nc3 Qf6 Qe3 c6 Nxe4 fxe4 Qxe4+ Qe7 Qxe7+
- Fascia: 2384 partite; vince il Bianco 57.0%, patta 2.5%, vince il Nero 40.4%
- Mosse più giocate: Nf6 36.5%, Qe7 30.5%, Nd6 16.3%, f5 5.2%, d5 3.3%
- Avversario: **Nf6** (36.5%, 869 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo torna in f6, al sicuro dalla donna [[f:1]]. Controlla le case d5 ed e4 [[f:2]].
  - Approfondita: Il cavallo in e4, attaccato dalla donna in d4, rientra in f6 [[f:1]]. Da lì guarda d5 ed e4 [[f:2]]. L'analisi la mette al primo posto, con [[l:P:e4c5]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:b1c3]], che sviluppa il cavallo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f6","attaccante":"d4","con":"q","da":"e4","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","type":"effetto","uci":"e4f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","type":"effetto","uci":"e4f6"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","type":"migliore","uci":"e4f6"} [4] {"a":"e4f6","b":"e4c5","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 42: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - 0.00: Nc3 Be7 Bg5 h6 Qh4 c6 O-O-O d5 Rhe1 Be6
  - -0.50: Bg5 Nc6 Qe3+ Qe7 Bxf6 gxf6 O-O Qxe3 fxe3 b6
  - -0.70: O-O d5 Re1+ Be6 Bd3 Nc6 Qa4 Be7 Ba6 Qb8
- Fascia: 868 partite; vince il Bianco 48.7%, patta 2.3%, vince il Nero 49.0%
- Mosse più giocate: O-O 42.4%, Bg5 20.3%, Ng5 17.2%, Nc3 10.7%, Ne5 5.2%
- La tua mossa: **Nc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco mette in gioco il cavallo di b1, in c3 [[f:1]]. Da lì guarda d5 ed e4 [[f:2]]. L'analisi la sceglie per prima, con [[l:P:c1g5]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:f8e7]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/5N2/PPP2PPP/RNB1K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"f8e7"} [7] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 43: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.11: Be7 Bg5 h6 Qh4 c6 O-O-O d5 Rhe1 Be6 Bd3
  - 0.00: c6 Bg5 d5 O-O-O Be7 Rhe1 Be6 Bd3 Nbd7 Qh4
  - 0.00: Nc6 Qh4 Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O h6 Bxh6
  - 0.00: Qe7+ Be3 c6 O-O d5 Bd3 Be6 Rae1 Nbd7 Ng5
  - +0.54: d6 Ng5 Qe7+ Qe3 h6 Nxf7 Rh7 O-O Qxe3 fxe3
- Fascia: 100 partite; vince il Bianco 57.0%, patta 4.0%, vince il Nero 39.0%
- Mosse più giocate: Nc6 64.0%, Be7 8.0%, Qe7+ 6.0%, b6 4.0%, c6 3.0%
- Avversario: **Nc6** (64.0%, 64 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e attacca la donna in d4 [[f:1]]. Difende anche il pedone in a7 [[f:2]].
  - Approfondita: Il cavallo in c6 attacca subito la donna [[f:1]][[f:3]]. Intanto copre il pedone in a7 [[f:2]]. Controlla le case d4 ed e5 [[f:4]]. L'analisi preferisce [[l:P:f8e7]], con una differenza minima [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]]. Una possibile continuazione per il Bianco è [[l:Q:d4h4]] [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R b KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4h4"}

## Posizione 44: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-cloud-eval`:
  - 0.00: Qh4 Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O h6 Bxh6 gxh6
  - -0.25: Qd3 Be7 Bg5 h6 Bh4 d6 O-O-O O-O Rhe1 Kh8
  - -0.64: Qd1 Bb4 O-O Bxc3 bxc3 O-O Bg5 d5 Bb3 h6
  - -0.75: Qe3+ Be7 O-O O-O a3 d6 Re1 Bg4 Nd5 Nxd5
  - -0.78: Qd2 Be7 O-O O-O Re1 Na5 Bd3 d5 Qe2 Nc6
- Fascia: 64 partite; vince il Bianco 57.8%, patta 4.7%, vince il Nero 37.5%
- Mosse più giocate: Qh4 75.0%, Qd3 14.1%, Qe3+ 6.3%, Bxf7+ 1.6%, Qd1 1.6%
- La tua mossa: **Qh4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna in h4 si toglie dall'attacco del cavallo in c6 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: La donna bianca in h4 è al riparo dal cavallo [[f:1]]. Da lì controlla la casa d4 [[f:3]]. L'analisi la mette al primo posto, con [[l:P:d4d3]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d8e7]], che dà scacco [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"d4h4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"h4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"d4h4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4h4"} [5] {"a":"d4h4","b":"d4d3","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BQ4/2N2N2/PPP2PPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"d8e7"} [7] {"kind":"scacco","params":{"da":"e7","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"d8e7"}

## Posizione 45: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4 4. Nf3 Nxe4 5. Qxd4 Nf6 6. Nc3 Nc6 7. Qh4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/2B4Q/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - -0.04: Qe7+ Be3 d5 Nxd5 Nxd5 Bxd5 Qxh4 Nxh4 Nb4 Be4
  - 0.00: d5 Nxd5 Nxd5 Qxd8+ Nxd8 Bxd5 Be6 Be4 Nc6 O-O
  - 0.00: Bb4 Bg5 Bxc3+ bxc3 O-O O-O-O h6 Bxh6 gxh6 Qxh6
  - 0.00: Ne7 Bg5 Ng6 Qd4 Be7 h4 h6 O-O-O d6 Bxf6
  - 0.00: h6 Bf4 Bb4 O-O-O Bxc3 bxc3 O-O Bxh6 gxh6 Bd3
- Fascia: 48 partite; vince il Bianco 64.6%, patta 6.3%, vince il Nero 29.2%
- Mosse più giocate: Be7 54.2%, Bb4 16.7%, Bc5 16.7%, d5 8.3%, Nb4 2.1%
- Fine della linea: dati-insufficienti
