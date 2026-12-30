# Scheda dei fatti (ridotta: linea principale ed errori utili): King's Pawn Game (Nero, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b5-king-s-pawn-game-e2e4` (classica-tattica), albero `b5-king-s-pawn-game-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 24
- Metriche: solidità -1 cp, popolarità 23.8%, posizioni da imparare 188, copertura alla mossa 5 37.5%, S 0.20, T 0.00
- Contro: Scelta meno comune: i giocatori da 2200 in su fanno queste mosse di partenza con una frequenza del 24%, contro una del 36% per «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":0.23766599410122255} [2] {"metric":"popularity","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":0.3570711085101365}
- Contro: Più da studiare: le posizioni da imparare sono 188, contro 143 di «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":188} [2] {"metric":"theoryLoad","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":143}
- Contro: Cambi mosse più spesso: le tue prime 5 mosse sono le stesse solo nel 20% delle linee, contro il 38% di «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":0.19602880653615823} [2] {"metric":"S","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":0.38340066848606946}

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
- `explorer-l5`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:52.458Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l5`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:52.458Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 1943189 partite; vince il Bianco 47.5%, patta 9.4%, vince il Nero 43.1%
- Mosse più giocate: e4 53.0%, d4 30.1%, Nf3 7.1%, c4 5.9%, b3 1.1%
- Avversario: **e4** (53.0%, 1030383 partite, solida) — DA SPIEGARE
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
- Fascia: 1030383 partite; vince il Bianco 47.2%, patta 9.1%, vince il Nero 43.7%
- Mosse più giocate: c5 35.7%, e5 23.8%, c6 13.0%, e6 12.0%, d5 4.4%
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
- Fascia: 244670 partite; vince il Bianco 46.7%, patta 9.0%, vince il Nero 44.3%
- Mosse più giocate: Nf3 81.0%, Nc3 6.1%, f4 4.4%, d4 4.2%, Bc4 3.3%
- Avversario: **Nf3** (81.0%, 198104 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 3: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 197976 partite; vince il Bianco 46.7%, patta 9.2%, vince il Nero 44.0%
- Mosse più giocate: Nc6 82.0%, Nf6 11.4%, d6 3.2%, d5 2.0%, f5 0.8%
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
- Fascia: 164108 partite; vince il Bianco 47.0%, patta 9.1%, vince il Nero 43.9%
- Mosse più giocate: Bb5 38.4%, Bc4 34.6%, d4 16.8%, Nc3 7.8%, c3 1.8%
- Avversario: **Bb5** (38.4%, 63067 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in b5: è la Partita Spagnola (Ruy Lopez) [[f:1]]. E l'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: L'alfiere bianco esce in b5 [[f:3]]. Si arriva così alla Partita Spagnola, in inglese Ruy Lopez [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto è a portata di mano [[f:2]]. L'analisi la sceglie per prima, con [[l:P:f1c4]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"openingId":"b6c46d6106","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [5] {"a":"f1b5","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 11: 1. e4 e5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.18: Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1
  - +0.19: a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4
  - +0.36: Bc5 c3 Nf6 d4 exd4 e5 Nd5 cxd4 Bb4+ Nbd2
  - +0.37: Be7 c3 Nf6 d3 d6 h3 O-O O-O a6 Ba4
  - +0.43: Nge7 Nc3 a6 Bc4 d6 O-O Be6 Bb3 Bxb3 axb3
- Fascia: 63040 partite; vince il Bianco 47.9%, patta 9.5%, vince il Nero 42.6%
- Mosse più giocate: a6 59.5%, Nf6 19.6%, Bc5 5.7%, f5 4.7%, Nge7 3.8%
- La tua mossa: **Nf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]]. È la difesa Berlino della Spagnola [[f:2]].
  - Approfondita: Il Nero contrattacca: il cavallo in f6 punta il pedone in e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche le case d5 ed e4 [[f:3]]. Questa posizione si chiama Spagnola Berlino (Ruy Lopez: Berlin Defense) [[f:2]]. È la prima scelta dell'analisi, con [[l:P:a7a6]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:e1g1]], cioè l'arrocco corto [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"openingId":"ab4ecc6cd7","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [8] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 25: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O
  - +0.17: d3 Bc5 c3 O-O O-O d6 Nbd2 a6 Bxc6 bxc6
  - +0.12: Nc3 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+
  - 0.00: Qe2 Bc5 O-O O-O Bxc6 dxc6 a4 Re8 Na3 Nh5
- Fascia: 12326 partite; vince il Bianco 44.8%, patta 10.3%, vince il Nero 44.9%
- Mosse più giocate: O-O 57.8%, d3 31.2%, Nc3 3.6%, Bxc6 3.2%, d4 2.5%
- Avversario: **O-O** (57.8%, 7120 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca corto e per ora lascia il pedone in e4 dove sta [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Re in g1 e torre in f1 [[f:1]]. Il pedone in e4 per ora resta dov'è [[f:1]]. L'analisi la mette al primo posto [[f:3]]. L'alternativa [[l:P:d2d3]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:f6e4]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"}

## Posizione 39: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4
  - +0.38: Bc5 Nxe5 Nxe4 Qe2 Nxe5 d4 Be7 dxe5 a6 Bd3
  - +0.42: Be7 Re1 d6 c3 a6 Bxc6+ bxc6 d4 exd4 cxd4
- Fascia: 7118 partite; vince il Bianco 45.3%, patta 11.8%, vince il Nero 42.9%
- Mosse più giocate: Nxe4 66.0%, d6 12.8%, Bc5 11.5%, Be7 5.0%, a6 3.2%
- La tua mossa: **Nxe4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo nero prende il pedone in e4 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 prende il pedone in e4 [[f:1]]. Lasciando f6, apre anche la linea della donna in d8 [[f:3]]. È la prima scelta dell'analisi; [[l:P:f8c5]] resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Per il Bianco una possibile continuazione è [[l:Q:f1e1]], con la torre sulla colonna del cavallo [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 61: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6
  - +0.14: d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 h3 Be7
  - -0.04: Qe2 Ng5 Nxg5 Qxg5 d4 Qe7 dxe5 Nd4 Qd1 Nxb5
  - -0.12: Qe1 Ng5 Nxg5 Qxg5 d4 Qf5 Bd3 Qe6 Nc3 Nxd4
  - -0.18: Bxc6 dxc6 Qe2 Ng5 Qxe5+ Ne6 Re1 Be7 Nc3 O-O
- Fascia: 4694 partite; vince il Bianco 40.6%, patta 14.0%, vince il Nero 45.4%
- Mosse più giocate: Re1 56.6%, d4 41.2%, Bxc6 1.3%, Qe2 0.6%, d3 0.2%
- Avversario: **Re1** (56.6%, 2656 partite, solida) — DA SPIEGARE
  - Base (mossa): La torre in e1 attacca il cavallo in e4, che non ha difensori [[f:1]]. La colonna e è semiaperta [[f:2]].
  - Approfondita: La torre in e1 punta il cavallo in e4 [[f:1]]. Nessun pezzo nero lo protegge [[f:1]]. Ha anche la colonna e semiaperta [[f:2]]. È la prima scelta dell'analisi, con [[l:P:d2d4]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e4d6]], con il cavallo che si mette in salvo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"r","da":"e1","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"kind":"colonna","params":{"casa":"e1","colonna":"e","tipo":"semiaperta"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [7] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"}

## Posizione 83: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.15: Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re1
  - +0.47: Nf6 Nxe5 Be7 d4 O-O h3 a6 Bf1 d5 Nxc6
  - +1.49: f5 Bxc6 bxc6 d3 Nf6 Nxe5 Be7 Qe2 Bb7 Nf3
  - +2.10: Ng5 Nxg5 Qxg5 d4 Qh4 Bxc6 dxc6 Rxe5+ Be7 Bg5
  - +2.35: Nxf2 Kxf2 Bc5+ Kf1 O-O Bxc6 bxc6 Rxe5 d5 d4
- Fascia: 2652 partite; vince il Bianco 41.1%, patta 14.6%, vince il Nero 44.3%
- Mosse più giocate: Nd6 97.2%, Nf6 1.2%, d5 0.7%, f5 0.3%, Nc5 0.2%
- La tua mossa: **Nd6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo si toglie dall'attacco della torre in e1: in d6 è al sicuro, e da lì attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco della torre in e1: in d6 è al sicuro, e da lì attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in d6 tiene d'occhio la casa e4 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e4f6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e4d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 47,5% delle partite [[f:7]]. Aspettati [[l:Q:f3e5]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 48,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [6] {"a":"e4d6","b":"e4f6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":47.45906393610851,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e4d6"} [8] {"level":3,"percent":48.07113285660519,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"}

## Posizione 109: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6

- FEN: `r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.16: Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O d4 Bf6 Re1 Re8
  - +0.08: a4 Be7 Nc3 a6 Bf1 e4 Nxe4 Nxe4 Rxe4 d5
  - 0.00: Ba4 Be7 Nxe5 Nxe5 Rxe5 O-O d4 Nc4 Re1 d5
- Fascia: 2576 partite; vince il Bianco 40.8%, patta 14.8%, vince il Nero 44.4%
- Mosse più giocate: Nxe5 70.0%, Bxc6 16.8%, a4 9.1%, Bf1 2.1%, Ba4 0.9%
- Avversario: **Nxe5** (70.0%, 1803 partite, solida) — DA SPIEGARE
  - Base (mossa): Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa il cavallo in e5 mette sotto tiro il cavallo in c6, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa il cavallo in e5 mette sotto tiro il cavallo in c6, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3e5]] compare nel 55,5% delle partite [[f:7]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 51% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [2] {"kind":"attacca","params":{"casa":"c6","con":"n","da":"e5","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"a2a4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":55.547362070121345,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"level":4,"percent":50.98394301581553,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"f8e7"}

## Posizione 135: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5

- FEN: `r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.47: Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re2 Nf5 c3
  - +0.47: Nxe5 Bf1 Be7 Rxe5 O-O d4 Bf6 Re2 Nf5 d5
  - +3.38: Ne7 Qf3 f6 Qh5+ g6 Nxg6 hxg6 Qxh8 Nxb5 Qxf6
  - +4.75: Qe7 Nxc6 dxc6 Rxe7+ Bxe7 Be2 Be6 d3 O-O-O Bf4
  - +4.97: Ne4 Rxe4 Be7 d4 O-O Nc3 d5 Nxc6 bxc6 Bxc6
- Fascia: 1802 partite; vince il Bianco 42.2%, patta 16.0%, vince il Nero 41.8%
- Mosse più giocate: Be7 61.2%, Nxe5 38.5%, Nxb5 0.2%, Ke7 0.1%
- La tua mossa: **Be7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c6e5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8e7]] compare nel 51% delle partite [[f:6]]. Aspettati [[l:Q:b5f1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 41,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c6e5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":50.98394301581553,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":41.76735370765222,"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"b5f1"} [8] {"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"}

## Posizione 168: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7

- FEN: `r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-cloud-eval`:
  - +0.17: Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re2 b6 Re1 Bb7
  - 0.00: Nxc6 dxc6 Bf1 Be6 c3 Qd7 d4 O-O-O a4 Rhe8
  - 0.00: Ba4 Nxe5 Rxe5 O-O d4 Nc4 Re1 d5 Nd2 c6
  - -0.01: Bd3 Nxe5 Rxe5 O-O Re1 Ne8 c4 d5 Nc3 dxc4
  - -0.04: a4 Nxe5 Rxe5 Nxb5 axb5 O-O Nc3 d6 Re4 Re8
- Fascia: 1103 partite; vince il Bianco 41.5%, patta 16.7%, vince il Nero 41.8%
- Mosse più giocate: Bf1 63.1%, Nxc6 17.9%, Bxc6 6.4%, Ba4 4.8%, Bd3 4.1%
- Avversario: **Bf1** (63.1%, 696 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere era sotto il tiro del cavallo in d6: in f1 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del cavallo in d6: in f1 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:e5c6]], resta poco indietro [[f:3]][[f:4]]. [[l:P:b5f1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 41,8% delle partite [[f:5]]. Aspettati [[l:Q:c6e5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 70,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f1","attaccante":"d6","con":"n","da":"b5","pezzo":"b"},"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b5f1"} [2] {"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"} [4] {"a":"b5f1","b":"e5c6","distacco":"piccolo","pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":41.76735370765222,"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"b5f1"} [6] {"level":4,"percent":70.41484716157204,"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","top":true,"type":"frequenza","uci":"c6e5"} [7] {"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","type":"migliore","uci":"c6e5"}

## Posizione 201: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1

- FEN: `r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.09: Nxe5 Rxe5 O-O d4 Bf6 Re1 Re8 Bf4 Rxe1 Qxe1
  - +0.23: O-O Nf3 Nf5 d4 d5 c3 Bd6 a4 Re8 Rxe8+
  - +0.25: Nf5 Nf3 d5 d4 O-O c3 Bd6 a4 Re8 g3
  - +0.57: a6 d4 Nf5 Nxf7 Kxf7 d5 Rf8 dxc6 bxc6 Nd2
  - +0.71: Rb8 Nc3 Nxe5 Rxe5 O-O d4 Bf6 Bd3 Ne8 Re1
- Fascia: 721 partite; vince il Bianco 44.5%, patta 18.7%, vince il Nero 36.8%
- Mosse più giocate: Nxe5 71.8%, O-O 24.4%, Nf5 3.6%, Bf6 0.1%
- La tua mossa: **Nxe5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero prende in e5 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in e5 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c6e5]] compare nel 70,4% delle partite [[f:5]]. Aspettati [[l:Q:e1e5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 99,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","type":"effetto","uci":"c6e5"} [2] {"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","type":"migliore","uci":"c6e5"} [4] {"a":"c6e5","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":70.41484716157204,"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","top":true,"type":"frequenza","uci":"c6e5"} [6] {"level":4,"percent":99.25373134328358,"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","top":true,"type":"frequenza","uci":"e1e5"} [7] {"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"migliore","uci":"e1e5"}

## Posizione 226: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5

- FEN: `r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.05: Rxe5 O-O d4 Bf6 Re1 Re8 c3 Rxe1 Qxe1 Qe7
  - -3.54: h4 Ng6 h5 Nh4 c4 O-O Nc3 Ne8 d4 Bg5
  - -3.74: Nc3 Ng6 h4 O-O h5 Nh4 d4 Bg5 Qd3 Bxc1
  - -3.74: d4 Ng6 Nc3 O-O Nd5 Re8 Nxe7+ Rxe7 c4 Rxe1
  - -3.77: g3 Ng6 h4 Nf5 h5 Nf8 d4 d5 c4 dxc4
- Fascia: 550 partite; vince il Bianco 43.5%, patta 21.1%, vince il Nero 35.5%
- Mosse più giocate: Rxe5 99.8%, Re4 0.2%
- Avversario: **Rxe5** (99.8%, 549 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende in e5 un cavallo con la torre e il materiale dei due colori torna uguale: da lì la torre inchioda l'alfiere in e7 al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in e5 un cavallo con la torre e il materiale dei due colori torna uguale: da lì la torre inchioda l'alfiere in e7 al re [[f:1]][[f:2]]. La torre in e5 tiene d'occhio la casa d5 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:h2h4]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1e5]] compare nel 99,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e8g8]], compare nel 98,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"r","preso":"n","riprende":"no"},"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"effetto","uci":"e1e5"} [2] {"kind":"inchioda","params":{"con":"r","contro":"k","da":"e5","dietro":"e8","pezzo":"b","su":"e7"},"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"effetto","uci":"e1e5"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"e5","pezzo":"r"},"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"effetto","uci":"e1e5"} [4] {"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"migliore","uci":"e1e5"} [6] {"a":"e1e5","b":"h2h4","distacco":"sensibile","pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.25373134328358,"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","top":true,"type":"frequenza","uci":"e1e5"} [8] {"level":4,"percent":98.82024216081962,"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 251: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5

- FEN: `r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - +0.10: O-O Nc3 Ne8 Nd5 Bd6 Re1 c6 Ne3 Be7 c4
  - +0.24: c6 d4 O-O Re1 Nf5 d5 Bf6 Nc3 d6 Bf4
  - +0.25: b6 d4 O-O Nc3 Bb7 Qd3 a5 Nd5 Bxd5 Rxd5
  - +0.59: a6 Nc3 O-O d4 c6 d5 Ne8 a4 d6 Re1
  - +0.71: a5 d4 O-O Nc3 c6 d5 Ne8 Bf4 d6 Re3
- Fascia: 1002 partite; vince il Bianco 43.7%, patta 19.0%, vince il Nero 37.3%
- Mosse più giocate: O-O 98.8%, f6 0.6%, b6 0.5%, c6 0.1%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 98,8% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d2d4]], compare nell'86,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c7c6","distacco":"minimo","pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":98.82024216081962,"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":86.62680931403398,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"d2d4"} [7] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"migliore","uci":"d2d4"}

## Posizione 271: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O

- FEN: `r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.21: d4 Bf6 Re2 b6 Re1 Bb7 a4 Re8 Rxe8+ Qxe8
  - +0.09: Re1 Nf5 d4 d5 c3 c5 dxc5 Bxc5 Qf3 Nh4
  - +0.09: c3 Ne8 d4 d5 Bf4 c6 Re1 a5 Qf3 Bf5
  - +0.08: Qf3 Ne8 c3 c6 Re1 d5 d4 Be6 Nd2 Bd6
  - +0.06: Nc3 Bf6 Re1 Re8 Rxe8+ Nxe8 Nd5 Bg5 c4 c6
- Fascia: 989 partite; vince il Bianco 43.5%, patta 19.1%, vince il Nero 37.4%
- Mosse più giocate: d4 89.9%, Nc3 9.0%, Re1 0.4%, c3 0.3%, d3 0.2%
- Avversario: **d4** (89.9%, 889 partite, solida) — DA SPIEGARE
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e difende la torre in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e difende la torre in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e5e1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'86,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7f6]], compare nell'87,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"effetto","uci":"d2d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"r","stato":"scoperto"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"e5e1","distacco":"minimo","pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":86.62680931403398,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":87.37337192474675,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","top":true,"type":"frequenza","uci":"e7f6"} [9] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","type":"migliore","uci":"e7f6"}

## Posizione 291: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4

- FEN: `r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.01: Bf6 Re1 Re8 c3 Rxe1 Qxe1 Ne8 Bf4 d5 Nd2
  - +0.20: Ne8 d5 d6 Re1 Bg5 a4 Bxc1 Qxc1 a5 Qd2
  - +0.28: b6 Nc3 Bb7 Qd3 Bf6 Re1 Bg5 Bxg5 Qxg5 Re5
  - +0.31: c6 Nc3 Bf6 Re1 Nf5 d5 d6 Bf4 Bd7 Qd3
  - +0.43: Re8 Nc3 Bf6 Rxe8+ Nxe8 Nd5 Bh4 g3 Bf6 Qf3
- Fascia: 890 partite; vince il Bianco 43.9%, patta 19.1%, vince il Nero 37.0%
- Mosse più giocate: Bf6 88.1%, Ne8 8.1%, b6 1.2%, c6 0.8%, f5 0.7%
- La tua mossa: **Bf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con questa mossa l'alfiere in f6 mette sotto tiro la torre in e5, che vale più dell'alfiere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con questa mossa l'alfiere in f6 mette sotto tiro la torre in e5, che vale più dell'alfiere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d6e8]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:e7f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'87,4% delle partite [[f:5]]. Aspettati [[l:Q:e5e1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 91% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"b","da":"f6","perche":"vale-di-piu","pezzo":"r"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","type":"effetto","uci":"e7f6"} [2] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","type":"migliore","uci":"e7f6"} [4] {"a":"e7f6","b":"d6e8","distacco":"piccolo","pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":87.37337192474675,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","top":true,"type":"frequenza","uci":"e7f6"} [6] {"level":4,"percent":90.97308488612836,"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"e5e1"} [7] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"migliore","uci":"e5e1"}

## Posizione 307: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6

- FEN: `r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-cloud-eval`:
  - +0.06: Re1 Re8 Bf4 Rxe1 Qxe1 Ne8 c3 d5 Nd2 Bf5
  - +0.05: Re2 b6 Re1 Bb7 a4 Re8 Rxe8+ Nxe8 a5 d5
  - -0.18: Re3 Nf5 Rd3 b6 c4 d5 cxd5 Qxd5 Nc3 Qd7
  - -0.18: Bd3 Bxe5 dxe5 Ne8 Nc3 d6 Qh5 g6 Qh6 Be6
  - -0.24: Rh5 g6 Rh3 Nf5 c3 d5 Na3 h5 Bf4 Re8
- Fascia: 783 partite; vince il Bianco 42.9%, patta 19.5%, vince il Nero 37.5%
- Mosse più giocate: Re1 85.2%, Bd3 10.5%, Re2 3.6%, Re3 0.3%, Rh5 0.3%
- Avversario: **Re1** (85.2%, 667 partite, solida) — DA SPIEGARE
  - Base (mossa): La torre si toglie dall'attacco dell'alfiere in f6: in e1 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La torre si toglie dall'attacco dell'alfiere in f6: in e1 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e5e2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e5e1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 91% delle partite [[f:6]]. Aspettati [[l:Q:f8e8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 52,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e1","attaccante":"f6","con":"b","da":"e5","pezzo":"r"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"effetto","uci":"e5e1"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"e1","pezzo":"r"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"effetto","uci":"e5e1"} [3] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"migliore","uci":"e5e1"} [5] {"a":"e5e1","b":"e5e2","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":90.97308488612836,"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"e5e1"} [7] {"level":4,"percent":52.27479526842585,"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"f8e8"} [8] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"migliore","uci":"f8e8"}

## Posizione 323: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1

- FEN: `r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.04: Re8 c3 Rxe1 Qxe1 Ne8 a4 a5 Bf4 d5 Nd2
  - +0.09: Nf5 c3 c6 a4 d5 a5 Bd7 Bf4 Bg5 Bxg5
  - +0.14: a5 Nc3 Nf5 d5 d6 Ne4 Be5 a4 c6 Bc4
  - +0.18: c6 Nc3 Nf5 d5 d6 Bf4 Bd7 Qd3 Bxc3 bxc3
  - +0.30: b6 Nc3 Bb7 Qd3 Bg5 Bxg5 Qxg5 Re5 Qf4 Rae1
- Fascia: 668 partite; vince il Bianco 41.3%, patta 20.4%, vince il Nero 38.3%
- Mosse più giocate: Re8 50.3%, Nf5 43.0%, b6 3.9%, Ne8 2.2%, g6 0.3%
- La tua mossa: **Re8** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La torre in e8 tiene d'occhio le case e4 ed e5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: La torre in e8 tiene d'occhio le case e4 ed e5 al centro [[f:1]]. Da e8 la torre controlla una colonna senza pedoni [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d6f5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 52,3% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 47,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e1e8]] [[f:8]], che dà scacco al re [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"e8","pezzo":"r"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"effetto","uci":"f8e8"} [2] {"kind":"colonna","params":{"casa":"e8","colonna":"e","tipo":"aperta"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"effetto","uci":"f8e8"} [3] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"migliore","uci":"f8e8"} [5] {"a":"f8e8","b":"d6f5","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":52.27479526842585,"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"f8e8"} [7] {"level":4,"percent":47.693646649260224,"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","type":"migliore","uci":"e1e8"} [9] {"kind":"scacco","params":{"da":"e8","pezzo":"r"},"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","type":"effetto","uci":"e1e8"}

## Posizione 332: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1 Re8

- FEN: `r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.14: Rxe8+ Nxe8 c3 d5 Bf4 c6 Nd2 a5 Bd3 Bg5
  - +0.13: c3 Rxe1 Qxe1 Ne8 Bf4 d5 Bd3 g6 Nd2 Ng7
  - +0.10: Bf4 Rxe1 Qxe1 Bxd4 Bxd6 cxd6 c3 Bf6 Bc4 b5
  - +0.05: Re2 Rxe2 Bxe2 Ne8 c3 d5 Nd2 c6 a4 a5
  - 0.00: Nc3 Rxe1 Qxe1 Bxd4 Bf4 Ne8 Nd5 d6 Bg5 f6
- Fascia: 334 partite; vince il Bianco 34.7%, patta 24.9%, vince il Nero 40.4%
- Mosse più giocate: c3 46.4%, Rxe8+ 21.3%, Bf4 19.8%, Nc3 6.0%, Be3 3.9%
- Avversario: **c3** (46.4%, 155 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in c3 difende il pedone in d4, che l'alfiere in f6 attacca [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in c3 difende il pedone in d4, che l'alfiere in f6 attacca [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e1e8]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c2c3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 46,4% delle partite [[f:6]]. Aspettati [[l:Q:e8e1]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'87,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"d4","chi":"b","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","type":"effetto","uci":"c2c3"} [3] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","type":"migliore","uci":"e1e8"} [5] {"a":"e1e8","b":"c2c3","distacco":"minimo","pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":46.40718562874252,"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","top":true,"type":"frequenza","uci":"c2c3"} [7] {"level":5,"percent":87.74193548387098,"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"e8e1"} [8] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","type":"migliore","uci":"e8e1"}

## Posizione 341: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1 Re8 11. c3

- FEN: `r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.19: Rxe1 Qxe1 Ne8 Bf4 d5 Bd3 a5 Nd2 g6 Nf3
  - +0.21: a5 Bf4 Rxe1 Qxe1 Ne8 Bd3 d5 Nd2 g6 Nf3
  - +0.22: c6 Bf4 Rxe1 Qxe1 Ne8 Bd3 d5 Nd2 g6 Nf3
- Fascia: 155 partite; vince il Bianco 32.3%, patta 25.2%, vince il Nero 42.6%
- Mosse più giocate: Rxe1 87.7%, b6 3.9%, c6 3.2%, Nf5 3.2%, a5 0.6%
- La tua mossa: **Rxe1** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero prende in e1 una torre con una sua torre, e l'avversario può riprendere [[f:1]]. Lasciando e8, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in e1 una torre con una sua torre, e l'avversario può riprendere [[f:1]]. Lasciando e8, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e8e1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'87,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d1e1]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e1","conto":"","pezzo":"r","preso":"r","riprende":"si"},"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","type":"effetto","uci":"e8e1"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","type":"effetto","uci":"e8e1"} [3] {"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","type":"migliore","uci":"e8e1"} [5] {"a":"e8e1","b":"a7a5","distacco":"minimo","pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":87.74193548387098,"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"e8e1"} [7] {"level":5,"percent":100,"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","top":true,"type":"frequenza","uci":"d1e1"} [8] {"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","type":"migliore","uci":"d1e1"}

## Posizione 349: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1 Re8 11. c3 Rxe1

- FEN: `r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.21: Qxe1 a5 Bf4 Ne8 d5 d6 Na3 Bd7 Qd2 h6
  - -4.97: Qd2 Re8 Qc2 g6 Nd2 a5 Bd3 b5 Nf3 Bb7
  - -5.16: Qc2 Nc4 b3 Nb6 Nd2 d6 Nf3 Re8 Bd3 h6
  - -6.51: Qd3 Rxc1 Qd2 Rxf1+ Kxf1 b6 Kg1 Bb7 Qd3 Be4
  - -7.03: Qf3 Rxc1 Qe3 Rc2 Bd3 Rxb2 Qc1 Rb6 Nd2 Ne8
- Fascia: 136 partite; vince il Bianco 30.9%, patta 25.0%, vince il Nero 44.1%
- Mosse più giocate: Qxe1 100.0%
- Avversario: **Qxe1** (100.0%, 136 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende in e1 una torre con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case e4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in e1 una torre con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case e4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:d1d2]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:d1e1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 100% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:d6e8]], che compare nel 66,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d6f5]] [[f:8]], che controlla la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e1","conto":"uguale","pezzo":"q","preso":"r","riprende":"no"},"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","type":"effetto","uci":"d1e1"} [2] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"e1","pezzo":"q"},"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","type":"effetto","uci":"d1e1"} [3] {"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","type":"migliore","uci":"d1e1"} [5] {"a":"d1e1","b":"d1d2","distacco":"sensibile","pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":100,"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNBQrBK1 w - -","top":true,"type":"frequenza","uci":"d1e1"} [7] {"level":5,"percent":66.17647058823529,"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","top":true,"type":"frequenza","uci":"d6e8"} [8] {"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","type":"migliore","uci":"d6f5"} [9] {"kind":"controlla-centro","params":{"case":"d4","da":"f5","pezzo":"n"},"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","type":"effetto","uci":"d6f5"}

## Posizione 357: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1 Re8 11. c3 Rxe1 12. Qxe1

- FEN: `r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-cloud-eval`:
  - +0.10: Nf5 Nd2 d5 Nf3 Nd6 Bf4 Bf5 Qd2 a5 Re1
  - +0.10: Qe7 Qxe7 Bxe7 a4 Ne8 a5 c6 h3 d5 Nd2
  - +0.11: c6 Bf4 Ne8 Nd2 d5 Qe3 Bf5 Re1 Nd6 Be5
  - +0.13: Ne8 Bf4 d5 Nd2 c6 Bd3 g6 Nf3 Ng7 Qd2
  - +0.21: a5 Bf4 Ne8 Nd2 d5 Bd3 g6 h3 Ng7 Qe2
- Fascia: 136 partite; vince il Bianco 30.9%, patta 25.0%, vince il Nero 44.1%
- Mosse più giocate: Ne8 66.2%, Nf5 10.3%, Qe7 9.6%, Qe8 7.4%, b6 3.7%
- La tua mossa: **Nf5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo in f5 tiene d'occhio la casa d4 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f5 tiene d'occhio la casa d4 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d8e7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:d6f5]] si vede nel 10,3% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"f5","pezzo":"n"},"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","type":"effetto","uci":"d6f5"} [2] {"pos":"r1bq2k1/pppp1ppp/5b2/5n2/3P4/2P5/PP3PPP/RNB1QBK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","type":"migliore","uci":"d6f5"} [4] {"a":"d6f5","b":"d8e7","distacco":"minimo","pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":10.294117647058822,"pos":"r1bq2k1/pppp1ppp/3n1b2/8/3P4/2P5/PP3PPP/RNB1QBK1 b - -","type":"frequenza","uci":"d6f5"} [6] {"pos":"r1bq2k1/pppp1ppp/5b2/5n2/3P4/2P5/PP3PPP/RNB1QBK1 w - -","type":"migliore","uci":"c1f4"} [7] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bq2k1/pppp1ppp/5b2/5n2/3P4/2P5/PP3PPP/RNB1QBK1 w - -","type":"effetto","uci":"c1f4"}

## Posizione 364: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1 Re8 11. c3 Rxe1 12. Qxe1 Nf5

- FEN: `r1bq2k1/pppp1ppp/5b2/5n2/3P4/2P5/PP3PPP/RNB1QBK1 w - -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.24: Bf4 d6 Bd3 Be6 Nd2 Bg5 Qe4 d5 Qe5 Bxf4
  - +0.21: h3 d5 Bf4 Nd6 Nd2 a5 a4 Bf5 Nf3 c6
  - +0.20: a4 d5 Nd2 a5 Nf3 Nd6 h3 Bf5 Bf4 c6
  - +0.17: Nd2 d5 Nf3 Nd6 Bf4 Bf5 a4 a5 h3 c6
  - +0.14: Qd1 d5 Nd2 c6 a4 a5 Nf3 Nd6 Bf4 Bg4
- Fascia: 14 partite; vince il Bianco 14.3%, patta 50.0%, vince il Nero 35.7%
- Mosse più giocate: Bf4 42.9%, Nd2 28.6%, Bd3 21.4%, d5 7.1%
- Fine della linea: dati-insufficienti
