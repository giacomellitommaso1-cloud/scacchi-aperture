# Scheda dei fatti (ridotta: linea principale ed errori utili): King's Pawn Game (Nero, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b4-king-s-pawn-game-e2e4` (classica-tattica), albero `b4-king-s-pawn-game-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -1 cp, popolarità 34.8%, posizioni da imparare 108, copertura alla mossa 5 31.1%, S 0.10, T 0.03
- Pro: Scelta più comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 35%, contro una del 24% per «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":0.34790753626212423} [2] {"metric":"popularity","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":0.24473678551888306}
- Pro: Più prevedibile: il 31% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 25% di «Difesa Siciliana» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":0.31122272475530216} [2] {"metric":"coverage5","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":0.2540176025081855}
- Contro: Più da studiare: le posizioni da imparare sono 108, contro 87 di «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":108} [2] {"metric":"theoryLoad","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":87}

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 7%, e5d4 7%
- Arrocco corto o lungo a 12 semimosse dalla chiave, sui rami con reach >= 5% che ci arrivano (reach totale 0.162207): Bianco 100%, Nero 44%
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nf3 99%, Nero Nc6 79%, Nero Nf6 58%, Bianco Bb5 52%, Bianco Ba4 34%, Nero Be7 19%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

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
- Avversario: **e4** (60.8%, 20090383 partite, solida) — DA SPIEGARE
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
- La tua mossa: **e5** (regola: identita) — DA SPIEGARE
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
- Avversario: **Nf3** (68.5%, 4786865 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 3: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 4785156 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Nc6 70.5%, d6 12.9%, Nf6 9.8%, d5 3.0%, Bc5 1.3%
- La tua mossa: **Nc6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Intanto il Nero fa uscire un pezzo e controlla la casa d4 [[f:2]][[f:3]].
  - Approfondita: È la mossa che fa due cose: protegge e5 e mette in gioco il cavallo [[f:1]][[f:2]]. Da c6 il cavallo controlla anche la casa d4 [[f:3]]. La risposta più comune del Bianco è [[l:Q:f1c4]] [[f:4]]. Si vedono anche [[l:Q:b1c3]], [[l:Q:d2d4]] e [[l:Q:f1b5]] [[f:5]][[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":9.54201736700008,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [6] {"level":3,"percent":20.4202691770404,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":19.493850892954438,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 7: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 3422841 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Bc4 42.5%, Bb5 24.9%, d4 20.8%, Nc3 6.0%, c3 4.0%
- Avversario: **Bc4** (42.5%, 1454394 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco esce in c4, controlla la casa d5 e spiana la strada all'arrocco [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove guarda la casa d5 [[f:1]][[f:2]]. Tra il re e la torre non restano pezzi e l'arrocco corto è più vicino [[f:3]]. Il repertorio risponde con [[l:Q:g8f6]]: il cavallo attacca il pedone in e4, che non ha difensori [[f:4]]. È anche la scelta più frequente in questa posizione [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"level":2,"percent":36.779757082116674,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}

## Posizione 11: 1. e4 e5 2. Nf3 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: Nf6 d3 Bc5 O-O d6 c3 a5 Re1 O-O h3
  - +0.10: Bc5 d3 Nf6 O-O d6 Re1 O-O c3 a5 Bb3
  - +0.35: Be7 d4 exd4 Nxd4 Nf6 Nc3 d6 O-O O-O Re1
  - +0.39: d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1
- Fascia: 1532938 partite; vince il Bianco 49.2%, patta 5.2%, vince il Nero 45.6%
- Mosse più giocate: Bc5 37.4%, Nf6 32.8%, h6 9.0%, Be7 6.4%, f5 4.9%
- La tua mossa: **Nf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Contrattacco: il cavallo in f6 punta subito il pedone in e4, che nessun pezzo protegge [[f:1]]. E mentre lo fa, si sviluppa e guarda d5 [[f:2]][[f:3]].
  - Approfondita: Invece di aspettare, il Nero risponde colpo su colpo: il cavallo attacca e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche la casa d5 [[f:2]][[f:3]]. Il Bianco ha tre strade frequenti: [[l:Q:f3g5]], che punta f7 [[f:4]]. Poi [[l:Q:d2d3]], che protegge e4 con un pedone [[f:5]][[f:6]]. Infine [[l:Q:b1c3]], che fa uscire l'altro cavallo [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:f3g5]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:d7d5]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [5] {"level":2,"percent":26.94721024775068,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [7] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 26: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.10: d3 Bc5 O-O O-O Nc3 h6 h3 d6 Na4 Bb6
  - 0.00: d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6
  - 0.00: Qe2 Bc5 d3 O-O O-O Na5 Nxe5 d5 exd5 Re8
  - 0.00: Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5
  - 0.00: Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O O-O
- Fascia: 539667 partite; vince il Bianco 48.2%, patta 5.0%, vince il Nero 46.7%
- Mosse più giocate: d3 38.4%, Ng5 26.3%, Nc3 11.7%, O-O 11.1%, d4 9.9%
- Avversario: **d3** (38.4%, 207066 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco, con il pedone in d3, difende il pedone in e4 attaccato dal cavallo in f6 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 [[f:2]].
  - Approfondita: Una mossa tranquilla e utile: il pedone in e4 era attaccato dal cavallo in f6, e ora è difeso [[f:1]]. La casa d2 si libera, con più spazio per l'alfiere in c1 [[f:2]]. La tua risposta è [[l:Q:f8c5]], che porta fuori l'alfiere [[f:4]]. La posizione ha un nome lungo, «Italian Game: Two Knights Defense, Modern Bishop's Opening» [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"ce9e077303","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 41: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.09: Bc5 c3 d6 h3 O-O O-O a5 Re1 h6 Bb5
  - +0.17: a6 O-O Bc5 a4 O-O c3 d6 h3 Ba7 Re1
  - +0.24: h6 c3 Be7 O-O d6 a4 O-O Re1 Be6 Bxe6
  - +0.27: Be7 O-O d6 c3 h6 a4 O-O Re1 Be6 Bxe6
  - +0.36: d5 exd5 Nxd5 O-O Be7 Re1 f6 c3 Bg4 h3
- Fascia: 213162 partite; vince il Bianco 48.6%, patta 5.5%, vince il Nero 45.9%
- Mosse più giocate: Bc5 53.3%, Be7 17.0%, h6 15.6%, d5 7.5%, d6 4.0%
- La tua mossa: **Bc5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere esce in c5 e da lì controlla la casa d4 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Alfiere in c5, a guardare dritto verso il centro [[f:1]][[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. Il nome della posizione è «Italian Game: Giuoco Pianissimo, Normal» [[f:4]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"75fe97079a","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 60: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: c3 O-O O-O d6 h3 h6 Nbd2 a5 Re1 Be6
  - +0.15: O-O d6 c3 O-O h3 a5 Re1 h6 Bb5 Ba7
  - +0.14: h3 a5 O-O d6 c3 h6 Nbd2 Ba7 Bb5 O-O
  - +0.14: Nc3 h6 O-O O-O a3 a6 Be3 d6 Bxc5 dxc5
- Fascia: 153179 partite; vince il Bianco 47.4%, patta 5.5%, vince il Nero 47.1%
- Mosse più giocate: c3 29.8%, O-O 27.3%, Nc3 11.6%, Bg5 11.1%, h3 7.8%
- Avversario: **c3** (29.8%, 45685 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in c3 controlla la casa d4 [[f:1]]. Così l'alfiere in c5 non ha più libera la casa b4 [[f:2]].
  - Approfondita: Il pedone in c3 controlla d4 [[f:1]]. Lasciando c2, apre la linea della donna in d1 [[f:3]]. Intanto toglie all'alfiere in c5 la casa b4 [[f:2]]. È la prima scelta dell'analisi, ma [[l:P:e1g1]] è quasi allo stesso livello [[f:4]][[f:5]]. Dopo la mossa la posizione resta in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 79: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: a6 a4 d6 O-O h6 Re1 a5 Bb5 O-O h3
  - +0.16: O-O O-O d6 Re1 Bb6 h3 h6 Nbd2 a6 b4
  - +0.16: d6 O-O Bb6 Nbd2 h6 Re1 O-O h3 Ne7 a4
  - +0.23: a5 O-O d6 Re1 O-O h3 Ba7 Bb3 h6 Nbd2
  - +0.28: h6 b4 Bb6 a4 a6 O-O O-O Re1 d6 h3
- Fascia: 96596 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: d6 40.2%, O-O 22.5%, h6 19.8%, a6 6.4%, d5 4.6%
- La tua mossa: **a6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Ora l'alfiere in c4 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora l'alfiere in c4 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:a7a6]] si vede nel 5% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e1g1]], che compare nel 21,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b2b4]] [[f:7]], che attacca l'alfiere in c5 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"a6","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":5.024804725610657,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":3,"percent":21.531619481505587,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2b4"} [8] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2b4"}

## Posizione 100: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6

- FEN: `r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.16: b4 Ba7 Nbd2 O-O O-O d6 a4 h6 h3 Be6
  - +0.16: O-O d6 Nbd2 O-O a4 Be6 b4 Ba7 Bxe6 fxe6
  - +0.15: h3 O-O O-O d6 a4 Ba7 Nbd2 Be6 Bxe6 fxe6
  - +0.13: Nbd2 Ba7 O-O d6 Re1 Ng4 Re2 O-O h3 Nf6
  - +0.12: a4 Ba7 O-O O-O Re1 d6 h3 Be6 Nbd2 Nh5
- Fascia: 6298 partite; vince il Bianco 45.2%, patta 5.5%, vince il Nero 49.3%
- Mosse più giocate: O-O 23.8%, Bb3 21.0%, a4 18.0%, b4 14.3%, Nbd2 6.2%
- Avversario: **O-O** (23.8%, 1500 partite, solida) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b2b4]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 23,8% delle partite [[f:5]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 45,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2b4"} [4] {"a":"b2b4","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":23.817084788821848,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":45.60559685177088,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d7d6"}

## Posizione 121: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O

- FEN: `r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.27: d6 h3 h6 a4 O-O Re1 Ba7 Nbd2 Re8 b4
  - +0.28: Ba7 a4 O-O Re1 d6 h3 h6 b4 Re8 Nbd2
  - +0.41: O-O d4 Ba7 dxe5 Nxe4 Bd5 Nc5 b4 Ne6 Nbd2
  - +0.44: Bb6 Bg5 d6 Nbd2 O-O Bh4 Ne7 Bxf6 gxf6 d4
  - +0.48: b5 Bb3 d6 a4 b4 d4 Ba7 dxe5 Nxe5 cxb4
- Fascia: 2287 partite; vince il Bianco 47.1%, patta 5.2%, vince il Nero 47.7%
- Mosse più giocate: d6 45.6%, Ba7 22.2%, O-O 14.5%, h6 9.1%, b5 5.6%
- La tua mossa: **d6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c5a7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d7d6]] compare nel 45,6% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c4b3]]: la trovi nel 21,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f1e1]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"45cc7c3cc2","pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"nome"} [4] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"c5a7","distacco":"minimo","pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":45.60559685177088,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"level":4,"percent":21.920289855072465,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c4b3"} [9] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"}

## Posizione 136: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6

- FEN: `r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: Re1 h6 Nbd2 O-O Nf1 Be6 Bxe6 fxe6 Be3 Bxe3
  - +0.18: a4 Ba7 b4 O-O Nbd2 Ne7 Re1 Ng6 d4 c6
  - +0.17: b4 Ba7 a4 O-O Nbd2 Be6 Bxe6 fxe6 h3 Qe8
  - +0.13: Nbd2 Ba7 Bb3 h6 Re1 Be6 Nf1 O-O h3 Re8
- Fascia: 3864 partite; vince il Bianco 45.8%, patta 6.0%, vince il Nero 48.2%
- Mosse più giocate: Bb3 21.9%, a4 19.9%, h3 12.8%, b4 12.6%, d4 7.2%
- Avversario: **Bb3** (21.9%, 847 partite, solida) — DA SPIEGARE
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. La prima scelta dell'analisi è [[l:P:f1e1]], con una differenza piccola rispetto a questa [[f:2]][[f:3]]. [[l:P:c4b3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 21,9% delle partite [[f:4]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c5a7]]: la trovi nel 33,5% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:6]], che arrocca [[f:7]].
  - Fatti: [1] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [3] {"a":"f1e1","b":"c4b3","distacco":"piccolo","pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","secondo":false,"type":"confronto"} [4] {"level":4,"percent":21.920289855072465,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c4b3"} [5] {"level":4,"percent":33.54148082069581,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c5a7"} [6] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [7] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"}

## Posizione 151: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3

- FEN: `r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.03: O-O Re1 Ng4 Re2 Qf6 Nbd2 Nh6 Nf1 Bg4 Rc2
  - +0.12: h6 Re1 O-O h3 Ba7 Nbd2 Be6 Nf1 d5 exd5
  - +0.12: Ba7 Nbd2 O-O h3 h6 Re1 Be6 Nf1 d5 exd5
  - +0.13: Be6 d4 Bxb3 Qxb3 Bb6 Bg5 h6 Bxf6 Qxf6 d5
  - +0.14: Bd7 a4 h6 Nbd2 O-O Re1 Be6 Bxe6 fxe6 Nf1
- Fascia: 1121 partite; vince il Bianco 47.0%, patta 6.2%, vince il Nero 46.7%
- Mosse più giocate: Ba7 33.5%, h6 23.1%, O-O 15.2%, Bg4 14.5%, Be6 7.0%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e8g8]] si gioca nel 15,2% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1d2]]: la trovi nel 37,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":15.165031222123105,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":37.44292237442922,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 162: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O

- FEN: `r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.17: a4 Ba7 Nbd2 Be6 h3 Re8 a5 Bxb3 Qxb3 Qd7
  - +0.15: Nbd2 h6 Re1 Be6 Nf1 Bxb3 Qxb3 Re8 Be3 Bxe3
  - +0.12: Re1 h6 Nbd2 Be6 Nf1 Bxb3 Qxb3 Re8 Be3 Bxe3
- Fascia: 438 partite; vince il Bianco 49.1%, patta 5.9%, vince il Nero 45.0%
- Mosse più giocate: Nbd2 37.4%, h3 29.5%, Re1 15.8%, Bg5 7.1%, Bc2 3.2%
- Avversario: **Nbd2** (37.4%, 164 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:a2a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1d2]] compare nel 37,4% delle partite [[f:6]]. Aspettati [[l:Q:c8e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 23% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"effetto","uci":"b1d2"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"effetto","uci":"b1d2"} [3] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"migliore","uci":"a2a4"} [5] {"a":"a2a4","b":"b1d2","distacco":"minimo","pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":37.44292237442922,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"level":4,"percent":23.03473491773309,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"c8e6"}

## Posizione 173: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2

- FEN: `r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.07: Be6 Re1 Re8 Nf1 Bxb3 Qxb3 h6 Be3 Bxe3 Nxe3
  - +0.07: h6 Re1 Be6 Nf1 Bxb3 Qxb3 Re8 Be3 Bxe3 Nxe3
  - +0.15: Re8 h3 Be6 Bc2 Ba7 Re1 h6 Nf1 d5 Bd2
- Fascia: 547 partite; vince il Bianco 51.9%, patta 5.5%, vince il Nero 42.6%
- Mosse più giocate: Be6 23.0%, h6 18.8%, Bg4 17.2%, Ba7 15.0%, b5 6.6%
- La tua mossa: **Be6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in e6 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e6 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8e6]] compare nel 23% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b3c2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 59,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1e1]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8e6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8e6"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8e6"} [4] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"c8e6"} [6] {"a":"c8e6","b":"h7h6","distacco":"minimo","pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":23.03473491773309,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"level":4,"percent":59.210526315789465,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"b3c2"} [9] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"}

## Posizione 182: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6

- FEN: `r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.08: Re1 Bxb3 Qxb3 Re8 Nf1 h6 Be3 Bxe3 Nxe3 Qd7
  - +0.03: Bxe6 fxe6 a4 Qe8 b4 Ba7 Ba3 b5 Bc1 h6
  - +0.03: h3 h6 Bc2 d5 exd5 Qxd5 Qe2 Rad8 Re1 Rfe8
  - 0.00: Qc2 Ba7 Re1 Ng4 Re2 Nf6 Re1
  - 0.00: Nc4 h6 Re1 Ba7 Be3 b5 Ncd2 Bxb3 axb3 Bxe3
- Fascia: 152 partite; vince il Bianco 55.3%, patta 4.6%, vince il Nero 40.1%
- Mosse più giocate: Bc2 59.2%, Re1 17.1%, h3 14.5%, Nc4 5.3%, Bxe6 2.6%
- Avversario: **Bc2** (59.2%, 90 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere in c2 difende il pedone in d3, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: L'alfiere in c2 difende il pedone in d3, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Al primo posto l'analisi mette [[l:P:f1e1]] [[f:3]]. [[l:P:b3c2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 59,2% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h6]], compare nel 20% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"d3","chi":"","con":"b","da":"c2","pezzo":"p","stato":"scoperto"},"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","type":"effetto","uci":"b3c2"} [2] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [4] {"level":4,"percent":59.210526315789465,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"b3c2"} [5] {"level":4,"percent":20,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"h7h6"}

## Posizione 191: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2

- FEN: `r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.11: h6 h3 d5 Nxe5 Nxe5 d4 Nxe4 dxc5 Nxc5 b4
  - +0.14: d5 exd5 Qxd5 Ng5 Bf5 Nde4 Be7 Qf3 Qd7 Nxf6+
  - +0.15: Ba7 h3 h6 Re1 Re8 Nf1 d5 exd5 Bxd5 Ng3
- Fascia: 110 partite; vince il Bianco 52.7%, patta 7.3%, vince il Nero 40.0%
- Mosse più giocate: h6 20.0%, Ba7 17.3%, d5 13.6%, Ne7 12.7%, Bg4 10.0%
- La tua mossa: **h6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in h6 controlla la casa g5: se il cavallo in f3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 controlla la casa g5: se il cavallo in f3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d6d5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:h7h6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 20% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:6]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"f3","da":"h6","pezzo":"n"},"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"h7h6"} [2] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"d6d5","distacco":"minimo","pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":20,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","type":"migliore","uci":"h2h3"}

## Posizione 199: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2 h6

- FEN: `r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.03: h3 d5 exd5 Qxd5 Qe2 Rad8 Re1 Bf5 Ne4 Be7
  - 0.00: a4 a5 Qe2 Kh8 Rd1 Ng4 Rf1
  - -0.14: a3 Re8 h3 d5 exd5 Qxd5 b4 Ba7 c4 Qd7
  - -0.14: b4 Ba7 a4 d5 h3 Re8 Bb2 dxe4 dxe4 Qd6
  - -0.21: Nb3 Ba7 Re1 Re8 Be3 Bxe3 Rxe3 Ne7 d4 Ng6
- Fascia: 78 partite; vince il Bianco 55.1%, patta 5.1%, vince il Nero 39.7%
- Mosse più giocate: Re1 43.6%, h3 43.6%, Nb3 3.8%, b4 2.6%, Qe2 2.6%
- Avversario: **Re1** (43.6%, 34 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Giocare [[l:P:f1e1]] è un errore [[f:1]]. La risposta migliore è [[l:Q:f6g4]] [[f:2]], che attacca il pedone in f2 [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:f1e1]] il vantaggio del Nero è chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:f1e1]] è un errore [[f:1]]. La risposta migliore è [[l:Q:f6g4]] [[f:2]], che attacca il pedone in f2 [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:f1e1]] il vantaggio del Nero è chiaro [[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1e1]] si gioca nel 43,6% dei casi [[f:6]].
  - Fatti: [1] {"minCp":136,"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","type":"perdita","uci":"f1e1"} [2] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"migliore","uci":"f6g4"} [3] {"kind":"attacca","params":{"casa":"f2","con":"n","da":"g4","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [5] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [6] {"level":4,"percent":43.58974358974359,"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","type":"frequenza","uci":"f1e1"}

## Posizione 207: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2 h6 10. Re1

- FEN: `r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -1.33: Ng4 Re2 Bxf2+ Rxf2 Ne3 Qe2 Nxc2 Rb1 Bxa2 b4
  - +0.08: Re8 h3 Ba7 Nf1 d5 exd5 Nxd5 Ng3 Qd6 Nh4
  - +0.12: Bb6 Nf1 Re8 h3 d5 exd5 Bxd5 Ng3 Qd6 Bd2
  - +0.13: Ba7 Nf1 Re8 Ng3 d5 exd5 Bxd5 Nh4 Bc5 Nhf5
  - +0.23: Nh7 Nf1 Qf6 Ne3 Ba7 Nd5 Qd8 Be3 f5 Bxa7
- Fascia: 166 partite; vince il Bianco 48.2%, patta 3.0%, vince il Nero 48.8%
- Mosse più giocate: Ng4 27.7%, Ba7 13.3%, Ne7 12.0%, Bg4 10.8%, Re8 8.4%
- La tua mossa: **Ng4** (regola: punizione) — DA SPIEGARE
  - Base (mossa): Con questa mossa il cavallo in g4 mette sotto tiro il pedone in f2, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:3]].
  - Approfondita: Con questa mossa il cavallo in g4 mette sotto tiro il pedone in f2, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f8e8]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:f6g4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 27,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:e1e2]] [[f:7]], che difende il pedone in f2 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f2","con":"n","da":"g4","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [3] {"pos":"r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [4] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"migliore","uci":"f6g4"} [5] {"a":"f6g4","b":"f8e8","distacco":"sensibile","pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":27.710843373493976,"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","top":true,"type":"frequenza","uci":"f6g4"} [7] {"pos":"r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -","type":"migliore","uci":"e1e2"} [8] {"kind":"difende","params":{"attaccante":"c5","casa":"f2","chi":"b","con":"r","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -","type":"effetto","uci":"e1e2"}

## Posizione 212: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2 h6 10. Re1 Ng4

- FEN: `r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -1.32: Re2 Bxf2+ Rxf2 Ne3 Qe2 Nxc2 Rb1 Bxa2 b4 Bxb1
  - -1.41: Rf1 Bxf2+ Rxf2 Ne3 Qe2 Nxc2 Rb1 Bxa2 b4 Bxb1
  - -1.81: d4 exd4 Re2 dxc3 bxc3 Nge5 Nxe5 dxe5 h3 Qf6
  - -3.14: Qe2 Bxf2+ Kh1 Bxe1 Nxe1 f5 h3 Nf6 Nef3 d5
  - -3.21: Kf1 Bxf2 h3 Ne3+ Rxe3 Bxe3 Qe1 Bf4 Kg1 Qf6
- Fascia: 46 partite; vince il Bianco 41.3%, patta 2.2%, vince il Nero 56.5%
- Mosse più giocate: Re2 73.9%, Rf1 23.9%, d4 2.2%
- Fine della linea: dati-insufficienti
