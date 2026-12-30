# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game: Accelerated London System (Bianco, livello 1)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w1-queen-s-pawn-game-accelerated-london-system` (classica-tattica), albero `w1-queen-s-pawn-game-accelerated-london-system`
- Mosse da spiegare (segnate DA SPIEGARE): 10
- Metriche: solidità -19 cp, popolarità 3.7%, posizioni da imparare 11, copertura alla mossa 5 2.7%, S 0.29, T 0.11
- Contro: Scelta meno comune: i giocatori sotto i 1000 fanno queste mosse di partenza con una frequenza del 4%, contro una dell'11% per «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.037090418529330905} [2] {"metric":"popularity","treeId":"w1-three-knights-opening","type":"metrica","value":0.11047229272058502}
- Contro: Meno prevedibile: solo il 3% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 17% di «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.02713630646996216} [2] {"metric":"coverage5","treeId":"w1-three-knights-opening","type":"metrica","value":0.16620767707680367}
- Contro: Cambi mosse più spesso: le tue prime 5 mosse sono le stesse solo nel 29% delle linee, contro il 54% di «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.2850610501251969} [2] {"metric":"S","treeId":"w1-three-knights-opening","type":"metrica","value":0.5430484628728836}

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf6 e3 c5 c3 Nc6 Nd2 Bf5 Ngf3 Qb6 Nh4 Bd7 Qb3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): c7c5 60%, c5d4 6%, e3d4 6%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 64%, Nero Nc6 38%, Bianco Nd2 26%, Bianco Nf3 18%, Nero Bf5 7%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:g8f6 e2e3 c7c5 c2c3 b8c6 b1d2 c8f5 g1f3 d8b6 f3h4 f5d7 d1b3]]. Qui le due parti sono in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:g8f6 e2e3 c7c5 c2c3 b8c6 b1d2 c8f5 g1f3 d8b6 f3h4 f5d7 d1b3]]. Qui le due parti sono in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r3kb1r/pp1bpppp/1qn2n2/2pp4/3P1B1N/1QP1P3/PP1N1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l1`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:23:10.377Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l1`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:23:10.377Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 21991758 partite; vince il Bianco 49.3%, patta 5.4%, vince il Nero 45.4%
- Mosse più giocate: e4 69.7%, d4 17.9%, e3 3.0%, Nf3 2.6%, c4 1.1%
- La tua mossa: **d4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco apre al centro: il pedone in d4 lo occupa e tiene d'occhio la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il pedone in d4 occupa subito una casa del centro [[f:1]]. Da lì controlla e5 [[f:2]]. Il Nero risponde più spesso con [[l:Q:d7d5]], più di una volta su due [[f:4]]. Un'altra strada è [[l:Q:g8f6]], che sviluppa il cavallo e tiene d'occhio il centro [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 3934830 partite; vince il Bianco 49.1%, patta 5.7%, vince il Nero 45.2%
- Mosse più giocate: d5 55.8%, e5 10.7%, e6 9.1%, Nf6 6.2%, Nc6 5.5%
- Avversario: **d5** (55.8%, 2196884 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **e5** (10.7%, 419312 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il Nero offre in e5 un pedone senza difensori [[f:1]]. È un errore [[f:2]]. Con [[l:Q:d4e5]] il Bianco lo prende e guadagna materiale [[f:3]][[f:4]].
  - Approfondita: Questo pedone è un invito che conviene accettare: è un errore del Nero [[f:2]]. Il pedone in e5 non ha difensori, quindi [[l:Q:d4e5]] lo prende e il Nero non può riprendere [[f:1]][[f:3]]. Il Bianco ha un vantaggio chiaro [[f:5]]. La risposta più frequente del Nero è [[l:rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -:b8c6]], che attacca il pedone in e5 [[f:6]][[f:7]]. Poi una possibile continuazione è [[l:r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -:g1f3]], con il cavallo che protegge il pedone [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"statico"} [2] {"minCp":98,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"e7e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"base":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","line":["d4e5"],"points":1,"side":"w","type":"materiale"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":2,"percent":40.25639317426932,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [8] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 2: 1. d4 d5

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.27: c4 dxc4 Nf3 Nf6 e3 c5 Bxc4 e6 O-O a6
  - +0.16: Nf3 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O
  - +0.09: e3 Nf6 c4 e6 Nf3 Be7 Be2 dxc4 O-O c5
  - +0.05: Bf4 c5 e3 cxd4 exd4 Nc6 Nf3 Bf5 c4 e6
  - 0.00: c3 Nf6 Nf3 e6 Bf4 Bd6 e3 O-O Nbd2 c5
- Fascia: 2185245 partite; vince il Bianco 48.5%, patta 5.6%, vince il Nero 45.8%
- Mosse più giocate: Bf4 20.7%, Nc3 19.4%, Nf3 15.2%, e3 15.2%, c4 12.8%
- La tua mossa: **Bf4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 [[f:1]][[f:2]]. Il Nero può subito farsi sentire con [[l:Q:c7c5]] [[f:3]].
  - Approfondita: Con questa mossa si arriva al «Sistema Londra accelerato» («Queen's Pawn Game: Accelerated London System») [[f:4]]. Da f4 l'alfiere controlla la casa e5 [[f:1]][[f:2]]. La risposta che si vede di più è [[l:Q:b8c6]] [[f:5]]. Il Nero ha però anche [[l:Q:c7c5]], che sfida subito il pedone in d4 [[f:3]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [5] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"}

## Posizione 3: 1. d4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +1.13: dxe5 Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O
  - +0.19: e3 exd4 exd4 d5 Nf3 Nc6 Be2 Be7 O-O Nf6
  - +0.15: Nc3 exd4 Qxd4 Nc6 Qe3+ Nge7 Nd5 d6 Nf3 Ne5
- Fascia: 415861 partite; vince il Bianco 52.4%, patta 5.9%, vince il Nero 41.7%
- Mosse più giocate: dxe5 53.0%, Nf3 12.6%, e3 10.2%, e4 5.6%, c3 5.4%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e2e3]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d4e5]] compare nel 53% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:b8c6]], compare nel 24,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"e2e3","distacco":"sensibile","pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":53.01362714945619,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":1,"percent":24.754528603153044,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 4: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 450816 partite; vince il Bianco 52.8%, patta 4.8%, vince il Nero 42.3%
- Mosse più giocate: Nc6 38.3%, Nf6 17.1%, Bf5 14.4%, e6 12.1%, f6 3.3%
- Avversario: **Nc6** (38.3%, 172628 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa il cavallo in c6, che controlla d4 ed e5 [[f:1]][[f:2]]. Tu rispondi con [[l:Q:e2e3]] e dai sostegno al pedone in d4 [[f:3]].
  - Approfondita: Il cavallo esce in c6 e punta le case d4 ed e5 [[f:1]][[f:2]]. La tua mossa è [[l:Q:e2e3]]: il pedone difende d4 [[f:3]][[f:4]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:5]]. Così il pedone in d4, attaccato dal cavallo, è protetto anche da e3 [[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 6: 1. d4 d5 2. Bf4 Nc6

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: e3 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 e6 Nd2 Bd6
  - +0.24: Nc3 a6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Nf6
  - +0.23: a3 f6 Bg3 e5 dxe5 fxe5 e4 dxe4 Qxd8+ Kxd8
  - +0.21: Nf3 Bg4 c4 e6 e3 Nf6 c5 Nh5 Nbd2 Nxf4
  - +0.09: c4 dxc4 Nf3 Nf6 e3 e5 Bxe5 Bb4+ Nfd2 b5
- Fascia: 176091 partite; vince il Bianco 51.8%, patta 4.6%, vince il Nero 43.6%
- Mosse più giocate: e3 54.7%, Nf3 22.9%, Nc3 12.4%, c3 6.5%, Qd3 0.6%
- La tua mossa: **e3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e3 protegge il pedone in d4 dal cavallo in c6 [[f:1]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]].
  - Approfondita: Il pedone in d4 ora ha un compagno che lo sostiene in e3 [[f:1]]. Aspettati soprattutto [[l:Q:g8f6]] o [[l:Q:c8f5]] [[f:3]][[f:4]]. Se il Nero gioca [[l:Q:g8f6]], la tua mossa è [[l:r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -:b1d2]] [[f:5]]. Esce così anche il cavallo dalla parte della donna [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"level":2,"percent":40.1230723300871,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [4] {"level":2,"percent":26.868990508348944,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [5] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 10: 1. d4 d5 2. Bf4 Nc6 3. e3

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.32: Nf6 Nd2 Bf5 Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3
  - +0.42: e6 c4 Nf6 Nc3 Bb4 Rc1 O-O a3 Bxc3+ Rxc3
  - +0.45: Bf5 c4 Nf6 Nf3 e6 Nc3 Bb4 Rc1 O-O a3
- Fascia: 96095 partite; vince il Bianco 52.0%, patta 4.6%, vince il Nero 43.4%
- Mosse più giocate: Nf6 41.0%, Bf5 22.8%, e6 12.5%, f6 8.3%, e5 5.9%
- Avversario: **Nf6** (41.0%, 39409 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero fa uscire il secondo cavallo in f6 e guarda la casa e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:b1d2]], che sorveglia anche quella casa [[f:3]][[f:4]].
  - Approfondita: Il cavallo in f6 controlla la casa e4, al centro [[f:1]][[f:2]]. Il repertorio risponde con [[l:Q:b1d2]]. Un altro pezzo al lavoro, con l'occhio su e4 [[f:3]][[f:4]]. La scelta più comune tra i giocatori è invece [[l:Q:g1f3]] [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [4] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [5] {"level":2,"percent":38.772357923968684,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [6] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"}

## Posizione 14: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.29: Nd2 Bf5 c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5
  - +0.28: a3 Bg4 Nf3 e6 c4 Bd6 Bg5 h6 Bh4 Be7
  - +0.27: Nf3 Bg4 Nbd2 e6 h3 Bxf3 Qxf3 Bd6 c3 Bxf4
  - +0.18: Bd3 Nb4 Bb5+ c6 Ba4 Bf5 a3 Na6 Nd2 e6
  - +0.15: Bb5 e6 c3 Bd6 Nf3 O-O Nbd2 Ne7 Bd3 c5
- Fascia: 59588 partite; vince il Bianco 51.8%, patta 4.7%, vince il Nero 43.4%
- Mosse più giocate: Nf3 34.7%, Bd3 22.9%, c3 15.8%, Bb5 7.9%, Nc3 6.8%
- La tua mossa: **Nd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in d2 e controlla la casa e4 [[f:1]][[f:2]]. Il Bianco mette in gioco un altro pezzo [[f:1]].
  - Approfondita: Il cavallo si sviluppa in d2 e da lì tiene d'occhio la casa e4 [[f:1]][[f:2]]. Il Nero continua più spesso con [[l:Q:c8f5]], che esce con l'alfiere [[f:3]][[f:4]]. Se il Nero gioca [[l:Q:c8f5]], la tua mossa è [[l:r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -:a2a3]] [[f:5]]. Quella spintarella controlla la casa b4, dove il cavallo nero non potrà andare tranquillo [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [4] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [5] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"}

## Posizione 17: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.30: Bf5 c4 e6 Ngf3 Bd6 Bg5 O-O Be2 h6 Bh4
  - +0.31: Bg4 Be2 Bxe2 Nxe2 e6 O-O Bd6 c4 O-O Qc2
  - +0.39: a6 c4 Bf5 Ngf3 e6 Rc1 Bd6 Ne5 O-O Be2
  - +0.39: e6 Ngf3 Bd6 Bg3 O-O c4 b6 Rc1 Bb7 Bd3
  - +0.40: h6 Ngf3 e6 Bg3 Bd6 c4 O-O Rc1 Re8 Ne5
- Fascia: 3231 partite; vince il Bianco 50.7%, patta 4.0%, vince il Nero 45.2%
- Mosse più giocate: Bf5 31.0%, Bg4 23.7%, e6 23.0%, e5 6.7%, Ne4 5.4%
- Avversario: **Bf5** (31.0%, 1000 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 [[f:1]][[f:2]]. La tua mossa è [[l:Q:a2a3]], che chiude al cavallo nero la casa b4 [[f:3]].
  - Approfondita: L'alfiere nero esce in f5 e guarda e4 [[f:1]][[f:2]]. La tua mossa è [[l:Q:a2a3]]: il pedone controlla la casa b4, dove il cavallo in c6 non potrà più stare [[f:3]][[f:4]]. La scelta più frequente in questa posizione è [[l:Q:c2c3]] [[f:5]]. La prima scelta dell'analisi, invece, è proprio la spinta del repertorio [[f:4]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"} [4] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"a2a3"} [5] {"level":2,"percent":37.73508866200967,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"}

## Posizione 20: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.30: a3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.30: c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.27: Ngf3 e6 c4 Bd6 Bg3 O-O a3 Ne7 Be2 b6
  - +0.25: Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3 O-O Bxc6 bxc6
  - +0.24: Rc1 e6 c4 Bd6 Bxd6 Qxd6 a3 O-O Ngf3 a5
- Fascia: 1900 partite; vince il Bianco 47.8%, patta 4.6%, vince il Nero 47.6%
- Mosse più giocate: c3 40.5%, Ngf3 31.6%, Bd3 11.2%, c4 4.7%, Bb5 4.5%
- La tua mossa: **a3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in a3 toglie al cavallo in c6 la casa b4 [[f:1]]. Se il Nero gioca [[l:Q:e7e6]], la tua mossa è [[l:r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -:c2c4]], che sfida il pedone in d5 [[f:2]].
  - Approfondita: Un passo sul bordo con un compito preciso: il cavallo in c6 non può più usare la casa b4 [[f:1]]. Il Nero può rispondere con [[l:Q:e7e6]] [[f:3]]. Lasciando e7, quel pedone apre la strada all'alfiere in f8 [[f:4]]. Se il Nero gioca [[l:Q:e7e6]], la tua mossa è [[l:r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -:c2c4]], all'assalto del pedone in d5 [[f:2]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"level":2,"percent":70.33248081841433,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [4] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 21: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.11: e6 c4 dxc4 Bxc4 Bd6 Bg5 h6 Bh4 g5 Bg3
  - +0.14: a6 c4 e6 Ngf3 Bd6 Bg5 Be7 Rc1 h6 Bh4
  - +0.17: h6 c4 e6 Rc1 Bd6 Bxd6 Qxd6 Qb3 Nd8 Be2
  - +0.18: Nd7 Ngf3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Be2
  - +0.20: a5 c4 e6 Qb3 Bd6 Bxd6 Qxd6 c5 Qd7 Qxb7
- Fascia: 24 partite; vince il Bianco 58.3%, patta 4.2%, vince il Nero 37.5%
- Mosse più giocate: e6 75.0%, e5 8.3%, a6 4.2%, Qd7 4.2%, Nh5 4.2%
- Fine della linea: dati-insufficienti
