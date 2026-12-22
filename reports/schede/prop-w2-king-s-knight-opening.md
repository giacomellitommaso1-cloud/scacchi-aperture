# Scheda dei fatti: King's Knight Opening (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w2-king-s-knight-opening` (classica-tattica), albero `w2-king-s-knight-opening`
- Metriche: solidità -6 cp, popolarità 44.8%, posizioni da imparare 27, copertura alla mossa 5 18.4%, S 0.20, T 0.00
- Pro: Un numero da confrontare: dopo 5 tue mosse il repertorio copre il 18,4% delle partite della fascia, rispetto al 8,1% di King's Pawn Game [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w2-king-s-knight-opening","type":"metrica","value":0.18395161292313575} [2] {"metric":"coverage5","treeId":"w2-king-s-pawn-game","type":"metrica","value":0.0805902342731552}

## Obiettivo e piani

- Linea più giocata dai Maestri: Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3
- Spinte di pedone: d2d4 8%, e5d4 8%
- Arrocco corto o lungo entro 12 semimosse: Bianco 100%, Nero 0%
- Case dei pezzi leggeri: Nc6 86%, Nf6 63%, Bb5 56%, Ba4 37%, Be7 21%, Bb3 18%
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
- La tua mossa: **Nf3** (regola: identita)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «King's Knight Opening» [[f:1]]. Il cavallo in f3 attacca il pedone in e5 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «King's Knight Opening» [[f:1]]. Il cavallo in f3 attacca il pedone in e5 [[f:2]]. Il Bianco ha già sviluppato almeno un cavallo o un alfiere [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la indica come la mossa migliore [[f:5]]. La mossa [[l:P:g1f3]] compare nel 65,1% delle partite di questa fascia [[f:6]].
  - Fatti: [1] {"openingId":"9d9ff38504","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"e5","da":"f3"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"statico"} [3] {"kind":"sviluppo","params":{"lato":"bianco","sviluppati":1},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"statico"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"}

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

## Posizione 5: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 15197798 partite; vince il Bianco 51.8%, patta 4.1%, vince il Nero 44.1%
- Mosse più giocate: Nc6 67.3%, d6 11.6%, Nf6 9.5%, Bc5 3.0%, Qf6 2.4%
- Avversario: **Nc6** (67.3%, 10220565 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «King's Knight Opening: Normal Variation» [[f:1]]. Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Questa mossa porta alla posizione chiamata «King's Knight Opening: Normal Variation» [[f:1]]. Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:b8c6]] si gioca nel 67,3% dei casi [[f:5]].
  - Fatti: [1] {"openingId":"cf18235af4","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [2] {"kind":"sviluppo","params":{"lato":"nero","sviluppati":1},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"}
- Avversario: **d6** (11.6%, 1768037 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Qui l'analisi indica come prima scelta [[l:P:b8c6]] [[f:3]]. La mossa [[l:P:d7d6]] compare nel 11,6% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"openingId":"106a46202f","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [2] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [4] {"level":2,"percent":11.633507696312321,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"}
- Avversario: **Nf6** (9.5%, 1444249 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:1]]. Il cavallo in f6 attacca il pedone in e4 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:1]]. Il cavallo in f6 attacca il pedone in e4 [[f:2]]. Il Nero ha già sviluppato almeno un cavallo o un alfiere [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. In questa posizione l'analisi preferisce [[l:P:b8c6]] [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:g8f6]] si gioca nel 9,5% dei casi [[f:6]].
  - Fatti: [1] {"openingId":"fac576489f","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"e4","da":"f6"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"statico"} [3] {"kind":"sviluppo","params":{"lato":"nero","sviluppati":1},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"}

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
- La tua mossa: **Bb5** (regola: migliore)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Partita Spagnola» [[f:1]]. L'alfiere in b5 attacca il cavallo in c6 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Partita Spagnola» [[f:1]]. L'alfiere in b5 attacca il cavallo in c6 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. La mossa [[l:P:f1b5]] compare nel 15,2% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"b6c46d6106","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"c6","da":"b5"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [5] {"level":2,"percent":15.225370694042503,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 9: 1. e4 e5 2. Nf3 d6

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.55: d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4
  - +0.29: Nc3 c5 Bc4 Be7 d3 Nc6 a4 Nf6 Bg5 O-O
  - +0.23: Bc4 Nf6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O Nxe4
  - +0.20: h3 Nf6 Nc3 c5 Bc4 Be7 d3 O-O Bg5 Nfd7
  - +0.13: a4 f5 exf5 Bxf5 Nc3 Be7 a5 Nf6 d4 Nc6
- Fascia: 1814829 partite; vince il Bianco 51.7%, patta 4.5%, vince il Nero 43.8%
- Mosse più giocate: Bc4 41.8%, d4 24.0%, Nc3 18.6%, h3 4.1%, Bb5+ 3.5%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:1]]. Il pedone in d4 attacca il pedone in e5 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:1]]. Il pedone in d4 attacca il pedone in e5 [[f:2]]. Il Bianco ha un pedone in d4, una casa del centro [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la indica come la mossa migliore [[f:5]]. La mossa [[l:P:d2d4]] compare nel 24% delle partite di questa fascia [[f:6]].
  - Fatti: [1] {"openingId":"91fd43d834","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"e5","da":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"statico"} [3] {"kind":"centro","params":{"casa":"d4","lato":"bianco"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"statico"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"level":2,"percent":23.953771953170243,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"}

## Posizione 10: 1. e4 e5 2. Nf3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.31: Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O
  - +0.22: d4 Nxe4 Nxe5 d5 Bd3 Nd7 Nxd7 Bxd7 O-O Bd6
  - +0.17: Nc3 Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O
  - -0.01: d3 Nc6 g3 d5 exd5 Nxd5 Bg2 Bc5 O-O O-O
  - -0.10: Be2 Nc6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 1446094 partite; vince il Bianco 54.4%, patta 3.7%, vince il Nero 41.9%
- Mosse più giocate: Nc3 36.8%, Nxe5 30.5%, Bc4 16.4%, d3 6.3%, d4 5.3%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Difesa Russa» [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Difesa Russa» [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:f3e5]] si gioca nel 30,5% dei casi [[f:4]].
  - Fatti: [1] {"openingId":"ec1ccfe453","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [4] {"level":2,"percent":30.47927728073002,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"}

## Posizione 11: 1. e4 d5 2. exd5 Qxd5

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

## Posizione 12: 1. e4 c5 2. Nf3 Nc6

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
- Avversario: **Nf6** (27.7%, 436128 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Spagnola Berlino» [[f:1]]. Il cavallo in f6 sta attaccando il pedone in e4 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Spagnola Berlino» [[f:1]]. Il cavallo in f6 sta attaccando il pedone in e4 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:g8f6]] si gioca nel 27,7% dei casi [[f:5]].
  - Fatti: [1] {"openingId":"ab4ecc6cd7","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"e4","da":"f6"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"statico"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"level":2,"percent":27.6694095329937,"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"g8f6"}
- Avversario: **a6** (19.7%, 310802 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Spagnola Morphy» [[f:1]]. Il pedone in a6 sta attaccando l'alfiere in b5 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Spagnola Morphy» [[f:1]]. Il pedone in a6 sta attaccando l'alfiere in b5 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Qui l'analisi indica come prima scelta [[l:P:g8f6]] [[f:4]]. La mossa [[l:P:a7a6]] compare nel 19,7% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"0bedd72d64","pos":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"b5","da":"a6"},"pos":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"level":2,"percent":19.718311646290786,"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"}
- Avversario: **d6** (15.7%, 247340 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Spagnola Steinitz» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Spagnola Steinitz» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Qui l'analisi indica come prima scelta [[l:P:g8f6]] [[f:3]]. La mossa [[l:P:d7d6]] compare nel 15,7% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"openingId":"4209fdc986","pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [2] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"level":2,"percent":15.692071487936252,"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"}
- Avversario: **Bc5** (10.5%, 164914 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Ruy Lopez: Classical Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Ruy Lopez: Classical Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. In questa posizione l'analisi preferisce [[l:P:g8f6]] [[f:3]]. La mossa [[l:P:f8c5]] compare nel 10,5% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"openingId":"7ec5d4d8b2","pos":"r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"level":2,"percent":10.462692153964257,"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8c5"}

## Posizione 14: 1. e4 e5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2 Re8 O-O
  - +0.62: Nd7 c4 Ne7 Be3 exd4 Nxd4 Nc6 f4 Be7 Nc3
  - +0.70: Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Qd7 exd6 Qxd6 Nc3
- Fascia: 465600 partite; vince il Bianco 53.5%, patta 4.3%, vince il Nero 42.2%
- Mosse più giocate: exd4 32.0%, Bg4 21.7%, Nc6 14.0%, f6 8.8%, Nf6 6.9%
- Avversario: **exd4** (32.0%, 148773 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:1]]. Il pedone in d4 è indifeso [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:1]]. Il pedone in d4 è indifeso [[f:2]]. Il Nero ha un pedone in d4, una casa del centro [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È anche la mossa migliore in questa posizione [[f:5]]. La mossa [[l:P:e5d4]] compare nel 32% delle partite di questa fascia [[f:6]].
  - Fatti: [1] {"openingId":"86e73a7d84","pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [2] {"kind":"indifeso","params":{"casa":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"statico"} [3] {"kind":"centro","params":{"casa":"d4","lato":"nero"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"statico"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [6] {"level":2,"percent":31.95296391752577,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e5d4"}

## Posizione 15: 1. e4 e5 2. Nf3 Nf6 3. Nxe5

- FEN: `rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.24: d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4
  - +0.44: Nxe4 Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3
  - +0.57: Qe7 d4 d6 Nf3 Qxe4+ Be2 Bf5 Na3 Qe7 O-O
- Fascia: 440339 partite; vince il Bianco 55.7%, patta 3.6%, vince il Nero 40.7%
- Mosse più giocate: Nxe4 37.7%, Nc6 21.5%, Qe7 16.7%, d6 13.5%, Bc5 6.0%
- Avversario: **Nxe4** (37.7%, 166194 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Petrov's Defense: Damiano Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Petrov's Defense: Damiano Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Qui l'analisi indica come prima scelta [[l:P:d7d6]] [[f:3]]. La mossa [[l:P:f6e4]] compare nel 37,7% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"openingId":"5c8907881b","pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [2] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [4] {"level":2,"percent":37.74228492139011,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"f6e4"}

## Posizione 16: 1. e4 d5 2. exd5 Qxd5 3. Nc3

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

## Posizione 17: 1. e4 c5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.28: g6 Bxc6 dxc6 d3 Qc7 a4 a5 O-O Nf6 Na3
  - +0.33: e6 O-O Nd4 Nxd4 cxd4 c3 a6 Be2 Bc5 Na3
  - +0.38: d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 66875 partite; vince il Bianco 50.0%, patta 3.8%, vince il Nero 46.1%
- Mosse più giocate: a6 20.4%, g6 17.1%, e6 15.1%, d6 10.6%, Nf6 9.9%
- Fine della linea: copertura

## Posizione 18: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O
  - +0.17: d3 Bc5 c3 O-O O-O d6 Nbd2 a6 Bxc6 bxc6
  - +0.12: Nc3 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+
  - 0.00: Qe2 Bc5 O-O O-O Bxc6 dxc6 a4 Re8 Na3 Nh5
- Fascia: 437259 partite; vince il Bianco 53.2%, patta 4.3%, vince il Nero 42.6%
- Mosse più giocate: Bxc6 33.3%, O-O 22.2%, Nc3 22.0%, d3 17.8%, d4 1.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Spagnola Berlino» [[f:1]]. Il Bianco ha arroccato [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Spagnola Berlino» [[f:1]]. Il Bianco ha arroccato [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. La mossa [[l:P:e1g1]] compare nel 22,2% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"6dccc5a0c3","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"nome"} [2] {"kind":"arrocco","params":{"lato":"bianco","stato":"ha-arroccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"statico"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"level":2,"percent":22.212235768732032,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"}

## Posizione 19: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6

- FEN: `r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.21: Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4 Bb7
  - 0.00: Bc4 Nf6 d3 d5 exd5 Nxd5 O-O Nb6 Bb3 Bg4
  - 0.00: Bxc6 dxc6 O-O Qf6 d4 exd4 Bg5 Qd6 Nxd4 Be7
  - -0.13: Be2 Nf6 d3 d5 exd5 Nxd5 O-O Bd6 a3 a5
  - -0.45: Bf1 d5 exd5 Qxd5 Nc3 Qd6 d3 Be7 g3 h5
- Fascia: 310585 partite; vince il Bianco 53.4%, patta 4.3%, vince il Nero 42.3%
- Mosse più giocate: Bxc6 60.9%, Ba4 35.1%, Bc4 3.4%, Be2 0.2%, Bd3 0.1%
- La tua mossa: **Ba4** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:b5a4]] si gioca nel 35,1% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5a4"} [3] {"level":2,"percent":35.13530917462208,"pos":"r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b5a4"}

## Posizione 20: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6

- FEN: `r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: d4 exd4 Nxd4 Bd7 Nc3 g6 Bxc6 bxc6 Bf4 Bg7
  - +0.35: Nc3 Bd7 d4 exd4 Nxd4 g6 Bf4 Bg7 Bxc6 bxc6
  - +0.32: O-O a6 Ba4 Nf6 Re1 Be7 c3 O-O h3 b5
  - +0.19: Ba4 Bd7 O-O Nge7 c3 Ng6 d4 Be7 d5 Nb8
  - +0.13: h3 Ne7 d4 a6 Be2 Nxd4 Nxd4 exd4 Qxd4 Nc6
- Fascia: 251151 partite; vince il Bianco 50.6%, patta 5.0%, vince il Nero 44.4%
- Mosse più giocate: Bxc6+ 33.5%, O-O 21.6%, d4 18.0%, Nc3 11.2%, d3 5.5%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Spagnola Steinitz» [[f:1]]. Il pedone in d4 attacca il pedone in e5 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Spagnola Steinitz» [[f:1]]. Il pedone in d4 attacca il pedone in e5 [[f:2]]. Il Bianco ha un pedone in d4, una casa del centro [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la indica come la mossa migliore [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:d2d4]] si gioca nel 18% dei casi [[f:6]].
  - Fatti: [1] {"openingId":"ea9faaa7cc","pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"e5","da":"d4"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"statico"} [3] {"kind":"centro","params":{"casa":"d4","lato":"bianco"},"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"statico"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"level":2,"percent":18.030985343478626,"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d4"}

## Posizione 21: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5

- FEN: `r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.32: O-O Nd4 Nxd4 Bxd4 c3 Bb6 d4 c6 Ba4 d6
  - +0.27: c3 Nf6 d4 exd4 e5 Nd5 O-O Be7 a4 d6
  - +0.02: Nxe5 Qe7 Nf3 Qxe4+ Be2 Nd4 Nxd4 Qxd4 O-O d5
- Fascia: 165083 partite; vince il Bianco 50.1%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: Bxc6 44.4%, O-O 26.6%, c3 10.5%, Nc3 7.6%, d3 5.5%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]].
  - Approfondita: Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]]. È anche la mossa migliore in questa posizione [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:e1g1]] si gioca nel 26,6% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [3] {"level":2,"percent":26.601770018717858,"pos":"r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"}

## Posizione 22: 1. e4 e5 2. Nf3 d6 3. d4 exd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.45: Nxd4 Nf6 Nc3 Be7 g3 O-O Bg2 a5 O-O a4
  - +0.35: Qxd4 Nf6 Nc3 Nc6 Bb5 Be7 Bf4 O-O Qd2 Nh5
  - +0.28: Bc4 Nf6 Nxd4 Be7 Nc3 O-O O-O c6 a4 d5
- Fascia: 150904 partite; vince il Bianco 51.2%, patta 4.1%, vince il Nero 44.7%
- Mosse più giocate: Nxd4 65.7%, Qxd4 19.3%, Bc4 6.7%, Ng5 4.7%, c3 2.7%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la indica come la mossa migliore [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:f3d4]] si gioca nel 65,7% dei casi [[f:4]].
  - Fatti: [1] {"openingId":"a6cb63d468","pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [2] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [4] {"level":2,"percent":65.66757673752849,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3d4"}

## Posizione 23: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.52: Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3 Qxe5
  - +0.31: d4 d6 Nf3 d5 Bd3 Be7 O-O Nc6 c4 Nb4
  - +0.15: d3 Nf6 d4 d6 Nf3 d5 Bd3 c5 c3 Bd6
  - 0.00: Nc3 Qe7 Qe2 Nxc3 dxc3 d6 Nf3 Qxe2+ Bxe2 Nc6
  - 0.00: Be2 d5 Nc3 Qf6 Nf3 c6 O-O Bb4 a3 Bd6
- Fascia: 166083 partite; vince il Bianco 65.7%, patta 3.5%, vince il Nero 30.8%
- Mosse più giocate: Qe2 59.0%, Qf3 12.1%, Bc4 9.3%, d3 5.3%, Nxf7 3.1%
- La tua mossa: **Qe2** (regola: migliore)
  - Base (mossa): La donna in e2 sta attaccando il cavallo in e4 [[f:1]]. Seguendo la linea [[l:P:d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: La donna in e2 sta attaccando il cavallo in e4 [[f:1]]. Seguendo la linea [[l:P:d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:d1e2]] si gioca nel 59% dei casi [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e4","da":"e2"},"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","type":"statico"} [2] {"base":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","line":["d1e2","d8e7","e2e4","d7d6","d2d4","d6e5","d4e5"],"points":1,"side":"w","type":"materiale"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"} [5] {"level":2,"percent":58.96629998253885,"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d1e2"}

## Posizione 24: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5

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

## Posizione 25: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4
  - +0.38: Bc5 Nxe5 Nxe4 Qe2 Nxe5 d4 Be7 dxe5 a6 Bd3
  - +0.42: Be7 Re1 d6 c3 a6 Bxc6+ bxc6 d4 exd4 cxd4
- Fascia: 97023 partite; vince il Bianco 59.0%, patta 3.3%, vince il Nero 37.7%
- Mosse più giocate: Nxe4 38.0%, Bc5 26.1%, a6 12.1%, d6 7.6%, d5 3.6%
- Avversario: **Nxe4** (38.0%, 36851 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Rio Gambit Accepted» [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Rio Gambit Accepted» [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la indica come la mossa migliore [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:f6e4]] si gioca nel 38% dei casi [[f:4]].
  - Fatti: [1] {"openingId":"fa81fe7977","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"nome"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"} [4] {"level":2,"percent":37.98171567566453,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"f6e4"}
- Avversario: **Bc5** (26.1%, 25277 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Beverwijk Variation» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Beverwijk Variation» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. In questa posizione l'analisi preferisce [[l:P:f6e4]] [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:f8c5]] si gioca nel 26,1% dei casi [[f:4]].
  - Fatti: [1] {"openingId":"6cfdb52b4f","pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"nome"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"} [4] {"level":2,"percent":26.052585469424777,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"f8c5"}

## Posizione 26: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4

- FEN: `r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5
  - +0.13: Be7 O-O Nf6 Re1 b5 Bb3 O-O c3 d5 exd5
  - +0.18: b5 Bb3 Bb7 O-O Nf6 Re1 Be7 c3 d5 exd5
  - +0.27: Bc5 c3 Nge7 O-O Ng6 d4 Ba7 Re1 O-O Bg5
  - +0.33: d6 O-O Nf6 Re1 Be7 c3 O-O h3 b5 Bb3
- Fascia: 109090 partite; vince il Bianco 56.5%, patta 3.6%, vince il Nero 39.9%
- Mosse più giocate: b5 57.0%, Nf6 26.5%, Bc5 6.7%, d6 4.1%, Nd4 0.8%
- Avversario: **b5** (57.0%, 62177 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Morphy Defense, Caro Variation» [[f:1]]. Il pedone in b5 sta attaccando l'alfiere in a4 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Morphy Defense, Caro Variation» [[f:1]]. Il pedone in b5 sta attaccando l'alfiere in a4 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Qui l'analisi indica come prima scelta [[l:P:g8f6]] [[f:4]]. La mossa [[l:P:b7b5]] compare nel 57% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"f5fccd421e","pos":"r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"a4","da":"b5"},"pos":"r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"level":2,"percent":56.99605830048584,"pos":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b7b5"}
- Avversario: **Nf6** (26.5%, 28887 partite, solida)
  - Base (mossa): Il cavallo in f6 attacca il pedone in e4 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. La mossa [[l:P:g8f6]] compare nel 26,5% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e4","da":"f6"},"pos":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"statico"} [2] {"pos":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"level":2,"percent":26.47997066642222,"pos":"r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"g8f6"}

## Posizione 27: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4

- FEN: `r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.45: exd4 Nxd4 Bd7 Nc3 g6 Bf4 Nf6 Bxc6 bxc6 Qd2
  - +0.81: Nf6 dxe5 Nxe4 Qd5 Nc5 Be3 a6 Bxc6+ bxc6 Qxc6+
  - +0.86: Bd7 Bxc6 Bxc6 Nc3 exd4 Nxd4 g6 Nxc6 bxc6 Qd4
- Fascia: 66438 partite; vince il Bianco 56.0%, patta 4.5%, vince il Nero 39.5%
- Mosse più giocate: Bd7 40.3%, a6 20.1%, exd4 19.9%, Bg4 7.5%, Nf6 4.5%
- Avversario: **Bd7** (40.3%, 26743 partite, solida)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. In questa posizione l'analisi preferisce [[l:P:e5d4]] [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:c8d7]] si gioca nel 40,3% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [3] {"level":2,"percent":40.25256630241729,"pos":"r1bqkbnr/ppp2ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"c8d7"}

## Posizione 28: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. O-O

- FEN: `r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.52: d6 c3 a6 Bxc6+ bxc6 d4 exd4 cxd4 Bb6 Nc3
  - +0.55: Nd4 Nxd4 Bxd4 c3 Bb6 d4 c6 Bc4 d6 dxe5
  - +0.59: Nf6 Nxe5 Nxe4 Qe2 Nxe5 d4 Ng6 dxc5 Qe7 b4
- Fascia: 43872 partite; vince il Bianco 52.4%, patta 3.9%, vince il Nero 43.8%
- Mosse più giocate: Nf6 48.5%, d6 22.8%, a6 11.1%, Nge7 5.1%, Nd4 4.4%
- Avversario: **Nf6** (48.5%, 21286 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Beverwijk Variation» [[f:1]]. Il cavallo in f6 sta attaccando il pedone in e4 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Beverwijk Variation» [[f:1]]. Il cavallo in f6 sta attaccando il pedone in e4 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. In questa posizione l'analisi preferisce [[l:P:d7d6]] [[f:4]]. La mossa [[l:P:g8f6]] compare nel 48,5% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"openingId":"6cfdb52b4f","pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"nome"} [2] {"kind":"attacca","params":{"a":"e4","da":"f6"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"statico"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d7d6"} [5] {"level":2,"percent":48.51841721371262,"pos":"r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"g8f6"}

## Posizione 29: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4 Qxd4 a6 O-O-O
  - +0.51: Be7 Nc3 Nf6 Bf4 Nc6 Qd2 O-O O-O-O Nxd4 Qxd4
  - +0.74: c5 Ne2 Be7 Nf4 a6 Nc3 Nf6 Be2 Nc6 Be3
  - +0.74: Nc6 Nc3 Nf6 Bb5 Bd7 Bxc6 bxc6 Qf3 Bg4 Qd3
  - +0.79: g6 Be3 Nf6 Nc3 Ng4 Bf4 Bg7 Qd2 Nc6 Nxc6
- Fascia: 99108 partite; vince il Bianco 51.6%, patta 4.2%, vince il Nero 44.2%
- Mosse più giocate: Nf6 32.2%, c5 19.2%, Nc6 9.2%, Bd7 8.2%, Be7 7.2%
- Fine della linea: copertura

## Posizione 30: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4 4. Qe2

- FEN: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.61: Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3 Qxe5 Qxe5+
  - +1.17: d5 d3 Qe7 dxe4 Qxe5 exd5 Bd6 Nc3 Nd7 Be3
  - +1.24: d6 Nxf7 Kxf7 Qxe4 c6 d4 Nd7 Qd3 d5 Be2
- Fascia: 97736 partite; vince il Bianco 70.9%, patta 3.2%, vince il Nero 25.9%
- Mosse più giocate: d5 37.3%, Qe7 18.0%, d6 8.0%, Nf6 8.0%, f5 5.4%
- Fine della linea: copertura

## Posizione 31: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3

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
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): La torre in e1 sta attaccando il cavallo in e4 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La torre in e1 sta attaccando il cavallo in e4 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:f1e1]] si gioca nel 69,7% dei casi [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e4","da":"e1"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"statico"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"level":2,"percent":69.70970102729514,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"f1e1"}

## Posizione 33: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.36: Nxe5 Nxe4 Qe1 Nxe5 d4 Be7 dxe5 a6 Qxe4 axb5
  - +0.33: c3 Bb6 d4 O-O Bg5 d6 a4 a5 h3 Ne7
  - +0.09: Nc3 O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Be7
- Fascia: 46536 partite; vince il Bianco 54.1%, patta 3.6%, vince il Nero 42.3%
- Mosse più giocate: c3 20.5%, Re1 20.1%, Nc3 16.1%, d3 14.8%, Bxc6 12.7%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il cavallo in e5 attacca il cavallo in c6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo in e5 attacca il cavallo in c6 [[f:1]]. Il cavallo in e5 è indifeso [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. La mossa [[l:P:f3e5]] compare nel 6,9% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"c6","da":"e5"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","type":"statico"} [2] {"kind":"indifeso","params":{"casa":"e5"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","type":"statico"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f3e5"} [5] {"level":2,"percent":6.897885507993812,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"f3e5"}

## Posizione 34: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 b5

- FEN: `r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.32: Bb3 Nf6 d4 d6 c3 Bg4 O-O Be7 h3 Bxf3
  - -2.58: Nxe5 bxa4 Nxc6 dxc6 d4 Nf6 O-O Be7 Re1 O-O
  - -2.70: d4 bxa4 d5 Na5 Nxe5 Qe7 Qd4 Qb4+ Qxb4 Bxb4+
- Fascia: 62150 partite; vince il Bianco 58.1%, patta 3.4%, vince il Nero 38.5%
- Mosse più giocate: Bb3 99.8%, b3 0.1%, c3 0.0%, Bxb5 0.0%, Nc3 0.0%
- La tua mossa: **Bb3** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:a4b3]] si gioca nel 99,8% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqkbnr/2pp1ppp/p1n5/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"a4b3"} [3] {"level":2,"percent":99.76508447304907,"pos":"r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"a4b3"}

## Posizione 35: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6

- FEN: `r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5
  - +0.07: d3 Bc5 c3 b5 Bb3 d6 Nbd2 O-O Nf1 d5
  - +0.06: Nc3 Bc5 O-O b5 Bb3 O-O d3 d6 Nd5 h6
- Fascia: 28957 partite; vince il Bianco 53.4%, patta 3.9%, vince il Nero 42.8%
- Mosse più giocate: O-O 47.6%, d3 21.6%, Nc3 20.4%, d4 3.0%, c3 2.5%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Spagnola Morphy» [[f:1]]. Il Bianco ha arroccato [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Spagnola Morphy» [[f:1]]. Il Bianco ha arroccato [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. Nelle partite di questa fascia la mossa [[l:P:e1g1]] si gioca nel 47,6% dei casi [[f:5]].
  - Fatti: [1] {"openingId":"cde22a8213","pos":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"nome"} [2] {"kind":"arrocco","params":{"lato":"bianco","stato":"ha-arroccato"},"pos":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"statico"} [3] {"pos":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"level":2,"percent":47.64651034292227,"pos":"r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"}

## Posizione 36: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7

- FEN: `r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.83: Bxc6 Bxc6 Nc3 exd4 Nxd4 g6 Be3 Bg7 Qd2 Nf6
  - +0.67: d5 Nb8 Bd3 a5 h3 Na6 Be3 g6 Nc3 Bh6
  - +0.62: Nc3 exd4 Nxd4 g6 Bf4 Bg7 Bxc6 bxc6 Qd2 c5
  - +0.60: O-O Nf6 Nc3 Be7 d5 Nb8 Qe2 O-O Bc4 a5
  - +0.50: c3 Nf6 Bd3 exd4 cxd4 Nb4 Nc3 Nxd3+ Qxd3 c6
- Fascia: 26901 partite; vince il Bianco 53.5%, patta 4.8%, vince il Nero 41.7%
- Mosse più giocate: d5 28.5%, Bxc6 23.8%, dxe5 23.5%, O-O 8.5%, Nc3 7.7%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): L'alfiere in c6 attacca l'alfiere in d7 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere in c6 attacca l'alfiere in d7 [[f:1]]. L'alfiere in c6 è indifeso [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. La mossa [[l:P:b5c6]] compare nel 23,8% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"d7","da":"c6"},"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"statico"} [2] {"kind":"indifeso","params":{"casa":"c6"},"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"statico"} [3] {"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [5] {"level":2,"percent":23.776067804170847,"pos":"r2qkbnr/pppb1ppp/2np4/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b5c6"}

## Posizione 37: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. O-O Nf6

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.36: Nxe5 Nxe4 Qe1 Nxe5 d4 Be7 dxe5 a6 Qxe4 axb5
  - +0.33: c3 Bb6 d4 O-O Bg5 d6 a4 a5 h3 Ne7
  - +0.09: Nc3 O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Be7
- Fascia: 46536 partite; vince il Bianco 54.1%, patta 3.6%, vince il Nero 42.3%
- Mosse più giocate: c3 20.5%, Re1 20.1%, Nc3 16.1%, d3 14.8%, Bxc6 12.7%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il cavallo in e5 attacca il cavallo in c6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo in e5 attacca il cavallo in c6 [[f:1]]. Il cavallo in e5 è indifeso [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. La mossa [[l:P:f3e5]] compare nel 6,9% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"c6","da":"e5"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","type":"statico"} [2] {"kind":"indifeso","params":{"casa":"e5"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","type":"statico"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f3e5"} [5] {"level":2,"percent":6.897885507993812,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"f3e5"}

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
- Avversario: **Nf6** (30.9%, 7937 partite, solida)
  - Base (mossa): Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]].
  - Approfondita: Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]]. Qui l'analisi indica come prima scelta [[l:P:e4d6]] [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:e4f6]] si gioca nel 30,9% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [3] {"level":2,"percent":30.886873954158073,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"frequenza","uci":"e4f6"}

## Posizione 39: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Bc5 5. Nxe5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.46: Nxe5 d4 c6 dxe5 Nxe4 Bd3 d5 exd6 Nf6 Re1+
  - +0.53: Nxe4 Qe1 f5 Bxc6 dxc6 d3 Qe7 Nf3 Nf6 Bf4
  - +0.78: Nd4 Bc4 Qe7 Bxf7+ Kd8 Nd3 Bb6 e5 Qxf7 c3
  - +1.12: O-O Bxc6 dxc6 d3 a5 Nf3 a4 h3 b5 Re1
  - +1.24: a6 Bxc6 dxc6 c3 O-O d4 Bd6 f3 Bxe5 dxe5
- Fascia: 3220 partite; vince il Bianco 68.5%, patta 2.5%, vince il Nero 29.1%
- Mosse più giocate: Nxe5 90.0%, O-O 3.3%, Nxe4 3.1%, Bxf2+ 1.1%, d6 0.7%
- Avversario: **Nxe5** (90.0%, 2897 partite, solida)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. L'analisi la indica come la mossa migliore [[f:2]]. La mossa [[l:P:c6e5]] compare nel 90% delle partite di questa fascia [[f:3]].
  - Fatti: [1] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1n3/4P3/8/PPPP1PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c6e5"} [3] {"level":2,"percent":89.96894409937887,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"c6e5"}

## Posizione 40: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 b5 5. Bb3

- FEN: `r1bqkbnr/2pp1ppp/p1n5/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.29: Bb7 d4 exd4 O-O Na5 Qxd4 Nxb3 axb3 Ne7 Nc3
  - +0.30: Nf6 d4 d6 c3 Be7 O-O Bg4 h3 Bh5 a4
  - +0.41: g6 d4 exd4 c3 Bg7 cxd4 d6 a4 Na5 axb5
  - +0.46: d6 a4 b4 d4 Nf6 O-O Be7 dxe5 dxe5 Nbd2
  - +0.50: Be7 d4 exd4 c3 Na5 Qxd4 Nxb3 axb3 d6 Qxg7
- Fascia: 63175 partite; vince il Bianco 58.0%, patta 3.4%, vince il Nero 38.6%
- Mosse più giocate: Nf6 40.1%, Bc5 13.2%, d6 7.7%, Nd4 7.4%, Bb7 6.7%
- Fine della linea: copertura

## Posizione 41: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O

- FEN: `r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.13: Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5
  - +0.15: Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3 Be7 Nbd2
  - +0.19: b5 Bb3 Bb7 d3 Be7 c4 O-O Nc3 bxc4 Bxc4
  - +0.30: Bc5 c3 b5 Bb3 d6 d4 Bb6 a4 Bb7 Re1
  - +0.31: d6 Re1 b5 Bb3 Be7 c3 O-O h3 Bb7 d4
- Fascia: 20852 partite; vince il Bianco 58.0%, patta 3.3%, vince il Nero 38.7%
- Mosse più giocate: b5 30.7%, Nxe4 23.8%, Bc5 23.1%, Be7 7.9%, d6 5.2%
- Fine della linea: copertura

## Posizione 42: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6

- FEN: `r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.79: Bxc6 Nc3 exd4 Nxd4 Nf6 Qe2 Be7 Be3 O-O f3
  - +1.39: bxc6 dxe5 f6 exd6 Bxd6 Qd3 Ne7 Be3 O-O Nbd2
  - +4.64: Nf6 Bxd7+ Qxd7 Nc3 O-O-O O-O h6 a4 exd4 Qxd4
- Fascia: 6423 partite; vince il Bianco 55.2%, patta 5.2%, vince il Nero 39.6%
- Mosse più giocate: Bxc6 91.1%, bxc6 8.4%, exd4 0.4%, f6 0.0%, a6 0.0%
- Avversario: **Bxc6** (91.1%, 5852 partite, solida)
  - Base (mossa): L'alfiere in c6 attacca il pedone in e4 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: L'alfiere in c6 attacca il pedone in e4 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. Nelle partite di questa fascia la mossa [[l:P:d7c6]] si gioca nel 91,1% dei casi [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e4","da":"c6"},"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"statico"} [2] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [4] {"level":2,"percent":91.11007317452903,"pos":"r2qkbnr/pppb1ppp/2Bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7c6"}

## Posizione 43: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. O-O Nf6 5. Nxe5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1N3/4P3/8/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.46: Nxe5 d4 c6 dxe5 Nxe4 Bd3 d5 exd6 Nf6 Re1+
  - +0.53: Nxe4 Qe1 f5 Bxc6 dxc6 d3 Qe7 Nf3 Nf6 Bf4
  - +0.78: Nd4 Bc4 Qe7 Bxf7+ Kd8 Nd3 Bb6 e5 Qxf7 c3
  - +1.12: O-O Bxc6 dxc6 d3 a5 Nf3 a4 h3 b5 Re1
  - +1.24: a6 Bxc6 dxc6 c3 O-O d4 Bd6 f3 Bxe5 dxe5
- Fascia: 3220 partite; vince il Bianco 68.5%, patta 2.5%, vince il Nero 29.1%
- Mosse più giocate: Nxe5 90.0%, O-O 3.3%, Nxe4 3.1%, Bxf2+ 1.1%, d6 0.7%
- Fine della linea: copertura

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
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 attacca il pedone in e5 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d4 attacca il pedone in e5 [[f:1]]. Il Bianco ha un pedone in d4, una casa del centro [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. La mossa [[l:P:d2d4]] compare nel 9,5% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"statico"} [2] {"kind":"centro","params":{"casa":"d4","lato":"bianco"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"statico"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d2d4"} [5] {"level":2,"percent":9.452987143937484,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"frequenza","uci":"d2d4"}

## Posizione 45: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Bc5 5. Nxe5 Nxe5

- FEN: `r1bqk2r/pppp1ppp/5n2/1Bb1n3/4P3/8/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.33: d4 c6 dxe5 Nxe4 Bd3 d5 exd6 Nf6 Nc3 Be6
  - -4.42: Nc3 a6 Ba4 Bd4 Ne2 Nc6 c3 Ba7 Ng3 d5
  - -4.42: Ba4 Nc6 c3 Bb6 d4 O-O Nd2 Ne7 Bc2 d5
  - -5.16: h3 a6 Ba4 Ng6 d4 Ba7 c4 O-O Nc3 d6
  - -5.35: b4 Bxb4 d4 Ng6 c3 Be7 Qe1 O-O f4 d5
- Fascia: 2939 partite; vince il Bianco 68.3%, patta 2.6%, vince il Nero 29.2%
- Mosse più giocate: d4 97.9%, Nc3 0.6%, d3 0.4%, Re1 0.2%, Bxd7+ 0.2%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 sta attaccando l'alfiere in c5 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d4 sta attaccando l'alfiere in c5 [[f:1]]. Il Bianco ha un pedone in d4, una casa del centro [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la indica come la mossa migliore [[f:4]]. La mossa [[l:P:d2d4]] compare nel 97,9% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"c5","da":"d4"},"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1n3/3PP3/8/PPP2PPP/RNBQ1RK1 b kq -","type":"statico"} [2] {"kind":"centro","params":{"casa":"d4","lato":"bianco"},"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1n3/3PP3/8/PPP2PPP/RNBQ1RK1 b kq -","type":"statico"} [3] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1n3/3PP3/8/PPP2PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1n3/4P3/8/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d2d4"} [5] {"level":2,"percent":97.85641374617217,"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1n3/4P3/8/PPPP1PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"d2d4"}

## Posizione 46: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6

- FEN: `r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.80: Nc3 exd4 Nxd4 Be7 Nxc6 bxc6 Qf3 Bf6 Bd2 Ne7
  - +0.66: Qe2 exd4 Nxd4 Qd7 Nc3 g6 Bf4 Bg7 O-O-O Ne7
  - +0.27: Qd3 f5 exf5 e4 Qe2 Qf6 Nc3 Qxf5 d5 Bxd5
- Fascia: 5854 partite; vince il Bianco 54.5%, patta 5.3%, vince il Nero 40.2%
- Mosse più giocate: dxe5 42.9%, d5 35.2%, Nc3 17.9%, O-O 2.4%, Qe2 0.6%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. È anche la mossa migliore in questa posizione [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:b1c3]] si gioca nel 17,9% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [3] {"level":2,"percent":17.88520669627605,"pos":"r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"}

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
- Avversario: **e4** (33.8%, 258 partite, solida)
  - Base (mossa): Il Nero ha un pedone in e4, una casa del centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero ha un pedone in e4, una casa del centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È anche la mossa migliore in questa posizione [[f:3]]. La mossa [[l:P:e5e4]] compare nel 33,8% delle partite di questa fascia [[f:4]].
  - Fatti: [1] {"kind":"centro","params":{"casa":"e4","lato":"nero"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"statico"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e5e4"} [4] {"level":2,"percent":33.7696335078534,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/3P4/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"frequenza","uci":"e5e4"}

## Posizione 48: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Bc5 5. Nxe5 Nxe5 6. d4

- FEN: `r1bqk2r/pppp1ppp/5n2/1Bb1n3/3PP3/8/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.40: c6 dxe5 Nxe4 Bd3 d5 exd6 Nf6 Nc3 Be6 Re1
  - +0.45: a6 Be2 d6 dxc5 Nxe4 Qd4 Nxc5 f4 Ng6 Qxg7
  - +0.90: Bxd4 Qxd4 Nc6 Qa4 a6 Nc3 O-O Bf4 Rb8 Bxc6
  - +1.18: Qe7 dxc5 Qxc5 Nc3 O-O Be3 Qe7 Bg5 c6 Be2
  - +1.43: O-O dxc5 Qe7 Qd4 Nc6 Bxc6 dxc6 Bg5 Rd8 Bxf6
- Fascia: 2877 partite; vince il Bianco 69.2%, patta 2.5%, vince il Nero 28.3%
- Mosse più giocate: Bxd4 30.9%, c6 14.5%, Nxe4 12.7%, a6 11.7%, Bd6 9.8%
- Fine della linea: copertura

## Posizione 49: 1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Bxc6 Bxc6 6. Nc3

- FEN: `r2qkbnr/ppp2ppp/2bp4/4p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.85: exd4 Nxd4 g6 Nxc6 bxc6 Qd4 Nf6 Bg5 Bg7 e5
  - +1.00: f6 Be3 a6 Qe2 Qc8 O-O-O Ne7 a3 b5 Nd2
  - +1.05: Ne7 dxe5 Ng6 exd6 Bxd6 Nd4 Qd7 Be3 Bb4 f3
  - +1.13: Nf6 Qe2 exd4 Nxd4 Be7 Be3 a6 f3 Nd7 O-O-O
  - +1.21: f5 dxe5 dxe5 Qe2 Bd6 Bg5 Nf6 O-O-O Qe7 exf5
- Fascia: 4261 partite; vince il Bianco 55.4%, patta 5.0%, vince il Nero 39.6%
- Mosse più giocate: exd4 51.0%, Nf6 24.2%, f6 7.8%, Qf6 3.3%, Qe7 3.0%
- Fine della linea: copertura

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
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 sta attaccando il cavallo in c6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d5 sta attaccando il cavallo in c6 [[f:1]]. Il Bianco ha un pedone in d5, una casa del centro [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È anche la mossa migliore in questa posizione [[f:4]]. La mossa [[l:P:d4d5]] compare nel 36,4% delle partite di questa fascia [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"a":"c6","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"statico"} [2] {"kind":"centro","params":{"casa":"d5","lato":"bianco"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"statico"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d4d5"} [5] {"level":2,"percent":36.434108527131784,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B6/3Pp3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"frequenza","uci":"d4d5"}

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
- Avversario: **Nb4** (28.7%, 27 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c6b4]] è un errore [[f:1]]. La mossa [[l:P:c6b4]] compare nel 28,7% delle partite di questa fascia [[f:2]]. Dopo [[l:P:c6b4]] il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Giocare [[l:P:c6b4]] è un errore [[f:1]]. La mossa [[l:P:c6b4]] compare nel 28,7% delle partite di questa fascia [[f:2]]. La risposta migliore è [[l:Q:b1d2]] [[f:3]]. Dopo [[l:P:c6b4]] il vantaggio del Bianco è chiaro [[f:4]].
  - Fatti: [1] {"minCp":161,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"perdita","uci":"c6b4"} [2] {"level":2,"percent":28.723404255319153,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B1P4/4p3/5N2/PPP2PPP/RNBQR1K1 b kq -","type":"frequenza","uci":"c6b4"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b1d2"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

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
- La tua mossa: **Nbd2** (regola: punizione)
  - Base (mossa): Dopo questa mossa il vantaggio del Bianco è chiaro [[f:1]].
  - Approfondita: Dopo questa mossa il vantaggio del Bianco è chiaro [[f:1]]. È anche la mossa migliore in questa posizione [[f:2]]. Nelle partite di questa fascia la mossa [[l:P:b1d2]] si gioca nel 22,2% dei casi [[f:3]].
  - Fatti: [1] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPPN1PPP/R1BQR1K1 b kq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [2] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b1d2"} [3] {"level":2,"percent":22.22222222222222,"pos":"r1bqkb1r/pppp1ppp/5n2/1B1P4/1n2p3/5N2/PPP2PPP/RNBQR1K1 w kq -","type":"frequenza","uci":"b1d2"}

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
