# Scheda dei fatti (ridotta: linea principale ed errori utili): Italian Game (Bianco, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w4-italian-game` (altra), albero `w4-italian-game`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -12 cp, popolarità 17.7%, posizioni da imparare 161, copertura alla mossa 5 60.1%, S 0.16, T 0.05
- Pro: Scelta più comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 18%, contro una del 12% per «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"w4-italian-game","type":"metrica","value":0.17718150729023743} [2] {"metric":"popularity","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1161278815335242}
- Pro: Più prevedibile: il 60% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 43% di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w4-italian-game","type":"metrica","value":0.6011256585904777} [2] {"metric":"coverage5","treeId":"w4-queen-s-gambit","type":"metrica","value":0.42837134056941395}
- Contro: Più da studiare: le posizioni da imparare sono 161, contro 115 di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"w4-italian-game","type":"metrica","value":161} [2] {"metric":"theoryLoad","treeId":"w4-queen-s-gambit","type":"metrica","value":115}
- Contro: Meno occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 5%, contro una del 14% per «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w4-italian-game","type":"metrica","value":0.054404877565257775} [2] {"metric":"T","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1354814281344393}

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
- `explorer-l4`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:01.409Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l4`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:01.409Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 33023871 partite; vince il Bianco 49.0%, patta 5.8%, vince il Nero 45.2%
- Mosse più giocate: e4 60.8%, d4 27.1%, c4 3.9%, Nf3 3.3%, f4 1.2%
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
- Fascia: 20090384 partite; vince il Bianco 48.6%, patta 5.6%, vince il Nero 45.7%
- Mosse più giocate: e5 34.8%, c5 24.5%, e6 11.3%, c6 10.8%, d5 7.3%
- Avversario: **e5** (34.8%, 6989596 partite, solida) — DA SPIEGARE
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
- Fascia: 6983745 partite; vince il Bianco 50.2%, patta 5.3%, vince il Nero 44.5%
- Mosse più giocate: Nf3 68.5%, Bc4 8.9%, f4 8.5%, Nc3 5.8%, d4 5.2%
- La tua mossa: **Nf3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 8: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 4785156 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Nc6 70.5%, d6 12.9%, Nf6 9.8%, d5 3.0%, Bc5 1.3%
- Avversario: **Nc6** (70.5%, 3373645 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Intanto il Nero fa uscire un pezzo e controlla la casa d4 [[f:2]][[f:3]].
  - Approfondita: È la mossa che fa due cose: protegge e5 e mette in gioco il cavallo [[f:1]][[f:2]]. Da c6 il cavallo controlla anche la casa d4 [[f:3]]. La risposta più comune del Bianco è [[l:Q:f1c4]] [[f:4]]. Si vedono anche [[l:Q:b1c3]], [[l:Q:d2d4]] e [[l:Q:f1b5]] [[f:5]][[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":9.54201736700008,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [6] {"level":3,"percent":20.4202691770404,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":19.493850892954438,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 14: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 3422841 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Bc4 42.5%, Bb5 24.9%, d4 20.8%, Nc3 6.0%, c3 4.0%
- La tua mossa: **Bc4** (regola: identita) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco esce in c4, controlla la casa d5 e spiana la strada all'arrocco [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove guarda la casa d5 [[f:1]][[f:2]]. Tra il re e la torre non restano pezzi e l'arrocco corto è più vicino [[f:3]]. Il repertorio risponde con [[l:Q:g8f6]]: il cavallo attacca il pedone in e4, che non ha difensori [[f:4]]. È anche la scelta più frequente in questa posizione [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"level":2,"percent":36.779757082116674,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}

## Posizione 26: 1. e4 e5 2. Nf3 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: Nf6 d3 Bc5 O-O d6 c3 a5 Re1 O-O h3
  - +0.10: Bc5 d3 Nf6 O-O d6 Re1 O-O c3 a5 Bb3
  - +0.35: Be7 d4 exd4 Nxd4 Nf6 Nc3 d6 O-O O-O Re1
  - +0.39: d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1
- Fascia: 1532938 partite; vince il Bianco 49.2%, patta 5.2%, vince il Nero 45.6%
- Mosse più giocate: Bc5 37.4%, Nf6 32.8%, h6 9.0%, Be7 6.4%, f5 4.9%
- Avversario: **Bc5** (37.4%, 573656 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Giuoco Piano» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Giuoco Piano» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:f8c5]] si gioca nel 26,4% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 27% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:9]], che controlla la casa d4 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"openingId":"f48666bf57","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8c5","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":26.431629827723896,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"level":1,"percent":26.978756836425205,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [10] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"}
- Avversario: **f5** (4.9%, 75115 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Giocare [[l:P:f7f5]] è un errore [[f:1]]. Il pedone in f5 è indifeso [[f:2]]. Dopo [[l:P:f7f5]] il Bianco ha un vantaggio chiaro [[f:6]].
  - Approfondita: Giocare [[l:P:f7f5]] è un errore [[f:1]]. Il pedone in f5 è indifeso [[f:2]]. La risposta migliore è [[l:Q:d2d4]] [[f:3]], che sfida il pedone in e5 [[f:4]] e occupa la casa d4 al centro [[f:5]]. Dopo [[l:P:f7f5]] il Bianco ha un vantaggio chiaro [[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f7f5]] si vede nel 4,9% delle partite [[f:7]].
  - Fatti: [1] {"minCp":113,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f7f5"} [2] {"kind":"indifeso","params":{"casa":"f5"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [4] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [6] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [7] {"level":4,"percent":4.9000677131103805,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f7f5"}

## Posizione 38: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4 Bb6
  - +0.20: O-O Nf6 d3 O-O c3 d6 h3 a5 Re1 h6
  - +0.20: h3 Nf6 d3 h6 Nc3 a6 a4 d6 Be3 O-O
  - +0.20: d3 Nf6 c3 d6 O-O O-O h3 h6 Re1 a5
  - +0.18: Nc3 Nf6 d3 h6 O-O O-O h3 a6 a4 d6
- Fascia: 586666 partite; vince il Bianco 49.0%, patta 5.3%, vince il Nero 45.7%
- Mosse più giocate: c3 38.9%, O-O 23.4%, d3 14.1%, b4 8.8%, Nc3 8.3%
- La tua mossa: **c3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Il pedone in c3 controlla la casa b4: se l'alfiere in c5 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Italiana Classica» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:c2c3]] compare nel 13,1% delle partite tra giocatori sotto i 1000 [[f:8]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:g8f6]], compare nel 64,7% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"openingId":"cc80bf0807","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [7] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":13.114364714910412,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c2c3"} [9] {"level":1,"percent":64.73596442468038,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 42: 1. e4 e5 2. Nf3 Nc6 3. Bc4 f5

- FEN: `r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.20: d4 exd4 e5 d5 exd6 Qxd6 O-O Be7 c3 Be6
  - +0.89: d3 Nf6 O-O Bc5 Nc3 d6 Ng5 Qe7 Nd5 Nxd5
  - 0.00: exf5 e4 Nd4 Nf6 Nxc6 bxc6 d3 d5 Bb3 Bxf5
  - 0.00: Bxg8 Rxg8 d4 exd4 Nxd4 d5 exd5 Qxd5 Qh5+ g6
  - -1.54: b4 fxe4 b5 exf3 Qxf3 Nf6 bxc6 bxc6 Qg3 d5
- Fascia: 75420 partite; vince il Bianco 47.0%, patta 4.0%, vince il Nero 49.0%
- Mosse più giocate: d3 40.9%, exf5 24.2%, d4 22.2%, Nc3 5.4%, Bxg8 4.4%
- La tua mossa: **d4** (regola: punizione) (contesto)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Il pedone in d4 controlla la casa c5: se l'alfiere in f8 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d2d3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:d2d4]] si vede nel 22,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f5e4]], che compare nel 59,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e5d4]] [[f:9]], che prende il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"d2d3","distacco":"piccolo","pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":22.24476266242376,"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":59.63951228132179,"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f5e4"} [9] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [10] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"}

## Posizione 71: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.09: Nf6 d3 O-O O-O d6 Re1 a5 h3 h6 Bb3
  - +0.35: d6 d4 exd4 cxd4 Bb6 O-O Nf6 d5 Ne5 Nxe5
  - +0.35: Bb6 d4 exd4 cxd4 d6 O-O Nf6 h3 Nxe4 Re1
  - +0.67: Qe7 b4 Bb6 a4 a6 O-O Nf6 d4 O-O d5
  - +0.68: Qf6 d4 exd4 e5 Qg6 cxd4 d5 Bd3 Qxg2 Rg1
- Fascia: 233767 partite; vince il Bianco 50.3%, patta 5.4%, vince il Nero 44.4%
- Mosse più giocate: Nf6 58.2%, d6 26.6%, h6 3.7%, Qf6 3.1%, Bb6 2.2%
- Avversario: **Nf6** (58.2%, 136021 partite, solida) — DA SPIEGARE
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Italiana Classica» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:7]][[f:8]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 64,7% delle partite [[f:9]]. Aspettati soprattutto [[l:Q:d2d4]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 67,8% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"openingId":"4514cc3a7d","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"nome"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [8] {"a":"g8f6","b":"d7d6","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":1,"percent":64.73596442468038,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"level":1,"percent":67.79892030573521,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"}

## Posizione 104: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: d3 a5 O-O d6 Re1 O-O h3 h6 Bb5 Ba7
  - +0.20: d4 exd4 e5 d5 Bb5 Ne4 cxd4 Bb6 Nc3 O-O
  - 0.00: b4 Be7 d3 d5 exd5 Nxd5 O-O a6 Re1 O-O
  - -0.10: Qe2 O-O d3 h6 b4 Be7 O-O a6 Bb3 d5
  - -0.25: Qc2 O-O d3 d5 exd5 Nxd5 Nbd2 Nb6 Bb3 Na5
- Fascia: 140075 partite; vince il Bianco 49.7%, patta 5.6%, vince il Nero 44.7%
- Mosse più giocate: d4 53.0%, d3 35.0%, O-O 7.0%, b4 2.7%, Ng5 0.6%
- La tua mossa: **d3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:d2d3]] si vede nel 14,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 36,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"d22ead92b9","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [6] {"a":"d2d3","b":"d2d4","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":14.2925864557165,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [8] {"level":1,"percent":36.57312925170068,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 146: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: a6 a4 d6 O-O h6 Re1 a5 Bb5 O-O h3
  - +0.16: O-O O-O d6 Re1 Bb6 h3 h6 Nbd2 a6 b4
  - +0.16: d6 O-O Bb6 Nbd2 h6 Re1 O-O h3 Ne7 a4
  - +0.23: a5 O-O d6 Re1 O-O h3 Ba7 Bb3 h6 Nbd2
  - +0.28: h6 b4 Bb6 a4 a6 O-O O-O Re1 d6 h3
- Fascia: 96596 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: d6 40.2%, O-O 22.5%, h6 19.8%, a6 6.4%, d5 4.6%
- Avversario: **d6** (40.2%, 38796 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:a7a6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. La mossa [[l:P:d7d6]] compare nel 28,9% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:h2h3]]: la trovi nel 22,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e1g1]] [[f:9]], che arrocca [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"aa15c2e561","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":28.942000106432676,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":22.559417083126693,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"h2h3"} [9] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [10] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 188: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6

- FEN: `r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.18: O-O O-O Re1 a5 Bg5 h6 Bh4 Ba7 Na3 g5
  - +0.17: h3 a5 O-O O-O Re1 h6 Bb5 Ba7 Nbd2 Nh7
  - +0.15: Nbd2 a5 h3 O-O O-O h6 Bb5 Nh7 Re1 Ba7
  - +0.04: a4 a5
  - +0.02: a3 h6 O-O O-O h3 a5 Re1 Ba7 a4 Be6
- Fascia: 41014 partite; vince il Bianco 48.2%, patta 5.7%, vince il Nero 46.1%
- Mosse più giocate: O-O 25.8%, h3 23.5%, b4 11.1%, Bb3 9.9%, a4 9.8%
- La tua mossa: **O-O** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e1g1]] si gioca nel 22,5% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c8g4]], che compare nel 36,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a7a5]] [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"openingId":"21a32ceaa9","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"nome"} [3] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"h2h3","distacco":"minimo","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":22.504101018578567,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [7] {"level":3,"percent":36.57282935315514,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"a7a5"}

## Posizione 218: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O

- FEN: `r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: a5 Re1 O-O h3 h6 Bb5 Ba7 Nbd2 Ne7 d4
  - +0.14: O-O Re1 a5 h3 h6 Bb3 Be6 Ba4 Ba7 d4
  - +0.26: h6 b4 Bb6 Nbd2 O-O Re1 Ne7 Bb3 c6 a4
- Fascia: 22195 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: Bg4 27.4%, h6 20.5%, O-O 19.1%, a6 12.6%, Be6 6.6%
- Avversario: **Bg4** (27.4%, 6079 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:a7a5]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8g4]] compare nel 27,4% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1d2]]: la trovi nel 28,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:9]], che attacca l'alfiere in g4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [4] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"a7a5"} [6] {"a":"a7a5","b":"c8g4","distacco":"piccolo","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":27.38905158819554,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"level":4,"percent":28.70954182429592,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1d2"} [9] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"h2h3"} [10] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"h2h3"}

## Posizione 248: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.41: h3 Be6 Bxe6 fxe6 b4 Bb6 Nbd2 a6 a4 O-O
  - +0.30: a4 a6 h3 Be6 Bxe6 fxe6 b4 Ba7 Be3 Bxe3
  - +0.29: Nbd2 a5 h3 Be6 Re1 O-O Bb5 Qb8 Nf1 Qa7
  - +0.24: Re1 O-O h3 Be6 Bxe6 fxe6 b4 Bb6 a4 a6
- Fascia: 7137 partite; vince il Bianco 51.4%, patta 4.8%, vince il Nero 43.8%
- Mosse più giocate: Nbd2 28.7%, h3 28.2%, Bg5 8.9%, Be3 7.9%, a4 7.5%
- La tua mossa: **h3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a4]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h2h3]] si gioca nel 28,2% dei casi [[f:5]]. Aspettati [[l:Q:g4h5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'80,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"h2h3"} [2] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"a2a4","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":28.205128205128204,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"h2h3"} [6] {"level":4,"percent":80.60666335156638,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g4h5"} [7] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"migliore","uci":"g4h5"}

## Posizione 262: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.32: Bh5 Nbd2 a6 a4 Ba7 b4 O-O Re1 Kh8 Ra2
  - +0.35: Be6 Bxe6 fxe6 b4 Bb6 a4 a6 Nbd2 O-O Ba3
  - +0.52: Bc8 b4 Bb6 a4 a6 Nbd2 O-O Re1 h6 Bb3
  - +0.60: Bxf3 Qxf3 a5 a4 O-O Bg5 h6 Bh4 g5 Bg3
  - +0.71: Bd7 d4 Bb6 Re1 O-O a4 a6 Be3 h6 Nbd2
- Fascia: 2011 partite; vince il Bianco 51.3%, patta 5.3%, vince il Nero 43.4%
- Mosse più giocate: Bh5 80.6%, Bxf3 6.0%, Be6 5.6%, h5 5.2%, Bd7 2.3%
- Avversario: **Bh5** (80.6%, 1621 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in h3: in h5 è al sicuro, e da lì difende il pedone in f7, che l'alfiere in c4 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in h3: in h5 è al sicuro, e da lì difende il pedone in f7, che l'alfiere in c4 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g4e6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g4h5]] compare nell'80,6% delle partite [[f:6]]. Aspettati [[l:Q:b1d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 30,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h5","attaccante":"h3","con":"p","da":"g4","pezzo":"b"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"effetto","uci":"g4h5"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"f7","chi":"b","con":"b","da":"h5","pezzo":"p","stato":"attaccato"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"effetto","uci":"g4h5"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"migliore","uci":"g4h5"} [5] {"a":"g4h5","b":"g4e6","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":80.60666335156638,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g4h5"} [7] {"level":4,"percent":30.148823811809887,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1d2"} [8] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"migliore","uci":"b1d2"}

## Posizione 276: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.71: Nbd2 a6 a4 Ba7 a5 Qc8 Qb3 O-O Re1 Ne7
  - +0.67: Re1 a6 a4 Ba7 Nbd2 g5 d4 Rg8 Nf1 g4
  - +0.51: b4 Bb6 Nbd2 Qe7 Bb3 a5 b5 Nd8 Nc4 Nd7
  - +0.49: a4 a5 Nbd2 h6 Re1 O-O Nf1 Bg6 Ba2 Bb6
  - +0.37: Qe2 a5 a4 h6 Be3 Bxe3 fxe3 Ne7 Nbd2 c6
- Fascia: 2083 partite; vince il Bianco 50.2%, patta 5.6%, vince il Nero 44.2%
- Mosse più giocate: Nbd2 30.1%, Bg5 16.1%, Re1 15.2%, Be3 14.5%, b4 7.4%
- La tua mossa: **Nbd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e1]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1d2]] compare nel 30,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 40,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a7a5]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"effetto","uci":"b1d2"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"effetto","uci":"b1d2"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"f1e1","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":30.148823811809887,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"level":4,"percent":40.316205533596836,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","type":"migliore","uci":"a7a5"}

## Posizione 286: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.34: a5 Re1 h6 Nf1 O-O Ng3 Bg6 Bb3 Ba7 a4
  - +0.37: a6 b4 Ba7 a4 O-O Re1 Kh8 Ra3 Ne7 Nf1
  - +0.42: O-O b4 Bb6 a4 a5 b5 Nb8 g4 Bg6 Bb3
  - +0.51: Bb6 Re1 g5 a4 g4 hxg4 Bxg4 d4 a5 Bb5
  - +0.53: h6 b4 Bb6 Re1 a5 b5 Nb8 Nf1 Nbd7 Ng3
- Fascia: 759 partite; vince il Bianco 52.3%, patta 5.3%, vince il Nero 42.4%
- Mosse più giocate: O-O 40.3%, Qd7 20.9%, h6 15.3%, a6 9.9%, Qe7 3.0%
- Avversario: **O-O** (40.3%, 306 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:a7a5]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 40,3% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:f1e1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 67% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b2b4]] [[f:7]], che attacca l'alfiere in c5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","type":"migliore","uci":"a7a5"} [4] {"a":"a7a5","b":"e8g8","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":40.316205533596836,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":66.96774193548387,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"f1e1"} [7] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"b2b4"} [8] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"}

## Posizione 296: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.49: b4 Bb6 Re1 Ne7 Nf1 a5 b5 c6 bxc6 bxc6
  - +0.46: Re1 a5 Nf1 h6 Ng3 Bg6 Bb3 Bb6 Be3 Bxe3
  - +0.38: a4 a5 Re1 h6 Nf1 Bg6 Nh4 Bh7 Ng3 Kh8
  - +0.38: a3 Ne7 Re1 Ng6 d4 Bb6 a4 c6 g4 Nxg4
  - +0.30: g4 Bg6 Nh4 Nxe4 Nxg6 Nxd2 Nxf8 Nxf1 Nxh7 Kxh7
- Fascia: 775 partite; vince il Bianco 53.3%, patta 6.5%, vince il Nero 40.3%
- Mosse più giocate: Re1 67.0%, b4 9.3%, a4 8.8%, Bb3 3.7%, g4 3.5%
- La tua mossa: **b4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in b4 attacca l'alfiere in c5, che vale più del pedone [[f:1]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in b4 attacca l'alfiere in c5, che vale più del pedone [[f:1]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Ora il cavallo in c6 non ha più libera la casa a5, controllata dal pedone in b4 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f1e1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b2b4]] si vede nel 9,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5b6]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"} [3] {"kind":"controlla-casa","params":{"casa":"a5","chi":"c6","da":"b4","pezzo":"n"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"} [4] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"b2b4"} [6] {"a":"b2b4","b":"f1e1","distacco":"minimo","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":9.290322580645162,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"frequenza","uci":"b2b4"} [8] {"level":4,"percent":100,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c5b6"} [9] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","type":"migliore","uci":"c5b6"}

## Posizione 302: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O 9. b4

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.39: Bb6 a4 a5 b5 Ne7 g4 Nxg4 hxg4 Bxg4 Kh1
  - +0.93: Bxf3 Qxf3 Bb6 a4 a6 Bb3 Ba7 Nc4 Nd7 a5
  - +2.50: Nxb4 cxb4 Bxb4 Rb1 a5 a3 Bxd2 Bxd2 c6 Ba2
  - +3.07: Bxb4 cxb4 a6 a3 b5 Ba2 a5 Qc2 Qd7 bxa5
  - +3.16: d5 exd5 Nxd5 bxc5 Nxc3 Qe1 Re8 Ne4 Nd5 Qd1
- Fascia: 72 partite; vince il Bianco 48.6%, patta 5.6%, vince il Nero 45.8%
- Mosse più giocate: Bb6 100.0%
- Avversario: **Bb6** (100.0%, 72 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere era sotto il tiro del pedone in b4: in b6 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del pedone in b4: in b6 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:h5f3]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c5b6]] compare nel 100% delle partite [[f:5]]. Aspettati [[l:Q:a2a4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 53,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"b4","con":"p","da":"c5","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","type":"effetto","uci":"c5b6"} [2] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","type":"migliore","uci":"c5b6"} [4] {"a":"c5b6","b":"h5f3","distacco":"sensibile","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":100,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c5b6"} [6] {"level":4,"percent":53.84615384615385,"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"a2a4"} [7] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 308: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O 9. b4 Bb6

- FEN: `r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.38: a4 a5 g4 Bg6 b5 Nb8 Ba2 Nbd7 Nc4 Ba7
  - +0.30: Re1 Re8 Bb3 a5 b5 Nb8 a4 Nbd7 Nc4 Ba7
  - +0.26: g4 Bg6 a4 a6 a5 Ba7 Re1 d5 Bb3 Qd7
  - +0.24: Bb3 d5 g4 Bg6 a4 a6 Qe2 Re8 Kg2 h6
  - +0.08: Qc2 a5 b5 Ne7 a4 Ng6 Nh2 Nf4 Ndf3 Ne6
- Fascia: 117 partite; vince il Bianco 51.3%, patta 6.0%, vince il Nero 42.7%
- Mosse più giocate: a4 53.8%, Re1 17.9%, Qb3 6.0%, Bb3 5.1%, Qc2 4.3%
- La tua mossa: **a4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]].
  - Approfondita: Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1e1]], che però è quasi allo stesso livello [[f:2]][[f:3]]. [[l:P:a2a4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 53,8% delle partite [[f:4]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 52,4% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:a7a5]] [[f:6]].
  - Fatti: [1] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"f1e1","distacco":"minimo","pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":53.84615384615385,"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":52.38095238095239,"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -","type":"migliore","uci":"a7a5"}

## Posizione 315: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O 9. b4 Bb6 10. a4

- FEN: `r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.52: a5 g4 Bg6 b5 Ne7 Bb3 Bc5 Nc4 c6 Re1
  - +0.57: a6 Re1 Qd7 Bb3 a5 b5 Nd8 Nc4 Bc5 Ne3
  - +0.94: Bxf3 Qxf3 a6 a5 Ba7 Rd1 Nd7 Bb3 Qf6 Qxf6
  - +1.89: d5 exd5 Nxd5 Qb3 Nf4 a5 a6 axb6 cxb6 b5
  - +2.98: Nxb4 cxb4 a5 b5 c6 bxc6 bxc6 Qc2 d5 Ba2
- Fascia: 63 partite; vince il Bianco 52.4%, patta 7.9%, vince il Nero 39.7%
- Mosse più giocate: a6 52.4%, a5 47.6%
- Fine della linea: copertura
