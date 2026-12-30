# Scheda dei fatti: Sicilian Defense (Nero, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b4-sicilian-defense-e2e4` (altra), albero `b4-sicilian-defense-e2e4`
- Metriche: solidità -13 cp, popolarità 24.5%, posizioni da imparare 87, copertura alla mossa 5 25.4%, S 0.20, T 0.01
- Pro: Meno da studiare: le posizioni da imparare sono 87, contro 108 di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":87} [2] {"metric":"theoryLoad","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":108}
- Contro: Scelta meno comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 24%, contro una del 35% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":0.24473678551888306} [2] {"metric":"popularity","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":0.34790753626212423}
- Contro: Meno prevedibile: solo il 25% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 31% di «Rispondere 1...e5 a 1.e4» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":0.2540176025081855} [2] {"metric":"coverage5","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":0.31122272475530216}

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 58%, c5d4 56%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nf3 83%, Bianco Nd4 55%, Bianco Nc3 43%, Nero Nf6 36%, Nero Nc6 22%, Bianco Be3 7%
- Struttura alla fine della linea: {"centralPawns":3,"doubled":[],"halfOpenFiles":["b:c","w:d"],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1e3 e7e5 d4b3 c8e6]]. Qui il vantaggio è del Bianco, ma è leggero [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1e3 e7e5 d4b3 c8e6]]. Qui il vantaggio è del Bianco, ma è leggero [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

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
- Avversario: **e4** (60.8%, 20090383 partite, solida)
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
- La tua mossa: **c5** (regola: identita)
  - Base (mossa): Il Nero non copia il Bianco: il pedone in c5 controlla la casa d4 da fuori [[f:1]]. È l'inizio della Difesa Siciliana («Sicilian Defense») [[f:2]].
  - Approfondita: Invece di mettere un pedone davanti a quello avversario, il Nero usa quello di lato per controllare d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:3]]. Il Bianco risponde più spesso con [[l:Q:g1f3]] [[f:4]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:d7d6]], che controlla la casa e5 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 2: 1. e4 c5

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
  - +0.27: Nc3 d6 Nf3 e5 Bc4 Be7 d3 Nc6 O-O Nf6
  - +0.07: Be2 Nc6 Nf3 Nf6 Nc3 e5 O-O Be7 Re1 O-O
- Fascia: 4912469 partite; vince il Bianco 47.4%, patta 5.8%, vince il Nero 46.8%
- Mosse più giocate: Nf3 56.5%, c3 8.6%, Nc3 8.1%, d4 7.3%, Bc4 7.0%
- Avversario: **Nf3** (56.5%, 2773626 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e controlla d4 ed e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d6]], che controlla la casa e5 [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo verso il centro, sulle case d4 ed e5 [[f:1]][[f:2]]. Molti Neri giocano [[l:Q:b8c6]], che è la scelta più frequente [[f:4]]. Il repertorio usa invece [[l:Q:d7d6]]: protegge il pedone in c5 e sorveglia e5 [[f:5]][[f:3]]. Lasciando d7, apre anche la strada all'alfiere in c8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [6] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **c3** (8.6%, 424023 partite, solida)
  - Base (mossa): Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Alapin» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 6,8% dei casi [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che attacca il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"openingId":"0c44576052","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":6.755156098103017,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":35.43438256658596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Nc3** (8.1%, 398992 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:b1c3]] si vede nel 12,3% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:b8c6]], compare nel 37,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"1dee9e87de","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":12.337228866354417,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":1,"percent":37.584,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **d4** (7.3%, 358760 partite, solida)
  - Base (mossa): Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. Questa mossa porta alla posizione chiamata «Gambetto Smith-Morra» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:7]][[f:8]]. La mossa [[l:P:d2d4]] compare nel 10,1% delle partite tra giocatori sotto i 1000 [[f:9]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:c5d4]], compare nel 50,9% delle partite ed è anche quella dell'analisi [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"openingId":"d9824d8f36","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"a":"g1f3","b":"d2d4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [9] {"level":1,"percent":10.131417398026466,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [10] {"level":1,"percent":50.92898467131596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [11] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **Bc4** (7.0%, 343280 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Bowdler Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Bowdler Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:f1c4]] si gioca nel 20,5% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 28,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"4a5ef2078c","pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"f1c4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":1,"percent":20.517120640261926,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [8] {"level":1,"percent":28.66285693940041,"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **f4** (5.4%, 266185 partite, solida)
  - Base (mossa): Da f4 il pedone controlla la casa e5 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: McDonnell Attack» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Da f4 il pedone controlla la casa e5 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: McDonnell Attack» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f2f4]] si vede nel 5,4% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 37,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che attacca il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"openingId":"865480aaaf","pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f2f4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":5.418558366475188,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f2f4"} [7] {"level":4,"percent":37.86231884057971,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"attacca","params":{"casa":"e4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 3: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 2789974 partite; vince il Bianco 47.5%, patta 6.0%, vince il Nero 46.5%
- Mosse più giocate: Nc6 43.8%, d6 30.0%, e6 16.7%, g6 5.2%, a6 3.0%
- La tua mossa: **d6** (regola: identita)
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":3,"percent":24.68451368698228,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":40.960886499533714,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 4: 1. e4 c5 2. c3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Nf6 e5 Nd5 Nf3 d6 d4 cxd4 cxd4 Nc6 Bc4
  - +0.14: d5 exd5 Qxd5 d4 Nc6 Nf3 e6 Na3 Nf6 Be3
  - +0.14: Nc6 d4 d5 exd5 Qxd5 Nf3 e6 Na3 Nf6 Be3
  - +0.21: e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Qh5
  - +0.21: e6 d4 d5 e5 Nc6 Nf3 Bd7 Be2 Nge7 O-O
- Fascia: 423980 partite; vince il Bianco 48.6%, patta 6.2%, vince il Nero 45.2%
- Mosse più giocate: d5 23.6%, Nc6 23.3%, Nf6 15.4%, e6 13.2%, d6 11.4%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g8f6]] si vede nel 7,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e4e5]], compare nel 65,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":7.747538337368846,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":65.40899738642051,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 5: 1. e4 c5 2. Nc3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.19: Nc6 Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4
  - +0.22: a6 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Nb3
  - +0.27: d6 Nf3 a6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Nd5
- Fascia: 401190 partite; vince il Bianco 48.6%, patta 5.6%, vince il Nero 45.8%
- Mosse più giocate: Nc6 44.9%, e6 20.4%, d6 19.9%, g6 7.2%, a6 5.5%
- La tua mossa: **Nc6** (regola: identita)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 37,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:g1f3]], che compare nel 52,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1e2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"fb842f0b39","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":37.584,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":1,"percent":52.803538861511,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 6: 1. e4 c5 2. d4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: cxd4 Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3
  - +0.60: e6 d5 Nf6 Nc3 d6 Nf3 exd5 exd5 Be7 Be2
  - +0.76: g6 dxc5 Bg7 Nc3 Bxc3+ bxc3 Nf6 e5 Ne4 Bc4
  - +0.80: a6 d5 g6 c4 Bg7 Nc3 d6 Bd3 e6 Nf3
  - +1.00: d5 dxc5 Nf6 exd5 Qxd5 Qxd5 Nxd5 Bc4 Be6 Nf3
- Fascia: 362883 partite; vince il Bianco 48.8%, patta 5.1%, vince il Nero 46.1%
- Mosse più giocate: cxd4 92.7%, e6 3.3%, Nc6 1.9%, d6 0.9%, g6 0.4%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e7e6]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 50,9% delle partite [[f:5]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:d1d4]]: la trovi nell'81,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:7]], che attacca il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"e7e6","distacco":"sensibile","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":50.92898467131596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":1,"percent":81.2040156776456,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 7: 1. e4 c5 2. Bc4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: e6 Nf3 Nf6 Nc3 Nc6 d4 d5 exd5 exd5 Bb5
  - 0.00: Nc6 Nf3 e6 d4 Nf6 Nc3 d5 exd5 exd5 Bb5
  - 0.00: a6 d4 cxd4 Nf3 Qc7 Qxd4 Nc6 Qe3 e6 O-O
  - 0.00: Nf6 e5 d5 Bb5+ Bd7 Be2 Ng8 c3 d4 d3
  - +0.08: d6 Nf3 Nf6 Nc3 e6 d4 cxd4 Nxd4 a6 a4
- Fascia: 343103 partite; vince il Bianco 44.3%, patta 5.2%, vince il Nero 50.5%
- Mosse più giocate: e6 46.6%, Nc6 31.7%, d6 13.1%, g6 3.9%, a6 2.4%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se l'alfiere in c4 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:e7e6]] si vede nel 26,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:g1f3]], compare nel 37,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c4","da":"e6","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":26.22658976002279,"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":1,"percent":37.11530841368379,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 8: 1. e4 c5 2. f4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - -0.03: d5 exd5 Nf6 Nc3 Nxd5 Nxd5 Qxd5 Qf3 Qe6+ Qe3
  - 0.00: Nc6 Nf3 d6 Be2 g6 d3 Nf6 a4 Bg7 O-O
  - 0.00: d6 Nf3 Nc6 Be2 g6 d3 Nf6 a4 Bg7 O-O
  - 0.00: e6 Nf3 d5 Bb5+ Nd7 e5 Ne7 O-O c4 d4
  - 0.00: g6 Nf3 Bg7 Be2 Nc6 a4 Nf6 d3 O-O O-O
- Fascia: 271032 partite; vince il Bianco 46.3%, patta 4.9%, vince il Nero 48.9%
- Mosse più giocate: Nc6 37.9%, d6 17.7%, e6 17.3%, d5 16.2%, g6 5.3%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:d7d5]] compare nel 16,2% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e4e5]]: la trovi nel 53,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f1b5]] [[f:9]], che dà scacco al re [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":16.22170075858201,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":53.94150291120815,"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 9: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 841233 partite; vince il Bianco 47.4%, patta 6.1%, vince il Nero 46.5%
- Mosse più giocate: d4 54.3%, Bc4 13.9%, c3 11.8%, Bb5+ 7.1%, Nc3 5.5%
- Avversario: **d4** (54.3%, 457142 partite, solida)
  - Base (mossa): Il Bianco spinge in d4: il pedone occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:3]].
  - Approfondita: Ecco la spinta al centro del Bianco: pedone in d4, con un occhio su e5 [[f:1]][[f:2]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:b1c3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Bc4** (13.9%, 117063 partite, solida)
  - Base (mossa): L'alfiere bianco si mette in c4, guarda d5 e libera la strada all'arrocco [[f:1]][[f:2]][[f:3]]. Tu rispondi con [[l:Q:g8f6]] e vai sul pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 [[f:1]][[f:2]]. Ora tra il re e la torre non restano pezzi e l'arrocco corto è pronto [[f:3]]. La risposta del repertorio è [[l:Q:g8f6]]: il cavallo esce e attacca e4, che nessun pezzo protegge [[f:5]][[f:4]]. È anche la mossa più giocata qui [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"level":2,"percent":33.943120558686594,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}
- Avversario: **c3** (11.8%, 99197 partite, solida)
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 9,4% dei casi [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 44,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":9.35860442152614,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c3"} [7] {"level":3,"percent":44.413248566603194,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Bb5+** (7.1%, 60106 partite, solida)
  - Base (mossa): L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:f1b5]] si vede nel 6,6% delle partite [[f:8]]. Aspettati [[l:Q:c8d7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 62,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"openingId":"168ba02f1c","pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":6.5584508201217835,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [9] {"level":3,"percent":62.88942830836193,"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [10] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"}
- Avversario: **Nc3** (5.5%, 46499 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:b1c3]] si gioca nel 23,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":23.076144700227673,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":35.44834490958013,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 10: 1. e4 c5 2. c3 Nf6

- FEN: `rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e5 Nd5 Nf3 d6 d4 cxd4 Bc4 Nb6 Bb3 Nc6
  - -0.04: Qc2 Qc7 g3 d5 exd5 Nxd5 Bg2 e6 Nf3 Nc6
  - -0.05: Bd3 e5 Nf3 Nc6 O-O d5 Bb5 dxe4 Nxe5 Qc7
  - -0.20: d3 g6 g3 Nc6 Bg2 d5 exd5 Nxd5 Nf3 Bg7
  - -0.25: Qa4 Qc7 Nf3 Qc6 Qxc6 Nxc6 e5 Nd5 Na3 f6
- Fascia: 65190 partite; vince il Bianco 44.7%, patta 6.8%, vince il Nero 48.5%
- Mosse più giocate: e5 83.4%, d3 5.4%, Qc2 2.8%, d4 2.5%, Bd3 2.3%
- Avversario: **e5** (83.4%, 54370 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 65,4% delle partite [[f:6]]. Aspettati [[l:Q:f6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 96,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":65.40899738642051,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":3,"percent":96.12112963593059,"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f6d5"}

## Posizione 11: 1. e4 c5 2. Nc3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: Nge2 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - +0.20: Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - 0.00: Bb5 Nd4 Nf3 a6 Bd3 e6 O-O Nc6 Be2 Nd4
  - 0.00: g3 g6 Nge2 Bg7 d3 e6 Bg2 d6 Be3 Nge7
  - 0.00: a4 e6 Nf3 d5 exd5 exd5 Bb5 Ne7 d4 a6
- Fascia: 180102 partite; vince il Bianco 48.6%, patta 5.6%, vince il Nero 45.8%
- Mosse più giocate: f4 31.8%, Nf3 19.3%, g3 15.7%, Bb5 13.8%, Bc4 10.0%
- Avversario: **f4** (31.8%, 57330 partite, solida)
  - Base (mossa): Il pedone in f4 tiene d'occhio la casa e5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Grand Prix» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in f4 tiene d'occhio la casa e5 al centro [[f:1]]. Ora il cavallo in c6 non ha più libera la casa e5, controllata dal pedone in f4 [[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Grand Prix» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:g1e2]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f2f4]] compare nel 31,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g7g6]], compare nel 32,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"kind":"controlla-casa","params":{"casa":"e5","chi":"c6","da":"f4","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [3] {"openingId":"029c8b09e7","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [6] {"a":"g1e2","b":"f2f4","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":31.831961888263315,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"level":4,"percent":32.7446478017154,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"}
- Avversario: **Nf3** (19.3%, 34825 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 52,8% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 21,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:8]], che occupa la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":52.803538861511,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":1,"percent":21.0813587619598,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [9] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"}
- Avversario: **g3** (15.7%, 28282 partite, solida)
  - Base (mossa): Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Fianchetto Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Fianchetto Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1e2]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:g2g3]] compare nel 15,7% delle partite tra giocatori da 1800 a 2199 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g7g6]], compare nel 41% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"94dea94400","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"nome"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g2g3","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":15.703323672141343,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":4,"percent":41.015514809590975,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"}
- Avversario: **Bb5** (13.8%, 24857 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in b5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in b5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:g1e2]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:f1b5]] compare nel 13,8% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c6d4]], compare nel 29,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1b5"} [2] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [4] {"a":"g1e2","b":"f1b5","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":13.801623524447256,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1b5"} [6] {"level":4,"percent":29.431626336522225,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [7] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"c6d4"}

## Posizione 12: 1. e4 c5 2. d4 cxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3 Bb4
  - 0.00: Qxd4 Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6
  - -0.12: c3 dxc3 Nxc3 Nc6 Nf3 e6 Be2 Nf6 O-O Qc7
  - -0.43: Ne2 Nf6 Qxd4 Nc6 Qd3 d5 exd5 Qxd5 Nec3 Qe5+
  - -0.54: Bd3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Qxd4 Nf6 exd5 Nc6
- Fascia: 336366 partite; vince il Bianco 48.5%, patta 5.2%, vince il Nero 46.3%
- Mosse più giocate: c3 68.9%, Qxd4 18.2%, Nf3 10.7%, Bc4 1.0%, f4 0.6%
- Avversario: **c3** (68.9%, 231920 partite, solida)
  - Base (mossa): Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Gambetto Smith-Morra» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 37,6% dei casi [[f:7]]. Aspettati [[l:Q:d4c3]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 72,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"openingId":"8a61a5c571","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":37.62693679194673,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":72.65261827111874,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"}
- Avversario: **Qxd4** (18.2%, 61207 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Da d4 la donna protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d1d4]] compare nell'81,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nell'83,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":81.2040156776456,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":1,"percent":83.16021537287489,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 13: 1. e4 c5 2. Bc4 e6

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf3 a6 d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5
  - -0.07: Qe2 Be7 Nf3 d5 Bb5+ Kf8 c3 dxe4 Qxe4 a6
  - -0.09: d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Nf3 Be7 O-O Qc7
  - -0.14: c3 Nc6 Nf3 d5 exd5 exd5 Bb5 a6 Bxc6+ bxc6
  - -0.22: Nc3 a6 a4 Nf6 d3 d5 Bb3 Nc6 Nf3 Be7
- Fascia: 162269 partite; vince il Bianco 43.7%, patta 5.3%, vince il Nero 51.0%
- Mosse più giocate: Nc3 34.8%, Nf3 22.1%, d3 11.4%, c3 7.7%, a3 7.1%
- Avversario: **Nc3** (34.8%, 56425 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:b1c3]] compare nel 19,8% delle partite tra giocatori da 1400 a 1799 [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:a7a6]], compare nel 41,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":19.81229727151307,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":41.471934713375795,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"a7a6"}
- Avversario: **Nf3** (22.1%, 35926 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 37,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000 è [[l:Q:b8c6]], che compare nel 28,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1e2","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":37.11530841368379,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":1,"percent":28.269708606279647,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 14: 1. e4 c5 2. f4 d5

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bb5+ Nd7 exd5 Nf6 Nf3 Nxd5 Nc3 a6 Nxd5 axb5
  - 0.00: exd5 Nf6 Nc3 Nxd5 Nxd5 Qxd5 Qf3 Qe6+ Qe3 Nc6
  - -0.13: d3 e6 c3 Nc6 Nf3 Be7 Be2 Nh6 Ne5 O-O
  - -0.16: Nc3 d4 Bb5+ Bd7 Bxd7+ Qxd7 Nce2 d3 cxd3 Qxd3
  - -0.38: e5 Nc6 Nf3 Bf5 Bb5 Rc8 O-O e6 a4 h5
- Fascia: 43968 partite; vince il Bianco 44.7%, patta 5.0%, vince il Nero 50.3%
- Mosse più giocate: e5 53.9%, exd5 32.8%, Nc3 4.5%, Nf3 4.1%, Bb5+ 2.7%
- Avversario: **e5** (53.9%, 23717 partite, solida)
  - Base (mossa): Così il pedone si toglie dall'attacco del pedone in d5 e in e5 è al sicuro [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: Così il pedone si toglie dall'attacco del pedone in d5 e in e5 è al sicuro [[f:1]]. Ora il cavallo in g8 non ha più libera la casa f6, controllata dal pedone in e5 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:f1b5]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e4e5]] compare nel 53,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8c6]], che compare nel 46,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g8h6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"f6","chi":"g8","da":"e5","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1b5"} [5] {"a":"f1b5","b":"e4e5","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":53.94150291120815,"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":4,"percent":46.06221045665123,"pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8h6"} [9] {"kind":"sviluppa","params":{"a":"h6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8h6"}
- Avversario: **exd5** (32.8%, 14421 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:f1b5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:e4d5]] si vede nel 32,8% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:d8d5]], che compare nel 61,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g8f6]] [[f:7]], che attacca il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1b5"} [4] {"a":"f1b5","b":"e4d5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":32.79885371179039,"pos":"rnbqkbnr/pp2pppp/8/2pp4/4PP2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e4d5"} [6] {"level":4,"percent":61.425896386711976,"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [7] {"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [8] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 15: 1. e4 c5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.28: cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.93: Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2 Nc6 Nb3
  - +0.94: Nd7 d5 g6 Nc3 Bg7 Be2 Ne5 Nxe5 Bxe5 O-O
  - +0.98: Qa5+ Bd2 Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2
- Fascia: 458513 partite; vince il Bianco 48.1%, patta 5.9%, vince il Nero 45.9%
- Mosse più giocate: cxd4 97.9%, Nf6 0.9%, Nc6 0.3%, Bg4 0.2%, b6 0.2%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il tuo cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]][[f:2]]. Un contrattacco al centro.
  - Approfondita: Invece di pensare al pedone in d4, contrattacchi: il cavallo in f6 punta il pedone in e4, rimasto senza difesa [[f:1]]. Da f6 il cavallo controlla le case d5 ed e4 [[f:2]][[f:3]]. Non è l'unica strada: [[l:P:c5d4]] è quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco può difendersi sviluppando, con [[l:Q:b1c3]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c5d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 16: 1. e4 c5 2. Nf3 d6 3. Bc4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 e6 O-O a6 d4 cxd4 Nxd4 Be7 a4
  - +0.13: e6 O-O Nf6 Re1 Nc6 Bf1 Be7 c3 e5 d4
  - +0.23: a6 O-O Nf6 Re1 e6 Bf1 Be7 c3 O-O d4
  - +0.28: Nc6 d4 cxd4 Nxd4 e5 Nf3 Be6 Bd5 Nf6 c4
  - +0.33: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 d5 Bb5+
- Fascia: 130114 partite; vince il Bianco 45.1%, patta 5.6%, vince il Nero 49.4%
- Mosse più giocate: Nf6 36.1%, e6 34.9%, Nc6 17.8%, a6 3.7%, g6 3.2%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e attacca subito il pedone in e4, che nessuno protegge [[f:1]]. Il Nero sviluppa e nello stesso tempo mette il Bianco al lavoro [[f:2]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4 e guarda anche la casa d5 [[f:1]][[f:3]]. Il Bianco può proteggere quel pedone con [[l:Q:b1c3]] o con [[l:Q:d2d3]] [[f:4]][[f:5]][[f:6]][[f:7]]. Occhio anche a [[l:Q:f3g5]], che attacca il pedone in f7 [[f:9]]. Se il Bianco gioca [[l:Q:f3g5]], una possibile continuazione è [[l:rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:e7e6]] [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"level":3,"percent":29.442465591270565,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [5] {"level":3,"percent":32.197316172909915,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [7] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [8] {"level":3,"percent":14.574881358485692,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"f3g5"} [9] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [10] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 17: 1. e4 c5 2. Nf3 d6 3. c3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 h3 Nc6 Bd3 e5 Bc2 d5 exd5 Qxd5 Qe2
  - +0.52: Qa5 d4 cxd4 b4 Qc7 cxd4 d5 Nbd2 e6 a3
  - +0.54: g6 d4 Nf6 Bd3 Bg7 O-O cxd4 cxd4 Bg4 Nbd2
- Fascia: 103069 partite; vince il Bianco 48.3%, patta 6.3%, vince il Nero 45.4%
- Mosse più giocate: Nf6 60.5%, Nc6 17.4%, g6 4.9%, e5 4.6%, e6 4.2%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d2d3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 21,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d8a5","distacco":"sensibile","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":44.413248566603194,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":21.408919779901538,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 18: 1. e4 c5 2. Nf3 d6 3. Bb5+

- FEN: `rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.14: Bd7 Bxd7+ Nxd7 c4 e6 Nc3 a6 O-O Qa5 Qe2
  - +0.16: Nd7 c4 e5 Nc3 Ne7 d3 a6 Ba4 Nc6 a3
  - +0.33: Nc6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 60088 partite; vince il Bianco 48.1%, patta 7.7%, vince il Nero 44.2%
- Mosse più giocate: Bd7 58.3%, Nd7 24.2%, Nc6 17.4%, Qd7 0.1%
- La tua mossa: **Bd7** (regola: identita)
  - Base (mossa): L'alfiere esce in d7 e da lì ferma lo scacco [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in d7 e da lì ferma lo scacco [[f:1]][[f:2]]. L'alfiere in d7 attacca l'alfiere in b5, che nessun pezzo protegge [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c8d7]] compare nel 62,9% delle partite [[f:8]]. Aspettati [[l:Q:b5d7]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 70% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [2] {"kind":"para-scacco","params":{"a":"d7","modo":"in-mezzo","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [3] {"kind":"attacca","params":{"casa":"b5","con":"b","da":"d7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [4] {"openingId":"a465f5c731","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"} [7] {"a":"c8d7","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":62.88942830836193,"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [9] {"level":3,"percent":70.01251364519823,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d7"} [10] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d7"}

## Posizione 19: 1. e4 c5 2. Nf3 d6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: a6 d4 cxd4 Nxd4 Nf6 Be2 e5 Nb3 Be7 O-O
  - +0.18: Nf6 d4 cxd4 Nxd4 a6 Be2 e5 Nb3 Be7 O-O
  - +0.22: e5 Bc4 Nc6 d3 h6 O-O Be7 Nd5 Nf6 c3
- Fascia: 60660 partite; vince il Bianco 45.5%, patta 6.2%, vince il Nero 48.4%
- Mosse più giocate: Nf6 45.2%, Nc6 24.5%, a6 11.3%, e6 7.2%, g6 6.3%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a7a6]] compare nel 5% delle partite tra giocatori sotto i 1000 [[f:5]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 43,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":4.974657405669232,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":1,"percent":43.86281588447653,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 20: 1. e4 c5 2. c3 Nf6 3. e5

- FEN: `rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.06: Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5
  - +0.68: Ng8 d4 Nc6 Nf3 cxd4 cxd4 d5 Qb3 e6 Nc3
  - +2.61: d5 exf6 gxf6 d4 e5 Nf3 Nc6 Be3 Qb6 Qb3
  - +2.61: Ne4 d3 Nxf2 Kxf2 d6 Nf3 Nc6 Qe1 Be6 Nbd2
  - +2.65: Nc6 exf6 gxf6 d4 d5 dxc5 e5 b4 Bg7 b5
- Fascia: 54362 partite; vince il Bianco 45.4%, patta 7.0%, vince il Nero 47.6%
- Mosse più giocate: Nd5 99.2%, Ng8 0.6%, Ne4 0.1%, Ng4 0.0%, d5 0.0%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6g8]], che resta più indietro [[f:4]][[f:5]]. [[l:P:f6d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 96,1% delle partite [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 65,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"f6g8","distacco":"sensibile","pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":96.12112963593059,"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":3,"percent":65.91763613040209,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 21: 1. e4 c5 2. Nc3 Nc6 3. f4

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.09: g6 Nf3 Bg7 a4 b6 Be2 Nh6 d3 e6 Nb5
  - 0.00: e6 Nf3 Nh6 Bb5 Nd4 Nxd4 cxd4 Ne2 f5 Nxd4
  - 0.00: Nh6 Nf3 e6 Bb5 Nd4 Nxd4 cxd4 Ne2 f5 Nxd4
- Fascia: 59228 partite; vince il Bianco 49.1%, patta 5.2%, vince il Nero 45.7%
- Mosse più giocate: g6 32.7%, e6 31.6%, d6 23.2%, e5 6.1%, a6 3.1%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 32,7% delle partite [[f:5]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'86,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":32.7446478017154,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":86.2948402948403,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 22: 1. e4 c5 2. Nc3 Nc6 3. Nf3

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: e5 Bc4 Be7 O-O d6 Nd5 Nf6 Nxf6+ Bxf6 c3
  - +0.23: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O Bb3
  - +0.29: e6 d4 cxd4 Nxd4 Qc7 Be3 a6 Qf3 b5 Nxc6
  - +0.30: Qc7 d4 cxd4 Nxd4 e6 Be2 a6 Nxc6 bxc6 Qd3
  - +0.36: a6 d4 cxd4 Nxd4 e6 Be2 Qc7 Nxc6 bxc6 Qd3
- Fascia: 102298 partite; vince il Bianco 47.0%, patta 5.7%, vince il Nero 47.4%
- Mosse più giocate: g6 27.4%, e6 26.3%, d6 21.6%, e5 10.7%, Nf6 7.5%
- La tua mossa: **e5** (regola: identita)
  - Base (mossa): Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Closed, Anti-Sveshnikov Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g7g6]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:e7e5]] compare nel 16,5% delle partite tra giocatori sotto i 1000 [[f:8]]. Aspettati [[l:Q:f1c4]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 46,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"openingId":"c3a742ac70","pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"g7g6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":16.45155076093238,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e5"} [9] {"level":1,"percent":46.56467315716273,"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 23: 1. e4 c5 2. Nc3 Nc6 3. g3

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: g6 Bg2 d6 Nge2 Bg7 d3 Nf6 h3 Rb8 a4
  - 0.00: d6 Nge2 e5 Bg2 g6 Nd5 Bg7 Nec3 Nge7 d3
  - 0.00: Nf6 Bg2 g6 Nge2 Bg7 O-O d6 Nd5 O-O c3
- Fascia: 28360 partite; vince il Bianco 49.9%, patta 6.6%, vince il Nero 43.5%
- Mosse più giocate: g6 41.0%, e6 18.2%, d6 16.2%, Nf6 10.6%, e5 9.6%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g7g6]] compare nel 41% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1g2]]: la trovi nel 96,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1e2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"e21279b131","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"nome"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":41.015514809590975,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":4,"percent":96.44916033085471,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [9] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 24: 1. e4 c5 2. Nc3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd4 Nf3 a6 Bd3 e6 O-O Nc6 Be2 Nd4
  - +0.25: g6 Bxc6 bxc6 d3 Bg7 Nge2 d6 h3 Nh6 Be3
  - +0.25: e6 Bxc6 bxc6 d3 d5 Qe2 Ba6 Nf3 c4 O-O
  - +0.25: Qc7 Nge2 Nd4 Bd3 Nc6 Nd5 Qd8 O-O g6 Bb5
  - +0.27: h6 f4 Nd4 Bd3 g6 Nge2 Bg7 Nxd4 cxd4 Ne2
- Fascia: 24878 partite; vince il Bianco 51.3%, patta 5.4%, vince il Nero 43.4%
- Mosse più giocate: Nd4 29.4%, g6 19.6%, e6 15.3%, d6 13.3%, a6 10.5%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il cavallo occupa d4, una casa del centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo occupa d4, una casa del centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c6d4]] compare nel 29,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:g1f3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 46,8% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b5c4]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"c6d4"} [2] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"c6d4"} [4] {"a":"c6d4","b":"g7g6","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":29.431626336522225,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [6] {"level":4,"percent":46.82973490024597,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"b5c4"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"b5c4"}

## Posizione 25: 1. e4 c5 2. d4 cxd4 3. c3

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.09: dxc3 Nxc3 d6 Nf3 Nc6 Bc4 a6 Bf4 Nf6 O-O
  - 0.00: e5 Nf3 Nc6 cxd4 exd4 Nxd4 Bb4+ Nc3 Nf6 Bc4
  - 0.00: Nf6 e5 Nd5 cxd4 d6 Nf3 Nc6 Bc4 Nb6 Bb5
  - +0.10: d5 exd5 Qxd5 cxd4 e5 Nf3 exd4 Qxd4 Nf6 Nc3
  - +0.22: a6 cxd4 d5 exd5 Nf6 Nf3 Nxd5 Bc4 e6 O-O
- Fascia: 231848 partite; vince il Bianco 50.1%, patta 5.2%, vince il Nero 44.7%
- Mosse più giocate: dxc3 67.6%, d3 8.0%, Nf6 6.6%, d5 5.1%, Nc6 4.4%
- La tua mossa: **dxc3** (regola: identita)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Smith-Morra accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Smith-Morra accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d4c3]] compare nel 72,7% delle partite [[f:6]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'86,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d4c3"} [2] {"openingId":"a2cf2512de","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"} [5] {"a":"d4c3","b":"e7e5","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":72.65261827111874,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [7] {"level":3,"percent":86.33570939737172,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 26: 1. e4 c5 2. d4 cxd4 3. Qxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Nc6 Qd3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - 0.00: Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - +0.10: d6 Nc3 Nc6 Qd2 e6 b3 Nf6 Bb2 d5 exd5
- Fascia: 61185 partite; vince il Bianco 43.8%, patta 5.2%, vince il Nero 51.0%
- Mosse più giocate: Nc6 89.0%, Nf6 3.7%, e6 2.9%, d6 2.9%, a6 1.2%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:g8f6]] si gioca nel 3,6% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:e4e5]], che compare nel 37% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d4a4]] [[f:8]], che controlla la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":3.557044134480858,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":1,"percent":37.03703703703704,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"d4a4"} [9] {"kind":"controlla-centro","params":{"case":"d4","da":"a4","pezzo":"q"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"d4a4"}

## Posizione 27: 1. e4 c5 2. Bc4 e6 3. Nc3

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.19: a6 a4 Nc6 d3 d6 Nf3 Nf6 O-O Be7 h3
  - -0.16: Qc7 Nf3 a6 a4 b6 O-O Bb7 d3 Nc6 Ne2
  - 0.00: Nc6 Nf3 Nf6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: Nf6 Nf3 Nc6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - +0.03: d6 a4 a6 Nf3 Qc7 O-O Nf6 Bb3 Nc6 d4
- Fascia: 66675 partite; vince il Bianco 45.9%, patta 5.3%, vince il Nero 48.8%
- Mosse più giocate: a6 46.3%, Nc6 31.8%, Nf6 9.5%, Ne7 4.4%, d6 3.5%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d8c7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 41,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:a2a3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 32,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"d8c7","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":41.471934713375795,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"level":3,"percent":32.83042731954106,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"a2a3"} [7] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 28: 1. e4 c5 2. Bc4 e6 3. Nf3

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.07: a6 d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5 c3
  - 0.00: Nf6 Nc3 Nc6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: Nc6 Nc3 Nf6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: d5 exd5 exd5 Bb5+ Nc6 Nc3 Qe7+ Qe2 Qxe2+ Nxe2
  - 0.00: Be7 Nc3 Nc6 O-O d6 d4 cxd4 Nxd4 Nf6 Be3
- Fascia: 73631 partite; vince il Bianco 43.0%, patta 5.2%, vince il Nero 51.9%
- Mosse più giocate: a6 36.7%, Nc6 26.0%, d5 24.3%, Nf6 4.5%, d6 3.3%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:a7a6]] si gioca nel 15,6% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 30,2% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"a6","pezzo":"b"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":15.552292749039982,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":1,"percent":30.244604316546763,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 29: 1. e4 c5 2. f4 d5 3. e5

- FEN: `rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - -0.48: Nh6 Nf3 Nc6 c3 Bf5 Be2 e6 O-O Be7 d4
  - -0.46: Nc6 Nf3 Nh6 c3 Bf5 Na3 e6 Be2 Be7 O-O
  - -0.31: Qb6 Nf3 Nc6 c4 e6 Nc3 dxc4 Bxc4 Nh6 Ne4
  - -0.27: Bf5 Bb5+ Bd7 Bxd7+ Qxd7 Nf3 e6 d3 Ne7 Nbd2
- Fascia: 34753 partite; vince il Bianco 44.4%, patta 4.7%, vince il Nero 50.9%
- Mosse più giocate: Nc6 46.1%, Bf5 25.9%, e6 10.3%, Nh6 4.8%, d4 4.5%
- La tua mossa: **Nh6** (regola: migliore)
  - Base (mossa): Con questa mossa entra in gioco il cavallo, che ora è in h6 [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa entra in gioco il cavallo, che ora è in h6 [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:g8h6]] si vede nel 4,8% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 64,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"h6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8h6"} [2] {"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8h6"} [4] {"a":"g8h6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":4.7564239058498545,"pos":"rnbqkbnr/pp2pppp/8/2ppP3/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8h6"} [6] {"level":4,"percent":64.20488385944014,"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 30: 1. e4 c5 2. f4 d5 3. exd5

- FEN: `rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.10: Nf6 Nc3 Nxd5 Nxd5 Qxd5 Qf3 Qe6+ Qe3 Nc6 Nf3
  - +0.14: Qxd5 Nc3 Qe6+ Be2 Nc6 Nf3 Nd4 Ne5 Nxe2 Qxe2
  - +0.14: a6 Nc3 Nf6 d4 Nxd5 dxc5 Nxc3 Qxd8+ Kxd8 bxc3
- Fascia: 14419 partite; vince il Bianco 45.9%, patta 5.3%, vince il Nero 48.8%
- Mosse più giocate: Qxd5 61.4%, Nf6 36.1%, e6 1.9%, Bf5 0.2%, e5 0.1%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in d5, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in d5, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: McDonnell Attack, Tal Gambit» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:d8d5]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 36,1% delle partite tra giocatori da 1800 a 2199 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c2c4]], che compare nel 49,1% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:10]], che difende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"b62f447fc5","pos":"rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"d8d5","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":36.12594493376795,"pos":"rnbqkbnr/pp2pppp/8/2pP4/5P2/8/PPPP2PP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":4,"percent":49.11606456571867,"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [10] {"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [11] {"kind":"difende","params":{"attaccante":"d8","casa":"d5","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 31: 1. e4 c5 2. Nf3 d6 3. d4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.39: Nc3 cxd4 Nxd4 a6 f3 e5 Nb3 Be6 Be3 Be7
  - +0.33: dxc5 Nxe4 cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7
  - +0.20: Bb5+ Bd7 Bxd7+ Qxd7 dxc5 Nxe4 cxd6 Nxd6 Nc3 Nc6
  - +0.10: Bd3 cxd4 Nxd4 Nc6 Nxc6 bxc6 O-O g6 h3 Bg7
  - 0.00: e5 dxe5 Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5
- Fascia: 4054 partite; vince il Bianco 46.7%, patta 6.0%, vince il Nero 47.3%
- Mosse più giocate: Nc3 44.7%, dxc5 33.2%, e5 9.9%, Bd3 5.1%, Bb5+ 3.3%
- Avversario: **Nc3** (44.7%, 1814 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":34.35840707964602,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **dxc5** (33.2%, 1344 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in c5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6e4]] [[f:2]].
  - Approfondita: Il pedone bianco lascia d4 e prende in c5 [[f:1]]. Tranquillo: quel pedone si può riprendere [[f:1]]. La tua mossa è [[l:Q:f6e4]]: il cavallo se la prende prima con il pedone in e4 [[f:5]]. La prima scelta dell'analisi per il Bianco era [[l:P:b1c3]], con una differenza minima [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c5"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"}
- Avversario: **e5** (9.9%, 400 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:e4e5]] compare nell'11,8% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'81,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"e4e5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":11.843853820598007,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e4e5"} [7] {"level":3,"percent":81.69014084507043,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6e5"}
- Avversario: **Bd3** (5.1%, 205 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f1d3]] si vede nel 5,1% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 69,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1d3","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":5.056734089787864,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":69.63562753036437,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 32: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: Nc3 a6 d4 cxd4 Nxd4 e6 O-O Be7 a4 Nc6
  - 0.00: c3 Nxe4 Qa4+ Nd7 Bxf7+ Kxf7 Qxe4 Nf6 Qc4+ e6
  - -0.02: Qe2 Nc6 h3 g6 O-O Bg7 Rd1 O-O d4 cxd4
  - -0.05: d3 e6 O-O Be7 a4 Nc6 Bb3 Na5 Ba2 a6
  - -0.13: Bb5+ Bd7 Bxd7+ Qxd7 d3 e6 h3 Be7 Bf4 Nc6
- Fascia: 47129 partite; vince il Bianco 43.7%, patta 5.2%, vince il Nero 51.1%
- Mosse più giocate: d3 41.8%, Nc3 28.6%, e5 10.0%, O-O 6.0%, Ng5 5.8%
- Avversario: **d3** (41.8%, 19695 partite, solida)
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d2d3]] si gioca nel 24,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 40,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":24.54488805804068,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [7] {"level":2,"percent":40.255312400888045,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"}
- Avversario: **Nc3** (28.6%, 13485 partite, solida)
  - Base (mossa): Il cavallo in c3 protegge il pedone in e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:e7e6]], che sorveglia d5 con un pedone [[f:4]].
  - Approfondita: Esce il secondo cavallo, in c3: serve a difendere e4 e a guardare d5 [[f:1]][[f:2]][[f:3]]. Molti giocatori qui fanno [[l:Q:g7g6]], ma è un errore [[f:5]][[f:6]]. Il guaio si vede in [[l:rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -:e4e5]], con il pedone bianco che avanza [[f:7]]. Tu invece gioca [[l:Q:e7e6]], con il pedone che controlla d5 [[f:4]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [5] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 33: 1. e4 c5 2. Nf3 d6 3. c3 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: h3 Nc6 Bd3 e5 Bc2 d5 exd5 Qxd5 Qe2 Be6
  - 0.00: Bc4 Nxe4 Qa4+ Nc6 Bxf7+ Kxf7 Qxe4 d5 Ng5+ Kg8
  - 0.00: Be2 g6 O-O Bg7 d3 O-O Nbd2 Nc6 d4 cxd4
  - 0.00: Bd3 Bg4 h3 Bh5 Bc2 Nc6 d4 cxd4 cxd4 Bxf3
  - 0.00: Qe2 Nc6 d4 cxd4 cxd4 d5 e5 Ne4 Nc3 Qa5
- Fascia: 62503 partite; vince il Bianco 46.3%, patta 6.3%, vince il Nero 47.4%
- Mosse più giocate: Be2 23.5%, e5 19.2%, d3 15.3%, Bd3 12.2%, Qc2 10.4%
- Avversario: **Be2** (23.5%, 14705 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:h2h3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1e2]] compare nel 23,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 40,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:8]], che lasciando g7 apre la strada all'alfiere in f8 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [5] {"a":"h2h3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":23.52687071020591,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":4,"percent":40.5087419482056,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [9] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"g7g6"}
- Avversario: **e5** (19.2%, 11995 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:h2h3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:e4e5]] compare nel 19,2% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'88,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [5] {"a":"h2h3","b":"e4e5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":19.191078828216245,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e4e5"} [7] {"level":4,"percent":88.30789758985907,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6e5"}
- Avversario: **d3** (15.3%, 9536 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:h2h3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:d2d3]] si vede nel 15,3% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 36,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:8]], che lasciando g7 apre la strada all'alfiere in f8 [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [5] {"a":"h2h3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":15.256867670351824,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d3"} [7] {"level":4,"percent":36.858974358974365,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [9] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 34: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7

- FEN: `rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.25: Bxd7+ Qxd7 c4 e5 Nc3 Be7 O-O Nc6 d3 Bd8
  - +0.08: c4 Nc6 d4 cxd4 Nxd4 g6 Nc3 Nf6 h3 Nxd4
  - +0.05: a4 Nf6 Nc3 g6 d4 cxd4 Nxd4 Bg7 Be3 O-O
- Fascia: 35041 partite; vince il Bianco 48.2%, patta 8.1%, vince il Nero 43.7%
- Mosse più giocate: Bxd7+ 78.9%, a4 5.6%, Qe2 5.2%, Nc3 4.3%, c4 2.9%
- Avversario: **Bxd7+** (78.9%, 27658 partite, solida)
  - Base (mossa): Il Bianco prende in d7 un alfiere con un suo alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d7 un alfiere con un suo alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c2c4]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b5d7]] compare nel 70% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:b8d7]], compare nel 64,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [2] {"kind":"scacco","params":{"da":"d7","pezzo":"b"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [3] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d7"} [5] {"a":"b5d7","b":"c2c4","distacco":"piccolo","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":70.01251364519823,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d7"} [7] {"level":3,"percent":64.27674869727284,"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8d7"}

## Posizione 35: 1. e4 c5 2. Nf3 d6 3. Nc3 a6

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: d4 cxd4 Nxd4 Nf6 Be3 e5 Nb3 Be6 h3 Nbd7
  - +0.12: h3 e5 Bc4 b5 Bd5 Ra7 a3 Nf6 d3 Be7
  - +0.12: g3 e5 d3 Nc6 Nd5 g6 h4 h6 Nd2 Nce7
  - +0.10: a4 Bg4 Be2 Nc6 h3 Bxf3 Bxf3 g6 O-O Bg7
- Fascia: 8239 partite; vince il Bianco 45.2%, patta 6.4%, vince il Nero 48.3%
- Mosse più giocate: d4 51.0%, a4 12.6%, Bc4 10.3%, a3 7.3%, Be2 5.4%
- Avversario: **d4** (51.0%, 4205 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:h2h3]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 40,5% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 92,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"h2h3","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":40.53495580300769,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 36: 1. e4 c5 2. c3 Nf6 3. e5 Nd5

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: d4 cxd4 Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5
  - +0.06: Nf3 d6 d4 cxd4 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5
  - +0.01: Bc4 Nb6 Bb3 d6 exd6 Qxd6 d4 cxd4 Nf3 Nc6
- Fascia: 53978 partite; vince il Bianco 45.2%, patta 7.0%, vince il Nero 47.7%
- Mosse più giocate: d4 70.8%, Nf3 15.3%, Bc4 9.4%, c4 3.1%, f4 0.5%
- Avversario: **d4** (70.8%, 38219 partite, solida)
  - Base (mossa): Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Il pedone in d4 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 65,9% delle partite [[f:8]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 74,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":65.91763613040209,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":74.7652505088975,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [10] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **Nf3** (15.3%, 8246 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d2d4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:g1f3]] si vede nel 15,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b8c6]], compare nel 46,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":15.276594167994368,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":46.74536986894834,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 37: 1. e4 c5 2. Nc3 Nc6 3. f4 g6

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.14: Nf3 Bg7 a4 a6 d3 d6 Be2 e6 O-O Nge7
  - -0.18: a4 Bg7 Nf3 a6 d3 d6 Be2 e6 O-O Nge7
  - -0.21: d3 Bg7 Nf3 d6 a4 e6 g3 Nge7 Bg2 b6
- Fascia: 20350 partite; vince il Bianco 46.7%, patta 5.3%, vince il Nero 48.0%
- Mosse più giocate: Nf3 86.3%, Bb5 6.1%, Bc4 4.9%, d3 1.1%, a3 0.4%
- Avversario: **Nf3** (86.3%, 17561 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a2a4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nell'86,3% delle partite [[f:6]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 94,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"a2a4","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":86.2948402948403,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":4,"percent":94.30416600497591,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 38: 1. e4 c5 2. Nc3 Nc6 3. Nf3 e5

- FEN: `r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.33: Bc4 d6 d3 Be7 Nd2 Nf6 Nf1 a6 a4 Bg4
  - +0.25: Nd5 d6 c3 Nf6 Bc4 Be7 d3 O-O Bd2 a6
  - +0.15: Bb5 d6 d3 Nf6 Bg5 Be7 Bc4 Rb8 a4 Nb4
  - +0.11: a4 Nf6 Bb5 d6 d3 Be7 Bg5 O-O Bxf6 Bxf6
- Fascia: 11917 partite; vince il Bianco 46.4%, patta 5.7%, vince il Nero 47.8%
- Mosse più giocate: Bc4 42.2%, Bb5 28.3%, d3 10.1%, Nd5 4.9%, a3 4.4%
- Fine della linea: copertura

## Posizione 39: 1. e4 c5 2. Nc3 Nc6 3. g3 g6

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Nge2 Bg7 Bg2 d6 d3 e6 Be3 Nge7 d4 Qb6
  - 0.00: d3 Bg7 Bg2 d6 Nge2 e6 Be3 Nge7 d4 Qb6
  - 0.00: Bg2 d6 Nge2 Bg7 d3 e6 Be3 Nge7 d4 Qb6
- Fascia: 11969 partite; vince il Bianco 48.4%, patta 6.7%, vince il Nero 44.9%
- Mosse più giocate: Bg2 96.4%, d3 2.1%, Nge2 0.7%, f4 0.4%, Nf3 0.1%
- Avversario: **Bg2** (96.4%, 11544 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:f1g2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 96,4% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 97,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"effetto","uci":"f1g2"} [2] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [4] {"a":"g1e2","b":"f1g2","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":96.44916033085471,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [6] {"level":4,"percent":97.59303516558553,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 40: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4

- FEN: `r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bc4 a6 a4 Nf6 Nge2 e6 O-O d5 exd5 exd5
  - 0.00: Nf3 a6 Bd3 g6 Nxd4 cxd4 Ne2 d5 c3 dxc3
  - 0.00: a4 a6 Bc4 Nf6 Nge2 e6 O-O d5 exd5 exd5
  - -0.08: Nge2 a6 Bc4 b5 Bd5 Rb8 a3 Nf6 Ba2 e6
  - -0.10: Bd3 g6 Nf3 Bg7 O-O Nf6 Nxd4 cxd4 Nb5 d5
- Fascia: 7318 partite; vince il Bianco 48.3%, patta 6.0%, vince il Nero 45.7%
- Mosse più giocate: Nf3 46.8%, Bc4 31.5%, f4 7.6%, Nge2 3.2%, a4 3.0%
- Fine della linea: copertura

## Posizione 41: 1. e4 c5 2. d4 cxd4 3. c3 dxc3

- FEN: `rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - -0.12: Nxc3 Nc6 Nf3 e6 Be2 Be7 O-O d6 Qb3 Nf6
  - -0.83: Bc4 cxb2 Bxb2 e6 Nf3 Na6 Nc3 b6 O-O Nc5
  - -0.85: Nf3 cxb2 Bxb2 e6 Bd3 Na6 O-O Nc5 Nc3 b6
- Fascia: 156842 partite; vince il Bianco 51.3%, patta 4.8%, vince il Nero 43.9%
- Mosse più giocate: Nxc3 93.1%, Bc4 5.9%, Nf3 0.8%, bxc3 0.1%, Bd3 0.1%
- Avversario: **Nxc3** (93.1%, 146025 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f1c4]], la differenza è sensibile [[f:6]][[f:7]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'86,3% delle partite [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 48,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"f1c4","distacco":"sensibile","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":86.33570939737172,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":3,"percent":48.37128906946078,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 42: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6

- FEN: `rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: Qa4 Nc6 Nc3 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nc3 Nc6 Qa4 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nf3 Nc6 Qd3 d5 exd5 Qxd5 Nc3 Qxd3 Bxd3 Nb4
- Fascia: 2249 partite; vince il Bianco 40.5%, patta 4.9%, vince il Nero 54.6%
- Mosse più giocate: Nc3 43.3%, e5 19.3%, Nf3 7.9%, Qe3 4.7%, Bg5 4.5%
- Fine della linea: copertura

## Posizione 43: 1. e4 c5 2. Bc4 e6 3. Nc3 a6

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.20: a4 Nf6 d3 d5 Ba2 dxe4 Nxe4 Be7 Nf3 Nbd7
  - -0.22: Bb3 b5 d3 Nc6 Nf3 Na5 O-O Bb7 Re1 Be7
  - -0.22: d3 b5 Bb3 Nc6 Nf3 Bb7 O-O Bd6 a4 b4
  - -0.36: Nf3 b5 Be2 Bb7 d3 Nc6 O-O Bd6 Nb1 Nf6
  - -0.38: a3 b5 Ba2 Nc6 d3 Bb7 f4 Qh4+ g3 Qd8
- Fascia: 31656 partite; vince il Bianco 45.2%, patta 5.2%, vince il Nero 49.6%
- Mosse più giocate: a4 45.9%, a3 36.0%, d3 10.1%, Nf3 4.5%, d4 1.7%
- Avversario: **a4** (45.9%, 14516 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c4b3]], che però è quasi allo stesso livello [[f:2]][[f:3]]. [[l:P:a2a4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 45,9% delle partite [[f:4]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 49,5% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:6]], che porta in gioco il cavallo [[f:7]].
  - Fatti: [1] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"c4b3","distacco":"minimo","pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":45.85544604498357,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":49.45916882788285,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **a3** (36.0%, 11396 partite, solida)
  - Base (mossa): Dopo questa mossa il Nero ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Nero ha un leggero vantaggio [[f:1]]. L'analisi preferisce [[l:P:a2a4]], e questa mossa resta poco indietro [[f:2]][[f:3]]. Tra giocatori da 1800 a 2199 [[l:P:a2a3]] si vede nel 36% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b7b5]], compare nel 60,3% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [2] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"a2a3","distacco":"piccolo","pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","secondo":false,"type":"confronto"} [4] {"level":4,"percent":35.99949456659085,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"frequenza","uci":"a2a3"} [5] {"level":4,"percent":60.25085165685971,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [6] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"b7b5"}

## Posizione 44: 1. e4 c5 2. Bc4 e6 3. Nf3 a6

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5 c3 Nc6
  - 0.00: O-O b5 Be2 Bb7 d3 Nc6 Bf4 Nf6 Nbd2 Be7
  - 0.00: Be2 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 Qc7 Nxc6 bxc6
  - -0.04: Bb3 d5 exd5 exd5 d3 Nf6 O-O Be7 Re1 O-O
  - -0.09: d3 d5 exd5 exd5 Bb3 Nf6 O-O Be7 Re1 O-O
- Fascia: 31528 partite; vince il Bianco 42.8%, patta 5.1%, vince il Nero 52.2%
- Mosse più giocate: a4 30.1%, a3 19.7%, d4 13.9%, O-O 13.5%, c3 12.0%
- Fine della linea: copertura

## Posizione 45: 1. e4 c5 2. f4 d5 3. e5 Nh6

- FEN: `rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.47: Nc3 Nc6 Bb5 Bd7 a4 e6 Nf3 Nf5 Ne2 d4
  - -0.57: Be2 Nc6 c3 Bf5 Nf3 e6 Na3 Bg6 O-O Be7
  - -0.59: Nf3 Nc6 Bb5 Bd7 a4 e6 O-O Qb6 Kh1 a6
- Fascia: 1679 partite; vince il Bianco 41.6%, patta 5.3%, vince il Nero 53.1%
- Mosse più giocate: Nf3 64.2%, c3 10.6%, h3 7.4%, d3 4.1%, d4 3.7%
- Avversario: **Nf3** (64.2%, 1078 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 64,2% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 43,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":64.20488385944014,"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":4,"percent":43.63468634686347,"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 46: 1. e4 c5 2. f4 d5 3. exd5 Nf6

- FEN: `rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.06: Nc3 Nxd5 Nxd5 Qxd5 Qf3 Qe6+ Qe3 Nc6 Nf3 Nd4
  - -0.09: Bb5+ Bd7 Bxd7+ Qxd7 c4 e6 dxe6 Qxe6+ Qe2 Qxe2+
  - -0.17: Nf3 Nxd5 Nc3 e6 g3 Nc6 Bg2 Be7 d3 O-O
  - -0.30: Qf3 Nxd5 Bb5+ Nc6 Bxc6+ bxc6 d3 g6 Nh3 Bg7
  - -0.30: g3 Nxd5 Bg2 Nc6 Nc3 Nxc3 dxc3 Qxd1+ Kxd1 e5
- Fascia: 5204 partite; vince il Bianco 41.2%, patta 5.0%, vince il Nero 53.7%
- Mosse più giocate: c4 49.1%, Nf3 24.9%, Nc3 13.9%, Bb5+ 7.0%, Bc4 3.4%
- Avversario: **c4** (49.1%, 2556 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c2c4]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:e7e6]] [[f:2]], che sfida il pedone in d5 [[f:3]] e lasciando e7 apre la strada all'alfiere in f8 [[f:4]]. Dopo [[l:P:c2c4]] il Nero ha un leggero vantaggio [[f:5]].
  - Approfondita: Giocare [[l:P:c2c4]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:e7e6]] [[f:2]], che sfida il pedone in d5 [[f:3]] e lasciando e7 apre la strada all'alfiere in f8 [[f:4]]. Dopo [[l:P:c2c4]] il Nero ha un leggero vantaggio [[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c2c4]] si vede nel 49,1% delle partite [[f:6]].
  - Fatti: [1] {"minCp":57,"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"perdita","uci":"c2c4"} [2] {"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [3] {"kind":"sfida-centro","params":{"casa":"d5","da":"e6"},"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"level":4,"percent":49.11606456571867,"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/5P2/8/PPPP2PP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c4"}

## Posizione 47: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 15403 partite; vince il Bianco 46.0%, patta 5.8%, vince il Nero 48.2%
- Mosse più giocate: cxd4 97.1%, g6 0.6%, Nc6 0.6%, Bg4 0.4%, a6 0.2%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 48: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.26: Nxe4 cxd6 Nc6 Be3 Nxd6 Nc3 g6 Nb5 Bg7 c3
  - +0.45: Qa5+ Bd2 Qxc5 Nc3 g6 Be3 Qa5 Nd2 Bg7 Nb3
  - +1.34: Nc6 Nc3 Qa5 cxd6 Nxe4 Qd5 Nxc3 Qxa5 Nxa5 Bd2
  - +1.54: Nbd7 Nc3 Nxc5 e5 Nfe4 Nxe4 Nxe4 Qd5 Nc5 exd6
  - +1.85: e6 Nc3 Qa5 cxd6 Nxe4 Qd3 Nxd6 Bf4 Qb4 Qd4
- Fascia: 1343 partite; vince il Bianco 45.0%, patta 7.1%, vince il Nero 47.9%
- Mosse più giocate: Nxe4 74.9%, Qa5+ 17.5%, dxc5 5.1%, Nc6 1.8%, g6 0.2%
- La tua mossa: **Nxe4** (regola: identita)
  - Base (mossa): Il cavallo prende il pedone in e4 e il materiale torna uguale [[f:1]]. Da lì attacca il pedone in c5, che non ha difensori [[f:2]].
  - Approfondita: Il cavallo arriva al centro e il materiale torna uguale [[f:1]]. Da e4 punta il pedone in c5, senza difesa [[f:2]], e intanto difende il pedone in d6 [[f:3]]. C'è anche [[l:P:d8a5]], poco indietro per l'analisi [[f:4]][[f:5]]. Per il Bianco una possibile continuazione è [[l:Q:c5d6]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"e4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"difende","params":{"attaccante":"c5","casa":"d6","chi":"p","con":"n","da":"e4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d8a5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"}

## Posizione 49: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - -0.07: dxe5 Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5 Ke2
  - +0.62: Nfd7 Bc4 cxd4 e6 fxe6 Nxd4 Nc5 Be3 Bd7 b4
  - +0.92: Ne4 dxc5 Nxc5 Nc3 Nc6 Be3 a6 exd6 exd6 Bc4
- Fascia: 400 partite; vince il Bianco 42.0%, patta 6.8%, vince il Nero 51.2%
- Mosse più giocate: dxe5 91.0%, Nd5 2.8%, Nfd7 2.8%, Ne4 2.0%, Ng4 0.5%
- La tua mossa: **dxe5** (regola: migliore)
  - Base (mossa): Il Nero prende in e5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone sfida il pedone avversario in d4, al centro [[f:1]][[f:2]]. Lasciando d6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in e5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone sfida il pedone avversario in d4, al centro [[f:1]][[f:2]]. Lasciando d6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f6d7]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d6e5]] compare nell'81,7% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:d4e5]]: la trovi nel 52,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1b5]] [[f:9]], che dà scacco al re [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [2] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6e5"} [6] {"a":"d6e5","b":"f6d7","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":81.69014084507043,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"level":3,"percent":52.749140893470795,"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 50: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Bd3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - +0.11: cxd4 Nxd4 Nc6 Be3 Ng4 Nxc6 bxc6 Bd2 g6 Bc3
  - +0.57: g6 e5 dxe5 dxe5 c4 Bxc4 Qxd1+ Kxd1 Ng4 Ke2
  - +0.69: Bg4 dxc5 dxc5 h3 Bxf3 Qxf3 Nc6 O-O a6 Qg3
- Fascia: 247 partite; vince il Bianco 42.1%, patta 3.6%, vince il Nero 54.3%
- Mosse più giocate: cxd4 69.6%, Bg4 11.7%, Nc6 6.1%, c4 3.6%, g6 3.6%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,6% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 77,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":69.63562753036437,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":4,"percent":77.33333333333333,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 51: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 O-O e6 Re1 Be7 c3 O-O a4 d5 Bb3
  - 0.00: e6 O-O Be7 a4 Nc6 Re1 O-O c3 d5 Bb3
  - 0.00: a6 O-O e6 a4 Be7 c3 O-O Re1 Nc6 Bf4
  - +0.06: h6 O-O e6 Re1 Be7 a4 O-O Bb3 Nc6 c3
  - +0.07: Qc7 O-O e6 c3 a6 a4 Be7 Bf4 O-O h3
- Fascia: 20332 partite; vince il Bianco 44.7%, patta 5.3%, vince il Nero 50.1%
- Mosse più giocate: e6 31.9%, g6 26.5%, Nc6 21.0%, a6 13.2%, Bg4 4.1%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1000 a 1399 [[l:P:b8c6]] si vede nel 16,8% delle partite [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Bianco è [[l:Q:f3g5]]: la trovi nel 26% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h2h3]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":16.841103710751664,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":25.99409863706618,"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3g5"} [8] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 52: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e6 d4 cxd4 Nxd4 Be7 a4 O-O O-O Nc6 Be3
  - 0.00: a6 d4 cxd4 Nxd4 e6 a4 Nc6 Be3 Be7 O-O
  - +0.21: Qc7 O-O a6 Nd5 Nxd5 exd5 g6 Be2 Bg7 d4
- Fascia: 22261 partite; vince il Bianco 43.4%, patta 5.5%, vince il Nero 51.1%
- Mosse più giocate: e6 36.0%, g6 23.3%, Nc6 18.8%, a6 16.4%, Bg4 3.4%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. Meglio di [[l:P:g7g6]], la scelta più popolare, che per l'analisi è un errore [[f:2]][[f:3]][[f:4]].
  - Approfondita: Da e6 il pedone si mette di guardia alla casa d5 [[f:1]]. Se ti viene voglia di [[l:P:g7g6]], sappi che è la mossa più giocata qui ma che l'analisi la giudica un errore [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:d2d3]] [[f:5]]. Anche quel pedone dà un difensore a e4 [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [3] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"level":2,"percent":36.38965653375444,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 53: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - 0.00: g6 O-O Bg7 Bb5+ Nc6 d4 Qb6 Bxc6+ Qxc6 Re1
  - 0.00: Bd7 Qc2 Qc7 O-O g6 Rd1 Bg7 d4 cxd4 Nxd4
  - +0.04: e5 Bb5+ Nbd7 O-O a6 Bxd7+ Bxd7 Re1 Be7 d4
  - +0.16: Nbd7 Qc2 Qc7 O-O a6 c4 Ne5 Nc3 e6 Rd1
  - +0.16: e6 O-O Nbd7 d3 a6 Nbd2 b5 a4 Bb7 d4
- Fascia: 15214 partite; vince il Bianco 52.0%, patta 6.1%, vince il Nero 41.9%
- Mosse più giocate: Nc6 40.5%, g6 18.1%, Nxe4 12.9%, e6 9.5%, Bd7 8.7%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:g7g6]] compare nel 18,1% delle partite tra giocatori da 1800 a 2199 [[f:5]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"c8d7","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":18.08860260286578,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":82.8673835125448,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 54: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. e5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.18: dxe5 Nxe5 Nbd7 d4 cxd4 Qxd4 e6 Nxd7 Bxd7 Be2
  - +0.05: Nd5 exd6 e6 d4 cxd4 Nxd4 Bxd6 g3 Nc6 Bg2
  - +0.25: Nfd7 d4 cxd4 cxd4 dxe5 dxe5 Nc6 e6 fxe6 Bb5
- Fascia: 11991 partite; vince il Bianco 41.9%, patta 7.5%, vince il Nero 50.6%
- Mosse più giocate: dxe5 88.3%, Nd5 6.8%, Ng4 2.9%, Nfd7 1.5%, Ng8 0.1%
- La tua mossa: **dxe5** (regola: migliore)
  - Base (mossa): Il Nero prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6d5]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d6e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'88,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3e5]], compare nel 99,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6e5"} [5] {"a":"d6e5","b":"f6d5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":88.30789758985907,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [7] {"level":4,"percent":99.4615021256495,"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 55: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. d3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.09: g6 Be2 Bg7 O-O O-O Nbd2 e5 b4 cxb4 cxb4
  - 0.00: e5 g3 Nc6 Bg2 Be7 O-O O-O Na3 h6 Nc4
  - 0.00: Nc6 Be2 e5 O-O Bd7 b4 cxb4 cxb4 Nxb4 Nc3
  - 0.00: a6 g3 g6 Bg2 Bg7 O-O O-O e5 dxe5 Nxe5
  - +0.06: h6 Nbd2 e5 d4 exd4 cxd4 cxd4 Nxd4 Be7 Bd3
- Fascia: 10296 partite; vince il Bianco 42.9%, patta 6.1%, vince il Nero 51.0%
- Mosse più giocate: Nc6 36.9%, g6 28.3%, e6 16.9%, e5 6.0%, Bg4 4.7%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g7g6]] si gioca nel 28,3% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1e2]], compare nel 42,1% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"e7e5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":28.311965811965813,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":42.052313883299796,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1e2"}

## Posizione 56: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+

- FEN: `rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Nxd7 O-O Ngf6 Qe2 a6 Rd1 g6 c3 Bh6 c4
  - +0.23: Qxd7 c4 Nf6 Nc3 g6 d4 cxd4 Qxd4 Bg7 Qd3
  - +1.37: Kxd7 c3 Ke8 d4 e6 d5 Nf6 O-O e5 Qe2
- Fascia: 27654 partite; vince il Bianco 48.4%, patta 8.3%, vince il Nero 43.3%
- Mosse più giocate: Nxd7 57.8%, Qxd7 42.2%, Kxd7 0.0%
- La tua mossa: **Nxd7** (regola: migliore)
  - Base (mossa): Con la presa dell'alfiere in d7 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con la presa dell'alfiere in d7 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8d7]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b8d7]] compare nel 64,3% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 50,5% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d1e2]] [[f:10]], che difende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"uguale","pezzo":"n","preso":"b","riprende":"no"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"para-scacco","params":{"a":"d7","modo":"prende","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [5] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8d7"} [7] {"a":"b8d7","b":"d8d7","distacco":"minimo","pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":64.27674869727284,"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [9] {"level":3,"percent":50.476528739714674,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [10] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [11] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"e2","pezzo":"p","stato":"scoperto"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 57: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.32: cxd4 Nxd4 Nf6 f3 e5 Nb3 Be7 Be3 Be6 Qd2
  - +0.50: Nd7 Be3 cxd4 Nxd4 Ngf6 Be2 e6 g4 h6 f4
  - +1.15: b6 dxc5 bxc5 e5 e6 exd6 Qxd6 Qxd6 Bxd6 Ne4
- Fascia: 4243 partite; vince il Bianco 48.0%, patta 5.8%, vince il Nero 46.2%
- Mosse più giocate: cxd4 97.4%, b6 0.7%, Nd7 0.5%, Nc6 0.3%, Nf6 0.3%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:b8d7]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 92,2% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'80,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"b8d7","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 58: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: cxd4 Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5
  - +0.07: d6 Bc4 Nb6 Bb5+ Bd7 Bxd7+ Qxd7 dxc5 dxc5 f4
  - +0.46: Nc6 dxc5 e6 Nf3 Bxc5 b4 Be7 b5 Na5 c4
  - +0.47: e6 dxc5 Bxc5 Nf3 Qb6 Qe2 a5 g3 d6 exd6
  - +1.19: b6 dxc5 e6 cxb6 Qxb6 Nd2 Ba6 Ngf3 Bxf1 Kxf1
- Fascia: 38328 partite; vince il Bianco 45.3%, patta 7.2%, vince il Nero 47.5%
- Mosse più giocate: cxd4 81.7%, e6 10.5%, d6 5.7%, Nc6 1.7%, c4 0.1%
- La tua mossa: **cxd4** (regola: identita)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Smith-Morra Declined» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Smith-Morra Declined» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 74,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:c3d4]], che compare nell'84,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1f3]] [[f:8]], che attacca il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"openingId":"2af4b03ea9","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":74.7652505088975,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [7] {"level":3,"percent":84.20334135084184,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 59: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.03: Nc6 d4 cxd4 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5
  - +0.04: d6 d4 cxd4 exd6 e6 Nxd4 Bxd6 g3 Nc6 Bg2
  - +0.08: e6 d4 cxd4 cxd4 d6 Bc4 Be7 O-O O-O Qe2
  - +0.37: a6 d4 cxd4 Bc4 e6 Bxd5 exd5 Qxd4 Nc6 Qxd5
- Fascia: 9233 partite; vince il Bianco 47.2%, patta 6.9%, vince il Nero 45.9%
- Mosse più giocate: Nc6 46.7%, d6 27.6%, e6 22.1%, g6 2.4%, a6 0.4%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 46,7% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:d2d4]]: la trovi nel 62,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f1c4]] [[f:8]], che attacca il cavallo in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":46.74536986894834,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":62.339471771262424,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [9] {"kind":"attacca","params":{"casa":"d5","con":"b","da":"c4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 60: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.19: Bg7 a4 a6 d3 d6 Be2 e6 O-O Nge7 Nb1
  - 0.00: d6 Bb5 Bd7 Bxc6 Bxc6 d4 cxd4 Nxd4 Bg7 Be3
  - +0.05: Nd4 a4 Bg7 Bc4 e6 e5 Nxf3+ Qxf3 d5 exd6
- Fascia: 18891 partite; vince il Bianco 46.5%, patta 5.4%, vince il Nero 48.1%
- Mosse più giocate: Bg7 94.3%, d6 2.9%, e6 2.1%, a6 0.3%, Nf6 0.1%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 94,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1c4]], che compare nel 38% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a4]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"piccolo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":94.30416600497591,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":37.952461652109676,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 61: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.07: Bg7 Nge2 d6 d3 Rb8 a4 e5 Nd5 Nge7 Nec3
  - -0.03: Rb8 Nge2 Bg7 a4 d6 d3 e5 Nd5 Nge7 Nec3
  - -0.02: d6 Nge2 Bg7 d3 e6 O-O Nge7 Bg5 Rb8 a4
  - 0.00: e6 d3 Bg7 Nf3 Nge7 O-O O-O Be3 d6 d4
  - 0.00: Nf6 Nge2 Bg7 O-O O-O Nd5 d6 c3 e5 Nxf6+
- Fascia: 11716 partite; vince il Bianco 48.5%, patta 6.7%, vince il Nero 44.8%
- Mosse più giocate: Bg7 97.6%, d6 1.2%, e5 0.4%, Nf6 0.3%, e6 0.2%
- La tua mossa: **Bg7** (regola: identita)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana chiusa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana chiusa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a8b8]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 97,6% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:d2d3]]: la trovi nel 49,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1e2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"openingId":"3625b18d67","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"a8b8","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":97.59303516558553,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":4,"percent":49.18184405236198,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [9] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 62: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3

- FEN: `rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - -0.22: Nc6 Nf3 d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2
  - -0.17: e6 Nf3 Be7 Bc4 a6 O-O Nc6 Nd5 d6 Nxe7
  - -0.15: d6 Bc4 Nc6 Bg5 Nf6 Bxf6 gxf6 Nge2 e6 O-O
  - -0.06: a6 Nf3 e6 Bf4 Nc6 Be2 Nge7 Rc1 d5 exd5
  - 0.00: h6 Nf3 e6 Be2 Nc6 O-O d6 Qb3 Nf6 Rd1
- Fascia: 146001 partite; vince il Bianco 51.6%, patta 4.9%, vince il Nero 43.6%
- Mosse più giocate: Nc6 45.4%, e6 25.5%, d6 11.2%, g6 6.4%, a6 5.4%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 48,4% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 62,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":48.37128906946078,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":3,"percent":62.259074995393405,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 63: 1. e4 c5 2. Bc4 e6 3. Nc3 a6 4. a4

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - -0.25: Nf6 d3 Nc6 Nf3 d5 Ba2 Be7 O-O O-O h3
  - -0.24: Nc6 d3 Be7 Nf3 Nf6 O-O d5 Ba2 O-O Bf4
  - -0.08: b6 Nf3 Qc7 O-O Bb7 Re1 Nc6 d4 Nxd4 Nxd4
  - -0.08: Qc7 Nf3 b6 O-O Bb7 Re1 Nc6 d4 Nxd4 Nxd4
  - 0.00: Be7 Nf3 Qc7 O-O Nc6 d4 cxd4 Nxd4 Nf6 Re1
- Fascia: 15809 partite; vince il Bianco 45.0%, patta 5.5%, vince il Nero 49.5%
- Mosse più giocate: Nc6 49.5%, b6 15.8%, Nf6 8.6%, Qc7 8.0%, d6 7.0%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:g8f6]] compare nell'8,6% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:d2d3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 43,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/1p1p1ppp/p3pn2/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":8.596369156809413,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":43.1768953068592,"pos":"rnbqkb1r/1p1p1ppp/p3pn2/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [8] {"pos":"rnbqkb1r/1p1p1ppp/p3pn2/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"d2d3"}

## Posizione 64: 1. e4 c5 2. Bc4 e6 3. Nc3 a6 4. a3

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - -0.42: b5 Ba2 Bb7 d3 Nc6 Nce2 Nf6 Nf3 d5 exd5
  - -0.37: Nc6 Ba2 b5 d3 Bb7 Nce2 Nf6 Nf3 d5 exd5
  - -0.32: Nf6 Ba2 b5 Nf3 Bb7 d3 Nc6 O-O Bd6 Ne2
  - -0.29: Be7 Ba2 b5 d3 Nc6 Nf3 Bb7 Ne2 Nf6 c3
  - -0.21: Qc7 d3 b5 Ba2 Bb7 f4 Nh6 Nf3 f5 Be3
- Fascia: 12916 partite; vince il Bianco 46.6%, patta 4.8%, vince il Nero 48.6%
- Mosse più giocate: b5 60.3%, Nc6 21.8%, Qc7 4.6%, Nf6 3.8%, d6 3.7%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Il pedone in b5 attacca l'alfiere in c4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in b5 attacca l'alfiere in c4, che vale più del pedone [[f:1]]. Il pedone in b5 controlla la casa a4: se il cavallo in c3 si mette lì, può essere preso [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b7b5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 60,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c4a2]], compare nel 93,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"b5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"b7b5"} [3] {"pos":"rnbqkbnr/3p1ppp/p3p3/1pp5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"b7b5"} [5] {"a":"b7b5","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":60.25085165685971,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [7] {"level":4,"percent":93.11053984575835,"pos":"rnbqkbnr/3p1ppp/p3p3/1pp5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c4a2"} [8] {"pos":"rnbqkbnr/3p1ppp/p3p3/1pp5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"c4a2"}

## Posizione 65: 1. e4 c5 2. f4 d5 3. e5 Nh6 4. Nf3

- FEN: `rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.45: Nc6 c3 Bf5 Be2 e6 Na3 Be7 O-O O-O Nc2
  - -0.30: Qb6 c4 d4 g3 Nc6 d3 Nf5 Na3 h5 Nc2
  - -0.27: Bg4 h3 Bxf3 Bb5+ Nc6 Qxf3 Nf5 Bxc6+ bxc6 O-O
  - -0.22: e6 Na3 Nc6 c3 Bd7 Be2 Qb6 O-O Be7 Nc2
  - -0.22: Bd7 Be2 Nc6 O-O Qb6 c3 e6 Na3 Be7 Nc2
- Fascia: 1084 partite; vince il Bianco 42.0%, patta 5.7%, vince il Nero 52.3%
- Mosse più giocate: Bg4 43.6%, Nc6 33.7%, e6 7.3%, Bf5 5.9%, Nf5 3.4%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:b8c6]] si vede nel 33,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c2c3]], che compare nel 29,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f1b5]] [[f:8]], che inchioda il cavallo in c6 al re [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2n4n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d8b6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":33.67158671586716,"pos":"rnbqkb1r/pp2pppp/7n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":29.84084880636605,"pos":"r1bqkb1r/pp2pppp/2n4n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqkb1r/pp2pppp/2n4n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [9] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r1bqkb1r/pp2pppp/2n4n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 66: 1. e4 c5 2. f4 d5 3. exd5 Nf6 4. c4

- FEN: `rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.63: e6 dxe6 Bxe6 Be2 Nc6 Nf3 g6 O-O Bg7 Nc3
  - -0.21: g6 Nf3 Bg7 Be2 O-O d4 cxd4 Nxd4 e6 dxe6
  - 0.00: h6 Nc3 e6 Nf3 Be7 Qa4+ Bd7 Qb3 Na6 Ne5
  - +0.16: Na6 Be2 e6 dxe6 Bxe6 Nf3 g6 Nc3 Bg7 O-O
  - +0.30: h5 Nf3 e6 Nc3 Be7 dxe6 Bxe6 Be2 Nc6 d3
- Fascia: 2556 partite; vince il Bianco 40.1%, patta 4.5%, vince il Nero 55.4%
- Mosse più giocate: e6 84.7%, b5 7.7%, Bf5 3.0%, g6 2.0%, Bg4 1.4%
- La tua mossa: **e6** (regola: punizione)
  - Base (mossa): Il pedone in e6 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il pedone in e6 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g7g6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'84,7% delle partite [[f:6]]. Aspettati [[l:Q:d5e6]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 74,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"e6"},"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":84.66353677621284,"pos":"rnbqkb1r/pp2pppp/5n2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":74.85002307337332,"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d5e6"} [8] {"pos":"rnbqkb1r/pp3ppp/4pn2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR w KQkq -","type":"migliore","uci":"d5e6"}

## Posizione 67: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 14953 partite; vince il Bianco 45.5%, patta 5.8%, vince il Nero 48.7%
- Mosse più giocate: Nxd4 88.2%, Qxd4 11.5%, Bb5+ 0.2%, Be3 0.0%, Nb5 0.0%
- Avversario: **Nxd4** (88.2%, 13189 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}
- Avversario: **Qxd4** (11.5%, 1724 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. La donna in d4 tiene d'occhio le case d5 ed e5 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:f3d4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:d1d4]] compare nell'11,5% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 59,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [6] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":11.529458971443859,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d1d4"} [8] {"level":4,"percent":59.75370836831794,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 68: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4

- FEN: `rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.29: cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7 Qe2 O-O
  - 0.00: Bb5+ Nc6 cxd6 Nxd6 Ba4 b5 Bb3 e6 O-O Be7
  - -0.09: Be3 Nxc5 Bxc5 dxc5 Qxd8+ Kxd8 Nc3 e6 O-O-O+ Nd7
  - -0.22: b4 e6 Bb2 dxc5 Qxd8+ Kxd8 Bd3 Nf6 b5 Nbd7
  - -0.32: Nc3 Nxc5 Be3 Ne6 h4 h5 Bb5+ Bd7 O-O Nc6
- Fascia: 1007 partite; vince il Bianco 41.9%, patta 7.3%, vince il Nero 50.7%
- Mosse più giocate: cxd6 89.2%, Bb5+ 5.6%, Be3 1.7%, Qd5 1.0%, Bc4 0.9%
- Avversario: **cxd6** (89.2%, 898 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in d6, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:b8c6]] [[f:2]][[f:3]].
  - Approfondita: Il pedone bianco da c5 prende in d6 [[f:1]]. Potresti riprendere subito in d6, ma la tua mossa è [[l:Q:b8c6]], con il cavallo che entra in gioco [[f:1]][[f:2]][[f:3]]. Con quella mossa esce un cavallo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:f1b5]], poco indietro [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c5d6"} [2] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"} [5] {"a":"c5d6","b":"f1b5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"}

## Posizione 69: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5 dxe5

- FEN: `rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - 0.00: Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5 Bd2 e6
  - -0.02: dxe5 Qxd1+ Kxd1 Nd5 Bb5+ Nc6 Bxc6+ bxc6 Bd2 h5
  - -0.51: dxc5 Qxd1+ Kxd1 Nc6 Bb5 Bd7 Nc3 Rd8 Ke2 Nd4+
  - -0.63: Nxe5 Qxd4 Qxd4 cxd4 c3 dxc3 Nxc3 e6 g3 Nc6
- Fascia: 364 partite; vince il Bianco 39.6%, patta 7.1%, vince il Nero 53.3%
- Mosse più giocate: dxe5 61.8%, Nxe5 26.6%, Bb5+ 10.7%, dxc5 0.5%, c3 0.3%
- Avversario: **dxe5** (61.8%, 225 partite, solida)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:f1b5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d4e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 61,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d8d1]], compare nel 93,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4e5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4e5"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [6] {"a":"f1b5","b":"d4e5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":61.81318681318682,"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [8] {"level":4,"percent":93.80530973451327,"pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8d1"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"}

## Posizione 70: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Bd3 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.11: Nxd4 Nc6 Be3 Ng4 Nxc6 bxc6 Bd2 g6 h3 Nf6
  - -0.45: O-O Nc6 h3 e5 c3 dxc3 Nxc3 Be7 Be3 O-O
  - -0.49: h3 Nc6 O-O Bd7 c3 dxc3 Nxc3 g6 Bc4 Bg7
  - -0.55: c3 dxc3 Nxc3 Nc6 Qb3 e6 O-O Be7 Rd1 Qc7
  - -0.57: Bb5+ Bd7 Bxd7+ Qxd7 Qxd4 Qg4 Qa4+ Nc6 O-O Qxe4
- Fascia: 225 partite; vince il Bianco 40.4%, patta 4.4%, vince il Nero 55.1%
- Mosse più giocate: Nxd4 77.3%, O-O 7.6%, c3 7.1%, e5 2.2%, h3 2.2%
- Avversario: **Nxd4** (77.3%, 174 partite, solida)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e1g1]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 77,3% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:a7a6]], che compare nel 36,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b8c6]] [[f:8]], che attacca il cavallo in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"e1g1","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":77.33333333333333,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":4,"percent":36.883187772925766,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 71: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.02: h3 g6 O-O Bg7 Nc3 a6 Nd5 Nd7 c3 e6
  - 0.00: a4 g6 c3 Bg7 O-O O-O Re1 h6 Be3 e5
  - 0.00: O-O g6 h3 Bg7 Nc3 O-O Be3 a6 a4 b6
  - 0.00: c3 g6 O-O Bg7 Re1 O-O a4 h6 Be3 e5
  - -0.06: Nc3 e6 d4 cxd4 Nxd4 Be7 O-O O-O Re1 Bd7
- Fascia: 7149 partite; vince il Bianco 45.4%, patta 4.8%, vince il Nero 49.7%
- Mosse più giocate: O-O 20.4%, c3 20.4%, a3 13.6%, Nc3 12.3%, h3 11.7%
- Fine della linea: copertura

## Posizione 72: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: d4 cxd4 Nxd4 a6 a4 Be7 O-O O-O Be3 Nc6
  - +0.04: a4 Nc6 d4 d5 exd5 exd5 Bb5 Be7 O-O O-O
  - 0.00: Be2 a6 d4 cxd4 Nxd4 Qc7 a4 b6 f4 Bb7
  - 0.00: O-O a6 d4 b5 Bd3 cxd4 Nxd4 Be7 a4 b4
- Fascia: 11491 partite; vince il Bianco 42.3%, patta 5.6%, vince il Nero 52.1%
- Mosse più giocate: d3 32.3%, O-O 26.8%, d4 25.8%, a3 4.9%, e5 4.8%
- Fine della linea: copertura

## Posizione 73: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - 0.00: O-O Bg7 Bb5+ Nc6 d4 Qb6 Na3 a6 Ba4 cxd4
  - -0.05: d3 Bg7 O-O O-O Nbd2 Nc6 a3 a5 d4 cxd4
  - -0.10: Qc2 Qc7 h3 Bg7 O-O O-O d4 cxd4 Nxd4 Nc6
  - -0.11: a3 Bg7 d3 O-O O-O b5 Re1 Bb7 a4 a6
  - -0.15: h3 Bg7 O-O O-O Qc2 Qc7 d4 cxd4 Nxd4 Nc6
- Fascia: 2790 partite; vince il Bianco 43.7%, patta 7.6%, vince il Nero 48.7%
- Mosse più giocate: O-O 82.9%, d4 6.0%, e5 3.4%, d3 3.2%, h3 3.0%
- Avversario: **O-O** (82.9%, 2312 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'82,9% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 93,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":82.8673835125448,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":93.72837370242215,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8g7"}

## Posizione 74: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. e5 dxe5

- FEN: `rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.17: Nxe5 Nbd7 d4 cxd4 Qxd4 e6 Nxd7 Bxd7 Nd2 Be7
  - -0.91: Bb5+ Bd7 Bxd7+ Nbxd7 d3 g6 O-O Bg7 Re1 Qc7
  - -1.05: Na3 Nc6 Bb5 Bd7 d3 a6 Bxc6 Bxc6 Nc4 Nd7
- Fascia: 10585 partite; vince il Bianco 41.0%, patta 7.7%, vince il Nero 51.2%
- Mosse più giocate: Nxe5 99.5%, Bb5+ 0.3%, Bc4 0.2%, d4 0.1%, b4 0.0%
- Avversario: **Nxe5** (99.5%, 10528 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in e5 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in e5 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f1b5]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:f3e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,5% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 33,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8d7]] [[f:8]], che attacca il cavallo in e5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"f1b5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":99.4615021256495,"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [7] {"level":4,"percent":33.181473044798786,"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8d7"} [9] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"d7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 75: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. d3 g6

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PP1N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.05: Be2 Bg7 O-O O-O h3 e5 b4 cxb4 cxb4 Be6
  - -0.07: h3 Bg7 Be2 e5 O-O O-O b4 cxb4 cxb4 Be6
  - -0.08: Nbd2 Bg7 Be2 O-O O-O Nc6 d4 cxd4 cxd4 Qb6
  - -0.10: a3 Bg7 Be2 O-O O-O b5 Re1 Bb7 a4 a6
  - -0.20: g3 Bg7 Bg2 Nc6 O-O O-O a4 h6 h3 e5
- Fascia: 2982 partite; vince il Bianco 41.8%, patta 6.3%, vince il Nero 51.9%
- Mosse più giocate: Be2 42.1%, Bg5 21.8%, h3 11.3%, Be3 6.8%, g3 6.6%
- Fine della linea: copertura

## Posizione 76: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7

- FEN: `r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.23: Qe2 e6 O-O Be7 d4 cxd4 Nxd4 Ngf6 b3 O-O
  - +0.19: c4 e6 Nc3 Rc8 Rb1 Be7 O-O a6 h3 Qc7
  - +0.19: O-O e6 Qe2 Be7 d4 cxd4 Nxd4 Ngf6 b3 O-O
  - +0.15: c3 Ngf6 Qe2 e6 d4 Be7 e5 dxe5 dxe5 Nd5
  - +0.10: d3 e6 O-O Be7 h3 Ngf6 c4 Ne5 Nc3 O-O
- Fascia: 15968 partite; vince il Bianco 49.8%, patta 7.7%, vince il Nero 42.4%
- Mosse più giocate: O-O 60.9%, d4 13.4%, c4 8.8%, c3 5.4%, Nc3 5.4%
- Avversario: **O-O** (60.9%, 9726 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:d1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 60,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8f6]], compare nel 61,8% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"e1g1","distacco":"minimo","pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":60.909318637274545,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":61.785273549979436,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"}

## Posizione 77: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.35: Nxd4 Nf6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 h5
  - +0.25: Qxd4
  - -0.49: Nb1 e5 c3 Nf6 cxd4 Nxe4 Bd3 Nf6 dxe5 dxe5
  - -0.75: Ne2 e5 c3 Nf6 Bg5 Be7 Bxf6 Bxf6 cxd4 exd4
  - -1.13: Nd5 e6 Nf4 Nf6 Bd3 Nbd7 O-O Nc5 Re1 e5
- Fascia: 4131 partite; vince il Bianco 47.7%, patta 5.9%, vince il Nero 46.4%
- Mosse più giocate: Nxd4 89.3%, Qxd4 10.7%, Be3 0.0%, Nd5 0.0%
- Avversario: **Nxd4** (89.3%, 3688 partite, solida)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1d4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f3d4]] compare nell'80,6% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 35,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":3,"percent":35.59879419018909,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 78: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.07: Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - +0.05: cxd4 d6 Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - 0.00: Bc4 Nb6 Bb3 d6 Nf3 Nc6 cxd4 dxe5 Nxe5 Nxe5
- Fascia: 44864 partite; vince il Bianco 44.6%, patta 7.2%, vince il Nero 48.2%
- Mosse più giocate: cxd4 73.4%, Nf3 17.4%, Qxd4 4.2%, Bc4 4.1%, c4 0.8%
- Avversario: **cxd4** (73.4%, 32913 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c3d4]] compare nell'84,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d6]] [[f:8]], che sfida il pedone in e5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c3d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c3d4"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c3d4","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":84.20334135084184,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"level":3,"percent":35.76337941153757,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d6"} [9] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **Nf3** (17.4%, 7787 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e da lì attacca il pedone in d4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e da lì attacca il pedone in d4, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c3d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:g1f3]] si vede nel 17,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 45,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c3d4","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":17.356900855920117,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":45.39305768249107,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 79: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6

- FEN: `r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.14: Bc4 e6 d4 d6 Qe2 Be7 O-O O-O Qe4 cxd4
  - 0.00: d4 cxd4 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - -0.08: Na3 e6 d3 a6 g3 b5 Bg2 Be7 c4 Ndb4
- Fascia: 16508 partite; vince il Bianco 45.4%, patta 6.8%, vince il Nero 47.8%
- Mosse più giocate: d4 62.3%, Bc4 28.0%, c4 3.2%, Bb5 2.5%, Be2 1.2%
- Fine della linea: copertura

## Posizione 80: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.12: a4 a6 d3 d6 Be2 e6 O-O Nge7 Nb1 O-O
  - -0.21: d3 d6 a4 e6 g3 Nge7 Bg2 Rb8 h4 h5
  - -0.24: g3 e6 Bg2 Nge7 d3 O-O a4 Rb8 O-O b6
  - -0.26: Bb5 Nd4 O-O a6 Be2 e6 d3 Ne7 Nb1 Qc7
  - -0.29: a3 Nh6 h3 f5 d3 b6 g3 O-O Bg2 Bb7
- Fascia: 23013 partite; vince il Bianco 46.4%, patta 5.4%, vince il Nero 48.2%
- Mosse più giocate: Bc4 38.0%, Bb5 36.4%, d3 6.1%, a3 5.9%, a4 5.1%
- Avversario: **Bc4** (38.0%, 8734 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:a2a4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1c4]] compare nel 38% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 66,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"} [6] {"a":"a2a4","b":"f1c4","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":37.952461652109676,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":4,"percent":66.82352941176471,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 81: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nge2 d6 d3 e6 Be3 Nge7 d4 Qb6 dxc5 dxc5
  - 0.00: d3 d6 Nge2 e6 Be3 Nge7 d4 Qb6 dxc5 dxc5
  - -0.02: a4 d6 d3 e5 Be3 Nge7 h4 h6 h5 g5
  - -0.10: Nf3 d6 d3 Nf6 O-O O-O Nd5 Nxd5 exd5 Nd4
  - -0.11: a3 d6 d3 Nf6 Nge2 O-O O-O Rb8 Nd5 Nxd5
- Fascia: 14056 partite; vince il Bianco 48.3%, patta 6.7%, vince il Nero 45.0%
- Mosse più giocate: d3 49.2%, Nge2 40.0%, f4 6.8%, Nf3 2.6%, Nh3 0.3%
- Fine della linea: copertura

## Posizione 82: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.26: Nf3 d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2 Nh5
  - -0.27: Bc4 e6 Nf3 Bb4 O-O Nge7 Be3 O-O Rc1 Ng6
  - -0.39: h3 e6 Nf3 a6 Be2 Bc5 a3 Nge7 O-O O-O
- Fascia: 66326 partite; vince il Bianco 51.0%, patta 4.9%, vince il Nero 44.1%
- Mosse più giocate: Nf3 71.1%, Bc4 25.3%, Bf4 0.9%, f4 0.8%, Bb5 0.5%
- Avversario: **Nf3** (71.1%, 47138 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 62,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 23,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e7e6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":62.259074995393405,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":3,"percent":23.7557976485816,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Bc4** (25.3%, 16800 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1c4]] si gioca nel 25,3% dei casi [[f:6]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 56,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":25.329433404698005,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [7] {"level":4,"percent":56.136466848319714,"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 83: 1. e4 c5 2. Bc4 e6 3. Nc3 a6 4. a4 Nf6

- FEN: `rnbqkb1r/1p1p1ppp/p3pn2/2p5/P1B1P3/2N5/1PPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - -0.23: d3 d5 Bb3 Nc6 Nf3 dxe4 Nxe4 Be7 O-O O-O
  - -0.26: Ba2 Nc6 d3 b6 Nf3 Bb7 O-O Bd6 Ne2 Bc7
  - -0.28: Bb3 Nc6 d3 b6 Bf4 Bb7 Nf3 Nh5 Be3 Qc7
  - -0.38: Qe2 Nc6 Nf3 Qc7 O-O b6 d3 Bb7 Re1 Ng4
  - -0.46: Nf3 d5 exd5 exd5 Ba2 Be7 d4 c4 Ne2 b5
- Fascia: 1385 partite; vince il Bianco 43.0%, patta 5.1%, vince il Nero 51.9%
- Mosse più giocate: d3 43.2%, e5 23.5%, Nf3 15.9%, f4 4.8%, d4 3.2%
- Fine della linea: copertura

## Posizione 84: 1. e4 c5 2. Bc4 e6 3. Nc3 a6 4. a3 b5

- FEN: `rnbqkbnr/3p1ppp/p3p3/1pp5/2B1P3/P1N5/1PPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.16: Ba2 Nc6 Nf3 Nf6 O-O Bb7 d3 Qc7 a4 b4
  - -0.40: Bb3 Nc6 Nf3 Nf6 d3 d5 O-O Be7 Re1 dxe4
  - -0.43: Be2 Bb7 Nf3 b4 Na4 Bxe4 d3 Bc6 axb4 cxb4
  - -0.55: Bf1 Bb7 d3 Nf6 e5 Ng8 Ne4 Nc6 f4 d6
  - -0.67: Bd3 Nc6 Nf3 Bb7 Be2 Nf6 d3 Qc7 O-O Bd6
- Fascia: 7780 partite; vince il Bianco 46.1%, patta 5.1%, vince il Nero 48.8%
- Mosse più giocate: Ba2 93.1%, Be2 4.1%, Bb3 2.4%, Na2 0.1%, Nxb5 0.1%
- Fine della linea: copertura

## Posizione 85: 1. e4 c5 2. f4 d5 3. e5 Nh6 4. Nf3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2n4n/2ppP3/5P2/5N2/PPPP2PP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.50: Bb5 Bd7 a4 e6 c3 Nf5 Bd3 Nh4 O-O Nxf3+
  - -0.59: c3 Bg4 Be2 Nf5 e6 f6 d4 cxd4 Nxd4 Bxe2
  - -0.61: Nc3 a6 d3 g6 a3 Bg4 Be2 Nf5 Ng5 Bxe2
  - -0.64: Na3 Bg4 Be2 Nf5 c3 e6 Nc2 h5 d3 Qb6
  - -0.69: Be2 Bg4 d3 e6 Na3 Qb6 c3 Nf5 Nc2 h5
- Fascia: 754 partite; vince il Bianco 37.8%, patta 5.0%, vince il Nero 57.2%
- Mosse più giocate: c3 29.8%, Bb5 26.0%, Be2 15.4%, d3 8.0%, d4 6.6%
- Fine della linea: copertura

## Posizione 86: 1. e4 c5 2. f4 d5 3. exd5 Nf6 4. c4 e6

- FEN: `rnbqkb1r/pp3ppp/4pn2/2pP4/2P2P2/8/PP1P2PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - -0.49: dxe6 Bxe6 Be2 Nc6 Nf3 g6 O-O Bg7 Nc3 O-O
  - -0.68: Nf3 exd5 cxd5 Nxd5 Bc4 Nc6 O-O Be7 Nc3 Nb6
  - -0.78: Be2 exd5 Nf3 Be7 d3 Nc6 O-O b6 Ne5 Nd4
  - -0.86: Nc3 exd5 cxd5 Nxd5 Nf3 Be7 d4 Nc6 Bc4 Nb6
- Fascia: 2167 partite; vince il Bianco 38.3%, patta 4.8%, vince il Nero 57.0%
- Mosse più giocate: dxe6 74.9%, Nc3 16.0%, Nf3 3.6%, Qe2 2.4%, d4 1.8%
- Fine della linea: copertura

## Posizione 87: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 309597 partite; vince il Bianco 47.1%, patta 5.9%, vince il Nero 47.0%
- Mosse più giocate: a6 64.6%, g6 23.6%, Nc6 6.6%, e6 2.7%, e5 1.7%
- La tua mossa: **a6** (regola: identita)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 88: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nc6 Bb5 Bd7 Bxc6 Bxc6 Bg5 e6 O-O-O Be7 Rhe1
  - +0.17: e5 Bb5+ Nc6 Qd3 h6 Be3 Be7 Bc4 O-O a3
  - +0.19: a6 Qa4+ Nc6 e5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Ne4
- Fascia: 3573 partite; vince il Bianco 49.1%, patta 5.6%, vince il Nero 45.4%
- Mosse più giocate: Nc6 59.8%, a6 20.6%, g6 9.8%, e6 3.4%, e5 3.1%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in c6 mette sotto tiro la donna in d4, che vale più del cavallo [[f:1]]. Il cavallo in c6 difende il pedone in a7, che la donna in d4 attacca [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in c6 mette sotto tiro la donna in d4, che vale più del cavallo [[f:1]]. Il cavallo in c6 difende il pedone in a7, che la donna in d4 attacca [[f:2]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:e7e5]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 59,8% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1b5]]: la trovi nel 77,1% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d4e3]] [[f:10]], che mette al sicuro la donna [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"e7e5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":59.75370836831794,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":4,"percent":77.10674157303372,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"f1b5"} [10] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [11] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"d4e3"}

## Posizione 89: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6

- FEN: `rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.23: Nc6 Be3 Nxd6 Nc3 e5 Bd3 Be7 Qe2 O-O Rd1
  - +0.39: Nxd6 Bf4 Nc6 Nc3 g6 Nb5 Bg4 Nxd6+ exd6 Be2
  - +0.52: Qxd6 Qxd6 Nxd6 Nc3 Nc6 Nd5 Kd7 Bf4 e6 Nc3
  - +0.56: a6 Qe2 Nxd6 Nc3 Nc6 Bf4 f6 O-O-O e5 Be3
  - +0.72: Bf5 Nd4 Bd7 dxe7 Bxe7 Bd3 Nf6 Nc3 Nc6 Be3
- Fascia: 900 partite; vince il Bianco 42.3%, patta 7.6%, vince il Nero 50.1%
- Mosse più giocate: Nc6 58.2%, Nxd6 26.6%, Qxd6 11.3%, Qb6 1.9%, exd6 1.1%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il tuo cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. Così il centro ha un guardiano in più [[f:2]].
  - Approfondita: Prima lo sviluppo: il cavallo in c6 guarda il centro [[f:1]][[f:2]]. L'alternativa [[l:P:e4d6]] resta poco indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:c1e3]] [[f:5]]. Da e3 il pezzo appena uscito difende il pedone in f2 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [4] {"a":"b8c6","b":"e4d6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 90: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5 dxe5 5. dxe5

- FEN: `rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-eval-archive`:
  - +0.01: Qxd1+ Kxd1 Nd5 Bb5+ Nc6 Bxc6+ bxc6 Bd2 Bf5 Re1
  - +0.86: Nd5 Bb5+ Nc6 O-O Nb4 Qe2 a6 Rd1 Qc7 Bc4
  - +1.08: Nfd7 e6 fxe6 Ng5 Nc6 Nc3 Nf6 Qxd8+ Nxd8 Be3
  - +1.53: Ng8 Qxd8+ Kxd8 Nc3 h6 Be3 e6 O-O-O+ Nd7 a4
  - +1.89: Ng4 Qxd8+ Kxd8 h3 Nh6 Nc3 e6 Bg5+ Be7 O-O-O+
- Fascia: 226 partite; vince il Bianco 41.6%, patta 8.8%, vince il Nero 49.6%
- Mosse più giocate: Qxd1+ 93.8%, Nd5 2.2%, Nfd7 2.2%, Ng4 1.3%, Ng8 0.4%
- La tua mossa: **Qxd1+** (regola: migliore)
  - Base (mossa): Il Nero prende in d1 una donna con una sua donna (l'avversario può riprendere): da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d1 una donna con una sua donna (l'avversario può riprendere): da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f6d5]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:d8d1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 93,8% delle partite [[f:6]]. Aspettati [[l:Q:e1d1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [2] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [3] {"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"} [5] {"a":"d8d1","b":"f6d5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":93.80530973451327,"pos":"rnbqkb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8d1"} [7] {"level":4,"percent":100,"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","top":true,"type":"frequenza","uci":"e1d1"} [8] {"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"}

## Posizione 91: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Bd3 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nc6 Nxc6 bxc6 b3 g6 Bb2 Bg7 Nd2 a5 O-O
  - +0.17: g6 c4 Nc6 Ne2 Bg7 O-O O-O Nbc3 a6 h3
  - +0.30: a6 c4 Nc6 Nxc6 bxc6 O-O g6 Qa4 Bd7 Nc3
  - +0.34: e6 c4 Be7 O-O Nc6 Nxc6 bxc6 Nc3 O-O Bf4
  - +0.36: Bd7 O-O Nc6 Nf3 g6 h3 h6 Nc3 Bg7 Nd5
- Fascia: 18320 partite; vince il Bianco 43.1%, patta 6.8%, vince il Nero 50.1%
- Mosse più giocate: a6 36.9%, g6 25.0%, Nc6 16.2%, e5 12.9%, e6 6.6%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in c6 mette sotto tiro il cavallo in d4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in c6 mette sotto tiro il cavallo in d4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b8c6]] si vede nel 16,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d4c6]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 43% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d4e2]] [[f:9]], che mette al sicuro il cavallo [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":16.195414847161572,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b8c6"} [8] {"level":4,"percent":42.98627385336458,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d4e2"} [10] {"kind":"mette-in-salvo","params":{"a":"e2","attaccante":"c6","con":"n","da":"d4","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d4e2"}

## Posizione 92: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.08: Bg7 Re1 O-O Bf1 e5 d4 cxd4 cxd4 exd4 Nxd4
  - +0.01: Bd7 d4 cxd4 e5 dxe5 Nxe5 Nc6 cxd4 Bg7 Nc3
  - +0.26: Qb6 Re1 Bg7 Bf1 Nc6 d4 cxd4 cxd4 Bg4 Nbd2
  - +0.26: a6 Re1 Bg7 h3 O-O Bf1 e5 d4 cxd4 cxd4
  - +0.28: Nbd7 Qc2 Qc7 d4 cxd4 Nxd4 Nc5 f3 d5 Nb5
- Fascia: 2312 partite; vince il Bianco 44.5%, patta 7.5%, vince il Nero 48.1%
- Mosse più giocate: Bg7 93.7%, Nc6 2.7%, Nxe4 2.3%, Bd7 0.4%, Bg4 0.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8d7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 93,7% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1e1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 29,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e2b5]] [[f:8]], che dà scacco al re [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c8d7","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":93.72837370242215,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":29.158356601515756,"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [8] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","type":"migliore","uci":"e2b5"} [9] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","type":"effetto","uci":"e2b5"}

## Posizione 93: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. e5 dxe5 5. Nxe5

- FEN: `rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - -0.23: Nbd7 d4 cxd4 Qxd4 e6 Nxd7 Bxd7 Nd2 Bc6 Qxd8+
  - -0.15: e6 d4 Nbd7 Nd2 Qc7 Ndf3 Bd6 Bf4 O-O Be2
  - -0.10: Nfd7 Bb5 Qc7 d4 a6 Nxd7 Nxd7 Be2 e5 dxe5
  - -0.09: Be6 d4 cxd4 Bb5+ Nbd7 Qxd4 a6 Be2 Bd5 O-O
  - 0.00: h6 Bb5+ Bd7 Nxd7 Nbxd7 Qf3 Qc7 Na3 a6 Be2
- Fascia: 10536 partite; vince il Bianco 41.0%, patta 7.7%, vince il Nero 51.2%
- Mosse più giocate: e6 33.2%, Nbd7 23.7%, a6 9.1%, Qc7 9.1%, g6 8.9%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in d7: da lì attacca il cavallo in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in d7: da lì attacca il cavallo in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Da d7 il cavallo protegge il pedone in c5, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b8d7]] si vede nel 23,7% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f1b5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 38,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d4]] [[f:9]], che difende il cavallo in e5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"d7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"n","da":"d7","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8d7"} [4] {"pos":"r1bqkb1r/pp1npppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8d7"} [6] {"a":"b8d7","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":23.709187547456338,"pos":"rnbqkb1r/pp2pppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8d7"} [8] {"level":4,"percent":38.46153846153847,"pos":"r1bqkb1r/pp1npppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1b5"} [9] {"pos":"r1bqkb1r/pp1npppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"d4","pezzo":"n","stato":"attaccato"},"pos":"r1bqkb1r/pp1npppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 94: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O

- FEN: `r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.17: Ngf6 Qe2 a6 c3 e6 d4 Be7 e5 dxe5 dxe5
  - +0.17: e6 Qe2 Be7 d4 cxd4 Nxd4 a6 c4 Rc8 Nc3
  - +0.24: a6 c4 e6 b3 Ngf6 Qe2 Ne5 Bb2 Nxf3+ Qxf3
  - +0.27: Rc8 c3 Ngf6 Qe2 e6 d4 cxd4 cxd4 Be7 Nc3
  - +0.30: g6 c3 Ngf6 Qe2 Bh6 d4 Bxc1 Rxc1 O-O e5
- Fascia: 9724 partite; vince il Bianco 51.1%, patta 7.7%, vince il Nero 41.1%
- Mosse più giocate: Ngf6 61.8%, g6 19.5%, e6 8.6%, e5 7.4%, Qc7 0.9%
- La tua mossa: **Ngf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 61,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1e1]], che compare nel 51,9% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d1e2]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":61.785273549979436,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":51.88946229399034,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [9] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d1e2"}

## Posizione 95: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4 5. Nxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.24: Nf6 h3 e5 Nde2 h5 g3 b5 Nd5 Nbd7 Bg5
  - +0.28: Nc6 h3 Nf6 g4 g6 Be3 Nxd4 Bxd4 e5 Be3
  - +0.35: e6 g4 b5 a3 Bb7 Be3 Ne7 h4 Nbc6 f4
  - +0.48: e5 Nf5 Be6 Ne3 Nf6 g3 g6 Bg2 Bg7 O-O
  - +0.58: g6 Be3 Bg7 Qd2 Nf6 f3 h5 h3 b6 Bc4
- Fascia: 15760 partite; vince il Bianco 49.5%, patta 5.7%, vince il Nero 44.7%
- Mosse più giocate: Nf6 43.4%, e6 20.6%, e5 10.1%, Nc6 8.8%, g6 8.5%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 35,6% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 20,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c1e3]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.59879419018909,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":20.796067049694962,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [10] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 96: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d6 Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7
  - +0.18: e6 Nf3 d6 Bc4 Be7 O-O O-O Qe2 a6 Nc3
  - +0.26: Nc6 Nc3 e6 Nf3 d6 Bd3 dxe5 dxe5 Nxc3 bxc3
- Fascia: 32908 partite; vince il Bianco 43.3%, patta 7.1%, vince il Nero 49.6%
- Mosse più giocate: d6 47.3%, Nc6 28.8%, e6 21.6%, g6 1.3%, b6 0.4%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 35,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:g1f3]], compare nel 35,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":35.732488995289216,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":3,"percent":35.66839378238342,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 97: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nc3
  - 0.00: Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nc3
  - +0.16: e6 cxd4 d6 Bc4 Be7 O-O O-O Re1 Nc6 exd6
- Fascia: 7836 partite; vince il Bianco 48.8%, patta 7.9%, vince il Nero 43.3%
- Mosse più giocate: Nc6 45.4%, d6 24.9%, e6 23.3%, dxc3 4.0%, g6 1.2%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Il pedone in d6 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in d6 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:d7d6]] si vede nel 24,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c3d4]], che compare nel 61% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e5d6]] [[f:8]], che prende il pedone in d6 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":24.897907095456866,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":4,"percent":60.98020735155514,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5d6"} [9] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5d6"}

## Posizione 98: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.24: e6 Bb3 Nge7 O-O O-O d3 b6 Ne2 a5 c3
  - 0.00: d6 O-O e6 d4 cxd4 Nb5 a6 Nbxd4 Nxd4 Nxd4
  - 0.00: a6 d3 e6 Be3 b5 Bb3 d6 O-O Nge7 a3
  - +0.18: Na5 Be2 Nc6 O-O d6 Qe1 e6 e5 Nge7 d4
  - +0.26: Nd4 O-O e6 e5 Nxf3+ Qxf3 d5 exd6 Qxd6 d3
- Fascia: 10625 partite; vince il Bianco 44.3%, patta 4.8%, vince il Nero 50.9%
- Mosse più giocate: e6 66.8%, d6 19.3%, Nf6 6.1%, a6 4.4%, Nh6 1.2%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio alla donna in d8 [[f:2]]. Ora il cavallo in c3 non ha più libera la casa d5, controllata dal pedone in e6 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 66,8% delle partite [[f:7]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 40,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"d7d6","distacco":"piccolo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":66.82352941176471,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"level":4,"percent":40.27504911591356,"pos":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 99: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.17: e6 Be2 Nf6 O-O Qc7 Nb5 Qb8 e5 Nd5 Bc4
  - -0.09: d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2 Nh5 Be3
  - 0.00: h6 Bc4 d6 O-O Bd7 Bf4 e5 Qb3 Na5 Bxf7+
- Fascia: 61209 partite; vince il Bianco 51.8%, patta 4.9%, vince il Nero 43.3%
- Mosse più giocate: e6 33.1%, d6 29.5%, g6 16.7%, e5 10.0%, a6 6.1%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:e7e6]] compare nel 23,7% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 59,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1e2]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":23.69539424010355,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":3,"percent":59.687346134908914,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 100: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.27: e6 Nf3 Bb4 O-O Nge7 Re1 O-O a3 Bxc3 bxc3
  - -0.21: a6 Nf3 d6 O-O Nf6 Bf4 e6 Qe2 Nh5 Be3
  - -0.12: Nf6 Nf3 e6 Qe2 d6 O-O a6 Rd1 Qc7 Bf4
  - -0.12: d6 Nf3 a6 Bf4 e6 O-O Be7 Qe2 e5 Be3
  - 0.00: h6 Nf3 a6 O-O e6 Bf4 d6 Qe2 Nge7 Rfd1
- Fascia: 17616 partite; vince il Bianco 49.5%, patta 5.0%, vince il Nero 45.5%
- Mosse più giocate: e6 56.1%, d6 15.7%, g6 10.5%, Nf6 8.6%, a6 4.7%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 56,1% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'87,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":56.136466848319714,"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"level":4,"percent":87.81729804799012,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 101: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 207417 partite; vince il Bianco 47.4%, patta 5.8%, vince il Nero 46.8%
- Mosse più giocate: Bg5 20.0%, Be3 19.4%, Be2 13.7%, Bc4 13.4%, f3 9.4%
- Avversario: **Bg5** (20.0%, 41568 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 20% delle partite [[f:7]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 70,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"openingId":"ab24ebbd12","pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":20.04078739929707,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":4,"percent":70.62190370833534,"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **Be3** (19.4%, 40143 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c1e3]] compare nel 19,4% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e5]]: la trovi nel 53% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"openingId":"aa8479a2db","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":19.353765602626595,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":53.00695148801425,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Be2** (13.7%, 28466 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Opocensky Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c1e3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1e2]] si gioca nel 13,7% dei casi [[f:7]]. Aspettati [[l:Q:e7e5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 53,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"openingId":"cd0df5d2ca","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":13.72404383440123,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1e2"} [8] {"level":4,"percent":53.83544964341625,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e5"}
- Avversario: **Bc4** (13.4%, 27718 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Lipnitsky Attack» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:f1c4]] si vede nel 13,4% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 69,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"612f5c80d3","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"f1c4","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":13.363417656219115,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [9] {"level":4,"percent":69.18856583729382,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [10] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **f3** (9.4%, 19509 partite, solida)
  - Base (mossa): Il pedone in f3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in f3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:c1e3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:f2f3]] si vede nel 9,4% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e5]], compare nel 54% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [4] {"a":"c1e3","b":"f2f3","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":9.405689986838109,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f2f3"} [6] {"level":4,"percent":54.015407079200436,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [7] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"}
- Avversario: **Bd3** (9.4%, 19479 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Yates Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:c1e3]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:f1d3]] si vede nel 9,4% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e5]]: la trovi nel 46,4% delle partite [[f:9]]. L'analisi risponde con [[l:Q:g7g6]] [[f:10]], che lasciando g7 apre la strada all'alfiere in f8 [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"openingId":"870dd059de","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"f1d3","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":9.391226370066098,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1d3"} [9] {"level":4,"percent":46.448955283140606,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [10] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"g7g6"} [11] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 102: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.02: Qe3 g6 Be2 Bg7 O-O Bg4 Rd1 Nd7 Nd5 O-O
  - 0.00: Bb5 Bd7 Qd3 g6 Bg5 Bg7 Nd5 Nxd5 exd5 Nb4
  - 0.00: Qd3 g6 Nd5 Bg7 Nxf6+ Bxf6 c3 Qa5 Be2 O-O
- Fascia: 2136 partite; vince il Bianco 49.8%, patta 5.7%, vince il Nero 44.5%
- Mosse più giocate: Bb5 77.1%, Qd1 8.9%, Qd3 4.8%, Qa4 3.7%, Qe3 3.7%
- Avversario: **Bb5** (77.1%, 1647 partite, solida)
  - Base (mossa): L'alfiere esce in b5 e da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b5 e da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:d4e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1b5]] compare nel 77,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c8d7]], compare nell'80% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [6] {"a":"d4e3","b":"f1b5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":77.10674157303372,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"f1b5"} [8] {"level":4,"percent":80.03246753246754,"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [9] {"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"c8d7"}

## Posizione 103: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6

- FEN: `r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.20: Be3 Qxd6 Nbd2 Nf6 Nc4 Qxd1+ Rxd1 e6 Nd6+ Bxd6
  - +0.15: dxe7 Qxd1+ Kxd1 Bxe7 Be3 O-O a3 Rd8+ Kc1 Be6
  - 0.00: c3 Nxd6 Na3 e5 Be3 f6 Qc2 Be6 O-O-O Qa5
  - 0.00: a4 Qxd6 Qxd6 Nxd6 Na3 e5 Be3 f6 Nb5 Nxb5
  - 0.00: Nbd2 Nxd6 Nc4 e5 Be3 Be6 Nxd6+ Bxd6 Ng5 Bd5
- Fascia: 546 partite; vince il Bianco 38.8%, patta 7.0%, vince il Nero 54.2%
- Mosse più giocate: Bd3 43.4%, Bb5 18.3%, dxe7 16.1%, Bf4 4.9%, Be3 3.3%
- Avversario: **Bd3** (43.4%, 237 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d3 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:c1e3]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1d3]] compare nel 43,4% delle partite [[f:7]]. Aspettati [[l:Q:e4d6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 96,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"attacca","params":{"casa":"e4","con":"b","da":"d3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1d3","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":43.40659340659341,"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":96.20253164556962,"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e4d6"} [9] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e4d6"}
- Avversario: **Bb5** (18.3%, 100 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in b5: da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in b5: da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1b5]] si gioca nel 18,3% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e4d6]], compare nel 46,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1b5","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":18.315018315018314,"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"level":4,"percent":46.666666666666664,"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e4d6"} [9] {"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e4d6"}
- Avversario: **dxe7** (16.1%, 88 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in e7, e tu puoi riprenderlo [[f:1]]. La tua risposta è lo scambio [[l:Q:d8d1]] [[f:2]].
  - Approfondita: Il pedone bianco prosegue la corsa e prende il pedone in e7 [[f:1]]. Lasciando d6, apre la strada alla donna bianca in d1 [[f:3]]. La tua mossa è [[l:Q:d8d1]], che dà scacco al re [[f:6]]. Appena sopra, per l'analisi, c'era [[l:P:c1e3]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d6e7"} [2] {"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d6e7"} [4] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [5] {"a":"c1e3","b":"d6e7","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"}

## Posizione 104: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5 dxe5 5. dxe5 Qxd1+

- FEN: `rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.03: Kxd1 Nd5 Bc4 e6 Bb5+ Bd7 Bxd7+ Nxd7 a4 Nb8
- Fascia: 212 partite; vince il Bianco 39.6%, patta 9.0%, vince il Nero 51.4%
- Mosse più giocate: Kxd1 100.0%
- Avversario: **Kxd1** (100.0%, 212 partite, solida)
  - Base (mossa): Con la presa della donna in d1 il materiale dei due colori torna uguale [[f:1]]. Così il re risponde anche allo scacco [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con la presa della donna in d1 il materiale dei due colori torna uguale [[f:1]]. Così il re risponde anche allo scacco [[f:2]]. Spostando il re, il Bianco rinuncia all'arrocco [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi in questa posizione [[f:5]]. [[l:P:e1d1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 100% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f6g4]]: la trovi nel 47,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f6d5]] [[f:8]], che mette al sicuro il cavallo [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"uguale","pezzo":"k","preso":"q","riprende":"no"},"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [2] {"kind":"para-scacco","params":{"a":"d1","modo":"re-prende","pezzo":"k"},"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [3] {"kind":"perde-arrocco","params":{"lato":"entrambi","pezzo":"k"},"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [4] {"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"} [6] {"level":4,"percent":100,"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R w KQkq -","top":true,"type":"frequenza","uci":"e1d1"} [7] {"level":4,"percent":47.88732394366197,"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","top":true,"type":"frequenza","uci":"f6g4"} [8] {"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","type":"migliore","uci":"f6d5"} [9] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f6d5"}

## Posizione 105: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Bd3 cxd4 5. Nxd4 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/8/3NP3/3B4/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-cloud-eval`:
  - 0.00: Ne2 d5 exd5 Qxd5 O-O g6 Nbc3 Qa5 Bb5 Bg7
  - 0.00: Nxc6 bxc6 O-O g6 Nc3 Bg7 h3 O-O Rb1 Nd7
  - 0.00: c3 g6 h3 Bg7 O-O O-O Re1 Qc7 Nb5 Qd8
  - 0.00: Be3 g6 h3 Bg7 Nc3 O-O O-O d5 exd5 Nb4
  - 0.00: Nf3 g6 O-O Bg7 h3 O-O Re1 d5 exd5 Nxd5
- Fascia: 2987 partite; vince il Bianco 40.8%, patta 7.0%, vince il Nero 52.2%
- Mosse più giocate: Nxc6 43.0%, c3 24.8%, Be3 13.1%, Nb3 5.8%, Nf3 5.6%
- Fine della linea: copertura

## Posizione 106: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O Bg7

- FEN: `rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Bb5+ Nc6 d4 O-O d5 a6 Be2 Na5 b4 cxb4
  - -0.04: Qc2 Qc7 a4 O-O Na3 e5 Re1 Nc6 d4 exd4
  - -0.06: Re1 O-O Bf1 e5 d4 cxd4 cxd4 exd4 Nxd4 Nc6
  - -0.14: d3 O-O a3 b6 Re1 Nbd7 a4 a6 Bg5 h6
  - -0.17: a3 O-O d3 b6 Re1 Nbd7 a4 a6 Bg5 h6
- Fascia: 2507 partite; vince il Bianco 44.0%, patta 7.3%, vince il Nero 48.7%
- Mosse più giocate: Re1 29.2%, h3 23.2%, d3 13.2%, e5 11.0%, d4 8.5%
- Fine della linea: copertura

## Posizione 107: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. e5 dxe5 5. Nxe5 Nbd7

- FEN: `r1bqkb1r/pp1npppp/5n2/2p1N3/8/2P5/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - -0.13: d4 cxd4 Qxd4 e6 Nxd7 Bxd7 Nd2 Be7 Nf3 O-O
  - -0.25: Nf3 e6 a4 Be7 a5 O-O d3 Rb8 Be2 Qc7
  - -0.32: Nxd7 Bxd7 a4 Qc7 Bb5 g6 O-O Bg7 Re1 O-O
  - -0.40: f4 Nd5 Bc4 e6 O-O Bd6 d4 O-O Qe2 Qb6
  - -0.48: Nc4 b5 Ne3 Rb8 Be2 e6 O-O Bd6 a4 Qc7
- Fascia: 2496 partite; vince il Bianco 35.7%, patta 8.3%, vince il Nero 56.0%
- Mosse più giocate: Bb5 38.5%, Nf3 22.0%, Nxd7 15.7%, d4 11.8%, f4 5.3%
- Fine della linea: copertura

## Posizione 108: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6

- FEN: `r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - +0.22: Qe2 Rc8 c3 e6 Rd1 Be7 d4 O-O e5 Ne8
  - +0.18: d3 g6 c4 Bg7 Nc3 O-O h3 a6 Be3 Qa5
  - +0.17: Re1 a6 c3 e6 d4 Be7 d5 exd5 exd5 O-O
  - 0.00: Nc3 e6 d3 Be7 a4 Rc8 Ne1 Nb8 f4 Nc6
  - -0.05: Qe1 e6 b3 Be7 Bb2 O-O c4 a6 d3 b5
- Fascia: 6007 partite; vince il Bianco 50.3%, patta 7.7%, vince il Nero 42.1%
- Mosse più giocate: Re1 51.9%, d3 17.0%, Qe2 16.1%, Nc3 11.8%, d4 1.7%
- Avversario: **Re1** (51.9%, 3117 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa della torre in e1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa della torre in e1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:d1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:f1e1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:g7g6]], che compare nel 43,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"f1e1","distacco":"minimo","pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":51.88946229399034,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":43.15992292870906,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"a7a6"}

## Posizione 109: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4 5. Nxd4 Nf6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 207417 partite; vince il Bianco 47.4%, patta 5.8%, vince il Nero 46.8%
- Mosse più giocate: Bg5 20.0%, Be3 19.4%, Be2 13.7%, Bc4 13.4%, f3 9.4%
- Fine della linea: copertura

## Posizione 110: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7
  - 0.00: Bc4 Nb6 Bb3 dxe5 Qh5 e6 dxe5 Qd3 Nc3 Nc6
  - -0.09: exd6 Nc6 Nc3 Qxd6 Nf3 Bg4 Be2 e6 h3 Bh5
- Fascia: 15710 partite; vince il Bianco 41.6%, patta 7.1%, vince il Nero 51.2%
- Mosse più giocate: Nf3 39.6%, exd6 17.6%, Bc4 17.4%, f4 13.5%, Nc3 6.6%
- Avversario: **Nf3** (39.6%, 6215 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3: da lì difende il pedone in e5, che il pedone in d6 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3: da lì difende il pedone in e5, che il pedone in d6 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f1c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 39,6% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 68,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"difende","params":{"attaccante":"d6","casa":"e5","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":39.56078930617441,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":4,"percent":68.71782299583231,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 111: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 d6

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-cloud-eval`:
  - 0.00: exd6 e6 Nxd4 Bxd6 g3 Nc6 Bg2 Nxd4 Qxd4 O-O
  - 0.00: Bb5+ Bd7 Bc4 Nb6 Bxf7+ Kxf7 e6+ Kxe6 Ng5+ Kf6
  - 0.00: Qxd4 e6 Nbd2 Nc6 Qe4 dxe5 Nxe5 Be7 Nxc6 bxc6
  - 0.00: cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nc3 Nxe5
  - -0.04: Bc4 Nb6 Bb3 Nc6 exd6 Qxd6 Nxd4 Nxd4 cxd4 Be6
- Fascia: 3183 partite; vince il Bianco 45.9%, patta 7.7%, vince il Nero 46.5%
- Mosse più giocate: cxd4 61.0%, exd6 15.9%, Bc4 15.1%, Qxd4 5.4%, Bb5+ 1.5%
- Fine della linea: copertura

## Posizione 112: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4 e6

- FEN: `r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.29: O-O Nge7 Bb3 O-O d3 b6 Ne2 a5 c3 Ba6
  - -0.30: Bb3 Nge7 O-O O-O d3 b6 Ne2 a5 a4 d5
  - -0.32: d3 Nge7 Bb3 O-O O-O b6 Ne2 a5 a4 d5
- Fascia: 8144 partite; vince il Bianco 41.5%, patta 5.0%, vince il Nero 53.6%
- Mosse più giocate: O-O 40.3%, d3 31.4%, f5 9.9%, e5 7.2%, a3 5.5%
- Fine della linea: copertura

## Posizione 113: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.09: Be2 Nf6 O-O d5 exd5 exd5 Qb3 Bb4 Rd1 Bxc3
  - -0.22: Bc4 Bb4 O-O Nge7 a3 Bxc3 bxc3 d5 exd5 exd5
  - -0.25: Bf4 Bb4 Qc2 Nge7 a3 Ba5 Be2 a6 O-O Bc7
  - -0.30: Bd3 d6 O-O Be7 Qe2 Nf6 Rd1 Bd7 Bf4 e5
  - -0.37: h3 Be7 Bb5 a6 Bxc6 bxc6 Qd4 Nf6 e5 Nd5
- Fascia: 29987 partite; vince il Bianco 48.6%, patta 5.0%, vince il Nero 46.4%
- Mosse più giocate: Bc4 77.2%, Be2 6.5%, Bf4 5.2%, Bd3 3.8%, Bb5 3.1%
- Avversario: **Bc4** (77.2%, 23145 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:f1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:f1c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 77,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8b4]], compare nel 29,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":77.18344616000266,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 114: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - -0.26: Nf3 Bb4 Qe2 Nge7 O-O Ng6 Rd1 O-O Bg5 Be7
  - -0.36: Qe2 Bc5 Nf3 Nge7 O-O O-O Rd1 a6 Bb3 Ng6
  - -0.47: a3 Nf6 Qe2 Bc5 Nf3 d6 b4 Bb6 Bb2 a6
- Fascia: 12961 partite; vince il Bianco 48.0%, patta 5.1%, vince il Nero 46.8%
- Mosse più giocate: Nf3 87.8%, a3 3.0%, f4 2.8%, Bf4 2.8%, Nge2 1.2%
- Avversario: **Nf3** (87.8%, 11382 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nell'87,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8b4]], compare nel 29,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1e2","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":87.81729804799012,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 115: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.02: e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6
  - +0.25: Nbd7 Qd2 e6 f3 h6 Be3 b5 a3 Bb7 O-O-O
  - +0.39: Nc6 Qd2 e6 O-O-O Be7 f4 Qc7 Kb1 Nxd4 Qxd4
- Fascia: 41582 partite; vince il Bianco 48.7%, patta 5.1%, vince il Nero 46.2%
- Mosse più giocate: e6 70.6%, Nbd7 12.6%, e5 10.8%, Nc6 1.4%, g6 1.3%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8d7]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 70,6% delle partite [[f:6]]. Aspettati [[l:Q:f2f4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 52,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"e4a267ace4","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"b8d7","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":70.62190370833534,"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":52.33703974965044,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f4"}

## Posizione 116: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.35: e6 Be2 Be7 Qd2 O-O g4 d5 e5 Ne4 Nxe4
  - +0.36: e5 Nb3 Be6 f3 Nbd7 g4 Be7 Qd2 b5 O-O-O
  - +0.39: Ng4 Bc1 Nf6 f3 e6 Be3 h5 Bd3 Be7 O-O
  - +0.39: Nc6 h3 e5 Nb3 Be6 Qf3 Rc8 O-O-O Na5 Nd5
  - +0.48: Qc7 Qd2 e5 Nb3 Be6 f3 h5 O-O-O Nbd7 Kb1
- Fascia: 40423 partite; vince il Bianco 48.8%, patta 5.7%, vince il Nero 45.4%
- Mosse più giocate: e5 53.0%, e6 22.3%, Ng4 6.2%, g6 5.8%, b5 4.8%
- La tua mossa: **Ng4** (regola: identita)
  - Base (mossa): Il cavallo in g4 tiene d'occhio la casa e5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack, Anti-English» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo in g4 tiene d'occhio la casa e5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack, Anti-English» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f6g4]] si vede nel 6,2% delle partite [[f:6]]. Aspettati [[l:Q:e3g5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 34,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"g4","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f6g4"} [2] {"openingId":"5dba44b5f4","pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"f6g4","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":6.201914751502857,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"frequenza","uci":"f6g4"} [7] {"level":4,"percent":34.53322784810127,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e3g5"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"e3g5"}

## Posizione 117: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: e5 Nb3 Be7 Be3 Be6 O-O O-O Nd5 Nbd7 Qd3
  - +0.25: Nc6 Be3 e5 Nb3 Be6 O-O Rc8 Qd2 Na5 Nxa5
  - +0.28: h6 Be3 e5 Nb3 Be7 Nd2 b5 a4 b4 Nd5
  - +0.33: e6 Be3 Qc7 a4 Nc6 O-O Be7 f4 O-O Kh1
  - +0.46: Nbd7 Be3 Nc5 Bf3 e5 Nb3 Be6 g4 Nfd7 Nxc5
- Fascia: 28745 partite; vince il Bianco 46.5%, patta 6.7%, vince il Nero 46.8%
- Mosse più giocate: e5 53.8%, e6 25.5%, g6 7.9%, b5 4.8%, Nc6 4.3%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Scheveningen Variation, Classical Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Scheveningen Variation, Classical Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:e7e5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e6]] si gioca nel 25,5% dei casi [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e1g1]]: la trovi nel 46,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f2f4]] [[f:8]], che controlla la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"9c0fc79bd5","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e5"} [5] {"a":"e7e5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":25.454861715080884,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":46.57719634600203,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"migliore","uci":"f2f4"} [9] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"effetto","uci":"f2f4"}

## Posizione 118: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.03: e6 O-O Be7 a4 O-O Be3 Nc6 h3 Bd7 Bd3
  - +0.29: g6 Be3 Bg7 f3 b5 Bb3 Nbd7 Qd2 h5 Bg5
  - +0.34: Qc7 Bb3 e6 g4 b5 g5 Nfd7 a3 Nc5 Ba2
  - +0.34: b5 Bd5 Ra7 Nc6 Nxc6 Bxc6+ Bd7 Qd4 Qb8 Bxd7+
  - +0.39: Bd7 Be3 e6 f4 d5 exd5 exd5 Bxd5 Nxd5 Nxd5
- Fascia: 28616 partite; vince il Bianco 46.4%, patta 5.5%, vince il Nero 48.1%
- Mosse più giocate: e6 69.2%, b5 9.0%, e5 8.8%, g6 4.1%, Qc7 3.7%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:g7g6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 33,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":69.18856583729382,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":33.448908831327756,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 119: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.14: e5 Nb3 Be6 Be3 h5 Qd2 Nbd7 O-O-O Be7 a3
  - +0.30: e6 Be3 h5 Bd3 Be7 O-O Qc7 a4 b6 f4
  - +0.38: Qc7 g4 e5 Nb3 Be6 Be3 h6 Qd2 Nbd7 O-O-O
- Fascia: 19861 partite; vince il Bianco 50.2%, patta 5.4%, vince il Nero 44.5%
- Mosse più giocate: e5 54.0%, e6 22.8%, g6 6.9%, b5 5.3%, Nc6 5.1%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Il pedone in e5 controlla la casa f4: se l'alfiere in c1 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e5]] compare nel 54% delle partite [[f:7]]. Aspettati [[l:Q:d4b3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 91,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":54.015407079200436,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [8] {"level":4,"percent":91.25570989092942,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4b3"}

## Posizione 120: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bd3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.06: g6 f3 Nc6 Nxc6 bxc6 b3 Bg7 Bb2 O-O Qd2
  - +0.08: e5 Nde2 Nc6 O-O Be6 Kh1 Be7 f4 exf4 Nxf4
  - +0.17: Qc7 O-O e5 Nde2 Be6 f4 Nbd7 Kh1 Be7 a4
  - +0.19: Nbd7 a4 g6 a5 Bg7 O-O Ne5 Be2 O-O Be3
  - +0.25: e6 f4 Nbd7 a4 Nc5 Be3 Be7 O-O O-O Kh1
- Fascia: 20149 partite; vince il Bianco 43.4%, patta 6.1%, vince il Nero 50.5%
- Mosse più giocate: e5 46.4%, e6 24.8%, g6 10.9%, Nc6 8.1%, b5 5.0%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e7e5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g7g6]] si gioca nel 10,9% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e1g1]]: la trovi nel 57,1% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f2f3]] [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/1p2pp1p/p2p1np1/8/3NP3/2NB4/PPP2PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"e7e5","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":10.928582063625987,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":57.07360070515646,"pos":"rnbqkb1r/1p2pp1p/p2p1np1/8/3NP3/2NB4/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkb1r/1p2pp1p/p2p1np1/8/3NP3/2NB4/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"f2f3"}

## Posizione 121: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5

- FEN: `r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.08: Bd7 Bxc6 Bxc6 Bg5 e6 O-O-O Be7 Rhe1 O-O e5
  - +0.31: Nd7 Qe3 e6 O-O Be7 Qf4 O-O Qg3 Kh8 Rd1
  - +0.32: e6 e5 dxe5 Qxd8+ Kxd8 Bg5 h6 Bh4 Bd7 Bxc6
  - +0.36: e5 Qd3 h6 Bc4 Na5 Bd5 Be7 b4 Nc6 a3
  - +0.45: g6 e5 dxe5 Bxc6+ bxc6 Qxd8+ Kxd8 Nxe5 Ke8 Bd2
- Fascia: 1848 partite; vince il Bianco 52.1%, patta 6.2%, vince il Nero 41.7%
- Mosse più giocate: Bd7 80.0%, a6 7.3%, e5 5.4%, g6 2.8%, e6 1.7%
- La tua mossa: **Bd7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in d7: da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in d7: da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f6d7]], resta poco indietro [[f:5]][[f:6]]. [[l:P:c8d7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'80% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b5c6]]: la trovi nel 90,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d4d3]] [[f:9]], che mette al sicuro la donna [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"c8d7"} [2] {"kind":"difende","params":{"attaccante":"b5","casa":"c6","chi":"b","con":"b","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"c8d7"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"c8d7"} [4] {"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"c8d7"} [6] {"a":"c8d7","b":"f6d7","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":80.03246753246754,"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [8] {"level":4,"percent":90.77733860342556,"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [9] {"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4d3"} [10] {"kind":"mette-in-salvo","params":{"a":"d3","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"d4d3"}

## Posizione 122: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3

- FEN: `r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.04: Nxd6 O-O g6 c3 Bg7 Na3 O-O Re1 Be6 Bc2
  - +0.37: Qa5+ Bd2 Nxd2 Nbxd2 exd6 O-O Be7 Nc4 Qc5 c3
  - +0.61: Nf6 dxe7 Bxe7 O-O O-O h3 Nb4 Be2 Qc7 c3
  - +0.68: Nc5 Be2 Qxd6 Qxd6 exd6 Be3 Bf5 Na3 a6 O-O-O
  - +0.90: Bf5 dxe7 Bxe7 O-O Qd7 Qe2 Nf6 Rd1 O-O Be3
- Fascia: 237 partite; vince il Bianco 38.8%, patta 9.3%, vince il Nero 51.9%
- Mosse più giocate: Nxd6 96.2%, Nc5 3.0%, Bf5 0.8%
- La tua mossa: **Nxd6** (regola: migliore)
  - Base (mossa): Il Nero prende in d6 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo controlla la casa e4 al centro [[f:1]][[f:2]]. Così il cavallo si toglie dall'attacco dell'alfiere in d3 e in d6 è al sicuro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d6 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo controlla la casa e4 al centro [[f:1]][[f:2]]. Così il cavallo si toglie dall'attacco dell'alfiere in d3 e in d6 è al sicuro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e4d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 96,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 74,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b1a3]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [3] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"d3","con":"b","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [4] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e4d6"} [6] {"a":"e4d6","b":"d8a5","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":96.20253164556962,"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e4d6"} [8] {"level":4,"percent":74.42748091603053,"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1a3"} [10] {"kind":"sviluppa","params":{"a":"a3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1a3"}

## Posizione 123: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bb5

- FEN: `r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.09: Nxd6 Bxc6+ bxc6 O-O f6 Nd4 e5 Nxc6 Qc7 Nb4
  - +0.07: Qa5+ Nbd2 Nxd6 Bxc6+ bxc6 O-O f6 Re1 e5 b4
  - +0.14: Qxd6 Qe2 a6 Qxe4 axb5 Nc3 Qb4 Qd3 g6 a3
  - +0.51: Bd7 dxe7 Bxe7 O-O O-O Re1 a6 Ba4 b5 Bb3
  - +0.52: e6 O-O Bxd6 Qd4 Nf6 Rd1 Be7 Qxd8+ Bxd8 Ne5
- Fascia: 120 partite; vince il Bianco 40.0%, patta 1.7%, vince il Nero 58.3%
- Mosse più giocate: Nxd6 46.7%, Qa5+ 45.0%, Qxd6 5.0%, exd6 1.7%, Bd7 0.8%
- La tua mossa: **Nxd6** (regola: migliore)
  - Base (mossa): Il Nero prende in d6 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d6 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in d6 tiene d'occhio la casa e4 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e4d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 46,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:b5c6]], che compare nel 73,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b5a4]] [[f:9]], che mette al sicuro l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [4] {"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e4d6"} [6] {"a":"e4d6","b":"d8a5","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":46.666666666666664,"pos":"r1bqkb1r/pp2pppp/2nP4/1B6/4n3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e4d6"} [8] {"level":4,"percent":73.68421052631578,"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [9] {"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5a4"} [10] {"kind":"mette-in-salvo","params":{"a":"a4","attaccante":"d6","con":"n","da":"b5","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5a4"}

## Posizione 124: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7

- FEN: `r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.10: Qxd1+ Kxd1 Bxe7 Be3 O-O a3 Rd8+ Kc1 Bg4 Bd3
  - +0.89: Bxe7 Qxd8+ Bxd8 Nbd2 Bf5 Nxe4 Bxe4 c3 Bd5 Be2
  - +0.91: Qxe7 Be2 Qf6 O-O Be7 Nbd2 Nxd2 Qxd2 O-O c3
- Fascia: 88 partite; vince il Bianco 36.4%, patta 5.7%, vince il Nero 58.0%
- Mosse più giocate: Qxd1+ 96.6%, Bxe7 2.3%, Qxe7 1.1%
- La tua mossa: **Qxd1+** (regola: migliore)
  - Base (mossa): La tua donna prende la donna in d1 con scacco [[f:1]][[f:2]]. Il Bianco può riprendere [[f:1]].
  - Approfondita: Scambio di donne, e con lo scacco [[f:1]][[f:2]]. L'analisi preferisce il cambio a [[l:P:f8e7]], che resta più indietro [[f:3]][[f:4]]. Le donne escono di scena insieme [[f:1]]. Il Bianco ha la mossa di re [[l:Q:e1d1]] per rispondere [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [2] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [3] {"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"} [4] {"a":"d8d1","b":"f8e7","distacco":"sensibile","pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"}

## Posizione 125: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5 dxe5 5. dxe5 Qxd1+ 6. Kxd1

- FEN: `rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.17: Nd5 Bb5+ Nc6 Bxc6+ bxc6 Bd2 h5 Kc1 Bg4 Ng5
  - 0.00: Ng4 Bb5+ Bd7 Bxd7+ Nxd7 e6 fxe6 Ke2 Rc8 a4
  - +0.31: Nfd7 a4 Nc6 Bb5 h6 Bxc6 bxc6 h4 g6 Re1
  - +0.53: Ng8 Be3 e6 Nbd2 Nd7 Nc4 Nb6 Nxb6 axb6 Bb5+
  - +0.55: Ne4 Be3 h6 Bd3 Bf5 Ne1 Bh7 Bb5+ Nc6 Bxc6+
- Fascia: 213 partite; vince il Bianco 39.4%, patta 8.9%, vince il Nero 51.6%
- Mosse più giocate: Ng4 47.9%, Ne4 24.9%, Nd5 20.7%, Nfd7 6.6%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6g4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f6d5]] si vede nel 20,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f1b5]] [[f:7]], che dà scacco al re [[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f6d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnb1kb1r/pp2pppp/8/2pnP3/8/5N2/PPP2PPP/RNBK1B1R w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"f6g4","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":20.657276995305164,"pos":"rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBK1B1R b kq -","type":"frequenza","uci":"f6d5"} [7] {"pos":"rnb1kb1r/pp2pppp/8/2pnP3/8/5N2/PPP2PPP/RNBK1B1R w kq -","type":"migliore","uci":"f1b5"} [8] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnb1kb1r/pp2pppp/8/2pnP3/8/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"f1b5"}

## Posizione 126: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Re1

- FEN: `r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.15: a6 d4 cxd4 Nxd4 g6 c4 Bg7 b3 O-O Nc3
  - +0.21: Rc8 c3 e6 d4 Be7 d5 exd5 exd5 c4 Qe2
  - +0.23: e6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc3 a6 b3
  - +0.28: g6 c3 Bg7 d4 O-O Qe2 e6 Bf4 Qb6 a4
  - +0.29: h6 c3 e6 d4 cxd4 cxd4 Be7 Nc3 O-O h3
- Fascia: 3114 partite; vince il Bianco 51.4%, patta 7.4%, vince il Nero 41.2%
- Mosse più giocate: g6 43.2%, e6 28.6%, e5 17.2%, Qc7 9.3%, a6 0.5%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a8c8]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:a7a6]] si gioca nello 0,5% dei casi [[f:4]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:5]].
  - Fatti: [1] {"pos":"r2qkb1r/1p1npppp/p2p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"a7a6"} [3] {"a":"a7a6","b":"a8c8","distacco":"minimo","pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":0.5138086062941554,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"frequenza","uci":"a7a6"} [5] {"pos":"r2qkb1r/1p1npppp/p2p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"a2a4"}

## Posizione 127: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3
  - +0.03: dxe5 Nxe5 Nc6 Bc4 e6 O-O Be7 Nxc6 bxc6 Nc3
  - +0.16: e6 Bc4 Be7 O-O O-O Qe2 a6 Nc3 dxe5 Nxe5
  - +0.32: Be6 Bb5+ Nc6 O-O g6 Ng5 Bg7 Nxe6 fxe6 Nd2
  - +0.36: a6 Bc4 e6 O-O Be7 Nc3 Nxc3 bxc3 Nd7 exd6
- Fascia: 8158 partite; vince il Bianco 44.0%, patta 7.6%, vince il Nero 48.4%
- Mosse più giocate: Nc6 68.7%, dxe5 13.1%, e6 9.7%, Bg4 5.0%, g6 2.0%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d6e5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 68,7% delle partite [[f:6]]. Aspettati [[l:Q:f1c4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 47% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d6e5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":68.71782299583231,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":47.02265551431895,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 128: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.22: Bb4 O-O Nge7 a3 Bxc3 bxc3 O-O Re1 d5 exd5
  - -0.17: a6 O-O b5 Bd3 Bb7 Bf4 Be7 Rc1 Rc8 h3
  - -0.14: Be7 O-O a6 Bf4 b5 Bd3 Bb7 Rc1 Rc8 h3
  - -0.12: Nf6 e5 Ng4 Bf4 f6 exf6 Nxf6 O-O Bc5 Rc1
  - -0.11: d6 O-O Nf6 Qe2 Bd7 Rd1 h6 Bf4 e5 Be3
- Fascia: 36389 partite; vince il Bianco 48.8%, patta 5.2%, vince il Nero 46.0%
- Mosse più giocate: Bb4 29.6%, a6 28.1%, Nf6 13.4%, d6 7.1%, Nge7 5.9%
- La tua mossa: **Bb4** (regola: identita)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 29,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e1g1]], che compare nell'80,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d1e2]] [[f:9]], che difende l'alfiere in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"ab1178ed4d","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"q","da":"e2","pezzo":"b","stato":"scoperto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 129: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.22: Bb4 O-O Nge7 a3 Bxc3 bxc3 O-O Re1 d5 exd5
  - -0.17: a6 O-O b5 Bd3 Bb7 Bf4 Be7 Rc1 Rc8 h3
  - -0.14: Be7 O-O a6 Bf4 b5 Bd3 Bb7 Rc1 Rc8 h3
  - -0.12: Nf6 e5 Ng4 Bf4 f6 exf6 Nxf6 O-O Bc5 Rc1
  - -0.11: d6 O-O Nf6 Qe2 Bd7 Rd1 h6 Bf4 e5 Be3
- Fascia: 36389 partite; vince il Bianco 48.8%, patta 5.2%, vince il Nero 46.0%
- Mosse più giocate: Bb4 29.6%, a6 28.1%, Nf6 13.4%, d6 7.1%, Nge7 5.9%
- La tua mossa: **Bb4** (regola: identita)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 29,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e1g1]], che compare nell'80,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d1e2]] [[f:9]], che difende l'alfiere in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"ab1178ed4d","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"q","da":"e2","pezzo":"b","stato":"scoperto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 130: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: f4 h6 Bh4 Qb6 a3 Nc6 Bf2 Qc7 Qf3 e5
  - 0.00: f3 b5 Qd2 Be7 O-O-O h6 Be3 b4 Na4 Qa5
  - 0.00: Qd2 Be7 f3 b5 O-O-O h6 Be3 b4 Na4 Qa5
  - 0.00: Qf3 Nbd7 Be2 Qc7 a4 b6 O-O Be7 Rad1 O-O
  - 0.00: Be2 Be7 O-O O-O a4 d5 exd5 Nxd5 Bxe7 Nxe7
- Fascia: 30038 partite; vince il Bianco 47.9%, patta 5.2%, vince il Nero 47.0%
- Mosse più giocate: f4 52.3%, Qd2 10.9%, Bd3 9.9%, Bc4 7.7%, Be2 6.7%
- Avversario: **f4** (52.3%, 15721 partite, solida)
  - Base (mossa): Con questa mossa il pedone in f4 controlla la casa e5 al centro e difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in f4 controlla la casa e5 al centro e difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f2f3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f2f4]] compare nel 52,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 67,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d8b6]] [[f:9]], che attacca il pedone in b2 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"g5","chi":"","con":"p","da":"f4","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f4"} [3] {"openingId":"9229bdf2c0","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f4"} [6] {"a":"f2f4","b":"f2f3","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":52.33703974965044,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"level":4,"percent":67.22656995609849,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [10] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 131: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4

- FEN: `rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.23: Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5 Nf5 Bxf5
  - +0.18: Bc1 Nf6 h3 e6 g4 d5 exd5 Nxd5 Nde2 h5
  - 0.00: Qe2 Nxe3 Qxe3 g6 e5 Bg7 exd6 Qxd6 O-O-O Qc5
  - 0.00: Qd3 Nxe3 Qxe3 e6 O-O-O Nc6 h4 Qb6 Nf5 Qxe3+
  - -0.07: Qd2 Nxe3 Qxe3 Nc6 O-O-O g6 Nb3 b5 h4 h5
- Fascia: 2528 partite; vince il Bianco 44.2%, patta 5.7%, vince il Nero 50.1%
- Mosse più giocate: Bg5 34.5%, Qd2 16.1%, Bd2 15.3%, Bc1 13.6%, Bf4 4.7%
- Fine della linea: copertura

## Posizione 132: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.43: f4 Be7 Be3 Qc7 g4 d5 e5 Ne4 Nxe4 dxe4
  - +0.37: Be3 Be7 f4 Qc7 g4 d5 e5 Ne4 Nxe4 dxe4
  - +0.31: g4 d5 exd5 Nxd5 Nxd5 Qxd5 O-O Be7 Be3 Qa5
  - +0.27: a3 e5 Nb3 Be6 Be3 Nbd7 Qd2 Rc8 f3 Be7
  - +0.27: O-O Be7 f4 Qc7 Be3 Nc6 Kh1 O-O Qe1 Nxd4
- Fascia: 8867 partite; vince il Bianco 46.3%, patta 6.2%, vince il Nero 47.5%
- Mosse più giocate: O-O 46.6%, Be3 32.8%, Bg5 7.7%, g4 4.4%, f4 2.2%
- Fine della linea: copertura

## Posizione 133: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.06: a4 Be7 O-O O-O Be3 Nc6 Be2 Bd7 Nb3 Na5
  - +0.05: O-O Be7 a4 O-O Be3 Bd7 h3 Nc6 f4 Nxe4
  - 0.00: Bb3 b5 Be3 Be7 a3 O-O f3 Bb7 Qe2 Nc6
  - 0.00: f3 b5 Bb3 Be7 Be3 O-O a3 Bb7 Qe2 Nc6
  - 0.00: a3 Be7 Be3 b5 Bb3 O-O f3 Bb7 Qe2 Nc6
- Fascia: 24515 partite; vince il Bianco 45.1%, patta 5.5%, vince il Nero 49.3%
- Mosse più giocate: O-O 33.4%, Bb3 26.2%, Bg5 14.7%, Be3 7.8%, a4 6.9%
- Fine della linea: copertura

## Posizione 134: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.11: Nb3 Be6 Be3 Be7 Qd2 h5 O-O-O Nbd7 Nd5 Nxd5
  - -0.22: Nde2 Be7 Be3 Be6 Qd2 Nbd7 O-O-O Nb6 Ng3 Rc8
  - -1.00: Nf5 d5 Bg5 d4 Bxf6 gxf6 Nb1 Nc6 Bd3 Nb4
  - -2.38: Be3 exd4 Qxd4 Be6 O-O-O Qa5 Qd2 h5 a3 Be7
  - -2.80: Bg5 exd4 Qxd4 Be6 O-O-O Be7 h4 Nc6 Qf2 Rc8
- Fascia: 10727 partite; vince il Bianco 48.0%, patta 5.6%, vince il Nero 46.4%
- Mosse più giocate: Nb3 91.3%, Nde2 4.1%, Nf5 3.9%, Be3 0.6%, b3 0.0%
- Avversario: **Nb3** (91.3%, 9789 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d4e2]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d4b3]] compare nel 91,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c8e6]], compare nel 67,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"e5","con":"p","da":"d4","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b3","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4b3"} [6] {"a":"d4b3","b":"d4e2","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":91.25570989092942,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [8] {"level":4,"percent":67.11536544022336,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"}

## Posizione 135: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bd3 g6

- FEN: `rnbqkb1r/1p2pp1p/p2p1np1/8/3NP3/2NB4/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.25: f3 Nc6 Be3 Nxd4 Bxd4 e5 Be3 Be6 Qd2 d5
  - +0.23: Be2 Nbd7 Be3 Bg7 f3 d5 Nxd5 Nxd5 exd5 Qa5+
  - +0.17: O-O Bg7 a4 O-O Re1 b6 f3 Bb7 Bf1 Nbd7
- Fascia: 2269 partite; vince il Bianco 40.4%, patta 6.5%, vince il Nero 53.1%
- Mosse più giocate: O-O 57.1%, Be3 13.9%, Bg5 10.4%, h3 6.1%, f3 3.9%
- Fine della linea: copertura

## Posizione 136: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7

- FEN: `r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.04: Qd3 g6 h3 Bg7 a4 O-O Be3 Nb4 Qd2 Bc6
  - 0.00: Bxc6 Bxc6 Bg5 e6 O-O-O Be7 Rhe1 O-O e5 dxe5
  - 0.00: Qe3 e6 h3 a6 Bd3 Be7 O-O O-O Bd2 h6
  - -0.10: Qd1 e6 O-O a6 Bd3 Qc7 h3 Be7 a4 O-O
  - -0.14: Qd2 e6 O-O a6 Bd3 Be7 b3 O-O Nd1 Qc7
- Fascia: 1518 partite; vince il Bianco 50.9%, patta 6.7%, vince il Nero 42.4%
- Mosse più giocate: Bxc6 90.8%, Qd3 3.0%, Qd1 2.4%, Qe3 1.5%, Qa4 1.3%
- Avversario: **Bxc6** (90.8%, 1378 partite, solida)
  - Base (mossa): Il Bianco prende il cavallo in c6 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende il cavallo in c6 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:d4d3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 90,8% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d7c6]], compare nel 78,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4d3"} [4] {"a":"d4d3","b":"b5c6","distacco":"minimo","pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":90.77733860342556,"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [6] {"level":4,"percent":78.59216255442671,"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"d7c6"}

## Posizione 137: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3 Nxd6

- FEN: `r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.01: Na3 g6 O-O Bg7 Re1 O-O c3 e5 Nc4 Nxc4
  - 0.00: b3 Bg4 O-O e6 Bb2 Be7 Nbd2 O-O Ne4 Bh5
  - 0.00: c3 g6 O-O Bg7 a4 O-O Na3 e5 Nb5 Nf5
  - 0.00: O-O g6 c3 Bg7 a4 O-O Na3 e5 Nb5 Nf5
  - 0.00: a4 g6 c3 Bg7 O-O O-O Na3 e5 Nb5 Nf5
- Fascia: 262 partite; vince il Bianco 38.5%, patta 9.2%, vince il Nero 52.3%
- Mosse più giocate: O-O 74.4%, Nc3 14.9%, Bf4 2.3%, h3 2.3%, a3 1.9%
- Avversario: **O-O** (74.4%, 195 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:b1a3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 74,4% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g7g6]], compare nel 68,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1a3"} [4] {"a":"b1a3","b":"e1g1","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":74.42748091603053,"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":68.2051282051282,"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g7g6"}

## Posizione 138: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bb5 Nxd6

- FEN: `r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -0.10: Ba4 b5 Bb3 e6 O-O Be7 Qe2 a5 c3 Ba6
  - -0.13: Bxc6+ bxc6 O-O f6 Nd4 Qc7 Qh5+ Nf7 Qf3 e5
  - -0.18: a4 f6 O-O e5 Qe2 Bg4 Be3 Qc8 Nc3 a6
  - -0.25: Nc3 Nxb5 Qxd8+ Kxd8 Nxb5 a6 Nc3 f6 Be3 Ke8
  - -0.25: Na3 f6 Ba4 e5 O-O Be7 Qe2 O-O Rd1 Qe8
- Fascia: 57 partite; vince il Bianco 43.9%, patta 1.8%, vince il Nero 54.4%
- Mosse più giocate: Bxc6+ 73.7%, Ba4 12.3%, a4 3.5%, Nc3 3.5%, Ne5 3.5%
- Avversario: **Bxc6+** (73.7%, 42 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b5a4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b5c6]] compare nel 73,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b7c6]] [[f:7]], che prende l'alfiere in c6 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"scacco","params":{"da":"c6","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5a4"} [5] {"a":"b5a4","b":"b5c6","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":73.68421052631578,"pos":"r1bqkb1r/pp2pppp/2nn4/1B6/8/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b7c6"} [8] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"}

## Posizione 139: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+

- FEN: `r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.15: Kxd1 Bxe7 Be3 O-O Kc1 Rd8 a3 Be6 Bd3 Nf6
- Fascia: 84 partite; vince il Bianco 35.7%, patta 6.0%, vince il Nero 58.3%
- Mosse più giocate: Kxd1 100.0%
- Avversario: **Kxd1** (100.0%, 84 partite, solida)
  - Base (mossa): Il re bianco prende la donna in d1 e così esce dallo scacco [[f:1]][[f:2]]. Muovendosi rinuncia all'arrocco da entrambe le parti [[f:3]].
  - Approfondita: Il Bianco prende la donna con il re [[f:1]][[f:2]]. Il prezzo: addio arrocco, corto e lungo [[f:3]]. La tua mossa è [[l:Q:f8e7]], con l'alfiere che prende il pedone in e7 [[f:5]]. È anche la scelta dell'analisi per il Bianco [[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"k","preso":"q","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [2] {"kind":"para-scacco","params":{"a":"d1","modo":"re-prende","pezzo":"k"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [3] {"kind":"perde-arrocco","params":{"lato":"entrambi","pezzo":"k"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [4] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"} [5] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"}

## Posizione 140: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5 dxe5 5. dxe5 Qxd1+ 6. Kxd1 Nd5

- FEN: `rnb1kb1r/pp2pppp/8/2pnP3/8/5N2/PPP2PPP/RNBK1B1R w kq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - -0.03: Bb5+ Nc6 Bxc6+ bxc6 Bd2 Bf5 Kc1 e6 a4 Be7
  - -0.06: Bc4 e6 Bb5+ Bd7 Bxd7+ Nxd7 a4 h6 Na3 Be7
  - -0.20: Bd2 Nc6 Bb5 Bd7 a4 a6 Bc4 Nc7 Bd3 g6
  - -0.23: Na3 a6 Bd3 Bg4 Be4 Nc6 Nc4 Rd8 Ke2 Nd4+
  - -0.23: a4 Nc6 Bb5 Bd7 Bd2 Rd8 a5 g6 Nc3 Nxc3+
- Fascia: 44 partite; vince il Bianco 40.9%, patta 6.8%, vince il Nero 52.3%
- Mosse più giocate: Bc4 47.7%, c4 29.5%, Nc3 4.5%, Nbd2 4.5%, Bd2 4.5%
- Fine della linea: dati-insufficienti

## Posizione 141: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Re1 a6

- FEN: `r2qkb1r/1p1npppp/p2p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-cloud-eval`:
  - +0.14: a4 e6 d3 b6 c4 Be7 d4 cxd4 Nxd4 Qc7
  - +0.11: d4 cxd4 Nxd4 g6 c4 Bg7 b3 Qa5 Bb2 e6
  - +0.10: d3 e6 a4 Nb8 Na3 Nc6 Bg5 Be7 Nc4 Qc7
  - +0.07: c3 e6 d4 Be7 d5 exd5 exd5 O-O c4 b5
  - +0.04: Qe2 e6 a4 Qc7 d3 b6 b3 Be7 Bb2 O-O
- Fascia: 19 partite; vince il Bianco 42.1%, patta 5.3%, vince il Nero 52.6%
- Mosse più giocate: c3 52.6%, e5 21.1%, c4 15.8%, d4 10.5%
- Fine della linea: dati-insufficienti

## Posizione 142: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 e6
  - -0.06: Nc3 dxe5 Nxe5 Nxc3 bxc3 Nxe5 dxe5 Qxd1+ Kxd1 Bd7
  - -0.08: Nbd2 Bf5 Bb5 Rc8 exd6 e6 Bxc6+ bxc6 Nc4 Bxd6
  - -0.11: exd6 Bg4 Bb5 Qa5+ Nc3 Nxc3 Bxc6+ bxc6 bxc3 Qxc3+
  - -0.13: Be2 g6 O-O Bg7 Qb3 dxe5 dxe5 O-O Rd1 Be6
- Fascia: 18053 partite; vince il Bianco 42.4%, patta 7.9%, vince il Nero 49.7%
- Mosse più giocate: Bc4 47.0%, exd6 18.5%, Nc3 16.0%, Bb5 10.3%, Be2 2.5%
- Fine della linea: copertura

## Posizione 143: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.31: Qe2 Nge7 O-O O-O Rd1 Ng6 Bg5 Qa5 Bd2 Qh5
  - -0.31: O-O Nge7 Qe2 Ng6 Rd1 O-O Bg5 Be7 Bxe7 Qxe7
  - -0.36: Bf4 Nge7 O-O O-O Bd6 Qb6 Nb5 a6 Bxb4 axb5
- Fascia: 11472 partite; vince il Bianco 47.1%, patta 5.8%, vince il Nero 47.1%
- Mosse più giocate: O-O 80.4%, Bd2 8.2%, Qe2 3.6%, Qb3 1.9%, Qc2 1.6%
- Avversario: **O-O** (80.4%, 9222 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:d1e2]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nell'80,4% delle partite [[f:5]]. Aspettati [[l:Q:g8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 49,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 144: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3 Bb4

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.31: Qe2 Nge7 O-O O-O Rd1 Ng6 Bg5 Qa5 Bd2 Qh5
  - -0.31: O-O Nge7 Qe2 Ng6 Rd1 O-O Bg5 Be7 Bxe7 Qxe7
  - -0.36: Bf4 Nge7 O-O O-O Bd6 Qb6 Nb5 a6 Bxb4 axb5
- Fascia: 11472 partite; vince il Bianco 47.1%, patta 5.8%, vince il Nero 47.1%
- Mosse più giocate: O-O 80.4%, Bd2 8.2%, Qe2 3.6%, Qb3 1.9%, Qc2 1.6%
- Avversario: **O-O** (80.4%, 9222 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:d1e2]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nell'80,4% delle partite [[f:5]]. Aspettati [[l:Q:g8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 49,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 145: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Qb6 Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6
  - +0.13: h6 Bh4 Qb6 a3 Nbd7 Be2 Be7 Bf2 Qc7 Bf3
  - +0.15: Nbd7 Qe2 h6 Bh4 e5 O-O-O exd4 e5 dxe5 fxe5
  - +0.33: Be7 Qf3 h6 Bh4 Nbd7 O-O-O Qc7 Be2 b5 Bxf6
  - +0.46: Bd7 Qf3 Nc6 O-O-O Nxd4 Rxd4 Qb6 Rd2 O-O-O f5
- Fascia: 15717 partite; vince il Bianco 51.3%, patta 4.9%, vince il Nero 43.8%
- Mosse più giocate: Be7 67.2%, Qb6 10.0%, Nbd7 8.5%, h6 7.9%, Qc7 2.9%
- La tua mossa: **Qb6** (regola: identita)
  - Base (mossa): Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:d8b6]] si vede nel 10% delle partite [[f:7]]. Aspettati [[l:Q:d1d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 46,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"q"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [3] {"openingId":"4e442442a4","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"nome"} [4] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [6] {"a":"d8b6","b":"h7h6","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":10.008271298593879,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"d8b6"} [8] {"level":4,"percent":46.36015325670498,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [9] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"}

## Posizione 146: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.32: Be6 Be3 h5 Qd2 Nbd7 Nd5 Bxd5 exd5 g6 O-O-O
  - +0.41: Be7 Be3 Be6 Qd2 O-O O-O-O Nbd7 g4 b5 a3
  - +0.46: Nc6 Bg5 Be7 Qd3 O-O O-O-O Ne8 Be3 Bg5 Bxg5
  - +0.57: b5 Be3 Bb7 Qd2 Nbd7 a3 Be7 O-O-O h5 Kb1
  - +0.60: Qc7 Be3 Be6 g4 Nbd7 g5 Nh5 Qd2 Be7 O-O-O
- Fascia: 10029 partite; vince il Bianco 48.5%, patta 5.8%, vince il Nero 45.7%
- Mosse più giocate: Be6 67.1%, Be7 23.6%, Nc6 2.7%, h5 2.4%, b5 2.0%
- La tua mossa: **Be6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c8e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 67,1% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1e3]], compare nell'81,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"} [3] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [5] {"a":"c8e6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":67.11536544022336,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [7] {"level":4,"percent":81.10375275938189,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"}

## Posizione 147: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6

- FEN: `r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.03: Bxc6 Bg5 e6 O-O-O Be7 Rhe1 O-O e5 dxe5 Nxe5
  - +0.78: bxc6 e5 Nd5 Nxd5 cxd5 Qxd5 e6 Qd4 Qa5+ Bd2
  - +4.38: g6 Bxd7+ Qxd7 O-O Bg7 Rd1 O-O e5 Ng4 Qe4
  - +4.40: Qc7 Bxd7+ Nxd7 O-O e6 Be3 a6 Rac1 Rc8 Ne2
  - +4.43: e6 Bxd7+ Nxd7 O-O a6 Rd1 Qc7 Be3 Rc8 Rac1
- Fascia: 1378 partite; vince il Bianco 51.6%, patta 6.7%, vince il Nero 41.7%
- Mosse più giocate: Bxc6 78.6%, bxc6 21.3%, Qb6 0.1%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un alfiere con un suo alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c6 un alfiere con un suo alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b7c6]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d7c6]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1g5]], compare nel 79% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"b","preso":"b","riprende":"no"},"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c6","pezzo":"b"},"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"d7c6"} [5] {"a":"d7c6","b":"b7c6","distacco":"sensibile","pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":78.59216255442671,"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"level":4,"percent":78.96223991780118,"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 148: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3 Nxd6 7. O-O

- FEN: `r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - -0.01: g6 c3 Bg7 Nbd2 Bf5 Bxf5 Nxf5 Ne4 O-O Qe2
  - +0.08: Bf5 Bf4 g6 c3 Bg7 Na3 O-O Re1 Be6 Qe2
  - +0.27: Bg4 h3 Bf5 Re1 g6 c3 Bg7 Bxf5 Nxf5 Qb3
  - +0.31: Be6 b3 Bf5 Bb2 e6 Re1 Nb4 Bxf5 Nxf5 Qe2
  - +0.37: a6 Nc3 g6 Be3 Nf5 Bxf5 Qxd1 Raxd1 Bxf5 Nd5
- Fascia: 195 partite; vince il Bianco 40.5%, patta 10.3%, vince il Nero 49.2%
- Mosse più giocate: g6 68.2%, Bg4 16.9%, e6 8.2%, e5 6.2%, Bd7 0.5%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8f5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g7g6]] compare nel 68,2% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1c3]]: la trovi nel 42,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:7]], che controlla la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g7g6"} [2] {"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"c8f5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":68.2051282051282,"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":42.53731343283582,"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c2c3"} [8] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c2c3"}

## Posizione 149: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bb5 Nxd6 7. Bxc6+

- FEN: `r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - 0.00: bxc6 O-O f6 Nd4 e5 Nxc6 Qc7 Qd5 Qf7 Nb4
  - +4.59: Bd7 Bxd7+ Qxd7 O-O g5 Nc3 g4 Ne5 Qf5 Nxg4
  - +7.16: Qd7 Bxd7+ Bxd7 Nc3 Rd8 Ne5 g6 Nd5 Bg7 Qe2
- Fascia: 42 partite; vince il Bianco 47.6%, patta 2.4%, vince il Nero 50.0%
- Mosse più giocate: bxc6 100.0%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:c8d7]], che resta più indietro [[f:6]][[f:7]]. La mossa [[l:P:b7c6]] compare nel 100% delle partite tra giocatori da 1800 a 2199 [[f:8]]. L'analisi risponde con [[l:Q:e1g1]] [[f:9]], che arrocca [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"para-scacco","params":{"a":"c6","modo":"prende","pezzo":"p"},"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [5] {"pos":"r1bqkb1r/p3pppp/2pn4/8/8/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b7c6"} [7] {"a":"b7c6","b":"c8d7","distacco":"sensibile","pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":100,"pos":"r1bqkb1r/pp2pppp/2Bn4/8/8/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b7c6"} [9] {"pos":"r1bqkb1r/p3pppp/2pn4/8/8/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [10] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/p3pppp/2pn4/8/8/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 150: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1

- FEN: `r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.21: Bxe7 Be3 O-O a3 Bf6 Kc1 Bf5 Bd3 Bg6 Rd1
  - +1.02: Nxe7 Bb5+ Nc6 Re1 Bf5 Be3 O-O-O+ Ke2 Bb4 c3
  - +1.14: Nxf2+ Ke1 Nxh1 exf8=Q+ Rxf8 Bd3 Bg4 Bd2 O-O-O Bc3
  - +1.44: Kxe7 Be3 Nf6 Bc4 Ng4 Re1 Nxe3+ Rxe3+ Kf6 Nbd2
  - +4.75: f5 exf8=Q+ Rxf8 Ke1 Be6 Be3 O-O-O Nbd2 Nf6 Bd3
- Fascia: 84 partite; vince il Bianco 35.7%, patta 6.0%, vince il Nero 58.3%
- Mosse più giocate: Bxe7 64.3%, Nxf2+ 34.5%, Nxe7 1.2%
- La tua mossa: **Bxe7** (regola: migliore)
  - Base (mossa): Il tuo alfiere prende il pedone in e7 ed entra in gioco [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone che era arrivato fino a e7 sparisce, e l'alfiere intanto si sviluppa [[f:1]][[f:2]]. Ti avvicini anche all'arrocco corto [[f:3]]. L'analisi la preferisce a [[l:P:c6e7]], che resta più indietro [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:c1e3]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [4] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c6e7","distacco":"sensibile","pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"migliore","uci":"c1e3"}

## Posizione 151: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.22: Nge7 Re1 O-O a3 Bxc3 bxc3 d5 exd5 exd5 Bb3
  - 0.00: a6 a3 Be7 Nd5 d6 Nxe7 Ngxe7 Qd3 O-O Ba2
  - 0.00: d6 Qc2 Nf6 Rd1 Bd7 Nb5 Rc8 Qe2 O-O Bg5
- Fascia: 9240 partite; vince il Bianco 47.6%, patta 6.1%, vince il Nero 46.3%
- Mosse più giocate: Nge7 49.8%, Bxc3 35.4%, Nf6 9.0%, a6 2.2%, h6 1.3%
- La tua mossa: **Nge7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:a7a6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:g8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 49,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1g5]], compare nel 26% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [4] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"} [6] {"a":"g8e7","b":"a7a6","distacco":"piccolo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [8] {"level":4,"percent":26.02062741727546,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c1g5"}

## Posizione 152: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3 Bb4 7. O-O

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.22: Nge7 Re1 O-O a3 Bxc3 bxc3 d5 exd5 exd5 Bb3
  - 0.00: a6 a3 Be7 Nd5 d6 Nxe7 Ngxe7 Qd3 O-O Ba2
  - 0.00: d6 Qc2 Nf6 Rd1 Bd7 Nb5 Rc8 Qe2 O-O Bg5
- Fascia: 9240 partite; vince il Bianco 47.6%, patta 6.1%, vince il Nero 46.3%
- Mosse più giocate: Nge7 49.8%, Bxc3 35.4%, Nf6 9.0%, a6 2.2%, h6 1.3%
- La tua mossa: **Nge7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:a7a6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:g8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 49,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1g5]], compare nel 26% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [4] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"} [6] {"a":"g8e7","b":"a7a6","distacco":"piccolo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [8] {"level":4,"percent":26.02062741727546,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c1g5"}

## Posizione 153: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.08: Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6
  - 0.00: Nb3 Nbd7 Qd2 Qc7 O-O-O b5 a3 Be7 Kb1 Rb8
  - 0.00: Qd3 Qxb2 Rb1 Qa3 f5 Be7 fxe6 fxe6 Be2 Qa5
- Fascia: 1566 partite; vince il Bianco 46.7%, patta 6.4%, vince il Nero 46.9%
- Mosse più giocate: Qd2 46.4%, Nb3 24.4%, Bxf6 11.9%, a3 7.9%, Rb1 1.9%
- Avversario: **Qd2** (46.4%, 726 partite, solida)
  - Base (mossa): Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d4b3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:d1d2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 46,4% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b6b2]], compare nell'84,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"d4b3","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":46.36015325670498,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [6] {"level":4,"percent":84.71074380165288,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b2"} [7] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b6b2"}

## Posizione 154: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.23: Be3 h5 Nd5 Bxd5 exd5 Nbd7 Qd2 g6 O-O-O Nb6
  - 0.00: a3 Be7 Be3 Nbd7 Qd2 h5 O-O-O b5 Kb1 Rc8
  - 0.00: f4 exf4 Bxf4 Nc6 Nd4 Qb6 Nxe6 fxe6 Qd3 Ng4
  - 0.00: h4 Be7 Be3 h5 Qd2 Nbd7 O-O-O Rc8 Kb1 b5
  - 0.00: Be2 Nbd7 Be3 Qc7 O-O Be7 a4 O-O Qd2 Rfd8
- Fascia: 6795 partite; vince il Bianco 47.7%, patta 6.2%, vince il Nero 46.1%
- Mosse più giocate: Be3 81.1%, Bg5 11.9%, Nd5 3.4%, Bd3 1.2%, Be2 0.9%
- Avversario: **Be3** (81.1%, 5511 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da e3 controlla la casa d4 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da e3 controlla la casa d4 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1e3]] compare nell'81,1% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 57,5% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:h7h5]] [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"b"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [4] {"openingId":"eba56b868d","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [5] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"a2a3","distacco":"piccolo","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":81.10375275938189,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [9] {"level":4,"percent":57.53635750746412,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [10] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h5"}

## Posizione 155: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6

- FEN: `r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-cloud-eval`:
  - 0.00: Bg5 e6 O-O-O Be7 Rhe1 O-O e5 dxe5 Nxe5 Qc7
  - -0.12: Qd3 g6 O-O Bg7 Rd1 O-O Be3 Rc8 a4 Qa5
  - -0.12: O-O e6 Rd1 Qb6 Qd3 Be7 a4 O-O Nd4 Rfd8
  - -0.16: Be3 g6 O-O Bg7 Rfd1 Rc8 a4 O-O Qd3 b6
  - -0.19: a4 e6 O-O Be7 Qd3 O-O h3 a6 Nd4 Qc7
- Fascia: 3893 partite; vince il Bianco 53.0%, patta 6.8%, vince il Nero 40.2%
- Mosse più giocate: Bg5 79.0%, O-O 12.3%, e5 3.4%, Be3 2.3%, h3 0.9%
- Avversario: **Bg5** (79.0%, 3074 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4d3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 79% delle partite [[f:6]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 33,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1g5"} [5] {"a":"c1g5","b":"d4d3","distacco":"minimo","pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":78.96223991780118,"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [7] {"level":4,"percent":33.05374339857099,"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 156: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3 Nxd6 7. O-O g6

- FEN: `r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.04: c3 Bg7 Nbd2 O-O Ne4 Nxe4 Bxe4 Qc7 Be3 Be6
  - 0.00: Nbd2 Bg7 Ne4 Nxe4 Bxe4 O-O c3 Qc7 Be3 Be6
  - 0.00: Nc3 Bg7 Ne4 Nxe4 Bxe4 O-O c3 Qc7 Be3 Be6
  - 0.00: Na3 Bg7 c3 O-O Re1 e5 Nc4 Nxc4 Bxc4 Qxd1
  - 0.00: Re1 Bg7 c3 O-O Na3 Be6 Bf4 Qd7 Qe2 Rfe8
- Fascia: 134 partite; vince il Bianco 35.8%, patta 12.7%, vince il Nero 51.5%
- Mosse più giocate: Nc3 42.5%, c3 13.4%, Re1 13.4%, Bf4 7.5%, h3 7.5%
- Avversario: **Nc3** (42.5%, 57 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c2c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 42,5% delle partite [[f:6]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 97,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":42.53731343283582,"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/3B1N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":97.1830985915493,"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"f8g7"}

## Posizione 157: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bb5 Nxd6 7. Bxc6+ bxc6

- FEN: `r1bqkb1r/p3pppp/2pn4/8/8/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +0.16: O-O f6 Nd4 Qc7 Qh5+ Nf7 Qf3 a5 Re1 e5
  - -0.04: Nc3 f6 Be3 Rb8 O-O Rxb2 Na4 Rb7 Nc5 Rb5
  - -0.06: b3 e5 O-O f6 Qe2 Qa5 Ba3 Be7 Nfd2 c5
  - -0.17: Qe2 g6 O-O Bg7 Re1 Nf5 c3 O-O Na3 Qc7
  - -0.24: Be3 e5 O-O f6 Bc5 Nb7 Bxf8 Qxd1 Rxd1 Rxf8
- Fascia: 44 partite; vince il Bianco 47.7%, patta 2.3%, vince il Nero 50.0%
- Mosse più giocate: O-O 88.6%, h3 4.5%, Nc3 2.3%, Bf4 2.3%, Ne5 2.3%
- Fine della linea: dati-insufficienti

## Posizione 158: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7

- FEN: `r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.06: Be3 O-O Nbd2 Rd8 a3 Nxd2 Nxd2 Bf5 c3 Ne5
  - -0.10: Ke1 O-O c3 Nc5 Nbd2 Re8 Nb3 Bf6+ Kd1 Rd8+
  - -0.62: Ke2 O-O Be3 Rd8 Nbd2 Nc5 Kd1 a6 Bc4 Bf5
  - -1.74: Rg1 Nxf2+ Ke2 Ne4 Be3 Bf5 g4 Bg6 Nc3 Nxc3+
  - -6.27: Bd3 Nxf2+ Ke2 Nxh1 Be3 O-O Nc3 Nb4 Rxh1 Nxd3
- Fascia: 54 partite; vince il Bianco 33.3%, patta 5.6%, vince il Nero 61.1%
- Mosse più giocate: Be3 87.0%, Ke1 5.6%, Ke2 3.7%, Bb5 1.9%, Bc4 1.9%
- Avversario: **Be3** (87.0%, 47 partite, solida)
  - Base (mossa): L'alfiere bianco esce in e3 e difende il pedone in f2, attaccato dal cavallo in e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:e8g8]] [[f:3]][[f:4]].
  - Approfondita: L'alfiere in e3 entra in gioco e protegge il pedone in f2 [[f:1]][[f:2]]. Da e3 controlla anche la casa d4 [[f:5]]. La tua mossa è [[l:Q:e8g8]]: arrocco corto, con il re in g8 [[f:3]][[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:d1e1]], poco indietro rispetto all'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [2] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [3] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"migliore","uci":"e8g8"} [4] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"effetto","uci":"e8g8"} [5] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"b"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [6] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"d1e1","distacco":"piccolo","pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","secondo":true,"type":"confronto"}

## Posizione 159: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O Nge7

- FEN: `r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - -0.26: Bg5 h6 Bh4 O-O Rc1 Bxc3 Rxc3 d5 exd5 exd5
  - -0.27: Be3 O-O Rc1 Ng6 Qd2 a6 Rfd1 Be7 Be2 b5
  - -0.28: Qe2 O-O Rd1 Ng6 Bg5 Be7 Bxe7 Qxe7 Nb5 a6
- Fascia: 4654 partite; vince il Bianco 45.0%, patta 6.6%, vince il Nero 48.4%
- Mosse più giocate: Bg5 26.0%, Qe2 24.7%, Nb5 14.9%, Bf4 9.9%, a3 5.7%
- Fine della linea: copertura

## Posizione 160: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3 Bb4 7. O-O Nge7

- FEN: `r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - -0.26: Bg5 h6 Bh4 O-O Rc1 Bxc3 Rxc3 d5 exd5 exd5
  - -0.27: Be3 O-O Rc1 Ng6 Qd2 a6 Rfd1 Be7 Be2 b5
  - -0.28: Qe2 O-O Rd1 Ng6 Bg5 Be7 Bxe7 Qxe7 Nb5 a6
- Fascia: 4654 partite; vince il Bianco 45.0%, patta 6.6%, vince il Nero 48.4%
- Mosse più giocate: Bg5 26.0%, Qe2 24.7%, Nb5 14.9%, Bf4 9.9%, a3 5.7%
- Fine della linea: copertura

## Posizione 161: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.10: Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2
  - +0.43: Nc6 Bxf6 gxf6 Nb3 Qc7 O-O-O b5 Kb1 h5 Ne2
  - +0.58: Nbd7 O-O-O Qc7 Be2 Be7 g4 h6 Bxf6 Nxf6 h4
  - +0.72: h6 Bxf6 gxf6 O-O-O h5 Bc4 Nc6 Nxc6 Qxc6 Bb3
  - +0.73: Qc7 Bxf6 gxf6 O-O-O Nc6 Nxc6 Qxc6 Be2 h5 Rhf1
- Fascia: 726 partite; vince il Bianco 49.0%, patta 6.3%, vince il Nero 44.6%
- Mosse più giocate: Qxb2 84.7%, Nc6 7.0%, Be7 5.6%, Nbd7 1.9%, Bd7 0.3%
- La tua mossa: **Qxb2** (regola: migliore)
  - Base (mossa): Il Nero prende in b2 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna attacca la torre in a1, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in b2 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna attacca la torre in a1, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b8c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b6b2]] compare nell'84,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:a1b1]], compare nel 90,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b2","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"b6b2"} [2] {"kind":"attacca","params":{"casa":"a1","con":"q","da":"b2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"b6b2"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b6b2"} [5] {"a":"b6b2","b":"b8c6","distacco":"piccolo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":84.71074380165288,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b2"} [7] {"level":4,"percent":90.22801302931596,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"a1b1"} [8] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"a1b1"}

## Posizione 162: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: h5 Be2 Nbd7 f4 Qc7 h3 Be7 O-O b5 a3
  - +0.27: Be7 Qd2 h5 Nd5 Nxd5 exd5 Bf5 Be2 a5 a4
  - +0.28: Nbd7 g4 h6 Qd2 b5 O-O-O Qc7 Kb1 Nb6 Bxb6
  - +0.30: Nc6 Qe2 Rc8 O-O-O Na5 Qf2 Rxc3 bxc3 Nd7 f4
  - +0.36: h6 Qd2 Nbd7 g4 b5 O-O-O Qc7 h4 Nb6 Bxb6
- Fascia: 10383 partite; vince il Bianco 48.3%, patta 6.1%, vince il Nero 45.7%
- Mosse più giocate: Be7 57.5%, Nbd7 18.4%, h5 11.4%, b5 4.1%, Nc6 3.7%
- La tua mossa: **h5** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f8e7]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h7h5]] si gioca nell'11,4% dei casi [[f:4]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:d1d2]], che compare nel 71,5% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h5"} [3] {"a":"h7h5","b":"f8e7","distacco":"minimo","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":11.393624193393046,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"h7h5"} [5] {"level":4,"percent":71.5312724658519,"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [6] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"f1e2"} [7] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 163: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5

- FEN: `r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: e6 O-O-O Be7 Rhe1 O-O e5 dxe5 Nxe5 Qc7 Qc4
  - +0.14: Qb6 Bxf6 gxf6 O-O-O Qxd4 Nxd4 e6 Rd3 a6 f4
  - +0.19: Nd7 Be3 Qb6 O-O-O Qxd4 Nxd4 a6 h4 g6 g4
  - +0.46: Qa5 O-O Qc5 Bxf6 gxf6 Qd3 e6 a3 Bg7 b4
  - +0.68: h5 Bxf6 gxf6 Qd3 e6 O-O-O Qb6 Qe2 O-O-O Rd3
- Fascia: 3219 partite; vince il Bianco 55.9%, patta 6.7%, vince il Nero 37.4%
- Mosse più giocate: e6 33.1%, e5 32.2%, h6 10.7%, g6 9.7%, Qa5 4.8%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 33,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1c1]], compare nell'82,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"d8b6","distacco":"minimo","pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":33.05374339857099,"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":82.22996515679442,"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","top":true,"type":"frequenza","uci":"e1c1"} [7] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","type":"migliore","uci":"e1c1"}

## Posizione 164: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3 Nxd6 7. O-O g6 8. Nc3

- FEN: `r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - -0.02: Bg7 Ne4 O-O c3 h6 Re1 e5 Be3 Nxe4 Bxe4
  - +0.01: h6 Re1 Bg7 Bf4 O-O h3 Bf5 Nd5 e6 Ne3
  - +0.04: Be6 Qe2 Bg7 Ne4 Nxe4 Bxe4 O-O c3 Qc7 Re1
  - +0.07: Bf5 a4 Bg7 Nb5 Nxb5 Bxf5 Nd6 Bd3 O-O c3
  - +0.13: Bg4 Ne4 Bg7 h3 Be6 Nfg5 Bc8 Nxd6+ Qxd6 Bc4
- Fascia: 71 partite; vince il Bianco 35.2%, patta 15.5%, vince il Nero 49.3%
- Mosse più giocate: Bg7 97.2%, Bf5 1.4%, e6 1.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 97,2% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1e1]]: la trovi nel 36,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c3e4]] [[f:9]], che occupa la casa e4 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [4] {"pos":"r1bqk2r/pp2ppbp/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"h7h6","distacco":"minimo","pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":97.1830985915493,"pos":"r1bqkb1r/pp2pp1p/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":4,"percent":36.231884057971016,"pos":"r1bqk2r/pp2ppbp/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [9] {"pos":"r1bqk2r/pp2ppbp/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c3e4"} [10] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"r1bqk2r/pp2ppbp/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 w kq -","type":"effetto","uci":"c3e4"}

## Posizione 165: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7 8. Be3

- FEN: `r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.18: O-O a3 Rd8+ Kc1 Na5 Nbd2 Bf5 Nd4 Bg6 Bd3
  - +0.37: Bf6 Kc1 Bf5 Nbd2 Nxd2 Bxd2 O-O Bc3 Bxc3 bxc3
  - +0.43: Bg4 Bd3 O-O-O Nd2 Nxd2 Kxd2 Bf6 Kc1 Nb4 Bc4
  - +0.44: Bf5 Bd3 Rd8 Ke2 O-O Nc3 Nxc3+ bxc3 Be6 Rhd1
  - +0.48: Be6 Nbd2 O-O-O Kc1 Nxd2 Bxd2 Bf5 Bb5 Be4 Re1
- Fascia: 47 partite; vince il Bianco 29.8%, patta 4.3%, vince il Nero 66.0%
- Mosse più giocate: O-O 70.2%, Bg4 21.3%, Be6 6.4%, Bf6 2.1%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto: il re in g8 e la torre in f8 [[f:1]]. Il re lascia il centro.
  - Approfondita: Con l'arrocco il re si sposta di lato e la torre si attiva in f8 [[f:1]]. Una sola mossa e hai sistemato re e torre [[f:1]]. C'è anche [[l:P:e7f6]], poco indietro per l'analisi [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:a2a3]] [[f:4]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"e7f6","distacco":"piccolo","pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","secondo":true,"type":"confronto"} [4] {"pos":"r1b2rk1/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R w - -","type":"migliore","uci":"a2a3"}

## Posizione 166: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.05: Rb1 Qa3 f5 Be7 fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7
  - 0.00: Nb3 Qa3 Bxf6 gxf6 Be2 Bd7 O-O Nc6 Qe3 Bg7
  - -0.37: Rd1 Nbd7 Be2 Be7 O-O h6 Bh4 O-O Kh1 Bd8
- Fascia: 614 partite; vince il Bianco 47.9%, patta 6.4%, vince il Nero 45.8%
- Mosse più giocate: Rb1 90.2%, Nb3 9.1%, Rd1 0.3%, e5 0.2%, f5 0.2%
- Avversario: **Rb1** (90.2%, 554 partite, solida)
  - Base (mossa): La torre si toglie dall'attacco della donna in b2: in b1 è al sicuro, e da lì attacca la donna in b2, che vale più della torre [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: La torre si toglie dall'attacco della donna in b2: in b1 è al sicuro, e da lì attacca la donna in b2, che vale più della torre [[f:1]][[f:2]]. Da b1 la torre controlla una colonna senza pedoni del Bianco [[f:3]]. Spostando la torre, il Bianco rinuncia all'arrocco dalla parte della donna [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4b3]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a1b1]] compare nel 90,2% delle partite [[f:8]]. Aspettati [[l:Q:b2a3]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 99,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b1","attaccante":"b2","con":"q","da":"a1","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [2] {"kind":"attacca","params":{"casa":"b2","con":"r","da":"b1","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [3] {"kind":"colonna","params":{"casa":"b1","colonna":"b","tipo":"semiaperta"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [4] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [5] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"a1b1"} [7] {"a":"a1b1","b":"d4b3","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":90.22801302931596,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"a1b1"} [9] {"level":4,"percent":99.63898916967509,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b2a3"} [10] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"b2a3"}

## Posizione 167: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5

- FEN: `rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.19: Be2 Nc6 Qd2 d5 exd5 Nxd5 Nxd5 Qxd5 Qxd5 Bxd5
  - +0.19: a4 Nbd7 Be2 Be7 Qd2 O-O Nd5 Bxd5 exd5 Rb8
  - +0.10: Nd5 Bxd5 exd5 g6 Qd2 Nbd7 O-O-O Nb6 Kb1 Nfxd5
  - +0.08: Qd2 Nbd7 O-O-O Rc8 Kb1 Be7 Bd3 b5 f4 Qc7
  - 0.00: a3 Be7 Qd2 Nbd7 O-O-O Rc8 Kb1 O-O h3 h4
- Fascia: 1391 partite; vince il Bianco 42.8%, patta 5.9%, vince il Nero 51.3%
- Mosse più giocate: Qd2 71.5%, Nd5 9.8%, Be2 9.6%, h4 3.5%, Bd3 2.6%
- Fine della linea: copertura

## Posizione 168: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6

- FEN: `r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: O-O-O Be7 Qd3 Qa5 Bh4 O-O Nd4 Rfe8 Kb1 Qb6
  - 0.00: Qd3 Be7 O-O-O Qa5 Bh4 O-O Nd4 Rfe8 Kb1 Qb6
  - 0.00: Bxf6 Qxf6 Qe3 Be7 O-O-O O-O Kb1 Bd8 Rxd6 Bb6
  - 0.00: Qe3 Be7 O-O-O Qa5 Bxf6 Bxf6 Rxd6 Bxc3 Qxc3 Qxc3
  - -0.09: h4 Be7 O-O-O h6 Bxf6 Bxf6 Qe3 Qa5 Nd4 Rc8
- Fascia: 1148 partite; vince il Bianco 50.3%, patta 8.2%, vince il Nero 41.6%
- Mosse più giocate: O-O-O 82.2%, Bxf6 8.2%, O-O 4.7%, e5 3.0%, Qd3 0.9%
- Fine della linea: copertura

## Posizione 169: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3 Nxd6 7. O-O g6 8. Nc3 Bg7

- FEN: `r1bqk2r/pp2ppbp/2nn2p1/8/8/2NB1N2/PPP2PPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 20, fonte `lichess-cloud-eval`:
  - -0.05: Ne4 O-O c3 h6 Qa4 Nxe4 Bxe4 e5 Bxc6 bxc6
  - -0.11: Nb5 Nxb5 Bxb5 Qb6 Qe2 Bg4 c3 Bxf3 gxf3 a6
  - -0.20: Bf4 O-O Re1 Be6 Qc1 Nf5 h3 Qa5 Bxf5 Bxf5
  - -0.23: Re1 O-O Bf4 Be6 Qc1 Nf5 Bxf5 Bxf5 Bh6 f6
  - -0.29: Bg5 O-O Re1 Bf5 Qd2 Bxd3 Qxd3 h6 Bf4 Nf5
- Fascia: 69 partite; vince il Bianco 36.2%, patta 15.9%, vince il Nero 47.8%
- Mosse più giocate: Re1 36.2%, Bd2 18.8%, Bg5 10.1%, Be3 8.7%, Bf4 8.7%
- Fine della linea: copertura

## Posizione 170: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7 8. Be3 O-O

- FEN: `r1b2rk1/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.23: a3 Rd8+ Kc1 Be6 Nbd2 Nxd2 Nxd2 Rac8 c3 Na5
  - +0.22: Kc1 Bf5 a3 Bf6 Bd3 Bg6 Rd1 Na5 Nbd2 Nxd2
  - +0.19: Bd3 Nc5 Bc4 Bf5 Kc1 Rfd8 Rd1 Nb4 Rxd8+ Rxd8
  - +0.15: Bb5 Rd8+ Ke2 Nd6 Nc3 Bf6 Bd3 Be6 Ng5 Bc4
  - +0.12: Bc4 Bg4 Kc1 Rfd8 Re1 Bxf3 gxf3 Nxf2 a4 Nh3
- Fascia: 33 partite; vince il Bianco 30.3%, patta 6.1%, vince il Nero 63.6%
- Mosse più giocate: Bd3 63.6%, Nbd2 21.2%, Bb5 6.1%, Nc3 3.0%, c3 3.0%
- Fine della linea: dati-insufficienti

## Posizione 171: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 O-O
  - +1.99: Nxe4 Rxb2 Nxd2 Kxd2 d5 Bh4 Bd6 Bg3 b5 Bd3
  - +4.17: Qxb1+ Nxb1 Nxe4 Qa5 Nxg5 Qc7 Nd7 fxg5 d5 h4
  - +6.25: Qxc3 Qxc3 Nbd7 Bxf6 gxf6 Bxa6 Be7 Bb5 Bd8 O-O
  - +6.72: Qxa2 Nxa2 Be7 Nc3 Nbd7 g3 O-O Bg2 a5 Rb5
- Fascia: 554 partite; vince il Bianco 46.6%, patta 6.5%, vince il Nero 46.9%
- Mosse più giocate: Qa3 99.6%, Qxa2 0.4%
- La tua mossa: **Qa3** (regola: identita)
  - Base (mossa): Così la donna si toglie dall'attacco della torre in b1 e in a3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Così la donna si toglie dall'attacco della torre in b1 e in a3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6e4]], che resta più indietro [[f:4]][[f:5]]. [[l:P:b2a3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,6% delle partite [[f:6]]. Aspettati [[l:Q:f4f5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 30,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a3","attaccante":"b1","con":"r","da":"b2","pezzo":"q"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"b2a3"} [2] {"openingId":"8e140f7b1c","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"nome"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"b2a3"} [5] {"a":"b2a3","b":"f6e4","distacco":"sensibile","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":99.63898916967509,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b2a3"} [7] {"level":4,"percent":30.852994555353902,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4f5"} [8] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4f5"}

## Posizione 172: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - 0.00: f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 O-O O-O
  - 0.00: e5 dxe5 fxe5 h6 Bh4 g5 exf6 gxh4 Be2 Qa5
  - 0.00: Be2 Be7 e5 dxe5 fxe5 Nfd7 Rb3 Bxg5 Qxg5 Qa5
- Fascia: 551 partite; vince il Bianco 46.5%, patta 6.5%, vince il Nero 47.0%
- Mosse più giocate: f5 30.9%, e5 26.3%, Bxf6 12.2%, Bc4 9.1%, Rb3 8.0%
- Avversario: **f5** (30.9%, 170 partite, solida)
  - Base (mossa): La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:f4f5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 30,9% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 39,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f8e7]] [[f:7]], che difende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bg5"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"f4f5"} [2] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4f5"} [4] {"a":"f4f5","b":"e4e5","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":30.852994555353902,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4f5"} [6] {"level":4,"percent":39.411764705882355,"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"}

## Posizione 173: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. f5

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Be7 fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7 Bxe6 Nc5 Bb3
  - +0.12: Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 e5 dxe5 Bxf6
  - +0.35: b5 fxe6 Bxe6 Bxf6 gxf6 Nd5 Qc5 Nb3 Qa7 Nxf6+
- Fascia: 170 partite; vince il Bianco 55.3%, patta 9.4%, vince il Nero 35.3%
- Mosse più giocate: Nc6 39.4%, Be7 32.9%, e5 12.4%, Qc5 5.9%, Qa5 2.9%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): L'alfiere esce in e7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f8e7]] si gioca nel 32,9% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f5e6]], compare nel 78,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [4] {"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"b8c6","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":32.94117647058823,"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"frequenza","uci":"f8e7"} [8] {"level":4,"percent":78.57142857142857,"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f5e6"} [9] {"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f5e6"}

## Posizione 174: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. f5 Be7

- FEN: `rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.07: fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7 Bxe6 Nc5 Bb3 Rc8
  - -0.39: Be2 e5 Nb3 Nbd7 O-O b5 Qe1 d5 exd5 O-O
  - -0.52: Bd3 e5 Nb3 Nbd7 Qe2 d5 Bxf6 Nxf6 Nxd5 O-O
  - -0.54: Bc4 e5 Nb3 Nbd7 O-O Rb8 Qe1 b5 Bc1 Qb4
  - -0.61: Be3 b5 Bd3 b4 Rb3 Qa5 fxe6 fxe6 Nd1 e5
- Fascia: 56 partite; vince il Bianco 48.2%, patta 12.5%, vince il Nero 39.3%
- Mosse più giocate: fxe6 78.6%, Bc4 16.1%, Rb3 1.8%, Bd3 1.8%, Be2 1.8%
- Fine della linea: copertura
