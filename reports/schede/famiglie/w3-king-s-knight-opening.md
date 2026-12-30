# Scheda dei fatti (ridotta: linea principale ed errori utili): King's Knight Opening (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w3-king-s-knight-opening`
- Mosse da spiegare (segnate DA SPIEGARE): 18
- Metriche: solidità -6 cp, popolarità 43.5%, posizioni da imparare 76, copertura alla mossa 5 37.9%, S 0.06, T 0.06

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
- La tua mossa: **Bb5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in b5: è la Partita Spagnola (Ruy Lopez) [[f:1]]. E l'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: L'alfiere bianco esce in b5 [[f:3]]. Si arriva così alla Partita Spagnola, in inglese Ruy Lopez [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto è a portata di mano [[f:2]]. L'analisi la sceglie per prima, con [[l:P:f1c4]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"openingId":"b6c46d6106","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [5] {"a":"f1b5","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.18: Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1
  - +0.19: a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4
  - +0.36: Bc5 c3 Nf6 d4 exd4 e5 Nd5 cxd4 Bb4+ Nbd2
  - +0.37: Be7 c3 Nf6 d3 d6 h3 O-O O-O a6 Ba4
  - +0.43: Nge7 Nc3 a6 Bc4 d6 O-O Be6 Bb3 Bxb3 axb3
- Fascia: 2144138 partite; vince il Bianco 51.7%, patta 4.6%, vince il Nero 43.7%
- Mosse più giocate: d6 26.6%, a6 19.9%, Nf6 17.4%, Bc5 10.7%, Nge7 7.2%
- Avversario: **d6** (26.6%, 571256 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. È la difesa Steinitz della Spagnola [[f:2]].
  - Approfondita: Il Nero sostiene il centro con il pedone in d6 [[f:1]]. Lasciando d7, si libera anche la linea dell'alfiere in c8 [[f:3]]. Questa posizione si chiama Spagnola Steinitz (Ruy Lopez: Steinitz Defense) [[f:2]]. L'analisi preferisce [[l:P:g8f6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione è [[l:Q:d2d4]], che sfida il pedone in e5 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"openingId":"4209fdc986","pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"d7d6","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 32: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6

- FEN: `r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: d4 exd4 Nxd4 Bd7 Nc3 g6 Bxc6 bxc6 Bf4 Bg7
  - +0.35: Nc3 Bd7 d4 exd4 Nxd4 g6 Bf4 Bg7 Bxc6 bxc6
  - +0.32: O-O a6 Ba4 Nf6 Re1 Be7 c3 O-O h3 b5
  - +0.19: Ba4 Bd7 O-O Nge7 c3 Ng6 d4 Be7 d5 Nb8
  - +0.13: h3 Ne7 d4 a6 Be2 Nxd4 Nxd4 exd4 Qxd4 Nc6
- Fascia: 573457 partite; vince il Bianco 51.7%, patta 5.2%, vince il Nero 43.1%
- Mosse più giocate: d4 25.9%, Bxc6+ 24.9%, O-O 19.6%, c3 9.0%, h3 8.1%
- La tua mossa: **d4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, si aprono le linee dell'alfiere in c1 e della donna in d1 [[f:2]].
  - Approfondita: Il Bianco punta subito al centro, con il pedone in d4 contro quello in e5 [[f:1]]. La casa d2 si libera: alfiere in c1 e donna in d1 hanno la strada aperta [[f:2]]. L'analisi la mette al primo posto; [[l:P:b1c3]] è quasi allo stesso livello [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]], uno scambio di pedoni [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [4] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [7] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"}

## Posizione 56: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4

- FEN: `r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.45: exd4 Nxd4 Bd7 Nc3 g6 Bf4 Nf6 Bxc6 bxc6 Qd2
  - +0.81: Nf6 dxe5 Nxe4 Qd5 Nc5 Be3 a6 Bxc6+ bxc6 Qxc6+
  - +0.86: Bd7 Bxc6 Bxc6 Nc3 exd4 Nxd4 g6 Nxc6 bxc6 Qd4
- Fascia: 169502 partite; vince il Bianco 54.8%, patta 5.1%, vince il Nero 40.1%
- Mosse più giocate: Bd7 39.3%, exd4 33.0%, a6 16.9%, Bg4 6.2%, Nf6 1.2%
- Avversario: **Bd7** (39.3%, 66617 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere in d7 difende il cavallo in c6, attaccato dall'alfiere in b5 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: L'alfiere nero esce in d7 [[f:3]]. Copre il cavallo in c6 [[f:1]]. Lasciando c8, apre anche la linea della donna in d8 [[f:4]]. L'analisi preferisce [[l:P:e5d4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:b5c6]], con l'alfiere che prende il cavallo [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"b5","casa":"c6","chi":"b","con":"b","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [2] {"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [5] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [6] {"a":"e5d4","b":"c8d7","distacco":"piccolo","pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [8] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"}
- Avversario: **a6** (16.9%, 28684 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il pedone in a6 è un errore [[f:1]]. La risposta è [[l:Q:b5c6]]: l'alfiere prende il cavallo e dà scacco [[f:2]][[f:3]][[f:4]]. Nella linea che segue il Bianco guadagna materiale [[f:5]].
  - Approfondita: La spinta in a6 è un errore per l'analisi [[f:1]]. La risposta è [[l:Q:b5c6]], che dà scacco [[f:2]][[f:3]]. L'alfiere prende il cavallo in c6, e il Nero può riprendere [[f:4]]. Nella linea che segue il Bianco resta con materiale in più [[f:5]]. Il Bianco ha un vantaggio chiaro [[f:6]].
  - Fatti: [1] {"minCp":94,"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"perdita","uci":"a7a6"} [2] {"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [3] {"kind":"scacco","params":{"da":"c6","pezzo":"b"},"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [4] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [5] {"base":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","line":["b5c6","b7c6","d4e5"],"points":1,"side":"w","type":"materiale"} [6] {"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 80: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7

- FEN: `r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.83: Bxc6 Bxc6 Nc3 exd4 Nxd4 g6 Be3 Bg7 Qd2 Nf6
  - +0.67: d5 Nb8 Bd3 a5 h3 Na6 Be3 g6 Nc3 Bh6
  - +0.62: Nc3 exd4 Nxd4 g6 Bf4 Bg7 Bxc6 bxc6 Qd2 c5
  - +0.60: O-O Nf6 Nc3 Be7 d5 Nb8 Qe2 O-O Bc4 a5
  - +0.50: c3 Nf6 Bd3 exd4 cxd4 Nb4 Nc3 Nxd3+ Qxd3 c6
- Fascia: 66793 partite; vince il Bianco 53.7%, patta 5.3%, vince il Nero 41.1%
- Mosse più giocate: d5 26.8%, dxe5 23.9%, Bxc6 21.6%, Nc3 11.7%, O-O 11.3%
- La tua mossa: **Bxc6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere prende il cavallo in c6, e il Nero può riprendere [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: L'alfiere prende il cavallo in c6, e il Nero può riprendere [[f:1]]. Il pedone in e4 non resta senza copertura [[f:3]]. L'analisi la sceglie per prima, con [[l:P:d4d5]] poco indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d7c6]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [4] {"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [5] {"a":"b5c6","b":"d4d5","distacco":"piccolo","pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"}

## Posizione 82: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 a6

- FEN: `r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +1.39: Bxc6+ bxc6 dxe5 Ne7 exd6 Qxd6 Qxd6 cxd6 Nc3 Ng6
  - +0.40: Be2 exd4 Nxd4 Be7 Nxc6 bxc6 Nc3 Nf6 O-O a5
  - +0.34: Bc4 Nf6 d5 Ne7 Bd3 Ng6 O-O Be7 c4 O-O
  - +0.33: Bg5 f6 Bxc6+ bxc6 Be3 Be6 c4 Ne7 Qc2 Ng6
  - +0.08: Bf1 exd4 Nxd4 Nf6 Nxc6 bxc6 Bd3 g6 O-O Bg7
- Fascia: 28669 partite; vince il Bianco 59.0%, patta 4.7%, vince il Nero 36.3%
- Mosse più giocate: Bxc6+ 63.0%, Ba4 33.3%, Bc4 1.6%, d5 1.5%, Be2 0.3%
- La tua mossa: **Bxc6+** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. L'alfiere in c6 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b5e2]], la differenza è sensibile [[f:5]][[f:6]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 63% delle partite [[f:7]]. Aspettati [[l:Q:b7c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 99,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"scacco","params":{"da":"c6","pezzo":"b"},"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [4] {"pos":"r1bqkbnr/1pp2ppp/p1Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [6] {"a":"b5c6","b":"b5e2","distacco":"sensibile","pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":63.04370574488123,"pos":"r1bqkbnr/1pp2ppp/p1np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [8] {"level":3,"percent":99.93913572732805,"pos":"r1bqkbnr/1pp2ppp/p1Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [9] {"pos":"r1bqkbnr/1pp2ppp/p1Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b7c6"}

## Posizione 101: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6

- FEN: `r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.79: Bxc6 Nc3 exd4 Nxd4 Nf6 Qe2 Be7 Be3 O-O f3
  - +1.39: bxc6 dxe5 f6 exd6 Bxd6 Qd3 Ne7 Be3 O-O Nbd2
  - +4.64: Nf6 Bxd7+ Qxd7 Nc3 O-O-O O-O h6 a4 exd4 Qxd4
- Fascia: 14476 partite; vince il Bianco 53.6%, patta 5.2%, vince il Nero 41.3%
- Mosse più giocate: Bxc6 84.6%, bxc6 15.1%, exd4 0.2%, Qc8 0.0%, Nf6 0.0%
- Avversario: **Bxc6** (84.6%, 12247 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere nero riprende in c6 [[f:1]]. Da lì attacca il pedone in e4, che non ha difensori [[f:2]].
  - Approfondita: L'alfiere nero prende l'alfiere in c6, e il materiale torna uguale [[f:1]]. In c6 l'alfiere punta il pedone in e4, senza difensori [[f:2]]. Controlla anche le case d5 ed e4 [[f:3]]. L'analisi la mette al primo posto: la seconda, [[l:P:b7c6]], resta più indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione è [[l:Q:b1c3]], che difende il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"b","preso":"b","riprende":"no"},"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"attacca","params":{"casa":"e4","con":"b","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c6","pezzo":"b"},"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [4] {"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [5] {"a":"d7c6","b":"b7c6","distacco":"sensibile","pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [8] {"kind":"difende","params":{"attaccante":"c6","casa":"e4","chi":"b","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 122: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6

- FEN: `r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.80: Nc3 exd4 Nxd4 Be7 Nxc6 bxc6 Qf3 Bf6 Bd2 Ne7
  - +0.66: Qe2 exd4 Nxd4 Qd7 Nc3 g6 Bf4 Bg7 O-O-O Ne7
  - +0.27: Qd3 f5 exf5 e4 Qe2 Qf6 Nc3 Qxf5 d5 Bxd5
- Fascia: 12248 partite; vince il Bianco 52.8%, patta 5.3%, vince il Nero 41.9%
- Mosse più giocate: dxe5 41.4%, d5 38.7%, Nc3 18.1%, O-O 1.2%, Qe2 0.2%
- La tua mossa: **Nc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, attaccato dall'alfiere in c6 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Sviluppo e difesa in un colpo solo: il cavallo in c3 copre e4 [[f:1]][[f:3]]. Da lì controlla anche d5 [[f:4]]. L'analisi la sceglie per prima, con [[l:P:d1e2]] quasi allo stesso livello [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"e4","chi":"b","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d1e2","distacco":"minimo","pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 130: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3

- FEN: `r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.85: exd4 Nxd4 g6 Nxc6 bxc6 Qd4 Nf6 Bg5 Bg7 e5
  - +1.00: f6 Be3 a6 Qe2 Qc8 O-O-O Ne7 a3 b5 Nd2
  - +1.05: Ne7 dxe5 Ng6 exd6 Bxd6 Nd4 Qd7 Be3 Bb4 f3
  - +1.13: Nf6 Qe2 exd4 Nxd4 Be7 Be3 a6 f3 Nd7 O-O-O
  - +1.21: f5 dxe5 dxe5 Qe2 Bd6 Bg5 Nf6 O-O-O Qe7 exf5
- Fascia: 5786 partite; vince il Bianco 57.8%, patta 5.8%, vince il Nero 36.4%
- Mosse più giocate: exd4 58.8%, Nf6 23.0%, f6 4.4%, Be7 2.5%, Qe7 2.3%
- Avversario: **exd4** (58.8%, 3405 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone nero prende in d4, e il Bianco può riprendere [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende il pedone in d4, e il Bianco può riprendere [[f:1]]. La presa parte dalla casa e5 [[f:1]]. È la prima scelta dell'analisi, con [[l:P:f7f6]] quasi allo stesso livello [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:f3d4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"pos":"r2qkbnr/ppp2ppp/2bp4/8/3pP3/2N2N2/PPP2PPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"f7f6","distacco":"minimo","pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qkbnr/ppp2ppp/2bp4/8/3pP3/2N2N2/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 138: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3 exd4

- FEN: `r2qkbnr/ppp2ppp/2bp4/8/3pP3/2N2N2/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.82: Nxd4 g6 Be3 Bg7 Qd2 Nf6 f3 Nd7 O-O-O Nb6
  - +0.25: Qxd4 Nf6 Bf4 Be7 O-O-O O-O Rhe1 Re8 Qc4 Qc8
  - -0.04: Nd5 Bxd5 exd5 Qe7+ Kf1 Qe4 Qxd4 Qxd4 Nxd4 Kd7
  - -1.12: Ne2 Bxe4 Qxd4 Bxc2 Qc4 Bg6 Qb5+ c6 Qxb7 Qc8
  - -1.57: Nb1 Bxe4 Qe2 Qe7 O-O Bxf3 Qxf3 O-O-O Qg4+ Kb8
- Fascia: 3721 partite; vince il Bianco 56.2%, patta 6.1%, vince il Nero 37.7%
- Mosse più giocate: Nxd4 76.9%, Qxd4 22.9%, Nd5 0.1%, Qd2 0.1%, Be3 0.0%
- La tua mossa: **Nxd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo riprende in d4 e il materiale torna uguale [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il cavallo prende il pedone in d4 [[f:1]]. Con questa mossa il materiale torna uguale [[f:1]]. Lasciando f3 il cavallo apre la linea alla donna in d1 [[f:3]]. L'analisi la preferisce a [[l:P:d1d4]], che resta più indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:g7g6]]: la casa g7 si libera e l'alfiere in f8 ha la linea aperta [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"r2qkbnr/ppp2ppp/2bp4/8/3pP3/2N2N2/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"pos":"r2qkbnr/ppp2ppp/2bp4/8/3NP3/2N5/PPP2PPP/R1BQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r2qkbnr/ppp2ppp/2bp4/8/3pP3/2N2N2/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"f3d4"} [4] {"pos":"r2qkbnr/ppp2ppp/2bp4/8/3pP3/2N2N2/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"sensibile","pos":"r2qkbnr/ppp2ppp/2bp4/8/3pP3/2N2N2/PPP2PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/ppp2ppp/2bp4/8/3NP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"g7g6"} [7] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkbnr/ppp2ppp/2bp4/8/3NP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 141: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3 exd4 7. Nxd4

- FEN: `r2qkbnr/ppp2ppp/2bp4/8/3NP3/2N5/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.84: g6 Be3 Bg7 Qd2 Nf6 f3 Nd7 Bg5 Bf6 h4
  - +0.95: Be7 Nxc6 bxc6 b3 Nf6 Bb2 Qc8 Qd2 O-O O-O-O
  - +0.97: Nf6 Qe2 Be7 Be3 a6 Nxc6 bxc6 Qc4 c5 O-O-O
  - +1.12: Bd7 Qe2 Ne7 Bg5 h6 Be3 g6 O-O-O Bg7 f4
  - +1.12: Ne7 Qd3 g6 Bg5 Bg7 O-O-O Qd7 Nxc6 Nxc6 Nd5
- Fascia: 3467 partite; vince il Bianco 56.8%, patta 5.8%, vince il Nero 37.4%
- Mosse più giocate: Bd7 36.3%, Nf6 26.8%, Qd7 17.5%, Ne7 6.3%, Be7 4.4%
- Avversario: **Bd7** (36.3%, 1258 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere nero torna in d7. Ora il Bianco ha un vantaggio chiaro [[f:1]]. L'analisi preferisce [[l:P:g7g6]] [[f:2]].
  - Approfondita: Un passo indietro per l'alfiere, da c6 a d7 [[f:1]]. L'analisi preferisce [[l:P:g7g6]], e questa mossa resta poco indietro [[f:2]][[f:3]]. Dopo la ritirata il Bianco ha un vantaggio chiaro [[f:1]]. Una possibile continuazione è [[l:Q:d1e2]], con la donna che esce in e2 [[f:4]].
  - Fatti: [1] {"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQK2R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [2] {"pos":"r2qkbnr/ppp2ppp/2bp4/8/3NP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"g7g6"} [3] {"a":"g7g6","b":"c6d7","distacco":"piccolo","pos":"r2qkbnr/ppp2ppp/2bp4/8/3NP3/2N5/PPP2PPP/R1BQK2R b KQkq -","secondo":false,"type":"confronto"} [4] {"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"}

## Posizione 144: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3 exd4 7. Nxd4 Bd7

- FEN: `r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +1.19: Qe2 Ne7 Be3 Nc6 O-O-O Be7 Nf5 Bxf5 exf5 Qd7
  - +1.13: Qd3 Be7 Bf4 Nf6 h4 O-O O-O-O c6 h5 b5
  - +0.99: Bf4 Ne7 Qd2 Ng6 Bg5 Be7 Bxe7 Qxe7 O-O-O Qe5
  - +0.93: Be3 Be7 f3 Bf6 Nd5 c5 Ne2 Bc6 Nxf6+ Qxf6
  - +0.91: f3 Be7 Qd3 Bh4+ g3 Bf6 Be3 Ne7 O-O-O Nc6
- Fascia: 1256 partite; vince il Bianco 57.1%, patta 5.2%, vince il Nero 37.7%
- Mosse più giocate: O-O 53.6%, Bf4 9.3%, Qe2 8.4%, Be3 7.8%, Qf3 5.4%
- La tua mossa: **Qe2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna esce in e2 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La donna bianca si mette in e2 [[f:1]]. È la prima scelta dell'analisi [[f:1]]. L'alternativa [[l:P:d1d3]] è quasi allo stesso livello [[f:3]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:g7g6]]: lasciando g7, apre la linea all'alfiere in f8 [[f:4]][[f:5]].
  - Fatti: [1] {"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [2] {"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"a":"d1e2","b":"d1d3","distacco":"minimo","pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R b KQkq -","type":"migliore","uci":"g7g6"} [5] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 147: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3 exd4 7. Nxd4 Bd7 8. Qe2

- FEN: `r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.82: g6 Bf4 Bg7 O-O-O Ne7 Qd2 Nc6 Bg5 Qc8 Be3
  - +0.95: Be7 Bf4 Bg5 Bg3 Nh6 h4 Bf6 O-O-O O-O Bf4
  - +0.96: Nf6 Bf4 Be7 Rg1 O-O O-O-O Re8 g4 g6 h4
  - +1.02: Ne7 Be3 Nc6 O-O-O Be7 Nf5 Bxf5 exf5 Qd7 Nd5
  - +1.23: h5 Be3 c6 h3 Nf6 O-O-O Qc7 Rhe1 O-O-O Bf4
- Fascia: 108 partite; vince il Bianco 85.2%, patta 2.8%, vince il Nero 12.0%
- Mosse più giocate: Be7 44.4%, Nf6 25.9%, Qf6 7.4%, h6 6.5%, Ne7 5.6%
- Avversario: **Be7** (44.4%, 48 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere di f8 esce in e7 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. L'analisi preferisce [[l:P:g7g6]], con una differenza minima [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:c1f4]], che mette in gioco l'alfiere bianco [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"f8e7","distacco":"minimo","pos":"r2qkbnr/pppb1ppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 150: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3 exd4 7. Nxd4 Bd7 8. Qe2 Be7

- FEN: `r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.85: Bf4 Nf6 Rg1 O-O O-O-O c6 g4 d5 g5 Nxe4
  - +0.85: Be3 Nf6 O-O-O O-O f3 c6 g4 b5 e5 Ne8
  - +0.66: Rg1 Bf6 Be3 Ne7 O-O-O O-O g4 Nc6 f4 Bxd4
  - +0.65: f3 Bf6 Be3 Ne7 O-O-O Nc6 Nd5 Bxd4 Bxd4 Nxd4
  - +0.59: h3 Bf6 Be3 Ne7 O-O-O O-O h4 a6 g4 c5
- Fascia: 48 partite; vince il Bianco 85.4%, patta 2.1%, vince il Nero 12.5%
- Mosse più giocate: Bf4 72.9%, Be3 14.6%, e5 8.3%, b3 2.1%, Bg5 2.1%
- La tua mossa: **Bf4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in f4 e controlla la casa e5 [[f:1]][[f:2]]. Si avvicina anche l'arrocco lungo [[f:3]].
  - Approfondita: L'ultimo alfiere bianco esce in f4 [[f:1]]. Da lì guarda la casa e5 [[f:2]]. Sul lato di donna non restano pezzi tra re e torre, quindi l'arrocco lungo è più vicino [[f:3]]. L'analisi lo mette al primo posto, con [[l:P:c1e3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un vantaggio chiaro [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e7g5]], che attacca l'alfiere in f4 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1f4"} [5] {"a":"c1f4","b":"c1e3","distacco":"minimo","pos":"r2qk1nr/pppbbppp/3p4/8/3NP3/2N5/PPP1QPPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qk1nr/pppbbppp/3p4/8/3NPB2/2N5/PPP1QPPP/R3K2R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [7] {"pos":"r2qk1nr/pppbbppp/3p4/8/3NPB2/2N5/PPP1QPPP/R3K2R b KQkq -","type":"migliore","uci":"e7g5"} [8] {"kind":"attacca","params":{"casa":"f4","con":"b","da":"g5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r2qk1nr/pppbbppp/3p4/8/3NPB2/2N5/PPP1QPPP/R3K2R b KQkq -","type":"effetto","uci":"e7g5"}

## Posizione 151: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3 exd4 7. Nxd4 Bd7 8. Qe2 Be7 9. Bf4

- FEN: `r2qk1nr/pppbbppp/3p4/8/3NPB2/2N5/PPP1QPPP/R3K2R b KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +1.22: Bg5 Bg3 Nh6 h4 Bf6 O-O-O O-O Bf4 Ng4 f3
  - +1.33: Nf6 O-O-O O-O Rhg1 c6 g4 d5 Nf5 Re8 e5
  - +1.44: Bf6 O-O-O Ne7 e5 dxe5 Bxe5 Bxe5 Qxe5 O-O Ndb5
  - +1.71: c6 O-O-O Bg5 Be3 Bxe3+ Qxe3 Qe7 Nb3 h5 Qd4
  - +1.86: Nh6 Bxh6 gxh6 O-O-O c6 Rhe1 O-O f4 Bf6 Qd3
- Fascia: 41 partite; vince il Bianco 90.2%, patta 2.4%, vince il Nero 7.3%
- Mosse più giocate: Nf6 82.9%, Bf6 4.9%, Bg5 4.9%, h6 4.9%, Be6 2.4%
- Fine della linea: dati-insufficienti
