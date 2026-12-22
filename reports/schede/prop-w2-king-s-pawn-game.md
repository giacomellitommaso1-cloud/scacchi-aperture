# Scheda dei fatti: King's Pawn Game (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w2-king-s-pawn-game` (classica-tattica), albero `w2-king-s-pawn-game`
- Metriche: solidità 3 cp, popolarità 68.8%, posizioni da imparare 23, copertura alla mossa 5 8.1%, S 0.16, T 0.00
- Contro: Confronto con un'altra proposta: dopo 5 tue mosse il repertorio copre il 8,1% delle partite della fascia, rispetto al 18,4% di King's Knight Opening [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w2-king-s-pawn-game","type":"metrica","value":0.0805902342731552} [2] {"metric":"coverage5","treeId":"w2-king-s-knight-opening","type":"metrica","value":0.18395161292313575}

## Obiettivo e piani

Scheda non ancora disponibile per questa apertura.

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `repertori-l2`: scripts/data-repertori.ts, scaricata il 2026-12-18T01:37:51.196Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
- La tua mossa: **e4** (regola: identita)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «King's Pawn Game» [[f:1]]. Il Bianco ha un pedone in e4, una casa del centro [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «King's Pawn Game» [[f:1]]. Il Bianco ha un pedone in e4, una casa del centro [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. La mossa [[l:P:e2e4]] compare nel 68,8% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"596d40279b","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"nome"} [2] {"kind":"centro","params":{"casa":"e4","lato":"bianco"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [5] {"level":2,"percent":68.7772562996538,"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e2e4"}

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
- Avversario: **e5** (60.0%, 23393442 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «King's Pawn Game» [[f:1]]. Il Nero ha un pedone in e5, una casa del centro [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Questa mossa porta alla posizione chiamata «King's Pawn Game» [[f:1]]. Il Nero ha un pedone in e5, una casa del centro [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:e7e5]] si gioca nel 60% dei casi [[f:5]].
  - Fatti: [1] {"openingId":"83ef9e2dee","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [2] {"kind":"centro","params":{"casa":"e5","lato":"nero"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [5] {"level":2,"percent":60.0237314154908,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e5"}
- Avversario: **d5** (9.5%, 3683409 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Difesa Scandinava» [[f:1]]. Il pedone in d5 sta attaccando il pedone in e4 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Difesa Scandinava» [[f:1]]. Il pedone in d5 sta attaccando il pedone in e4 [[f:2]]. Il Nero ha un pedone in d5, una casa del centro [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. Qui l'analisi indica come prima scelta [[l:P:e7e5]] [[f:5]]. La mossa [[l:P:d7d5]] compare nel 9,5% delle partite di questa fascia [[f:6]].
  - Fatti: [1] {"openingId":"b0ce1978c2","pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"e4","da":"d5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"statico"} [3] {"kind":"centro","params":{"casa":"d5","lato":"nero"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"statico"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [6] {"level":2,"percent":9.451022748572079,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d5"}
- Avversario: **c5** (7.7%, 2988364 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Difesa Siciliana» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Difesa Siciliana» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Qui l'analisi indica come prima scelta [[l:P:e7e5]] [[f:3]]. La mossa [[l:P:c7c5]] compare nel 7,7% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [2] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [4] {"level":2,"percent":7.667651391690105,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c7c5"}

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
- La tua mossa: **d3** (regola: identita)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «King's Pawn Game: Leonardis Variation» [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «King's Pawn Game: Leonardis Variation» [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Qui l'analisi indica come prima scelta [[l:P:g1f3]] [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:d2d3]] si gioca nel 2,2% dei casi [[f:4]].
  - Fatti: [1] {"openingId":"1c125a565a","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [2] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"level":2,"percent":2.2480056801785055,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d3"}

## Posizione 3: 1. e4 d5

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.59: exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6
  - 0.00: e5 c5 c3 Bf5 d4 e6 Bb5+ Nd7 Ne2 a6
  - 0.00: d3 dxe4 dxe4 Qxd1+ Kxd1 Nc6 Nf3 e5 Bd3 Bc5
- Fascia: 3672029 partite; vince il Bianco 50.9%, patta 4.1%, vince il Nero 45.0%
- Mosse più giocate: exd5 52.5%, e5 19.9%, Nc3 8.2%, Nf3 5.7%, d3 3.6%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il pedone in d5 è indifeso [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d5 è indifeso [[f:1]]. Il Bianco ha un pedone in d5, una casa del centro [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:e4d5]] si gioca nel 52,5% dei casi [[f:5]].
  - Fatti: [1] {"kind":"indifeso","params":{"casa":"d5"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"statico"} [2] {"kind":"centro","params":{"casa":"d5","lato":"bianco"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [5] {"level":2,"percent":52.528098225803774,"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e4d5"}

## Posizione 4: 1. e4 c5

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
  - +0.27: Nc3 d6 Nf3 e5 Bc4 Be7 d3 Nc6 O-O Nf6
  - +0.07: Be2 Nc6 Nf3 Nf6 Nc3 e5 O-O Be7 Re1 O-O
- Fascia: 2980059 partite; vince il Bianco 46.6%, patta 3.7%, vince il Nero 49.7%
- Mosse più giocate: Nf3 40.9%, Bc4 19.0%, d4 11.7%, Nc3 9.3%, c3 3.8%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:1]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:1]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. La mossa [[l:P:g1f3]] compare nel 40,9% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"1c0bde5867","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [2] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"}

## Posizione 5: 1. e4 e5 2. d3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.08: Nc6 Nc3 Bb4 Ne2 Nge7 a3 Bxc3+ Nxc3 d5 exd5
  - -0.06: Nf6 f4 exf4 Bxf4 Nc6 Be2 Bc5 Nc3 d5 e5
  - 0.00: Bc5 Nf3 d6 Nc3 Nc6 Na4 Nge7 Be2 O-O Nxc5
  - +0.12: d5 exd5 Qxd5 Nc3 Bb4 Ne2 Nc6 a3 Bxc3+ Nxc3
- Fascia: 556745 partite; vince il Bianco 45.9%, patta 4.6%, vince il Nero 49.4%
- Mosse più giocate: Nc6 32.8%, Nf6 25.6%, Bc5 11.4%, d6 8.6%, d5 8.1%
- Avversario: **Nc6** (32.8%, 182703 partite, solida)
  - Base (mossa): Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. La mossa [[l:P:b8c6]] compare nel 32,8% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"sviluppo","params":{"lato":"nero","sviluppati":1},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"statico"} [2] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [4] {"level":2,"percent":32.81628034378396,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"b8c6"}
- Avversario: **Nf6** (25.6%, 142433 partite, solida)
  - Base (mossa): Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Qui l'analisi indica come prima scelta [[l:P:b8c6]] [[f:3]]. La mossa [[l:P:g8f6]] compare nel 25,6% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"sviluppo","params":{"lato":"nero","sviluppati":1},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"statico"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [4] {"level":2,"percent":25.58316644065057,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"}
- Avversario: **Bc5** (11.4%, 63747 partite, solida)
  - Base (mossa): Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. In questa posizione l'analisi preferisce [[l:P:b8c6]] [[f:3]]. La mossa [[l:P:f8c5]] compare nel 11,4% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"sviluppo","params":{"lato":"nero","sviluppati":1},"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"statico"} [2] {"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [4] {"level":2,"percent":11.449945666328391,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"f8c5"}
- Avversario: **d6** (8.6%, 47987 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. In questa posizione l'analisi preferisce [[l:P:b8c6]] [[f:2]]. La mossa [[l:P:d7d6]] compare nel 8,6% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [3] {"level":2,"percent":8.6192062793559,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d6"}
- Avversario: **d5** (8.1%, 44995 partite, solida)
  - Base (mossa): Il pedone in d5 attacca il pedone in e4 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d5 attacca il pedone in e4 [[f:1]]. Il Nero ha un pedone in d5, una casa del centro [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. In questa posizione l'analisi preferisce [[l:P:b8c6]] [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:d7d5]] si gioca nel 8,1% dei casi [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e4","da":"d5"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"statico"} [2] {"kind":"centro","params":{"casa":"d5","lato":"nero"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"level":2,"percent":8.081796872895133,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d5"}

## Posizione 6: 1. e4 d5 2. exd5

- FEN: `rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.51: Nf6 Nf3 Nxd5 d4 e6 Be2 c5 O-O cxd4 Nxd4
  - +0.62: Qxd5 Nc3 Qd6 Nf3 Nc6 d4 Nf6 Nb5 Qd8 c4
  - +0.66: c6 dxc6 Nxc6 Bc4 Nf6 Nf3 Bg4 O-O e5 h3
  - +0.89: g6 Bb5+ Bd7 Bc4 Bg7 Nc3 Nf6 Nf3 Bc8 Ne5
  - +1.11: e5 dxe6 Bxe6 Nf3 Nf6 d4 c5 Bb5+ Nc6 O-O
- Fascia: 1924833 partite; vince il Bianco 54.4%, patta 4.0%, vince il Nero 41.6%
- Mosse più giocate: Qxd5 78.9%, Nf6 12.5%, c6 3.4%, e6 2.9%, e5 0.7%
- Avversario: **Qxd5** (78.9%, 1518578 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. In questa posizione l'analisi preferisce [[l:P:g8f6]] [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:d8d5]] si gioca nel 78,9% dei casi [[f:4]].
  - Fatti: [1] {"openingId":"044813f576","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [2] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [4] {"level":2,"percent":78.89401314295837,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d8d5"}

## Posizione 7: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 1229375 partite; vince il Bianco 48.1%, patta 3.7%, vince il Nero 48.2%
- Mosse più giocate: Nc6 47.5%, d6 24.2%, e6 13.8%, g6 5.2%, a6 2.8%
- Avversario: **Nc6** (47.5%, 584454 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:1]]. Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:1]]. Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Qui l'analisi indica come prima scelta [[l:P:d7d6]] [[f:4]]. La mossa [[l:P:b8c6]] compare nel 47,5% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"d7f88454cc","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [2] {"kind":"sviluppo","params":{"lato":"nero","sviluppati":1},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"}

## Posizione 8: 1. e4 e5 2. d3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.04: a3 d5 exd5 Qxd5 Nc3 Qe6 Nf3 Bd7 g3 Nd4
  - -0.04: Nc3 Bb4 Ne2 Nge7 a3 Bxc3+ Nxc3 d5 exd5 Nxd5
  - -0.14: Nf3 Nf6 c4 Bc5 Be2 d6 Nc3 Bg4 Nd2 Bxe2
- Fascia: 189122 partite; vince il Bianco 45.3%, patta 4.5%, vince il Nero 50.1%
- Mosse più giocate: Nf3 35.5%, c3 13.1%, Nc3 13.0%, f4 8.7%, Be3 5.7%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. La mossa [[l:P:a2a3]] compare nel 4,2% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a2a3"} [3] {"level":2,"percent":4.163978807330718,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"a2a3"}

## Posizione 9: 1. e4 e5 2. d3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.01: f4 exf4 Be2 Nc6 Bxf4 h6 Bg3 Be7 Nc3 O-O
  - 0.00: Nf3 Nc6 g3 Bc5 Bg2 d5 exd5 Nxd5 c3 O-O
  - -0.12: c4 Bc5 Nf3 d6 h3 Nc6 Be2 h6 Be3 Nh7
  - -0.15: Be2 d5 Nf3 Nc6 Nbd2 Bd6 c3 O-O O-O h6
  - -0.17: Nd2 d5 Ngf3 Nc6 c3 Bd6 Be2 O-O O-O h6
- Fascia: 153610 partite; vince il Bianco 45.6%, patta 4.6%, vince il Nero 49.8%
- Mosse più giocate: Nf3 32.1%, Nc3 12.6%, Bg5 11.4%, f4 8.4%, h3 6.9%
- La tua mossa: **f4** (regola: migliore)
  - Base (mossa): Il pedone in f4 attacca il pedone in e5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in f4 attacca il pedone in e5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:f2f4]] si gioca nel 8,4% dei casi [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e5","da":"f4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"statico"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [4] {"level":2,"percent":8.358179806002214,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f2f4"}

## Posizione 10: 1. e4 e5 2. d3 Bc5

- FEN: `rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.19: Nf3 d6 Nc3 Nc6 Na4 h6 Be2 Nge7 c3 Bb6
  - 0.00: c3 d5 Nf3 Nc6 Qa4 dxe4 dxe4 Nf6 Be2 Qe7
  - 0.00: g3 Nf6 Bg2 d6 Ne2 Ng4 O-O h5 h4 Nc6
- Fascia: 63634 partite; vince il Bianco 45.1%, patta 4.2%, vince il Nero 50.7%
- Mosse più giocate: Nf3 34.2%, Be3 11.6%, Nc3 9.1%, f4 6.3%, c3 5.4%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 attacca il pedone in e5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in f3 attacca il pedone in e5 [[f:1]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:g1f3]] si gioca nel 34,2% dei casi [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e5","da":"f3"},"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R b KQkq -","type":"statico"} [2] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R b KQkq -","type":"statico"} [3] {"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"level":2,"percent":34.18141245246252,"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"}

## Posizione 11: 1. e4 e5 2. d3 d6

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.19: f4 g6 Nf3 Bg7 fxe5 dxe5 c3 c5 Na3 Nc6
  - +0.18: g3 g6 c4 c5 Nc3 Nc6 Bg2 a6 a3 Bg7
  - +0.16: Nc3 Nc6 Nf3 g6 Bg5 Be7 Be3 Nf6 g3 d5
  - +0.16: c4 c5 Nc3 Nc6 g3 g6 Bg2 a6 a3 Bg7
  - +0.08: Ne2 c6 Ng3 Nf6 d4 exd4 Qxd4 Be7 Be2 O-O
- Fascia: 51928 partite; vince il Bianco 48.3%, patta 5.3%, vince il Nero 46.3%
- Mosse più giocate: Nf3 33.8%, Nc3 13.9%, f4 9.0%, h3 6.9%, Be2 5.5%
- La tua mossa: **f4** (regola: migliore)
  - Base (mossa): Il pedone in f4 sta attaccando il pedone in e5 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in f4 sta attaccando il pedone in e5 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la indica come la mossa migliore [[f:3]]. La mossa [[l:P:f2f4]] compare nel 9% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e5","da":"f4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"statico"} [2] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [4] {"level":2,"percent":8.983592666769374,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f2f4"}

## Posizione 12: 1. e4 e5 2. d3 d5

- FEN: `rnbqkbnr/ppp2ppp/8/3pp3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.04: exd5 Qxd5 Nc3 Qd8 f4 exf4 Bxf4 Nf6 d4 Bd6
  - 0.00: Nf3 dxe4 Nxe5 Nf6 Be3 Be6 Qd2 Nbd7 Nxd7 Qxd7
  - -0.11: Nd2 Nc6 Ngf3 a5 Be2 g6 O-O Bg7 exd5 Qxd5
- Fascia: 53906 partite; vince il Bianco 45.8%, patta 4.8%, vince il Nero 49.4%
- Mosse più giocate: exd5 31.8%, Nf3 17.4%, Nc3 14.0%, f3 9.7%, f4 4.8%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il pedone in d5 resta indifeso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d5 resta indifeso [[f:1]]. Il Bianco ha un pedone in d5, una casa del centro [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:e4d5]] si gioca nel 31,8% dei casi [[f:5]].
  - Fatti: [1] {"kind":"indifeso","params":{"casa":"d5"},"pos":"rnbqkbnr/ppp2ppp/8/3Pp3/8/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"statico"} [2] {"kind":"centro","params":{"casa":"d5","lato":"bianco"},"pos":"rnbqkbnr/ppp2ppp/8/3Pp3/8/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/ppp2ppp/8/3Pp3/8/3P4/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [5] {"level":2,"percent":31.78124884057433,"pos":"rnbqkbnr/ppp2ppp/8/3pp3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e4d5"}

## Posizione 13: 1. e4 d5 2. exd5 Qxd5

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.52: Nc3 Qd6 Nf3 Nf6 d4 c6 Bd3 Bg4 Be3 Nbd7
  - +0.30: Nf3 Bg4 Nc3 Qe6+ Qe2 Qxe2+ Bxe2 Nc6 h3 Bh5
  - +0.16: d4 e5 Nc3 Qxd4 Qxd4 exd4 Nb5 Bb4+ Bd2 Bxd2+
  - 0.00: h3 c5 Nf3 Nc6 Nc3 Qd8 Bb5 Bd7 O-O e6
  - 0.00: d3 Bf5 Nf3 Nc6 Nc3 Qd7 d4 Nb4 Bb5 Nxc2+
- Fascia: 1517456 partite; vince il Bianco 55.2%, patta 4.1%, vince il Nero 40.7%
- Mosse più giocate: Nc3 82.9%, Nf3 6.9%, d4 3.8%, Qf3 1.7%, c4 1.6%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 sta attaccando la donna in d5 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo in c3 sta attaccando la donna in d5 [[f:1]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. La mossa [[l:P:b1c3]] compare nel 82,9% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"d5","da":"c3"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"statico"} [2] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"statico"} [3] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"level":2,"percent":82.8563727712698,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"}

## Posizione 14: 1. e4 c5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Bb5 d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4
  - +0.19: d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5
  - +0.16: Nc3 e5 Bc4 Be7 d3 d6 Nd2 Nf6 Nf1 Bg4
- Fascia: 583717 partite; vince il Bianco 48.1%, patta 3.7%, vince il Nero 48.2%
- Mosse più giocate: Bc4 33.6%, d4 24.3%, Nc3 16.1%, Bb5 11.4%, c3 7.2%
- La tua mossa: **Bb5** (regola: migliore)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack» [[f:1]]. L'alfiere in b5 sta attaccando il cavallo in c6 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack» [[f:1]]. L'alfiere in b5 sta attaccando il cavallo in c6 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:f1b5]] si gioca nel 11,4% dei casi [[f:5]].
  - Fatti: [1] {"openingId":"744c0b8024","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"c6","da":"b5"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [5] {"level":2,"percent":11.362184072076023,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 15: 1. e4 e5 2. d3 Nc6 3. a3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -0.08: d5 exd5 Qxd5 Nc3 Qd6 Nf3 Be6 Be2 f5 O-O
  - -0.07: g6 Nf3 Bg7 b4 Nd4 Nxd4 exd4 Nd2 Ne7 Be2
  - -0.02: Nf6 c4 a5 Be3 g6 Nc3 d6 Be2 Bg7 Nf3
- Fascia: 8423 partite; vince il Bianco 48.5%, patta 4.6%, vince il Nero 46.9%
- Mosse più giocate: Nf6 48.4%, Bc5 21.0%, d6 7.7%, d5 5.5%, Nd4 4.1%
- Avversario: **Nf6** (48.4%, 4077 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. Qui l'analisi indica come prima scelta [[l:P:d7d5]] [[f:2]]. La mossa [[l:P:g8f6]] compare nel 48,4% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [3] {"level":2,"percent":48.403181764217024,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"}
- Avversario: **Bc5** (21.0%, 1770 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. Qui l'analisi indica come prima scelta [[l:P:d7d5]] [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:f8c5]] si gioca nel 21% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [3] {"level":2,"percent":21.013890537813133,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"f8c5"}

## Posizione 16: 1. e4 e5 2. d3 Nf6 3. f4

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: Nc6 fxe5 Nxe5 Nf3 Nxf3+ Qxf3 c6 Nc3 Bc5 Be2
  - 0.00: exf4 Bxf4 Nc6 Be2 h6 c4 Bc5 Nc3 O-O Nf3
  - +0.18: d5 fxe5 Ng4 d4 dxe4 Bb5+ c6 Bc4 b5 Be2
- Fascia: 13708 partite; vince il Bianco 48.8%, patta 3.9%, vince il Nero 47.3%
- Mosse più giocate: exf4 37.2%, Nc6 22.4%, d6 22.2%, d5 5.8%, Bd6 4.4%
- Avversario: **exf4** (37.2%, 5101 partite, solida)
  - Base (mossa): Il pedone in f4 resta indifeso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in f4 resta indifeso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. In questa posizione l'analisi preferisce [[l:P:b8c6]] [[f:3]]. La mossa [[l:P:e5f4]] compare nel 37,2% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"indifeso","params":{"casa":"f4"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/4Pp2/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"statico"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/4Pp2/3P4/PPP3PP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [4] {"level":2,"percent":37.211847096585934,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e5f4"}
- Avversario: **Nc6** (22.4%, 3066 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. È anche la mossa migliore in questa posizione [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:b8c6]] si gioca nel 22,4% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [3] {"level":2,"percent":22.36650131310184,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"frequenza","uci":"b8c6"}
- Avversario: **d6** (22.2%, 3041 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. In questa posizione l'analisi preferisce [[l:P:b8c6]] [[f:2]]. La mossa [[l:P:d7d6]] compare nel 22,2% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [3] {"level":2,"percent":22.18412605777648,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d6"}

## Posizione 17: 1. e4 e5 2. d3 Bc5 3. Nf3

- FEN: `rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - -0.03: d6 c3 Nf6 g3 O-O Bg2 Re8 O-O a5 Re1
  - +0.23: Qe7 Nc3 Nf6 Be2 d6 Na4 Bb6 O-O Ba5 c3
  - +0.38: d5 Nxe5 dxe4 dxe4 Bxf2+ Kxf2 Qxd1 Bb5+ Qd7 Nc3
  - +0.38: Nc6 Nxe5 Bxf2+ Kxf2 Nxe5 Nc3 Qf6+ Ke1 d6 Be2
  - +0.40: Qf6 c3 Nc6 b4 Bb6 b5 Na5 Be2 Ne7 O-O
- Fascia: 31018 partite; vince il Bianco 47.3%, patta 4.3%, vince il Nero 48.5%
- Mosse più giocate: d6 29.9%, Nc6 24.9%, Nf6 20.4%, Qf6 8.4%, h6 3.0%
- Avversario: **d6** (29.9%, 9275 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. La mossa [[l:P:d7d6]] compare nel 29,9% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"rnbqk1nr/ppp2ppp/3p4/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [3] {"level":2,"percent":29.901992391514604,"pos":"rnbqk1nr/pppp1ppp/8/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"}

## Posizione 18: 1. e4 e5 2. d3 d6 3. f4

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/4PP2/3P4/PPP3PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.08: Nc6 Nf3 f5 Nc3 Nf6 g3 Be7 Bg2 O-O O-O
  - +0.11: Be7 Nc3 f5 Nf3 Nc6 g3 Nf6 Bg2 O-O O-O
  - +0.12: f5 Nf3 Nf6 Nc3 Nc6 g3 Be7 Bg2 O-O O-O
- Fascia: 6468 partite; vince il Bianco 52.4%, patta 3.9%, vince il Nero 43.7%
- Mosse più giocate: exf4 25.3%, Nc6 22.7%, Nf6 15.1%, f6 11.8%, f5 5.7%
- Fine della linea: copertura

## Posizione 19: 1. e4 e5 2. d3 d5 3. exd5

- FEN: `rnbqkbnr/ppp2ppp/8/3Pp3/8/3P4/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - +0.07: Qxd5 Nc3 Bb4 Nf3 Nc6 Be2 Nf6 O-O Qd8 a3
  - +0.30: Nf6 c4 c6 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 O-O Be2
  - +0.30: Nf6 c4 c6 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 O-O Be2
  - +0.32: Bc5 Nc3 Nf6 Nf3 O-O Be2 Nxd5 Nxe5 Re8 Nxd5
  - +0.32: Bc5 Nc3 Nf6 Nf3 O-O Be2 Nxd5 Nxe5 Re8 Nxd5
- Fascia: 17274 partite; vince il Bianco 49.5%, patta 4.9%, vince il Nero 45.6%
- Mosse più giocate: Qxd5 84.1%, Nf6 7.9%, c6 3.3%, Bc5 1.1%, Bd6 0.6%
- Avversario: **Qxd5** (84.1%, 14522 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. La mossa [[l:P:d8d5]] compare nel 84,1% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"rnb1kbnr/ppp2ppp/8/3qp3/8/3P4/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/ppp2ppp/8/3Pp3/8/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [3] {"level":2,"percent":84.06854231793447,"pos":"rnbqkbnr/ppp2ppp/8/3Pp3/8/3P4/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d8d5"}

## Posizione 20: 1. e4 d5 2. exd5 Qxd5 3. Nc3

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.62: Qa5 d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4
  - +0.64: Qd6 Nf3 Nf6 d4 g6 Be2 a6 Be3 Bg7 Qd2
  - +0.67: Qd8 d4 Nf6 Nf3 e6 Bg5 Be7 Qd3 Nbd7 O-O-O
  - +0.93: Qe5+ Be2 Bg4 d4 Bxe2 Ngxe2 Qa5 b4 Qh5 Qd3
  - +1.01: Qd7 Nf3 e6 d4 Nc6 Bd3 Nb4 Bc4 Nf6 O-O
- Fascia: 1257288 partite; vince il Bianco 56.1%, patta 4.0%, vince il Nero 39.9%
- Mosse più giocate: Qa5 27.6%, Qd8 24.5%, Qe6+ 21.3%, Qe5+ 17.2%, Qd6 3.4%
- Avversario: **Qa5** (27.6%, 347338 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Main Line» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Main Line» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la indica come la mossa migliore [[f:3]]. La mossa [[l:P:d5a5]] compare nel 27,6% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"openingId":"33cef29365","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [2] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"} [4] {"level":2,"percent":27.625969547152284,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5a5"}

## Posizione 21: 1. e4 c5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.28: g6 Bxc6 dxc6 d3 Qc7 a4 a5 O-O Nf6 Na3
  - +0.33: e6 O-O Nd4 Nxd4 cxd4 c3 a6 Be2 Bc5 Na3
  - +0.38: d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 66875 partite; vince il Bianco 50.0%, patta 3.8%, vince il Nero 46.1%
- Mosse più giocate: a6 20.4%, g6 17.1%, e6 15.1%, d6 10.6%, Nf6 9.9%
- Fine della linea: copertura

## Posizione 22: 1. e4 e5 2. d3 Nc6 3. a3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - 0.00: c4 a5 Be3 d6 Nc3 g6 Nf3 Bg7 Be2 O-O
  - -0.16: Nc3 d5 Bg5 d4 Nd5 Qd6 Nxf6+ gxf6 Bd2 f5
  - -0.24: Be2 d5 exd5 Nxd5 Nf3 g6 d4 e4 Ne5 Bg7
  - -0.26: Bg5 h6 Bxf6 Qxf6 Nc3 Bc5 Nf3 Nd4 Nd5 Nxf3+
  - -0.27: Nf3 d5 exd5 Nxd5 Be2 g6 d4 e4 Ne5 Bg7
- Fascia: 6340 partite; vince il Bianco 48.0%, patta 4.8%, vince il Nero 47.2%
- Mosse più giocate: h3 37.6%, Bg5 15.1%, Nc3 12.4%, Nf3 9.1%, c3 8.7%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:c2c4]] si gioca nel 0,9% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [3] {"level":2,"percent":0.8675078864353312,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c4"}

## Posizione 23: 1. e4 e5 2. d3 Nc6 3. a3 Bc5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - 0.00: b4 Bb6 Nf3 d6 Nc3 f5 Nd5 Nge7 Nxb6 axb6
  - 0.00: Nf3 Nf6 b4 Bb6 Be2 d6 O-O O-O c3 Be6
  - -0.06: Be2 a5 Nf3 d6 O-O Nf6 c4 Nd4 Be3 Nxf3+
  - -0.10: Nc3 a5 Nf3 d6 Be3 Nf6 Qd2 Nd4 Ne2 Ne6
  - -0.21: Be3 d6 Nf3 Nf6 Be2 a5 O-O O-O Nc3 Bxe3
- Fascia: 2090 partite; vince il Bianco 47.3%, patta 4.3%, vince il Nero 48.5%
- Mosse più giocate: h3 22.4%, Nf3 16.4%, Nc3 16.0%, b4 15.2%, c3 6.4%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca l'alfiere in c5 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in b4 attacca l'alfiere in c5 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la indica come la mossa migliore [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:b2b4]] si gioca nel 15,2% dei casi [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"c5","da":"b4"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/1P2P3/P2P4/2P2PPP/RNBQKBNR b KQkq -","type":"statico"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/1P2P3/P2P4/2P2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b2b4"} [4] {"level":2,"percent":15.167464114832535,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/P2P4/1PP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b2b4"}

## Posizione 24: 1. e4 e5 2. d3 Nf6 3. f4 exf4

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/4Pp2/3P4/PPP3PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.09: Bxf4 Nc6 Be2 h6 c4 Bc5 Nc3 d6 Nf3 g5
  - +0.04: Be2 Nc6 Bxf4 Bc5 Nc3 O-O e5 Ne8 Nf3 Nd4
  - -0.54: Nf3 d5 Bxf4 Nc6 Nbd2 Bc5 c3 O-O Qc2 Nh5
- Fascia: 5453 partite; vince il Bianco 49.1%, patta 4.1%, vince il Nero 46.9%
- Mosse più giocate: Bxf4 94.4%, Nf3 3.2%, e5 1.1%, Nc3 0.3%, Qf3 0.2%
- La tua mossa: **Bxf4** (regola: migliore)
  - Base (mossa): Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:c1f4]] si gioca nel 94,4% dei casi [[f:4]].
  - Fatti: [1] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"rnbqkb1r/pppp1ppp/5n2/8/4PB2/3P4/PPP3PP/RN1QKBNR b KQkq -","type":"statico"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/4PB2/3P4/PPP3PP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/4Pp2/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"migliore","uci":"c1f4"} [4] {"level":2,"percent":94.406748578764,"pos":"rnbqkb1r/pppp1ppp/5n2/8/4Pp2/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"}

## Posizione 25: 1. e4 e5 2. d3 Nf6 3. f4 Nc6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.02: fxe5 Nxe5 Nf3 Nxf3+ Qxf3 c6 Nc3 Bc5 Ne2 O-O
  - -0.39: c4 Bb4+ Nc3 d6 Be2 a5 Be3 Nd4 Nf3 Bc5
  - -0.41: Nc3 exf4 Bxf4 d5 Nxd5 Nxd5 exd5 Qxd5 c3 g5
- Fascia: 6047 partite; vince il Bianco 46.7%, patta 3.9%, vince il Nero 49.4%
- Mosse più giocate: f5 31.2%, fxe5 28.0%, Nf3 25.7%, Nc3 6.2%, c3 1.6%
- La tua mossa: **fxe5** (regola: migliore)
  - Base (mossa): Il pedone in e5 attacca il cavallo in f6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e5 attacca il cavallo in f6 [[f:1]]. Il pedone in e5 resta indifeso [[f:2]]. Il Bianco ha un pedone in e5, una casa del centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la indica come la mossa migliore [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:f4e5]] si gioca nel 28% dei casi [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"f6","da":"e5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/4P3/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"statico"} [2] {"kind":"indifeso","params":{"casa":"e5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/4P3/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"statico"} [3] {"kind":"centro","params":{"casa":"e5","lato":"bianco"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/4P3/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"statico"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/4P3/3P4/PPP3PP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"migliore","uci":"f4e5"} [6] {"level":2,"percent":28.03042831155945,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f4e5"}

## Posizione 26: 1. e4 e5 2. d3 Nf6 3. f4 d6

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.29: Nf3 exf4 Bxf4 Be7 Nc3 O-O d4 Nc6 Be2 d5
  - +0.17: Nc3 c5 g3 exf4 Bxf4 Nc6 Nge2 Be7 Bg2 O-O
  - +0.16: Be2 exf4 Nf3 c5 Bxf4 Be7 c4 O-O O-O Nc6
- Fascia: 4306 partite; vince il Bianco 48.4%, patta 4.1%, vince il Nero 47.4%
- Mosse più giocate: f5 34.3%, fxe5 27.6%, Nf3 22.9%, Nc3 6.3%, h3 2.6%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. La mossa [[l:P:g1f3]] compare nel 22,9% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/4PP2/3P1N2/PPP3PP/RNBQKB1R b KQkq -","type":"statico"} [2] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/4PP2/3P1N2/PPP3PP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"level":2,"percent":22.87505805852299,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/4PP2/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"}

## Posizione 27: 1. e4 e5 2. d3 Bc5 3. Nf3 d6

- FEN: `rnbqk1nr/ppp2ppp/3p4/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - 0.00: a4 Nf6 c3 a5 g3 O-O Bg2 Re8 O-O h6
  - 0.00: Nc3 a5 Be3 Bxe3 fxe3 Nf6 d4 Qe7 Bd3 O-O
  - -0.06: c3 Nf6 g3 a5 Bg2 O-O a4 Re8 O-O h6
  - -0.07: Be3 Qe7
  - -0.08: Be2 Nf6 O-O O-O h3 a5 c4 Nbd7 Nc3 c6
- Fascia: 9266 partite; vince il Bianco 45.4%, patta 4.5%, vince il Nero 50.1%
- Mosse più giocate: Nc3 27.0%, Be2 19.1%, Bg5 10.0%, Be3 8.2%, h3 7.3%
- La tua mossa: **a4** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. È anche la mossa migliore in questa posizione [[f:2]]. La mossa [[l:P:a2a4]] compare nel 0,4% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"rnbqk1nr/ppp2ppp/3p4/2b1p3/P3P3/3P1N2/1PP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqk1nr/ppp2ppp/3p4/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"a2a4"} [3] {"level":2,"percent":0.43168573278653144,"pos":"rnbqk1nr/ppp2ppp/3p4/2b1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"a2a4"}

## Posizione 28: 1. e4 e5 2. d3 d5 3. exd5 Qxd5

- FEN: `rnb1kbnr/ppp2ppp/8/3qp3/8/3P4/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.11: Nc3 Bb4 Nf3 Nc6 Be2 Nf6 O-O Qd8 a3 Bxc3
  - 0.00: Nf3 Nc6 Nc3 Qd6 d4 Bf5 d5 Nb4 Bb5+ c6
  - -0.22: Be3 Nc6 Nf3 Nf6 a3 Bf5 Nc3 Qd7 Qd2 O-O-O
- Fascia: 16392 partite; vince il Bianco 49.3%, patta 4.9%, vince il Nero 45.8%
- Mosse più giocate: Nc3 57.0%, Nf3 16.4%, c4 7.8%, Qf3 3.7%, Be3 2.1%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 attacca la donna in d5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in c3 attacca la donna in d5 [[f:1]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. La mossa [[l:P:b1c3]] compare nel 57% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"d5","da":"c3"},"pos":"rnb1kbnr/ppp2ppp/8/3qp3/8/2NP4/PPP2PPP/R1BQKBNR b KQkq -","type":"statico"} [2] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"rnb1kbnr/ppp2ppp/8/3qp3/8/2NP4/PPP2PPP/R1BQKBNR b KQkq -","type":"statico"} [3] {"pos":"rnb1kbnr/ppp2ppp/8/3qp3/8/2NP4/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kbnr/ppp2ppp/8/3qp3/8/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"level":2,"percent":57.003416300634456,"pos":"rnb1kbnr/ppp2ppp/8/3qp3/8/3P4/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"}

## Posizione 29: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.57: Nf3 c6 d4 Bf5 Ne5 Nf6 Bc4 e6 g4 Bg6
  - +0.54: d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4 Bg6
  - +0.40: Bc4 Nf6 Nf3 Bf5 d4 e6 Bd2 Bb4 a3 Bxc3
  - +0.34: a3 c6 d4 Nf6 Bd3 Bg4 Nf3 Bh5 O-O e6
  - +0.26: g3 Nf6 Nf3 e5 Bg2 Bb4 O-O O-O d3 Bxc3
- Fascia: 346955 partite; vince il Bianco 51.3%, patta 3.6%, vince il Nero 45.1%
- Mosse più giocate: Nf3 41.2%, d4 25.1%, d3 7.7%, Bc4 6.3%, Bb5+ 4.1%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:g1f3]] si gioca nel 41,2% dei casi [[f:3]].
  - Fatti: [1] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [3] {"level":2,"percent":41.181709443587785,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"}

## Posizione 30: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.05: Bc5 b4 Bd4 Ra2 d6 Nf3 O-O Be2 Bb6 O-O
  - 0.00: a5 Be3 g6 Be2 d6 Nf3 Bg7 Nc3 Bg4 O-O
  - +0.12: g6 g3 d6 Nc3 a5 Rb1 h5 h3 Nd7 b4
  - +0.13: d6 g3 g6 Nc3 a5 Rb1 h5 h3 Nd7 b4
  - +0.15: a6 Nf3 g6 Be2 d6 O-O Bg7 Nc3 O-O Be3
- Fascia: 1272 partite; vince il Bianco 51.0%, patta 3.7%, vince il Nero 45.3%
- Mosse più giocate: Bc5 49.1%, Nd4 17.6%, d6 16.5%, a6 2.8%, d5 2.8%
- Avversario: **Bc5** (49.1%, 624 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. È anche la mossa migliore in questa posizione [[f:2]]. La mossa [[l:P:f8c5]] compare nel 49,1% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f8c5"} [3] {"level":2,"percent":49.056603773584904,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2P1P3/P2P4/1P3PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"f8c5"}

## Posizione 31: 1. e4 e5 2. d3 Nc6 3. a3 Bc5 4. b4

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/1P2P3/P2P4/2P2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - -0.09: Bb6 Nf3 a5 b5 Nd4 Nxd4 Bxd4 c3 Bb6 Nd2
  - +0.10: Bd4 c3 Bb6 Nd2 d6 Nc4 Nge7 a4 d5 a5
  - +0.30: Be7 Nf3 d5 Nbd2 Nh6 c3 O-O Be2 a6 O-O
  - +0.43: Bf8 Nf3 g6 g3 Bg7 Bg2 Nge7 c3 d6 O-O
  - +0.50: Bd6 Nf3 Nf6 c4 O-O Bb2 a6 g3 Re8 Bg2
- Fascia: 317 partite; vince il Bianco 48.3%, patta 3.2%, vince il Nero 48.6%
- Mosse più giocate: Bd4 46.7%, Bb6 42.0%, Bd6 3.2%, Be7 2.5%, Nf6 1.6%
- Fine della linea: copertura

## Posizione 32: 1. e4 e5 2. d3 Nf6 3. f4 exf4 4. Bxf4

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/4PB2/3P4/PPP3PP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.09: Nc6 Be2 Bc5 Nc3 d5 e5 Nd7 Nf3 Nd4 Nxd5
  - 0.00: d5 e5 Nfd7 Nf3 f6 d4 fxe5 dxe5 c6 c4
  - +0.09: Bb4+ c3 Be7 Nf3 O-O Be2 d5 e5 Nh5 Be3
- Fascia: 5198 partite; vince il Bianco 49.3%, patta 3.9%, vince il Nero 46.7%
- Mosse più giocate: Nc6 25.2%, Bc5 20.3%, d6 16.1%, d5 13.1%, Bd6 9.2%
- Fine della linea: copertura

## Posizione 33: 1. e4 e5 2. d3 Nf6 3. f4 Nc6 4. fxe5

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4P3/4P3/3P4/PPP3PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - 0.00: Nxe5 Nf3 Nxf3+ Qxf3 c6 Be2 Be7 Nc3 O-O O-O
  - +1.95: Ng8 Nf3 d6 exd6 cxd6 Be2 g6 O-O Bg7 d4
  - +2.66: Nxe4 Nf3 Nc5 d4 Ne4 d5 Nxe5 Qe2 Bb4+ Bd2
- Fascia: 1693 partite; vince il Bianco 48.8%, patta 3.3%, vince il Nero 47.8%
- Mosse più giocate: Nxe5 98.5%, Ng8 0.4%, Ng4 0.3%, Nxe4 0.2%, Bc5 0.2%
- Avversario: **Nxe5** (98.5%, 1667 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:c6e5]] si gioca nel 98,5% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P4/PPP3PP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/4P3/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"migliore","uci":"c6e5"} [3] {"level":2,"percent":98.46426461901949,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/4P3/3P4/PPP3PP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c6e5"}

## Posizione 34: 1. e4 e5 2. d3 Nf6 3. f4 d6 4. Nf3

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/4p3/4PP2/3P1N2/PPP3PP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - +0.33: exf4 Be2 Be7 Bxf4 O-O c4 c5 Nc3 Nc6 O-O
  - +0.35: Nc6 Be2 g6 O-O Bg7 Qe1 O-O Nc3 h6 Kh1
  - +0.37: h6 Be2 Nc6 O-O exf4 Bxf4 g5 Bd2 Bg7 c4
- Fascia: 1433 partite; vince il Bianco 53.7%, patta 3.3%, vince il Nero 42.9%
- Mosse più giocate: Nc6 33.6%, Bg4 30.9%, exf4 11.8%, Be7 7.9%, g6 3.3%
- Fine della linea: copertura

## Posizione 35: 1. e4 e5 2. d3 Bc5 3. Nf3 d6 4. a4

- FEN: `rnbqk1nr/ppp2ppp/3p4/2b1p3/P3P3/3P1N2/1PP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 19, fonte `lichess-cloud-eval`:
  - -0.02: Nf6 c3 a5 g3 O-O Bg2 Re8 O-O c6 Re1
  - -0.01: a5 c3 Nf6 g3 O-O Bg2 Re8 O-O c6 Re1
  - +0.04: a6 c3 Ba7 Be2 Nc6 O-O Nf6 b4 O-O Nbd2
  - +0.11: Nc6 c3 a6 d4 Ba7 dxe5 Bg4 exd6 Nf6 Qd3
  - +0.19: f5 exf5 Bxf5 c3 a6 d4 exd4 cxd4 Bb4+ Nc3
- Fascia: 49 partite; vince il Bianco 61.2%, patta 2.0%, vince il Nero 36.7%
- Mosse più giocate: Bg4 32.7%, Nf6 20.4%, Nc6 14.3%, a5 12.2%, a6 8.2%
- Fine della linea: dati-insufficienti

## Posizione 36: 1. e4 e5 2. d3 d5 3. exd5 Qxd5 4. Nc3

- FEN: `rnb1kbnr/ppp2ppp/8/3qp3/8/2NP4/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.03: Qd8 f4 exf4 Bxf4 Nf6 Nf3 Nc6 d4 Bd6 Qe2+
  - +0.13: Bb4 Nf3 Nf6 Be2 Nc6 O-O Qd8 a3 Bd6 Ne4
  - +0.15: Qd6 d4 Qxd4 Qxd4 exd4 Nb5 Bb4+ Bd2 Bxd2+ Kxd2
- Fascia: 9356 partite; vince il Bianco 52.3%, patta 4.6%, vince il Nero 43.1%
- Mosse più giocate: Qd8 28.5%, Qa5 18.1%, Qd4 13.3%, Bb4 11.3%, Qe6 11.2%
- Fine della linea: copertura

## Posizione 37: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.39: Nf6 d4 Bf5 Ne5 c6 Bc4 e6 g4 Bg6 h4
  - +0.44: c6 d4 Bf5 Bd2 Nf6 Bc4 Nbd7 Qe2 Qc7 O-O-O
  - +0.62: a6 d4 Nf6 Be2 g6 O-O Bg7 Re1 O-O Ne5
  - +0.66: g6 Bc4 Nf6 d4 Bg7 O-O O-O Bd2 Qb6 h3
  - +0.80: Bf5 b4 Qb6 Nd5 Qd6 Ne3 Bg6 Nc4 Qd8 g3
- Fascia: 145065 partite; vince il Bianco 51.5%, patta 3.6%, vince il Nero 44.9%
- Mosse più giocate: Nf6 37.2%, Bg4 15.2%, c6 13.4%, Bf5 9.7%, e5 8.6%
- Fine della linea: copertura

## Posizione 38: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.03: b4 Bd4 Ra2 d6 Be2 Bb6 Nf3 O-O O-O a5
  - -0.04: Be2 d6 Nf3 Nd4 Nc3 Nxf3+ Bxf3 O-O O-O c6
  - -0.04: Nc3 d6 Be2 Nd4 Nf3 Nxf3+ Bxf3 O-O O-O Be6
  - -0.17: h3 d6 Nc3 O-O g3 a6 b4 Ba7 Nf3 b5
  - -0.24: g3 d6
- Fascia: 886 partite; vince il Bianco 48.9%, patta 3.4%, vince il Nero 47.7%
- Mosse più giocate: h3 28.9%, b4 21.6%, Nf3 10.6%, Nc3 8.8%, Bg5 7.7%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca l'alfiere in c5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in b4 attacca l'alfiere in c5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:b2b4]] si gioca nel 21,6% dei casi [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"c5","da":"b4"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"statico"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b2b4"} [4] {"level":2,"percent":21.557562076749438,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2P1P3/P2P4/1P3PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b2b4"}

## Posizione 39: 1. e4 e5 2. d3 Nf6 3. f4 Nc6 4. fxe5 Nxe5

- FEN: `r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P4/PPP3PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 Nxf3+ Qxf3 c6 Nc3 Bc5 Be2 O-O Bg5 Bd4
  - -0.05: d4 Ng6 e5 Nd5 Bc4 Nb6 Bb3 a5 a4 Qh4+
  - -0.25: Nc3 Bb4 Nf3 Nxf3+ Qxf3 d5 e5 Qe7 d4 Ne4
  - -0.40: c4 d5 cxd5 c6 Nc3 cxd5 Nf3 Nxf3+ gxf3 Be7
  - -0.49: Qe2 Be7 d4 Ng6 Nc3 d5 Bg5 Bg4 Nf3 dxe4
- Fascia: 1731 partite; vince il Bianco 48.5%, patta 3.3%, vince il Nero 48.2%
- Mosse più giocate: Bf4 31.9%, Nf3 31.0%, Bg5 15.0%, d4 9.1%, Nc3 5.1%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 sta attaccando il cavallo in e5 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo in f3 sta attaccando il cavallo in e5 [[f:1]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:g1f3]] si gioca nel 31% dei casi [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e5","da":"f3"},"pos":"r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P1N2/PPP3PP/RNBQKB1R b KQkq -","type":"statico"} [2] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P1N2/PPP3PP/RNBQKB1R b KQkq -","type":"statico"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P1N2/PPP3PP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"level":2,"percent":31.022530329289427,"pos":"r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P4/PPP3PP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"}

## Posizione 40: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - 0.00: Bd4 Ra2 d6 Nf3 a6 Be2 O-O O-O h6 Nxd4
  - +0.38: Be7 Nf3 d6 Bb2 a6 g3 h5 h4 g6 Bg2
  - +0.52: Bf8 Nf3 d6 h3 h6 g3 Nh7 b5 Nb8 Nc3
  - +0.70: Bd6 Nf3 O-O g3 a5 b5 Ne7 Nc3 Bc5 Na4
  - +3.59: Bb6 c5 d5 cxb6 axb6 Nc3 dxe4 Be3 Nd5 Nxd5
- Fascia: 191 partite; vince il Bianco 49.2%, patta 2.6%, vince il Nero 48.2%
- Mosse più giocate: Bd4 70.7%, Bb6 13.1%, Be7 7.3%, Bd6 3.1%, Bxf2+ 1.6%
- Avversario: **Bd4** (70.7%, 135 partite, solida)
  - Base (mossa): L'alfiere in d4 attacca la torre in a1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere in d4 attacca la torre in a1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la indica come la mossa migliore [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:c5d4]] si gioca nel 70,7% dei casi [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"a1","da":"d4"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"statico"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [4] {"level":2,"percent":70.68062827225131,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PP1P3/P2P4/5PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c5d4"}

## Posizione 41: 1. e4 e5 2. d3 Nf6 3. f4 Nc6 4. fxe5 Nxe5 5. Nf3

- FEN: `r1bqkb1r/pppp1ppp/5n2/4n3/4P3/3P1N2/PPP3PP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - 0.00: Nxf3+ Qxf3 c6 Nc3 Bc5 Ne2 Be7 Ng3 O-O d4
  - +0.07: Ng6 Be2 Bb4+ c3 Bd6 c4 c5 Nc3 b6 O-O
  - +0.13: d6 Be2 Nxf3+ Bxf3 Be7 O-O O-O c4 Nd7 Nc3
  - +0.28: Qe7 Nc3 Nxf3+ Qxf3 d5 Bg5 c6 Qe3 Qe6 exd5
  - +0.51: Nc6 Be2 Bc5 d4 Bb6 Bg5 h6 Bxf6 Qxf6 c3
- Fascia: 542 partite; vince il Bianco 53.3%, patta 2.8%, vince il Nero 43.9%
- Mosse più giocate: Nxf3+ 45.6%, d6 17.5%, Bd6 13.7%, Nc6 10.1%, Qe7 2.8%
- Fine della linea: copertura

## Posizione 42: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - 0.00: Ra2 d6 Be2 Bb6 Nf3 a5 b5 Nd4 Nxd4 Bxd4
  - -2.82: b5 Bxa1 bxc6 bxc6 Nd2 d6 Ne2 c5 Nb3 Bd4
  - -4.67: g4 Bxa1 g5 Ng8 h4 d6 Bh3 Nd4 Nf3 Bxh3
  - -4.78: f4 Bxa1 f5 Nd4 g4 d5 cxd5 Nxd5 g5 Nf4
  - -4.81: h4 Bxa1 g4 h6 Bg2 d6 g5 Ng8 Ne2 Nd4
- Fascia: 138 partite; vince il Bianco 44.9%, patta 2.9%, vince il Nero 52.2%
- Mosse più giocate: Ra2 92.8%, b5 2.9%, Nc3 1.4%, Bd2 0.7%, Bg5 0.7%
- La tua mossa: **Ra2** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:a1a2]] si gioca nel 92,8% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a1a2"} [3] {"level":2,"percent":92.7536231884058,"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/5PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"a1a2"}

## Posizione 43: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4 6. Ra2

- FEN: `r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - -0.03: d6 Nf3 Bb6 Be2 O-O O-O a5 b5 Nd4 Nxd4
  - -0.02: a6 Nf3
  - 0.00: O-O Be2 d6 Nf3 Bb6 O-O a5 b5 Nd4 Nxd4
  - +0.07: h6 Nf3 a6 Be2 O-O Nxd4 Nxd4 Be3 Nxe2 Rxe2
  - +0.22: Qe7 Nf3 O-O b5 Nd8 Nxd4 exd4 Be2 a6 b6
- Fascia: 136 partite; vince il Bianco 46.3%, patta 4.4%, vince il Nero 49.3%
- Mosse più giocate: d6 46.3%, O-O 22.8%, a6 13.2%, a5 6.6%, Ng4 5.9%
- Avversario: **d6** (46.3%, 63 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:d7d6]] si gioca nel 46,3% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","type":"migliore","uci":"d7d6"} [3] {"level":2,"percent":46.32352941176471,"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR b Kkq -","type":"frequenza","uci":"d7d6"}

## Posizione 44: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4 6. Ra2 d6

- FEN: `r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 Bb6 Be2 a5 b5 Nd4 Nxd4 Bxd4 a4 Be6
  - 0.00: Be2 Bb6 Nf3 a5 b5 Nd4 Nxd4 Bxd4 a4 O-O
  - -0.29: Ne2 Bb6 Nbc3 O-O Na4 Bd4 Nac3 Be6 Nxd4 Nxd4
  - -0.30: g3 Bb6 Nf3 Bg4 Bg2 Nd4 h3 Bxf3 Bxf3 a5
  - -0.36: Nd2 Bb6 Ndf3 O-O g3 a5 b5 Ne7 Bg2 c6
- Fascia: 79 partite; vince il Bianco 48.1%, patta 3.8%, vince il Nero 48.1%
- Mosse più giocate: b5 24.1%, Nf3 21.5%, h3 13.9%, Bb2 11.4%, Be3 6.3%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 attacca l'alfiere in d4 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in f3 attacca l'alfiere in d4 [[f:1]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:g1f3]] si gioca nel 21,5% dei casi [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"d4","da":"f3"},"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -","type":"statico"} [2] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -","type":"statico"} [3] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","type":"migliore","uci":"g1f3"} [5] {"level":2,"percent":21.518987341772153,"pos":"r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P4/R4PPP/1NBQKBNR w Kkq -","type":"frequenza","uci":"g1f3"}

## Posizione 45: 1. e4 e5 2. d3 Nc6 3. a3 Nf6 4. c4 Bc5 5. b4 Bd4 6. Ra2 d6 7. Nf3

- FEN: `r1bqk2r/ppp2ppp/2np1n2/4p3/1PPbP3/P2P1N2/R4PPP/1NBQKB1R b Kkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -0.13: Bb6 Be2 Bg4 O-O Bxf3 Bxf3 a5 b5 Nd4 Nc3
  - -0.07: Bg4 Be2 Bb6 O-O Bxf3 Bxf3 a5 b5 Nd4 Nc3
  - -0.01: O-O b5 Ne7 Nxd4 exd4 a4 a6 Ra3 c6 Be2
  - +0.05: a6 Be2 O-O O-O Be6 Nxd4 Nxd4 f4 exf4 Bxf4
  - +0.17: Nd7 b5 Ne7 Nxd4 exd4 Be2 O-O O-O a6 f4
- Fascia: 42 partite; vince il Bianco 50.0%, patta 2.4%, vince il Nero 47.6%
- Mosse più giocate: Bg4 42.9%, Ng4 16.7%, Be6 11.9%, a5 7.1%, Bb6 7.1%
- Fine della linea: dati-insufficienti
