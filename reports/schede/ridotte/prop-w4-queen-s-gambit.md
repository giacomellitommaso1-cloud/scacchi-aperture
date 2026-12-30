# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Gambit (Bianco, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w4-queen-s-gambit` (classica-tattica), albero `w4-queen-s-gambit`
- Mosse da spiegare (segnate DA SPIEGARE): 21
- Metriche: solidità -3 cp, popolarità 11.6%, posizioni da imparare 115, copertura alla mossa 5 42.8%, S 0.16, T 0.14
- Pro: Meno da studiare: le posizioni da imparare sono 115, contro 161 di «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"w4-queen-s-gambit","type":"metrica","value":115} [2] {"metric":"theoryLoad","treeId":"w4-italian-game","type":"metrica","value":161}
- Pro: Più occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 14%, contro una del 5% per «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1354814281344393} [2] {"metric":"T","treeId":"w4-italian-game","type":"metrica","value":0.054404877565257775}
- Contro: Scelta meno comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 12%, contro una del 18% per «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1161278815335242} [2] {"metric":"popularity","treeId":"w4-italian-game","type":"metrica","value":0.17718150729023743}
- Contro: Meno prevedibile: solo il 43% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 60% di «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w4-queen-s-gambit","type":"metrica","value":0.42837134056941395} [2] {"metric":"coverage5","treeId":"w4-italian-game","type":"metrica","value":0.6011256585904777}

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
- `explorer-l4`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:01.409Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l4`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:01.409Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 33023871 partite; vince il Bianco 49.0%, patta 5.8%, vince il Nero 45.2%
- Mosse più giocate: e4 60.8%, d4 27.1%, c4 3.9%, Nf3 3.3%, f4 1.2%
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
- Fascia: 8936602 partite; vince il Bianco 49.4%, patta 6.2%, vince il Nero 44.4%
- Mosse più giocate: d5 41.6%, Nf6 28.3%, e6 7.8%, e5 4.2%, g6 3.6%
- Avversario: **d5** (41.6%, 3713898 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **e5** (4.2%, 375469 partite, errore-utile: vantaggio) — DA SPIEGARE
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
- Fascia: 3710969 partite; vince il Bianco 50.5%, patta 6.4%, vince il Nero 43.1%
- Mosse più giocate: c4 42.9%, Bf4 18.2%, Nf3 17.5%, Nc3 7.1%, e3 5.7%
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
- Fascia: 375007 partite; vince il Bianco 50.0%, patta 4.8%, vince il Nero 45.2%
- Mosse più giocate: dxe5 73.5%, d5 11.6%, e3 4.0%, c4 2.8%, c3 2.8%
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
- Fascia: 1594033 partite; vince il Bianco 51.3%, patta 6.4%, vince il Nero 42.3%
- Mosse più giocate: e6 35.4%, c6 26.6%, dxc4 16.3%, Nf6 10.9%, e5 4.4%
- Avversario: **e6** (35.4%, 563632 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d5, sotto il tiro del pedone in c4, riceve la difesa del pedone in e6 [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del pedone in c4, riceve la difesa del pedone in e6 [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:e7e6]] si gioca nel 13,4% dei casi [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 34,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"441f3ed873","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":13.371163141940148,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":1,"percent":34.754978742447975,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **e5** (4.4%, 70059 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): La mossa [[l:P:e7e5]] è un errore [[f:1]]. In e5 il pedone è indifeso [[f:2]]. Dopo [[l:P:e7e5]] il Bianco ha un leggero vantaggio [[f:6]].
  - Approfondita: La mossa [[l:P:e7e5]] è un errore [[f:1]]. In e5 il pedone è indifeso [[f:2]]. L'avversario ha come mossa migliore [[l:Q:d4e5]] [[f:3]], che prende il pedone in e5 senza che si possa riprendere [[f:4]] e lasciando d4 apre la strada alla donna in d1 [[f:5]]. Dopo [[l:P:e7e5]] il Bianco ha un leggero vantaggio [[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e5]] si gioca nel 4,4% dei casi [[f:7]].
  - Fatti: [1] {"minCp":53,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"e7e5"} [2] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [4] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [5] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [6] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"level":4,"percent":4.395078395491185,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e5"}

## Posizione 10: 1. d4 d5 2. c4 e6

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.27: Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 O-O
  - +0.14: Nf3 Nf6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 O-O
  - +0.10: cxd5 exd5 Bf4 Bf5 Nc3 Nf6 e3 c6 Rc1 Bd6
  - +0.06: g3 dxc4 Nf3 c5 Bg2 Nc6 Qa4 cxd4 Nxd4 Qxd4
  - +0.04: e3 Nf6 Nf3 Be7 b3 O-O Nc3 c5 dxc5 Bxc5
- Fascia: 694504 partite; vince il Bianco 50.0%, patta 6.8%, vince il Nero 43.2%
- Mosse più giocate: Nc3 59.3%, Nf3 20.7%, cxd5 6.8%, e3 6.2%, a3 2.7%
- La tua mossa: **Nc3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Queen's Knight Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Queen's Knight Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:g8f6]], compare nel 30,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"d218586d30","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":34.754978742447975,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":30.781570841889117,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 14: 1. d4 d5 2. c4 e5

- FEN: `rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.69: dxe5 Ne7 cxd5 Qxd5 Qxd5 Nxd5 a3 Nc6 Nf3 h6
  - +0.19: cxd5 Qxd5 Nf3 Nc6 Nc3 Bb4 Bd2 Bxc3 Bxc3 e4
  - +0.17: Nc3 dxc4 e3 Nf6 Bxc4 exd4 exd4 Bd6 Nf3 O-O
  - 0.00: e3 exd4 exd4 Bb4+ Nc3 Nf6 Nf3 O-O Be2 dxc4
  - -0.27: Nf3 e4 Nfd2 c6 Nc3 Be6 Qb3 Qd7 Qa4 Bd6
- Fascia: 70374 partite; vince il Bianco 48.9%, patta 5.7%, vince il Nero 45.3%
- Mosse più giocate: dxe5 64.6%, cxd5 13.1%, e3 11.0%, Nc3 8.1%, Nf3 2.1%
- La tua mossa: **dxe5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c4d5]], resta poco indietro [[f:4]][[f:5]]. [[l:P:d4e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 64,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:d5d4]], che compare nel 93,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8e7]] [[f:8]], che difende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"c4d5","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":64.64603404666495,"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":4,"percent":93.81443298969072,"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5d4"} [8] {"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [9] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"n","da":"e7","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8e7"}

## Posizione 23: 1. d4 d5 2. c4 e6 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.22: Nf6 cxd5 exd5 Bg5 c6 e3 Bf5 Qf3 Bg6 Bxf6
  - +0.25: Bb4 a3 Bxc3+ bxc3 Nf6 cxd5 exd5 e3 O-O Ne2
  - +0.25: Be7 cxd5 exd5 Bf4 c6 e3 Bf5 Nge2 Nd7 h4
  - +0.29: a6 cxd5 exd5 Nf3 c6 Bf4 Nf6 e3 Nh5 Bg5
  - +0.30: c5 cxd5 exd5 Nf3 Nc6 dxc5 d4 Na4 Bxc5 Nxc5
- Fascia: 417926 partite; vince il Bianco 50.1%, patta 6.8%, vince il Nero 43.1%
- Mosse più giocate: Nf6 63.1%, c6 12.0%, Bb4 7.8%, c5 4.6%, a6 3.1%
- Avversario: **Nf6** (63.1%, 263689 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo in f6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il cavallo in f6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Normal Defense» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 41,5% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:c1g5]], che compare nel 28,3% delle partite [[f:9]]. L'analisi risponde con [[l:Q:c4d5]] [[f:10]], che prende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"02ea4b74f3","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":41.470673308693556,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":28.32926428064343,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 36: 1. d4 d5 2. c4 e6 3. Nc3 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: cxd5 exd5 Bg5 Be7 e3 O-O Bd3 h6 Bh4 c6
  - +0.16: Nf3 c5 cxd5 cxd4 Qxd4 exd5 Bg5 Be7 e3 O-O
  - +0.12: Bg5 Be7 cxd5 Nxd5 Bxe7 Qxe7 Rc1 O-O e3 Nxc3
  - 0.00: e3 Be7 b3 O-O Bd3 c5 Nf3 cxd4 exd4 b6
  - 0.00: Bf4 c5 Nf3 cxd4 Nxd4 Nbd7 Qa4 Bc5 Nb3 O-O
- Fascia: 399300 partite; vince il Bianco 49.6%, patta 6.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 36.0%, Nf3 25.0%, cxd5 20.5%, e3 7.4%, Bf4 5.3%
- La tua mossa: **cxd5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c4d5]] compare nell'11,8% delle partite tra giocatori da 1000 a 1399 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:e6d5]], che compare nel 72,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f6d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"openingId":"d14578aed2","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":11.788132218239745,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [7] {"level":2,"percent":72.87591240875912,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"}

## Posizione 67: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.27: Nxd5 e4 Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2
  - +0.30: exd5 Bg5 c6 e3 h6 Bh4 Be7 Bd3 O-O Nge2
  - +1.15: c5 dxc6 Nxc6 Nf3 Bb4 Qd3 O-O e4 e5 Nxe5
  - +1.45: c6 dxe6 Bxe6 e4 Bb4 f3 O-O Ne2 Re8 Kf2
- Fascia: 82116 partite; vince il Bianco 51.5%, patta 6.9%, vince il Nero 41.6%
- Mosse più giocate: exd5 79.3%, Nxd5 20.1%, Bb4 0.3%, Be7 0.1%, e5 0.1%
- Avversario: **exd5** (79.3%, 65123 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:f6d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 72,9% delle partite [[f:7]]. Aspettati [[l:Q:c1g5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 38,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [6] {"a":"f6d5","b":"e6d5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":72.87591240875912,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":2,"percent":38.13866721940097,"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 98: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.27: Bg5 c6 e3 Bf5 Qf3 Bg6 Bxf6 Qxf6 Qxf6 gxf6
  - +0.04: Nf3 c6 Qc2 g6 Bg5 Be7 e3 Bf5 Bd3 Bxd3
  - +0.03: Bf4 Bd6 Bxd6 Qxd6 Qc2 g6 e3 Bf5 Bd3 Bxd3
- Fascia: 96159 partite; vince il Bianco 49.9%, patta 7.2%, vince il Nero 42.9%
- Mosse più giocate: Bg5 65.3%, Nf3 16.0%, Bf4 6.9%, g3 4.8%, e3 3.3%
- La tua mossa: **Bg5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Positional Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 38,1% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:f8e7]], che compare nel 41,5% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:10]], che lasciando c7 apre la strada alla donna in d8 [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [4] {"openingId":"ac2e87c49e","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1g5"} [7] {"a":"c1g5","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":38.13866721940097,"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"level":2,"percent":41.47387226440375,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [10] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [11] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 131: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.26: c6 e3 Nbd7 Nf3 Be7 Bd3 O-O Qc2 h6 Bh4
  - +0.28: Bb4 e3 h6 Bh4 g5 Bg3 Ne4 Ne2 h5 h3
  - +0.28: Be7 e3 c6 Bd3 Nbd7 Nf3 O-O Qc2 h6 Bh4
  - +0.29: Nbd7 e3 c6 Nf3 Be7 Bd3 O-O Qc2 h6 Bh4
- Fascia: 63195 partite; vince il Bianco 51.5%, patta 7.2%, vince il Nero 41.3%
- Mosse più giocate: Be7 51.0%, c6 25.5%, Bb4 7.7%, Nbd7 7.7%, Be6 4.2%
- Avversario: **Be7** (51.0%, 32213 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 45,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e2e3]], compare nel 54,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":45.76149425287356,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":3,"percent":54.886743073729804,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 164: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7

- FEN: `rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.32: e3 O-O Bd3 h6 Bh4 c6 Qc2 Re8 Nge2 Nbd7
  - +0.24: Qc2 O-O e3 h6 Bh4 Re8 Nf3 c6 Bd3 Ne4
  - +0.18: Nf3 h6 Bxf6 Bxf6 e3 O-O Qb3 c6 Bd3 Nd7
  - +0.09: Rc1 Bf5 Bxf6 Bxf6 Qb3 c5 Qxd5 cxd4 Qxf5 dxc3
  - 0.00: h3 c5 e3 cxd4 exd4 h6 Bf4 Bf5 Bb5+ Nc6
- Fascia: 35326 partite; vince il Bianco 51.4%, patta 7.4%, vince il Nero 41.2%
- Mosse più giocate: e3 72.2%, Nf3 13.7%, Qc2 8.4%, Bxf6 2.9%, Qb3 1.1%
- La tua mossa: **e3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1c2]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 54,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e8g8]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1c2","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":54.886743073729804,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":43.31502582178867,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 182: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3

- FEN: `rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: O-O Bd3 h6 Bh4 Re8 Nge2 a5 h3 c6 Rc1
  - +0.32: h6 Bh4 O-O Bd3 c6 Nge2 Nbd7 O-O Ne4 Bxe7
  - +0.35: c6 Bd3 Nbd7 Nf3 O-O h3 Ne4 Bf4 Ndf6 Qc2
  - +0.37: Nbd7 Nf3 c6 Bd3 O-O h3 Ne4 Bf4 Ndf6 Ne5
  - +0.38: Bg4 Qc2 O-O h3 Be6 Nf3 h6 Bh4 Ne8 Bg3
- Fascia: 25529 partite; vince il Bianco 52.2%, patta 7.5%, vince il Nero 40.2%
- Mosse più giocate: O-O 49.6%, c6 22.4%, h6 12.4%, Bf5 4.5%, Nbd7 2.6%
- Avversario: **O-O** (49.6%, 12652 partite, solida) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 49,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1d3]], compare nell'80% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":49.559324689568726,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":79.99257057949481,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"migliore","uci":"f1d3"}

## Posizione 200: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O

- FEN: `rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.24: Bd3 h6 Bh4 Re8 Nge2 c6 Qc2 Nbd7 O-O a5
  - +0.22: Qc2 h6 Bh4 Re8 Bd3 c5 dxc5 Nc6 Rd1 d4
  - +0.20: Nf3 h6 Bh4 c6 Bd3 Ne4 Bxe7 Qxe7 Qc2 Re8
- Fascia: 13460 partite; vince il Bianco 51.6%, patta 7.5%, vince il Nero 40.9%
- Mosse più giocate: Bd3 80.0%, Nf3 11.4%, Qc2 5.5%, h3 0.9%, Qb3 0.6%
- La tua mossa: **Bd3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da d3 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da d3 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'80% delle partite [[f:6]]. Aspettati [[l:Q:h7h6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 33,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"d1c2","distacco":"minimo","pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":79.99257057949481,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"level":4,"percent":33.605796024521645,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"h7h6"} [8] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"h7h6"}

## Posizione 210: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3

- FEN: `rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.24: h6 Bh4 c6 Qc2 Re8 Nge2 Nbd7 O-O a5 a3
  - +0.27: Nbd7 Nf3 c6 Qc2 h6 Bh4 Re8 O-O Ne4 Bxe4
  - +0.29: c6 Qc2 h6 Bh4 Nbd7 Nf3 Re8 O-O Ne4 Bxe4
- Fascia: 10766 partite; vince il Bianco 52.1%, patta 7.4%, vince il Nero 40.5%
- Mosse più giocate: h6 33.6%, c6 27.6%, Nbd7 9.1%, b6 5.6%, Bg4 5.5%
- Avversario: **h6** (33.6%, 3618 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:h7h6]] compare nel 33,6% delle partite [[f:5]]. Aspettati [[l:Q:g5h4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'81,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"b8d7","distacco":"minimo","pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":33.605796024521645,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":81.89106994747027,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g5h4"}

## Posizione 220: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6

- FEN: `rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.14: Bh4 Re8 Nge2 Nbd7 O-O c6 Qc2 a5 Rac1 b5
  - 0.00: Bf4 c5 Nge2 Nc6 O-O cxd4 Nxd4 Nxd4 exd4 Bd6
  - -0.08: Bxf6 Bxf6 Qc2 Re8 Nf3 Nc6 Qa4 Ne7 O-O c6
  - -0.27: h4 c5 dxc5 Nc6 Nge2 Bxc5 Qa4 Be6 Nf4 Bb4
  - -4.07: Bxh6 gxh6 Nge2 c5 O-O Nc6 Qd2 Re8 Rad1 cxd4
- Fascia: 3617 partite; vince il Bianco 50.9%, patta 8.2%, vince il Nero 40.9%
- Mosse più giocate: Bh4 81.9%, Bf4 10.7%, Bxf6 5.6%, h4 1.5%, Nge2 0.1%
- La tua mossa: **Bh4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g5f4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g5h4]] compare nell'81,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c7c6]], compare nel 34% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"effetto","uci":"g5h4"} [2] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g5h4"} [4] {"a":"g5h4","b":"g5f4","distacco":"minimo","pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":81.89106994747027,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","top":true,"type":"frequenza","uci":"g5h4"} [6] {"level":4,"percent":33.95282344531809,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"c7c6"}

## Posizione 223: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4

- FEN: `rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.29: c6 Nge2 Nbd7 O-O Ne4 Bxe7 Qxe7 Nxe4 dxe4 Bc4
  - +0.30: Re8 Nge2 a5 O-O c6 a3 Nbd7 Qc2 Nf8 Bg3
  - +0.36: Nbd7 Nf3 c6 Qc2 Re8 O-O Ne4 Bxe4 Bxh4 Bh7+
- Fascia: 4197 partite; vince il Bianco 51.8%, patta 7.9%, vince il Nero 40.3%
- Mosse più giocate: c6 34.0%, b6 11.0%, Nbd7 10.6%, Be6 9.9%, Nc6 8.2%
- Avversario: **c6** (34.0%, 1425 partite, solida) — DA SPIEGARE
  - Base (mossa): Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in c6 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e8]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c7c6]] compare nel 34% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1e2]], compare nel 48,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"c7c6"} [2] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"c7c6"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"f8e8","distacco":"minimo","pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":33.95282344531809,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"level":4,"percent":48.5273492286115,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g1e2"}

## Posizione 226: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6

- FEN: `rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.28: Nge2 Nbd7 O-O Ne4 Bxe7 Qxe7 Bxe4 dxe4 h3 Nf6
  - +0.27: Qc2 Re8 Nge2 Nbd7 O-O Nh5 Bxe7 Qxe7 Rab1 a5
  - +0.26: Rc1 Ne4 Bxe7 Qxe7 Bxe4 dxe4 Nge2 Nd7 O-O Nf6
  - +0.24: h3 Ne4 Bxe7 Qxe7 Bxe4 dxe4 Nge2 Nd7 O-O Nf6
  - +0.22: Bg3 Re8 Nf3 Nh5 Be5 Nd7 h3 Nxe5 dxe5 g6
- Fascia: 2852 partite; vince il Bianco 50.4%, patta 9.0%, vince il Nero 40.6%
- Mosse più giocate: Nge2 48.5%, Qc2 26.5%, Nf3 15.2%, h3 5.0%, f3 2.2%
- La tua mossa: **Qc2** (regola: identita) — DA SPIEGARE
  - Base (mossa): Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Reshevsky Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Reshevsky Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1e2]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d1c2]] si gioca nel 26,5% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8d7]], che compare nel 30,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f6h5]] [[f:8]], che lasciando f6 apre la strada all'alfiere in e7 [[f:9]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"effetto","uci":"d1c2"} [2] {"openingId":"1bfa5823a7","pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"d1c2","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":26.4726507713885,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"frequenza","uci":"d1c2"} [7] {"level":4,"percent":30.74064242102469,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"migliore","uci":"f6h5"} [9] {"kind":"apre","params":{"pezzi":"be7"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"effetto","uci":"f6h5"}

## Posizione 227: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6 9. Qc2

- FEN: `rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.19: Nh5 Bxe7 Qxe7 Nge2 Re8 h3 a5 O-O Nd7 Rae1
  - +0.20: Re8 Nge2 Nbd7 O-O Nh5 Bxe7 Qxe7 Qd2 Nf8 Rae1
  - +0.25: Nbd7 Nf3 Re8 O-O Ne4 Bxe4 Bxh4 Bh7+ Kf8 Nxh4
- Fascia: 3767 partite; vince il Bianco 52.5%, patta 7.5%, vince il Nero 40.0%
- Mosse più giocate: Nbd7 30.7%, Re8 26.6%, Be6 19.1%, Na6 5.2%, Bg4 3.5%
- Avversario: **Nbd7** (30.7%, 1158 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero porta in gioco il cavallo: da d7 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da d7 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:f6h5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8d7]] compare nel 30,7% delle partite [[f:6]]. Aspettati [[l:Q:g1e2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 57,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"migliore","uci":"f6h5"} [5] {"a":"f6h5","b":"b8d7","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":30.74064242102469,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"level":4,"percent":57.247602932882124,"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"migliore","uci":"g1e2"}

## Posizione 228: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6 9. Qc2 Nbd7

- FEN: `r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.32: Nge2 Re8 O-O Nh5 Bxe7 Qxe7 Rab1 a5 a3 Qg5
  - +0.28: Nf3 Re8 O-O Ne4 Bxe4 Bxh4 Bh7+ Kf8 Nxh4 Qxh4
  - +0.21: a3 Re8 Nge2 Nh5 Bxe7 Qxe7 O-O g6 Rae1 Ndf6
  - +0.20: h3 Re8 Nge2 a5 O-O b5 Nb1 Bb7 a4 Rc8
  - +0.14: Rc1 Nh5 Bxe7 Qxe7 Nge2 Nb6 O-O Re8 Nd1 Bd7
- Fascia: 1773 partite; vince il Bianco 52.8%, patta 7.4%, vince il Nero 39.8%
- Mosse più giocate: Nge2 57.2%, Nf3 38.1%, f3 2.1%, h3 1.6%, a3 0.2%
- La tua mossa: **Nge2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce dalla casa di partenza e si sistema in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce dalla casa di partenza e si sistema in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 57,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f8e8]], che compare nel 57,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b7b5]] [[f:8]], che lasciando b7 apre la strada all'alfiere in c8 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"effetto","uci":"g1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"effetto","uci":"g1e2"} [3] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":57.247602932882124,"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [7] {"level":4,"percent":57.70218228498074,"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","top":true,"type":"frequenza","uci":"f8e8"} [8] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","type":"migliore","uci":"b7b5"} [9] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","type":"effetto","uci":"b7b5"}

## Posizione 229: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6 9. Qc2 Nbd7 10. Nge2

- FEN: `r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.22: b5 O-O a5 a3 Re8 Rfc1 Ba6 h3 Qb6 Qd1
  - +0.23: a5 O-O Re8 a3 Nf8 Bg3 Ne6 h3 Bf8 Rfe1
  - +0.25: Re8 O-O a5 Rac1 Nh5 Bxe7 Qxe7 Qd2 Nb6 Nd1
  - +0.33: a6 O-O Nh5 Bxe7 Qxe7 Rae1 Re8 Na4 a5 h3
  - +0.34: Nb6 h3 Re8 Bg3 Bd6 O-O Bxg3 Nxg3 Bd7 Rfe1
- Fascia: 1558 partite; vince il Bianco 52.5%, patta 7.0%, vince il Nero 40.5%
- Mosse più giocate: Re8 57.7%, Nb6 6.2%, c5 5.1%, Nh5 4.9%, b6 4.8%
- Fine della linea: copertura
