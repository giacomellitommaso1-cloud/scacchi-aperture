# Scheda dei fatti (ridotta: linea principale ed errori utili): Italian Game (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w3-italian-game`
- Mosse da spiegare (segnate DA SPIEGARE): 19
- Metriche: solidità -12 cp, popolarità 18.8%, posizioni da imparare 72, copertura alla mossa 5 35.2%, S 0.20, T 0.08

## Obiettivo e piani

- Linea più giocata dai Maestri: Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a5 h3 h6 Nbd2
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 7%, e4d5 7%, d2d4 6%, e5d4 6%, c7c6 5%, b7c6 5%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 89%, Nero Bc5 67%, Nero Be7 12%, Bianco Ng5 7%, Nero Na5 6%, Bianco Bb5 6%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8 f1e1 a7a5 h2h3 h7h6 b1d2]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8 f1e1 a7a5 h2h3 h7h6 b1d2]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bq1rk1/1pp2pp1/2np1n1p/p1b1p3/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"}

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
- La tua mossa: **Bc4** (regola: identita) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco esce in c4, controlla la casa d5 e spiana la strada all'arrocco [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove guarda la casa d5 [[f:1]][[f:2]]. Tra il re e la torre non restano pezzi e l'arrocco corto è più vicino [[f:3]]. Il repertorio risponde con [[l:Q:g8f6]]: il cavallo attacca il pedone in e4, che non ha difensori [[f:4]]. È anche la scelta più frequente in questa posizione [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"level":2,"percent":36.779757082116674,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: Nf6 d3 Bc5 O-O d6 c3 a5 Re1 O-O h3
  - +0.10: Bc5 d3 Nf6 O-O d6 Re1 O-O c3 a5 Bb3
  - +0.35: Be7 d4 exd4 Nxd4 Nf6 Nc3 d6 O-O O-O Re1
  - +0.39: d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1
- Fascia: 5077851 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.7%
- Mosse più giocate: Nf6 30.8%, Bc5 30.7%, h6 17.8%, d6 5.2%, Nd4 4.9%
- Avversario: **Nf6** (30.8%, 1564782 partite, solida) — DA SPIEGARE
  - Base (mossa): Contrattacco: il cavallo in f6 punta subito il pedone in e4, che nessun pezzo protegge [[f:1]]. E mentre lo fa, si sviluppa e guarda d5 [[f:2]][[f:3]].
  - Approfondita: Invece di aspettare, il Nero risponde colpo su colpo: il cavallo attacca e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche la casa d5 [[f:2]][[f:3]]. Il Bianco ha tre strade frequenti: [[l:Q:f3g5]], che punta f7 [[f:4]]. Poi [[l:Q:d2d3]], che protegge e4 con un pedone [[f:5]][[f:6]]. Infine [[l:Q:b1c3]], che fa uscire l'altro cavallo [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:f3g5]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:d7d5]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [5] {"level":2,"percent":26.94721024775068,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [7] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 32: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.10: d3 Bc5 O-O O-O Nc3 h6 h3 d6 Na4 Bb6
  - 0.00: d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6
  - 0.00: Qe2 Bc5 d3 O-O O-O Na5 Nxe5 d5 exd5 Re8
  - 0.00: Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5
  - 0.00: Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O O-O
- Fascia: 1711189 partite; vince il Bianco 50.8%, patta 3.8%, vince il Nero 45.4%
- Mosse più giocate: d3 33.0%, Ng5 30.5%, Nc3 17.5%, O-O 7.4%, d4 7.4%
- La tua mossa: **d3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco, con il pedone in d3, difende il pedone in e4 attaccato dal cavallo in f6 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 [[f:2]].
  - Approfondita: Una mossa tranquilla e utile: il pedone in e4 era attaccato dal cavallo in f6, e ora è difeso [[f:1]]. La casa d2 si libera, con più spazio per l'alfiere in c1 [[f:2]]. La tua risposta è [[l:Q:f8c5]], che porta fuori l'alfiere [[f:4]]. La posizione ha un nome lungo, «Italian Game: Two Knights Defense, Modern Bishop's Opening» [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"ce9e077303","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 54: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.09: Bc5 c3 d6 h3 O-O O-O a5 Re1 h6 Bb5
  - +0.17: a6 O-O Bc5 a4 O-O c3 d6 h3 Ba7 Re1
  - +0.24: h6 c3 Be7 O-O d6 a4 O-O Re1 Be6 Bxe6
  - +0.27: Be7 O-O d6 c3 h6 a4 O-O Re1 Be6 Bxe6
  - +0.36: d5 exd5 Nxd5 O-O Be7 Re1 f6 c3 Bg4 h3
- Fascia: 599928 partite; vince il Bianco 51.2%, patta 4.2%, vince il Nero 44.6%
- Mosse più giocate: Bc5 47.6%, h6 18.7%, d5 12.4%, Be7 8.0%, d6 5.9%
- Avversario: **Bc5** (47.6%, 285538 partite, solida) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere esce in c5 e da lì controlla la casa d4 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Alfiere in c5, a guardare dritto verso il centro [[f:1]][[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. Il nome della posizione è «Italian Game: Giuoco Pianissimo, Normal» [[f:4]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"75fe97079a","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 76: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: c3 O-O O-O d6 h3 h6 Nbd2 a5 Re1 Be6
  - +0.15: O-O d6 c3 O-O h3 a5 Re1 h6 Bb5 Ba7
  - +0.14: h3 a5 O-O d6 c3 h6 Nbd2 Ba7 Bb5 O-O
  - +0.14: Nc3 h6 O-O O-O a3 a6 Be3 d6 Bxc5 dxc5
- Fascia: 447377 partite; vince il Bianco 49.5%, patta 4.2%, vince il Nero 46.2%
- Mosse più giocate: O-O 21.2%, Bg5 16.5%, c3 16.2%, Nc3 12.4%, Ng5 11.9%
- La tua mossa: **c3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in c3 controlla la casa d4 [[f:1]]. Così l'alfiere in c5 non ha più libera la casa b4 [[f:2]].
  - Approfondita: Il pedone in c3 controlla d4 [[f:1]]. Lasciando c2, apre la linea della donna in d1 [[f:3]]. Intanto toglie all'alfiere in c5 la casa b4 [[f:2]]. È la prima scelta dell'analisi, ma [[l:P:e1g1]] è quasi allo stesso livello [[f:4]][[f:5]]. Dopo la mossa la posizione resta in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 91: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: a6 a4 d6 O-O h6 Re1 a5 Bb5 O-O h3
  - +0.16: O-O O-O d6 Re1 Bb6 h3 h6 Nbd2 a6 b4
  - +0.16: d6 O-O Bb6 Nbd2 h6 Re1 O-O h3 Ne7 a4
  - +0.23: a5 O-O d6 Re1 O-O h3 Ba7 Bb3 h6 Nbd2
  - +0.28: h6 b4 Bb6 a4 a6 O-O O-O Re1 d6 h3
- Fascia: 169121 partite; vince il Bianco 51.2%, patta 4.2%, vince il Nero 44.5%
- Mosse più giocate: O-O 30.7%, d6 28.9%, h6 18.9%, d5 7.7%, a6 5.0%
- Avversario: **O-O** (30.7%, 51955 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero arrocca corto: re in g8 e torre in f8 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il re finisce in g8, la torre in f8 [[f:1]]. L'analisi preferisce [[l:P:a7a6]], con una differenza minima [[f:3]][[f:4]]. La posizione resta in equilibrio [[f:2]]. Qui una possibile continuazione per il Bianco è [[l:Q:e1g1]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"migliore","uci":"e1g1"}

## Posizione 106: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.24: O-O d6 h3 a5 Re1 h6 Bb5 Ba7 a4 Bd7
  - +0.22: Nbd2 d5 exd5 Nxd5 Ne4 Be7 O-O Nb6 Bb3 Bf5
  - +0.17: a4 a5 O-O d6 Re1 Be6 Bxe6 fxe6 Be3 Bxe3
  - +0.12: Bg5 h6 Bh4 g5 Bg3 d6 O-O a5 Re1 Ba7
- Fascia: 52319 partite; vince il Bianco 52.0%, patta 4.2%, vince il Nero 43.7%
- Mosse più giocate: O-O 40.0%, b4 14.7%, Bg5 14.1%, a4 6.7%, Nbd2 6.2%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Anche il Bianco arrocca corto, con il re in g1 e la torre in f1 [[f:1]]. Le due parti sono in equilibrio [[f:2]].
  - Approfondita: Arrocco corto anche per il Bianco: re in g1, torre in f1 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. Anche [[l:P:b1d2]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d7d6]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1d2","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"migliore","uci":"d7d6"}

## Posizione 118: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.15: d6 Re1 a5 Nbd2 Ng4 Re2 Kh8 h3 f5 exf5
  - +0.16: d5 exd5 Nxd5 a4 a5 Re1 Bg4 Nbd2 Nb6 Bb5
  - +0.23: Bb6 Bg5 d6 Nbd2 Kh8 a4 a5 Ba2 h6 Bh4
  - +0.23: h6 b4 Bb6 a4 a6 Nbd2 d6 h3 Be6 Re1
  - +0.32: a5 d4 Bb6 dxe5 Ng4 Bf4 Qe8 Qd5 Ne7 Qd2
- Fascia: 39319 partite; vince il Bianco 52.9%, patta 4.2%, vince il Nero 42.9%
- Mosse più giocate: d6 38.4%, d5 21.1%, h6 16.1%, a6 11.1%, Na5 4.3%
- Avversario: **d6** (38.4%, 15085 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. E lasciando d7 si apre la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Ora il pedone in d6 lo difende dal cavallo in f3 [[f:1]]. La casa d7 si libera e l'alfiere in c8 ha la linea aperta [[f:2]]. L'analisi mette questa mossa al primo posto, con [[l:P:d7d5]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:f1e1]], che difende con la torre il pedone in e4 dal cavallo in f6 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"d7d5","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [7] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 130: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6

- FEN: `r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: Re1 Bb6 h3 a5 Nbd2 Be6 Bb5 Ne7 d4 c6
  - +0.11: h3 a5 Re1 h6 Bb5 Ba7 Nbd2 Ne7 d4 Ng6
  - +0.07: a4 a5 h3 h6 Nbd2 Be6 Re1 Ba7 Bb3 Qd7
- Fascia: 20569 partite; vince il Bianco 52.1%, patta 4.6%, vince il Nero 43.2%
- Mosse più giocate: h3 24.6%, b4 13.7%, Bg5 13.6%, Re1 11.7%, a4 10.4%
- La tua mossa: **Re1** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La torre in e1 difende il pedone in e4, attaccato dal cavallo in f6 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: La torre in e1 copre il pedone in e4 [[f:1]]. Il cavallo in f6 lo attacca, e adesso trova la torre a fare la guardia [[f:1]]. L'analisi la sceglie per prima, ma [[l:P:h2h3]] è quasi allo stesso livello [[f:3]][[f:4]]. La posizione resta in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c5b6]] [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"} [2] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"h2h3","distacco":"minimo","pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -","type":"migliore","uci":"c5b6"}

## Posizione 133: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6 7. Re1

- FEN: `r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.14: Bb6 h3 h6 Bb3 Be6 Bc2 Nh7 Nbd2 f5 a4
  - +0.15: h6 h3 a5 Bb5 Bb6 Nbd2 Be6 Nc4 Bc5 d4
  - +0.15: a5 h3 h6 Bb5 Bb6 Nbd2 Be6 Nc4 Bc5 d4
- Fascia: 3180 partite; vince il Bianco 49.7%, patta 4.9%, vince il Nero 45.4%
- Mosse più giocate: Bg4 36.3%, Be6 14.6%, Ng4 10.6%, a6 9.8%, h6 9.7%
- Avversario: **Bg4** (36.3%, 1153 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g4 e inchioda il cavallo in f3: dietro c'è la donna in d1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: L'alfiere nero si sviluppa in g4 [[f:3]]. Il cavallo in f3 è inchiodato, perché alle sue spalle si trova la donna [[f:1]]. Lasciando c8, apre anche la linea alla donna in d8 [[f:4]]. L'analisi preferisce [[l:P:c5b6]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:h2h3]], che interroga subito l'alfiere [[f:7]].
  - Fatti: [1] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -","type":"effetto","uci":"c8g4"} [2] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQR1K1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -","type":"effetto","uci":"c8g4"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -","type":"effetto","uci":"c8g4"} [5] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -","type":"migliore","uci":"c5b6"} [6] {"a":"c5b6","b":"c8g4","distacco":"piccolo","pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - -","secondo":false,"type":"confronto"} [7] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQR1K1 w - -","type":"migliore","uci":"h2h3"}

## Posizione 136: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6 7. Re1 Bg4

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQR1K1 w - -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.33: h3 Be6 Bxe6 fxe6 b4 Bb6 a4 a6 Be3 Bxe3
  - +0.27: a4 a5 h3 Be6 b3 Re8 Ng5 Bxc4 bxc4 Ne7
  - +0.25: Nbd2 a6 b4 Ba7 a4 Be6 Bxe6 fxe6 Nf1 h6
  - +0.21: a3 a5 h3 Be6 Bb5 Ba7 Be3 Bxe3 Rxe3 Re8
- Fascia: 1605 partite; vince il Bianco 50.9%, patta 3.9%, vince il Nero 45.2%
- Mosse più giocate: Nbd2 38.3%, h3 34.9%, Be3 8.4%, Bg5 6.7%, b4 3.7%
- La tua mossa: **h3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in h3 attacca l'alfiere in g4, che vale più del pedone [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in h3 lo attacca, e l'alfiere vale più di un pedone [[f:1]]. È la prima scelta dell'analisi, con [[l:P:a2a4]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:g4e6]], che mette l'alfiere al sicuro dal pedone [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQR1K1 w - -","type":"effetto","uci":"h2h3"} [2] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQR1K1 w - -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"a2a4","distacco":"minimo","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQR1K1 w - -","secondo":true,"type":"confronto"} [5] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQR1K1 b - -","type":"migliore","uci":"g4e6"} [6] {"kind":"mette-in-salvo","params":{"a":"e6","attaccante":"h3","con":"p","da":"g4","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQR1K1 b - -","type":"effetto","uci":"g4e6"}

## Posizione 138: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6 7. Re1 Bg4 8. h3

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQR1K1 b - -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.27: Be6 Bxe6 fxe6 b4 Bb6 a4 a6 Nbd2 Ba7 Nf1
  - +0.36: Bh5 Nbd2 a5 Nf1 h6 Ng3 Bg6 Bb5 Bb6 Be3
  - +0.44: Bxf3 Qxf3 a5 a4 Ne7 Nd2 Ng6 Nb3 Bb6 Bg5
- Fascia: 560 partite; vince il Bianco 52.7%, patta 4.5%, vince il Nero 42.9%
- Mosse più giocate: Bh5 73.4%, Bxf3 19.8%, Be6 4.5%, Bd7 0.9%, Bxh3 0.9%
- Avversario: **Bh5** (73.4%, 411 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere arretra in h5 e si toglie dall'attacco del pedone in h3 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: L'alfiere nero scappa in h5, fuori dalla portata del pedone in h3 [[f:1]]. L'analisi preferisce [[l:P:g4e6]], ma la differenza è minima [[f:3]][[f:4]]. Con questa scelta il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:b1d2]], con il cavallo bianco che esce in d2 [[f:5]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h5","attaccante":"h3","con":"p","da":"g4","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQR1K1 b - -","type":"effetto","uci":"g4h5"} [2] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQR1K1 b - -","type":"migliore","uci":"g4e6"} [4] {"a":"g4e6","b":"g4h5","distacco":"minimo","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQR1K1 b - -","secondo":true,"type":"confronto"} [5] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - -","type":"migliore","uci":"b1d2"}

## Posizione 140: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6 7. Re1 Bg4 8. h3 Bh5

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.46: Nbd2 a5 a4 h6 Nf1 Bg6 Ba2 Kh8 Ng3 Bh7
  - +0.43: a4 a5 Nbd2 h6 Nf1 Bg6 Ba2 Kh8 Ng3 Bh7
  - +0.34: Qe2 h6 a4 a5 Nbd2 Bg6 Nf1 Ne7 g4 Bh7
  - +0.28: Bb3 a5 Nbd2 Kh8 Nf1 a4 Bc2 d5 g4 Bg6
  - +0.28: a3 a5 Nbd2 h6 Ba2 Bg6 b4 axb4 axb4 Ba7
- Fascia: 727 partite; vince il Bianco 53.5%, patta 3.6%, vince il Nero 42.9%
- Mosse più giocate: Nbd2 43.5%, Be3 14.2%, Bg5 12.1%, g4 10.9%, b4 6.2%
- La tua mossa: **Nbd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo di b1 esce in d2 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: L'altro cavallo si sviluppa in d2 [[f:1]]. L'analisi lo mette al primo posto [[f:3]]. L'alternativa [[l:P:a2a4]] è quasi allo stesso livello [[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:a7a5]] [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - -","type":"effetto","uci":"b1d2"} [2] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - -","type":"migliore","uci":"b1d2"} [4] {"a":"b1d2","b":"a2a4","distacco":"minimo","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - -","secondo":true,"type":"confronto"} [5] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -","type":"migliore","uci":"a7a5"}

## Posizione 141: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6 7. Re1 Bg4 8. h3 Bh5 9. Nbd2

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.40: a5 Nf1 h6 Ng3 Bg6 Bb3 Ba7 a4 Ne7 d4
  - +0.60: h6 b4 Bb6 Nf1 a5 b5 Ne7 Ng3 Bg6 a4
  - +0.62: Bb6 Nf1 Na5 Bb5 h6 g4 Bg6 Ng3 Nc6 Kg2
  - +0.62: Na5 Bb5 a6 Ba4 Bb6 Nf1 Bxf3 Qxf3 Nd7 b4
  - +0.64: a6 Nf1 h6 g4 Bg6 Ng3 Bb6 Bb3 Kh8 Kg2
- Fascia: 856 partite; vince il Bianco 56.3%, patta 4.3%, vince il Nero 39.4%
- Mosse più giocate: a6 27.5%, Re8 12.4%, h6 12.4%, d5 11.1%, Na5 11.0%
- Avversario: **a6** (27.5%, 235 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in a6 controlla la casa b5, dove l'alfiere in c4 non può andare tranquillo [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Da a6 il pedone tiene d'occhio b5, una delle case dell'alfiere in c4 [[f:1]]. L'analisi preferisce [[l:P:a7a5]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:d2f1]], con il cavallo bianco in f1 [[f:5]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"a6","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -","type":"effetto","uci":"a7a6"} [2] {"pos":"r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -","type":"migliore","uci":"a7a5"} [4] {"a":"a7a5","b":"a7a6","distacco":"piccolo","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -","secondo":false,"type":"confronto"} [5] {"pos":"r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 w - -","type":"migliore","uci":"d2f1"}

## Posizione 142: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6 7. Re1 Bg4 8. h3 Bh5 9. Nbd2 a6

- FEN: `r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 w - -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.73: Nf1 h6 a4 Bg6 a5 Kh8 Qe2 Ba7 Bb3 Ne7
  - +0.72: Bb3 h6 Nf1 Bg6 a4 Ba7 a5 Kh8 Qe2 Bh7
  - +0.70: a4 h6 Nf1 Bg6 a5 Kh8 b4 Ba7 Be3 Bxe3
  - +0.65: a3 h6 Ba2 Kh8 Nf1 Bg6 Ng3 Bb6 Nh4 Ng8
  - +0.59: b4 Ba7 a4 Kh8 Ba2 h6 Qe2 Bg6 Nf1 Qd7
- Fascia: 317 partite; vince il Bianco 52.7%, patta 3.8%, vince il Nero 43.5%
- Mosse più giocate: Nf1 45.7%, a4 16.7%, Bb3 15.1%, a3 7.3%, b4 5.7%
- La tua mossa: **Nf1** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Lasciando d2, il cavallo libera la linea dell'alfiere in c1 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La casa d2 si libera e l'alfiere in c1 ha di nuovo la strada aperta [[f:1]]. L'analisi la mette al primo posto [[f:3]]. Anche [[l:P:c4b3]] è quasi allo stesso livello [[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:h7h6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 w - -","type":"effetto","uci":"d2f1"} [2] {"pos":"r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/R1BQRNK1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 w - -","type":"migliore","uci":"d2f1"} [4] {"a":"d2f1","b":"c4b3","distacco":"minimo","pos":"r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 w - -","secondo":true,"type":"confronto"} [5] {"pos":"r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/R1BQRNK1 b - -","type":"migliore","uci":"h7h6"}

## Posizione 143: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O d6 7. Re1 Bg4 8. h3 Bh5 9. Nbd2 a6 10. Nf1

- FEN: `r2q1rk1/1pp2ppp/p1np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/R1BQRNK1 b - -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.65: h6 g4 Bg6 Ng3 Kh8 Bb3 a5 a4 Ra6 Kg2
  - +0.71: Bxf3 Qxf3 Nd7 b4 Ba7 a4 Qf6 Qxf6 Nxf6 a5
  - +0.72: Ba7 Ng3 h6 Nxh5 Nxh5 d4 Nf6 Bb3 Qd7 a3
  - +0.75: Kh8 Ng3 Bxf3 Qxf3 Ng8 b4 Ba7 a4 Nce7 Bb3
  - +0.76: Bb6 Ng3 h6 Nxh5 Nxh5 a4 Nf6 g3 Qd7 Kg2
- Fascia: 145 partite; vince il Bianco 55.2%, patta 4.8%, vince il Nero 40.0%
- Mosse più giocate: b5 63.4%, Na5 10.3%, h6 8.3%, Ne7 2.8%, d5 2.8%
- Fine della linea: copertura
