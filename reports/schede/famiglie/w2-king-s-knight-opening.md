# Scheda dei fatti (ridotta: linea principale ed errori utili): King's Knight Opening (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w2-king-s-knight-opening`
- Mosse da spiegare (segnate DA SPIEGARE): 15
- Metriche: solidità -6 cp, popolarità 44.8%, posizioni da imparare 27, copertura alla mossa 5 18.4%, S 0.20, T 0.00

## Obiettivo e piani

- Linea più giocata dai Maestri: Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 8%, e5d4 8%
- Arrocco corto o lungo a 12 semimosse dalla chiave, sui rami con reach >= 5% che ci arrivano (reach totale 0.094053): Bianco 100%, Nero 0%
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nc6 86%, Nero Nf6 63%, Bianco Bb5 56%, Bianco Ba4 37%, Nero Be7 21%, Bianco Bb3 18%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3]]. Qui le due parti sono in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3]]. Qui le due parti sono in equilibrio [[f:1]]. Alla fine di questa linea il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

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
- La tua mossa: **Bb5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in b5: è la Partita Spagnola (Ruy Lopez) [[f:1]]. E l'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: L'alfiere bianco esce in b5 [[f:3]]. Si arriva così alla Partita Spagnola, in inglese Ruy Lopez [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto è a portata di mano [[f:2]]. L'analisi la sceglie per prima, con [[l:P:f1c4]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"openingId":"b6c46d6106","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [5] {"a":"f1b5","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 13: 1. e4 e5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.18: Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1
  - +0.19: a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4
  - +0.36: Bc5 c3 Nf6 d4 exd4 e5 Nd5 cxd4 Bb4+ Nbd2
  - +0.37: Be7 c3 Nf6 d3 d6 h3 O-O O-O a6 Ba4
  - +0.43: Nge7 Nc3 a6 Bc4 d6 O-O Be6 Bb3 Bxb3 axb3
- Fascia: 1576210 partite; vince il Bianco 52.3%, patta 4.3%, vince il Nero 43.4%
- Mosse più giocate: Nf6 27.7%, a6 19.7%, d6 15.7%, Bc5 10.5%, Nd4 6.8%
- Avversario: **Nf6** (27.7%, 436128 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]]. È la difesa Berlino della Spagnola [[f:2]].
  - Approfondita: Il Nero contrattacca: il cavallo in f6 punta il pedone in e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche le case d5 ed e4 [[f:3]]. Questa posizione si chiama Spagnola Berlino (Ruy Lopez: Berlin Defense) [[f:2]]. È la prima scelta dell'analisi, con [[l:P:a7a6]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:e1g1]], cioè l'arrocco corto [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"openingId":"ab4ecc6cd7","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [8] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 18: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O
  - +0.17: d3 Bc5 c3 O-O O-O d6 Nbd2 a6 Bxc6 bxc6
  - +0.12: Nc3 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+
  - 0.00: Qe2 Bc5 O-O O-O Bxc6 dxc6 a4 Re8 Na3 Nh5
- Fascia: 437259 partite; vince il Bianco 53.2%, patta 4.3%, vince il Nero 42.6%
- Mosse più giocate: Bxc6 33.3%, O-O 22.2%, Nc3 22.0%, d3 17.8%, d4 1.7%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca corto e per ora lascia il pedone in e4 dove sta [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Re in g1 e torre in f1 [[f:1]]. Il pedone in e4 per ora resta dov'è [[f:1]]. L'analisi la mette al primo posto [[f:3]]. L'alternativa [[l:P:d2d3]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:f6e4]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"}

## Posizione 25: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4
  - +0.38: Bc5 Nxe5 Nxe4 Qe2 Nxe5 d4 Be7 dxe5 a6 Bd3
  - +0.42: Be7 Re1 d6 c3 a6 Bxc6+ bxc6 d4 exd4 cxd4
- Fascia: 97023 partite; vince il Bianco 59.0%, patta 3.3%, vince il Nero 37.7%
- Mosse più giocate: Nxe4 38.0%, Bc5 26.1%, a6 12.1%, d6 7.6%, d5 3.6%
- Avversario: **Nxe4** (38.0%, 36851 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo nero prende il pedone in e4 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 prende il pedone in e4 [[f:1]]. Lasciando f6, apre anche la linea della donna in d8 [[f:3]]. È la prima scelta dell'analisi; [[l:P:f8c5]] resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Per il Bianco una possibile continuazione è [[l:Q:f1e1]], con la torre sulla colonna del cavallo [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 32: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6
  - +0.14: d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 h3 Be7
  - -0.04: Qe2 Ng5 Nxg5 Qxg5 d4 Qe7 dxe5 Nd4 Qd1 Nxb5
  - -0.12: Qe1 Ng5 Nxg5 Qxg5 d4 Qf5 Bd3 Qe6 Nc3 Nxd4
  - -0.18: Bxc6 dxc6 Qe2 Ng5 Qxe5+ Ne6 Re1 Be7 Nc3 O-O
- Fascia: 36893 partite; vince il Bianco 61.3%, patta 3.2%, vince il Nero 35.6%
- Mosse più giocate: Re1 69.7%, d4 12.1%, Bxc6 9.5%, d3 4.2%, Qe2 1.5%
- La tua mossa: **Re1** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La torre in e1 attacca il cavallo in e4, che non ha difensori [[f:1]]. La colonna e è semiaperta [[f:2]].
  - Approfondita: La torre in e1 punta il cavallo in e4 [[f:1]]. Nessun pezzo nero lo protegge [[f:1]]. Ha anche la colonna e semiaperta [[f:2]]. È la prima scelta dell'analisi, con [[l:P:d2d4]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e4d6]], con il cavallo che si mette in salvo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"r","da":"e1","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"kind":"colonna","params":{"casa":"e1","colonna":"e","tipo":"semiaperta"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [7] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"}

## Posizione 38: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.15: Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re1
  - +0.47: Nf6 Nxe5 Be7 d4 O-O h3 a6 Bf1 d5 Nxc6
  - +1.49: f5 Bxc6 bxc6 d3 Nf6 Nxe5 Be7 Qe2 Bb7 Nf3
  - +2.10: Ng5 Nxg5 Qxg5 d4 Qh4 Bxc6 dxc6 Rxe5+ Be7 Bg5
  - +2.35: Nxf2 Kxf2 Bc5+ Kf1 O-O Bxc6 bxc6 Rxe5 d5 d4
- Fascia: 25697 partite; vince il Bianco 63.2%, patta 3.0%, vince il Nero 33.8%
- Mosse più giocate: Nf6 30.9%, d5 23.3%, Nd6 19.0%, f5 9.7%, Ng5 8.2%
- Avversario: **Nf6** (30.9%, 7937 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo torna in f6, fuori dall'attacco della torre [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La torre in e1 attaccava il cavallo, che torna in f6 [[f:1]]. Da lì controlla le case d5 ed e4 [[f:3]]. L'analisi preferisce [[l:P:e4d6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:d2d4]], che sfida il pedone in e5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4f6"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4f6"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [5] {"a":"e4d6","b":"e4f6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d2d4"} [7] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d2d4"}

## Posizione 44: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.51: d4 e4 d5 Bb4 Bd2 Be7 Ng5 a6 Bf1 Ne5
  - +0.44: Nxe5 Be7 d4 O-O Ba4 Na5 Nd2 d6 Nef3 Bd7
  - +0.04: Bxc6 dxc6 Nxe5 Be7 Qe2 Be6 d3 Nd5 Nc3 Nxc3
  - 0.00: Qe2 Be7 Bxc6 dxc6 Nxe5 Be6 d3 Nd5 Nc3 Qc8
  - -0.08: Nc3 Be7 Bxc6 dxc6 Nxe5 O-O d3 Be6 Bg5 Re8
- Fascia: 7934 partite; vince il Bianco 64.3%, patta 3.0%, vince il Nero 32.7%
- Mosse più giocate: Nxe5 46.2%, Bxc6 37.6%, d4 9.5%, c3 3.3%, Nc3 2.0%
- La tua mossa: **d4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 sfida il pedone in e5 [[f:1]]. E lasciando d2 si aprono le linee dell'alfiere in c1 e della donna in d1 [[f:2]].
  - Approfondita: Il Bianco va al centro: il pedone in d4 sfida quello in e5 [[f:1]]. La casa d2 si libera, e alfiere e donna hanno la linea aperta [[f:2]]. Il pedone controlla pure c5, una delle case dell'alfiere in f8 [[f:3]]. L'analisi la sceglie per prima, con [[l:P:f3e5]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e5e4]] [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"f3e5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e5e4"}

## Posizione 47: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nf6 6. d4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.58: e4 d5 Bb4 c3 Be7 Ng5 a6 Ba4 Ne5 Nxe4
  - +1.80: d6 Nc3 Nd7 Bf4 Be7 Bxc6 bxc6 dxe5 dxe5 Bxe5
  - +2.47: a6 dxe5 Ng4 Bc4 Bc5 Bxf7+ Kf8 Bh5 Bxf2+ Kh1
  - +2.52: h6 d5 a6 Ba4 Nb8 Nxe5 Be7 d6 cxd6 Ng4
  - +2.69: h5 dxe5 Nh7 Nc3 Be7 Nd5 a6 Bd3 Nf8 Nf6+
- Fascia: 764 partite; vince il Bianco 72.1%, patta 1.3%, vince il Nero 26.6%
- Mosse più giocate: e4 33.8%, d6 17.5%, Bd6 15.2%, Bb4 9.3%, Be7 8.6%
- Avversario: **e4** (33.8%, 258 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone nero in e4 è la spinta indicata dall'analisi [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La spinta del pedone in e4 è la prima scelta dell'analisi [[f:1]]. La seconda, [[l:P:d7d6]], resta più indietro [[f:3]]. Anche così il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:d4d5]] [[f:4]].
  - Fatti: [1] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e5e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"a":"e5e4","b":"d7d6","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d4d5"}

## Posizione 50: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nf6 6. d4 e4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.41: d5 Bb4 Bd2 Bxd2 Nbxd2 Nxd5 Nxe4 Nde7 Bxc6 bxc6
  - +0.15: Nbd2 d5 Ne5 Bd7 c4 Be7 cxd5 Nxe5 dxe5 Nxd5
  - +0.05: Bg5 Be7 Bxf6 Bxf6 Bxc6 dxc6 Nbd2 Bf5 Nxe4 O-O
  - 0.00: Nc3 d5 Ne5 Bd7 f3 Bb4 Bg5 Nxe5 dxe5 Bxb5
  - -0.04: Ne5 a6 Ba4 Be7 Nc3 O-O Nxe4 Nxe4 Rxe4 Nxe5
- Fascia: 258 partite; vince il Bianco 65.5%, patta 0.4%, vince il Nero 34.1%
- Mosse più giocate: d5 36.4%, Bg5 17.8%, Ng5 14.3%, Ne5 14.0%, Nc3 11.2%
- La tua mossa: **d5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 attacca il cavallo in c6, che vale più del pedone [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il pedone in d5 mette sotto tiro il cavallo in c6 [[f:1]]. L'analisi la mette al primo posto; [[l:P:b1d2]] resta poco indietro [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:f8b4]], con l'alfiere che attacca la torre in e1 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d4d5"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d4d5"} [4] {"a":"d4d5","b":"b1d2","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"migliore","uci":"f8b4"} [6] {"kind":"attacca","params":{"casa":"e1","con":"b","da":"b4","perche":"vale-di-piu","pezzo":"r"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"effetto","uci":"f8b4"}

## Posizione 51: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nf6 6. d4 e4 7. d5

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.48: Bb4 Bd2 Bxd2 Nbxd2 Nxd5 Nxe4 Nde7 Qd3 d5 Bxc6+
  - +0.53: Be7 Nh4 a6 Bf1 Ne5 Nf5 Bc5 d6 O-O Nc3
  - +1.59: Bd6 Nc3 O-O Nxe4 Nxe4 Rxe4 Ne7 Bd3 b6 c4
  - +1.86: a6 Bd3 Bb4 c3 Be7 Bxe4 Nb8 d6 cxd6 Bg5
  - +2.09: Nb4 Nc3 Be7 d6 Bxd6 Nxe4 O-O Nxd6 cxd6 Bf4
- Fascia: 94 partite; vince il Bianco 80.9%, patta 1.1%, vince il Nero 18.1%
- Mosse più giocate: Nb4 28.7%, Ne7 19.1%, a6 10.6%, Nb8 9.6%, Na5 7.4%
- Avversario: **Nb4** (28.7%, 27 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in b4 è un errore [[f:1]]. La risposta è [[l:Q:b1d2]], che sviluppa un cavallo e controlla e4 [[f:2]][[f:3]][[f:4]].
  - Approfondita: Il cavallo nero salta in b4, ma l'analisi considera questa mossa un errore [[f:1]]. La risposta è [[l:Q:b1d2]] [[f:2]]. Il cavallo bianco si sviluppa [[f:3]]. Da d2 controlla la casa e4, dove sta il pedone nero [[f:4]]. Il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":161,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"perdita","uci":"c6b4"} [2] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b1d2"} [3] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b1d2"} [4] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b1d2"} [5] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 52: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nf6 6. d4 e4 7. d5 Nb4

- FEN: `r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +1.42: Nbd2 Be7 Nxe4 O-O Nxf6+ Bxf6 d6 c6 Bf1 b6
  - +1.36: Nc3 Be7 Nxe4 O-O Nxf6+ Bxf6 d6 b6 c3 Na6
  - +1.08: Ng5 Be7 d6 cxd6 Nxe4 O-O a3 Nbd5 Nxf6+ Nxf6
  - +0.94: Nfd2 e3 Nc4 Nbxd5 Nxe3 Nf4 Nf5+ Ne6 Bg5 a6
  - +0.53: Bc4 Be7 Ng5 d6 a3 Na6 Nc3 O-O Ngxe4 Nxe4
- Fascia: 27 partite; vince il Bianco 77.8%, patta 0.0%, vince il Nero 22.2%
- Mosse più giocate: Nc3 44.4%, Nbd2 22.2%, c3 14.8%, c4 7.4%, Na3 3.7%
- La tua mossa: **Nbd2** (regola: punizione) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in d2 e controlla la casa e4 [[f:1]][[f:2]]. Il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il cavallo di b1 entra in gioco in d2 [[f:1]]. Da lì guarda la casa e4 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b1c3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un vantaggio chiaro [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:f8e7]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b1d2"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPPN1PPP/R1BQR1K1 b kq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPPN1PPP/R1BQR1K1 b kq -","type":"migliore","uci":"f8e7"} [7] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPPN1PPP/R1BQR1K1 b kq -","type":"effetto","uci":"f8e7"}

## Posizione 53: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nf6 6. d4 e4 7. d5 Nb4 8. Nbd2

- FEN: `r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPPN1PPP/R1BQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +1.71: Be7 d6 Bxd6 Nxe4 O-O Nxd6 cxd6 Bf4 Qb6 c4
  - +1.78: e3 Nc4 Nbxd5 Nxe3 Nf4 Ng4+ Ne6 Ng5 c6 Ne5
  - +1.98: Nbxd5 Nxe4 Be7 Bc4 c6 Bxd5 Nxd5 c4 Nc7 Nd6+
  - +2.28: Bd6 Nxe4 O-O Nxd6 cxd6 Bg5 Nbxd5 Nd4 Nc7 Nf5
  - +3.94: Nfxd5 Nxe4 Be7 a3 Nxc2 Qxc2 O-O Ng3 d6 h3
- Fascia: 6 partite; vince il Bianco 83.3%, patta 0.0%, vince il Nero 16.7%
- Mosse più giocate: Nbxd5 50.0%, Be7 50.0%
- Fine della linea: dati-insufficienti
