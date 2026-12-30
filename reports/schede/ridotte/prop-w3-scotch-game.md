# Scheda dei fatti (ridotta: linea principale ed errori utili): Scotch Game (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w3-scotch-game` (classica-tattica), albero `w3-scotch-game`
- Mosse da spiegare (segnate DA SPIEGARE): 21
- Metriche: solidità -6 cp, popolarità 8.9%, posizioni da imparare 69, copertura alla mossa 5 37.7%, S 0.18, T 0.13
- Pro: Più prevedibile: il 38% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 23% di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w3-scotch-game","type":"metrica","value":0.37662813975419634} [2] {"metric":"coverage5","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23069230990267325}
- Contro: Meno occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 13%, contro una del 23% per «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w3-scotch-game","type":"metrica","value":0.133310620811095} [2] {"metric":"T","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23177150901578966}

## Obiettivo e piani

- Linea più giocata dai Maestri: exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): e5d4 100%
- Arrocco corto o lungo a 12 semimosse dalla chiave, sui rami con reach >= 5% che ci arrivano (reach totale 0.131535): Bianco 0%, Nero 0%
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nd4 84%, Bianco Nc6 49%, Nero Nf6 48%, Nero Bc5 32%, Nero Nd5 25%, Bianco Bc4 19%
- Struttura alla fine della linea: {"centralPawns":2,"doubled":["c6","c7"],"halfOpenFiles":["b:b","b:e","w:d"],"isolated":["a7"],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:e5d4 f3d4 g8f6 d4c6 b7c6 e4e5 d8e7 d1e2 f6d5 c2c4 c8a6 b2b3]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:e5d4 f3d4 g8f6 d4c6 b7c6 e4e5 d8e7 d1e2 f6d5 c2c4 c8a6 b2b3]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r3kb1r/p1ppqppp/b1p5/3nP3/2P5/1P6/P3QPPP/RNB1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l3`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:22:19.131Z, versione data:repertori formato 1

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
- La tua mossa: **Nf3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 7: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 15960147 partite; vince il Bianco 50.9%, patta 4.3%, vince il Nero 44.8%
- Mosse più giocate: Nc6 67.9%, d6 15.2%, Nf6 8.9%, Bc5 2.2%, Qf6 1.8%
- Avversario: **Nc6** (67.9%, 10835311 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Intanto il Nero fa uscire un pezzo e controlla la casa d4 [[f:2]][[f:3]].
  - Approfondita: È la mossa che fa due cose: protegge e5 e mette in gioco il cavallo [[f:1]][[f:2]]. Da c6 il cavallo controlla anche la casa d4 [[f:3]]. La risposta più comune del Bianco è [[l:Q:f1c4]] [[f:4]]. Si vedono anche [[l:Q:b1c3]], [[l:Q:d2d4]] e [[l:Q:f1b5]] [[f:5]][[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":9.54201736700008,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [6] {"level":3,"percent":20.4202691770404,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":19.493850892954438,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 12: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 10993954 partite; vince il Bianco 50.8%, patta 4.3%, vince il Nero 44.9%
- Mosse più giocate: Bc4 43.3%, d4 20.4%, Bb5 19.5%, Nc3 9.5%, c3 3.9%
- La tua mossa: **d4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il tuo pedone in d4 sfida subito il pedone in e5 [[f:1]]. È il colpo che definisce la «Partita Scozzese» («Scotch Game») [[f:2]].
  - Approfondita: Al centro si fa sul serio: il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apri la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Controlli anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:5]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"openingId":"85f4186ace","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. d4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5
  - +0.45: Nxd4 Nxd4 exd4 Qxd4 Qf6 Qc4 c6 Nc3 b5 Qd3
  - +0.72: Bd6 c3 exd4 cxd4 Bb4+ Nc3 d5 exd5 Qxd5 Be2
  - +0.76: d6 d5 Nb8 Be3 Nf6 Bd3 g6 h3 Bg7 c4
  - +0.81: d5 Nxe5 dxe4 Bb5 Bd7 Bxc6 Bxc6 O-O Bd6 Nxc6
- Fascia: 2271661 partite; vince il Bianco 53.5%, patta 4.2%, vince il Nero 42.2%
- Mosse più giocate: exd4 78.1%, d6 7.6%, Nf6 2.5%, d5 2.3%, Bd6 2.1%
- Avversario: **exd4** (78.1%, 1773873 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero prende il pedone in d4, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f3d4]] [[f:2]].
  - Approfondita: Il pedone nero in e5 prende il pedone in d4 [[f:1]]. La tua mossa è [[l:Q:f3d4]], con il cavallo che prende in d4 [[f:2]]. Così il materiale torna uguale [[f:2]]. Per l'analisi il Nero aveva anche [[l:P:c6d4]], poco indietro [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}
- Avversario: **d6** (7.6%, 172386 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (mossa): Il Nero sostiene il centro con il pedone in d6, ma è un errore [[f:1]]. La tua mossa è [[l:Q:d4d5]], che attacca il cavallo in c6 [[f:2]][[f:3]].
  - Approfondita: Il pedone in d6 sembra una mossa tranquilla, invece è un errore [[f:1]]. La tua mossa è [[l:Q:d4d5]] [[f:2]]. Il pedone avanza e va a colpire il cavallo in c6, che vale più di un pedone [[f:3]]. Una spinta sola, e il cavallo in c6 è sotto tiro [[f:3]]. Dopo la spinta in d5 il Bianco ha un leggero vantaggio [[f:4]].
  - Fatti: [1] {"minCp":63,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"perdita","uci":"d7d6"} [2] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [3] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 32: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O
  - -0.06: Bc4 Bb4+ c3 dxc3 O-O Nf6 e5 d5 exf6 dxc4
  - -0.25: c3 dxc3 Nxc3 Bb4 Bd3 d6 O-O Bxc3 bxc3 Nf6
  - -0.31: Nbd2 Be7 Nb3 Nf6 Bd3 d5 e5 Ne4 O-O Bg4
- Fascia: 1846885 partite; vince il Bianco 52.7%, patta 4.2%, vince il Nero 43.1%
- Mosse più giocate: Nxd4 56.5%, Bc4 25.8%, Ng5 10.5%, c3 6.2%, Bb5 0.3%
- La tua mossa: **Nxd4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo prende il pedone in d4 e il materiale torna uguale [[f:1]]. Attenzione: il Nero può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Ecco il cavallo al centro, al posto del pedone nero [[f:1]]. Lasciando f3, apre la strada alla donna in d1 [[f:2]]. L'alternativa [[l:P:f1c4]] resta poco indietro [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:g8f6]], che attacca il pedone in e4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [4] {"a":"f3d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 33: 1. e4 e5 2. Nf3 Nc6 3. d4 d6

- FEN: `r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.67: d5 Nce7 c4 g6 c5 f5 Nc3 Nf6 Bb5+ Kf7
  - +0.64: Nc3 Nf6 Bb5 exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Bg4
  - +0.54: Bb5 exd4 Nxd4 Bd7 Nc3 g6 Bxc6 bxc6 Bf4 Bg7
- Fascia: 229403 partite; vince il Bianco 55.2%, patta 4.8%, vince il Nero 40.0%
- Mosse più giocate: dxe5 37.0%, d5 35.9%, Bc4 10.0%, Bb5 9.2%, Ng5 2.4%
- La tua mossa: **d5** (regola: punizione) (contesto)
  - Base (mossa): Il pedone in d5 attacca il cavallo in c6, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d5 attacca il cavallo in c6, che vale più del pedone [[f:1]]. Ora l'alfiere in c8 non ha più libera la casa e6, controllata dal pedone in d5 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d4d5]] compare nel 33,4% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori sotto i 1000 è [[l:Q:c6b4]], che compare nel 29,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c6b8]] [[f:8]], che mette al sicuro il cavallo [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [2] {"kind":"controlla-casa","params":{"casa":"e6","chi":"c8","da":"d5","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [5] {"a":"d4d5","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":33.40551154627251,"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4d5"} [7] {"level":1,"percent":29.927743914745893,"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6b4"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c6b8"} [9] {"kind":"mette-in-salvo","params":{"a":"b8","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6b8"}

## Posizione 52: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.06: Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.17: Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.17: Qf6 c3 Bc5 Be3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.36: Bb4+ c3 Bc5 Be3 Bb6 Nf5 Bxe3 Nxe3 d6 Bd3
  - +0.51: Be7 Nc3 Nf6 Bf4 d6 Qd2 Nxd4 Qxd4 a6 O-O-O
- Fascia: 1043295 partite; vince il Bianco 51.5%, patta 4.8%, vince il Nero 43.6%
- Mosse più giocate: Nxd4 44.1%, Bc5 20.8%, Nf6 11.6%, Qf6 6.5%, Ne5 4.1%
- Avversario: **Nxd4** (44.1%, 459702 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero scambia il suo cavallo con il tuo in d4, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:d1d4]] [[f:2]].
  - Approfondita: Il cavallo in c6 prende il cavallo in d4 [[f:1]]. La tua mossa è [[l:Q:d1d4]]: la donna prende il cavallo e si piazza al centro [[f:2]]. Così il materiale torna uguale [[f:2]]. Per l'analisi il Nero aveva di meglio in [[l:P:g8f6]], di poco [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"a":"g8f6","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"}

## Posizione 72: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4

- FEN: `r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 37, fonte `lichess-eval-archive`:
  - +0.53: Qxd4 Qf6 Qc4 Bd6 Nc3 Ne7 Nb5 O-O Nxd6 Qxd6
  - -2.97: Bc4 Ne6 Nc3 c6 Qe2 b5 Bxe6 dxe6 e5 Qc7
  - -3.10: Nc3 Nc6 Bc4 Nf6 Qe2 d6 f3 Be6 Bg5 Bxc4
  - -3.14: a3 Nc6 Nc3 Bc5 Bf4 d6 Qd2 Be6 O-O-O Nf6
  - -3.26: Be3 Nc6 a3 Be7 Nc3 Bf6 Bd2 Nge7 Qh5 d5
- Fascia: 459619 partite; vince il Bianco 54.8%, patta 5.2%, vince il Nero 40.0%
- Mosse più giocate: Qxd4 99.7%, Qd3 0.1%, Qd2 0.0%, Be3 0.0%, c3 0.0%
- La tua mossa: **Qxd4** (regola: identita) — DA SPIEGARE
  - Base (mossa): La tua donna prende il cavallo in d4 e il materiale torna uguale [[f:1]]. Dal centro controlla le case d5 ed e5 [[f:2]].
  - Approfondita: La tua donna prende il cavallo e si ritrova in piena scacchiera [[f:1]]. Da d4 guarda d5 ed e5 [[f:2]]. Il nome della posizione è «Scotch Game: Lolli Variation» [[f:3]]. L'analisi la preferisce a [[l:P:f1c4]], che resta più indietro [[f:4]][[f:5]]. Il Nero può scacciare la donna con [[l:Q:d8f6]]: attacca proprio la tua donna in d4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"openingId":"41d703da54","pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [5] {"a":"d1d4","b":"f1c4","distacco":"sensibile","pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d8f6"} [7] {"kind":"attacca","params":{"casa":"d4","con":"q","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d8f6"}

## Posizione 86: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4

- FEN: `r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.69: Qf6 Qc4 Bd6 Nc3 Ne7 Nb5 Nc6 Nxd6+ Qxd6 Bd2
  - +1.03: Ne7 Nc3 Nc6 Qe3 Bb4 Bd2 d6 a3 Ba5 O-O-O
  - +1.05: d6 Nc3 Nf6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1
  - +1.11: c6 Nc3 Qf6 Qd3 Bb4 Bd2 Ne7 O-O-O O-O a3
  - +1.38: d5 exd5 Nf6 Nc3 Bd6 Bb5+ Bd7 O-O O-O Bg5
- Fascia: 491957 partite; vince il Bianco 55.0%, patta 5.2%, vince il Nero 39.8%
- Mosse più giocate: d6 33.7%, Nf6 18.4%, c5 16.0%, Qf6 11.9%, b6 8.7%
- Avversario: **d6** (33.7%, 165630 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone nero in d6 controlla la casa e5 e, lasciando d7, apre la strada all'alfiere in c8 [[f:1]][[f:2]]. La tua risposta è [[l:Q:c1f4]] [[f:3]][[f:4]].
  - Approfondita: Una mossa prudente di pedone, che guarda e5 [[f:1]]. La casa d7 si libera e l'alfiere in c8 ha finalmente spazio [[f:2]]. La tua mossa nel repertorio è [[l:Q:c1f4]], che mette in gioco l'alfiere [[f:3]][[f:4]]. Per l'analisi il Nero aveva di poco meglio in [[l:P:d8f6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c1f4"} [4] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [5] {"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d8f6"} [6] {"a":"d8f6","b":"d7d6","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","secondo":false,"type":"confronto"}
- Avversario: **Nf6** (18.4%, 90302 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa il cavallo in f6, ma è un errore [[f:1]]. La tua mossa è [[l:Q:e4e5]], che attacca proprio quel cavallo [[f:2]][[f:3]].
  - Approfondita: La mossa [[l:P:g8f6]] pare naturale, ma è un errore [[f:1]]. La tua mossa è [[l:Q:e4e5]]: il pedone avanza e attacca il cavallo in f6 [[f:2]][[f:3]]. Intanto la casa e4 si libera e la tua donna in d4 ha più strada [[f:4]]. Il cavallo attaccato vale più del pedone che lo caccia [[f:3]]. Ora il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":106,"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"perdita","uci":"g8f6"} [2] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"e4e5"} [3] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [4] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [5] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}
- Avversario: **c5** (16.0%, 78725 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (mossa): Il Nero attacca la tua donna con il pedone in c5, ma è un errore [[f:1]]. La tua mossa è [[l:Q:d4e3]]: la donna si mette al sicuro [[f:2]][[f:3]].
  - Approfondita: La spinta in c5 scaccia la donna, ma costa cara: è un errore [[f:1]]. La tua mossa è [[l:Q:d4e3]] [[f:2]]. La donna si salva dal pedone [[f:3]]. Da e3 continua a controllare la casa d4 [[f:4]]. Dopo la spinta in c5 il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":77,"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"perdita","uci":"c7c5"} [2] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [3] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"c5","con":"p","da":"d4","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [4] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [5] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}
- Avversario: **b6** (8.7%, 42899 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (mossa): La spinta [[l:P:b7b6]] è un errore [[f:1]]. La tua mossa è [[l:Q:b1c3]], che porta in gioco il cavallo [[f:2]][[f:3]].
  - Approfondita: Il pedone in b6 sembra una mossa tranquilla, ed è invece un errore [[f:1]]. La tua mossa è [[l:Q:b1c3]] [[f:2]]. Il cavallo esce e intanto si mette al lavoro [[f:3]]. Da c3 controlla la casa d5, al centro [[f:4]]. Ora il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":77,"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"perdita","uci":"b7b6"} [2] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 100: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6

- FEN: `r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.89: Bf4 Nf6 Nc3 Be7 O-O-O O-O f3 Be6 Kb1 Nd7
  - +0.89: Nc3 Nf6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7
  - +0.83: Be3 Nf6 Nc3 c6 f3 Be7 O-O-O O-O g4 Qa5
  - +0.80: f3 Be7 Nc3 Bh4+ g3 Bf6 Qd3 Ne7 Be3 Nc6
  - +0.76: Be2 c6 O-O Nf6 c4 Be7 Nc3 O-O Bf4 Bg4
- Fascia: 165537 partite; vince il Bianco 52.5%, patta 5.5%, vince il Nero 42.1%
- Mosse più giocate: Nc3 44.5%, Bc4 27.3%, e5 7.5%, Bd3 4.8%, Bf4 3.7%
- La tua mossa: **Bf4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere esce in f4 e controlla la casa e5 [[f:1]][[f:2]]. Un pezzo esce e intanto guarda il centro [[f:2]].
  - Approfondita: L'alfiere entra in partita [[f:1]]. Da f4 tiene d'occhio e5 [[f:2]]. Non è l'unica strada: [[l:P:b1c3]] è quasi allo stesso livello [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:g8f6]] [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c1f4"} [4] {"a":"c1f4","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 101: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +1.75: e5 c5 Qe3 Nd5 Qf3 Nc7 Bc4 d5 exd6 Ne6
  - +1.08: Nc3 d6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7
  - +0.65: Bf4 c6 Nc3 Qb6 Qxb6 axb6 e5 Nh5 Be3 d5
  - +0.61: Bg5 h6 Bh4 g5 Bg3 Bg7 Nc3 d6 Bb5+ Bd7
  - +0.58: Be2 d5 Nc3 dxe4 Qxd8+ Kxd8 Bg5 Bd7 O-O-O Ke8
- Fascia: 90263 partite; vince il Bianco 59.1%, patta 4.5%, vince il Nero 36.4%
- Mosse più giocate: e5 37.0%, Nc3 26.2%, Bg5 16.8%, Bc4 9.1%, Bd3 4.0%
- La tua mossa: **e5** (regola: punizione) (contesto)
  - Base (mossa): Il pedone in e5 attacca il cavallo in f6, che vale più del pedone [[f:1]]. Lasciando e4, la mossa dà più spazio alla donna in d4 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il pedone in e5 attacca il cavallo in f6, che vale più del pedone [[f:1]]. Lasciando e4, la mossa dà più spazio alla donna in d4 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], che resta più indietro [[f:4]][[f:5]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 37,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f6h5]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 40,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che attacca la donna in d4 [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"b1c3","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":37.80255020233641,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":1,"percent":40.691543297505575,"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"f6h5"} [8] {"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"c5","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 102: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 c5

- FEN: `r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +1.46: Qe3 a6 Nc3 d6 Qg3 Be6 Bf4 Qb6 O-O-O O-O-O
  - +1.42: Qd3 d5 Qxd5 Qxd5 exd5 Bf5 Bf4 O-O-O c4 h5
  - +1.39: Qc3 a6 Qg3 d5 Nc3 Ne7 Nxd5 Nxd5 exd5 Qxd5
  - +1.32: Qc4 a6 Nc3 d6 Bf4 Be6 Qd3 Qb6 Be2 Ne7
  - +1.27: Qe5+ Qe7 Qxe7+ Nxe7 Nc3 a6 Be3 d6 O-O-O Nc6
- Fascia: 78693 partite; vince il Bianco 56.0%, patta 5.2%, vince il Nero 38.8%
- Mosse più giocate: Qe5+ 29.4%, Qd1 21.4%, Qe3 14.2%, Qd3 11.3%, Qc3 6.0%
- La tua mossa: **Qe3** (regola: punizione) (contesto)
  - Base (mossa): La donna si toglie dall'attacco del pedone in c5: in e3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: La donna si toglie dall'attacco del pedone in c5: in e3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4d3]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d4e3]] si vede nel 14,2% delle partite [[f:6]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 32% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"c5","con":"p","da":"d4","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [3] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [5] {"a":"d4e3","b":"d4d3","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":14.153736672893396,"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"frequenza","uci":"d4e3"} [7] {"level":3,"percent":32.00611181017437,"pos":"r1bqkbnr/pp1p1ppp/8/2p5/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 104: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 b6

- FEN: `r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +1.46: Nc3 Bb7 Nb5 Ne7 Bg5 a6 Qxb6 axb5 Qxb7 c6
  - +0.92: Be3 Bb7 Nc3 Nf6 O-O-O Bc5 Qd2 Bb4 f3 Qe7
  - +0.83: Bf4 Qf6 e5 Bc5 Qd2 Qe6 Nc3 Ne7 O-O-O O-O
  - +0.76: Bd2 Nf6 f3 Bc5 Qe5+ Be7 Nc3 d6 Qf4 c6
  - +0.60: Qd3 Bd6 Nc3 Bb7 Nb5 Be5 f4 Bf6 Qc4 Bc6
- Fascia: 42873 partite; vince il Bianco 57.2%, patta 4.1%, vince il Nero 38.8%
- Mosse più giocate: Nc3 38.0%, Bc4 26.4%, Qd5 10.6%, Bd3 4.8%, Qe5+ 3.1%
- La tua mossa: **Nc3** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c1e3]], che resta più indietro [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 38% delle partite [[f:6]]. Aspettati [[l:Q:c8b7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 38,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1e3","distacco":"sensibile","pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":37.979614209409185,"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":38.34037417018708,"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"c8b7"} [8] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"c8b7"}

## Posizione 112: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4

- FEN: `r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.98: Nf6 Nc3 Be7 O-O-O O-O Kb1 a6 e5 dxe5 Qxe5
  - +0.99: Be7 Nc3 Nf6 O-O-O O-O Kb1 a6 e5 dxe5 Qxe5
  - +1.24: Be6 Nc3 Ne7 O-O-O Nc6 Qe3 Qd7 Nd5 Be7 Qg3
  - +1.29: Ne7 Nc3 Be6 O-O-O Nc6 Qe3 Qd7 Nd5 Be7 Qg3
  - +1.36: Bg4 Nc3 Ne7 f3 Nc6 Qe3 Be6 O-O-O Be7 h4
- Fascia: 6293 partite; vince il Bianco 57.4%, patta 5.6%, vince il Nero 37.0%
- Mosse più giocate: Nf6 45.9%, Be6 18.8%, Qf6 9.2%, c5 8.2%, Be7 6.4%
- Avversario: **Nf6** (45.9%, 2888 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo nero esce in f6 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:b1c3]], che difende il pedone in e4 [[f:3]][[f:4]].
  - Approfondita: Il Nero mette in gioco un cavallo, che guarda il centro e il tuo pedone in e4 [[f:1]][[f:2]]. La tua mossa è [[l:Q:b1c3]]: esce anche il tuo cavallo, e il pedone è difeso [[f:3]][[f:4]]. Per il Nero c'era anche [[l:P:f8e7]], che per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il pedone in e4 adesso ha il suo guardiano [[f:4]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1c3"} [4] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8e7","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 124: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.88: Nc3 Be7 O-O-O O-O f3 a6 g4 b5 g5 Nh5
  - +0.82: f3 Be7 Nc3 Be6 O-O-O Nd7 Qd2 Bf6 h4 h5
  - +0.82: Be2 Be7 Nc3 O-O O-O-O Be6 h4 Ng4 Bg3 Bf6
  - +0.74: h4 c6 Nc3 Be6 O-O-O Qa5 Bc4 O-O-O Qd3 Rd7
  - +0.70: a3 Be7 Nc3 O-O O-O-O Be6 Be2 Re8 h4 a6
- Fascia: 3125 partite; vince il Bianco 56.2%, patta 6.1%, vince il Nero 37.8%
- Mosse più giocate: Nc3 46.8%, e5 38.2%, Bc4 4.9%, Bd3 2.7%, Nd2 1.7%
- La tua mossa: **Nc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo esce in c3 e difende il pedone in e4, attaccato dal cavallo in f6 [[f:1]][[f:2]]. Con questa mossa anche l'arrocco lungo è più vicino [[f:3]].
  - Approfondita: Sviluppo e difesa nella stessa mossa: il cavallo in c3 protegge il pedone in e4 [[f:1]][[f:2]]. Guarda anche la casa d5 [[f:4]]. In più si libera la strada per l'arrocco lungo [[f:3]]. L'alternativa [[l:P:f2f3]] per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il Nero può rispondere con [[l:Q:f8e7]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f2f3","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 127: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.95: Be7 O-O-O O-O f3 Be6 Kb1 Nd7 Qd2 Bf6 h4
  - +1.43: c6 O-O-O Be6 Bc4 Qb6 Bxe6 fxe6 Bxd6 O-O-O Qxb6
  - +1.43: Be6 O-O-O c6 Bc4 Qb6 Bxe6 fxe6 Bxd6 O-O-O Qxb6
  - +1.47: Bg4 h3 Be6 O-O-O c6 Bc4 Qb6 Bxe6 fxe6 Bxd6
  - +1.53: Nh5 Be3 Nf6 O-O-O Ng4 Bf4 Be7 h3 Bf6 Bb5+
- Fascia: 9197 partite; vince il Bianco 60.9%, patta 4.5%, vince il Nero 34.7%
- Mosse più giocate: Be7 63.0%, Be6 12.0%, c5 10.6%, g6 3.6%, Qe7 2.1%
- Avversario: **Be7** (63.0%, 5791 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere nero esce in e7 e il Nero si avvicina all'arrocco corto [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:f2f3]] [[f:3]].
  - Approfondita: L'alfiere nero esce in e7 [[f:1]]. Con la stessa mossa l'arrocco corto del Nero è più vicino [[f:2]]. La tua mossa nel repertorio è [[l:Q:f2f3]], che lasciando f2 apre la strada alla donna in d4 [[f:6]]. Per l'analisi il Nero aveva anche [[l:P:c7c6]], poco indietro rispetto all'alfiere [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"f3","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [4] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c7c6","distacco":"piccolo","pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 130: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.93: f3 O-O O-O-O Be6 Kb1 Nd7 h4 Bf6 Qd2 Re8
  - +0.92: O-O-O O-O f3 Be6 Kb1 Nd7 h4 Bf6 Qd2 Re8
  - +0.86: Be2 O-O O-O-O Be6 h4 Ng4 Bg3 Re8 f3 Bf6
  - +0.86: h4 Be6 O-O-O O-O Be2 Ng4 Bg3 Re8 Qd2 Nf6
  - +0.74: Qd2 O-O O-O-O Be6 f3 a6 Kb1 b5 Be2 Nd7
- Fascia: 6560 partite; vince il Bianco 59.0%, patta 4.7%, vince il Nero 36.2%
- Mosse più giocate: O-O-O 73.4%, e5 6.5%, Bc4 6.5%, f3 4.8%, Be2 2.8%
- La tua mossa: **f3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo pedone in f3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. Lasciando f2, apri anche la strada alla tua donna in d4 [[f:2]].
  - Approfondita: Una mossa di pedone che mette ordine: la casa g4 ora è sorvegliata [[f:1]]. La casa f2 si libera e si apre la strada alla donna in d4 [[f:2]]. Con [[l:P:e1c1]] la differenza sarebbe minima [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:c8e6]], che mette in gioco l'alfiere [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"f3","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [3] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"migliore","uci":"f2f3"} [4] {"a":"f2f3","b":"e1c1","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"migliore","uci":"c8e6"} [6] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 133: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7 8. f3

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O Nd7 Nd5 Bf6 Nxf6+ Qxf6 Qd2 Qe7 Be3
  - +0.88: O-O O-O-O a6 Qd2 b5 g4 b4 Ne2 a5 h4
  - +0.88: a6 Qd2 O-O g4 b5 O-O-O b4 Ne2 a5 h4
  - +1.19: Bd7 O-O-O O-O Kb1 Be6 g4 c6 Bxd6 Bxd6 Qxd6
  - +1.24: a5 O-O-O O-O g4 Be6 h4 Nd7 g5 f6 Bc4
- Fascia: 441 partite; vince il Bianco 63.9%, patta 4.5%, vince il Nero 31.5%
- Mosse più giocate: O-O 68.9%, c5 11.6%, Be6 10.0%, h6 2.7%, b6 1.8%
- Avversario: **O-O** (68.9%, 304 partite, solida) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re nero si ritrova in g8 e la torre gli sta accanto in f8 [[f:1]]. La risposta del repertorio è [[l:Q:g2g4]], la spinta proprio da quella parte [[f:2]].
  - Approfondita: Il re nero ora è in g8, con la torre in f8 [[f:1]]. La tua risposta è [[l:Q:g2g4]] [[f:2]]. Lasciando g2, quel pedone apre la strada all'alfiere in f1 [[f:3]]. Un'alternativa è l'arrocco lungo, [[l:Q:e1c1]], ma nel repertorio c'è la spinta [[f:4]][[f:2]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [4] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"e1c1"}

## Posizione 136: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7 8. f3 O-O

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.82: g4 c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rfd8
  - +0.81: O-O-O a6 Qf2 c6 h4 Be6 h5 h6 Qg3 Kh8
  - +0.78: Qd2 Be6 O-O-O a6 g4 b5 Kb1 c6 h4 d5
  - +0.52: a3 Be6 O-O-O a6 Qd2 b5 g4 Rb8 g5 Nh5
  - +0.51: Rg1 c6 O-O-O Ne8 Qd2 b5 Ne2 Be6 Nd4 Qb6
- Fascia: 311 partite; vince il Bianco 64.3%, patta 3.9%, vince il Nero 31.8%
- Mosse più giocate: O-O-O 82.6%, g4 8.7%, Bc4 2.3%, Be2 1.9%, Bd3 1.3%
- La tua mossa: **g4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in g4 parte all'attacco dalla parte del re nero [[f:2]]. Lasciando g2, apre anche la strada all'alfiere in f1 [[f:1]].
  - Approfondita: Una spinta energica dalla parte dove sta il re nero [[f:2]]. Il pedone controlla la casa h5, dove il cavallo nero non potrà andare tranquillo [[f:2]]. Una possibile continuazione è [[l:P:g2g4 c7c6 e1c1 c8e6 f4d6 e7d6 d4d6]], in cui il Bianco guadagna materiale [[f:3]]. Per l'analisi, [[l:P:g2g4]] è la prima scelta in questa posizione [[f:4]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [2] {"kind":"controlla-casa","params":{"casa":"h5","chi":"f6","da":"g4","pezzo":"n"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [3] {"base":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","line":["g2g4","c7c6","e1c1","c8e6","f4d6","e7d6","d4d6"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"}

## Posizione 137: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7 8. f3 O-O 9. g4

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPBP1/2N2P2/PPP4P/R3KB1R b KQ -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O c6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.91: c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.98: Nd7 O-O-O Ne5 Qe3 f6 h4 c6 Ne2 Qa5 Qb3+
  - +0.99: Ne8 O-O-O c6 h4 Be6 Qd2 b5 Kb1 b4 Na4
  - +1.01: a6 O-O-O b5 Qd2 b4 Ne2 a5 h4 Be6 Kb1
- Fascia: 30 partite; vince il Bianco 70.0%, patta 0.0%, vince il Nero 30.0%
- Mosse più giocate: c5 43.3%, Be6 13.3%, Nd7 13.3%, h6 13.3%, d5 6.7%
- Fine della linea: dati-insufficienti
