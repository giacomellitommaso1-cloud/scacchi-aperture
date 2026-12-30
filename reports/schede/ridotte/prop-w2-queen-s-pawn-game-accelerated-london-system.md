# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game: Accelerated London System (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w2-queen-s-pawn-game-accelerated-london-system` (altra), albero `w2-queen-s-pawn-game-accelerated-london-system`
- Mosse da spiegare (segnate DA SPIEGARE): 14
- Metriche: solidità -19 cp, popolarità 5.5%, posizioni da imparare 26, copertura alla mossa 5 7.9%, S 0.18, T 0.07
- Contro: Meno prevedibile: solo l'8% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 26% di «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w2-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.07853100231253073} [2] {"metric":"coverage5","treeId":"w2-three-knights-opening","type":"metrica","value":0.26395548475399866}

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
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l2`: scripts/data-repertori.ts, scaricata il 2026-12-18T01:37:51.196Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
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
- Fascia: 11842813 partite; vince il Bianco 51.0%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: d5 57.2%, Nf6 10.3%, e6 8.2%, e5 7.4%, d6 3.3%
- Avversario: **d5** (57.2%, 6775678 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **e5** (7.4%, 880480 partite, errore-utile: vantaggio) — DA SPIEGARE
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
- Fascia: 6761753 partite; vince il Bianco 51.5%, patta 4.2%, vince il Nero 44.3%
- Mosse più giocate: Bf4 26.2%, c4 24.8%, Nf3 15.4%, Nc3 12.6%, e3 11.1%
- La tua mossa: **Bf4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 [[f:1]][[f:2]]. Il Nero può subito farsi sentire con [[l:Q:c7c5]] [[f:3]].
  - Approfondita: Con questa mossa si arriva al «Sistema Londra accelerato» («Queen's Pawn Game: Accelerated London System») [[f:4]]. Da f4 l'alfiere controlla la casa e5 [[f:1]][[f:2]]. La risposta che si vede di più è [[l:Q:b8c6]] [[f:5]]. Il Nero ha però anche [[l:Q:c7c5]], che sfida subito il pedone in d4 [[f:3]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [5] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"}

## Posizione 5: 1. d4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +1.13: dxe5 Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O
  - +0.19: e3 exd4 exd4 d5 Nf3 Nc6 Be2 Be7 O-O Nf6
  - +0.15: Nc3 exd4 Qxd4 Nc6 Qe3+ Nge7 Nd5 d6 Nf3 Ne5
- Fascia: 876823 partite; vince il Bianco 50.7%, patta 3.7%, vince il Nero 45.6%
- Mosse più giocate: dxe5 60.3%, d5 8.9%, e3 6.8%, Nf3 6.5%, c3 5.3%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e2e3]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d4e5]] compare nel 53% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:b8c6]], compare nel 24,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"e2e3","distacco":"sensibile","pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":53.01362714945619,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":1,"percent":24.754528603153044,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 6: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 1771017 partite; vince il Bianco 52.7%, patta 4.2%, vince il Nero 43.1%
- Mosse più giocate: Nc6 37.8%, Nf6 20.4%, Bf5 14.4%, e6 13.4%, c5 2.9%
- Avversario: **Nc6** (37.8%, 669996 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa il cavallo in c6, che controlla d4 ed e5 [[f:1]][[f:2]]. Tu rispondi con [[l:Q:e2e3]] e dai sostegno al pedone in d4 [[f:3]].
  - Approfondita: Il cavallo esce in c6 e punta le case d4 ed e5 [[f:1]][[f:2]]. La tua mossa è [[l:Q:e2e3]]: il pedone difende d4 [[f:3]][[f:4]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:5]]. Così il pedone in d4, attaccato dal cavallo, è protetto anche da e3 [[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 10: 1. d4 d5 2. Bf4 Nc6

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: e3 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 e6 Nd2 Bd6
  - +0.24: Nc3 a6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Nf6
  - +0.23: a3 f6 Bg3 e5 dxe5 fxe5 e4 dxe4 Qxd8+ Kxd8
  - +0.21: Nf3 Bg4 c4 e6 e3 Nf6 c5 Nh5 Nbd2 Nxf4
  - +0.09: c4 dxc4 Nf3 Nf6 e3 e5 Bxe5 Bb4+ Nfd2 b5
- Fascia: 677123 partite; vince il Bianco 53.5%, patta 4.2%, vince il Nero 42.3%
- Mosse più giocate: e3 57.5%, Nf3 24.1%, Nc3 10.4%, c3 5.9%, a3 0.4%
- La tua mossa: **e3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e3 protegge il pedone in d4 dal cavallo in c6 [[f:1]]. Lasciando e2, apre anche la strada all'alfiere in f1 e alla donna in d1 [[f:2]].
  - Approfondita: Il pedone in d4 ora ha un compagno che lo sostiene in e3 [[f:1]]. Aspettati soprattutto [[l:Q:g8f6]] o [[l:Q:c8f5]] [[f:3]][[f:4]]. Se il Nero gioca [[l:Q:g8f6]], la tua mossa è [[l:r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -:b1d2]] [[f:5]]. Esce così anche il cavallo dalla parte della donna [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"level":2,"percent":40.1230723300871,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [4] {"level":2,"percent":26.868990508348944,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [5] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 18: 1. d4 d5 2. Bf4 Nc6 3. e3

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.32: Nf6 Nd2 Bf5 Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3
  - +0.42: e6 c4 Nf6 Nc3 Bb4 Rc1 O-O a3 Bxc3+ Rxc3
  - +0.45: Bf5 c4 Nf6 Nf3 e6 Nc3 Bb4 Rc1 O-O a3
- Fascia: 388552 partite; vince il Bianco 53.2%, patta 4.2%, vince il Nero 42.5%
- Mosse più giocate: Nf6 40.1%, Bf5 26.9%, e6 10.4%, f6 8.5%, a6 6.4%
- Avversario: **Nf6** (40.1%, 155899 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero fa uscire il secondo cavallo in f6 e guarda la casa e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:b1d2]], che sorveglia anche quella casa [[f:3]][[f:4]].
  - Approfondita: Il cavallo in f6 controlla la casa e4, al centro [[f:1]][[f:2]]. Il repertorio risponde con [[l:Q:b1d2]]. Un altro pezzo al lavoro, con l'occhio su e4 [[f:3]][[f:4]]. La scelta più comune tra i giocatori è invece [[l:Q:g1f3]] [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [4] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [5] {"level":2,"percent":38.772357923968684,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [6] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"}

## Posizione 26: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.29: Nd2 Bf5 c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5
  - +0.28: a3 Bg4 Nf3 e6 c4 Bd6 Bg5 h6 Bh4 Be7
  - +0.27: Nf3 Bg4 Nbd2 e6 h3 Bxf3 Qxf3 Bd6 c3 Bxf4
  - +0.18: Bd3 Nb4 Bb5+ c6 Ba4 Bf5 a3 Na6 Nd2 e6
  - +0.15: Bb5 e6 c3 Bd6 Nf3 O-O Nbd2 Ne7 Bd3 c5
- Fascia: 243426 partite; vince il Bianco 53.4%, patta 4.4%, vince il Nero 42.2%
- Mosse più giocate: Nf3 38.8%, Bd3 18.2%, c3 14.8%, Bb5 8.0%, Nc3 5.7%
- La tua mossa: **Nd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in d2 e controlla la casa e4 [[f:1]][[f:2]]. Il Bianco mette in gioco un altro pezzo [[f:1]].
  - Approfondita: Il cavallo si sviluppa in d2 e da lì tiene d'occhio la casa e4 [[f:1]][[f:2]]. Il Nero continua più spesso con [[l:Q:c8f5]], che esce con l'alfiere [[f:3]][[f:4]]. Se il Nero gioca [[l:Q:c8f5]], la tua mossa è [[l:r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -:a2a3]] [[f:5]]. Quella spintarella controlla la casa b4, dove il cavallo nero non potrà andare tranquillo [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [4] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [5] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"}

## Posizione 34: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.30: Bf5 c4 e6 Ngf3 Bd6 Bg5 O-O Be2 h6 Bh4
  - +0.31: Bg4 Be2 Bxe2 Nxe2 e6 O-O Bd6 c4 O-O Qc2
  - +0.39: a6 c4 Bf5 Ngf3 e6 Rc1 Bd6 Ne5 O-O Be2
  - +0.39: e6 Ngf3 Bd6 Bg3 O-O c4 b6 Rc1 Bb7 Bd3
  - +0.40: h6 Ngf3 e6 Bg3 Bd6 c4 O-O Rc1 Re8 Ne5
- Fascia: 12448 partite; vince il Bianco 53.5%, patta 4.4%, vince il Nero 42.1%
- Mosse più giocate: Bf5 39.5%, e6 27.3%, Bg4 14.2%, Ne4 4.0%, e5 3.5%
- Avversario: **Bf5** (39.5%, 4921 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 [[f:1]][[f:2]]. La tua mossa è [[l:Q:a2a3]], che chiude al cavallo nero la casa b4 [[f:3]].
  - Approfondita: L'alfiere nero esce in f5 e guarda e4 [[f:1]][[f:2]]. La tua mossa è [[l:Q:a2a3]]: il pedone controlla la casa b4, dove il cavallo in c6 non potrà più stare [[f:3]][[f:4]]. La scelta più frequente in questa posizione è [[l:Q:c2c3]] [[f:5]]. La prima scelta dell'analisi, invece, è proprio la spinta del repertorio [[f:4]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"} [4] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"a2a3"} [5] {"level":2,"percent":37.73508866200967,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"}

## Posizione 42: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.30: a3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.30: c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.27: Ngf3 e6 c4 Bd6 Bg3 O-O a3 Ne7 Be2 b6
  - +0.25: Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3 O-O Bxc6 bxc6
  - +0.24: Rc1 e6 c4 Bd6 Bxd6 Qxd6 a3 O-O Ngf3 a5
- Fascia: 7444 partite; vince il Bianco 51.1%, patta 4.2%, vince il Nero 44.8%
- Mosse più giocate: c3 37.7%, Ngf3 30.9%, c4 10.9%, Bb5 6.3%, Bd3 6.2%
- La tua mossa: **a3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in a3 toglie al cavallo in c6 la casa b4 [[f:1]]. Se il Nero gioca [[l:Q:e7e6]], la tua mossa è [[l:r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -:c2c4]], che sfida il pedone in d5 [[f:2]].
  - Approfondita: Un passo sul bordo con un compito preciso: il cavallo in c6 non può più usare la casa b4 [[f:1]]. Il Nero può rispondere con [[l:Q:e7e6]] [[f:3]]. Lasciando e7, quel pedone apre la strada all'alfiere in f8 [[f:4]]. Se il Nero gioca [[l:Q:e7e6]], la tua mossa è [[l:r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -:c2c4]], all'assalto del pedone in d5 [[f:2]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"level":2,"percent":70.33248081841433,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [4] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 45: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.11: e6 c4 dxc4 Bxc4 Bd6 Bg5 h6 Bh4 g5 Bg3
  - +0.14: a6 c4 e6 Ngf3 Bd6 Bg5 Be7 Rc1 h6 Bh4
  - +0.17: h6 c4 e6 Rc1 Bd6 Bxd6 Qxd6 Qb3 Nd8 Be2
  - +0.18: Nd7 Ngf3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Be2
  - +0.20: a5 c4 e6 Qb3 Bd6 Bxd6 Qxd6 c5 Qd7 Qxb7
- Fascia: 391 partite; vince il Bianco 52.4%, patta 2.6%, vince il Nero 45.0%
- Mosse più giocate: e6 70.3%, Ne4 6.9%, a6 3.8%, g6 3.8%, h6 3.6%
- Avversario: **e6** (70.3%, 275 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e6 protegge l'alfiere in f5 [[f:1]]. La tua risposta è [[l:Q:c2c4]], che sfida il centro nero [[f:3]].
  - Approfondita: Con un solo passo il Nero difende l'alfiere in f5, finora scoperto [[f:1]]. Inoltre, lasciando e7, libera la strada all'alfiere in f8 [[f:2]]. Il repertorio sceglie [[l:Q:c2c4]]: il pedone bianco sfida quello nero in d5 [[f:3]]. Dopo la tua [[l:Q:c2c4]], il Nero può rispondere con [[l:r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -:f8d6]], con l'alfiere che esce [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"f5","chi":"","con":"p","da":"e6","pezzo":"b","stato":"scoperto"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"level":2,"percent":49.166666666666664,"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [5] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"}

## Posizione 48: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6

- FEN: `r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.39: c4 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8 Ng3 Bg6
  - +0.35: Ngf3 Bd6 Bg3 Ne7 c4 c6 Be2 Ne4 Bxd6 Qxd6
  - +0.16: Bd3 Bxd3 cxd3 Bd6 Bg3 O-O Rc1 Ne7 Ngf3 h6
  - +0.13: Bg3 h5 Bh4 Ne7 c4 Ng6 Bxf6 Qxf6 Qb3 O-O-O
  - +0.05: Ne2 Bd6 c4 e5 dxe5 Bxe5 Nf3 Bxf4 Nxf4 d4
- Fascia: 331 partite; vince il Bianco 54.1%, patta 2.7%, vince il Nero 43.2%
- Mosse più giocate: Ngf3 46.2%, c4 20.2%, Bb5 8.8%, h3 6.9%, c3 6.0%
- La tua mossa: **c4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c4 attacca il centro nero: sfida il pedone in d5 [[f:1]]. Lasciando c2, apre anche una strada alla donna in d1 [[f:2]].
  - Approfondita: Il pedone in c4 sfida quello in d5 [[f:1]]. Una possibile continuazione per il Nero è [[l:Q:d5c4]] [[f:3]]. Puoi trovarti davanti anche [[l:Q:f8d6]], che sviluppa l'alfiere [[f:4]]. Se il Nero gioca [[l:Q:f8d6]], la tua mossa è [[l:r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -:f4d6]]: alfiere per alfiere [[f:5]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"d5c4"} [4] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [5] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f4d6"}

## Posizione 49: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6 6. c4

- FEN: `r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.27: dxc4 Ngf3 Na5 Ne5 Bd6 Bxc4 Bxe5 Bxe5 Nxc4 Qa4+
  - +0.32: Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 O-O Nc3 Be4 Qb3
  - +0.42: h6 Rc1 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 O-O Nc3
  - +0.45: Be7 Ngf3 O-O Be2 a5 O-O Bd6 Bg5 h6 Bh4
  - +0.46: a6 Ngf3 Bd6 Bg3 O-O Be2 h6 Bh4 a5 Rc1
- Fascia: 120 partite; vince il Bianco 70.0%, patta 1.7%, vince il Nero 28.3%
- Mosse più giocate: Bd6 49.2%, dxc4 25.0%, Be7 9.2%, Ne4 4.2%, a6 3.3%
- Avversario: **Bd6** (49.2%, 59 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero mette l'alfiere in d6, di fronte al tuo [[f:1]][[f:3]]. La tua risposta è lo scambio [[l:Q:f4d6]] [[f:3]].
  - Approfondita: L'alfiere nero esce in d6, controlla la casa e5 e si mette in linea con il tuo in f4 [[f:1]][[f:4]]. Ora tra il re nero e la torre non restano pezzi e l'arrocco corto è pronto [[f:2]]. La tua risposta è [[l:Q:f4d6]], con lo scambio degli alfieri [[f:5]][[f:3]]. Così l'alfiere nero appena uscito se ne va subito [[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f4d6"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [5] {"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"f4d6"}

## Posizione 50: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6 6. c4 Bd6

- FEN: `r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.31: Bxd6 Qxd6 c5 Qe7 Bb5 O-O Ngf3 Nd8 O-O c6
  - +0.23: Bg5 h6
  - +0.10: cxd5 exd5 Bxd6 Qxd6 Rc1 O-O Qb3 Ne7 Ngf3 c6
  - +0.09: Ne2 Bd3 Bg5 dxc4 Nc3 Bxf1 Rxf1 O-O Nxc4 Rb8
  - +0.08: Bg3 Bxg3 hxg3 e5 dxe5 Nxe5 Ngf3 Nxc4 Nxc4 dxc4
- Fascia: 59 partite; vince il Bianco 67.8%, patta 3.4%, vince il Nero 28.8%
- Mosse più giocate: Bxd6 39.0%, Bg3 37.3%, Bg5 10.2%, c5 6.8%, cxd5 3.4%
- La tua mossa: **Bxd6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Bianco scambia gli alfieri in d6 [[f:1]]. Se il Nero gioca [[l:Q:d8d6]], cioè riprende con la donna, una possibile continuazione è [[l:r3k2r/ppp2ppp/2nqpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR w KQkq -:c4c5]] [[f:2]][[f:3]].
  - Approfondita: Si scambia un alfiere con un alfiere, e il Nero può riprendere [[f:1]]. Una possibile continuazione è che il Nero riprenda con la donna, con [[l:Q:d8d6]] [[f:3]][[f:2]]. In quel caso una possibile continuazione è [[l:r3k2r/ppp2ppp/2nqpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR w KQkq -:c4c5]] [[f:3]]. Il tuo pedone avanza e va ad attaccare la donna nera [[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f4d6"} [2] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"r2qk2r/ppp2ppp/2nBpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"d8d6"} [3] {"pos":"r2qk2r/ppp2ppp/2nBpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"d8d6"} [4] {"kind":"attacca","params":{"casa":"d6","con":"p","da":"c5","perche":"vale-di-piu","pezzo":"q"},"pos":"r3k2r/ppp2ppp/2nqpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c4c5"}

## Posizione 51: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6 6. c4 Bd6 7. Bxd6

- FEN: `r2qk2r/ppp2ppp/2nBpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.25: Qxd6 c5 Qe7 Bb5 O-O Bxc6 bxc6 Ngf3 Rfb8 b4
  - +0.39: cxd6 cxd5 exd5 Ne2 O-O Nc3 Be4 Qb3 Na5 Qb4
  - +3.07: Bg4 f3 cxd6 fxg4 h6 cxd5 Nxd5 Qf3 O-O Bd3
  - +3.44: Nxd4 Bxc7 Qxc7 exd4 O-O-O Ngf3 g5 Rc1 Kb8 Be2
  - +3.74: dxc4 Bg3 b5 Rc1 O-O Ngf3 Ne4 Be2 Nxd2 Qxd2
- Fascia: 23 partite; vince il Bianco 60.9%, patta 0.0%, vince il Nero 39.1%
- Mosse più giocate: Qxd6 87.0%, cxd6 13.0%
- Fine della linea: dati-insufficienti
