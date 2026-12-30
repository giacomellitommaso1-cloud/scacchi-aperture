# Scheda dei fatti (ridotta: linea principale ed errori utili): King's Pawn Game (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b3-king-s-pawn-game-e2e4` (classica-tattica), albero `b3-king-s-pawn-game-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -1 cp, popolarità 49.8%, posizioni da imparare 50, copertura alla mossa 5 20.7%, S 0.10, T 0.05
- Pro: Scelta più comune: i giocatori da 1400 a 1799 fanno queste mosse di partenza con una frequenza del 50%, contro una del 14% per «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.4980530010649465} [2] {"metric":"popularity","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.1425626640405549}
- Pro: Più prevedibile: il 21% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 12% di «Difesa Siciliana» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.2071792776590041} [2] {"metric":"coverage5","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.11659676685818371}
- Contro: Più da studiare: le posizioni da imparare sono 50, contro 36 di «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":50} [2] {"metric":"theoryLoad","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":36}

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
- Fascia: 24028081 partite; vince il Bianco 50.7%, patta 4.2%, vince il Nero 45.1%
- Mosse più giocate: Nf3 66.5%, Bc4 11.6%, Nc3 5.7%, d4 5.1%, f4 5.0%
- Avversario: **Nf3** (66.5%, 15967406 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 3: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 15960147 partite; vince il Bianco 50.9%, patta 4.3%, vince il Nero 44.8%
- Mosse più giocate: Nc6 67.9%, d6 15.2%, Nf6 8.9%, Bc5 2.2%, Qf6 1.8%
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
- Fascia: 10993954 partite; vince il Bianco 50.8%, patta 4.3%, vince il Nero 44.9%
- Mosse più giocate: Bc4 43.3%, d4 20.4%, Bb5 19.5%, Nc3 9.5%, c3 3.9%
- Avversario: **Bc4** (43.3%, 4756568 partite, solida) — DA SPIEGARE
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
- Fascia: 5077851 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.7%
- Mosse più giocate: Nf6 30.8%, Bc5 30.7%, h6 17.8%, d6 5.2%, Nd4 4.9%
- La tua mossa: **Nf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Contrattacco: il cavallo in f6 punta subito il pedone in e4, che nessun pezzo protegge [[f:1]]. E mentre lo fa, si sviluppa e guarda d5 [[f:2]][[f:3]].
  - Approfondita: Invece di aspettare, il Nero risponde colpo su colpo: il cavallo attacca e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche la casa d5 [[f:2]][[f:3]]. Il Bianco ha tre strade frequenti: [[l:Q:f3g5]], che punta f7 [[f:4]]. Poi [[l:Q:d2d3]], che protegge e4 con un pedone [[f:5]][[f:6]]. Infine [[l:Q:b1c3]], che fa uscire l'altro cavallo [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:f3g5]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:d7d5]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [5] {"level":2,"percent":26.94721024775068,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [7] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.10: d3 Bc5 O-O O-O Nc3 h6 h3 d6 Na4 Bb6
  - 0.00: d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6
  - 0.00: Qe2 Bc5 d3 O-O O-O Na5 Nxe5 d5 exd5 Re8
  - 0.00: Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5
  - 0.00: Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O O-O
- Fascia: 1711189 partite; vince il Bianco 50.8%, patta 3.8%, vince il Nero 45.4%
- Mosse più giocate: d3 33.0%, Ng5 30.5%, Nc3 17.5%, O-O 7.4%, d4 7.4%
- Avversario: **d3** (33.0%, 564939 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco, con il pedone in d3, difende il pedone in e4 attaccato dal cavallo in f6 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 [[f:2]].
  - Approfondita: Una mossa tranquilla e utile: il pedone in e4 era attaccato dal cavallo in f6, e ora è difeso [[f:1]]. La casa d2 si libera, con più spazio per l'alfiere in c1 [[f:2]]. La tua risposta è [[l:Q:f8c5]], che porta fuori l'alfiere [[f:4]]. La posizione ha un nome lungo, «Italian Game: Two Knights Defense, Modern Bishop's Opening» [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"ce9e077303","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 33: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.09: Bc5 c3 d6 h3 O-O O-O a5 Re1 h6 Bb5
  - +0.17: a6 O-O Bc5 a4 O-O c3 d6 h3 Ba7 Re1
  - +0.24: h6 c3 Be7 O-O d6 a4 O-O Re1 Be6 Bxe6
  - +0.27: Be7 O-O d6 c3 h6 a4 O-O Re1 Be6 Bxe6
  - +0.36: d5 exd5 Nxd5 O-O Be7 Re1 f6 c3 Bg4 h3
- Fascia: 599928 partite; vince il Bianco 51.2%, patta 4.2%, vince il Nero 44.6%
- Mosse più giocate: Bc5 47.6%, h6 18.7%, d5 12.4%, Be7 8.0%, d6 5.9%
- La tua mossa: **Bc5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere esce in c5 e da lì controlla la casa d4 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Alfiere in c5, a guardare dritto verso il centro [[f:1]][[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. Il nome della posizione è «Italian Game: Giuoco Pianissimo, Normal» [[f:4]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"75fe97079a","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 45: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: c3 O-O O-O d6 h3 h6 Nbd2 a5 Re1 Be6
  - +0.15: O-O d6 c3 O-O h3 a5 Re1 h6 Bb5 Ba7
  - +0.14: h3 a5 O-O d6 c3 h6 Nbd2 Ba7 Bb5 O-O
  - +0.14: Nc3 h6 O-O O-O a3 a6 Be3 d6 Bxc5 dxc5
- Fascia: 447377 partite; vince il Bianco 49.5%, patta 4.2%, vince il Nero 46.2%
- Mosse più giocate: O-O 21.2%, Bg5 16.5%, c3 16.2%, Nc3 12.4%, Ng5 11.9%
- Avversario: **O-O** (21.2%, 94701 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco fa l'arrocco corto: il re si sistema in g1 e la torre in f1 [[f:1]]. La tua risposta è [[l:Q:e8g8]], lo stesso arrocco dall'altra parte [[f:2]][[f:3]].
  - Approfondita: Il re bianco si mette al riparo, con la torre in f1 accanto [[f:1]]. La tua mossa è [[l:Q:e8g8]]: arrocchi anche tu [[f:6]][[f:3]]. Così il tuo re lascia il centro, con la torre in f8 accanto [[f:3]]. La prima scelta dell'analisi per il Bianco era [[l:P:c2c3]], con una differenza minima [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"level":3,"percent":39.36696009193248,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [3] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 57: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: O-O c3 d6 Re1 a5 h3 h6 d4 Ba7 Be3
  - +0.17: d6 Re1 a5 h3 h6 Bb5 O-O c3 Ba7 Nbd2
  - +0.20: h6 c3 d6 Re1 O-O Nbd2 a6 Nf1 Be6 Bxe6
  - +0.23: a6 c3 Ba7 Nbd2 d6 b4 h6 a4 O-O h3
  - +0.24: a5 c3 d6 Re1 O-O h3 Bb6 Nbd2 h6 Bb5
- Fascia: 179262 partite; vince il Bianco 48.8%, patta 4.5%, vince il Nero 46.7%
- Mosse più giocate: O-O 39.4%, d6 27.7%, h6 22.4%, d5 4.3%, Ng4 2.1%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Arrocco corto anche per te: il re in g8, la torre in f8 [[f:1]]. Il tuo re lascia il centro.
  - Approfondita: Con l'arrocco il re va al riparo e la torre si avvicina al centro, in f8 [[f:1]]. Anche [[l:P:d7d6]] si può giocare: è quasi allo stesso livello [[f:2]][[f:3]]. Il Bianco può mettere la torre in e1, con [[l:Q:f1e1]] [[f:4]]. Da lì la torre difende il pedone in e4 [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [4] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [5] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 67: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.15: Re1 a5 c3 d6 h3 h6 Bb5 Bd7 a4 Re8
  - +0.14: c3 d6 h3 a5 Re1 h6 Bb5 Bb6 a4 Be6
  - +0.14: h3 d6 c3 a5 Re1 h6 Bb5 Bd7 Nbd2 Ba7
  - +0.11: Nbd2 d6 c3 a5 Re1 Be6 Bb5 Qb8 Nf1 Qa7
  - +0.10: a4 a5 c3 d6 Re1 Ng4 Re2 Be6 Bg5 Nf6
- Fascia: 71602 partite; vince il Bianco 50.5%, patta 4.5%, vince il Nero 45.0%
- Mosse più giocate: Bg5 24.9%, c3 23.0%, Nc3 16.8%, h3 11.6%, Be3 6.7%
- Avversario: **Bg5** (24.9%, 17845 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco esce in g5 e inchioda il cavallo in f6 contro la tua donna [[f:1]][[f:2]]. La tua risposta è [[l:Q:h7h6]] [[f:3]][[f:4]].
  - Approfondita: Ecco un'inchiodatura: l'alfiere in g5 guarda il cavallo in f6. Dietro il cavallo c'è la tua donna in d8 [[f:2]]. La tua mossa è [[l:Q:h7h6]], che chiede subito conto all'alfiere [[f:4]]. Per l'analisi il Bianco aveva di poco meglio in [[l:P:f1e1]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"c1g5"} [3] {"level":3,"percent":51.422187849101995,"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","top":true,"type":"frequenza","uci":"h7h6"} [4] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"h7h6"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [6] {"a":"f1e1","b":"c1g5","distacco":"piccolo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","secondo":false,"type":"confronto"}

## Posizione 77: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.03: h6 Bh4 g5 Bg3 d6 c3 a5 Nbd2 Ba7 Bb3
  - +0.06: d6 Nc3 h6 Bh4 Bg4 h3 Be6 Kh1 Nd4 Nxd4
  - +0.07: a6 Nbd2 h6 Bh4 Ba7 c3 d6 Bb3 g5 Bg3
- Fascia: 23274 partite; vince il Bianco 51.1%, patta 4.7%, vince il Nero 44.2%
- Mosse più giocate: h6 51.4%, d6 22.0%, Be7 15.8%, a6 3.0%, Nd4 2.4%
- La tua mossa: **h6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più di un pedone [[f:1]]. Ora tocca al Bianco scegliere: l'alfiere resta o se ne va?
  - Approfondita: Un colpetto di pedone sul lato e l'alfiere in g5 è attaccato [[f:1]]. L'alfiere vale più del pedone che lo attacca [[f:1]]. Si può giocare anche [[l:P:d7d6]]: per l'analisi la differenza è minima [[f:2]][[f:3]]. Una ritirata possibile per l'alfiere è [[l:Q:g5h4]] [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"h7h6"} [3] {"a":"h7h6","b":"d7d6","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","secondo":true,"type":"confronto"} [4] {"level":3,"percent":80.68096469999165,"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","top":true,"type":"frequenza","uci":"g5h4"}

## Posizione 82: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6

- FEN: `r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.21: Bh4 Be7 Bg3 d6 a4 g5 a5 a6 Qe1 g4
  - 0.00: Be3 Bb6 Nc3 d6 a4 Be6 Nd2 Na5 Bd5 Nc6
  - -0.16: Bd2 Re8 Re1 d6 h3 a5 a4 Be6 Nc3 Bxc4
- Fascia: 11983 partite; vince il Bianco 49.7%, patta 5.0%, vince il Nero 45.3%
- Mosse più giocate: Bh4 80.7%, Bxf6 13.2%, Be3 2.9%, Bd2 1.3%, Bxh6 1.0%
- Avversario: **Bh4** (80.7%, 9668 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco ritira l'alfiere in h4 e lo mette in salvo dal pedone in h6 [[f:1]]. La tua risposta è [[l:Q:c5e7]] [[f:4]].
  - Approfondita: L'alfiere attaccato si sposta di una casa, in h4, dove il pedone in h6 non lo tocca più [[f:1]]. La tua mossa è [[l:Q:c5e7]], con l'alfiere che lascia c5 per e7 [[f:4]]. Per il Bianco la ritirata in h4 è la scelta dell'analisi [[f:2]]. Tornare in e3 con [[l:P:g5e3]] resta poco indietro [[f:3]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"g5h4"} [2] {"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"migliore","uci":"g5h4"} [3] {"a":"g5h4","b":"g5e3","distacco":"piccolo","pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","secondo":true,"type":"confronto"} [4] {"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"c5e7"}

## Posizione 87: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4

- FEN: `r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.08: Be7 Bg3 d6 a4 g5 a5 a6 Re1 g4 Nfd2
  - +0.14: g5 Bg3 d6 c3 a5 Re1 Ba7 Nbd2 Nh7 d4
  - +0.18: d6 c3 a5 Nbd2 g5 Bg3 Ba7 Re1 Nh7 d4
  - +0.24: a5 Nc3 Be7 Bg3 d6 h3 Be6 b3 Nh7 Bxe6
  - +0.24: a6 c3 d6 Nbd2 g5 Bg3 Ba7 a4 Kg7 Ba2
- Fascia: 10603 partite; vince il Bianco 51.8%, patta 4.8%, vince il Nero 43.4%
- Mosse più giocate: d6 36.3%, Be7 29.4%, g5 14.8%, Nd4 5.0%, a6 4.9%
- La tua mossa: **Be7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere si sistema in e7, davanti al re. Per l'analisi è la prima scelta in questa posizione [[f:1]].
  - Approfondita: L'alfiere lascia c5 e si sistema in e7. Non è l'unica strada: [[l:P:g7g5]] è quasi allo stesso livello [[f:1]][[f:2]]. Il Bianco può rispondere spostando l'alfiere, con [[l:Q:h4g3]] [[f:3]]. Da g3 quell'alfiere controlla la casa e5 [[f:4]].
  - Fatti: [1] {"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"c5e7"} [2] {"a":"c5e7","b":"g7g5","distacco":"minimo","pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -","secondo":true,"type":"confronto"} [3] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"migliore","uci":"h4g3"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"g3","pezzo":"b"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"h4g3"}

## Posizione 89: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7

- FEN: `r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.11: Bg3 d6 a4 g5 a5 a6 Nbd2 g4 Nh4 Kh8
  - +0.07: a4 d5 exd5 Nxd5 Bg3 Bg4 c3 Nb6 Bb3 a5
  - +0.02: Nc3 d6 a4 g5 Bg3 Bg4 Nb1 Bc8 a5 a6
  - 0.00: c3 d6 a4 g5 Bg3 g4 Ne1 Nh5 a5 a6
  - 0.00: Nbd2 d6 a4 g5 Bg3 g4 Ne1 Nh5 c3 Bg5
- Fascia: 3359 partite; vince il Bianco 46.4%, patta 6.3%, vince il Nero 47.2%
- Mosse più giocate: Nc3 48.2%, Bg3 11.8%, c3 10.5%, Nbd2 7.5%, h3 6.6%
- Avversario: **Nc3** (48.2%, 1618 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo bianco esce in c3 e difende il pedone in e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d6]] [[f:3]].
  - Approfondita: Il pedone in e4 era nel mirino del cavallo in f6: ora il cavallo in c3 lo difende [[f:1]]. Nello stesso tempo il Bianco mette in gioco un cavallo, che guarda la casa d5 [[f:2]][[f:4]]. La tua mossa è [[l:Q:d7d6]] [[f:3]]. Appena sopra, per l'analisi, c'era [[l:P:h4g3]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"migliore","uci":"d7d6"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"migliore","uci":"h4g3"} [6] {"a":"h4g3","b":"b1c3","distacco":"minimo","pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","secondo":false,"type":"confronto"}

## Posizione 91: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3

- FEN: `r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: d6 a4 g5 Bg3 Bg4 Nb1 h5 h3 h4 hxg4
  - +0.12: a6 a4 d6 Bxf6 Bxf6 Nd5 g6 c3 Bg7 Ne3
  - +0.14: Rb8 Bg3 d6 d4 Nxd4 Nxd4 exd4 Qxd4 a6 a4
  - +0.24: a5 h3 d6 Bg3 Be6 Bb3 Nd7 Re1 Bxb3 axb3
  - +0.28: Kh8 Bg3 d6 d4 Nxd4 Nxd4 exd4 Qxd4 Nh5 Nd5
- Fascia: 4839 partite; vince il Bianco 46.6%, patta 6.2%, vince il Nero 47.1%
- Mosse più giocate: d6 56.0%, Ng4 6.7%, Nh7 6.1%, a6 6.1%, Na5 6.0%
- La tua mossa: **d6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 difende il tuo pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Lasciando d7, apre la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Il pedone in e5, che il cavallo in f3 attaccava, ora è difeso [[f:1]]. Inoltre la casa d7 si libera e l'alfiere in c8 ha strada [[f:2]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:3]][[f:4]]. Se il Bianco spinge sul lato con [[l:Q:a2a4]], sappi che è una delle strade possibili [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"a7a6","distacco":"minimo","pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 93: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6

- FEN: `r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.11: a4 g5 Bg3 Bg4 Nb1 Kh8 c3 Bd7 Nbd2 g4
  - 0.00: a3 g5 Bg3 Bg4 h3 Bh5 Bh2 g4 hxg4 Bxg4
  - -0.03: h3 Na5 Nd2 Nxc4 Nxc4 Be6 a4 g6 Ne3 Nh5
  - -0.07: Qe2 Bg4 Qe3 a5 a3 Be6 h3 Nh5 Bxe7 Nxe7
  - -0.08: Bxf6 Bxf6 Nd5 Na5 Bb3 Nxb3 axb3 Be6 Nxf6+ Qxf6
- Fascia: 2749 partite; vince il Bianco 42.5%, patta 6.6%, vince il Nero 50.9%
- Mosse più giocate: h3 59.4%, Nd5 8.9%, Bxf6 7.2%, d4 4.9%, a3 4.3%
- Avversario: **h3** (59.4%, 1634 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in h3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. La tua risposta è [[l:Q:c6a5]] [[f:2]].
  - Approfondita: Una piccola mossa di pedone che toglie al tuo alfiere la casa g4 [[f:1]]. La tua mossa è [[l:Q:c6a5]]. Il cavallo va sul bordo [[f:2]]. Il Bianco poteva anche giocare [[l:P:a2a4]], che l'analisi mette appena davanti [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"h3","pezzo":"b"},"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","type":"effetto","uci":"h2h3"} [2] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"c6a5"} [3] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","type":"migliore","uci":"a2a4"} [4] {"a":"a2a4","b":"h2h3","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","secondo":false,"type":"confronto"}

## Posizione 95: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3

- FEN: `r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - 0.00: Na5 Bb3 Nxb3 axb3 c5 Nd2 Be6 Nc4 Qd7 Bg3
  - 0.00: g5 Bg3 g4 hxg4 Bxg4 Qd2 Kh7 Nh2 Bd7 Rae1
  - +0.12: Be6 Bb3 a6 Bg3 Qd7 Re1 Rad8 Bxe6 Qxe6 Ne2
  - +0.19: a6 a3 Be6 Bxf6 Bxf6 Nd5 Nb8 Re1 Nd7 Nxf6+
  - +0.23: Rb8 a4 g5 Bg3 g4 hxg4 Bxg4 Qd2 Kh7 Nh2
- Fascia: 2402 partite; vince il Bianco 46.2%, patta 6.7%, vince il Nero 47.2%
- Mosse più giocate: Be6 31.9%, Na5 14.5%, a6 13.8%, Nh7 8.4%, Nh5 7.7%
- La tua mossa: **Na5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo si sposta sul bordo, in a5. Per l'analisi è la prima scelta qui [[f:1]].
  - Approfondita: Il cavallo lascia c6 per a5, sul lato della scacchiera. L'alternativa [[l:P:g7g5]] per l'analisi vale quasi lo stesso [[f:1]][[f:2]]. Il Bianco può spostare l'alfiere con [[l:Q:c4b3]] [[f:3]]. Per il Bianco quella mossa è la migliore [[f:3]].
  - Fatti: [1] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"c6a5"} [2] {"a":"c6a5","b":"g7g5","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [3] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -","type":"migliore","uci":"c4b3"}

## Posizione 97: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3 Na5

- FEN: `r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.04: Bb3 a6 d4 exd4 Qxd4 b5 a3 Nxb3 cxb3 Bb7
  - -0.06: Nd2 Nxc4 Nxc4 Be6 a4 a5 b3 c6 Bg3 Re8
  - -0.15: b3 c6 d4 Nxc4 bxc4 Be6 c5 exd4 cxd6 Bxd6
  - -0.27: Qe2 Nxc4 dxc4 Be6 Bxf6 Bxf6 Rad1 b6 Nh2 Qe8
  - -0.31: a4 Nxc4 dxc4 g5 Bg3 Kh7 a5 Rg8 Nh2 Be6
- Fascia: 348 partite; vince il Bianco 40.8%, patta 7.2%, vince il Nero 52.0%
- Mosse più giocate: Bb3 74.1%, Bb5 6.3%, Bxf6 4.0%, Bd5 3.7%, Nd2 3.7%
- Avversario: **Bb3** (74.1%, 258 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco si ritrova in b3, sulla diagonale di prima. La tua risposta è [[l:Q:a5b3]] [[f:1]][[f:2]].
  - Approfondita: L'alfiere lascia c4 e si mette in b3, ancora sulla stessa diagonale. La tua mossa è [[l:Q:a5b3]]: il cavallo prende l'alfiere, e il Bianco può riprendere [[f:2]]. Scambi così il cavallo con l'alfiere [[f:2]]. Per l'analisi il Bianco aveva anche [[l:P:f3d2]], quasi allo stesso livello [[f:3]][[f:4]].
  - Fatti: [1] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"a5b3"} [2] {"kind":"cattura","params":{"casa":"b3","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"effetto","uci":"a5b3"} [3] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -","type":"migliore","uci":"c4b3"} [4] {"a":"c4b3","b":"f3d2","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -","secondo":true,"type":"confronto"}

## Posizione 99: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3 Na5 10. Bb3

- FEN: `r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - 0.00: Nxb3 axb3 c5 Nd2 Be6 Nc4 a6 Qf3 b5 Ne3
  - 0.00: g5 Bg3 Nxb3 axb3 c5 Nd2 Kh7 Nc4 Be6 Ne3
  - 0.00: a6 d4 exd4 Qxd4 b5 Rad1 c5 Qe3 c4 e5
- Fascia: 273 partite; vince il Bianco 43.2%, patta 8.1%, vince il Nero 48.7%
- Mosse più giocate: Nxb3 88.3%, c6 4.0%, a6 1.8%, Be6 1.5%, c5 1.1%
- La tua mossa: **Nxb3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo prende l'alfiere in b3, e il Bianco può riprendere [[f:1]]. Per l'analisi è la prima scelta [[f:2]].
  - Approfondita: Qui scambi il cavallo con l'alfiere [[f:1]]. Il cavallo in a5 prende in b3, e il Bianco può riprendere [[f:1]]. Con [[l:P:g7g5]] la differenza sarebbe minima [[f:2]][[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:a2b3]] [[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b3","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"effetto","uci":"a5b3"} [2] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"a5b3"} [3] {"a":"a5b3","b":"g7g5","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [4] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/4p3/4P2B/1nNP1N1P/PPP2PP1/R2Q1RK1 w - -","type":"migliore","uci":"a2b3"}

## Posizione 100: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3 Na5 10. Bb3 Nxb3

- FEN: `r1bq1rk1/ppp1bpp1/3p1n1p/4p3/4P2B/1nNP1N1P/PPP2PP1/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 20, fonte `lichess-cloud-eval`:
  - -0.25: axb3 c5 Bxf6 Bxf6 Nd5 Be6 Nxf6+ Qxf6 Re1 a5
  - -0.70: cxb3 g5 Bg3 c5 a3 a5 Nd2 Kh7 Nc4 Rg8
  - -2.86: Bxf6 Nxa1 Bxe7 Qxe7 Nd5 Qd8 Qxa1 f5 Qd1 Be6
  - -4.00: Rb1 Nc5 Re1 Ncd7 d4 Re8 Bg3 Bf8 dxe5 Nxe5
  - -4.60: Nd5 Nxd5 axb3 Bxh4 Nxh4 Qxh4 exd5 Qg5 Kh2 Bd7
- Fascia: 241 partite; vince il Bianco 44.0%, patta 7.9%, vince il Nero 48.1%
- Mosse più giocate: axb3 97.9%, cxb3 2.1%
- Fine della linea: copertura
