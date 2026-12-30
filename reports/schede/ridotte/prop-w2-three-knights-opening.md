# Scheda dei fatti (ridotta: linea principale ed errori utili): Three Knights Opening (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w2-three-knights-opening` (classica-tattica), albero `w2-three-knights-opening`
- Mosse da spiegare (segnate DA SPIEGARE): 17
- Metriche: solidità -7 cp, popolarità 7.8%, posizioni da imparare 27, copertura alla mossa 5 26.4%, S 0.23, T 0.10
- Pro: Più prevedibile: il 26% delle partite segue le tue linee fino alla tua 5ª mossa, contro l'8% di «Sistema Londra accelerato» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w2-three-knights-opening","type":"metrica","value":0.26395548475399866} [2] {"metric":"coverage5","treeId":"w2-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.07853100231253073}

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7 Re1
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 35%, e5d4 32%, d7d5 25%, e4d5 23%, c6d5 13%
- Arrocco corto o lungo a 12 semimosse dalla chiave, sui rami con reach >= 5% che ci arrivano (reach totale 0.169304): Bianco 100%, Nero 30%
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 93%, Nero Bb4 41%, Bianco Bb5 37%, Bianco Nd4 29%, Bianco Nc6 27%, Bianco Bd3 27%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":["c2","c3"],"halfOpenFiles":["w:b"],"isolated":["a2"],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:g8f6 f1b5 f8b4 e1g1 e8g8 d2d3 d7d6 c1g5 b4c3 b2c3 d8e7 f1e1]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:g8f6 f1b5 f8b4 e1g1 e8g8 d2d3 d7d6 c1g5 b4c3 b2c3 d8e7 f1e1]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1b2rk1/ppp1qppp/2np1n2/1B2p1B1/4P3/2PP1N2/P1P2PPP/R2QR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l2`: scripts/data-repertori.ts, scaricata il 2026-12-18T01:37:51.196Z, versione data:repertori formato 1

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
- La tua mossa: **Nf3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 5: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 15197798 partite; vince il Bianco 51.8%, patta 4.1%, vince il Nero 44.1%
- Mosse più giocate: Nc6 67.3%, d6 11.6%, Nf6 9.5%, Bc5 3.0%, Qf6 2.4%
- Avversario: **Nc6** (67.3%, 10220565 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Intanto il Nero fa uscire un pezzo e controlla la casa d4 [[f:2]][[f:3]].
  - Approfondita: È la mossa che fa due cose: protegge e5 e mette in gioco il cavallo [[f:1]][[f:2]]. Da c6 il cavallo controlla anche la casa d4 [[f:3]]. La risposta più comune del Bianco è [[l:Q:f1c4]] [[f:4]]. Si vedono anche [[l:Q:b1c3]], [[l:Q:d2d4]] e [[l:Q:f1b5]] [[f:5]][[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":9.54201736700008,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [6] {"level":3,"percent":20.4202691770404,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":19.493850892954438,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 8: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 10351124 partite; vince il Bianco 50.9%, patta 4.1%, vince il Nero 45.0%
- Mosse più giocate: Bc4 43.7%, Nc3 17.5%, d4 16.4%, Bb5 15.2%, c3 3.2%
- La tua mossa: **Nc3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Anche il secondo cavallo entra in gioco: da c3 protegge il pedone in e4 e guarda la casa d5 [[f:1]][[f:2]][[f:3]]. Nasce così la «Partita dei Tre Cavalli» («Three Knights Opening») [[f:7]].
  - Approfondita: Il cavallo esce in c3, protegge e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. Il Nero risponde più spesso con [[l:Q:g8f6]] [[f:4]]. Anche quel cavallo controlla il centro [[f:5]]. Se il Nero gioca [[l:Q:g8f6]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -:d2d4]], che apre il gioco [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [7] {"openingId":"8dd17036a8","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"}

## Posizione 13: 1. e4 e5 2. Nf3 Nc6 3. Nc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.44: Bb4 Nd5 Nf6 Nxb4 Nxb4 d4 exd4 e5 Ne4 Nxd4
  - +0.56: Be7 d4 exd4 Nxd4 Nf6 Nxc6 dxc6 Qxd8+ Bxd8 Bf4
- Fascia: 2003328 partite; vince il Bianco 47.4%, patta 4.6%, vince il Nero 47.9%
- Mosse più giocate: Nf6 55.8%, Bc5 21.9%, Bb4 7.4%, d6 6.3%, a6 1.8%
- Avversario: **Nf6** (55.8%, 1117019 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa il cavallo in f6 e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]], che sfida subito il pedone in e5 [[f:3]].
  - Approfondita: Il cavallo nero entra in gioco e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]]: il pedone sfida quello in e5 [[f:4]][[f:3]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:5]]. Molti giocano invece [[l:Q:f1c4]] o [[l:Q:f1b5]], ma il repertorio apre il centro [[f:6]][[f:7]][[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [5] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [6] {"level":2,"percent":45.48394046181425,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"level":2,"percent":18.950867754629307,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 18: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 1517883 partite; vince il Bianco 48.5%, patta 4.7%, vince il Nero 46.8%
- Mosse più giocate: Bc4 45.5%, Bb5 19.0%, d4 17.4%, d3 7.3%, Nxe5 2.8%
- La tua mossa: **d4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): È il momento di aprire il centro: il pedone in d4 sfida quello in e5 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]].
  - Approfondita: Il pedone in d4 sfida quello in e5: si discute il centro, e a voce alta [[f:1]]. La risposta più frequente è [[l:Q:e5d4]], con il pedone nero che elimina il tuo e punta il cavallo in c3 [[f:3]][[f:4]][[f:5]]. Se il Nero gioca [[l:Q:e5d4]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -:f3d4]] [[f:6]]. Il cavallo riprende e il materiale torna uguale [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"level":2,"percent":60.79108488178987,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [4] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [5] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [6] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"}

## Posizione 24: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.27: Bb4 Nxe5 Bxc3+ bxc3 Qe7 f3 Nxe5 dxe5 Qxe5 Qd4
  - +0.54: d6 Bb5 exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Qb8 O-O
  - +0.84: Bd6 dxe5 Nxe5 Nb5 Nxf3+ gxf3 Be7 Rg1 O-O Bh6
  - +0.93: d5 Nxe5 Nxe4 Qh5 Nxe5 Qxe5+ Be6 Nxe4 dxe4 Qxe4
- Fascia: 280602 partite; vince il Bianco 52.0%, patta 4.6%, vince il Nero 43.3%
- Mosse più giocate: exd4 60.8%, d6 12.9%, Bb4 10.6%, d5 6.6%, Bd6 3.9%
- Avversario: **exd4** (60.8%, 170581 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero prende in d4 e il suo pedone attacca il cavallo in c3 [[f:1]][[f:2]]. Non preoccuparti: con [[l:Q:f3d4]] ti riprendi il pedone [[f:3]].
  - Approfondita: Il pedone nero si installa in d4 e da lì punta il cavallo in c3 [[f:1]][[f:2]]. La risposta che arriva quasi sempre è [[l:Q:f3d4]] [[f:4]]. Il cavallo si prende il pedone e il materiale torna uguale [[f:3]]. Dopo la tua [[l:Q:f3d4]], tieni d'occhio [[l:r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -:f8b4]], che inchioda il tuo cavallo in c3 al re [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [3] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [4] {"level":2,"percent":96.08165084354164,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [5] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 30: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5
  - -0.23: Nd5 Nb4 Nxf6+ Qxf6 a3 Nc6 Bd3 d6 Bb5 Bg4
  - -1.28: Nb5 Nxe4 Bd3 Bb4+ c3 dxc3 O-O d5 bxc3 Nxc3
  - -1.77: Ne2 Nxe4 Nfxd4 Bc5 Be3 O-O g3 d5 Bg2 Ne5
- Fascia: 170531 partite; vince il Bianco 50.4%, patta 4.6%, vince il Nero 45.0%
- Mosse più giocate: Nxd4 96.1%, Nd5 2.1%, Nb5 0.5%, e5 0.5%, Qxd4 0.2%
- La tua mossa: **Nxd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo riprende il pedone in d4 e il materiale torna uguale [[f:1]]. Un bel cavallo nel mezzo della scacchiera [[f:1]].
  - Approfondita: Il cavallo si piazza in d4 e il materiale torna uguale [[f:1]]. Lasciando f3, offre anche una nuova via alla donna [[f:2]]. La risposta più comune è [[l:Q:c6d4]], che però è un errore [[f:3]][[f:4]]. Ti possono capitare anche [[l:Q:f8b4]], che inchioda il tuo cavallo in c3 al re, e [[l:Q:f8c5]] [[f:5]][[f:6]][[f:7]]. Se il Nero gioca [[l:Q:f8b4]], una possibile continuazione è [[l:r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -:d4c6 b7c6 f1d3]] [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [4] {"minCp":74,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c6d4"} [5] {"level":2,"percent":21.426165255936564,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [6] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [7] {"level":2,"percent":19.804939605066867,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"} [9] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 34: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5 h3
  - +0.15: Nxe4 Nxe4 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O
  - +0.30: Bc5 Be3 Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5
- Fascia: 187019 partite; vince il Bianco 50.6%, patta 4.6%, vince il Nero 44.8%
- Mosse più giocate: Nxd4 45.3%, Bb4 21.4%, Bc5 19.8%, d5 4.2%, d6 2.7%
- Avversario: **Nxd4** (45.3%, 84633 partite, errore-utile: vantaggio, tattica) — DA SPIEGARE
  - Base (errore-avversario): Il Nero scambia i cavalli, ma è un errore [[f:1]]. Con [[l:Q:d1d4]] la tua donna si installa in d4 [[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Lo scambio sembra innocuo, ma l'analisi lo considera un errore [[f:1]]. Riprendi con [[l:Q:d1d4]]: la donna si piazza al centro e il materiale torna uguale [[f:2]]. Da lì controlla le case d5 ed e5 e difende e4 dal cavallo in f6 [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:3]]. La risposta più frequente del Nero è [[l:r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -:d7d6]], e a quel punto continui con [[l:r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -:f2f3]] [[f:6]].
  - Fatti: [1] {"minCp":74,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c6d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [5] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [6] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"}

## Posizione 38: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.78: Qxd4 d6 Bf4 Be7 O-O-O O-O f3 a6 g4 b5
  - -1.17: e5 Ne6 exf6 Qxf6 Bd3 b6 Ne4 Qd4 Qf3 Bb7
  - -3.14: g4 Bc5 g5 Ng4 b4 Nxc2+ Qxc2 Bxf2+ Ke2 Bb6
- Fascia: 84605 partite; vince il Bianco 54.4%, patta 4.7%, vince il Nero 40.9%
- Mosse più giocate: Qxd4 99.1%, e5 0.2%, Qd3 0.2%, Be3 0.1%, Qd2 0.1%
- La tua mossa: **Qxd4** (regola: punizione) — DA SPIEGARE
  - Base (mossa): La donna riprende in d4 e si siede al centro: il materiale torna uguale [[f:1]]. Da lì difende e4 dal cavallo in f6 [[f:2]].
  - Approfondita: La donna in d4 riprende il cavallo e si mette al centro della scena [[f:1]][[f:3]]. Da lì sostiene anche il pedone in e4 [[f:2]]. Il Nero continua più spesso con [[l:Q:d7d6]] [[f:4]]. Se il Nero gioca [[l:Q:d7d6]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -:f2f3]]: lasciando f2, il pedone apre una strada alla donna [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [5] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 42: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.94: d6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7 h4
  - +1.54: Bd6 Nb5 O-O Nxd6 cxd6 Bd3 Qa5+ c3 Re8 O-O
  - +1.80: Qe7 Bf4 Qb4 O-O-O Qxd4 Rxd4 c6 e5 Nh5 Bd2
  - +1.83: d5 Bg5 dxe4 Qxd8+ Kxd8 O-O-O+ Bd6 Nxe4 Ke7 g3
  - +1.88: c5 Qd3 d6 Bf4 a6 O-O-O Be6 Bxd6 Bxd6 Qxd6
- Fascia: 118409 partite; vince il Bianco 55.3%, patta 4.6%, vince il Nero 40.1%
- Mosse più giocate: d6 24.8%, c5 19.8%, b6 16.0%, Be7 11.1%, Bd6 7.4%
- Avversario: **d6** (24.8%, 29349 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero spinge un pedone: da d6 controlla la casa e5 [[f:1]]. La tua risposta è [[l:Q:f2f3]] [[f:2]].
  - Approfondita: Il Nero spinge un pedone in d6 [[f:1]]. Da lì controlla la casa e5 [[f:1]]. Una possibile continuazione è [[l:Q:f2f3]] [[f:2]]. Lasciando f2, quel pedone apre la strada alla donna in d4 [[f:3]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"f2f3"} [3] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 46: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.92: f3 Be7 Bf4 Be6 O-O-O Nd7 Nd5 Bf6 Nxf6+ Qxf6
  - +0.85: Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7 h4 Bf6
  - +0.83: Be2 Be7 Bf4 O-O O-O-O Re8 h4 Ng4 Bxg4 Bxg4
- Fascia: 51404 partite; vince il Bianco 50.5%, patta 5.1%, vince il Nero 44.4%
- Mosse più giocate: Bg5 35.8%, e5 18.8%, Bc4 13.0%, Bf4 5.6%, Bd3 5.2%
- La tua mossa: **f3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Lasciando f2, il pedone in f3 apre alla donna in d4 una nuova strada [[f:1]]. La mossa più giocata qui è [[l:P:c1g5]], ma l'analisi mette al primo posto quella in f3 [[f:2]][[f:3]].
  - Approfondita: La mossa più giocata qui è [[l:P:c1g5]], ma l'analisi preferisce [[l:P:f2f3]] [[f:3]][[f:2]]. Il Nero può sviluppare l'alfiere con [[l:Q:f8e7]]. Così si libera anche la strada all'arrocco corto del Nero [[f:4]]. Se il Nero gioca [[l:Q:f8e7]], la tua mossa è [[l:r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -:c1f4]]: fuori l'alfiere [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"level":2,"percent":35.810442767099836,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [3] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"f2f3"} [4] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"effetto","uci":"f8e7"} [5] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 48: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.82: Be7 Be3 a6 g4 b5 g5 c5 Qd2 b4 Na4
  - +0.83: Be6 Bf4 Be7 O-O-O Nd7 Nd5 O-O Nxe7+ Qxe7 h4
  - +0.92: a6 g4 Be6 Bd2 Nd7 O-O-O c6 Nd5 Ne5 f4
  - +1.14: Nd7 Be3 c6 O-O-O Qb6 Qd2 Qa5 Kb1 Nb6 f4
  - +1.14: c6 Bf4 Be6 O-O-O Qa5 Bxd6 O-O-O Qe5 Qxe5 Bxe5
- Fascia: 696 partite; vince il Bianco 51.6%, patta 4.3%, vince il Nero 44.1%
- Mosse più giocate: Be7 36.9%, c5 25.9%, Be6 17.2%, g6 7.0%, c6 2.0%
- Avversario: **Be7** (36.9%, 257 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere nero esce in e7 e libera la strada all'arrocco corto [[f:1]][[f:2]]. Tu continui a sviluppare con [[l:Q:c1f4]] [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7: tra il re e la torre non restano pezzi [[f:1]][[f:2]]. La mossa del repertorio è [[l:Q:c1f4]] [[f:3]]. Così esce l'alfiere, che controlla la casa e5 [[f:3]][[f:4]]. Con quella mossa si libera anche la strada per l'arrocco lungo [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [5] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 50: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.88: Bf4 Be6 O-O-O Nd7 Qd2 Bf6 Be3 Qe7 Kb1 Nb6
  - +0.79: Be3 c6 O-O-O O-O g4 b5 g5 Nd7 Kb1 Qa5
  - +0.61: Bg5 O-O O-O-O Be6 h4 c6 Bc4 Qb6 Bxe6 fxe6
  - +0.60: g4 c6 Be3 Qb6 O-O-O Qxd4 Bxd4 O-O a4 Rd8
  - +0.57: Bd2 c6 Bf4 O-O O-O-O Ne8 Qd2 b5 Ne2 a5
- Fascia: 284 partite; vince il Bianco 44.0%, patta 4.6%, vince il Nero 51.4%
- Mosse più giocate: Be3 20.1%, Bf4 12.3%, Bc4 12.0%, Bg5 11.6%, Nd5 9.9%
- La tua mossa: **Bf4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in f4, guarda la casa e5 e libera la strada all'arrocco lungo [[f:1]][[f:2]][[f:3]]. Un pezzo che esce e fa subito tre cose [[f:1]][[f:2]][[f:3]].
  - Approfondita: L'alfiere si sviluppa in f4, da dove controlla la casa e5 [[f:1]][[f:2]]. Dalla parte della donna la strada per l'arrocco lungo è libera [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:c8e6]], che sviluppa l'alfiere [[f:4]][[f:5]]. Puoi trovare anche l'arrocco, [[l:Q:e8g8]] [[f:6]]. Se il Nero gioca [[l:Q:e8g8]], la tua mossa è [[l:r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -:g2g4]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"migliore","uci":"c8e6"} [5] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"c8e6"} [6] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [7] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"}

## Posizione 51: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7 8. Bf4

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O Nd7 Nd5 Bf6 Nxf6+ Qxf6 Qd2 Qe7 Be3
  - +0.88: O-O O-O-O a6 Qd2 b5 g4 b4 Ne2 a5 h4
  - +0.88: a6 Qd2 O-O g4 b5 O-O-O b4 Ne2 a5 h4
  - +1.19: Bd7 O-O-O O-O Kb1 Be6 g4 c6 Bxd6 Bxd6 Qxd6
  - +1.24: a5 O-O-O O-O g4 Be6 h4 Nd7 g5 f6 Bc4
- Fascia: 108 partite; vince il Bianco 63.0%, patta 2.8%, vince il Nero 34.3%
- Mosse più giocate: O-O 73.1%, c5 12.0%, Be6 6.5%, h6 2.8%, a6 1.9%
- Avversario: **O-O** (73.1%, 79 partite, solida) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re nero si ritrova in g8 e la torre gli sta accanto in f8 [[f:1]]. La risposta del repertorio è [[l:Q:g2g4]], la spinta proprio da quella parte [[f:2]].
  - Approfondita: Il re nero ora è in g8, con la torre in f8 [[f:1]]. La tua risposta è [[l:Q:g2g4]] [[f:2]]. Lasciando g2, quel pedone apre la strada all'alfiere in f1 [[f:3]]. Un'alternativa è l'arrocco lungo, [[l:Q:e1c1]], ma nel repertorio c'è la spinta [[f:4]][[f:2]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [4] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"e1c1"}

## Posizione 52: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7 8. Bf4 O-O

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.82: g4 c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rfd8
  - +0.81: O-O-O a6 Qf2 c6 h4 Be6 h5 h6 Qg3 Kh8
  - +0.78: Qd2 Be6 O-O-O a6 g4 b5 Kb1 c6 h4 d5
  - +0.52: a3 Be6 O-O-O a6 Qd2 b5 g4 Rb8 g5 Nh5
  - +0.51: Rg1 c6 O-O-O Ne8 Qd2 b5 Ne2 Be6 Nd4 Qb6
- Fascia: 86 partite; vince il Bianco 60.5%, patta 2.3%, vince il Nero 37.2%
- Mosse più giocate: O-O-O 84.9%, Bc4 5.8%, e5 4.7%, g4 2.3%, Qd2 1.2%
- La tua mossa: **g4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in g4 parte all'attacco dalla parte del re nero [[f:2]]. Lasciando g2, apre anche la strada all'alfiere in f1 [[f:1]].
  - Approfondita: Una spinta energica dalla parte dove sta il re nero [[f:2]]. Il pedone controlla la casa h5, dove il cavallo nero non potrà andare tranquillo [[f:2]]. Una possibile continuazione è [[l:P:g2g4 c7c6 e1c1 c8e6 f4d6 e7d6 d4d6]], in cui il Bianco guadagna materiale [[f:3]]. Per l'analisi, [[l:P:g2g4]] è la prima scelta in questa posizione [[f:4]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [2] {"kind":"controlla-casa","params":{"casa":"h5","chi":"f6","da":"g4","pezzo":"n"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [3] {"base":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","line":["g2g4","c7c6","e1c1","c8e6","f4d6","e7d6","d4d6"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"}

## Posizione 53: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7 8. Bf4 O-O 9. g4

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPBP1/2N2P2/PPP4P/R3KB1R b KQ -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O c6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.91: c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.98: Nd7 O-O-O Ne5 Qe3 f6 h4 c6 Ne2 Qa5 Qb3+
  - +0.99: Ne8 O-O-O c6 h4 Be6 Qd2 b5 Kb1 b4 Na4
  - +1.01: a6 O-O-O b5 Qd2 b4 Ne2 a5 h4 Be6 Kb1
- Fascia: 3 partite; vince il Bianco 100.0%, patta 0.0%, vince il Nero 0.0%
- Mosse più giocate: a6 33.3%, c5 33.3%, h6 33.3%
- Fine della linea: dati-insufficienti
