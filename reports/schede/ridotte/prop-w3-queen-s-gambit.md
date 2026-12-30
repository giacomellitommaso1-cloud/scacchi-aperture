# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Gambit (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w3-queen-s-gambit` (classica-tattica), albero `w3-queen-s-gambit`
- Mosse da spiegare (segnate DA SPIEGARE): 19
- Metriche: solidità -3 cp, popolarità 7.9%, posizioni da imparare 62, copertura alla mossa 5 23.1%, S 0.10, T 0.23
- Pro: Più occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 23%, contro una del 13% per «Partita Scozzese» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23177150901578966} [2] {"metric":"T","treeId":"w3-scotch-game","type":"metrica","value":0.133310620811095}
- Contro: Meno prevedibile: solo il 23% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 38% di «Partita Scozzese» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23069230990267325} [2] {"metric":"coverage5","treeId":"w3-scotch-game","type":"metrica","value":0.37662813975419634}

## Obiettivo e piani

- Linea più giocata dai Maestri: c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bh4 dxc4 e4 g5 Bg3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d5c4 12%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 57%, Bianco Nc3 54%, Bianco Nf3 52%
- Struttura alla fine della linea: {"centralPawns":3,"doubled":["c4","c6"],"halfOpenFiles":["b:d","w:c"],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:c7c6 g1f3 g8f6 b1c3 e7e6 c1g5 h7h6 g5h4 d5c4 e2e4 g7g5 h4g3]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:c7c6 g1f3 g8f6 b1c3 e7e6 c1g5 h7h6 g5h4 d5c4 e2e4 g7g5 h4g3]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/pp3p2/2p1pn1p/6p1/2pPP3/2N2NB1/PP3PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l3`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:22:19.131Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 73748576 partite; vince il Bianco 49.5%, patta 4.3%, vince il Nero 46.2%
- Mosse più giocate: e4 65.5%, d4 23.9%, c4 2.6%, Nf3 2.4%, e3 1.2%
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
- Fascia: 17604451 partite; vince il Bianco 50.3%, patta 4.4%, vince il Nero 45.3%
- Mosse più giocate: d5 50.8%, Nf6 15.8%, e6 8.7%, e5 6.9%, g6 3.7%
- Avversario: **d5** (50.8%, 8935564 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **e5** (6.9%, 1210232 partite, errore-utile: vantaggio) — DA SPIEGARE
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
- Fascia: 8924148 partite; vince il Bianco 51.3%, patta 4.6%, vince il Nero 44.1%
- Mosse più giocate: c4 33.1%, Bf4 23.6%, Nf3 15.8%, Nc3 9.3%, e3 8.6%
- La tua mossa: **c4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone bianco in c4 sfida il tuo pedone in d5 [[f:1]]. La tua risposta è [[l:Q:c7c6]], che dà sostegno al centro [[f:2]].
  - Approfondita: Il Bianco attacca il centro dal fianco: il pedone in c4 sfida quello in d5 [[f:1]]. La casa c2 si libera e la donna bianca in d1 ha strada [[f:3]]. Questo è il «Gambetto di Donna» («Queen's Gambit») [[f:4]]. La tua mossa è [[l:Q:c7c6]], e così il pedone in d5 è difeso [[f:2]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"}

## Posizione 5: 1. d4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +1.13: dxe5 Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O
  - +0.19: e3 exd4 exd4 d5 Nf3 Nc6 Be2 Be7 O-O Nf6
  - +0.15: Nc3 exd4 Qxd4 Nc6 Qe3+ Nge7 Nd5 d6 Nf3 Ne5
- Fascia: 1207698 partite; vince il Bianco 49.0%, patta 3.7%, vince il Nero 47.3%
- Mosse più giocate: dxe5 67.9%, d5 11.6%, e3 4.7%, c3 4.0%, c4 3.3%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e2e3]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d4e5]] compare nel 53% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:b8c6]], compare nel 24,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"e2e3","distacco":"sensibile","pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":53.01362714945619,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":1,"percent":24.754528603153044,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 6: 1. d4 d5 2. c4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 e3
  - +0.20: e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 h6 Bh4
  - +0.26: dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6
  - +0.40: c5 cxd5 Qxd5 Nf3 cxd4 Nc3 Qa5 Nxd4 Nf6 a3
  - +0.42: Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4 a3 Bxc3+ bxc3
- Fascia: 2957787 partite; vince il Bianco 53.2%, patta 4.5%, vince il Nero 42.4%
- Mosse più giocate: dxc4 28.2%, e6 24.4%, c6 18.2%, Nf6 15.9%, Bf5 3.7%
- Avversario: **dxc4** (28.2%, 833520 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero prende il pedone in c4: è il «Gambetto di Donna accettato» («Queen's Gambit Accepted») [[f:1]][[f:2]]. La tua risposta è [[l:Q:g1f3]] [[f:3]][[f:4]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apre anche la strada alla donna in d8 [[f:5]]. La tua mossa è [[l:Q:g1f3]]: il cavallo difende la casa d4 [[f:3]][[f:4]]. Il Nero poteva anche giocare [[l:P:c7c6]], che l'analisi mette appena davanti [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"openingId":"89dfe6450b","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"d5c4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"}

## Posizione 10: 1. d4 d5 2. c4 dxc4

- FEN: `rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf3 e6 e3 Nf6 Bxc4 c5 O-O cxd4 exd4 Be7
  - +0.27: e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6 fxe6
  - +0.14: e3 e5 Bxc4 exd4 exd4 Bd6 Nf3 Nf6 O-O O-O
  - +0.07: Nc3 Nf6 e3 e5 Bxc4 exd4 exd4 Bd6 Nf3 O-O
  - 0.00: Qa4+ Nd7 Nf3 a6 Nc3 Rb8 Qxc4 b5 Qd3 Bb7
- Fascia: 833089 partite; vince il Bianco 56.0%, patta 4.2%, vince il Nero 39.9%
- Mosse più giocate: e4 34.1%, Nc3 28.0%, e3 25.9%, Nf3 7.5%, Qa4+ 2.4%
- La tua mossa: **Nf3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. Il pedone in c4 resta lì: prima metti in gioco un pezzo [[f:2]].
  - Approfondita: Niente fretta di recuperare: prima il cavallo, che protegge il pedone in d4 [[f:1]][[f:2]]. Da f3 controlla anche la casa e5 [[f:3]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:4]]. L'alternativa [[l:P:e2e4]] per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il Nero può rispondere con [[l:Q:a7a6]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"5e294e0adb","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e2e4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 22: 1. d4 d5 2. c4 dxc4 3. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: a6 e3 c5 Bxc4 Nf6 O-O e6 Nbd2 Nbd7 a4
  - +0.22: e6 e3 Nf6 Bxc4 a6 O-O c5 dxc5 Bxc5 Qxd8+
  - +0.25: Nf6 e3 c5 Bxc4 a6 O-O e6 Nbd2 Nbd7 e4
- Fascia: 62426 partite; vince il Bianco 58.1%, patta 4.1%, vince il Nero 37.9%
- Mosse più giocate: Nf6 24.9%, e6 16.2%, Bg4 12.0%, Nc6 10.3%, b5 10.0%
- Avversario: **Nf6** (24.9%, 15535 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo nero esce in f6 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:e2e3]] [[f:3]].
  - Approfondita: Il Nero mette in gioco un cavallo puntato sul centro [[f:1]][[f:2]]. La tua mossa nel repertorio è [[l:Q:e2e3]] [[f:3]]. La casa e2 si libera e l'alfiere in f1 ha strada [[f:6]]. Per l'analisi il Nero aveva anche [[l:P:a7a6]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **Bg4** (12.0%, 7515 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (mossa): L'alfiere nero in g4 si fa vedere, ma [[l:P:c8g4]] è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]], che attacca insieme l'alfiere e il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: L'alfiere in g4 sembra attivo, ma è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]]: un doppio attacco, contro l'alfiere in g4 e contro il pedone in c4, entrambi senza difensori [[f:2]][[f:3]]. Dopo la tua mossa il Bianco ha un leggero vantaggio [[f:4]]. Per il Bianco [[l:Q:f3e5]] sta davanti anche a [[l:Q:e2e3]], di poco [[f:5]]. Dopo la tua mossa, una possibile continuazione è [[l:rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -:g4d7]], con l'alfiere che scappa dal cavallo [[f:6]][[f:7]].
  - Fatti: [1] {"minCp":76,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [3] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [7] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 34: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.28: e3 a6 Bxc4 c5 O-O e6 dxc5 Qxd1 Rxd1 Bxc5
  - +0.12: Qa4+ Nc6 Qxc4 e5 Nxe5 Nxe5 dxe5 Ng4 Nc3 c6
  - 0.00: Nc3 a6 e4 b5 e5 Nd5 a4 e6 axb5 Bb4
- Fascia: 35917 partite; vince il Bianco 57.2%, patta 4.1%, vince il Nero 38.7%
- Mosse più giocate: Nc3 39.2%, e3 32.8%, g3 11.6%, Qa4+ 6.1%, Bg5 3.5%
- La tua mossa: **e3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Lasciando e2, il pedone libera la strada al tuo alfiere in f1 [[f:1]]. Un passo piccolo, con un effetto concreto.
  - Approfondita: Un passo piccolo con un effetto preciso: la casa e2 si libera e l'alfiere in f1 ha la strada aperta [[f:1]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:2]]. L'alternativa [[l:P:d1a4]] resta poco indietro [[f:3]][[f:4]]. Per il Nero una possibile continuazione è [[l:Q:a7a6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"cc64be9b9a","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1a4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 36: 1. d4 d5 2. c4 dxc4 3. Nf3 Bg4

- FEN: `rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.96: Ne5 Bd7 Nc3 e6 e4 b5 Qh5 g6 Qf3 Nf6
  - +0.50: e3 e6 Bxc4 Nf6 Nc3 c5 Qa4+ Nbd7 Ne5 cxd4
  - +0.44: Nc3 Bxf3 gxf3 Nd7 e4 Nb6 Be3 e6 Qc2 c6
- Fascia: 8774 partite; vince il Bianco 56.5%, patta 4.1%, vince il Nero 39.4%
- Mosse più giocate: e3 32.3%, Ne5 21.5%, Nc3 12.6%, e4 12.5%, g3 7.6%
- La tua mossa: **Ne5** (regola: punizione) (contesto)
  - Base (mossa): Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:f3e5]] compare nel 10,3% delle partite tra giocatori da 1000 a 1399 [[f:6]]. Aspettati soprattutto [[l:Q:g4e6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 45,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4d7]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":10.31417941298057,"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":2,"percent":45.85858585858586,"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4e6"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [9] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 57: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: a6 Bxc4 e6 O-O c5 Re1 Nc6 Nc3 Be7 dxc5
  - +0.20: e6 Bxc4 c5 O-O a6 Re1 Nc6 Nc3 b5 Bd3
  - +0.23: c5 Bxc4 e6 O-O a6 Re1 Nc6 Nc3 Be7 dxc5
- Fascia: 13435 partite; vince il Bianco 59.2%, patta 4.2%, vince il Nero 36.6%
- Mosse più giocate: e6 21.9%, Bg4 18.7%, b5 17.9%, Nc6 14.4%, Be6 7.1%
- Avversario: **e6** (21.9%, 2945 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone nero in e6 controlla la casa d5 e, lasciando e7, apre la strada all'alfiere in f8 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:b1c3]] [[f:3]][[f:4]].
  - Approfondita: Il Nero rinforza il controllo su d5 [[f:1]]. La casa e7 si libera e fa spazio al suo alfiere in f8 [[f:2]]. Nel repertorio la tua mossa è [[l:Q:b1c3]], un cavallo che guarda d5 ed e4 [[f:3]][[f:4]]. La posizione si chiama «Queen's Gambit Accepted: Normal Variation, Traditional System» [[f:5]]. L'analisi avrebbe messo un filo più su [[l:P:a7a6]]: differenza minima [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"openingId":"7100ed70db","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [7] {"a":"a7a6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 80: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: Bxc4 c5 O-O a6 b3 Nbd7 Bb2 Be7 dxc5 Bxc5
  - +0.10: Nc3 a6 a4 c5 Bxc4 cxd4 exd4 Be7 O-O Nc6
  - +0.03: h3 b5 a4 c6 axb5 cxb5 b3 a5 bxc4 bxc4
- Fascia: 8716 partite; vince il Bianco 54.7%, patta 5.0%, vince il Nero 40.3%
- Mosse più giocate: Bxc4 91.4%, Nc3 5.9%, a3 0.7%, Qa4+ 0.7%, Ne5 0.4%
- La tua mossa: **Nc3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. Un altro pezzo in gioco, puntato sul centro.
  - Approfondita: Prima lo sviluppo: il cavallo in c3 guarda il centro [[f:1]][[f:2]]. Il nome della posizione è «Queen's Gambit Declined: Vienna Variation, Quiet Variation» [[f:3]]. Per l'analisi c'è anche [[l:P:f1c4]], appena davanti [[f:4]][[f:5]]. Il Nero può rispondere con [[l:Q:a7a6]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"3e59adbd9b","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [5] {"a":"f1c4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 94: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: a6 a4 c5 Bxc4 Nc6 O-O Be7 Qe2 cxd4 Rd1
  - +0.07: c5 Bxc4 a6 Bb3 b5 O-O Bb7 e4 cxd4 Nxd4
  - +0.24: Nbd7 Bxc4 a6 a4 c5 O-O Qc7 Qe2 Bd6 dxc5
- Fascia: 4777 partite; vince il Bianco 56.5%, patta 3.7%, vince il Nero 39.8%
- Mosse più giocate: Bb4 44.3%, Nc6 11.3%, Be7 9.7%, a6 7.1%, c5 6.5%
- Avversario: **Bb4** (44.3%, 2117 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere nero esce in b4 e inchioda il tuo cavallo in c3 contro il re [[f:1]][[f:2]]. La tua risposta è [[l:Q:f1c4]] [[f:3]][[f:4]].
  - Approfondita: Un'inchiodatura in piena regola: dietro il cavallo in c3 c'è il tuo re in e1 [[f:2]]. Con la stessa mossa il Nero si avvicina all'arrocco corto [[f:5]]. La tua mossa è [[l:Q:f1c4]], con l'alfiere che prende in c4 [[f:4]]. Per l'analisi il Nero aveva anche [[l:P:a7a6]], di poco davanti [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"level":3,"percent":71.32101300479124,"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [4] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [5] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [7] {"a":"a7a6","b":"f8b4","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"}

## Posizione 108: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.42: Bxc4 O-O O-O c5 Qe2 cxd4 exd4 Nc6 Rd1 h6
  - +0.35: Qa4+ Nc6 Bxc4 O-O O-O Bd7 Qc2 Bd6 e4 e5
  - +0.20: Bd2 O-O Bxc4 b6 a3 Be7 O-O Bb7 Qe2 c5
- Fascia: 2922 partite; vince il Bianco 58.8%, patta 3.4%, vince il Nero 37.8%
- Mosse più giocate: Bxc4 71.3%, Bd2 10.3%, Qa4+ 7.3%, a3 6.4%, Ne5 1.9%
- La tua mossa: **Bxc4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere prende il pedone in c4 e il materiale torna uguale [[f:1]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:2]].
  - Approfondita: Recuperi il pedone del gambetto e intanto l'alfiere entra in gioco [[f:1]][[f:3]]. Da c4 controlla la casa d5 [[f:4]]. Ti avvicini anche all'arrocco corto [[f:2]]. Con [[l:P:d1a4]] la differenza sarebbe minima [[f:5]][[f:6]]. Per il Nero una possibile continuazione è [[l:Q:e8g8]] [[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"d1a4","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 113: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.38: O-O Qe2 b6 O-O Bb7 Rd1 Nbd7 Bd2 Qe7 a3
  - +0.43: c5 Qe2 O-O O-O Nbd7 a3 Ba5 Rd1 a6 dxc5
  - +0.50: Nbd7 O-O O-O Qe2 c5 a3 Ba5 Rd1 a6 dxc5
  - +0.53: Bd7 O-O c5 a3 Bxc3 bxc3 O-O a4 Qc7 Bd3
  - +0.54: h6 O-O O-O Qe2 Nc6 h3 Qe7 a3 Bd6 Nd2
- Fascia: 7864 partite; vince il Bianco 59.5%, patta 3.7%, vince il Nero 36.7%
- Mosse più giocate: O-O 35.4%, Ne4 24.0%, Bxc3+ 20.6%, Nc6 9.4%, c5 1.7%
- Avversario: **O-O** (35.4%, 2782 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero fa l'arrocco corto: il re in g8, la torre in f8 [[f:1]]. La tua risposta è [[l:Q:e1g1]] [[f:2]][[f:3]].
  - Approfondita: Il re nero si mette al riparo, con la torre in f8 accanto [[f:1]]. La tua mossa è [[l:Q:e1g1]]: arrocchi anche tu [[f:3]]. Così anche il tuo re lascia il centro, con la torre in f1 accanto [[f:3]]. Per l'analisi il Nero aveva quasi allo stesso livello [[l:P:c7c5]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"level":3,"percent":70.70995362112022,"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [3] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"} [5] {"a":"e8g8","b":"c7c5","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 118: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O

- FEN: `rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.42: O-O c5 Qe2 cxd4 exd4 h6 Rd1 Nc6 Rd3 Bd7
  - +0.40: Qe2 c5 O-O cxd4 exd4 h6 Rd1 Nc6 h3 Na5
  - +0.39: a3 Bxc3+ bxc3 b6 Bd3 Bb7 O-O c5 Re1 Be4
  - +0.38: Bd3 c5 a3 Ba5 O-O h6 Na4 cxd4 b4 Bc7
  - +0.28: Qc2 b6 O-O Bb7 Rd1 Nbd7 d5 Bxc3 dxe6 Bb4
- Fascia: 2803 partite; vince il Bianco 59.0%, patta 3.6%, vince il Nero 37.4%
- Mosse più giocate: O-O 70.7%, a3 13.4%, Bd2 7.6%, Qc2 2.9%, Bd3 1.7%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Arrocco corto: il re in g1 e la torre in f1 [[f:1]]. Il re va al riparo e la torre si avvicina al centro.
  - Approfondita: Con l'arrocco il re si sposta di lato, con la torre in f1 accanto [[f:1]]. Una mossa sola sistema re e torre [[f:1]]. Resta sul tavolo anche [[l:P:d1e2]], quasi allo stesso livello [[f:2]][[f:3]]. Il Nero può rispondere con [[l:Q:b7b6]]: lasciando b7, il pedone libera la strada all'alfiere in c8 [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"} [3] {"a":"e1g1","b":"d1e2","distacco":"minimo","pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [4] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"migliore","uci":"b7b6"} [5] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"effetto","uci":"b7b6"}

## Posizione 119: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O

- FEN: `rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.44: b6 a3 Bxc3 bxc3 Bb7 Bd3 c5 Re1 Ne4 Qc2
  - +0.52: c5 Qe2 Nc6 a3 Ba5 Rd1 Qe7 Ne5 Nxe5 dxe5
  - +0.63: Bd7 a3 Bxc3 bxc3 c5 a4 Qc7 Ba3 Rc8 Nd2
  - +0.64: Nbd7 Qe2 c5 a3 Ba5 Rd1 a6 dxc5 Bxc3 c6
  - +0.66: h6 Qe2 Nc6 Rd1 Qe7 a3 Bd6 Nh4 Nd5 g3
- Fascia: 1989 partite; vince il Bianco 59.3%, patta 3.4%, vince il Nero 37.3%
- Mosse più giocate: Nc6 27.2%, Bxc3 15.8%, a6 14.9%, b6 9.6%, c6 7.5%
- Avversario: **Nc6** (27.2%, 542 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo nero esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:f1e1]] [[f:3]].
  - Approfondita: Il Nero mette in campo un cavallo che guarda il centro [[f:1]][[f:2]]. Nel repertorio tocca alla torre. La tua risposta è [[l:Q:f1e1]] [[f:3]]. Per l'analisi il Nero aveva di poco meglio in [[l:P:b7b6]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [4] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"migliore","uci":"b7b6"} [5] {"a":"b7b6","b":"b8c6","distacco":"piccolo","pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","secondo":false,"type":"confronto"}

## Posizione 120: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6

- FEN: `r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.71: Re1 a6 e4 e5 d5 Na5 Bf1 Re8 Bd2 b6
  - +0.68: Qc2 h6 Rd1 Qe7 a3 Bd6 b4 e5 b5 Na5
  - +0.63: Bb5 Bd7 a3 Bxc3 bxc3 Ne7 a4 c5 Bd3 Bc6
  - +0.53: Qe2 Bd6 Rd1 Qe8 Nb5 a6 Nxd6 cxd6 h3 e5
  - +0.52: h3 b6 Bd2 Bb7 Qe2 Ne7 a3 Bxc3 Bxc3 Ne4
- Fascia: 2654 partite; vince il Bianco 58.7%, patta 3.7%, vince il Nero 37.6%
- Mosse più giocate: a3 46.2%, Qc2 10.9%, Bd2 10.6%, Bd3 6.5%, Re1 6.4%
- La tua mossa: **Re1** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La tua torre si mette in e1, sulla colonna del pedone in e3. Per l'analisi è la prima scelta [[f:1]].
  - Approfondita: Una mossa calma, con la torre che lascia f1 per e1. Si può giocare anche [[l:P:d1c2]]: per l'analisi la differenza è minima [[f:1]][[f:2]]. Il Nero può rispondere con [[l:Q:c6e7]] [[f:3]]. Da e7 il cavallo controlla la casa d5 [[f:4]].
  - Fatti: [1] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [2] {"a":"f1e1","b":"d1c2","distacco":"minimo","pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [3] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"migliore","uci":"c6e7"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"effetto","uci":"c6e7"}

## Posizione 121: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6 8. Re1

- FEN: `r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.67: Ne7 a3 Bxc3 bxc3 c5 e4 b6 Bd3 h6 e5
  - +0.70: a6 e4 e5 d5 Na5 Bf1 Bd6 Bg5 h6 Bh4
  - +0.70: Bd6 Bb5 Nd7 Ne4 Ne7 Nxd6 cxd6 e4 h6 b3
  - +0.75: Nd5 Qc2 Bd6 Ne4 f5 Nxd6 cxd6 Bd2 Nf6 b4
  - +0.80: h6 e4 e5 d5 Na5 Bf1 Re8 Bd2 b6 Rc1
- Fascia: 171 partite; vince il Bianco 64.3%, patta 1.8%, vince il Nero 33.9%
- Mosse più giocate: a6 25.7%, Re8 16.4%, Bxc3 10.5%, Ne4 9.4%, b6 6.4%
- Avversario: **a6** (25.7%, 44 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone nero in a6 controlla la casa b5 e la toglie al tuo cavallo in c3 [[f:1]]. La tua risposta è [[l:Q:e3e4]] [[f:2]][[f:3]].
  - Approfondita: Un passetto sul lato: il cavallo in c3 non ha più libera la casa b5 [[f:1]]. La tua mossa è [[l:Q:e3e4]]: un pedone che occupa il centro [[f:3]]. Il Nero ha mosso sul lato, tu rispondi al centro [[f:3]][[f:1]]. La prima scelta dell'analisi per il Nero era [[l:P:c6e7]], con una differenza minima [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"migliore","uci":"e3e4"} [3] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [4] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"migliore","uci":"c6e7"} [5] {"a":"c6e7","b":"a7a6","distacco":"minimo","pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","secondo":true,"type":"confronto"}

## Posizione 122: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6 8. Re1 a6

- FEN: `r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.76: e4 e5 d5 Na5 Bf1 Bd6 Bg5 b5 Bh4 h6
  - +0.65: h3 Bd6 e4 e5 d5 Ne7 a4 b6 Bf1 h6
  - +0.60: Bb3 Bd6 e4 e5 dxe5 Nxe5 Bf4 Nxf3+ Qxf3 Bg4
- Fascia: 54 partite; vince il Bianco 61.1%, patta 5.6%, vince il Nero 33.3%
- Mosse più giocate: e4 46.3%, a3 37.0%, Bb3 5.6%, Bd3 5.6%, Bd2 3.7%
- La tua mossa: **e4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, apre la strada all'alfiere in c1 [[f:3]].
  - Approfondita: Ti allarghi al centro: il pedone in e4 si affianca a quello in d4 e guarda d5 [[f:1]][[f:2]]. La casa e3 si libera e anche l'alfiere in c1 ha finalmente strada [[f:3]]. Tra questa mossa e [[l:P:h2h3]] l'analisi vede una differenza minima [[f:4]][[f:5]]. Il Nero può reagire con [[l:Q:e6e5]], che sfida il pedone in d4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [4] {"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"migliore","uci":"e3e4"} [5] {"a":"e3e4","b":"h2h3","distacco":"minimo","pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","secondo":true,"type":"confronto"} [6] {"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBPP3/2N2N2/PP3PPP/R1BQR1K1 b - -","type":"migliore","uci":"e6e5"} [7] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBPP3/2N2N2/PP3PPP/R1BQR1K1 b - -","type":"effetto","uci":"e6e5"}

## Posizione 123: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6 8. Re1 a6 9. e4

- FEN: `r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBPP3/2N2N2/PP3PPP/R1BQR1K1 b - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.80: e5 d5 Na5 Bf1 Bd6 Bg5 h6 Bh4 b5 h3
  - +1.02: Ne7 Bd3 h6 a3 Bxc3 bxc3 c5 e5 Nfd5 Bd2
  - +1.09: h6 Bb3 Ne7 a3 Ba5 Bc2 Ng6 b4 Bb6 h3
  - +1.29: b5 Bb3 Ne7 Bc2 Ng6 e5 Nd5 Ng5 Nxc3 Qh5
  - +1.40: Ba5 Bb3 h6 e5 Nd5 Qd3 Nde7 Rd1 Nb4 Qe4
- Fascia: 25 partite; vince il Bianco 64.0%, patta 8.0%, vince il Nero 28.0%
- Mosse più giocate: b5 76.0%, Bxc3 12.0%, Ba5 4.0%, Na5 4.0%, h6 4.0%
- Fine della linea: dati-insufficienti
