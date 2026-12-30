# Scheda dei fatti: Sicilian Defense (Nero, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b5-sicilian-defense-e2e4` (altra), albero `b5-sicilian-defense-e2e4`
- Metriche: solidità -13 cp, popolarità 35.7%, posizioni da imparare 143, copertura alla mossa 5 35.7%, S 0.38, T 0.00
- Pro: Scelta più comune: i giocatori da 2200 in su fanno queste mosse di partenza con una frequenza del 36%, contro una del 24% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":0.3570711085101365} [2] {"metric":"popularity","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":0.23766599410122255}
- Pro: Meno da studiare: le posizioni da imparare sono 143, contro 188 di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":143} [2] {"metric":"theoryLoad","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":188}
- Pro: Schema più ripetitivo: le tue prime 5 mosse sono le stesse nel 38% delle linee, contro il 20% di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":0.38340066848606946} [2] {"metric":"S","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":0.19602880653615823}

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
- Avversario: **e4** (53.0%, 1030383 partite, solida)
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
- Fascia: 367645 partite; vince il Bianco 47.2%, patta 9.1%, vince il Nero 43.7%
- Mosse più giocate: Nf3 67.7%, Nc3 10.8%, c3 7.7%, d4 6.3%, f4 1.3%
- Avversario: **Nf3** (67.7%, 248896 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e controlla d4 ed e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d6]], che controlla la casa e5 [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo verso il centro, sulle case d4 ed e5 [[f:1]][[f:2]]. Molti Neri giocano [[l:Q:b8c6]], che è la scelta più frequente [[f:4]]. Il repertorio usa invece [[l:Q:d7d6]]: protegge il pedone in c5 e sorveglia e5 [[f:5]][[f:3]]. Lasciando d7, apre anche la strada all'alfiere in c8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [6] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **Nc3** (10.8%, 39638 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:b1c3]] si vede nel 12,3% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:b8c6]], compare nel 37,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"1dee9e87de","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":12.337228866354417,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":1,"percent":37.584,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **c3** (7.7%, 28412 partite, solida)
  - Base (mossa): Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Alapin» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 6,8% dei casi [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che attacca il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"openingId":"0c44576052","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":6.755156098103017,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":35.43438256658596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **d4** (6.3%, 23308 partite, solida)
  - Base (mossa): Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. Questa mossa porta alla posizione chiamata «Gambetto Smith-Morra» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:7]][[f:8]]. La mossa [[l:P:d2d4]] compare nel 10,1% delle partite tra giocatori sotto i 1000 [[f:9]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:c5d4]], compare nel 50,9% delle partite ed è anche quella dell'analisi [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"openingId":"d9824d8f36","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"a":"g1f3","b":"d2d4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [9] {"level":1,"percent":10.131417398026466,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [10] {"level":1,"percent":50.92898467131596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [11] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 3: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 250194 partite; vince il Bianco 47.3%, patta 9.2%, vince il Nero 43.5%
- Mosse più giocate: d6 37.6%, Nc6 32.7%, e6 19.0%, g6 6.6%, a6 2.7%
- La tua mossa: **d6** (regola: identita)
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":3,"percent":24.68451368698228,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":40.960886499533714,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 4: 1. e4 c5 2. Nc3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.19: Nc6 Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4
  - +0.22: a6 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Nb3
  - +0.27: d6 Nf3 a6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Nd5
- Fascia: 40001 partite; vince il Bianco 48.4%, patta 8.5%, vince il Nero 43.1%
- Mosse più giocate: Nc6 47.9%, e6 18.6%, d6 16.7%, g6 8.7%, a6 7.1%
- La tua mossa: **Nc6** (regola: identita)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 37,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:g1f3]], che compare nel 52,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1e2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"fb842f0b39","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":37.584,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":1,"percent":52.803538861511,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 5: 1. e4 c5 2. c3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Nf6 e5 Nd5 Nf3 d6 d4 cxd4 cxd4 Nc6 Bc4
  - +0.14: d5 exd5 Qxd5 d4 Nc6 Nf3 e6 Na3 Nf6 Be3
  - +0.14: Nc6 d4 d5 exd5 Qxd5 Nf3 e6 Na3 Nf6 Be3
  - +0.21: e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Qh5
  - +0.21: e6 d4 d5 e5 Nc6 Nf3 Bd7 Be2 Nge7 O-O
- Fascia: 28412 partite; vince il Bianco 47.1%, patta 10.4%, vince il Nero 42.4%
- Mosse più giocate: Nf6 35.2%, d5 33.0%, e6 10.1%, Nc6 6.6%, g6 6.0%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g8f6]] si vede nel 7,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e4e5]], compare nel 65,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":7.747538337368846,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":65.40899738642051,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 6: 1. e4 c5 2. d4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: cxd4 Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3
  - +0.60: e6 d5 Nf6 Nc3 d6 Nf3 exd5 exd5 Be7 Be2
  - +0.76: g6 dxc5 Bg7 Nc3 Bxc3+ bxc3 Nf6 e5 Ne4 Bc4
  - +0.80: a6 d5 g6 c4 Bg7 Nc3 d6 Bd3 e6 Nf3
  - +1.00: d5 dxc5 Nf6 exd5 Qxd5 Qxd5 Nxd5 Bc4 Be6 Nf3
- Fascia: 23531 partite; vince il Bianco 46.2%, patta 8.2%, vince il Nero 45.6%
- Mosse più giocate: cxd4 96.3%, e6 1.5%, Nc6 0.9%, d6 0.6%, g6 0.3%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e7e6]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 50,9% delle partite [[f:5]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:d1d4]]: la trovi nell'81,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:7]], che attacca il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"e7e6","distacco":"sensibile","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":50.92898467131596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":1,"percent":81.2040156776456,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 7: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 94040 partite; vince il Bianco 47.6%, patta 9.0%, vince il Nero 43.4%
- Mosse più giocate: d4 69.8%, Bb5+ 12.5%, c3 6.9%, Bc4 3.6%, Nc3 3.4%
- Avversario: **d4** (69.8%, 65651 partite, solida)
  - Base (mossa): Il Bianco spinge in d4: il pedone occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:3]].
  - Approfondita: Ecco la spinta al centro del Bianco: pedone in d4, con un occhio su e5 [[f:1]][[f:2]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:b1c3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Bb5+** (12.5%, 11753 partite, solida)
  - Base (mossa): L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:f1b5]] si vede nel 6,6% delle partite [[f:8]]. Aspettati [[l:Q:c8d7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 62,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"openingId":"168ba02f1c","pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":6.5584508201217835,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [9] {"level":3,"percent":62.88942830836193,"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [10] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"}
- Avversario: **c3** (6.9%, 6458 partite, solida)
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 9,4% dei casi [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 44,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":9.35860442152614,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c3"} [7] {"level":3,"percent":44.413248566603194,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Bc4** (3.6%, 3342 partite, solida)
  - Base (mossa): L'alfiere bianco si mette in c4, guarda d5 e libera la strada all'arrocco [[f:1]][[f:2]][[f:3]]. Tu rispondi con [[l:Q:g8f6]] e vai sul pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 [[f:1]][[f:2]]. Ora tra il re e la torre non restano pezzi e l'arrocco corto è pronto [[f:3]]. La risposta del repertorio è [[l:Q:g8f6]]: il cavallo esce e attacca e4, che nessun pezzo protegge [[f:5]][[f:4]]. È anche la mossa più giocata qui [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"level":2,"percent":33.943120558686594,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}
- Avversario: **Nc3** (3.4%, 3157 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:b1c3]] si gioca nel 23,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":23.076144700227673,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":35.44834490958013,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 8: 1. e4 c5 2. Nc3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: Nge2 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - +0.20: Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - 0.00: Bb5 Nd4 Nf3 a6 Bd3 e6 O-O Nc6 Be2 Nd4
  - 0.00: g3 g6 Nge2 Bg7 d3 e6 Bg2 d6 Be3 Nge7
  - 0.00: a4 e6 Nf3 d5 exd5 exd5 Bb5 Ne7 d4 a6
- Fascia: 19163 partite; vince il Bianco 48.0%, patta 8.8%, vince il Nero 43.2%
- Mosse più giocate: f4 33.9%, Bb5 25.3%, g3 19.6%, Nf3 9.5%, Nge2 4.8%
- Avversario: **f4** (33.9%, 6494 partite, solida)
  - Base (mossa): Il pedone in f4 tiene d'occhio la casa e5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Grand Prix» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in f4 tiene d'occhio la casa e5 al centro [[f:1]]. Ora il cavallo in c6 non ha più libera la casa e5, controllata dal pedone in f4 [[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Grand Prix» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:g1e2]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f2f4]] compare nel 31,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g7g6]], compare nel 32,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"kind":"controlla-casa","params":{"casa":"e5","chi":"c6","da":"f4","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [3] {"openingId":"029c8b09e7","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [6] {"a":"g1e2","b":"f2f4","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":31.831961888263315,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"level":4,"percent":32.7446478017154,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"}
- Avversario: **Bb5** (25.3%, 4842 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in b5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in b5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:g1e2]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:f1b5]] compare nel 13,8% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c6d4]], compare nel 29,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1b5"} [2] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [4] {"a":"g1e2","b":"f1b5","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":13.801623524447256,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1b5"} [6] {"level":4,"percent":29.431626336522225,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [7] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"c6d4"}
- Avversario: **g3** (19.6%, 3753 partite, solida)
  - Base (mossa): Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Fianchetto Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Fianchetto Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1e2]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:g2g3]] compare nel 15,7% delle partite tra giocatori da 1800 a 2199 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g7g6]], compare nel 41% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g2g3"} [2] {"openingId":"94dea94400","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"nome"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g2g3","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":15.703323672141343,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g2g3"} [7] {"level":4,"percent":41.015514809590975,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"}
- Avversario: **Nf3** (9.5%, 1821 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 52,8% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 21,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:8]], che occupa la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":52.803538861511,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":1,"percent":21.0813587619598,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [9] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"}
- Avversario: **Nge2** (4.8%, 923 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da e2 controlla la casa d4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Closed, Chameleon Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da e2 controlla la casa d4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Closed, Chameleon Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1e2]] compare nel 4,8% delle partite tra giocatori da 2200 in su [[f:7]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 42,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c6d4]] [[f:9]], che occupa la casa d4 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e2","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"} [3] {"openingId":"5eef30cc98","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [6] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":4.816573605385378,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1e2"} [8] {"level":5,"percent":42.43346007604563,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6d4"} [10] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c6d4"}

## Posizione 9: 1. e4 c5 2. c3 Nf6

- FEN: `rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e5 Nd5 Nf3 d6 d4 cxd4 Bc4 Nb6 Bb3 Nc6
  - -0.04: Qc2 Qc7 g3 d5 exd5 Nxd5 Bg2 e6 Nf3 Nc6
  - -0.05: Bd3 e5 Nf3 Nc6 O-O d5 Bb5 dxe4 Nxe5 Qc7
  - -0.20: d3 g6 g3 Nc6 Bg2 d5 exd5 Nxd5 Nf3 Bg7
  - -0.25: Qa4 Qc7 Nf3 Qc6 Qxc6 Nxc6 e5 Nd5 Na3 f6
- Fascia: 9998 partite; vince il Bianco 45.8%, patta 10.8%, vince il Nero 43.4%
- Mosse più giocate: e5 93.3%, d3 2.3%, Bd3 1.4%, Qc2 1.1%, f3 0.8%
- Avversario: **e5** (93.3%, 9324 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 65,4% delle partite [[f:6]]. Aspettati [[l:Q:f6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 96,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":65.40899738642051,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":3,"percent":96.12112963593059,"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f6d5"}

## Posizione 10: 1. e4 c5 2. d4 cxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3 Bb4
  - 0.00: Qxd4 Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6
  - -0.12: c3 dxc3 Nxc3 Nc6 Nf3 e6 Be2 Nf6 O-O Qc7
  - -0.43: Ne2 Nf6 Qxd4 Nc6 Qd3 d5 exd5 Qxd5 Nec3 Qe5+
  - -0.54: Bd3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Qxd4 Nf6 exd5 Nc6
- Fascia: 22642 partite; vince il Bianco 45.9%, patta 8.2%, vince il Nero 45.8%
- Mosse più giocate: c3 73.2%, Qxd4 17.3%, Nf3 8.8%, f4 0.3%, Bc4 0.3%
- Avversario: **c3** (73.2%, 16571 partite, solida)
  - Base (mossa): Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Gambetto Smith-Morra» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 37,6% dei casi [[f:7]]. Aspettati [[l:Q:d4c3]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 72,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"openingId":"8a61a5c571","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":37.62693679194673,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":72.65261827111874,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"}
- Avversario: **Qxd4** (17.3%, 3917 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Da d4 la donna protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d1d4]] compare nell'81,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nell'83,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":81.2040156776456,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":1,"percent":83.16021537287489,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Nf3** (8.8%, 1985 partite, solida)
  - Base (mossa): Il cavallo in f3 attacca il pedone in d4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il cavallo in f3 attacca il pedone in d4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Morphy Gambit» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d1d4]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g1f3]] si gioca nell'8,8% dei casi [[f:8]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:b8c6]], che compare nel 45,4% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:10]], che difende il pedone in d4 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"648f658814","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":8.76689338397668,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [9] {"level":5,"percent":45.436207766011094,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [11] {"kind":"difende","params":{"attaccante":"d1","casa":"d4","chi":"q","con":"p","da":"e5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e5"}

## Posizione 11: 1. e4 c5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.28: cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.93: Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2 Nc6 Nb3
  - +0.94: Nd7 d5 g6 Nc3 Bg7 Be2 Ne5 Nxe5 Bxe5 O-O
  - +0.98: Qa5+ Bd2 Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2
- Fascia: 65707 partite; vince il Bianco 47.9%, patta 8.7%, vince il Nero 43.3%
- Mosse più giocate: cxd4 98.9%, Nf6 0.8%, c4 0.1%, Nc6 0.0%, Bg4 0.0%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il tuo cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]][[f:2]]. Un contrattacco al centro.
  - Approfondita: Invece di pensare al pedone in d4, contrattacchi: il cavallo in f6 punta il pedone in e4, rimasto senza difesa [[f:1]]. Da f6 il cavallo controlla le case d5 ed e4 [[f:2]][[f:3]]. Non è l'unica strada: [[l:P:c5d4]] è quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco può difendersi sviluppando, con [[l:Q:b1c3]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c5d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 12: 1. e4 c5 2. Nf3 d6 3. Bb5+

- FEN: `rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.14: Bd7 Bxd7+ Nxd7 c4 e6 Nc3 a6 O-O Qa5 Qe2
  - +0.16: Nd7 c4 e5 Nc3 Ne7 d3 a6 Ba4 Nc6 a3
  - +0.33: Nc6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 11749 partite; vince il Bianco 48.5%, patta 10.9%, vince il Nero 40.7%
- Mosse più giocate: Bd7 54.4%, Nd7 37.7%, Nc6 7.9%, Qd7 0.0%
- La tua mossa: **Bd7** (regola: identita)
  - Base (mossa): L'alfiere esce in d7 e da lì ferma lo scacco [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in d7 e da lì ferma lo scacco [[f:1]][[f:2]]. L'alfiere in d7 attacca l'alfiere in b5, che nessun pezzo protegge [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c8d7]] compare nel 62,9% delle partite [[f:8]]. Aspettati [[l:Q:b5d7]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 70% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [2] {"kind":"para-scacco","params":{"a":"d7","modo":"in-mezzo","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [3] {"kind":"attacca","params":{"casa":"b5","con":"b","da":"d7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [4] {"openingId":"a465f5c731","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"} [7] {"a":"c8d7","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":62.88942830836193,"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [9] {"level":3,"percent":70.01251364519823,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d7"} [10] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d7"}

## Posizione 13: 1. e4 c5 2. Nf3 d6 3. c3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 h3 Nc6 Bd3 e5 Bc2 d5 exd5 Qxd5 Qe2
  - +0.52: Qa5 d4 cxd4 b4 Qc7 cxd4 d5 Nbd2 e6 a3
  - +0.54: g6 d4 Nf6 Bd3 Bg7 O-O cxd4 cxd4 Bg4 Nbd2
- Fascia: 6519 partite; vince il Bianco 46.2%, patta 9.3%, vince il Nero 44.6%
- Mosse più giocate: Nf6 86.1%, Nc6 5.0%, g6 3.0%, e5 2.0%, e6 1.4%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d2d3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 21,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d8a5","distacco":"sensibile","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":44.413248566603194,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":21.408919779901538,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 14: 1. e4 c5 2. Nf3 d6 3. Bc4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 e6 O-O a6 d4 cxd4 Nxd4 Be7 a4
  - +0.13: e6 O-O Nf6 Re1 Nc6 Bf1 Be7 c3 e5 d4
  - +0.23: a6 O-O Nf6 Re1 e6 Bf1 Be7 c3 O-O d4
  - +0.28: Nc6 d4 cxd4 Nxd4 e5 Nf3 Be6 Bd5 Nf6 c4
  - +0.33: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 d5 Bb5+
- Fascia: 3408 partite; vince il Bianco 45.2%, patta 7.3%, vince il Nero 47.5%
- Mosse più giocate: Nf6 46.7%, e6 33.3%, Nc6 15.7%, g6 1.8%, a6 1.6%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e attacca subito il pedone in e4, che nessuno protegge [[f:1]]. Il Nero sviluppa e nello stesso tempo mette il Bianco al lavoro [[f:2]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4 e guarda anche la casa d5 [[f:1]][[f:3]]. Il Bianco può proteggere quel pedone con [[l:Q:b1c3]] o con [[l:Q:d2d3]] [[f:4]][[f:5]][[f:6]][[f:7]]. Occhio anche a [[l:Q:f3g5]], che attacca il pedone in f7 [[f:9]]. Se il Bianco gioca [[l:Q:f3g5]], una possibile continuazione è [[l:rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:e7e6]] [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"level":3,"percent":29.442465591270565,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [5] {"level":3,"percent":32.197316172909915,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [7] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [8] {"level":3,"percent":14.574881358485692,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"f3g5"} [9] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [10] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 15: 1. e4 c5 2. Nf3 d6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: a6 d4 cxd4 Nxd4 Nf6 Be2 e5 Nb3 Be7 O-O
  - +0.18: Nf6 d4 cxd4 Nxd4 a6 Be2 e5 Nb3 Be7 O-O
  - +0.22: e5 Bc4 Nc6 d3 h6 O-O Be7 Nd5 Nf6 c3
- Fascia: 3771 partite; vince il Bianco 48.5%, patta 8.1%, vince il Nero 43.5%
- Mosse più giocate: Nf6 62.7%, Nc6 16.5%, a6 9.0%, g6 5.0%, e6 3.1%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a7a6]] compare nel 5% delle partite tra giocatori sotto i 1000 [[f:5]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 43,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":4.974657405669232,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":1,"percent":43.86281588447653,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 16: 1. e4 c5 2. Nc3 Nc6 3. f4

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.09: g6 Nf3 Bg7 a4 b6 Be2 Nh6 d3 e6 Nb5
  - 0.00: e6 Nf3 Nh6 Bb5 Nd4 Nxd4 cxd4 Ne2 f5 Nxd4
  - 0.00: Nh6 Nf3 e6 Bb5 Nd4 Nxd4 cxd4 Ne2 f5 Nxd4
- Fascia: 6552 partite; vince il Bianco 46.8%, patta 8.1%, vince il Nero 45.1%
- Mosse più giocate: g6 58.5%, e6 26.1%, d6 11.5%, e5 1.4%, a6 1.1%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 32,7% delle partite [[f:5]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'86,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":32.7446478017154,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":86.2948402948403,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 17: 1. e4 c5 2. Nc3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd4 Nf3 a6 Bd3 e6 O-O Nc6 Be2 Nd4
  - +0.25: g6 Bxc6 bxc6 d3 Bg7 Nge2 d6 h3 Nh6 Be3
  - +0.25: e6 Bxc6 bxc6 d3 d5 Qe2 Ba6 Nf3 c4 O-O
  - +0.25: Qc7 Nge2 Nd4 Bd3 Nc6 Nd5 Qd8 O-O g6 Bb5
  - +0.27: h6 f4 Nd4 Bd3 g6 Nge2 Bg7 Nxd4 cxd4 Ne2
- Fascia: 4842 partite; vince il Bianco 50.0%, patta 9.3%, vince il Nero 40.8%
- Mosse più giocate: Nd4 58.0%, g6 18.4%, e6 9.4%, d6 5.4%, a6 2.9%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il cavallo occupa d4, una casa del centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo occupa d4, una casa del centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c6d4]] compare nel 29,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:g1f3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 46,8% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b5c4]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"c6d4"} [2] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"c6d4"} [4] {"a":"c6d4","b":"g7g6","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":29.431626336522225,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [6] {"level":4,"percent":46.82973490024597,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"b5c4"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"b5c4"}

## Posizione 18: 1. e4 c5 2. Nc3 Nc6 3. g3

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: g6 Bg2 d6 Nge2 Bg7 d3 Nf6 h3 Rb8 a4
  - 0.00: d6 Nge2 e5 Bg2 g6 Nd5 Bg7 Nec3 Nge7 d3
  - 0.00: Nf6 Bg2 g6 Nge2 Bg7 O-O d6 Nd5 O-O c3
- Fascia: 3754 partite; vince il Bianco 46.1%, patta 9.6%, vince il Nero 44.3%
- Mosse più giocate: g6 70.5%, e6 10.3%, d6 6.4%, e5 5.5%, Nf6 5.0%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g7g6]] compare nel 41% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1g2]]: la trovi nel 96,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1e2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"e21279b131","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"nome"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":41.015514809590975,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":4,"percent":96.44916033085471,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [9] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 19: 1. e4 c5 2. Nc3 Nc6 3. Nf3

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: e5 Bc4 Be7 O-O d6 Nd5 Nf6 Nxf6+ Bxf6 c3
  - +0.23: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O Bb3
  - +0.29: e6 d4 cxd4 Nxd4 Qc7 Be3 a6 Qf3 b5 Nxc6
  - +0.30: Qc7 d4 cxd4 Nxd4 e6 Be2 a6 Nxc6 bxc6 Qd3
  - +0.36: a6 d4 cxd4 Nxd4 e6 Be2 Qc7 Nxc6 bxc6 Qd3
- Fascia: 5251 partite; vince il Bianco 49.6%, patta 9.0%, vince il Nero 41.4%
- Mosse più giocate: g6 36.1%, e6 18.1%, e5 15.6%, Nf6 14.4%, d6 12.7%
- La tua mossa: **e5** (regola: identita)
  - Base (mossa): Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Closed, Anti-Sveshnikov Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g7g6]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:e7e5]] compare nel 16,5% delle partite tra giocatori sotto i 1000 [[f:8]]. Aspettati [[l:Q:f1c4]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 46,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"openingId":"c3a742ac70","pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"g7g6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":16.45155076093238,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e5"} [9] {"level":1,"percent":46.56467315716273,"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 20: 1. e4 c5 2. Nc3 Nc6 3. Nge2

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.22: Nd4 d3 g6 Nxd4 cxd4 Ne2 e5 c3 Bg7 cxd4
  - +0.24: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O Qe2
  - +0.36: Nf6 d4 cxd4 Nxd4 e5 Ndb5 d6 Nd5 Nxd5 exd5
- Fascia: 1315 partite; vince il Bianco 49.7%, patta 10.6%, vince il Nero 39.7%
- Mosse più giocate: g6 42.4%, Nf6 16.7%, e6 16.2%, e5 11.3%, d6 9.8%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g7g6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:c6d4]] compare nel 2,7% delle partite tra giocatori da 2200 in su [[f:5]]. L'analisi risponde con [[l:Q:e2d4]] [[f:6]], che prende il cavallo in d4 [[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"pos":"r1bqkbnr/pp1ppppp/8/2p5/3nP3/2N5/PPPPNPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6d4"} [4] {"a":"c6d4","b":"g7g6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":2.6615969581749046,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c6d4"} [6] {"pos":"r1bqkbnr/pp1ppppp/8/2p5/3nP3/2N5/PPPPNPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2d4"} [7] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkbnr/pp1ppppp/8/2p5/3nP3/2N5/PPPPNPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2d4"}

## Posizione 21: 1. e4 c5 2. c3 Nf6 3. e5

- FEN: `rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.06: Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5
  - +0.68: Ng8 d4 Nc6 Nf3 cxd4 cxd4 d5 Qb3 e6 Nc3
  - +2.61: d5 exf6 gxf6 d4 e5 Nf3 Nc6 Be3 Qb6 Qb3
  - +2.61: Ne4 d3 Nxf2 Kxf2 d6 Nf3 Nc6 Qe1 Be6 Nbd2
  - +2.65: Nc6 exf6 gxf6 d4 d5 dxc5 e5 b4 Bg7 b5
- Fascia: 9323 partite; vince il Bianco 46.2%, patta 11.0%, vince il Nero 42.8%
- Mosse più giocate: Nd5 99.9%, Ng8 0.1%, Ne4 0.0%, d5 0.0%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6g8]], che resta più indietro [[f:4]][[f:5]]. [[l:P:f6d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 96,1% delle partite [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 65,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"f6g8","distacco":"sensibile","pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":96.12112963593059,"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":3,"percent":65.91763613040209,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 22: 1. e4 c5 2. d4 cxd4 3. c3

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.09: dxc3 Nxc3 d6 Nf3 Nc6 Bc4 a6 Bf4 Nf6 O-O
  - 0.00: e5 Nf3 Nc6 cxd4 exd4 Nxd4 Bb4+ Nc3 Nf6 Bc4
  - 0.00: Nf6 e5 Nd5 cxd4 d6 Nf3 Nc6 Bc4 Nb6 Bb5
  - +0.10: d5 exd5 Qxd5 cxd4 e5 Nf3 exd4 Qxd4 Nf6 Nc3
  - +0.22: a6 cxd4 d5 exd5 Nf6 Nf3 Nxd5 Bc4 e6 O-O
- Fascia: 16570 partite; vince il Bianco 46.3%, patta 8.1%, vince il Nero 45.7%
- Mosse più giocate: dxc3 53.2%, Nf6 17.8%, d3 11.8%, d5 8.6%, e5 2.5%
- La tua mossa: **dxc3** (regola: identita)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Smith-Morra accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Smith-Morra accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d4c3]] compare nel 72,7% delle partite [[f:6]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'86,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d4c3"} [2] {"openingId":"a2cf2512de","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"} [5] {"a":"d4c3","b":"e7e5","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":72.65261827111874,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [7] {"level":3,"percent":86.33570939737172,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 23: 1. e4 c5 2. d4 cxd4 3. Qxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Nc6 Qd3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - 0.00: Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - +0.10: d6 Nc3 Nc6 Qd2 e6 b3 Nf6 Bb2 d5 exd5
- Fascia: 3917 partite; vince il Bianco 43.8%, patta 9.8%, vince il Nero 46.4%
- Mosse più giocate: Nc6 91.4%, Nf6 4.6%, e6 1.6%, d6 1.6%, a6 0.6%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:g8f6]] si gioca nel 3,6% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:e4e5]], che compare nel 37% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d4a4]] [[f:8]], che controlla la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":3.557044134480858,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":1,"percent":37.03703703703704,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"d4a4"} [9] {"kind":"controlla-centro","params":{"case":"d4","da":"a4","pezzo":"q"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"d4a4"}

## Posizione 24: 1. e4 c5 2. d4 cxd4 3. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.06: e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6
  - +0.25: Nf6 e5 Nd5 Qxd4 e6 Qd2 Nc6 a3 d6 c4
  - +0.26: d6 Nxd4 Nf6 Nc3 a6 h3 e6 g4 d5 exd5
  - +0.27: a6 Be2 Nc6 Nxd4 e5 Nb3 Nf6 Bg5 Bb4+ c3
  - +0.27: Nc6 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5
- Fascia: 1983 partite; vince il Bianco 48.2%, patta 6.6%, vince il Nero 45.3%
- Mosse più giocate: Nc6 45.4%, d6 17.2%, e5 11.7%, e6 9.1%, Nf6 6.8%
- La tua mossa: **d6** (regola: identita)
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Ora il cavallo in f3 non ha più libera la casa e5, controllata dal pedone in d6 [[f:3]]. Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:e7e5]], e questa mossa resta poco indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d7d6]] si gioca nel 17,2% dei casi [[f:8]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 92,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"openingId":"6a23813974","pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":5,"percent":17.246596066565807,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [9] {"level":5,"percent":92.59429270905058,"pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [10] {"pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 25: 1. e4 c5 2. Nf3 d6 3. d4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.39: Nc3 cxd4 Nxd4 a6 f3 e5 Nb3 Be6 Be3 Be7
  - +0.33: dxc5 Nxe4 cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7
  - +0.20: Bb5+ Bd7 Bxd7+ Qxd7 dxc5 Nxe4 cxd6 Nxd6 Nc3 Nc6
  - +0.10: Bd3 cxd4 Nxd4 Nc6 Nxc6 bxc6 O-O g6 h3 Bg7
  - 0.00: e5 dxe5 Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5
- Fascia: 549 partite; vince il Bianco 44.6%, patta 11.8%, vince il Nero 43.5%
- Mosse più giocate: Nc3 72.7%, dxc5 15.3%, Bd3 4.9%, e5 3.3%, Bb5+ 2.9%
- Avversario: **Nc3** (72.7%, 399 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":34.35840707964602,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **dxc5** (15.3%, 84 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in c5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6e4]] [[f:2]].
  - Approfondita: Il pedone bianco lascia d4 e prende in c5 [[f:1]]. Tranquillo: quel pedone si può riprendere [[f:1]]. La tua mossa è [[l:Q:f6e4]]: il cavallo se la prende prima con il pedone in e4 [[f:5]]. La prima scelta dell'analisi per il Bianco era [[l:P:b1c3]], con una differenza minima [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c5"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"}
- Avversario: **Bd3** (4.9%, 27 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f1d3]] si vede nel 5,1% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 69,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1d3","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":5.056734089787864,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":69.63562753036437,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 26: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7

- FEN: `rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.25: Bxd7+ Qxd7 c4 e5 Nc3 Be7 O-O Nc6 d3 Bd8
  - +0.08: c4 Nc6 d4 cxd4 Nxd4 g6 Nc3 Nf6 h3 Nxd4
  - +0.05: a4 Nf6 Nc3 g6 d4 cxd4 Nxd4 Bg7 Be3 O-O
- Fascia: 6387 partite; vince il Bianco 48.7%, patta 11.9%, vince il Nero 39.4%
- Mosse più giocate: Bxd7+ 84.5%, a4 8.2%, c4 4.8%, Qe2 1.2%, Nc3 0.7%
- Avversario: **Bxd7+** (84.5%, 5394 partite, solida)
  - Base (mossa): Il Bianco prende in d7 un alfiere con un suo alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d7 un alfiere con un suo alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c2c4]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b5d7]] compare nel 70% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:b8d7]], compare nel 64,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [2] {"kind":"scacco","params":{"da":"d7","pezzo":"b"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [3] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d7"} [5] {"a":"b5d7","b":"c2c4","distacco":"piccolo","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":70.01251364519823,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d7"} [7] {"level":3,"percent":64.27674869727284,"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8d7"}
- Avversario: **a4** (8.2%, 523 partite, solida)
  - Base (mossa): Il pedone in a4 difende l'alfiere in b5, che l'alfiere in d7 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in a4 difende l'alfiere in b5, che l'alfiere in d7 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:b5d7]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:a2a4]] si vede nell'8,2% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:g8f6]], compare nel 36,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d7","casa":"b5","chi":"b","con":"p","da":"a4","pezzo":"b","stato":"attaccato"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"a2a4"} [2] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d7"} [4] {"a":"b5d7","b":"a2a4","distacco":"piccolo","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":8.188507906685455,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"a2a4"} [6] {"level":5,"percent":36.32887189292543,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 27: 1. e4 c5 2. Nf3 d6 3. c3 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: h3 Nc6 Bd3 e5 Bc2 d5 exd5 Qxd5 Qe2 Be6
  - 0.00: Bc4 Nxe4 Qa4+ Nc6 Bxf7+ Kxf7 Qxe4 d5 Ng5+ Kg8
  - 0.00: Be2 g6 O-O Bg7 d3 O-O Nbd2 Nc6 d4 cxd4
  - 0.00: Bd3 Bg4 h3 Bh5 Bc2 Nc6 d4 cxd4 cxd4 Bxf3
  - 0.00: Qe2 Nc6 d4 cxd4 cxd4 d5 e5 Ne4 Nc3 Qa5
- Fascia: 5616 partite; vince il Bianco 45.2%, patta 9.3%, vince il Nero 45.4%
- Mosse più giocate: Be2 36.0%, Bd3 16.3%, h3 15.4%, Qc2 7.7%, e5 7.0%
- Avversario: **Be2** (36.0%, 2024 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:h2h3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1e2]] compare nel 23,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 40,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:8]], che lasciando g7 apre la strada all'alfiere in f8 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [5] {"a":"h2h3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":23.52687071020591,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":4,"percent":40.5087419482056,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [9] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"g7g6"}
- Avversario: **Bd3** (16.3%, 916 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d3 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:h2h3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:f1d3]] si vede nel 16,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8c6]], compare nel 36% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [6] {"a":"h2h3","b":"f1d3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":16.31054131054131,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1d3"} [8] {"level":5,"percent":36.03020496224379,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **h3** (15.4%, 866 partite, solida)
  - Base (mossa): Il pedone in h3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in h3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f1c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:h2h3]] compare nel 15,4% delle partite tra giocatori da 2200 in su [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 43,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g7g6]] [[f:7]], che lasciando g7 apre la strada all'alfiere in f8 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"h3","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"h2h3"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"f1c4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":15.42022792022792,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [6] {"level":5,"percent":43.90519187358917,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [8] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 28: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: Nc3 a6 d4 cxd4 Nxd4 e6 O-O Be7 a4 Nc6
  - 0.00: c3 Nxe4 Qa4+ Nd7 Bxf7+ Kxf7 Qxe4 Nf6 Qc4+ e6
  - -0.02: Qe2 Nc6 h3 g6 O-O Bg7 Rd1 O-O d4 cxd4
  - -0.05: d3 e6 O-O Be7 a4 Nc6 Bb3 Na5 Ba2 a6
  - -0.13: Bb5+ Bd7 Bxd7+ Qxd7 d3 e6 h3 Be7 Bf4 Nc6
- Fascia: 1595 partite; vince il Bianco 44.9%, patta 7.5%, vince il Nero 47.6%
- Mosse più giocate: d3 47.3%, Nc3 22.9%, e5 14.0%, c3 5.1%, Qe2 3.8%
- Avversario: **d3** (47.3%, 754 partite, solida)
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d2d3]] si gioca nel 24,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 40,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":24.54488805804068,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [7] {"level":2,"percent":40.255312400888045,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"}
- Avversario: **Nc3** (22.9%, 366 partite, solida)
  - Base (mossa): Il cavallo in c3 protegge il pedone in e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:e7e6]], che sorveglia d5 con un pedone [[f:4]].
  - Approfondita: Esce il secondo cavallo, in c3: serve a difendere e4 e a guardare d5 [[f:1]][[f:2]][[f:3]]. Molti giocatori qui fanno [[l:Q:g7g6]], ma è un errore [[f:5]][[f:6]]. Il guaio si vede in [[l:rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -:e4e5]], con il pedone bianco che avanza [[f:7]]. Tu invece gioca [[l:Q:e7e6]], con il pedone che controlla d5 [[f:4]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [5] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 29: 1. e4 c5 2. Nf3 d6 3. Nc3 a6

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: d4 cxd4 Nxd4 Nf6 Be3 e5 Nb3 Be6 h3 Nbd7
  - +0.12: h3 e5 Bc4 b5 Bd5 Ra7 a3 Nf6 d3 Be7
  - +0.12: g3 e5 d3 Nc6 Nd5 g6 h4 h6 Nd2 Nce7
  - +0.10: a4 Bg4 Be2 Nc6 h3 Bxf3 Bxf3 g6 O-O Bg7
- Fascia: 459 partite; vince il Bianco 47.9%, patta 8.9%, vince il Nero 43.1%
- Mosse più giocate: d4 54.7%, a4 22.7%, g3 5.4%, Bc4 5.0%, d3 4.6%
- Avversario: **d4** (54.7%, 251 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:h2h3]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 40,5% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 92,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"h2h3","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":40.53495580300769,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **a4** (22.7%, 104 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. La prima scelta dell'analisi è [[l:P:d2d4]], con una differenza piccola rispetto a questa [[f:2]][[f:3]]. La mossa [[l:P:a2a4]] compare nel 22,7% delle partite tra giocatori da 2200 in su [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:g8f6]], che compare nel 54,9% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:c8g4]] [[f:6]], che inchioda il cavallo in f3 alla donna [[f:7]].
  - Fatti: [1] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [3] {"a":"d2d4","b":"a2a4","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [4] {"level":5,"percent":22.657952069716774,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"a2a4"} [5] {"level":5,"percent":54.86725663716814,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [6] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8g4"} [7] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8g4"}

## Posizione 30: 1. e4 c5 2. Nc3 Nc6 3. f4 g6

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.14: Nf3 Bg7 a4 a6 d3 d6 Be2 e6 O-O Nge7
  - -0.18: a4 Bg7 Nf3 a6 d3 d6 Be2 e6 O-O Nge7
  - -0.21: d3 Bg7 Nf3 d6 a4 e6 g3 Nge7 Bg2 b6
- Fascia: 3945 partite; vince il Bianco 46.6%, patta 8.4%, vince il Nero 45.1%
- Mosse più giocate: Nf3 91.6%, Bc4 4.1%, Bb5 3.0%, d3 0.4%, g3 0.3%
- Avversario: **Nf3** (91.6%, 3612 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a2a4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nell'86,3% delle partite [[f:6]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 94,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"a2a4","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":86.2948402948403,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":4,"percent":94.30416600497591,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 31: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4

- FEN: `r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bc4 a6 a4 Nf6 Nge2 e6 O-O d5 exd5 exd5
  - 0.00: Nf3 a6 Bd3 g6 Nxd4 cxd4 Ne2 d5 c3 dxc3
  - 0.00: a4 a6 Bc4 Nf6 Nge2 e6 O-O d5 exd5 exd5
  - -0.08: Nge2 a6 Bc4 b5 Bd5 Rb8 a3 Nf6 Ba2 e6
  - -0.10: Bd3 g6 Nf3 Bg7 O-O Nf6 Nxd4 cxd4 Nb5 d5
- Fascia: 2806 partite; vince il Bianco 47.2%, patta 10.0%, vince il Nero 42.8%
- Mosse più giocate: Nf3 60.4%, Bc4 32.6%, a4 2.4%, f4 1.6%, Nge2 1.3%
- Avversario: **Nf3** (60.4%, 1694 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:b5c4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 60,4% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:d4b5]]: la trovi nel 36,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a7a6]] [[f:9]], che attacca l'alfiere in b5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"b5c4"} [6] {"a":"b5c4","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":60.370634354953665,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":5,"percent":36.41114982578397,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d4b5"} [9] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"a7a6"} [10] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"a7a6"}
- Avversario: **Bc4** (32.6%, 914 partite, solida)
  - Base (mossa): Da c4 l'alfiere controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Da c4 l'alfiere controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:b5c4]] si gioca nel 32,6% dei casi [[f:5]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 56,1% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"b5c4"} [2] {"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"b5c4"} [4] {"a":"b5c4","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":32.57305773342837,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"frequenza","uci":"b5c4"} [6] {"level":5,"percent":56.1269146608315,"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 32: 1. e4 c5 2. Nc3 Nc6 3. g3 g6

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Nge2 Bg7 Bg2 d6 d3 e6 Be3 Nge7 d4 Qb6
  - 0.00: d3 Bg7 Bg2 d6 Nge2 e6 Be3 Nge7 d4 Qb6
  - 0.00: Bg2 d6 Nge2 Bg7 d3 e6 Be3 Nge7 d4 Qb6
- Fascia: 2695 partite; vince il Bianco 45.7%, patta 9.6%, vince il Nero 44.7%
- Mosse più giocate: Bg2 97.5%, d3 1.4%, Nge2 0.4%, f4 0.3%, Nf3 0.2%
- Avversario: **Bg2** (97.5%, 2628 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g2 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:f1g2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 96,4% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 97,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"effetto","uci":"f1g2"} [2] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [4] {"a":"g1e2","b":"f1g2","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":96.44916033085471,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1g2"} [6] {"level":4,"percent":97.59303516558553,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 33: 1. e4 c5 2. Nc3 Nc6 3. Nf3 e5

- FEN: `r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.33: Bc4 d6 d3 Be7 Nd2 Nf6 Nf1 a6 a4 Bg4
  - +0.25: Nd5 d6 c3 Nf6 Bc4 Be7 d3 O-O Bd2 a6
  - +0.15: Bb5 d6 d3 Nf6 Bg5 Be7 Bc4 Rb8 a4 Nb4
  - +0.11: a4 Nf6 Bb5 d6 d3 Be7 Bg5 O-O Bxf6 Bxf6
- Fascia: 842 partite; vince il Bianco 46.2%, patta 10.3%, vince il Nero 43.5%
- Mosse più giocate: Bc4 65.1%, Bb5 16.7%, d3 5.3%, Nd5 3.1%, g3 3.1%
- Avversario: **Bc4** (65.1%, 548 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c3d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1c4]] compare nel 65,1% delle partite [[f:7]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 55,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"c3d5","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":65.08313539192399,"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":5,"percent":55.080213903743314,"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 34: 1. e4 c5 2. Nc3 Nc6 3. Nge2 Nd4

- FEN: `r1bqkbnr/pp1ppppp/8/2p5/3nP3/2N5/PPPPNPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: Nxd4 cxd4 Nb5 e5 Qh5 d6 Bc4 g6 Qf3 Be6
  - +0.16: d3 g6 Nxd4 cxd4 Ne2 e5 c3 Bg7 cxd4 exd4
  - +0.10: h4 h5 d3 Nf6 Bg5 d6 a4 Bd7 Nd5 g6
  - +0.09: b3 g6 Bb2 Bg7 Nxd4 Bxd4 g3 d6 Bg2 Nf6
- Fascia: 40 partite; vince il Bianco 37.5%, patta 10.0%, vince il Nero 52.5%
- Mosse più giocate: Nxd4 47.5%, d3 45.0%, Ng3 5.0%, f4 2.5%
- Fine della linea: dati-insufficienti

## Posizione 35: 1. e4 c5 2. c3 Nf6 3. e5 Nd5

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: d4 cxd4 Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5
  - +0.06: Nf3 d6 d4 cxd4 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5
  - +0.01: Bc4 Nb6 Bb3 d6 exd6 Qxd6 d4 cxd4 Nf3 Nc6
- Fascia: 9312 partite; vince il Bianco 46.2%, patta 11.0%, vince il Nero 42.8%
- Mosse più giocate: d4 66.2%, Nf3 24.4%, Bc4 7.5%, g3 1.1%, f4 0.4%
- Avversario: **d4** (66.2%, 6165 partite, solida)
  - Base (mossa): Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Il pedone in d4 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 65,9% delle partite [[f:8]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 74,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":65.91763613040209,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":74.7652505088975,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [10] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **Nf3** (24.4%, 2271 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d2d4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:g1f3]] si vede nel 15,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b8c6]], compare nel 46,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":15.276594167994368,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":46.74536986894834,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **Bc4** (7.5%, 695 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d2d4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:f1c4]] si gioca nel 7,5% dei casi [[f:6]]. Aspettati [[l:Q:d5b6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 76,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"attacca","params":{"casa":"d5","con":"b","da":"c4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"f1c4","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":7.463487972508591,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [7] {"level":5,"percent":76.83453237410072,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d5b6"}

## Posizione 36: 1. e4 c5 2. d4 cxd4 3. c3 dxc3

- FEN: `rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - -0.12: Nxc3 Nc6 Nf3 e6 Be2 Be7 O-O d6 Qb3 Nf6
  - -0.83: Bc4 cxb2 Bxb2 e6 Nf3 Na6 Nc3 b6 O-O Nc5
  - -0.85: Nf3 cxb2 Bxb2 e6 Bd3 Na6 O-O Nc5 Nc3 b6
- Fascia: 8816 partite; vince il Bianco 47.1%, patta 6.9%, vince il Nero 46.1%
- Mosse più giocate: Nxc3 95.3%, Bc4 3.8%, Nf3 0.8%, bxc3 0.1%, f4 0.0%
- Avversario: **Nxc3** (95.3%, 8400 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f1c4]], la differenza è sensibile [[f:6]][[f:7]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'86,3% delle partite [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 48,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"f1c4","distacco":"sensibile","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":86.33570939737172,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":3,"percent":48.37128906946078,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 37: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6

- FEN: `rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: Qa4 Nc6 Nc3 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nc3 Nc6 Qa4 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nf3 Nc6 Qd3 d5 exd5 Qxd5 Nc3 Qxd3 Bxd3 Nb4
- Fascia: 181 partite; vince il Bianco 43.1%, patta 15.5%, vince il Nero 41.4%
- Mosse più giocate: Nc3 58.6%, Qa4 22.7%, e5 6.6%, Qd3 5.5%, Bg5 1.7%
- Avversario: **Nc3** (58.6%, 106 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:d4a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 58,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8c6]], compare nel 73,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"d4a4"} [6] {"a":"d4a4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":58.5635359116022,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":5,"percent":73.23943661971832,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 38: 1. e4 c5 2. d4 cxd4 3. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.19: Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 Be2 Be7
  - 0.00: Qxd4 Nf6 Nc3 Nc6 Bb5 Bd7 Bxc6 Bxc6 Bg5 e6
  - 0.00: Bb5+ Bd7 Nxd4 Bxb5 Nxb5 a6 Nd4 Nf6 O-O g6
  - 0.00: Bc4 Nf6 Qxd4 g6 Ng5 e6 Nc3 Nc6 Qd3 a6
  - -0.07: c3 dxc3 Nxc3 Nc6 Bc4 a6 Bf4 e6 O-O Be7
- Fascia: 65355 partite; vince il Bianco 47.9%, patta 8.7%, vince il Nero 43.4%
- Mosse più giocate: Nxd4 92.6%, Qxd4 5.4%, c3 1.7%, Bc4 0.2%, Bb5+ 0.1%
- Avversario: **Nxd4** (92.6%, 60515 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:f3d4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 92,6% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 95,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":92.59429270905058,"pos":"rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":5,"percent":95.89780853136921,"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 39: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 1743 partite; vince il Bianco 48.5%, patta 8.0%, vince il Nero 43.5%
- Mosse più giocate: cxd4 98.6%, Qa5 0.7%, a6 0.2%, Bg4 0.2%, Nc6 0.1%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 40: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.26: Nxe4 cxd6 Nc6 Be3 Nxd6 Nc3 g6 Nb5 Bg7 c3
  - +0.45: Qa5+ Bd2 Qxc5 Nc3 g6 Be3 Qa5 Nd2 Bg7 Nb3
  - +1.34: Nc6 Nc3 Qa5 cxd6 Nxe4 Qd5 Nxc3 Qxa5 Nxa5 Bd2
  - +1.54: Nbd7 Nc3 Nxc5 e5 Nfe4 Nxe4 Nxe4 Qd5 Nc5 exd6
  - +1.85: e6 Nc3 Qa5 cxd6 Nxe4 Qd3 Nxd6 Bf4 Qb4 Qd4
- Fascia: 84 partite; vince il Bianco 35.7%, patta 14.3%, vince il Nero 50.0%
- Mosse più giocate: Nxe4 94.0%, Qa5+ 4.8%, Nc6 1.2%
- La tua mossa: **Nxe4** (regola: identita)
  - Base (mossa): Il cavallo prende il pedone in e4 e il materiale torna uguale [[f:1]]. Da lì attacca il pedone in c5, che non ha difensori [[f:2]].
  - Approfondita: Il cavallo arriva al centro e il materiale torna uguale [[f:1]]. Da e4 punta il pedone in c5, senza difesa [[f:2]], e intanto difende il pedone in d6 [[f:3]]. C'è anche [[l:P:d8a5]], poco indietro per l'analisi [[f:4]][[f:5]]. Per il Bianco una possibile continuazione è [[l:Q:c5d6]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"e4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"difende","params":{"attaccante":"c5","casa":"d6","chi":"p","con":"n","da":"e4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d8a5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"}

## Posizione 41: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Bd3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - +0.11: cxd4 Nxd4 Nc6 Be3 Ng4 Nxc6 bxc6 Bd2 g6 Bc3
  - +0.57: g6 e5 dxe5 dxe5 c4 Bxc4 Qxd1+ Kxd1 Ng4 Ke2
  - +0.69: Bg4 dxc5 dxc5 h3 Bxf3 Qxf3 Nc6 O-O a6 Qg3
- Fascia: 28 partite; vince il Bianco 42.9%, patta 10.7%, vince il Nero 46.4%
- Mosse più giocate: cxd4 92.9%, c4 3.6%, Bg4 3.6%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,6% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 77,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":69.63562753036437,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":4,"percent":77.33333333333333,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 42: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+

- FEN: `rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Nxd7 O-O Ngf6 Qe2 a6 Rd1 g6 c3 Bh6 c4
  - +0.23: Qxd7 c4 Nf6 Nc3 g6 d4 cxd4 Qxd4 Bg7 Qd3
  - +1.37: Kxd7 c3 Ke8 d4 e6 d5 Nf6 O-O e5 Qe2
- Fascia: 5393 partite; vince il Bianco 48.9%, patta 11.9%, vince il Nero 39.2%
- Mosse più giocate: Qxd7 63.5%, Nxd7 36.5%
- La tua mossa: **Nxd7** (regola: migliore)
  - Base (mossa): Con la presa dell'alfiere in d7 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con la presa dell'alfiere in d7 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8d7]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b8d7]] compare nel 64,3% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 50,5% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d1e2]] [[f:10]], che difende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"uguale","pezzo":"n","preso":"b","riprende":"no"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"para-scacco","params":{"a":"d7","modo":"prende","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [5] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8d7"} [7] {"a":"b8d7","b":"d8d7","distacco":"minimo","pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":64.27674869727284,"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [9] {"level":3,"percent":50.476528739714674,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [10] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [11] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"e2","pezzo":"p","stato":"scoperto"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 43: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. a4

- FEN: `rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 a6 Be2 e6 d4 cxd4 Nxd4 Be7 O-O
  - +0.08: a6 Bxd7+ Qxd7 d3 Nc6 O-O e6 Nbd2 Nf6 Nc4
  - +0.15: e6 d4 cxd4 Nxd4 Nf6 Bd3 Be7 O-O O-O Qe2
  - +0.22: Nc6 O-O Nf6 Re1 Rc8 d4 cxd4 Nxd4 g6 Nxc6
- Fascia: 523 partite; vince il Bianco 46.8%, patta 11.7%, vince il Nero 41.5%
- Mosse più giocate: Nf6 36.3%, a6 29.6%, Nc6 22.9%, g6 6.9%, Bxb5 2.5%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 36,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:b1c3]], che compare nel 48,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d1e2]] [[f:9]], che difende l'alfiere in b5 [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rn1qkb1r/pp1bpppp/3p1n2/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"a7a6","distacco":"minimo","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":36.32887189292543,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":5,"percent":48.4375,"pos":"rn1qkb1r/pp1bpppp/3p1n2/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rn1qkb1r/pp1bpppp/3p1n2/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"d7","casa":"b5","chi":"b","con":"q","da":"e2","pezzo":"b","stato":"attaccato"},"pos":"rn1qkb1r/pp1bpppp/3p1n2/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 44: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - 0.00: g6 O-O Bg7 Bb5+ Nc6 d4 Qb6 Bxc6+ Qxc6 Re1
  - 0.00: Bd7 Qc2 Qc7 O-O g6 Rd1 Bg7 d4 cxd4 Nxd4
  - +0.04: e5 Bb5+ Nbd7 O-O a6 Bxd7+ Bxd7 Re1 Be7 d4
  - +0.16: Nbd7 Qc2 Qc7 O-O a6 c4 Ne5 Nc3 e6 Rd1
  - +0.16: e6 O-O Nbd7 d3 a6 Nbd2 b5 a4 Bb7 d4
- Fascia: 2108 partite; vince il Bianco 46.3%, patta 9.2%, vince il Nero 44.5%
- Mosse più giocate: Nc6 39.4%, g6 30.9%, e6 8.8%, Bd7 7.0%, Nbd7 5.4%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:g7g6]] compare nel 18,1% delle partite tra giocatori da 1800 a 2199 [[f:5]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"c8d7","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":18.08860260286578,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":82.8673835125448,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 45: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Bd3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Nc6 h3 g6 O-O Bg7 Bc2 e5 d4 cxd4 cxd4
  - 0.00: Bg4 h3 Bh5 Bc2 Nc6 d4 cxd4 cxd4 Bxf3 gxf3
  - 0.00: g6 Bc2 Nc6 d4 cxd4 cxd4 Bg4 Be3 Qa5+ Nc3
  - +0.07: e5 O-O Be7 Bc2 Nc6 h3 Qb6 Na3 Be6 d3
  - +0.26: g5 Bc2 g4 Ng1 Bg7 d4 Nc6 dxc5 dxc5 Qxd8+
- Fascia: 927 partite; vince il Bianco 44.6%, patta 8.8%, vince il Nero 46.6%
- Mosse più giocate: Nc6 36.0%, g6 30.7%, Bg4 10.2%, e5 9.3%, e6 6.6%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8g4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8c6]] compare nel 36% delle partite [[f:6]]. Aspettati [[l:Q:d3c2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 53,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"c8g4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":36.03020496224379,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":53.470437017994854,"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d3c2"} [8] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d3c2"}

## Posizione 46: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. h3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: g6 Bd3 Bg7 Bc2 e5 d4 exd4 cxd4 cxd4 O-O
  - 0.00: Nc6 Bd3 e5 Bc2 d5 exd5 Qxd5 Qe2 Be6 d3
  - +0.04: e5 Bb5+ Bd7 Bxd7+ Qxd7 d3 Nc6 c4 Be7 Nc3
  - +0.23: Qc7 Bd3 Bd7 Bc2 Nc6 O-O e6 Re1 Ne5 Na3
- Fascia: 886 partite; vince il Bianco 51.0%, patta 9.8%, vince il Nero 39.2%
- Mosse più giocate: Nc6 43.9%, g6 29.2%, e6 7.1%, Bd7 6.9%, Nbd7 4.5%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:g7g6]] compare nel 29,2% delle partite tra giocatori da 2200 in su [[f:5]]. Aspettati [[l:Q:f1d3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 78,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":29.232505643340858,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":5,"percent":78.84615384615384,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 47: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 O-O e6 Re1 Be7 c3 O-O a4 d5 Bb3
  - 0.00: e6 O-O Be7 a4 Nc6 Re1 O-O c3 d5 Bb3
  - 0.00: a6 O-O e6 a4 Be7 c3 O-O Re1 Nc6 Bf4
  - +0.06: h6 O-O e6 Re1 Be7 a4 O-O Bb3 Nc6 c3
  - +0.07: Qc7 O-O e6 c3 a6 a4 Be7 Bf4 O-O h3
- Fascia: 757 partite; vince il Bianco 42.5%, patta 7.4%, vince il Nero 50.1%
- Mosse più giocate: e6 34.6%, Nc6 31.6%, g6 19.0%, a6 11.1%, Bg4 3.2%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1000 a 1399 [[l:P:b8c6]] si vede nel 16,8% delle partite [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Bianco è [[l:Q:f3g5]]: la trovi nel 26% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h2h3]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":16.841103710751664,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":25.99409863706618,"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3g5"} [8] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 48: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e6 d4 cxd4 Nxd4 Be7 a4 O-O O-O Nc6 Be3
  - 0.00: a6 d4 cxd4 Nxd4 e6 a4 Nc6 Be3 Be7 O-O
  - +0.21: Qc7 O-O a6 Nd5 Nxd5 exd5 g6 Be2 Bg7 d4
- Fascia: 718 partite; vince il Bianco 46.8%, patta 7.5%, vince il Nero 45.7%
- Mosse più giocate: e6 44.0%, Nc6 22.6%, g6 16.0%, a6 14.5%, Bg4 1.9%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. Meglio di [[l:P:g7g6]], la scelta più popolare, che per l'analisi è un errore [[f:2]][[f:3]][[f:4]].
  - Approfondita: Da e6 il pedone si mette di guardia alla casa d5 [[f:1]]. Se ti viene voglia di [[l:P:g7g6]], sappi che è la mossa più giocata qui ma che l'analisi la giudica un errore [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:d2d3]] [[f:5]]. Anche quel pedone dà un difensore a e4 [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [3] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"level":2,"percent":36.38965653375444,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 49: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.32: cxd4 Nxd4 Nf6 f3 e5 Nb3 Be7 Be3 Be6 Qd2
  - +0.50: Nd7 Be3 cxd4 Nxd4 Ngf6 Be2 e6 g4 h6 f4
  - +1.15: b6 dxc5 bxc5 e5 e6 exd6 Qxd6 Qxd6 Bxd6 Ne4
- Fascia: 252 partite; vince il Bianco 50.8%, patta 7.9%, vince il Nero 41.3%
- Mosse più giocate: cxd4 99.2%, c4 0.4%, g6 0.4%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:b8d7]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 92,2% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'80,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"b8d7","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 50: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. a4

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.07: Bg4 g3 Nc6 Bg2 e6 h3 Bxf3 Bxf3 g6 d3
  - +0.15: Nf6 h3 Nc6 d4 cxd4 Nxd4 Nb4 Be2 e5 Nf3
  - +0.21: Nc6 d4 cxd4 Nxd4 Nf6 Nxc6 bxc6 a5 e6 Bd3
  - +0.22: e5 Bc4 Be7 Nd5 Nf6 Nxf6+ Bxf6 O-O Nc6 d3
  - +0.27: g6 d4 cxd4 Nxd4 Bg7 Be2 Nc6 Be3 Nf6 O-O
- Fascia: 113 partite; vince il Bianco 44.2%, patta 10.6%, vince il Nero 45.1%
- Mosse più giocate: Nf6 54.9%, Nc6 20.4%, b6 5.3%, Bg4 5.3%, g6 5.3%
- La tua mossa: **Bg4** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g4: da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g4: da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:c8g4]] si gioca nel 5,3% dei casi [[f:6]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [3] {"pos":"rn1qkbnr/1p2pppp/p2p4/2p5/P3P1b1/2N2N2/1PPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8g4"} [5] {"a":"c8g4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":5.3097345132743365,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c8g4"} [7] {"pos":"rn1qkbnr/1p2pppp/p2p4/2p5/P3P1b1/2N2N2/1PPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [8] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rn1qkbnr/1p2pppp/p2p4/2p5/P3P1b1/2N2N2/1PPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 51: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.19: Bg7 a4 a6 d3 d6 Be2 e6 O-O Nge7 Nb1
  - 0.00: d6 Bb5 Bd7 Bxc6 Bxc6 d4 cxd4 Nxd4 Bg7 Be3
  - +0.05: Nd4 a4 Bg7 Bc4 e6 e5 Nxf3+ Qxf3 d5 exd6
- Fascia: 3658 partite; vince il Bianco 46.1%, patta 8.6%, vince il Nero 45.4%
- Mosse più giocate: Bg7 97.7%, d6 1.2%, e6 0.6%, Nd4 0.2%, a6 0.1%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 94,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1c4]], che compare nel 38% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a4]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"piccolo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":94.30416600497591,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":37.952461652109676,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 52: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3

- FEN: `r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: a6 Bd3 g6 Nxd4 cxd4 Ne2 d5 c3 dxe4 Bxe4
  - 0.00: e6 Bd3 a6 O-O Nc6 Be2 Nd4 Bd3
  - +0.11: Nxb5 Nxb5 d6 d4 Nf6 Nc3 cxd4 Qxd4 g6 e5
  - +0.11: g6 Bc4 Nf6 O-O Bg7 d3 d6 Nxd4 cxd4 Nd5
  - +0.21: Nxf3+ Qxf3 e6 b3 a6 Bd3 Bd6 Qe3 Qc7 Bb2
- Fascia: 1722 partite; vince il Bianco 46.0%, patta 10.0%, vince il Nero 44.0%
- Mosse più giocate: Nxb5 36.4%, a6 31.5%, g6 18.1%, e6 11.0%, Nf6 1.6%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 attacca l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a6 attacca l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:a7a6]] si vede nel 31,5% delle partite [[f:5]]. Aspettati [[l:Q:b5d3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'85,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":31.53310104529617,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":5,"percent":85.8195211786372,"pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d3"} [7] {"pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"b5d3"}

## Posizione 53: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Bc4

- FEN: `r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - 0.00: e6 Nge2 a6 a4 Nf6 O-O d5 exd5 exd5 Ba2
  - 0.00: Nf6 Nge2 e6 O-O a6 a4 d5 exd5 exd5 Ba2
  - 0.00: a6 a4 e6 Nge2 Nf6 O-O d5 exd5 exd5 Ba2
  - +0.15: g6 Nf3 Nf6 d3 Bg7 Be3 Ng4 Bf4 d6 Nxd4
  - +0.17: d6 Nge2 g6 d3 Bg7 Nxd4 cxd4 Ne2 e6 O-O
- Fascia: 914 partite; vince il Bianco 50.2%, patta 10.2%, vince il Nero 39.6%
- Mosse più giocate: e6 56.1%, g6 22.8%, a6 12.9%, Nf6 4.9%, d6 2.7%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e7e6]] compare nel 56,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:g1e2]], compare nel 61,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":56.1269146608315,"pos":"r1bqkbnr/pp1ppppp/8/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"level":5,"percent":61.40350877192983,"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1e2"} [9] {"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"}

## Posizione 54: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.07: Bg7 Nge2 d6 d3 Rb8 a4 e5 Nd5 Nge7 Nec3
  - -0.03: Rb8 Nge2 Bg7 a4 d6 d3 e5 Nd5 Nge7 Nec3
  - -0.02: d6 Nge2 Bg7 d3 e6 O-O Nge7 Bg5 Rb8 a4
  - 0.00: e6 d3 Bg7 Nf3 Nge7 O-O O-O Be3 d6 d4
  - 0.00: Nf6 Nge2 Bg7 O-O O-O Nd5 d6 c3 e5 Nxf6+
- Fascia: 2653 partite; vince il Bianco 45.4%, patta 9.5%, vince il Nero 45.2%
- Mosse più giocate: Bg7 98.3%, d6 0.8%, Rb8 0.5%, e5 0.3%, h5 0.1%
- La tua mossa: **Bg7** (regola: identita)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana chiusa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana chiusa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a8b8]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 97,6% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:d2d3]]: la trovi nel 49,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1e2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"openingId":"3625b18d67","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"a8b8","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":97.59303516558553,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":4,"percent":49.18184405236198,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [9] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 55: 1. e4 c5 2. Nc3 Nc6 3. Nf3 e5 4. Bc4

- FEN: `r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.16: Be7 d3 d6 Nd2 Nf6 Nf1 Bg4 f3 Be6 Ne3
  - +0.18: d6 d3 Be7 Nd2 Nf6 Nf1 Bg4 f3 Be6 Ne3
  - +0.30: h6 O-O d6 Nd5 Be7 Re1 Nf6 c3 O-O h3
  - +0.32: g6 d3 h6 Ng1 d6 f4 Qh4+ g3 Qd8 Nf3
  - +0.43: Rb8 O-O d6 Re1 Be7 Nd5 Nf6 c3 O-O h3
- Fascia: 561 partite; vince il Bianco 48.7%, patta 10.5%, vince il Nero 40.8%
- Mosse più giocate: Be7 55.1%, d6 28.5%, g6 5.3%, h6 4.6%, Nf6 4.1%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8e7]] compare nel 55,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d2d3]], compare nel 63,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"pos":"r1bqk1nr/pp1pbppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8e7"} [4] {"a":"f8e7","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":55.080213903743314,"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [6] {"level":5,"percent":63.43042071197411,"pos":"r1bqk1nr/pp1pbppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [7] {"pos":"r1bqk1nr/pp1pbppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d2d3"}

## Posizione 56: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: cxd4 Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5
  - +0.07: d6 Bc4 Nb6 Bb5+ Bd7 Bxd7+ Qxd7 dxc5 dxc5 f4
  - +0.46: Nc6 dxc5 e6 Nf3 Bxc5 b4 Be7 b5 Na5 c4
  - +0.47: e6 dxc5 Bxc5 Nf3 Qb6 Qe2 a5 g3 d6 exd6
  - +1.19: b6 dxc5 e6 cxb6 Qxb6 Nd2 Ba6 Ngf3 Bxf1 Kxf1
- Fascia: 6177 partite; vince il Bianco 45.1%, patta 11.3%, vince il Nero 43.6%
- Mosse più giocate: cxd4 90.4%, e6 4.3%, d6 4.1%, Nc6 1.0%, g6 0.1%
- La tua mossa: **cxd4** (regola: identita)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Smith-Morra Declined» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Smith-Morra Declined» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 74,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:c3d4]], che compare nell'84,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1f3]] [[f:8]], che attacca il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"openingId":"2af4b03ea9","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":74.7652505088975,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [7] {"level":3,"percent":84.20334135084184,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 57: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.03: Nc6 d4 cxd4 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5
  - +0.04: d6 d4 cxd4 exd6 e6 Nxd4 Bxd6 g3 Nc6 Bg2
  - +0.08: e6 d4 cxd4 cxd4 d6 Bc4 Be7 O-O O-O Qe2
  - +0.37: a6 d4 cxd4 Bc4 e6 Bxd5 exd5 Qxd4 Nc6 Qxd5
- Fascia: 2519 partite; vince il Bianco 48.9%, patta 11.0%, vince il Nero 40.1%
- Mosse più giocate: Nc6 49.3%, d6 27.7%, e6 21.0%, g6 1.6%, Qc7 0.2%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 46,7% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:d2d4]]: la trovi nel 62,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f1c4]] [[f:8]], che attacca il cavallo in d5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":46.74536986894834,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":62.339471771262424,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [9] {"kind":"attacca","params":{"casa":"d5","con":"b","da":"c4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 58: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Bc4

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.03: Nb6 Bb3 d6 exd6 Qxd6 Na3 Qd3 Bc2 Qd8 Ne2
  - +0.13: e6 Nf3 Nc6 O-O Be7 d4 d6 Bb5 Bd7 c4
  - +0.48: Qc7 Nf3 Nb6 Be2 d6 d4 cxd4 cxd4 dxe5 Nxe5
  - +0.52: Nc7 d4 Nc6 Nf3 d5 exd6 exd6 d5 Ne5 Nxe5
  - +0.56: Nf4 Qf3 Ne6 Qe4 Nc6 Nf3 Na5 Bxe6 dxe6 b4
- Fascia: 695 partite; vince il Bianco 44.2%, patta 9.1%, vince il Nero 46.8%
- Mosse più giocate: Nb6 76.8%, e6 19.1%, Qc7 3.2%, Nc7 0.7%, d6 0.1%
- La tua mossa: **Nb6** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in b6 tiene d'occhio la casa d5 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d5b6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 76,8% delle partite [[f:7]]. Aspettati [[l:Q:c4b3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 97,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"c4","con":"b","da":"d5","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d5b6"} [2] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d5b6"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"b6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d5b6"} [4] {"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d5b6"} [6] {"a":"d5b6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":76.83453237410072,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/2B5/2P5/PP1P1PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [8] {"level":5,"percent":97.56554307116106,"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c4b3"} [9] {"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"c4b3"}

## Posizione 59: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3

- FEN: `rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - -0.22: Nc6 Nf3 d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2
  - -0.17: e6 Nf3 Be7 Bc4 a6 O-O Nc6 Nd5 d6 Nxe7
  - -0.15: d6 Bc4 Nc6 Bg5 Nf6 Bxf6 gxf6 Nge2 e6 O-O
  - -0.06: a6 Nf3 e6 Bf4 Nc6 Be2 Nge7 Rc1 d5 exd5
  - 0.00: h6 Nf3 e6 Be2 Nc6 O-O d6 Qb3 Nf6 Rd1
- Fascia: 8400 partite; vince il Bianco 46.8%, patta 6.9%, vince il Nero 46.3%
- Mosse più giocate: Nc6 55.2%, e6 25.7%, d6 11.1%, g6 3.3%, a6 3.3%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 48,4% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 62,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":48.37128906946078,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":3,"percent":62.259074995393405,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 60: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 Qa4 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5 Nf5
  - +0.11: e6 Nf3 Nc6 Qe3 Bb4 Bd2 d6 O-O-O O-O Bd3
  - +0.24: d6 Bg5 Nc6 Qe3 Nd7 O-O-O h6 Bh4 g5 Bg3
  - +0.33: g6 Be3 Bg7 Qd2 d6 f3 Nc6 O-O-O Qa5 Nge2
  - +0.49: Qa5 Bd2 Nc6 Qd3 Nb4 Qc4 e6 O-O-O a6 a3
- Fascia: 142 partite; vince il Bianco 40.8%, patta 12.0%, vince il Nero 47.2%
- Mosse più giocate: Nc6 73.2%, g6 14.8%, a6 4.2%, e6 4.2%, d6 2.8%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 73,2% delle partite [[f:8]]. Aspettati [[l:Q:d4d3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 53,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"r1bqkb1r/pp1ppppp/2n2n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":73.23943661971832,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":5,"percent":53.333333333333336,"pos":"r1bqkb1r/pp1ppppp/2n2n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR w KQkq -","top":true,"type":"frequenza","uci":"d4d3"} [10] {"pos":"r1bqkb1r/pp1ppppp/2n2n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR w KQkq -","type":"migliore","uci":"d4d3"}

## Posizione 61: 1. e4 c5 2. d4 cxd4 3. Nf3 d6 4. Nxd4

- FEN: `rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.19: Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Bf3
  - +0.38: Nc6 c4 Nxd4 Qxd4 Nf6 Be2 g6 Nc3 Bg7 Be3
  - +0.43: Bd7 c4 Nc6 Nc3 Nxd4 Qxd4 Nf6 Bg5 Qa5 Bd2
  - +0.45: a6 c4 Nf6 Nc3 Nc6 Be2 Nxd4 Qxd4 g6 c5
  - +0.45: g6 Be3 Nf6 Nc3 Bg7 f3 Nc6 Qd2 O-O O-O-O
- Fascia: 60553 partite; vince il Bianco 47.9%, patta 8.6%, vince il Nero 43.5%
- Mosse più giocate: Nf6 95.9%, Nc6 1.3%, a6 1.2%, g6 0.7%, e5 0.4%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Modern Variations, Main Line» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la preferisce alla mossa [[l:P:b8c6]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 95,9% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:b1c3]], compare nel 92,7% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"fac6dbaa48","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":95.89780853136921,"pos":"rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":5,"percent":92.7463102967262,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 62: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 1718 partite; vince il Bianco 48.3%, patta 8.0%, vince il Nero 43.7%
- Mosse più giocate: Nxd4 90.2%, Qxd4 9.5%, Bb5+ 0.3%, Bc4 0.1%
- Avversario: **Nxd4** (90.2%, 1549 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}
- Avversario: **Qxd4** (9.5%, 163 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. La donna in d4 tiene d'occhio le case d5 ed e5 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:f3d4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:d1d4]] compare nell'11,5% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 59,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [6] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":11.529458971443859,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d1d4"} [8] {"level":4,"percent":59.75370836831794,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 63: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4

- FEN: `rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.29: cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7 Qe2 O-O
  - 0.00: Bb5+ Nc6 cxd6 Nxd6 Ba4 b5 Bb3 e6 O-O Be7
  - -0.09: Be3 Nxc5 Bxc5 dxc5 Qxd8+ Kxd8 Nc3 e6 O-O-O+ Nd7
  - -0.22: b4 e6 Bb2 dxc5 Qxd8+ Kxd8 Bd3 Nf6 b5 Nbd7
  - -0.32: Nc3 Nxc5 Be3 Ne6 h4 h5 Bb5+ Bd7 O-O Nc6
- Fascia: 79 partite; vince il Bianco 36.7%, patta 13.9%, vince il Nero 49.4%
- Mosse più giocate: cxd6 91.1%, Bb5+ 7.6%, Qd5 1.3%
- Avversario: **cxd6** (91.1%, 72 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in d6, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:b8c6]] [[f:2]][[f:3]].
  - Approfondita: Il pedone bianco da c5 prende in d6 [[f:1]]. Potresti riprendere subito in d6, ma la tua mossa è [[l:Q:b8c6]], con il cavallo che entra in gioco [[f:1]][[f:2]][[f:3]]. Con quella mossa esce un cavallo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:f1b5]], poco indietro [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c5d6"} [2] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"} [5] {"a":"c5d6","b":"f1b5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"}

## Posizione 64: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Bd3 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.11: Nxd4 Nc6 Be3 Ng4 Nxc6 bxc6 Bd2 g6 h3 Nf6
  - -0.45: O-O Nc6 h3 e5 c3 dxc3 Nxc3 Be7 Be3 O-O
  - -0.49: h3 Nc6 O-O Bd7 c3 dxc3 Nxc3 g6 Bc4 Bg7
  - -0.55: c3 dxc3 Nxc3 Nc6 Qb3 e6 O-O Be7 Rd1 Qc7
  - -0.57: Bb5+ Bd7 Bxd7+ Qxd7 Qxd4 Qg4 Qa4+ Nc6 O-O Qxe4
- Fascia: 27 partite; vince il Bianco 44.4%, patta 11.1%, vince il Nero 44.4%
- Mosse più giocate: Nxd4 92.6%, c3 3.7%, O-O 3.7%
- Fine della linea: dati-insufficienti

## Posizione 65: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7

- FEN: `r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.23: Qe2 e6 O-O Be7 d4 cxd4 Nxd4 Ngf6 b3 O-O
  - +0.19: c4 e6 Nc3 Rc8 Rb1 Be7 O-O a6 h3 Qc7
  - +0.19: O-O e6 Qe2 Be7 d4 cxd4 Nxd4 Ngf6 b3 O-O
  - +0.15: c3 Ngf6 Qe2 e6 d4 Be7 e5 dxe5 dxe5 Nd5
  - +0.10: d3 e6 O-O Be7 h3 Ngf6 c4 Ne5 Nc3 O-O
- Fascia: 1968 partite; vince il Bianco 49.2%, patta 10.5%, vince il Nero 40.2%
- Mosse più giocate: O-O 73.0%, c4 12.9%, d4 6.5%, c3 4.2%, d3 1.7%
- Avversario: **O-O** (73.0%, 1436 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:d1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 60,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8f6]], compare nel 61,8% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"e1g1","distacco":"minimo","pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":60.909318637274545,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":61.785273549979436,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"}
- Avversario: **c4** (12.9%, 253 partite, solida)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:c2c4]] si vede nel 12,9% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 55,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7e5]] [[f:8]], che attacca il pedone in c4 [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [5] {"a":"d1e2","b":"c2c4","distacco":"minimo","pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":12.85569105691057,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c2c4"} [7] {"level":5,"percent":55.73122529644269,"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7e5"} [9] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7e5"}

## Posizione 66: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. a4 Nf6

- FEN: `rn1qkb1r/pp1bpppp/3p1n2/1Bp5/P3P3/5N2/1PPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.07: Qe2 Nc6 O-O e5 d3 Be7 Nbd2 O-O Nc4 h6
  - +0.03: Nc3 Nc6 O-O g6 Bxc6 Bxc6 d4 cxd4 Nxd4 Bg7
  - 0.00: d3 e6 O-O Be7 Bf4 Nc6 Nbd2 O-O Re1 Nh5
  - -0.09: Bxd7+ Qxd7 d3 e6 O-O Be7 Bf4 O-O Nbd2 Nc6
  - -0.26: e5 dxe5 Nxe5 Bxb5 axb5 Qd5 Nf3 Qe4+ Qe2 Qxc2
- Fascia: 192 partite; vince il Bianco 40.1%, patta 16.7%, vince il Nero 43.2%
- Mosse più giocate: Nc3 48.4%, d3 22.9%, Qe2 14.6%, e5 8.9%, O-O 4.2%
- Fine della linea: copertura

## Posizione 67: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - 0.00: O-O Bg7 Bb5+ Nc6 d4 Qb6 Na3 a6 Ba4 cxd4
  - -0.05: d3 Bg7 O-O O-O Nbd2 Nc6 a3 a5 d4 cxd4
  - -0.10: Qc2 Qc7 h3 Bg7 O-O O-O d4 cxd4 Nxd4 Nc6
  - -0.11: a3 Bg7 d3 O-O O-O b5 Re1 Bb7 a4 a6
  - -0.15: h3 Bg7 O-O O-O Qc2 Qc7 d4 cxd4 Nxd4 Nc6
- Fascia: 654 partite; vince il Bianco 42.2%, patta 9.3%, vince il Nero 48.5%
- Mosse più giocate: O-O 90.1%, h3 2.6%, d3 2.4%, d4 2.4%, e5 0.9%
- Avversario: **O-O** (90.1%, 589 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'82,9% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 93,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":82.8673835125448,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":93.72837370242215,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8g7"}

## Posizione 68: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Bd3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.01: Bc2 Bg4 h3 Bh5 d4 Bxf3 gxf3 cxd4 cxd4 e5
  - 0.00: h3 e5 Bc2 d5 exd5 Qxd5 Qe2 Be6 d3 O-O-O
  - -0.06: O-O Bg4 Re1 e6 h3 Bh5 Bb5 Be7 d4 cxd4
  - -0.24: Qe2 g6 Bc4 Bg7 d4 cxd4 Nxd4 Qc7 O-O a6
  - -0.32: Na3 Bg4 O-O e6 h3 Bh5 Re1 Be7 Bb5 Qc7
- Fascia: 389 partite; vince il Bianco 44.0%, patta 8.7%, vince il Nero 47.3%
- Mosse più giocate: Bc2 53.5%, O-O 31.4%, h3 14.1%, Qe2 0.5%, a4 0.3%
- Fine della linea: copertura

## Posizione 69: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. h3 g6

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.03: Bd3 Bg7 Bc2 e5 d4 cxd4 cxd4 exd4 Nxd4 Nc6
  - 0.00: Qc2 Qc7 Bc4 Bg7 O-O O-O Re1 e6 Bf1 a6
  - -0.16: Bb5+ Nbd7 d3 a6 Bxd7+ Qxd7 Be3 b6 Nbd2 Bg7
  - -0.22: Qe2 Bh6 g3 O-O Bg2 Nc6 O-O e5 d3 Bg7
  - -0.26: d3 Bg7 Be2 Nc6 a3 e5 b4 O-O O-O d5
- Fascia: 260 partite; vince il Bianco 48.1%, patta 11.2%, vince il Nero 40.8%
- Mosse più giocate: Bd3 78.8%, Bc4 6.9%, Be2 6.2%, Bb5+ 2.3%, d3 1.5%
- Avversario: **Bd3** (78.8%, 205 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 78,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f8g7]], compare nel 96,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"a":"f1d3","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":78.84615384615384,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N1P/PP1P1PP1/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":5,"percent":96.37096774193549,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 70: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.02: h3 g6 O-O Bg7 Nc3 a6 Nd5 Nd7 c3 e6
  - 0.00: a4 g6 c3 Bg7 O-O O-O Re1 h6 Be3 e5
  - 0.00: O-O g6 h3 Bg7 Nc3 O-O Be3 a6 a4 b6
  - 0.00: c3 g6 O-O Bg7 Re1 O-O a4 h6 Be3 e5
  - -0.06: Nc3 e6 d4 cxd4 Nxd4 Be7 O-O O-O Re1 Bd7
- Fascia: 279 partite; vince il Bianco 40.5%, patta 8.6%, vince il Nero 50.9%
- Mosse più giocate: O-O 31.2%, c3 29.7%, a3 9.3%, Nc3 7.5%, h3 7.5%
- Fine della linea: copertura

## Posizione 71: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: d4 cxd4 Nxd4 a6 a4 Be7 O-O O-O Be3 Nc6
  - +0.04: a4 Nc6 d4 d5 exd5 exd5 Bb5 Be7 O-O O-O
  - 0.00: Be2 a6 d4 cxd4 Nxd4 Qc7 a4 b6 f4 Bb7
  - 0.00: O-O a6 d4 b5 Bd3 cxd4 Nxd4 Be7 a4 b4
- Fascia: 419 partite; vince il Bianco 41.5%, patta 7.2%, vince il Nero 51.3%
- Mosse più giocate: O-O 32.0%, d4 30.8%, d3 26.7%, e5 3.8%, a3 2.4%
- Fine della linea: copertura

## Posizione 72: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.35: Nxd4 Nf6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 h5
  - +0.25: Qxd4
  - -0.49: Nb1 e5 c3 Nf6 cxd4 Nxe4 Bd3 Nf6 dxe5 dxe5
  - -0.75: Ne2 e5 c3 Nf6 Bg5 Be7 Bxf6 Bxf6 cxd4 exd4
  - -1.13: Nd5 e6 Nf4 Nf6 Bd3 Nbd7 O-O Nc5 Re1 e5
- Fascia: 250 partite; vince il Bianco 50.4%, patta 8.0%, vince il Nero 41.6%
- Mosse più giocate: Nxd4 89.2%, Qxd4 10.8%
- Avversario: **Nxd4** (89.2%, 223 partite, solida)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1d4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f3d4]] compare nell'80,6% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 35,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":3,"percent":35.59879419018909,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 73: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. a4 Bg4

- FEN: `rn1qkbnr/1p2pppp/p2p4/2p5/P3P1b1/2N2N2/1PPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.14: Be2 Nc6 d3 e6 O-O g6 Nb1 Bg7 c3 Qc7
  - +0.05: d3 e6 Be2 Nc6 O-O Be7 h3 Bh5 g4 Bg6
  - +0.04: Nd5 e6 Ne3 Bh5 h3 Nc6 d3 Qc7 g4 Bg6
  - 0.00: h3 Bxf3 Qxf3 Nc6 g3 e6 Qd1 g6 Bg2 Bg7
  - 0.00: d4 cxd4 Qxd4 Nc6 Qc4 Nf6 Nd5 Rc8 Be3 Nd7
- Fascia: 6 partite; vince il Bianco 0.0%, patta 0.0%, vince il Nero 100.0%
- Mosse più giocate: h3 50.0%, d4 16.7%, Bc4 16.7%, Be2 16.7%
- Fine della linea: dati-insufficienti

## Posizione 74: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.12: a4 a6 d3 d6 Be2 e6 O-O Nge7 Nb1 O-O
  - -0.21: d3 d6 a4 e6 g3 Nge7 Bg2 Rb8 h4 h5
  - -0.24: g3 e6 Bg2 Nge7 d3 O-O a4 Rb8 O-O b6
  - -0.26: Bb5 Nd4 O-O a6 Be2 e6 d3 Ne7 Nb1 Qc7
  - -0.29: a3 Nh6 h3 f5 d3 b6 g3 O-O Bg2 Bb7
- Fascia: 4367 partite; vince il Bianco 46.3%, patta 8.3%, vince il Nero 45.5%
- Mosse più giocate: Bc4 35.4%, Bb5 31.0%, a4 11.3%, a3 10.9%, d3 6.9%
- Avversario: **Bc4** (35.4%, 1546 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:a2a4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1c4]] compare nel 38% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 66,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"} [6] {"a":"a2a4","b":"f1c4","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":37.952461652109676,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":4,"percent":66.82352941176471,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **Bb5** (31.0%, 1354 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:a2a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:f1b5]] compare nel 31% delle partite tra giocatori da 2200 in su [[f:6]]. Aspettati [[l:Q:c6d4]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 67,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"} [5] {"a":"a2a4","b":"f1b5","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":31.00526677352874,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [7] {"level":5,"percent":67.69120800571838,"pos":"r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [8] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"migliore","uci":"c6d4"}

## Posizione 75: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3 a6

- FEN: `r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 35, fonte `lichess-cloud-eval`:
  - 0.00: Bd3 g6 Nxd4 cxd4 Ne2 d5 c3 dxc3 Qa4+ Bd7
  - -0.14: Be2 e6 d3 b5 Nxd4 cxd4 Nb1 Bd6 a4 Bb7
  - -0.14: Bf1 d6 Nxd4 cxd4 Ne2 e5 c3 Nf6 cxd4 Nxe4
  - -0.17: Bc4 b5 Bd5 Rb8 d3 e6 Bb3 Nxb3 axb3 Qc7
  - -2.13: Ba4 b5 Nxd4 cxd4 Nxb5 axb5 Bxb5 Bb7 O-O Bxe4
- Fascia: 543 partite; vince il Bianco 41.8%, patta 11.0%, vince il Nero 47.1%
- Mosse più giocate: Bd3 85.8%, Bc4 9.8%, Be2 3.9%, Bf1 0.4%, Nxd4 0.2%
- Avversario: **Bd3** (85.8%, 466 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in a6: in d3 è al sicuro, e da lì difende il pedone in c2, che il cavallo in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in a6: in d3 è al sicuro, e da lì difende il pedone in c2, che il cavallo in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b5e2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b5d3]] compare nell'85,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:g7g6]], compare nel 54,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d3","attaccante":"a6","con":"p","da":"b5","pezzo":"b"},"pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"b5d3"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c2","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"b5d3"} [3] {"pos":"r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"b5d3"} [5] {"a":"b5d3","b":"b5e2","distacco":"minimo","pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":85.8195211786372,"pos":"r1bqkbnr/1p1ppppp/p7/1Bp5/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d3"} [7] {"level":5,"percent":54.389721627408996,"pos":"r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"g7g6"}

## Posizione 76: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Bc4 e6

- FEN: `r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Nge2 Nf6 O-O a6 a4 d5 exd5 exd5 Ba2 Ne6
  - -0.12: Nf3 Nf6 Bd3 h5 O-O Nxf3+ Qxf3 a6 Be2 d5
  - -0.16: d3 Nf6 Nf3 d5 Bb3 Nxb3 axb3 d4 Ne2 Be7
  - -0.30: h3 a6 a4 b6 d3 Bb7 Nce2 d5 exd5 exd5
  - -0.39: Bd3 Ne7 Nf3 Nec6 O-O Nb4 Nxd4 cxd4 Nb5 d5
- Fascia: 513 partite; vince il Bianco 49.9%, patta 10.9%, vince il Nero 39.2%
- Mosse più giocate: Nge2 61.4%, Nf3 27.7%, d3 7.4%, a3 1.4%, a4 0.8%
- Avversario: **Nge2** (61.4%, 315 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in e2, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in e2, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1e2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 61,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 32,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e2","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"} [4] {"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"} [6] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":61.40350877192983,"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"level":5,"percent":32.698412698412696,"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [9] {"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 77: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nge2 d6 d3 e6 Be3 Nge7 d4 Qb6 dxc5 dxc5
  - 0.00: d3 d6 Nge2 e6 Be3 Nge7 d4 Qb6 dxc5 dxc5
  - -0.02: a4 d6 d3 e5 Be3 Nge7 h4 h6 h5 g5
  - -0.10: Nf3 d6 d3 Nf6 O-O O-O Nd5 Nxd5 exd5 Nd4
  - -0.11: a3 d6 d3 Nf6 Nge2 O-O O-O Rb8 Nd5 Nxd5
- Fascia: 3124 partite; vince il Bianco 45.7%, patta 9.8%, vince il Nero 44.5%
- Mosse più giocate: d3 58.7%, Nge2 29.6%, f4 9.4%, Nf3 1.2%, Nd5 0.3%
- Avversario: **d3** (58.7%, 1833 partite, solida)
  - Base (mossa): La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:g1e2]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:d2d3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 58,7% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 40,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:a8b8]] [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [2] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"} [4] {"a":"g1e2","b":"d2d3","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":58.67477592829705,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"level":5,"percent":40.35852713178294,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","type":"migliore","uci":"a8b8"}
- Avversario: **Nge2** (29.6%, 924 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in e2, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in e2, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g1e2]] si gioca nel 29,6% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d7d6]], compare nel 36,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e2","pezzo":"n"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"} [6] {"a":"g1e2","b":"d2d3","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":29.577464788732392,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR w KQkq -","type":"frequenza","uci":"g1e2"} [8] {"level":5,"percent":36.37901861252115,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 78: 1. e4 c5 2. Nc3 Nc6 3. Nf3 e5 4. Bc4 Be7

- FEN: `r1bqk1nr/pp1pbppp/2n5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: d3 d6 Nd2 Nf6 Nf1 Bg4 f3 Be6 Ne3 O-O
  - +0.24: O-O d6 d3 Nf6 a4 O-O Bd2 h6 h3 a6
  - +0.24: h3 Nf6 d3 d6 Nh2 O-O a4 Be6 Nd5 Na5
  - +0.23: a4 d6 d3 Nf6 O-O h6 Bd2 a6 Re1 O-O
- Fascia: 309 partite; vince il Bianco 44.3%, patta 13.3%, vince il Nero 42.4%
- Mosse più giocate: d3 63.4%, O-O 18.4%, Nd5 7.4%, a3 4.9%, a4 3.9%
- Fine della linea: copertura

## Posizione 79: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.07: Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - +0.05: cxd4 d6 Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - 0.00: Bc4 Nb6 Bb3 d6 Nf3 Nc6 cxd4 dxe5 Nxe5 Nxe5
- Fascia: 8360 partite; vince il Bianco 44.4%, patta 10.8%, vince il Nero 44.8%
- Mosse più giocate: cxd4 50.2%, Nf3 37.6%, Qxd4 6.5%, Bc4 4.9%, c4 0.6%
- Avversario: **cxd4** (50.2%, 4199 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c3d4]] compare nell'84,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d6]] [[f:8]], che sfida il pedone in e5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c3d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c3d4"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c3d4","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":84.20334135084184,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"level":3,"percent":35.76337941153757,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d6"} [9] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **Nf3** (37.6%, 3143 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e da lì attacca il pedone in d4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e da lì attacca il pedone in d4, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c3d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:g1f3]] si vede nel 17,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 45,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c3d4","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":17.356900855920117,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":45.39305768249107,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 80: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6

- FEN: `r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.14: Bc4 e6 d4 d6 Qe2 Be7 O-O O-O Qe4 cxd4
  - 0.00: d4 cxd4 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - -0.08: Na3 e6 d3 a6 g3 b5 Bg2 Be7 c4 Ndb4
- Fascia: 3003 partite; vince il Bianco 44.9%, patta 11.0%, vince il Nero 44.1%
- Mosse più giocate: d4 55.3%, Bc4 40.9%, Na3 0.7%, g3 0.7%, Bb5 0.5%
- Avversario: **d4** (55.3%, 1662 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e difende il pedone in e5, che il cavallo in c6 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e difende il pedone in e5, che il cavallo in c6 attacca [[f:1]][[f:2]]. Il pedone occupa d4, una casa del centro [[f:3]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:f1c4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 55,3% delle partite [[f:8]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 93,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"p","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [7] {"a":"f1c4","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":55.344655344655344,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"level":5,"percent":93.30199764982373,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [10] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **Bc4** (40.9%, 1229 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:f1c4]] si vede nel 40,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d5b6]], compare nell'88% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"attacca","params":{"casa":"d5","con":"b","da":"c4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":40.925740925740925,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [8] {"level":5,"percent":88.03905614320587,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [9] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d5b6"}

## Posizione 81: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Bc4 Nb6

- FEN: `rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.12: Bb3 d6 exd6 Qxd6 Na3 e5 Nf3 Be7 O-O O-O
  - -0.11: Be2 Nc6 Nf3 g6 a4 Bg7 a5 Nd5 Bc4 Nc7
  - -0.21: Na3 d6 Bb3 dxe5 Qh5 e6 Qxe5 Nc6 Qe4 g6
  - -0.34: Bb5 a6 Be2 d6 Nf3 Nc6 d4 cxd4 exd6 Qxd6
  - -0.56: Bf1 Nc6 Nf3 d6 exd6 Qxd6 d4 cxd4 Nxd4 e5
- Fascia: 534 partite; vince il Bianco 43.6%, patta 9.4%, vince il Nero 47.0%
- Mosse più giocate: Bb3 97.6%, Na3 1.1%, Be2 0.6%, b3 0.4%, Bb5 0.2%
- Avversario: **Bb3** (97.6%, 521 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del cavallo in b6 e in b3 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del cavallo in b6 e in b3 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:c4e2]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c4b3]] compare nel 97,6% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:c5c4]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 42,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d7d6]] [[f:7]], che attacca il pedone in e5 [[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"b6","con":"n","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"c4b3"} [2] {"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"c4b3"} [4] {"a":"c4b3","b":"c4e2","distacco":"piccolo","pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":97.56554307116106,"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/2B5/2P5/PP1P1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c4b3"} [6] {"level":5,"percent":42.935779816513765,"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c5c4"} [7] {"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d7d6"} [8] {"kind":"attacca","params":{"casa":"e5","con":"p","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 82: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.26: Nf3 d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2 Nh5
  - -0.27: Bc4 e6 Nf3 Bb4 O-O Nge7 Be3 O-O Rc1 Ng6
  - -0.39: h3 e6 Nf3 a6 Be2 Bc5 a3 Nge7 O-O O-O
- Fascia: 4634 partite; vince il Bianco 45.1%, patta 7.5%, vince il Nero 47.3%
- Mosse più giocate: Nf3 79.3%, Bc4 19.3%, f4 0.4%, Be3 0.2%, Bd3 0.2%
- Avversario: **Nf3** (79.3%, 3675 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 62,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 23,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e7e6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":62.259074995393405,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":3,"percent":23.7557976485816,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Bc4** (19.3%, 894 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1c4]] si gioca nel 25,3% dei casi [[f:6]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 56,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":25.329433404698005,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [7] {"level":4,"percent":56.136466848319714,"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 83: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6 4. Nc3 Nc6

- FEN: `r1bqkb1r/pp1ppppp/2n2n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.02: Qd3 g6 Nf3 Bg7 Be2 d6 h3 Be6 Be3 Rc8
  - +0.01: Qa4 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5 Nf5 d5
  - -0.03: Qd1 e6 Bd3 Be7 Nf3 d6 O-O O-O h3 a6
  - -0.07: Qd2 e5 a3 Bc5 Bc4 d6 Nf3 Be6 Qd3 Rc8
  - -0.14: Qe3 d5 exd5 Nxd5 Nxd5 Qxd5 Qb3 Be6 Qxd5 Bxd5
- Fascia: 105 partite; vince il Bianco 38.1%, patta 11.4%, vince il Nero 50.5%
- Mosse più giocate: Qd3 53.3%, Qd1 18.1%, Qa4 12.4%, Qe3 10.5%, Qd2 4.8%
- Fine della linea: copertura

## Posizione 84: 1. e4 c5 2. d4 cxd4 3. Nf3 d6 4. Nxd4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 a6 Be3 e5 Nb3 Be6 h3 Nbd7 g4 h6
  - +0.13: Bb5+ Bd7 c4 g6 Nc3 Bg7 Be3 Bxb5 Ndxb5 Nc6
  - +0.06: Bd3 Nc6 Nxc6 bxc6 Nc3 g6 b3 Bg7 O-O O-O
  - 0.00: Bc4 Nxe4 Qh5 e6 Bb5+ Nd7 Nxe6 Nf6 Nxd8 Nxh5
  - 0.00: f3 e5 Bb5+ Nbd7 Nb3 a6 Bxd7+ Nxd7 Nc3 Nb6
- Fascia: 58067 partite; vince il Bianco 47.7%, patta 8.6%, vince il Nero 43.7%
- Mosse più giocate: Nc3 92.7%, f3 3.3%, Bd3 3.0%, Bc4 0.4%, Bb5+ 0.3%
- Avversario: **Nc3** (92.7%, 53855 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f1b5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b1c3]] compare nel 92,7% delle partite [[f:7]]. Aspettati [[l:Q:a7a6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 64,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1b5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":92.7463102967262,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":5,"percent":64.35434731661589,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 85: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 55471 partite; vince il Bianco 47.7%, patta 8.5%, vince il Nero 43.8%
- Mosse più giocate: a6 64.4%, g6 21.8%, Nc6 10.6%, e6 1.9%, e5 0.9%
- La tua mossa: **a6** (regola: identita)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 86: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nc6 Bb5 Bd7 Bxc6 Bxc6 Bg5 e6 O-O-O Be7 Rhe1
  - +0.17: e5 Bb5+ Nc6 Qd3 h6 Be3 Be7 Bc4 O-O a3
  - +0.19: a6 Qa4+ Nc6 e5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Ne4
- Fascia: 505 partite; vince il Bianco 48.1%, patta 10.5%, vince il Nero 41.4%
- Mosse più giocate: Nc6 64.0%, a6 22.0%, g6 5.3%, Bd7 4.2%, e5 3.6%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in c6 mette sotto tiro la donna in d4, che vale più del cavallo [[f:1]]. Il cavallo in c6 difende il pedone in a7, che la donna in d4 attacca [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in c6 mette sotto tiro la donna in d4, che vale più del cavallo [[f:1]]. Il cavallo in c6 difende il pedone in a7, che la donna in d4 attacca [[f:2]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:e7e5]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 59,8% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1b5]]: la trovi nel 77,1% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d4e3]] [[f:10]], che mette al sicuro la donna [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"e7e5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":59.75370836831794,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":4,"percent":77.10674157303372,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"f1b5"} [10] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [11] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"d4e3"}

## Posizione 87: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6

- FEN: `rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.23: Nc6 Be3 Nxd6 Nc3 e5 Bd3 Be7 Qe2 O-O Rd1
  - +0.39: Nxd6 Bf4 Nc6 Nc3 g6 Nb5 Bg4 Nxd6+ exd6 Be2
  - +0.52: Qxd6 Qxd6 Nxd6 Nc3 Nc6 Nd5 Kd7 Bf4 e6 Nc3
  - +0.56: a6 Qe2 Nxd6 Nc3 Nc6 Bf4 f6 O-O-O e5 Be3
  - +0.72: Bf5 Nd4 Bd7 dxe7 Bxe7 Bd3 Nf6 Nc3 Nc6 Be3
- Fascia: 72 partite; vince il Bianco 37.5%, patta 13.9%, vince il Nero 48.6%
- Mosse più giocate: Nc6 84.7%, Nxd6 13.9%, Qxd6 1.4%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il tuo cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. Così il centro ha un guardiano in più [[f:2]].
  - Approfondita: Prima lo sviluppo: il cavallo in c6 guarda il centro [[f:1]][[f:2]]. L'alternativa [[l:P:e4d6]] resta poco indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:c1e3]] [[f:5]]. Da e3 il pezzo appena uscito difende il pedone in f2 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [4] {"a":"b8c6","b":"e4d6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 88: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O

- FEN: `r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.17: Ngf6 Qe2 a6 c3 e6 d4 Be7 e5 dxe5 dxe5
  - +0.17: e6 Qe2 Be7 d4 cxd4 Nxd4 a6 c4 Rc8 Nc3
  - +0.24: a6 c4 e6 b3 Ngf6 Qe2 Ne5 Bb2 Nxf3+ Qxf3
  - +0.27: Rc8 c3 Ngf6 Qe2 e6 d4 cxd4 cxd4 Be7 Nc3
  - +0.30: g6 c3 Ngf6 Qe2 Bh6 d4 Bxc1 Rxc1 O-O e5
- Fascia: 1434 partite; vince il Bianco 49.7%, patta 10.3%, vince il Nero 40.0%
- Mosse più giocate: Ngf6 68.7%, g6 17.2%, e6 8.2%, e5 4.9%, Qc7 0.4%
- La tua mossa: **Ngf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 61,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1e1]], che compare nel 51,9% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d1e2]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":61.785273549979436,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":51.88946229399034,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [9] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d1e2"}

## Posizione 89: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. c4

- FEN: `r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: Ne5 Nc3 Nd3+ Ke2 Nf4+ Kf1 Nd3 Qe2 Nxc1 Rxc1
  - +0.17: g6 Nc3 Bg7 O-O Ngf6 d3 O-O Ne1 Ne5 f4
  - +0.17: Ngf6 Nc3 g6 O-O Bg7 d3 O-O Ne1 Nb8 Be3
- Fascia: 253 partite; vince il Bianco 49.4%, patta 9.1%, vince il Nero 41.5%
- Mosse più giocate: Ngf6 55.7%, g6 22.5%, e5 12.3%, e6 7.1%, Ne5 1.6%
- La tua mossa: **Ne5** (regola: migliore)
  - Base (mossa): Il cavallo in e5 attacca il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo in e5 attacca il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g7g6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:d7e5]] compare nell'1,6% delle partite tra giocatori da 2200 in su [[f:6]]. L'analisi risponde con [[l:Q:f3e5]] [[f:7]], che prende il cavallo in e5 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7e5"} [3] {"pos":"r2qkbnr/pp2pppp/3p4/2p1n3/2P1P3/5N2/PP1P1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7e5"} [5] {"a":"d7e5","b":"g7g6","distacco":"minimo","pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":1.5810276679841897,"pos":"r2qkbnr/pp1npppp/3p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7e5"} [7] {"pos":"r2qkbnr/pp2pppp/3p4/2p1n3/2P1P3/5N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"} [8] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r2qkbnr/pp2pppp/3p4/2p1n3/2P1P3/5N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 90: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.08: Bg7 Re1 O-O Bf1 e5 d4 cxd4 cxd4 exd4 Nxd4
  - +0.01: Bd7 d4 cxd4 e5 dxe5 Nxe5 Nc6 cxd4 Bg7 Nc3
  - +0.26: Qb6 Re1 Bg7 Bf1 Nc6 d4 cxd4 cxd4 Bg4 Nbd2
  - +0.26: a6 Re1 Bg7 h3 O-O Bf1 e5 d4 cxd4 cxd4
  - +0.28: Nbd7 Qc2 Qc7 d4 cxd4 Nxd4 Nc5 f3 d5 Nb5
- Fascia: 589 partite; vince il Bianco 42.4%, patta 9.7%, vince il Nero 47.9%
- Mosse più giocate: Bg7 96.6%, Nc6 1.5%, Bd7 0.7%, Nbd7 0.3%, Bg4 0.3%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8d7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 93,7% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1e1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 29,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e2b5]] [[f:8]], che dà scacco al re [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c8d7","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":93.72837370242215,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":29.158356601515756,"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [8] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","type":"migliore","uci":"e2b5"} [9] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","type":"effetto","uci":"e2b5"}

## Posizione 91: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. h3 g6 5. Bd3

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - -0.04: Bg7 Bc2 e5 d4 cxd4 cxd4 exd4 Nxd4 Nc6 O-O
  - -0.03: Nc6 Bc2 e5 d4 cxd4 cxd4 exd4 O-O Bg7 Nxd4
  - +0.07: e5 O-O Bg7 Bb5+ Bd7 Bxd7+ Qxd7 d4 exd4 Re1
  - +0.18: Bh6 Bc2 Nc6 O-O Qb6 Re1 O-O d3 Bxc1 Qxc1
  - +0.38: Qb6 O-O Nc6 Re1 Bg7 Bf1 Nd7 d3 Nde5 Nfd2
- Fascia: 248 partite; vince il Bianco 50.0%, patta 10.9%, vince il Nero 39.1%
- Mosse più giocate: Bg7 96.4%, Nc6 2.4%, e5 0.8%, Qc7 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8g7]] compare nel 96,4% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d3c2]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 62,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e1g1]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":96.37096774193549,"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":5,"percent":62.916666666666664,"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d3c2"} [8] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 92: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4 5. Nxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.24: Nf6 h3 e5 Nde2 h5 g3 b5 Nd5 Nbd7 Bg5
  - +0.28: Nc6 h3 Nf6 g4 g6 Be3 Nxd4 Bxd4 e5 Be3
  - +0.35: e6 g4 b5 a3 Bb7 Be3 Ne7 h4 Nbc6 f4
  - +0.48: e5 Nf5 Be6 Ne3 Nf6 g3 g6 Bg2 Bg7 O-O
  - +0.58: g6 Be3 Bg7 Qd2 Nf6 f3 h5 h3 b6 Bc4
- Fascia: 641 partite; vince il Bianco 54.3%, patta 7.2%, vince il Nero 38.5%
- Mosse più giocate: Nf6 64.0%, e6 11.9%, e5 10.5%, g6 5.6%, Nc6 4.2%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 35,6% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 20,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c1e3]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.59879419018909,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":20.796067049694962,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [10] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 93: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.24: e6 Bb3 Nge7 O-O O-O d3 b6 Ne2 a5 c3
  - 0.00: d6 O-O e6 d4 cxd4 Nb5 a6 Nbxd4 Nxd4 Nxd4
  - 0.00: a6 d3 e6 Be3 b5 Bb3 d6 O-O Nge7 a3
  - +0.18: Na5 Be2 Nc6 O-O d6 Qe1 e6 e5 Nge7 d4
  - +0.26: Nd4 O-O e6 e5 Nxf3+ Qxf3 d5 exd6 Qxd6 d3
- Fascia: 1757 partite; vince il Bianco 45.6%, patta 8.8%, vince il Nero 45.6%
- Mosse più giocate: e6 80.1%, d6 15.0%, a6 2.1%, Nf6 1.4%, Nd4 0.6%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio alla donna in d8 [[f:2]]. Ora il cavallo in c3 non ha più libera la casa d5, controllata dal pedone in e6 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 66,8% delle partite [[f:7]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 40,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"d7d6","distacco":"piccolo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":66.82352941176471,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"level":4,"percent":40.27504911591356,"pos":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 94: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bb5

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.27: Nd4 O-O Nxb5 Nxb5 a6 Nc3 b5 d3 Bb7 Qe2
  - +0.27: Qa5 Bxc6 bxc6 d3 c4 O-O cxd3 cxd3 Nf6 h3
  - +0.35: Rb8 Bxc6 bxc6 d3 d6 h3 Nh6 O-O O-O Qe1
  - +0.38: Na5 d4 cxd4 Nxd4 a6 Be2 d5 e5 f6 Nf3
  - +0.40: d6 Bxc6+ bxc6 d3 Rb8 h3 c4 dxc4 Bxc3+ bxc3
- Fascia: 1399 partite; vince il Bianco 45.4%, patta 8.5%, vince il Nero 46.1%
- Mosse più giocate: Nd4 67.7%, e6 13.0%, d6 10.4%, a6 5.3%, Nf6 1.5%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Lottare per il centro è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c6d4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 67,7% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e1g1]], compare nel 61,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","type":"migliore","uci":"c6d4"} [4] {"a":"c6d4","b":"d8a5","distacco":"sensibile","pos":"r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":67.69120800571838,"pos":"r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [6] {"level":5,"percent":61.693548387096776,"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 95: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3 a6 5. Bd3

- FEN: `r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - 0.00: g6 Nxd4 cxd4 Ne2 d5 c3 dxc3 Qa4+ Bd7 Qd4
  - +0.10: e6 O-O Nc6 a4 d5 exd5 exd5 Re1+ Be7 Bf1
  - +0.17: Nc6 Be2 e5 O-O d6 Nd5 Be7 c3 Nf6 Nxf6+
  - +0.21: Nxf3+ Qxf3 d6 a4 Bd7 Be2 e6 Qg3 Bc6 d3
  - +0.27: h5 Nxd4 cxd4 Ne2 e5 c3 dxc3 dxc3 d5 O-O
- Fascia: 467 partite; vince il Bianco 40.5%, patta 11.1%, vince il Nero 48.4%
- Mosse più giocate: g6 54.4%, Nc6 18.0%, e6 11.8%, d6 6.6%, b5 5.4%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g7g6]] compare nel 54,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:f3d4]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 57,1% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":54.389721627408996,"pos":"r1bqkbnr/1p1ppppp/p7/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"level":5,"percent":57.08661417322835,"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 96: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Bc4 e6 5. Nge2

- FEN: `r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.11: Nf6 O-O a6 a4 d5 exd5 exd5 Ba2 Bd6 d3
  - -0.09: a6 Nxd4 cxd4 Ne2 Bc5 O-O Nf6 d3 d5 Bb3
  - +0.12: Be7 Nxd4 cxd4 Ne2 Nf6 d3 Qb6 O-O O-O a4
  - +0.22: Ne7 Nxd4 cxd4 Ne2 Qc7 Bb3 Nc6 d3 b5 O-O
  - +0.30: Qc7 d3 a6 Nxd4 cxd4 Ne2 b5 Bb3 Bc5 O-O
- Fascia: 315 partite; vince il Bianco 53.3%, patta 11.4%, vince il Nero 35.2%
- Mosse più giocate: a6 32.7%, Nf6 25.1%, Ne7 13.0%, Nxe2 8.3%, g6 7.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:g8f6]] si vede nel 25,1% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e1g1]], compare nel 75,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r1bqkb1r/pp1p1ppp/4pn2/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":25.07936507936508,"pos":"r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":5,"percent":75.78947368421053,"pos":"r1bqkb1r/pp1p1ppp/4pn2/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bqkb1r/pp1p1ppp/4pn2/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 97: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.08: Rb8 a4 d6 Nge2 a6 O-O b5 axb5 axb5 f4
  - -0.05: d6 Nge2 Rb8 a4 a6 O-O b5 axb5 axb5 f4
  - 0.00: e6 Nge2 Nge7 O-O O-O Bg5 b6 Qd2 Rb8 a4
- Fascia: 2064 partite; vince il Bianco 46.6%, patta 9.8%, vince il Nero 43.6%
- Mosse più giocate: d6 40.4%, e6 35.4%, Nf6 11.0%, e5 5.9%, Rb8 5.8%
- La tua mossa: **d6** (regola: identita)
  - Base (mossa): Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Siciliana chiusa» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:a8b8]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d7d6]] compare nel 40,4% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:c1e3]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 41,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:g1e2]] [[f:10]], che difende il cavallo in c3 [[f:11]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","type":"effetto","uci":"d7d6"} [4] {"openingId":"6da8cb28b4","pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","type":"nome"} [5] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","type":"migliore","uci":"a8b8"} [7] {"a":"a8b8","b":"d7d6","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":5,"percent":40.35852713178294,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"level":5,"percent":41.591468416735026,"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [10] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"} [11] {"kind":"difende","params":{"attaccante":"g7","casa":"c3","chi":"b","con":"n","da":"e2","pezzo":"n","stato":"attaccato"},"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 98: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. Nge2

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.09: d6 d3 e6 Be3 Nge7 a4 Nd4 O-O O-O Bc1
  - 0.00: Rb8 a4 d6 O-O e6 d3 Nge7 Bg5 a6 Qd2
  - 0.00: e6 d3 d6 Be3 Nge7 h4 h5 d4 Qb6 dxc5
- Fascia: 1182 partite; vince il Bianco 43.6%, patta 10.1%, vince il Nero 46.4%
- Mosse più giocate: d6 36.4%, e6 34.5%, Nf6 14.6%, e5 7.1%, Rb8 3.9%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a8b8]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d7d6]] compare nel 36,4% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:e1g1]]: la trovi nel 62,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d3]] [[f:9]], che lasciando d2 apre la strada all'alfiere in c1 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"a8b8","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":36.37901861252115,"pos":"r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"level":5,"percent":62.10826210826211,"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R w KQkq -","type":"migliore","uci":"d2d3"} [10] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 99: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d6 Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7
  - +0.18: e6 Nf3 d6 Bc4 Be7 O-O O-O Qe2 a6 Nc3
  - +0.26: Nc6 Nc3 e6 Nf3 d6 Bd3 dxe5 dxe5 Nxc3 bxc3
- Fascia: 4199 partite; vince il Bianco 43.5%, patta 11.1%, vince il Nero 45.4%
- Mosse più giocate: d6 54.1%, Nc6 25.1%, e6 18.3%, g6 1.6%, b6 0.6%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 35,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:g1f3]], compare nel 35,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":35.732488995289216,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":3,"percent":35.66839378238342,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 100: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nc3
  - 0.00: Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nc3
  - +0.16: e6 cxd4 d6 Bc4 Be7 O-O O-O Re1 Nc6 exd6
- Fascia: 3158 partite; vince il Bianco 45.4%, patta 11.6%, vince il Nero 43.1%
- Mosse più giocate: Nc6 51.3%, d6 25.8%, e6 21.2%, g6 0.9%, dxc3 0.3%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Il pedone in d6 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in d6 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:d7d6]] si vede nel 24,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c3d4]], che compare nel 61% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e5d6]] [[f:8]], che prende il pedone in d6 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":24.897907095456866,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":4,"percent":60.98020735155514,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5d6"} [9] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5d6"}

## Posizione 101: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. d4

- FEN: `r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.08: cxd4 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7
  - +0.20: d6 exd6 cxd4 Nxd4 Qxd6 Na3 Nxd4 Qxd4 e6 Bb5+
  - +0.93: e6 c4 Nde7 d5 Nd4 Nxd4 cxd4 Qxd4 d6 Bd3
  - +1.21: b5 Bxb5 e6 O-O cxd4 cxd4 Rb8 Bc4 d6 Nc3
  - +1.42: g6 dxc5 Nc7 Na3 b6 cxb6 axb6 Bf4 Bg7 Bg3
- Fascia: 1702 partite; vince il Bianco 43.9%, patta 11.8%, vince il Nero 44.4%
- Mosse più giocate: cxd4 93.3%, d6 3.6%, e6 2.9%, Nxd4 0.1%, c4 0.1%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c5d4]] compare nel 93,3% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:c3d4]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 70,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f1c4]] [[f:7]], che attacca il cavallo in d5 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d7d6","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":93.30199764982373,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":5,"percent":70.29933158965417,"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [8] {"kind":"attacca","params":{"casa":"d5","con":"b","da":"c4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 102: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4

- FEN: `r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.09: Nb6 Bb3 d5 exd6 Qxd6 O-O c4 Bc2 Bg4 Re1
  - +0.10: e6 O-O d6 d4 Be7 exd6 Qxd6 dxc5 Qxc5 Qe2
  - +0.45: Nc7 d4 d5 exd6 exd6 d5 Ne5 Nxe5 dxe5 O-O
  - +1.64: Nf4 d4 Ng6 h4 d5 exd6 cxd4 cxd4 exd6 Qb3
- Fascia: 1229 partite; vince il Bianco 46.3%, patta 10.5%, vince il Nero 43.2%
- Mosse più giocate: Nb6 88.0%, e6 10.7%, Nc7 1.2%, Ndb4 0.1%
- La tua mossa: **Nb6** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in b6 tiene d'occhio la casa d5 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d5b6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'88% delle partite [[f:7]]. Aspettati [[l:Q:c4b3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 93,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"c4","con":"b","da":"d5","pezzo":"n"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [2] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"b6","pezzo":"n"},"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [4] {"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d5b6"} [6] {"a":"d5b6","b":"e7e6","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":88.03905614320587,"pos":"r1bqkb1r/pp1ppppp/2n5/2pnP3/2B5/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [8] {"level":5,"percent":93.43807763401108,"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b3"} [9] {"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c4b3"}

## Posizione 103: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Bc4 Nb6 5. Bb3

- FEN: `rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - 0.00: d6 exd6 Qxd6 Na3 Bf5 d4 cxd4 Nb5 Qc6 a4
  - +0.05: c4 Bc2 d6 exd6 Qxd6 Na3 Nc6 Nf3 Ne5 Nxe5
  - +0.09: d5 d4 cxd4 cxd4 Bf5 h4 Nc6 Ne2 h6 Nbc3
  - +0.17: Nc6 Nf3 d6 exd6 Qxd6 O-O c4 Bc2 Bg4 Re1
- Fascia: 545 partite; vince il Bianco 42.9%, patta 9.7%, vince il Nero 47.3%
- Mosse più giocate: c4 42.9%, d5 17.4%, Nc6 17.1%, d6 12.5%, e6 7.7%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d6 sfida il pedone avversario in e5, al centro, e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d6 sfida il pedone avversario in e5, al centro, e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c5c4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:d7d6]] si vede nel 12,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e5d6]], compare nel 75% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbqkb1r/pp2pppp/1n1p4/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"c5c4","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":12.477064220183486,"pos":"rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":5,"percent":75,"pos":"rnbqkb1r/pp2pppp/1n1p4/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"e5d6"} [9] {"pos":"rnbqkb1r/pp2pppp/1n1p4/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"e5d6"}

## Posizione 104: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.17: e6 Be2 Nf6 O-O Qc7 Nb5 Qb8 e5 Nd5 Bc4
  - -0.09: d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2 Nh5 Be3
  - 0.00: h6 Bc4 d6 O-O Bd7 Bf4 e5 Qb3 Na5 Bxf7+
- Fascia: 4277 partite; vince il Bianco 45.8%, patta 7.2%, vince il Nero 47.0%
- Mosse più giocate: e6 46.3%, d6 35.9%, g6 8.8%, a6 4.5%, e5 2.4%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:e7e6]] compare nel 23,7% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 59,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1e2]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":23.69539424010355,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":3,"percent":59.687346134908914,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 105: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.27: e6 Nf3 Bb4 O-O Nge7 Re1 O-O a3 Bxc3 bxc3
  - -0.21: a6 Nf3 d6 O-O Nf6 Bf4 e6 Qe2 Nh5 Be3
  - -0.12: Nf6 Nf3 e6 Qe2 d6 O-O a6 Rd1 Qc7 Bf4
  - -0.12: d6 Nf3 a6 Bf4 e6 O-O Be7 Qe2 e5 Be3
  - 0.00: h6 Nf3 a6 O-O e6 Bf4 d6 Qe2 Nge7 Rfd1
- Fascia: 922 partite; vince il Bianco 42.8%, patta 8.7%, vince il Nero 48.5%
- Mosse più giocate: e6 58.9%, d6 23.2%, g6 5.6%, Nf6 5.6%, a6 5.3%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 56,1% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'87,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":56.136466848319714,"pos":"r1bqkbnr/pp1ppppp/2n5/8/2B1P3/2N5/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"level":4,"percent":87.81729804799012,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 106: 1. e4 c5 2. d4 cxd4 3. Nf3 d6 4. Nxd4 Nf6 5. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 55471 partite; vince il Bianco 47.7%, patta 8.5%, vince il Nero 43.8%
- Mosse più giocate: a6 64.4%, g6 21.8%, Nc6 10.6%, e6 1.9%, e5 0.9%
- La tua mossa: **a6** (regola: identita)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 107: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 36126 partite; vince il Bianco 48.5%, patta 7.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 25.2%, Be3 18.3%, Be2 12.0%, Bc4 10.8%, f3 9.9%
- Avversario: **Bg5** (25.2%, 9103 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 20% delle partite [[f:7]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 70,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"openingId":"ab24ebbd12","pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":20.04078739929707,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":4,"percent":70.62190370833534,"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **Be3** (18.3%, 6623 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c1e3]] compare nel 19,4% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e5]]: la trovi nel 53% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"openingId":"aa8479a2db","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":19.353765602626595,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":53.00695148801425,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Be2** (12.0%, 4324 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Opocensky Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c1e3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1e2]] si gioca nel 13,7% dei casi [[f:7]]. Aspettati [[l:Q:e7e5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 53,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"openingId":"cd0df5d2ca","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":13.72404383440123,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1e2"} [8] {"level":4,"percent":53.83544964341625,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e5"}
- Avversario: **Bc4** (10.8%, 3908 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Lipnitsky Attack» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:f1c4]] si vede nel 13,4% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 69,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"612f5c80d3","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"f1c4","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":13.363417656219115,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [9] {"level":4,"percent":69.18856583729382,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [10] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **f3** (9.9%, 3572 partite, solida)
  - Base (mossa): Il pedone in f3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in f3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:c1e3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:f2f3]] si vede nel 9,4% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e5]], compare nel 54% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [4] {"a":"c1e3","b":"f2f3","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":9.405689986838109,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f2f3"} [6] {"level":4,"percent":54.015407079200436,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [7] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"}
- Avversario: **h3** (8.5%, 3073 partite, solida)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Adams Attack» [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Adams Attack» [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:c1e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:h2h3]] si vede nell'8,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:e7e5]], che compare nel 61% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"openingId":"57c107c2b1","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","type":"nome"} [2] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [4] {"a":"c1e3","b":"h2h3","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":8.506338924874052,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [6] {"level":5,"percent":61.00097497562561,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [7] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **a4** (3.2%, 1161 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:2]][[f:3]]. La mossa [[l:P:a2a4]] compare nel 3,2% delle partite tra giocatori da 2200 in su [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e7e5]], compare nel 63,7% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [3] {"a":"c1e3","b":"a2a4","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [4] {"level":5,"percent":3.2137518684603883,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"a2a4"} [5] {"level":5,"percent":63.66723259762309,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [6] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"}

## Posizione 108: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.02: Qe3 g6 Be2 Bg7 O-O Bg4 Rd1 Nd7 Nd5 O-O
  - 0.00: Bb5 Bd7 Qd3 g6 Bg5 Bg7 Nd5 Nxd5 exd5 Nb4
  - 0.00: Qd3 g6 Nd5 Bg7 Nxf6+ Bxf6 c3 Qa5 Be2 O-O
- Fascia: 323 partite; vince il Bianco 49.5%, patta 10.2%, vince il Nero 40.2%
- Mosse più giocate: Bb5 82.0%, Qd3 10.8%, Qe3 4.3%, Qa4 1.2%, Qd1 1.2%
- Avversario: **Bb5** (82.0%, 265 partite, solida)
  - Base (mossa): L'alfiere esce in b5 e da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b5 e da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:d4e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1b5]] compare nel 77,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c8d7]], compare nell'80% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [6] {"a":"d4e3","b":"f1b5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":77.10674157303372,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"f1b5"} [8] {"level":4,"percent":80.03246753246754,"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [9] {"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"c8d7"}

## Posizione 109: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6

- FEN: `r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.20: Be3 Qxd6 Nbd2 Nf6 Nc4 Qxd1+ Rxd1 e6 Nd6+ Bxd6
  - +0.15: dxe7 Qxd1+ Kxd1 Bxe7 Be3 O-O a3 Rd8+ Kc1 Be6
  - 0.00: c3 Nxd6 Na3 e5 Be3 f6 Qc2 Be6 O-O-O Qa5
  - 0.00: a4 Qxd6 Qxd6 Nxd6 Na3 e5 Be3 f6 Nb5 Nxb5
  - 0.00: Nbd2 Nxd6 Nc4 e5 Be3 Be6 Nxd6+ Bxd6 Ng5 Bd5
- Fascia: 61 partite; vince il Bianco 34.4%, patta 13.1%, vince il Nero 52.5%
- Mosse più giocate: Bd3 62.3%, dxe7 9.8%, Be3 8.2%, Bb5 8.2%, Qd5 3.3%
- Avversario: **Bd3** (62.3%, 38 partite, solida)
  - Base (mossa): L'alfiere esce in d3 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d3 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:c1e3]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1d3]] compare nel 43,4% delle partite [[f:7]]. Aspettati [[l:Q:e4d6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 96,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"attacca","params":{"casa":"e4","con":"b","da":"d3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1d3","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":43.40659340659341,"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":96.20253164556962,"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e4d6"} [9] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e4d6"}

## Posizione 110: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6

- FEN: `r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - +0.22: Qe2 Rc8 c3 e6 Rd1 Be7 d4 O-O e5 Ne8
  - +0.18: d3 g6 c4 Bg7 Nc3 O-O h3 a6 Be3 Qa5
  - +0.17: Re1 a6 c3 e6 d4 Be7 d5 exd5 exd5 O-O
  - 0.00: Nc3 e6 d3 Be7 a4 Rc8 Ne1 Nb8 f4 Nc6
  - -0.05: Qe1 e6 b3 Be7 Bb2 O-O c4 a6 d3 b5
- Fascia: 984 partite; vince il Bianco 49.9%, patta 11.0%, vince il Nero 39.1%
- Mosse più giocate: Re1 56.0%, Qe2 34.5%, d3 6.1%, Nc3 3.0%, d4 0.3%
- Avversario: **Re1** (56.0%, 551 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa della torre in e1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa della torre in e1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:d1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:f1e1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:g7g6]], che compare nel 43,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"f1e1","distacco":"minimo","pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":51.88946229399034,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":43.15992292870906,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"a7a6"}
- Avversario: **Qe2** (34.5%, 339 partite, solida)
  - Base (mossa): La donna in e2 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La donna in e2 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d3]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:d1e2]] compare nel 34,5% delle partite tra giocatori da 2200 in su [[f:5]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 43,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d1e2"} [2] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"d2d3","distacco":"minimo","pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":34.45121951219512,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"d1e2"} [6] {"level":5,"percent":43.440233236151606,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -","type":"migliore","uci":"e7e6"}

## Posizione 111: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. c4 Ne5

- FEN: `r2qkbnr/pp2pppp/3p4/2p1n3/2P1P3/5N2/PP1P1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.14: Nxe5 dxe5 Nc3 Nf6 d3 e6 f4 Be7 Rf1 O-O
  - +0.13: Nc3 Nd3+ Ke2 Nf4+ Kf1 Nd3 Qe2 Nxc1 Rxc1 e6
  - +0.04: d4 Nxf3+ gxf3 cxd4 Qxd4 e6 Na3 a6 Bd2 Qc7
  - 0.00: O-O e6 d3 Ne7 Nc3 Nxf3+ Qxf3 Nc6 Qh3 Be7
  - -0.01: d3 e6 O-O Ne7 Nc3 Nxf3+ Qxf3 Nc6 Qh3 Be7
- Fascia: 4 partite; vince il Bianco 25.0%, patta 25.0%, vince il Nero 50.0%
- Mosse più giocate: Nxe5 50.0%, d3 25.0%, d4 25.0%
- Fine della linea: dati-insufficienti

## Posizione 112: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O Bg7

- FEN: `rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Bb5+ Nc6 d4 O-O d5 a6 Be2 Na5 b4 cxb4
  - -0.04: Qc2 Qc7 a4 O-O Na3 e5 Re1 Nc6 d4 exd4
  - -0.06: Re1 O-O Bf1 e5 d4 cxd4 cxd4 exd4 Nxd4 Nc6
  - -0.14: d3 O-O a3 b6 Re1 Nbd7 a4 a6 Bg5 h6
  - -0.17: a3 O-O d3 b6 Re1 Nbd7 a4 a6 Bg5 h6
- Fascia: 580 partite; vince il Bianco 41.4%, patta 10.2%, vince il Nero 48.4%
- Mosse più giocate: Re1 42.1%, Bb5+ 25.5%, h3 9.1%, d3 8.4%, Qc2 5.9%
- Avversario: **Re1** (42.1%, 244 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi preferisce [[l:P:e2b5]], ma questa mossa è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1e1]] compare nel 42,1% delle partite [[f:4]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 96,3% delle partite) e l'analisi la sceglie anche lei [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","type":"migliore","uci":"e2b5"} [3] {"a":"e2b5","b":"f1e1","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","secondo":false,"type":"confronto"} [4] {"level":5,"percent":42.06896551724138,"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [5] {"level":5,"percent":96.29629629629629,"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 113: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. h3 g6 5. Bd3 Bg7

- FEN: `rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2PB1N1P/PP1P1PP1/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.03: O-O O-O Bc2 e5 d4 exd4 cxd4 cxd4 Nxd4 Nc6
  - +0.03: Bc2 e5 O-O Nc6 d4 cxd4 cxd4 exd4 Nxd4 O-O
  - -0.30: Na3 e5 Bc2 O-O d3 a6 Bg5 b5 Bxf6 Qxf6
- Fascia: 240 partite; vince il Bianco 49.6%, patta 10.8%, vince il Nero 39.6%
- Mosse più giocate: Bc2 62.9%, O-O 36.7%, Qe2 0.4%
- Fine della linea: copertura

## Posizione 114: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4 5. Nxd4 Nf6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 36126 partite; vince il Bianco 48.5%, patta 7.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 25.2%, Be3 18.3%, Be2 12.0%, Bc4 10.8%, f3 9.9%
- Fine della linea: copertura

## Posizione 115: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4 e6

- FEN: `r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.29: O-O Nge7 Bb3 O-O d3 b6 Ne2 a5 c3 Ba6
  - -0.30: Bb3 Nge7 O-O O-O d3 b6 Ne2 a5 a4 d5
  - -0.32: d3 Nge7 Bb3 O-O O-O b6 Ne2 a5 a4 d5
- Fascia: 1465 partite; vince il Bianco 44.1%, patta 8.5%, vince il Nero 47.4%
- Mosse più giocate: O-O 38.2%, d3 27.2%, f5 24.0%, e5 5.3%, a3 2.2%
- Fine della linea: copertura

## Posizione 116: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bb5 Nd4

- FEN: `r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.23: O-O a6 Be2 d6 d3 e6 a4 Ne7 Nb1 O-O
  - -0.25: Bc4 d6 O-O Nf6 e5 Ng4 d3 O-O h3 Nh6
  - -0.28: a4 b6 Be2 Bb7 d3 d6 O-O e6 Nxd4 Bxd4+
  - -0.36: Be2 d6 O-O Nh6 Nxd4 cxd4 Bb5+ Bd7 Bxd7+ Qxd7
  - -0.48: Nxd4 cxd4 Ne2 Nh6 O-O O-O Bc4 e6 Bd3 b5
- Fascia: 992 partite; vince il Bianco 41.8%, patta 9.0%, vince il Nero 49.2%
- Mosse più giocate: O-O 61.7%, Nxd4 11.9%, Bc4 10.6%, a4 5.2%, Bd3 4.9%
- Avversario: **O-O** (61.7%, 612 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b5c4]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 61,7% delle partite [[f:5]]. Aspettati [[l:Q:a7a6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 43% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b5c4","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":61.693548387096776,"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":42.97385620915033,"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -","type":"migliore","uci":"a7a6"}

## Posizione 117: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3 a6 5. Bd3 g6

- FEN: `r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - 0.00: a4 Bg7 O-O d6 Nxd4 cxd4 Ne2 d5 exd5 Qxd5
  - 0.00: Rb1 Nf6 e5 Nh5 b4 cxb4 Nxd4 bxc3 dxc3 d6
  - 0.00: Nxd4 cxd4 Ne2 d5 c3 dxc3 Qa4+ Bd7 Qd4 dxe4
  - 0.00: O-O Bg7 a4 d6 Nxd4 cxd4 Ne2 d5 exd5 Qxd5
  - -0.13: h3 Bg7 O-O e6 Rb1 Nc6 Re1 Nge7 a3 b5
- Fascia: 254 partite; vince il Bianco 40.6%, patta 11.4%, vince il Nero 48.0%
- Mosse più giocate: Nxd4 57.1%, O-O 22.8%, b4 13.8%, Rb1 4.7%, b3 1.2%
- Avversario: **Nxd4** (57.1%, 145 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d4 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:a2a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f3d4]] compare nel 57,1% delle partite [[f:6]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 99,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a4"} [5] {"a":"a2a4","b":"f3d4","distacco":"minimo","pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":57.08661417322835,"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3nP3/2NB1N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":5,"percent":99.3103448275862,"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [8] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 118: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Bc4 e6 5. Nge2 Nf6

- FEN: `r1bqkb1r/pp1p1ppp/4pn2/2p5/2BnP3/2N5/PPPPNPPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: O-O a6 a4 d5 exd5 exd5 Ba2 Nxe2+ Qxe2+ Be7
  - -0.15: Bb3 d6 O-O Be7 Nxd4 cxd4 Ne2 Nxe4 Ba4+ Bd7
  - -0.21: h3 d5 exd5 exd5 Nxd4 dxc4 Qe2+ Qe7 Ndb5 Qxe2+
  - -0.24: d3 d5 exd5 exd5 Bb3 Nxb3 axb3 d4 Ne4 Be7
  - -0.31: Bd3 Nc6 Bb5 Qb6 a4 Be7 O-O O-O Re1 d6
- Fascia: 95 partite; vince il Bianco 60.0%, patta 8.4%, vince il Nero 31.6%
- Mosse più giocate: O-O 75.8%, d3 18.9%, e5 5.3%
- Fine della linea: copertura

## Posizione 119: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6

- FEN: `r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Nge2 e6 Be3 Nd4 Bd2 Nc6 Be3
  - -0.08: a4 e6 Nge2 Nge7 Be3 O-O O-O e5 Qc1 Bg4
  - -0.15: Nf3 Nf6 O-O O-O a4 Rb8 Nd5 Nxd5 exd5 Nb4
- Fascia: 1219 partite; vince il Bianco 45.0%, patta 10.1%, vince il Nero 44.9%
- Mosse più giocate: Be3 41.6%, f4 27.6%, Nge2 23.1%, h3 4.3%, Nh3 1.1%
- Avversario: **Be3** (41.6%, 507 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:g1e2]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c1e3]] compare nel 41,6% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 30,8% delle partite [[f:9]]. L'analisi risponde con [[l:Q:a8b8]] [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"b"},"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","type":"effetto","uci":"c1e3"} [4] {"openingId":"3ae49e5fc2","pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","type":"nome"} [5] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1e2"} [7] {"a":"g1e2","b":"c1e3","distacco":"minimo","pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":5,"percent":41.591468416735026,"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [9] {"level":5,"percent":30.798479087452474,"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","type":"migliore","uci":"a8b8"}

## Posizione 120: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. Nge2 d6

- FEN: `r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d3 e6 O-O Nge7 Bg5 h6 Be3 Nd4 Bd2 Ndc6
  - 0.00: O-O e5 Nd5 Nge7 Nxe7 Nxe7 d3 Be6 Be3 O-O
  - -0.11: Rb1 e6 d3 Nge7 Be3 e5 O-O O-O f4 Nd4
  - -0.12: a4 e5 O-O Nge7 d3 O-O Bg5 h6 Bd2 Kh7
  - -0.20: a3 e6 d3 Nge7 O-O O-O Be3 Nd4 a4 a6
- Fascia: 702 partite; vince il Bianco 42.2%, patta 10.8%, vince il Nero 47.0%
- Mosse più giocate: O-O 62.1%, d3 34.3%, h3 2.8%, f4 0.4%, a4 0.1%
- Fine della linea: copertura

## Posizione 121: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7
  - 0.00: Bc4 Nb6 Bb3 dxe5 Qh5 e6 dxe5 Qd3 Nc3 Nc6
  - -0.09: exd6 Nc6 Nc3 Qxd6 Nf3 Bg4 Be2 e6 h3 Bh5
- Fascia: 2287 partite; vince il Bianco 41.4%, patta 10.8%, vince il Nero 47.8%
- Mosse più giocate: Nf3 52.7%, exd6 18.1%, Bc4 16.8%, f4 7.7%, Nc3 3.2%
- Avversario: **Nf3** (52.7%, 1206 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3: da lì difende il pedone in e5, che il pedone in d6 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3: da lì difende il pedone in e5, che il pedone in d6 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f1c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 39,6% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 68,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"difende","params":{"attaccante":"d6","casa":"e5","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":39.56078930617441,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":4,"percent":68.71782299583231,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 122: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 d6

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-cloud-eval`:
  - 0.00: exd6 e6 Nxd4 Bxd6 g3 Nc6 Bg2 Nxd4 Qxd4 O-O
  - 0.00: Bb5+ Bd7 Bc4 Nb6 Bxf7+ Kxf7 e6+ Kxe6 Ng5+ Kf6
  - 0.00: Qxd4 e6 Nbd2 Nc6 Qe4 dxe5 Nxe5 Be7 Nxc6 bxc6
  - 0.00: cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nc3 Nxe5
  - -0.04: Bc4 Nb6 Bb3 Nc6 exd6 Qxd6 Nxd4 Nxd4 cxd4 Be6
- Fascia: 1097 partite; vince il Bianco 43.7%, patta 13.6%, vince il Nero 42.8%
- Mosse più giocate: cxd4 61.0%, Bc4 18.5%, exd6 11.2%, Qxd4 7.9%, Bb5+ 1.1%
- Avversario: **cxd4** (61.0%, 669 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che il pedone in d6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che il pedone in d6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e5d6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c3d4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 61% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [2] {"kind":"difende","params":{"attaccante":"d6","casa":"e5","chi":"p","con":"p","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5d6"} [5] {"a":"e5d6","b":"c3d4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":60.984503190519604,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"level":5,"percent":78.61333333333333,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 123: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. d4 cxd4

- FEN: `r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - 0.00: Bc4 Nb6 Bb3 d5 exd6 Qxd6 O-O Be6 Nxd4 Nxd4
  - 0.00: cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7
  - -0.10: Bd2 d6 cxd4 Bg4 Bb5 dxe5 dxe5 Qc7 Nc3 Nxc3
  - -0.12: Qb3 Qa5 Bd2 dxc3 Nxc3 e6 Nxd5 Qxd5 Qxd5 exd5
- Fascia: 3441 partite; vince il Bianco 43.6%, patta 11.7%, vince il Nero 44.8%
- Mosse più giocate: cxd4 70.3%, Bc4 28.7%, Be2 0.4%, c4 0.2%, Bb5 0.2%
- Avversario: **cxd4** (70.3%, 2419 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che il cavallo in c6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che il cavallo in c6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:f1c4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c3d4]] compare nel 70,3% delle partite [[f:6]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'87,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [2] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"p","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c3d4"} [3] {"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [5] {"a":"f1c4","b":"c3d4","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":70.29933158965417,"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"level":5,"percent":87.16307277628033,"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 124: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6

- FEN: `r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.23: Bb3 d5 exd6 Qxd6 O-O c4 Bc2 Bg4 Re1 e6
  - -0.10: Be2 g6 a4 Bg7 d4 cxd4 cxd4 d6 a5 Nd5
  - -0.11: Na3 Nxc4 Nxc4 b5 Ne3 e6 O-O Bb7 d4 cxd4
  - -0.32: Bb5 a6 Bxc6 dxc6 O-O Bf5 d4 e6 a4 cxd4
- Fascia: 1082 partite; vince il Bianco 46.1%, patta 10.3%, vince il Nero 43.6%
- Mosse più giocate: Bb3 93.4%, Bb5 2.4%, Be2 2.1%, d3 1.3%, Bxf7+ 0.6%
- Avversario: **Bb3** (93.4%, 1011 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del cavallo in b6 e in b3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Stoltz Attack» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del cavallo in b6 e in b3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Stoltz Attack» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c4e2]], resta poco indietro [[f:4]][[f:5]]. [[l:P:c4b3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 93,4% delle partite [[f:6]]. Aspettati [[l:Q:c5c4]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 43,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"b6","con":"n","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b3"} [2] {"openingId":"bdcb1e3d90","pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c4b3"} [5] {"a":"c4b3","b":"c4e2","distacco":"piccolo","pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":93.43807763401108,"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b3"} [7] {"level":5,"percent":43.89561975768873,"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5c4"} [8] {"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5c4"}

## Posizione 125: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Bc4 Nb6 5. Bb3 d6

- FEN: `rnbqkb1r/pp2pppp/1n1p4/2p1P3/8/1BP5/PP1P1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - +0.07: exd6 Qxd6 Na3 a6 Ne2 Nc6 O-O g6 Re1 Bg7
  - +0.03: Nf3 c4 Bc2 dxe5 Nxe5 Qd5 Qe2 f6 Nf3 Qe6
  - -0.12: Na3 dxe5 Qh5 e6 Qxe5 Nc6 Qe4 e5 Nf3 Qf6
  - -0.14: Qe2 dxe5 Qxe5 c4 Bc2 Nc6 Qe2 Be6 Na3 g6
  - -0.27: d4 dxe5 dxe5 Qxd1+ Kxd1 Bg4+ f3 Bf5 Bc2 g6
- Fascia: 68 partite; vince il Bianco 44.1%, patta 8.8%, vince il Nero 47.1%
- Mosse più giocate: exd6 75.0%, Nf3 11.8%, d4 5.9%, e6 4.4%, f4 2.9%
- Fine della linea: copertura

## Posizione 126: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.09: Be2 Nf6 O-O d5 exd5 exd5 Qb3 Bb4 Rd1 Bxc3
  - -0.22: Bc4 Bb4 O-O Nge7 a3 Bxc3 bxc3 d5 exd5 exd5
  - -0.25: Bf4 Bb4 Qc2 Nge7 a3 Ba5 Be2 a6 O-O Bc7
  - -0.30: Bd3 d6 O-O Be7 Qe2 Nf6 Rd1 Bd7 Bf4 e5
  - -0.37: h3 Be7 Bb5 a6 Bxc6 bxc6 Qd4 Nf6 e5 Nd5
- Fascia: 2768 partite; vince il Bianco 44.4%, patta 6.4%, vince il Nero 49.2%
- Mosse più giocate: Bc4 84.9%, Bf4 5.8%, Be2 3.3%, Bd3 2.9%, Bb5 1.9%
- Avversario: **Bc4** (84.9%, 2349 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:f1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:f1c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 77,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8b4]], compare nel 29,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":77.18344616000266,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 127: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - -0.26: Nf3 Bb4 Qe2 Nge7 O-O Ng6 Rd1 O-O Bg5 Be7
  - -0.36: Qe2 Bc5 Nf3 Nge7 O-O O-O Rd1 a6 Bb3 Ng6
  - -0.47: a3 Nf6 Qe2 Bc5 Nf3 d6 b4 Bb6 Bb2 a6
- Fascia: 738 partite; vince il Bianco 40.1%, patta 10.0%, vince il Nero 49.9%
- Mosse più giocate: Nf3 91.9%, a3 3.3%, Bf4 1.5%, Nge2 1.1%, Be3 0.9%
- Avversario: **Nf3** (91.9%, 678 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nell'87,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8b4]], compare nel 29,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1e2","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":87.81729804799012,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 128: 1. e4 c5 2. d4 cxd4 3. Nf3 d6 4. Nxd4 Nf6 5. Nc3 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 36126 partite; vince il Bianco 48.5%, patta 7.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 25.2%, Be3 18.3%, Be2 12.0%, Bc4 10.8%, f3 9.9%
- Fine della linea: copertura

## Posizione 129: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.02: e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6
  - +0.25: Nbd7 Qd2 e6 f3 h6 Be3 b5 a3 Bb7 O-O-O
  - +0.39: Nc6 Qd2 e6 O-O-O Be7 f4 Qc7 Kb1 Nxd4 Qxd4
- Fascia: 9105 partite; vince il Bianco 49.1%, patta 6.9%, vince il Nero 44.1%
- Mosse più giocate: e6 74.2%, Nbd7 20.2%, e5 3.5%, Nc6 0.6%, b5 0.4%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8d7]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 70,6% delle partite [[f:6]]. Aspettati [[l:Q:f2f4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 52,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"e4a267ace4","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"b8d7","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":70.62190370833534,"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":52.33703974965044,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f4"}

## Posizione 130: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.35: e6 Be2 Be7 Qd2 O-O g4 d5 e5 Ne4 Nxe4
  - +0.36: e5 Nb3 Be6 f3 Nbd7 g4 Be7 Qd2 b5 O-O-O
  - +0.39: Ng4 Bc1 Nf6 f3 e6 Be3 h5 Bd3 Be7 O-O
  - +0.39: Nc6 h3 e5 Nb3 Be6 Qf3 Rc8 O-O-O Na5 Nd5
  - +0.48: Qc7 Qd2 e5 Nb3 Be6 f3 h5 O-O-O Nbd7 Kb1
- Fascia: 6662 partite; vince il Bianco 49.6%, patta 8.1%, vince il Nero 42.3%
- Mosse più giocate: e5 69.6%, e6 16.2%, Ng4 7.4%, g6 2.1%, b5 2.0%
- La tua mossa: **Ng4** (regola: identita)
  - Base (mossa): Il cavallo in g4 tiene d'occhio la casa e5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack, Anti-English» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo in g4 tiene d'occhio la casa e5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack, Anti-English» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f6g4]] si vede nel 6,2% delle partite [[f:6]]. Aspettati [[l:Q:e3g5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 34,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"g4","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f6g4"} [2] {"openingId":"5dba44b5f4","pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"f6g4","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":6.201914751502857,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"frequenza","uci":"f6g4"} [7] {"level":4,"percent":34.53322784810127,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e3g5"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"e3g5"}

## Posizione 131: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: e5 Nb3 Be7 Be3 Be6 O-O O-O Nd5 Nbd7 Qd3
  - +0.25: Nc6 Be3 e5 Nb3 Be6 O-O Rc8 Qd2 Na5 Nxa5
  - +0.28: h6 Be3 e5 Nb3 Be7 Nd2 b5 a4 b4 Nd5
  - +0.33: e6 Be3 Qc7 a4 Nc6 O-O Be7 f4 O-O Kh1
  - +0.46: Nbd7 Be3 Nc5 Bf3 e5 Nb3 Be6 g4 Nfd7 Nxc5
- Fascia: 4334 partite; vince il Bianco 45.2%, patta 9.5%, vince il Nero 45.3%
- Mosse più giocate: e5 72.8%, e6 19.3%, g6 3.4%, b5 1.7%, Nc6 1.2%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Scheveningen Variation, Classical Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Scheveningen Variation, Classical Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:e7e5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e6]] si gioca nel 25,5% dei casi [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e1g1]]: la trovi nel 46,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f2f4]] [[f:8]], che controlla la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"9c0fc79bd5","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e5"} [5] {"a":"e7e5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":25.454861715080884,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":46.57719634600203,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"migliore","uci":"f2f4"} [9] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"effetto","uci":"f2f4"}

## Posizione 132: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.03: e6 O-O Be7 a4 O-O Be3 Nc6 h3 Bd7 Bd3
  - +0.29: g6 Be3 Bg7 f3 b5 Bb3 Nbd7 Qd2 h5 Bg5
  - +0.34: Qc7 Bb3 e6 g4 b5 g5 Nfd7 a3 Nc5 Ba2
  - +0.34: b5 Bd5 Ra7 Nc6 Nxc6 Bxc6+ Bd7 Qd4 Qb8 Bxd7+
  - +0.39: Bd7 Be3 e6 f4 d5 exd5 exd5 Bxd5 Nxd5 Nxd5
- Fascia: 3933 partite; vince il Bianco 48.7%, patta 6.8%, vince il Nero 44.5%
- Mosse più giocate: e6 86.2%, e5 4.7%, b5 4.0%, Qc7 1.9%, g6 1.7%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:g7g6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 33,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":69.18856583729382,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":33.448908831327756,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 133: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.14: e5 Nb3 Be6 Be3 h5 Qd2 Nbd7 O-O-O Be7 a3
  - +0.30: e6 Be3 h5 Bd3 Be7 O-O Qc7 a4 b6 f4
  - +0.38: Qc7 g4 e5 Nb3 Be6 Be3 h6 Qd2 Nbd7 O-O-O
- Fascia: 3589 partite; vince il Bianco 47.6%, patta 7.7%, vince il Nero 44.7%
- Mosse più giocate: e5 71.7%, e6 16.5%, g6 2.7%, b5 2.3%, Nc6 2.0%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Il pedone in e5 controlla la casa f4: se l'alfiere in c1 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e5]] compare nel 54% delle partite [[f:7]]. Aspettati [[l:Q:d4b3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 91,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":54.015407079200436,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [8] {"level":4,"percent":91.25570989092942,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4b3"}

## Posizione 134: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.20: e6 g4 d5 Nde2 Nc6 exd5 Nxd5 Nxd5 exd5 Bg2
  - +0.31: e5 Nb3 Be6 Be3 Nbd7 g4 h6 Qd2 Be7 O-O-O
  - +0.32: h6 Bd3 e5 Nde2 Be6 O-O Nc6 Be3 Be7 f4
  - +0.36: b5 Nd5 e6 Nxf6+ Qxf6 a4 bxa4 Rxa4 Bd7 Ra5
  - +0.40: Nc6 Be3 e5 Nb3 Be6 Qf3 Rc8 O-O-O Na5 Nd5
- Fascia: 3077 partite; vince il Bianco 50.2%, patta 8.5%, vince il Nero 41.3%
- Mosse più giocate: e5 61.0%, e6 21.2%, g6 6.9%, b5 4.1%, h5 3.0%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e5]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e7e6]] compare nel 21,2% delle partite tra giocatori da 2200 in su [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:g2g4]], compare nell'86,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"e7e5","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":21.22196945076373,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":5,"percent":86.85800604229608,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"g2g4"} [7] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"g2g4"}

## Posizione 135: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. a4

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.06: e5 Nb3 Be7 Be2 Nc6 Be3 O-O g4 h6 h4
  - +0.13: e6 a5 Be7 Be2 O-O Be3 e5 Nb3 Be6 Bf3
  - +0.16: g6 Be2 Bg7 O-O O-O a5 Nc6 Nxc6 bxc6 Re1
- Fascia: 1178 partite; vince il Bianco 47.3%, patta 8.8%, vince il Nero 43.9%
- Mosse più giocate: e5 63.7%, e6 16.5%, g6 8.3%, Nc6 4.8%, b6 4.4%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Ora l'alfiere in c1 non ha più libera la casa f4, controllata dal pedone in e5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e7e6]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e7e5]] compare nel 63,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d4f3]], compare nel 38,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/P2NP3/2N5/1PP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":63.66723259762309,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/P2NP3/2N5/1PP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [8] {"level":5,"percent":38.4,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/P2NP3/2N5/1PP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4f3"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/P2NP3/2N5/1PP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4f3"}

## Posizione 136: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5

- FEN: `r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.08: Bd7 Bxc6 Bxc6 Bg5 e6 O-O-O Be7 Rhe1 O-O e5
  - +0.31: Nd7 Qe3 e6 O-O Be7 Qf4 O-O Qg3 Kh8 Rd1
  - +0.32: e6 e5 dxe5 Qxd8+ Kxd8 Bg5 h6 Bh4 Bd7 Bxc6
  - +0.36: e5 Qd3 h6 Bc4 Na5 Bd5 Be7 b4 Nc6 a3
  - +0.45: g6 e5 dxe5 Bxc6+ bxc6 Qxd8+ Kxd8 Nxe5 Ke8 Bd2
- Fascia: 298 partite; vince il Bianco 51.3%, patta 10.7%, vince il Nero 37.9%
- Mosse più giocate: Bd7 88.6%, g6 3.7%, e5 3.4%, a6 1.7%, e6 1.7%
- La tua mossa: **Bd7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in d7: da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in d7: da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f6d7]], resta poco indietro [[f:5]][[f:6]]. [[l:P:c8d7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'80% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b5c6]]: la trovi nel 90,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d4d3]] [[f:9]], che mette al sicuro la donna [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"c8d7"} [2] {"kind":"difende","params":{"attaccante":"b5","casa":"c6","chi":"b","con":"b","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"c8d7"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"c8d7"} [4] {"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"c8d7"} [6] {"a":"c8d7","b":"f6d7","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":80.03246753246754,"pos":"r1bqkb1r/pp2pppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [8] {"level":4,"percent":90.77733860342556,"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [9] {"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4d3"} [10] {"kind":"mette-in-salvo","params":{"a":"d3","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"d4d3"}

## Posizione 137: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3

- FEN: `r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.04: Nxd6 O-O g6 c3 Bg7 Na3 O-O Re1 Be6 Bc2
  - +0.37: Qa5+ Bd2 Nxd2 Nbxd2 exd6 O-O Be7 Nc4 Qc5 c3
  - +0.61: Nf6 dxe7 Bxe7 O-O O-O h3 Nb4 Be2 Qc7 c3
  - +0.68: Nc5 Be2 Qxd6 Qxd6 exd6 Be3 Bf5 Na3 a6 O-O-O
  - +0.90: Bf5 dxe7 Bxe7 O-O Qd7 Qe2 Nf6 Rd1 O-O Be3
- Fascia: 38 partite; vince il Bianco 34.2%, patta 10.5%, vince il Nero 55.3%
- Mosse più giocate: Nxd6 94.7%, Qa5+ 5.3%
- La tua mossa: **Nxd6** (regola: migliore)
  - Base (mossa): Il Nero prende in d6 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo controlla la casa e4 al centro [[f:1]][[f:2]]. Così il cavallo si toglie dall'attacco dell'alfiere in d3 e in d6 è al sicuro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d6 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo controlla la casa e4 al centro [[f:1]][[f:2]]. Così il cavallo si toglie dall'attacco dell'alfiere in d3 e in d6 è al sicuro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e4d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 96,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 74,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b1a3]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [3] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"d3","con":"b","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e4d6"} [4] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e4d6"} [6] {"a":"e4d6","b":"d8a5","distacco":"piccolo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":96.20253164556962,"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e4d6"} [8] {"level":4,"percent":74.42748091603053,"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1a3"} [10] {"kind":"sviluppa","params":{"a":"a3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1a3"}

## Posizione 138: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Re1

- FEN: `r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.15: a6 d4 cxd4 Nxd4 g6 c4 Bg7 b3 O-O Nc3
  - +0.21: Rc8 c3 e6 d4 Be7 d5 exd5 exd5 c4 Qe2
  - +0.23: e6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc3 a6 b3
  - +0.28: g6 c3 Bg7 d4 O-O Qe2 e6 Bf4 Qb6 a4
  - +0.29: h6 c3 e6 d4 cxd4 cxd4 Be7 Nc3 O-O h3
- Fascia: 551 partite; vince il Bianco 50.3%, patta 10.7%, vince il Nero 39.0%
- Mosse più giocate: e6 45.9%, g6 32.5%, e5 13.6%, Qc7 5.8%, Rc8 1.1%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a8c8]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:a7a6]] si gioca nello 0,5% dei casi [[f:4]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:5]].
  - Fatti: [1] {"pos":"r2qkb1r/1p1npppp/p2p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"a7a6"} [3] {"a":"a7a6","b":"a8c8","distacco":"minimo","pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":0.5138086062941554,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"frequenza","uci":"a7a6"} [5] {"pos":"r2qkb1r/1p1npppp/p2p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"a2a4"}

## Posizione 139: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2

- FEN: `r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.19: e6 d4 cxd4 Nxd4 Be7 c4 O-O Nc3 Rc8 Bd2
  - +0.20: a6 Rd1 g6 c3 Bh6 d4 Bxc1 Rxc1 O-O e5
  - +0.25: Qc7 c4 Ne5 Nc3 Nxf3+ Qxf3 g6 d3 Bg7 Bg5
  - +0.25: Rc8 c3 e6 d4 cxd4 cxd4 Be7 Nc3 Nb6 Rd1
  - +0.32: g6 c3 Bh6 d4 Bxc1 Rxc1 O-O e5 Nh5 g3
- Fascia: 343 partite; vince il Bianco 48.4%, patta 11.7%, vince il Nero 39.9%
- Mosse più giocate: e6 43.4%, g6 37.0%, e5 12.0%, Qc7 4.7%, a6 1.7%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e7e6]] compare nel 43,4% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c2c3]], che compare nel 34,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b2b3]] [[f:7]], che lasciando b2 apre la strada all'alfiere in c1 [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":43.440233236151606,"pos":"r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":5,"percent":34.83870967741935,"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","top":true,"type":"frequenza","uci":"c2c3"} [7] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","type":"migliore","uci":"b2b3"} [8] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","type":"effetto","uci":"b2b3"}

## Posizione 140: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O Bg7 6. Re1

- FEN: `rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.07: O-O Bf1 Nc6 d4 cxd4 cxd4 Bg4 d5 Ne5 Nbd2
  - 0.00: Nc6 d4 cxd4 cxd4 Nxe4 d5 Qb6 Be3 Qxb2 dxc6
  - +0.27: a6 h3 O-O Bf1 e5 d4 cxd4 cxd4 exd4 Nxd4
  - +0.30: Bd7 Bf1 Bg4 d4 cxd4 cxd4 Nc6 d5 Ne5 Qa4+
  - +0.31: Qb6 Bf1 Bg4 d3 O-O Nbd2 Nc6 h3 Be6 Nc4
- Fascia: 243 partite; vince il Bianco 36.6%, patta 9.5%, vince il Nero 53.9%
- Mosse più giocate: O-O 96.3%, Nc6 2.5%, e5 1.2%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nel 96,3% delle partite [[f:5]]. Aspettati [[l:Q:e2f1]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 79,1% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"b8c6","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":96.29629629629629,"pos":"rnbqk2r/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":79.05982905982906,"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 w - -","top":true,"type":"frequenza","uci":"e2f1"} [7] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 w - -","type":"migliore","uci":"e2f1"}

## Posizione 141: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bb5 Nd4 6. O-O

- FEN: `r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - -0.19: a6 Be2 e6 Nxd4 cxd4 Nb1 Ne7 d3 b5 Qe1
  - -0.12: Nxb5 Nxb5 a6 Nc3 b5 Qe1 Bb7 d3 f5 Be3
  - -0.04: Nh6 d3 a6 Bc4 e6 Bb3 b6 Nxd4 Bxd4+ Kh1
  - 0.00: f5 e5 a6 Bc4 b5 Nxd4 cxd4 Bxg8 Rxg8 Qf3
  - +0.02: e6 Nxd4 cxd4 Ne2 Ne7 Bd3 O-O b3 d5 e5
- Fascia: 612 partite; vince il Bianco 42.3%, patta 9.0%, vince il Nero 48.7%
- Mosse più giocate: a6 43.0%, Nxb5 29.1%, e6 21.2%, Nh6 4.1%, Nf6 1.5%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 attacca l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]].
  - Approfondita: Il pedone in a6 attacca l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4b5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:a7a6]] compare nel 43% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:b5d3]]: la trovi nel 44,1% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b5e2]] [[f:7]], che mette al sicuro l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqk1nr/1p1pppbp/p5p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 w kq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"d4b5","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":42.97385620915033,"pos":"r1bqk1nr/pp1pppbp/6p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"level":5,"percent":44.106463878327,"pos":"r1bqk1nr/1p1pppbp/p5p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b5d3"} [7] {"pos":"r1bqk1nr/1p1pppbp/p5p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 w kq -","type":"migliore","uci":"b5e2"} [8] {"kind":"mette-in-salvo","params":{"a":"e2","attaccante":"a6","con":"p","da":"b5","pezzo":"b"},"pos":"r1bqk1nr/1p1pppbp/p5p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 w kq -","type":"effetto","uci":"b5e2"}

## Posizione 142: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3 a6 5. Bd3 g6 6. Nxd4

- FEN: `r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.05: cxd4 Ne2 d5 c3 dxe4 Bxe4 dxc3 Qa4+ Bd7 Qd4
  - +3.45: e6 Nf3 b5 Be2 Bg7 e5 Bb7 d3 f5 d4
  - +3.55: b5 Nf3 Bb7 O-O e6 Re1 g5 e5 g4 Be4
  - +3.59: Bg7 Nb3 d6 Be2 b5 d3 b4 Nb1 a5 a3
  - +3.72: d5 Nf3 c4 Bf1 d4 Nb1 Qc7 Nxd4 f5 d3
- Fascia: 145 partite; vince il Bianco 40.7%, patta 11.7%, vince il Nero 47.6%
- Mosse più giocate: cxd4 99.3%, c4 0.7%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e7e6]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 99,3% delle partite [[f:6]]. Aspettati [[l:Q:c3e2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 98,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"c5d4"} [3] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"e7e6","distacco":"sensibile","pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":99.3103448275862,"pos":"r1bqkbnr/1p1ppp1p/p5p1/2p5/3NP3/2NB4/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [7] {"level":5,"percent":98.61111111111111,"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e2"} [8] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e2"}

## Posizione 143: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. Be3

- FEN: `r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Rb8 Nge2 b5 a3 Nf6 h3 O-O O-O a5 a4
  - 0.00: e5 Nd5 Nge7 h4 h5 Bg5 Qa5+ Bd2 Qd8
  - 0.00: Nd4 a4 Rb8 Bd2 b6 Nd5 e6 Ne3 Ne7 Nh3
  - 0.00: Nf6 h3 O-O Nge2 Rb8 O-O b5 a3 a5 a4
- Fascia: 526 partite; vince il Bianco 46.4%, patta 11.8%, vince il Nero 41.8%
- Mosse più giocate: Nf6 30.8%, e6 22.4%, e5 19.4%, Rb8 17.9%, Nd4 4.2%
- La tua mossa: **Rb8** (regola: migliore)
  - Base (mossa): Spostando la torre, il Nero rinuncia all'arrocco dalla parte della donna [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Spostando la torre, il Nero rinuncia all'arrocco dalla parte della donna [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e5]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:a8b8]] si vede nel 17,9% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:d1d2]], che compare nel 72,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1e2]] [[f:7]], che difende il cavallo in c3 [[f:8]].
  - Fatti: [1] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","type":"effetto","uci":"a8b8"} [2] {"pos":"1rbqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR w KQk -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","type":"migliore","uci":"a8b8"} [4] {"a":"a8b8","b":"e7e5","distacco":"minimo","pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":17.870722433460077,"pos":"r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR b KQkq -","type":"frequenza","uci":"a8b8"} [6] {"level":5,"percent":72.51908396946564,"pos":"1rbqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR w KQk -","top":true,"type":"frequenza","uci":"d1d2"} [7] {"pos":"1rbqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR w KQk -","type":"migliore","uci":"g1e2"} [8] {"kind":"difende","params":{"attaccante":"g7","casa":"c3","chi":"b","con":"n","da":"e2","pezzo":"n","stato":"attaccato"},"pos":"1rbqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR w KQk -","type":"effetto","uci":"g1e2"}

## Posizione 144: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3
  - +0.03: dxe5 Nxe5 Nc6 Bc4 e6 O-O Be7 Nxc6 bxc6 Nc3
  - +0.16: e6 Bc4 Be7 O-O O-O Qe2 a6 Nc3 dxe5 Nxe5
  - +0.32: Be6 Bb5+ Nc6 O-O g6 Ng5 Bg7 Nxe6 fxe6 Nd2
  - +0.36: a6 Bc4 e6 O-O Be7 Nc3 Nxc3 bxc3 Nd7 exd6
- Fascia: 1875 partite; vince il Bianco 42.5%, patta 13.0%, vince il Nero 44.6%
- Mosse più giocate: Nc6 78.6%, e6 10.3%, dxe5 8.0%, Bg4 1.8%, g6 0.8%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d6e5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 68,7% delle partite [[f:6]]. Aspettati [[l:Q:f1c4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 47% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d6e5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":68.71782299583231,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":47.02265551431895,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 145: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 d6 6. cxd4

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3
  - +0.03: dxe5 Nxe5 Nc6 Bc4 e6 O-O Be7 Nxc6 bxc6 Nc3
  - +0.16: e6 Bc4 Be7 O-O O-O Qe2 a6 Nc3 dxe5 Nxe5
  - +0.32: Be6 Bb5+ Nc6 O-O g6 Ng5 Bg7 Nxe6 fxe6 Nd2
  - +0.36: a6 Bc4 e6 O-O Be7 Nc3 Nxc3 bxc3 Nd7 exd6
- Fascia: 1875 partite; vince il Bianco 42.5%, patta 13.0%, vince il Nero 44.6%
- Mosse più giocate: Nc6 78.6%, e6 10.3%, dxe5 8.0%, Bg4 1.8%, g6 0.8%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d6e5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 68,7% delle partite [[f:6]]. Aspettati [[l:Q:f1c4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 47% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d6e5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":68.71782299583231,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":47.02265551431895,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 146: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. d4 cxd4 6. cxd4

- FEN: `r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3
  - +0.42: e6 Bc4 d6 O-O Nb6 Bd3 Nb4 Be4 d5 Bd3
  - +0.57: g6 Qb3 e6 Nc3 Nxc3 bxc3 b6 h4 Bb7 h5
  - +0.59: h6 Nc3 e6 Bd3 Bb4 Qc2 Be7 a3 Nxc3 bxc3
  - +0.64: Qc7 Bd2 e6 Nc3 Nxc3 Bxc3 d6 a3 dxe5 dxe5
- Fascia: 2968 partite; vince il Bianco 42.3%, patta 12.2%, vince il Nero 45.5%
- Mosse più giocate: d6 87.2%, e6 8.9%, g6 3.8%, a6 0.0%, Nb6 0.0%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d7d6]] compare nell'87,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f1c4]], compare nel 63,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"e7e6","distacco":"piccolo","pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":87.16307277628033,"pos":"r1bqkb1r/pp1ppppp/2n5/3nP3/3P4/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"level":5,"percent":63.399014778325125,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 147: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3

- FEN: `r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: c4 Bc2 d5 exd6 Qxd6 O-O Bg4 h3 Bh5 Re1
  - +0.11: d6 exd6 Qxd6 O-O c4 Bc2 Bg4 h3 Bh5 Re1
  - +0.14: d5 exd6 Qxd6 O-O c4 Bc2 Bg4 h3 Bh5 Re1
- Fascia: 1073 partite; vince il Bianco 46.1%, patta 10.1%, vince il Nero 43.8%
- Mosse più giocate: c4 43.9%, d5 26.7%, d6 19.8%, e6 7.2%, g6 2.0%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in c4 attacca l'alfiere in b3, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in c4 attacca l'alfiere in b3, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:c5c4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 43,9% delle partite [[f:5]]. Aspettati [[l:Q:b3c2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 99,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b3","con":"p","da":"c4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c5c4"} [2] {"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5c4"} [4] {"a":"c5c4","b":"d7d6","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":43.89561975768873,"pos":"r1bqkb1r/pp1ppppp/1nn5/2p1P3/8/1BP2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5c4"} [6] {"level":5,"percent":99.78768577494692,"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b3c2"} [7] {"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b3c2"}

## Posizione 148: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.22: Bb4 O-O Nge7 a3 Bxc3 bxc3 O-O Re1 d5 exd5
  - -0.17: a6 O-O b5 Bd3 Bb7 Bf4 Be7 Rc1 Rc8 h3
  - -0.14: Be7 O-O a6 Bf4 b5 Bd3 Bb7 Rc1 Rc8 h3
  - -0.12: Nf6 e5 Ng4 Bf4 f6 exf6 Nxf6 O-O Bc5 Rc1
  - -0.11: d6 O-O Nf6 Qe2 Bd7 Rd1 h6 Bf4 e5 Be3
- Fascia: 3078 partite; vince il Bianco 43.1%, patta 7.0%, vince il Nero 49.9%
- Mosse più giocate: a6 39.4%, Bb4 31.0%, d6 9.9%, Nf6 6.6%, Nge7 5.2%
- La tua mossa: **Bb4** (regola: identita)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 29,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e1g1]], che compare nell'80,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d1e2]] [[f:9]], che difende l'alfiere in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"ab1178ed4d","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"q","da":"e2","pezzo":"b","stato":"scoperto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 149: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.22: Bb4 O-O Nge7 a3 Bxc3 bxc3 O-O Re1 d5 exd5
  - -0.17: a6 O-O b5 Bd3 Bb7 Bf4 Be7 Rc1 Rc8 h3
  - -0.14: Be7 O-O a6 Bf4 b5 Bd3 Bb7 Rc1 Rc8 h3
  - -0.12: Nf6 e5 Ng4 Bf4 f6 exf6 Nxf6 O-O Bc5 Rc1
  - -0.11: d6 O-O Nf6 Qe2 Bd7 Rd1 h6 Bf4 e5 Be3
- Fascia: 3078 partite; vince il Bianco 43.1%, patta 7.0%, vince il Nero 49.9%
- Mosse più giocate: a6 39.4%, Bb4 31.0%, d6 9.9%, Nf6 6.6%, Nge7 5.2%
- La tua mossa: **Bb4** (regola: identita)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense» [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 29,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e1g1]], che compare nell'80,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d1e2]] [[f:9]], che difende l'alfiere in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"ab1178ed4d","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":29.56113111105004,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/2B1P3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"q","da":"e2","pezzo":"b","stato":"scoperto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 150: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: f4 h6 Bh4 Qb6 a3 Nc6 Bf2 Qc7 Qf3 e5
  - 0.00: f3 b5 Qd2 Be7 O-O-O h6 Be3 b4 Na4 Qa5
  - 0.00: Qd2 Be7 f3 b5 O-O-O h6 Be3 b4 Na4 Qa5
  - 0.00: Qf3 Nbd7 Be2 Qc7 a4 b6 O-O Be7 Rad1 O-O
  - 0.00: Be2 Be7 O-O O-O a4 d5 exd5 Nxd5 Bxe7 Nxe7
- Fascia: 6805 partite; vince il Bianco 49.0%, patta 6.8%, vince il Nero 44.2%
- Mosse più giocate: f4 77.3%, Qd2 7.7%, Qf3 5.4%, Qe2 2.4%, Bc4 1.9%
- Avversario: **f4** (77.3%, 5262 partite, solida)
  - Base (mossa): Con questa mossa il pedone in f4 controlla la casa e5 al centro e difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in f4 controlla la casa e5 al centro e difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f2f3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f2f4]] compare nel 52,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 67,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d8b6]] [[f:9]], che attacca il pedone in b2 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"g5","chi":"","con":"p","da":"f4","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f4"} [3] {"openingId":"9229bdf2c0","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f4"} [6] {"a":"f2f4","b":"f2f3","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":52.33703974965044,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"level":4,"percent":67.22656995609849,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [10] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"}
- Avversario: **Qd2** (7.7%, 521 partite, solida)
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Da d2 la donna protegge l'alfiere in g5, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Da d2 la donna protegge l'alfiere in g5, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:f2f4]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d1d2]] si gioca nel 7,7% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 62,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b7b5]] [[f:8]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"kind":"difende","params":{"attaccante":"","casa":"g5","chi":"","con":"q","da":"d2","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f4"} [5] {"a":"f2f4","b":"d1d2","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":7.656135194709772,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"frequenza","uci":"d1d2"} [7] {"level":5,"percent":62.38003838771593,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"b7b5"}

## Posizione 151: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4

- FEN: `rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.23: Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5 Nf5 Bxf5
  - +0.18: Bc1 Nf6 h3 e6 g4 d5 exd5 Nxd5 Nde2 h5
  - 0.00: Qe2 Nxe3 Qxe3 g6 e5 Bg7 exd6 Qxd6 O-O-O Qc5
  - 0.00: Qd3 Nxe3 Qxe3 e6 O-O-O Nc6 h4 Qb6 Nf5 Qxe3+
  - -0.07: Qd2 Nxe3 Qxe3 Nc6 O-O-O g6 Nb3 b5 h4 h5
- Fascia: 505 partite; vince il Bianco 45.9%, patta 11.5%, vince il Nero 42.6%
- Mosse più giocate: Bg5 55.4%, Bc1 24.8%, Qd2 8.9%, Bd2 4.8%, Bc4 1.6%
- Avversario: **Bg5** (55.4%, 280 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e3c1]], è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e3g5]] compare nel 55,4% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:h7h6]], compare nel 92,1% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"e3g5"} [3] {"a":"e3g5","b":"e3c1","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":55.44554455445545,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e3g5"} [5] {"level":5,"percent":92.14285714285714,"pos":"rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"}
- Avversario: **Bc1** (24.8%, 125 partite, solida)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. La prima scelta dell'analisi è [[l:P:e3g5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:2]][[f:3]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:e3c1]] si gioca nel 24,8% dei casi [[f:4]]. Aspettati [[l:Q:g4f6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 48,9% delle partite) e l'analisi la sceglie anche lei [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"e3g5"} [3] {"a":"e3g5","b":"e3c1","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":24.752475247524753,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"frequenza","uci":"e3c1"} [5] {"level":5,"percent":48.888888888888886,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4f6"} [6] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g4f6"}
- Avversario: **Qd2** (8.9%, 45 partite, solida)
  - Base (mossa): L'alfiere in e3, sotto il tiro del cavallo in g4, riceve la difesa della donna in d2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere in e3, sotto il tiro del cavallo in g4, riceve la difesa della donna in d2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e3g5]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:d1d2]] compare nell'8,9% delle partite tra giocatori da 2200 in su [[f:6]]. L'analisi risponde con [[l:Q:g4e3]] [[f:7]], che prende l'alfiere in e3 [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"g4","casa":"e3","chi":"n","con":"q","da":"d2","pezzo":"b","stato":"attaccato"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"e3g5"} [5] {"a":"e3g5","b":"d1d2","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":8.91089108910891,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"frequenza","uci":"d1d2"} [7] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"g4e3"} [8] {"kind":"cattura","params":{"casa":"e3","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"g4e3"}

## Posizione 152: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.43: f4 Be7 Be3 Qc7 g4 d5 e5 Ne4 Nxe4 dxe4
  - +0.37: Be3 Be7 f4 Qc7 g4 d5 e5 Ne4 Nxe4 dxe4
  - +0.31: g4 d5 exd5 Nxd5 Nxd5 Qxd5 O-O Be7 Be3 Qa5
  - +0.27: a3 e5 Nb3 Be6 Be3 Nbd7 Qd2 Rc8 f3 Be7
  - +0.27: O-O Be7 f4 Qc7 Be3 Nc6 Kh1 O-O Qe1 Nxd4
- Fascia: 973 partite; vince il Bianco 44.4%, patta 10.5%, vince il Nero 45.1%
- Mosse più giocate: Be3 40.8%, O-O 37.6%, g4 8.6%, f4 4.3%, a4 4.1%
- Avversario: **Be3** (40.8%, 397 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e3 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e3 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:f2f4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c1e3]] compare nel 40,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f8e7]], compare nel 62,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"migliore","uci":"f2f4"} [5] {"a":"f2f4","b":"c1e3","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":40.8016443987667,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [7] {"level":5,"percent":62.59314456035767,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","type":"migliore","uci":"f8e7"}
- Avversario: **O-O** (37.6%, 366 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:f2f4]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:e1g1]] si gioca nel 37,6% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:f8e7]], che compare nel 73,5% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d8c7]] [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"migliore","uci":"f2f4"} [4] {"a":"f2f4","b":"e1g1","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":37.61562178828366,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":73.45844504021449,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b kq -","type":"migliore","uci":"d8c7"}

## Posizione 153: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.06: a4 Be7 O-O O-O Be3 Nc6 Be2 Bd7 Nb3 Na5
  - +0.05: O-O Be7 a4 O-O Be3 Bd7 h3 Nc6 f4 Nxe4
  - 0.00: Bb3 b5 Be3 Be7 a3 O-O f3 Bb7 Qe2 Nc6
  - 0.00: f3 b5 Bb3 Be7 Be3 O-O a3 Bb7 Qe2 Nc6
  - 0.00: a3 Be7 Be3 b5 Bb3 O-O f3 Bb7 Qe2 Nc6
- Fascia: 3653 partite; vince il Bianco 47.9%, patta 7.0%, vince il Nero 45.1%
- Mosse più giocate: Bb3 52.5%, O-O 16.5%, Be3 10.2%, a4 7.7%, a3 4.8%
- Avversario: **Bb3** (52.5%, 1916 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. La prima scelta dell'analisi è [[l:P:a2a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:2]][[f:3]]. [[l:P:c4b3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 52,5% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:f8e7]], che compare nel 45,4% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:6]], che porta in gioco il cavallo [[f:7]].
  - Fatti: [1] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"c4b3","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","secondo":false,"type":"confronto"} [4] {"level":5,"percent":52.450041062140706,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b3"} [5] {"level":5,"percent":45.3882230328296,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [6] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b8d7"} [7] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b8d7"}
- Avversario: **O-O** (16.5%, 601 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:a2a4]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e1g1]] compare nel 16,5% delle partite tra giocatori da 2200 in su [[f:5]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 48,6% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b7b5]] [[f:7]], che attacca l'alfiere in c4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a4"} [4] {"a":"a2a4","b":"e1g1","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":16.452231042978376,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":48.62681744749596,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"b7b5"} [8] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"b5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"b7b5"}

## Posizione 154: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.11: Nb3 Be6 Be3 Be7 Qd2 h5 O-O-O Nbd7 Nd5 Nxd5
  - -0.22: Nde2 Be7 Be3 Be6 Qd2 Nbd7 O-O-O Nb6 Ng3 Rc8
  - -1.00: Nf5 d5 Bg5 d4 Bxf6 gxf6 Nb1 Nc6 Bd3 Nb4
  - -2.38: Be3 exd4 Qxd4 Be6 O-O-O Qa5 Qd2 h5 a3 Be7
  - -2.80: Bg5 exd4 Qxd4 Be6 O-O-O Be7 h4 Nc6 Qf2 Rc8
- Fascia: 2572 partite; vince il Bianco 46.7%, patta 8.4%, vince il Nero 44.9%
- Mosse più giocate: Nb3 98.3%, Nde2 1.1%, Nf5 0.5%, Be3 0.1%
- Avversario: **Nb3** (98.3%, 2528 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d4e2]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d4b3]] compare nel 91,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c8e6]], compare nel 67,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"e5","con":"p","da":"d4","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b3","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4b3"} [6] {"a":"d4b3","b":"d4e2","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":91.25570989092942,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [8] {"level":4,"percent":67.11536544022336,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"}

## Posizione 155: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.27: g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5 Qd3 hxg4
  - +0.15: a4 Be7 Be3 O-O g4 d5 exd5 Nxd5 Nxd5 Qxd5
  - +0.14: Qf3 Qb6 Nb3 Nc6 Be3 Qc7 a4 Bd7 Bd3 Rc8
  - +0.12: Be2 Be7 Be3 O-O a3 Nc6 Qd2 Nxd4 Qxd4 b5
- Fascia: 662 partite; vince il Bianco 47.7%, patta 10.3%, vince il Nero 42.0%
- Mosse più giocate: g4 86.9%, Be3 7.9%, Bg5 0.9%, a4 0.8%, Nf3 0.8%
- Avversario: **g4** (86.9%, 575 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a4]], è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g2g4]] compare nell'86,9% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:f8e7]], che compare nel 27,8% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:d6d5]] [[f:6]], che sfida il pedone in e4 [[f:7]].
  - Fatti: [1] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"g2g4"} [3] {"a":"g2g4","b":"a2a4","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":86.85800604229608,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N4P/PPP2PP1/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"g2g4"} [5] {"level":5,"percent":27.77777777777778,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [6] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"migliore","uci":"d6d5"} [7] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"effetto","uci":"d6d5"}

## Posizione 156: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. a4 e5

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/P2NP3/2N5/1PP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.12: Nf3 Be7 Bg5 Be6 Bxf6 Bxf6 Nd5 Nd7 Bc4 Rc8
  - 0.00: Nb3 Be6 Be2 Nc6 O-O Be7 Bg5 Rc8 Bxf6 Bxf6
  - -0.01: Nde2 Nc6 Bg5 Be7 Bxf6 Bxf6 Ng3 Be6 Nd5 g6
  - -0.49: Nf5 d5 Qf3 d4 Nd5 Nxd5 exd5 Bxf5 Qxf5 Nd7
  - -2.48: Bb5+ axb5 Ndxb5 Be7 Bg5 O-O Bxf6 Bxf6 Nd5 Na6
- Fascia: 750 partite; vince il Bianco 47.2%, patta 8.8%, vince il Nero 44.0%
- Mosse più giocate: Nf3 38.4%, Nb3 35.9%, Nde2 24.7%, Nf5 0.8%, Bd3 0.1%
- Fine della linea: copertura

## Posizione 157: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7

- FEN: `r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.04: Qd3 g6 h3 Bg7 a4 O-O Be3 Nb4 Qd2 Bc6
  - 0.00: Bxc6 Bxc6 Bg5 e6 O-O-O Be7 Rhe1 O-O e5 dxe5
  - 0.00: Qe3 e6 h3 a6 Bd3 Be7 O-O O-O Bd2 h6
  - -0.10: Qd1 e6 O-O a6 Bd3 Qc7 h3 Be7 a4 O-O
  - -0.14: Qd2 e6 O-O a6 Bd3 Be7 b3 O-O Nd1 Qc7
- Fascia: 264 partite; vince il Bianco 53.4%, patta 10.6%, vince il Nero 36.0%
- Mosse più giocate: Bxc6 90.5%, Qd3 6.8%, Qd1 1.5%, Bg5 0.4%, Qc4 0.4%
- Avversario: **Bxc6** (90.5%, 239 partite, solida)
  - Base (mossa): Il Bianco prende il cavallo in c6 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende il cavallo in c6 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:d4d3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 90,8% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d7c6]], compare nel 78,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"d4d3"} [4] {"a":"d4d3","b":"b5c6","distacco":"minimo","pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":90.77733860342556,"pos":"r2qkb1r/pp1bpppp/2np1n2/1B6/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [6] {"level":4,"percent":78.59216255442671,"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"d7c6"}

## Posizione 158: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. Bd3 Nxd6

- FEN: `r1bqkb1r/pp2pppp/2nn4/8/8/3B1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.01: Na3 g6 O-O Bg7 Re1 O-O c3 e5 Nc4 Nxc4
  - 0.00: b3 Bg4 O-O e6 Bb2 Be7 Nbd2 O-O Ne4 Bh5
  - 0.00: c3 g6 O-O Bg7 a4 O-O Na3 e5 Nb5 Nf5
  - 0.00: O-O g6 c3 Bg7 a4 O-O Na3 e5 Nb5 Nf5
  - 0.00: a4 g6 c3 Bg7 O-O O-O Na3 e5 Nb5 Nf5
- Fascia: 39 partite; vince il Bianco 33.3%, patta 12.8%, vince il Nero 53.8%
- Mosse più giocate: O-O 82.1%, Nc3 5.1%, c3 5.1%, a3 2.6%, b3 2.6%
- Fine della linea: dati-insufficienti

## Posizione 159: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Re1 a6

- FEN: `r2qkb1r/1p1npppp/p2p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-cloud-eval`:
  - +0.14: a4 e6 d3 b6 c4 Be7 d4 cxd4 Nxd4 Qc7
  - +0.11: d4 cxd4 Nxd4 g6 c4 Bg7 b3 Qa5 Bb2 e6
  - +0.10: d3 e6 a4 Nb8 Na3 Nc6 Bg5 Be7 Nc4 Qc7
  - +0.07: c3 e6 d4 Be7 d5 exd5 exd5 O-O c4 b5
  - +0.04: Qe2 e6 a4 Qc7 d3 b6 b3 Be7 Bb2 O-O
- Fascia: 4 partite; vince il Bianco 25.0%, patta 0.0%, vince il Nero 75.0%
- Mosse più giocate: c3 100.0%
- Fine della linea: dati-insufficienti

## Posizione 160: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2 e6

- FEN: `r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.16: b3 g6 Bb2 Bg7 d4 O-O c4 cxd4 Bxd4 Qa5
  - +0.14: d4 cxd4 Nxd4 Rc8 c4 Qa5 Rd1 a6 h3 h6
  - +0.14: c4 Ne5 Rd1 Be7 b3 O-O Bb2 Nxf3+ Qxf3 a6
  - +0.11: Rd1 Be7 c4 Ne5 d4 Nxf3+ Qxf3 cxd4 Rxd4 Qb6
  - +0.11: c3 Be7 d4 O-O e5 dxe5 dxe5 Nd5 a3 Qa5
- Fascia: 155 partite; vince il Bianco 41.3%, patta 11.0%, vince il Nero 47.7%
- Mosse più giocate: c3 34.8%, b3 26.5%, Rd1 15.5%, c4 14.8%, d4 7.7%
- Avversario: **c3** (34.8%, 54 partite, solida)
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:b2b3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c2c3]] compare nel 34,8% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f8e7]], compare nell'83,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","type":"effetto","uci":"c2c3"} [2] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","type":"migliore","uci":"b2b3"} [4] {"a":"b2b3","b":"c2c3","distacco":"minimo","pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":34.83870967741935,"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","top":true,"type":"frequenza","uci":"c2c3"} [6] {"level":5,"percent":83.33333333333334,"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","type":"migliore","uci":"f8e7"}
- Avversario: **b3** (26.5%, 41 partite, solida)
  - Base (mossa): La casa b2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa b2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:b2b3]] si vede nel 26,5% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:6]], che lasciando g7 apre la strada all'alfiere in f8 [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","type":"effetto","uci":"b2b3"} [2] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","type":"migliore","uci":"b2b3"} [4] {"a":"b2b3","b":"d2d4","distacco":"minimo","pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":26.451612903225808,"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/5N2/PPPPQPPP/RNB2RK1 w kq -","type":"frequenza","uci":"b2b3"} [6] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -","type":"migliore","uci":"g7g6"} [7] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -","type":"effetto","uci":"g7g6"}

## Posizione 161: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O Bg7 6. Re1 O-O

- FEN: `rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 w - -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.03: Bf1 e5 d4 cxd4 cxd4 exd4 Nxd4 Nc6 Nxc6 bxc6
  - -0.16: d3 Nc6 Be3 b6 Qd2 e5 Bg5 a6 c4 Nd4
  - -0.21: Bd3 e5 h3 b6 Bc2 Nc6 d3 h6 d4 cxd4
  - -0.22: Qc2 Nc6 d4 cxd4 Nxd4 d5 Nxc6 bxc6 Nd2 a5
  - -0.23: Bb5 e5 d4 exd4 cxd4 cxd4 Qxd4 a6 Bf1 d5
- Fascia: 234 partite; vince il Bianco 35.9%, patta 9.8%, vince il Nero 54.3%
- Mosse più giocate: Bf1 79.1%, d3 12.8%, Qc2 4.3%, Bc4 1.3%, e5 1.3%
- Avversario: **Bf1** (79.1%, 185 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d3]], è quasi allo stesso livello [[f:2]][[f:3]]. [[l:P:e2f1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 79,1% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8c6]], compare nel 63,5% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 w - -","type":"migliore","uci":"e2f1"} [3] {"a":"e2f1","b":"d2d3","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 w - -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":79.05982905982906,"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1PBPPP/RNBQR1K1 w - -","top":true,"type":"frequenza","uci":"e2f1"} [5] {"level":5,"percent":63.49206349206349,"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","type":"migliore","uci":"b8c6"}

## Posizione 162: 1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bb5 Nd4 6. O-O a6

- FEN: `r1bqk1nr/1p1pppbp/p5p1/1Bp5/3nPP2/2N2N2/PPPP2PP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.37: Be2 e6 d3 d6 Nxd4 cxd4 Nb1 Ne7 Nd2 O-O
  - -0.49: Bd3 b5 Nxd4 cxd4 Ne2 Bb7 Qe1 Qb6 Qf2 Nf6
  - -0.62: Bc4 b5 Bd5 Ra7 a3 Rc7 d3 e6 Ba2 Bb7
  - -3.05: Ba4 b5 Bb3 c4 f5 cxb3 axb3 Bb7 d3 Rc8
  - -3.29: Nxd4 Bxd4+ Kh1 Bxc3 bxc3 axb5 Qe2 d5 Qxb5+ Bd7
- Fascia: 263 partite; vince il Bianco 38.8%, patta 9.5%, vince il Nero 51.7%
- Mosse più giocate: Bd3 44.1%, Bc4 29.3%, Be2 26.2%, Ba4 0.4%
- Fine della linea: copertura

## Posizione 163: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3 a6 5. Bd3 g6 6. Nxd4 cxd4

- FEN: `r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.02: Ne2 d5 c3 dxc3 Qa4+ Bd7 Qd4 dxe4 Bxe4 cxb2
  - -0.64: Nb1 Nf6 O-O Bg7 c3 e5 cxd4 exd4 Re1 O-O
  - -0.67: Na4 e5 b4 Nf6 O-O b5 f4 d6 Nb2 Bg7
  - -0.82: Nd5 e6 Nf4 d5 exd5 e5 Ne2 Qxd5 O-O Bd7
  - -2.79: h4 dxc3 h5 gxh5 dxc3 d6 Qxh5 Nf6 Qh4 h5
- Fascia: 144 partite; vince il Bianco 40.3%, patta 11.8%, vince il Nero 47.9%
- Mosse più giocate: Ne2 98.6%, Nd5 1.4%
- Avversario: **Ne2** (98.6%, 142 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in d4: in e2 è al sicuro, e da lì attacca il pedone in d4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in d4: in e2 è al sicuro, e da lì attacca il pedone in d4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c3b1]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c3e2]] compare nel 98,6% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f8g7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 67,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che sfida il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e2","attaccante":"d4","con":"p","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c3e2"} [2] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"e2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c3e2"} [3] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e2"} [5] {"a":"c3e2","b":"c3b1","distacco":"sensibile","pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":98.61111111111111,"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/2NB4/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e2"} [7] {"level":5,"percent":67.13286713286713,"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 164: 1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. Be3 Rb8

- FEN: `1rbqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NPB1P1/PPP2PBP/R2QK1NR w KQk -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.11: Nge2 b5 a3 Nf6 h3 O-O O-O a5 a4 b4
  - -0.15: a3 Nf6 Nge2 b5 h3 O-O O-O a5 a4 b4
  - -0.17: a4 Nf6 h3 a6 Nf3 O-O O-O b5 axb5 axb5
  - -0.19: Nf3 Nf6 a4 a6 h3 O-O Qd2 b5 axb5 axb5
- Fascia: 131 partite; vince il Bianco 42.0%, patta 8.4%, vince il Nero 49.6%
- Mosse più giocate: Qd2 72.5%, a4 10.7%, f4 8.4%, Nge2 6.9%, Rb1 0.8%
- Fine della linea: copertura

## Posizione 165: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 e6
  - -0.06: Nc3 dxe5 Nxe5 Nxc3 bxc3 Nxe5 dxe5 Qxd1+ Kxd1 Bd7
  - -0.08: Nbd2 Bf5 Bb5 Rc8 exd6 e6 Bxc6+ bxc6 Nc4 Bxd6
  - -0.11: exd6 Bg4 Bb5 Qa5+ Nc3 Nxc3 Bxc6+ bxc6 bxc3 Qxc3+
  - -0.13: Be2 g6 O-O Bg7 Qb3 dxe5 dxe5 O-O Rd1 Be6
- Fascia: 4060 partite; vince il Bianco 42.0%, patta 12.5%, vince il Nero 45.5%
- Mosse più giocate: Bc4 63.4%, exd6 15.6%, Nc3 12.5%, Bb5 2.3%, Be2 2.1%
- Avversario: **Bc4** (63.4%, 2574 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1c4]] compare nel 63,4% delle partite [[f:7]]. Aspettati [[l:Q:d5b6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 69,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"attacca","params":{"casa":"d5","con":"b","da":"c4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":63.399014778325125,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":5,"percent":69.38616938616939,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [9] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d5b6"}

## Posizione 166: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 d6 6. cxd4 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 e6
  - -0.06: Nc3 dxe5 Nxe5 Nxc3 bxc3 Nxe5 dxe5 Qxd1+ Kxd1 Bd7
  - -0.08: Nbd2 Bf5 Bb5 Rc8 exd6 e6 Bxc6+ bxc6 Nc4 Bxd6
  - -0.11: exd6 Bg4 Bb5 Qa5+ Nc3 Nxc3 Bxc6+ bxc6 bxc3 Qxc3+
  - -0.13: Be2 g6 O-O Bg7 Qb3 dxe5 dxe5 O-O Rd1 Be6
- Fascia: 4060 partite; vince il Bianco 42.0%, patta 12.5%, vince il Nero 45.5%
- Mosse più giocate: Bc4 63.4%, exd6 15.6%, Nc3 12.5%, Bb5 2.3%, Be2 2.1%
- Avversario: **Bc4** (63.4%, 2574 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c4 e da lì attacca il cavallo in d5, che nessun pezzo protegge [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1c4]] compare nel 63,4% delle partite [[f:7]]. Aspettati [[l:Q:d5b6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 69,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"attacca","params":{"casa":"d5","con":"b","da":"c4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":63.399014778325125,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":5,"percent":69.38616938616939,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [9] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d5b6"}

## Posizione 167: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. d4 cxd4 6. cxd4 d6

- FEN: `r1bqkb1r/pp2pppp/2np4/3nP3/3P4/5N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 e6
  - -0.06: Nc3 dxe5 Nxe5 Nxc3 bxc3 Nxe5 dxe5 Qxd1+ Kxd1 Bd7
  - -0.08: Nbd2 Bf5 Bb5 Rc8 exd6 e6 Bxc6+ bxc6 Nc4 Bxd6
  - -0.11: exd6 Bg4 Bb5 Qa5+ Nc3 Nxc3 Bxc6+ bxc6 bxc3 Qxc3+
  - -0.13: Be2 g6 O-O Bg7 Qb3 dxe5 dxe5 O-O Rd1 Be6
- Fascia: 4060 partite; vince il Bianco 42.0%, patta 12.5%, vince il Nero 45.5%
- Mosse più giocate: Bc4 63.4%, exd6 15.6%, Nc3 12.5%, Bb5 2.3%, Be2 2.1%
- Fine della linea: copertura

## Posizione 168: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3 c4

- FEN: `r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.06: Bc2 d5 exd6 Qxd6 O-O Bg4 Re1 Ne5 Rxe5 Bxf3
  - -0.56: Ba4 Nxa4 Qxa4 Qa5 Qxc4 Nxe5 Nxe5 Qxe5+ Qe2 Qxe2+
  - -2.07: d4 cxb3 d5 bxa2 Rxa2 Nxd5 Qxd5 d6 Qb3 a6
  - -3.42: e6 cxb3 exf7+ Kxf7 d4 d5 axb3 Bf5 b4 a6
  - -3.51: O-O cxb3 axb3 d5 exd6 exd6 d4 Bg4 h3 Bxf3
- Fascia: 471 partite; vince il Bianco 47.8%, patta 7.4%, vince il Nero 44.8%
- Mosse più giocate: Bc2 99.8%, Ba4 0.2%
- Avversario: **Bc2** (99.8%, 470 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in c4: in c2 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in c4: in c2 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b3a4]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:b3c2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 99,8% delle partite [[f:6]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 48,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"c2","attaccante":"c4","con":"p","da":"b3","pezzo":"b"},"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b3c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"b"},"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b3c2"} [3] {"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b3c2"} [5] {"a":"b3c2","b":"b3a4","distacco":"sensibile","pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":99.78768577494692,"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/1BP2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b3c2"} [7] {"level":5,"percent":48.44290657439446,"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 169: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.31: Qe2 Nge7 O-O O-O Rd1 Ng6 Bg5 Qa5 Bd2 Qh5
  - -0.31: O-O Nge7 Qe2 Ng6 Rd1 O-O Bg5 Be7 Bxe7 Qxe7
  - -0.36: Bf4 Nge7 O-O O-O Bd6 Qb6 Nb5 a6 Bxb4 axb5
- Fascia: 987 partite; vince il Bianco 44.2%, patta 8.6%, vince il Nero 47.2%
- Mosse più giocate: O-O 87.8%, Bd2 4.4%, Qe2 3.1%, Qc2 1.6%, Qb3 1.3%
- Avversario: **O-O** (87.8%, 867 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:d1e2]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nell'80,4% delle partite [[f:5]]. Aspettati [[l:Q:g8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 49,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 170: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3 Bb4

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.31: Qe2 Nge7 O-O O-O Rd1 Ng6 Bg5 Qa5 Bd2 Qh5
  - -0.31: O-O Nge7 Qe2 Ng6 Rd1 O-O Bg5 Be7 Bxe7 Qxe7
  - -0.36: Bf4 Nge7 O-O O-O Bd6 Qb6 Nb5 a6 Bxb4 axb5
- Fascia: 987 partite; vince il Bianco 44.2%, patta 8.6%, vince il Nero 47.2%
- Mosse più giocate: O-O 87.8%, Bd2 4.4%, Qe2 3.1%, Qc2 1.6%, Qb3 1.3%
- Avversario: **O-O** (87.8%, 867 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:d1e2]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nell'80,4% delle partite [[f:5]]. Aspettati [[l:Q:g8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 49,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":80.38702928870293,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 171: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Qb6 Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6
  - +0.13: h6 Bh4 Qb6 a3 Nbd7 Be2 Be7 Bf2 Qc7 Bf3
  - +0.15: Nbd7 Qe2 h6 Bh4 e5 O-O-O exd4 e5 dxe5 fxe5
  - +0.33: Be7 Qf3 h6 Bh4 Nbd7 O-O-O Qc7 Be2 b5 Bxf6
  - +0.46: Bd7 Qf3 Nc6 O-O-O Nxd4 Rxd4 Qb6 Rd2 O-O-O f5
- Fascia: 5262 partite; vince il Bianco 50.0%, patta 7.0%, vince il Nero 43.0%
- Mosse più giocate: Be7 56.1%, Qb6 14.8%, h6 12.0%, Nbd7 10.3%, b5 3.8%
- La tua mossa: **Qb6** (regola: identita)
  - Base (mossa): Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:d8b6]] si vede nel 10% delle partite [[f:7]]. Aspettati [[l:Q:d1d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 46,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"q"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [3] {"openingId":"4e442442a4","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"nome"} [4] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [6] {"a":"d8b6","b":"h7h6","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":10.008271298593879,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"d8b6"} [8] {"level":4,"percent":46.36015325670498,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [9] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"}

## Posizione 172: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. Qd2

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: b5 O-O-O Be7 a3 Bb7 h4 Nc6 Nxc6 Bxc6 h5
  - 0.00: Be7 O-O-O b5 a3 Bb7 h4 Nc6 Nxc6 Bxc6 h5
  - 0.00: h6 Bxf6 Qxf6 O-O-O Bd7 f4 Nc6 Nf3 g5 g3
- Fascia: 521 partite; vince il Bianco 46.1%, patta 6.0%, vince il Nero 48.0%
- Mosse più giocate: Be7 62.4%, Nbd7 11.1%, h6 10.9%, b5 5.6%, Qb6 4.8%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f8e7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:b7b5]] si gioca nel 5,6% dei casi [[f:5]]. Per l'analisi la risposta è [[l:Q:f2f3]] [[f:6]], che difende il pedone in e4 [[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"b7b5"} [2] {"pos":"rnbqkb1r/5ppp/p2ppn2/1p4B1/3NP3/2N5/PPPQ1PPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"b7b5"} [4] {"a":"b7b5","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":5.566218809980806,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPPQ1PPP/R3KB1R b KQkq -","type":"frequenza","uci":"b7b5"} [6] {"pos":"rnbqkb1r/5ppp/p2ppn2/1p4B1/3NP3/2N5/PPPQ1PPP/R3KB1R w KQkq -","type":"migliore","uci":"f2f3"} [7] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/5ppp/p2ppn2/1p4B1/3NP3/2N5/PPPQ1PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 173: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5

- FEN: `rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.13: h6 Bh4 g5 Bg3 Bg7 Qd2 Nc6 Nb3 b5 h4
  - +0.45: Nc6 h3 Nf6 Nxc6 bxc6 Bc4 Qa5 Qd2 Qb4 b3
  - +0.75: Qa5 Qd2 e6 Be2 h6 Bh4 Nf6 Bxf6 gxf6 Nb3
  - +0.88: Nf6 Bxf6 gxf6 Qh5 Nc6 Nxc6 bxc6 Bc4 e6 O-O-O
  - +0.89: Ne5 Be2 h6 Be3 e6 f4 Nec6 f5 Nxd4 Bxd4
- Fascia: 280 partite; vince il Bianco 50.0%, patta 11.4%, vince il Nero 38.6%
- Mosse più giocate: h6 92.1%, Nc6 5.4%, Qb6 1.8%, Nd7 0.4%, Qa5 0.4%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in h6 mette sotto tiro l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa il pedone in h6 mette sotto tiro l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8c6]], resta poco indietro [[f:3]][[f:4]]. [[l:P:h7h6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 92,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:g5h4]], compare nel 94,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"b8c6","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":92.14285714285714,"pos":"rnbqkb1r/1p2pppp/p2p4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"level":5,"percent":94.18604651162791,"pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5h4"}

## Posizione 174: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bc1

- FEN: `rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.30: Nf6 f3 e5 Nb3 Be6 Be3 h5 Nd5 Bxd5 exd5
  - +0.38: Nc6 h3 Nf6 f4 Qb6 Nxc6 bxc6 Qd3 g6 Be3
  - +0.59: h6 Nd5 e6 Qxg4 exd5 Qe2 dxe4 Qxe4+ Qe7 Qxe7+
- Fascia: 135 partite; vince il Bianco 46.7%, patta 14.1%, vince il Nero 39.3%
- Mosse più giocate: Nf6 48.9%, Nc6 28.1%, e5 8.9%, g6 8.1%, Qb6 3.0%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo in f6 tiene d'occhio le case d5 ed e4 al centro [[f:1]]. La casa g4 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f6 tiene d'occhio le case d5 ed e4 al centro [[f:1]]. La casa g4 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g4f6]] compare nel 48,9% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c1g5]], che compare nel 25,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g4f6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g4f6"} [3] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g4f6"} [6] {"a":"g4f6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":48.888888888888886,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4f6"} [8] {"level":5,"percent":25.197918396722578,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [10] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 175: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Qd2

- FEN: `rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.07: Nxe3 Qxe3 e6 O-O-O Nc6 Qg3 h5 f4 h4 Qe1
  - +0.16: Nc6 Nxc6 bxc6 Bf4 e5 Bg3 Be6 Be2 Be7 O-O
  - +0.22: h6 O-O-O Nxe3 Qxe3 e6 h4 Nc6 Qg3 Nxd4 Rxd4
  - +0.48: Bd7 Bg5 h6 Bh4 Nc6 Nxc6 Bxc6 O-O-O Qa5 f3
  - +0.57: e6 Bg5 Nf6 O-O-O Be7 f3 Bd7 g4 h5 gxh5
- Fascia: 45 partite; vince il Bianco 24.4%, patta 11.1%, vince il Nero 64.4%
- Mosse più giocate: Nxe3 95.6%, Nc6 2.2%, Nd7 2.2%
- La tua mossa: **Nxe3** (regola: migliore)
  - Base (mossa): Il Nero prende l'alfiere in e3 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando g4, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende l'alfiere in e3 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando g4, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8c6]], resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:g4e3]] compare nel 95,6% delle partite tra giocatori da 2200 in su [[f:6]]. Per l'analisi la risposta è [[l:Q:d2e3]] [[f:7]], che prende il cavallo in e3 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e3","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"g4e3"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"g4e3"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP3/2N1n3/PPPQ1PPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"g4e3"} [5] {"a":"g4e3","b":"b8c6","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":95.55555555555556,"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP1n1/2N1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"frequenza","uci":"g4e3"} [7] {"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP3/2N1n3/PPPQ1PPP/R3KB1R w KQkq -","type":"migliore","uci":"d2e3"} [8] {"kind":"cattura","params":{"casa":"e3","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"rnbqkb1r/1p2pppp/p2p4/8/3NP3/2N1n3/PPPQ1PPP/R3KB1R w KQkq -","type":"effetto","uci":"d2e3"}

## Posizione 176: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. Be3

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Be7 f4 e5 fxe5 dxe5 Nf5 Qxd1+ Rxd1 Bxf5 exf5
  - +0.34: Qc7 a3 b5 Qd2 Bb7 f3 d5 e5 Nfd7 f4
  - +0.43: Nc6 f4 Be7 Qd3 Qc7 O-O-O d5 e5 Nb4 Qd2
- Fascia: 671 partite; vince il Bianco 43.4%, patta 9.4%, vince il Nero 47.2%
- Mosse più giocate: Be7 62.6%, b5 16.7%, Qc7 12.1%, Nbd7 4.6%, Nc6 2.1%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8c7]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8e7]] compare nel 62,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:e1g1]], che compare nel 50,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f2f4]] [[f:8]], che controlla la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"d8c7","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":62.59314456035767,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":5,"percent":50.56689342403629,"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","type":"migliore","uci":"f2f4"} [9] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","type":"effetto","uci":"f2f4"}

## Posizione 177: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. O-O

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.20: Qc7 a4 Nc6 Nxc6 bxc6 Bf4 a5 Qd3 Be7 Qg3
  - +0.24: Be7 a4 O-O Qd3 e5 Nb3 Nc6 Nd5 Nxd5 exd5
  - +0.28: Nc6 Nxc6 bxc6 Qd3 Be7 b3 a5 Qg3 O-O h3
  - +0.30: Bd7 a4 Nc6 Nb3 Rc8 a5 Be7 Be3 O-O f4
  - +0.36: e5 Nb3 Be7 Nd2 O-O Nc4 b5 Ne3 Nc6 Re1
- Fascia: 373 partite; vince il Bianco 40.5%, patta 12.9%, vince il Nero 46.6%
- Mosse più giocate: Be7 73.5%, Qc7 10.7%, b5 9.4%, Nbd7 5.4%, Nc6 0.8%
- La tua mossa: **Qc7** (regola: identita)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Sicilian Defense: Scheveningen Variation, Classical Variation» [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Sicilian Defense: Scheveningen Variation, Classical Variation» [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d8c7]] si gioca nel 10,7% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c1e3]], che compare nel 45,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"openingId":"a462a44501","pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","type":"nome"} [2] {"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b kq -","type":"migliore","uci":"d8c7"} [4] {"a":"d8c7","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":10.723860589812332,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b kq -","type":"frequenza","uci":"d8c7"} [6] {"level":5,"percent":45.23809523809524,"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1e3"} [7] {"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","type":"migliore","uci":"a2a4"}

## Posizione 178: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4 e6 7. Bb3

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nbd7 Qe2 Nc5 O-O Be7 Rd1 Qc7 a4 O-O Ba2
  - 0.00: b5 a3 Be7 Qe2 O-O Be3 Bb7 f3 Nc6 O-O-O
  - +0.22: Nc6 Nxc6 bxc6 Bg5 Be7 Qf3 O-O O-O-O d5 Rhe1
  - +0.28: Qc7 f3 Nbd7 a3 Nc5 Ba2 b5 Be3 Rb8 Qd2
- Fascia: 1919 partite; vince il Bianco 49.6%, patta 7.0%, vince il Nero 43.4%
- Mosse più giocate: Be7 45.4%, b5 29.4%, Nbd7 17.7%, Nc6 3.7%, Qc7 3.3%
- La tua mossa: **b5** (regola: identita)
  - Base (mossa): Ora l'alfiere in b3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Sozin Attack, Flank Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Ora l'alfiere in b3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Sozin Attack, Flank Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b8d7]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:b7b5]] si gioca nel 29,4% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 26,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a3]] [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"a4","chi":"b3","da":"b5","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"b7b5"} [2] {"openingId":"89938a1f6d","pos":"rnbqkb1r/5ppp/p2ppn2/1p6/3NP3/1BN5/PPP2PPP/R1BQK2R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/5ppp/p2ppn2/1p6/3NP3/1BN5/PPP2PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"b8d7"} [5] {"a":"b8d7","b":"b7b5","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":29.442417926003127,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/1BN5/PPP2PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"b7b5"} [7] {"level":5,"percent":26.82119205298013,"pos":"rnbqkb1r/5ppp/p2ppn2/1p6/3NP3/1BN5/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqkb1r/5ppp/p2ppn2/1p6/3NP3/1BN5/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 179: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4 e6 7. O-O

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: b5 Bd3 Be7 a4 b4 Na2 e5 Nf3 Nc6 Qe2
  - 0.00: Be7 a4 O-O a5 Nc6 Nxc6 bxc6 Be3 Bb7 Qf3
  - +0.09: Bd7 Be3 Nc6 Bb3 Be7 f4 O-O f5 Nxd4 Bxd4
- Fascia: 619 partite; vince il Bianco 46.7%, patta 7.1%, vince il Nero 46.2%
- Mosse più giocate: Be7 48.6%, b5 35.7%, Qc7 8.1%, Nbd7 5.3%, Nc6 1.3%
- La tua mossa: **b5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in b5 mette sotto tiro l'alfiere in c4, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa il pedone in b5 mette sotto tiro l'alfiere in c4, che vale più del pedone [[f:1]]. Ora il cavallo in c3 non ha più libera la casa a4, controllata dal pedone in b5 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:b7b5]] si vede nel 35,7% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c4b3]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 66,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c4d3]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"b5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"b7b5"} [2] {"kind":"controlla-casa","params":{"casa":"a4","chi":"c3","da":"b5","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"b7b5"} [3] {"pos":"rnbqkb1r/5ppp/p2ppn2/1p6/2BNP3/2N5/PPP2PPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"b7b5"} [5] {"a":"b7b5","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":35.70274636510501,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b kq -","type":"frequenza","uci":"b7b5"} [7] {"level":5,"percent":66.51583710407239,"pos":"rnbqkb1r/5ppp/p2ppn2/1p6/2BNP3/2N5/PPP2PPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c4b3"} [8] {"pos":"rnbqkb1r/5ppp/p2ppn2/1p6/2BNP3/2N5/PPP2PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c4d3"} [9] {"kind":"mette-in-salvo","params":{"a":"d3","attaccante":"b5","con":"p","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/5ppp/p2ppn2/1p6/2BNP3/2N5/PPP2PPP/R1BQ1RK1 w kq -","type":"effetto","uci":"c4d3"}

## Posizione 180: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.32: Be6 Be3 h5 Qd2 Nbd7 Nd5 Bxd5 exd5 g6 O-O-O
  - +0.41: Be7 Be3 Be6 Qd2 O-O O-O-O Nbd7 g4 b5 a3
  - +0.46: Nc6 Bg5 Be7 Qd3 O-O O-O-O Ne8 Be3 Bg5 Bxg5
  - +0.57: b5 Be3 Bb7 Qd2 Nbd7 a3 Be7 O-O-O h5 Kb1
  - +0.60: Qc7 Be3 Be6 g4 Nbd7 g5 Nh5 Qd2 Be7 O-O-O
- Fascia: 2543 partite; vince il Bianco 46.6%, patta 8.5%, vince il Nero 44.9%
- Mosse più giocate: Be6 68.7%, Be7 25.4%, h5 3.6%, Nc6 0.6%, d5 0.4%
- La tua mossa: **Be6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e6, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c8e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 67,1% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1e3]], compare nell'81,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"} [3] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [5] {"a":"c8e6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":67.11536544022336,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [7] {"level":4,"percent":81.10375275938189,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"}

## Posizione 181: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.19: d5 Nde2 Bc5 exd5 Qb6 Be3 Bxe3 fxe3 Qxb2 dxe6
  - +0.24: h6 Bg2 Nc6 Be3 Be7 a3 Bd7 f4 Na5 b3
  - +0.43: b5 Bg2 Bb7 O-O Nfd7 a4 bxa4 Rxa4 Nc6 Re1
  - +0.45: Be7 g5 Nfd7 Be3 b5 a3 Bb7 h4 Nc6 Qd2
  - +0.47: Nfd7 g5 b5 a3 Bb7 Be3 Be7 h4 Nc6 Qd2
- Fascia: 576 partite; vince il Bianco 47.7%, patta 10.8%, vince il Nero 41.5%
- Mosse più giocate: Be7 27.8%, d5 22.0%, h6 21.4%, b5 18.4%, Qc7 3.8%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. La casa d6 si libera e si allunga la linea davanti all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. La casa d6 si libera e si allunga la linea davanti all'alfiere in f8 [[f:2]]. Ora l'alfiere in f1 non ha più libera la casa c4, controllata dal pedone in d5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:d6d5]] si vede nel 22% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e4d5]], compare nel 42,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"effetto","uci":"d6d5"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"effetto","uci":"d6d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"effetto","uci":"d6d5"} [4] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"migliore","uci":"d6d5"} [6] {"a":"d6d5","b":"h7h6","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":22.04861111111111,"pos":"rnbqkb1r/1p3ppp/p2ppn2/8/3NP1P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"frequenza","uci":"d6d5"} [8] {"level":5,"percent":42.51968503937008,"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [9] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"migliore","uci":"e4d5"}

## Posizione 182: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6

- FEN: `r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.03: Bxc6 Bg5 e6 O-O-O Be7 Rhe1 O-O e5 dxe5 Nxe5
  - +0.78: bxc6 e5 Nd5 Nxd5 cxd5 Qxd5 e6 Qd4 Qa5+ Bd2
  - +4.38: g6 Bxd7+ Qxd7 O-O Bg7 Rd1 O-O e5 Ng4 Qe4
  - +4.40: Qc7 Bxd7+ Nxd7 O-O e6 Be3 a6 Rac1 Rc8 Ne2
  - +4.43: e6 Bxd7+ Nxd7 O-O a6 Rd1 Qc7 Be3 Rc8 Rac1
- Fascia: 239 partite; vince il Bianco 53.1%, patta 11.3%, vince il Nero 35.6%
- Mosse più giocate: Bxc6 85.8%, bxc6 14.2%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un alfiere con un suo alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c6 un alfiere con un suo alfiere e il materiale dei due colori torna uguale: da lì l'alfiere controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b7c6]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d7c6]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1g5]], compare nel 79% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"b","preso":"b","riprende":"no"},"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c6","pezzo":"b"},"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","type":"migliore","uci":"d7c6"} [5] {"a":"d7c6","b":"b7c6","distacco":"sensibile","pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":78.59216255442671,"pos":"r2qkb1r/pp1bpppp/2Bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"level":4,"percent":78.96223991780118,"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 183: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2 e6 7. c3

- FEN: `r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.06: Be7 d4 O-O e5 dxe5 dxe5 Nd5 c4 Nb4 Nc3
  - +0.08: a6 d4 Be7 e5 dxe5 dxe5 Nd5 c4 Nb4 Nc3
  - +0.21: Ne5 Nxe5 dxe5 d3 Be7 a4 Nd7 Na3 a6 Qg4
  - +0.24: Qc7 d4 Be7 c4 cxd4 Nxd4 a6 b3 O-O Bb2
  - +0.31: Rc8 d4 cxd4 cxd4 d5 e5 Ne4 Be3 Nb6 Ne1
- Fascia: 72 partite; vince il Bianco 43.1%, patta 6.9%, vince il Nero 50.0%
- Mosse più giocate: Be7 83.3%, d5 4.2%, Nb6 4.2%, Qc7 2.8%, a6 1.4%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'83,3% delle partite [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 93,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"a7a6","distacco":"minimo","pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":83.33333333333334,"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":5,"percent":93.54838709677419,"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","type":"migliore","uci":"d2d4"}

## Posizione 184: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2 e6 7. b3

- FEN: `r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.16: g6 c3 Bg7 d4 O-O Bb2 Qb8 Nbd2 Rc8 c4
  - +0.20: Be7 Bb2 O-O c4 Rc8 Rd1 Re8 Nc3 Ne5 d4
  - +0.25: Qb6 Bb2 Be7 d3 O-O Nbd2 Nb8 e5 Ne8 Nc4
  - +0.33: a6 Bb2 Qc7 c4 Ne5 d4 Nxf3+ Qxf3 cxd4 Bxd4
  - +0.35: Rc8 c4 Be7 d4 O-O d5 exd5 exd5 Ne4 Qxe4
- Fascia: 45 partite; vince il Bianco 40.0%, patta 17.8%, vince il Nero 42.2%
- Mosse più giocate: Be7 91.1%, Rc8 4.4%, a5 2.2%, g6 2.2%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g7g6]] si gioca nel 2,2% dei casi [[f:5]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:6]], che controlla la casa d5 al centro [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -","type":"effetto","uci":"g7g6"} [2] {"pos":"r2qkb1r/pp1n1p1p/3ppnp1/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"f8e7","distacco":"minimo","pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":2.2222222222222223,"pos":"r2qkb1r/pp1n1ppp/3ppn2/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 b kq -","type":"frequenza","uci":"g7g6"} [6] {"pos":"r2qkb1r/pp1n1p1p/3ppnp1/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 w kq -","type":"migliore","uci":"c2c4"} [7] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"r2qkb1r/pp1n1p1p/3ppnp1/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 w kq -","type":"effetto","uci":"c2c4"}

## Posizione 185: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O Bg7 6. Re1 O-O 7. Bf1

- FEN: `rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - -0.08: Nc6 d4 cxd4 cxd4 Bg4 d5 Ne5 Nbd2 Nfd7 h3
  - -0.07: Bg4 h3 Bxf3 Qxf3 Nc6 a4 d5 exd5 Nxd5 Na3
  - 0.00: e5 d4 cxd4 cxd4 exd4 Nxd4 d5 e5 Ng4 Bf4
  - +0.40: Re8 d4 cxd4 cxd4 Bg4 Nbd2 Nc6 h3 Bxf3 Nxf3
  - +0.49: b6 d4 Ba6 c4 cxd4 Nxd4 Qd7 b3 Bb7 f3
- Fascia: 189 partite; vince il Bianco 36.0%, patta 10.6%, vince il Nero 53.4%
- Mosse più giocate: Nc6 63.5%, e5 22.2%, Bg4 7.4%, b6 3.7%, a6 1.1%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8g4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 63,5% delle partite [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 63,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bq1rk1/pp2ppbp/2np1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"c8g4","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":63.49206349206349,"pos":"rnbq1rk1/pp2ppbp/3p1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":63.2,"pos":"r1bq1rk1/pp2ppbp/2np1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 w - -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"r1bq1rk1/pp2ppbp/2np1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 w - -","type":"migliore","uci":"d2d4"}

## Posizione 186: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3 a6 5. Bd3 g6 6. Nxd4 cxd4 7. Ne2

- FEN: `r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.05: d5 c3 dxe4 Bxe4 dxc3 Qa4+ Bd7 Qd4 cxb2 Bxb2
  - -0.03: e5 c3 Bg7 cxd4 exd4 b3 Ne7 f4 O-O Bb2
  - 0.00: Bg7 c3 e5 cxd4 exd4 b3 Ne7 Ba3 d5 Nf4
  - +0.57: Qb6 a4 Bg7 O-O Qc7 h3 d6 b3 Nf6 Bb2
  - +0.61: Nf6 Nxd4 Bg7 Nf3 O-O O-O d5 exd5 Nxd5 Re1
- Fascia: 143 partite; vince il Bianco 39.9%, patta 12.6%, vince il Nero 47.6%
- Mosse più giocate: Bg7 67.1%, d5 31.5%, e5 1.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in d3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e5]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:d7d5]] si vede nel 31,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:8]], che attacca il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"d3","da":"d5","pezzo":"b"},"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"r1bqkbnr/1p2pp1p/p5p1/3p4/3pP3/3B4/PPPPNPPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"e7e5","distacco":"minimo","pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":31.46853146853147,"pos":"r1bqkbnr/1p1ppp1p/p5p1/8/3pP3/3B4/PPPPNPPP/R1BQK2R b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"pos":"r1bqkbnr/1p2pp1p/p5p1/3p4/3pP3/3B4/PPPPNPPP/R1BQK2R w KQkq -","type":"migliore","uci":"c2c3"} [9] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"c3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/1p2pp1p/p5p1/3p4/3pP3/3B4/PPPPNPPP/R1BQK2R w KQkq -","type":"effetto","uci":"c2c3"}

## Posizione 187: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6 7. Bc4

- FEN: `r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-cloud-eval`:
  - 0.00: Nb6 Bb5 dxe5 Nxe5 Bd7 Bxc6 Bxc6 Nxc6 bxc6 Be3
  - +0.03: dxe5 Nxe5 e6 O-O Be7 Nxc6 bxc6 Nc3 O-O Qe2
  - +0.13: Be6 Qb3 dxe5 Nc3 Nxc3 Bxe6 fxe6 bxc3 exd4 Qxb7
  - +0.14: e6 O-O Be7 Qe2 O-O Rd1 Qc7 Bd2 a6 exd6
  - +0.67: Nc7 Nc3 d5 Bd3 Bg4 Be3 e6 h3 Bf5 Bxf5
- Fascia: 2574 partite; vince il Bianco 43.7%, patta 12.8%, vince il Nero 43.5%
- Mosse più giocate: Nb6 69.4%, dxe5 21.3%, e6 8.3%, Be6 0.7%, Nc7 0.3%
- La tua mossa: **Nb6** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Da b6 il cavallo controlla la casa d5 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d6e5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d5b6]] compare nel 69,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c4b5]], compare nel 64,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"c4","con":"b","da":"d5","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [2] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"b6","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [4] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d5b6"} [6] {"a":"d5b6","b":"d6e5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":69.38616938616939,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [8] {"level":5,"percent":64.76190476190476,"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b5"} [9] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c4b5"}

## Posizione 188: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 d6 6. cxd4 Nc6 7. Bc4

- FEN: `r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-cloud-eval`:
  - 0.00: Nb6 Bb5 dxe5 Nxe5 Bd7 Bxc6 Bxc6 Nxc6 bxc6 Be3
  - +0.03: dxe5 Nxe5 e6 O-O Be7 Nxc6 bxc6 Nc3 O-O Qe2
  - +0.13: Be6 Qb3 dxe5 Nc3 Nxc3 Bxe6 fxe6 bxc3 exd4 Qxb7
  - +0.14: e6 O-O Be7 Qe2 O-O Rd1 Qc7 Bd2 a6 exd6
  - +0.67: Nc7 Nc3 d5 Bd3 Bg4 Be3 e6 h3 Bf5 Bxf5
- Fascia: 2574 partite; vince il Bianco 43.7%, patta 12.8%, vince il Nero 43.5%
- Mosse più giocate: Nb6 69.4%, dxe5 21.3%, e6 8.3%, Be6 0.7%, Nc7 0.3%
- La tua mossa: **Nb6** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco dell'alfiere in c4: in b6 è al sicuro, e da lì attacca l'alfiere in c4, che nessun pezzo protegge [[f:1]][[f:2]]. Da b6 il cavallo controlla la casa d5 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d6e5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d5b6]] compare nel 69,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c4b5]], compare nel 64,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"c4","con":"b","da":"d5","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [2] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"b6","pezzo":"n"},"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d5b6"} [4] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d5b6"} [6] {"a":"d5b6","b":"d6e5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":69.38616938616939,"pos":"r1bqkb1r/pp2pppp/2np4/3nP3/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [8] {"level":5,"percent":64.76190476190476,"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b5"} [9] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c4b5"}

## Posizione 189: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3 c4 7. Bc2

- FEN: `r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: d6 exd6 Qxd6 O-O Bg4 Re1 Ne5 Rxe5 Bxf3 Qe1
  - +0.20: d5 exd6 Qxd6 O-O Bg4 Re1 Ne5 Rxe5 Bxf3 Qe1
  - +0.29: g6 Na3 d5 exd6 Qxd6 O-O Bg7 b3 cxb3 axb3
- Fascia: 578 partite; vince il Bianco 47.6%, patta 7.3%, vince il Nero 45.2%
- Mosse più giocate: d6 48.4%, d5 24.2%, g6 13.1%, Qc7 12.1%, e6 1.4%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Il pedone in d6 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in d6 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d7d6]] compare nel 48,4% delle partite [[f:6]]. Aspettati [[l:Q:e5d6]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nell'87,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"d7d5","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":48.44290657439446,"pos":"r1bqkb1r/pp1ppppp/1nn5/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"level":5,"percent":87.87878787878788,"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e5d6"} [8] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e5d6"}

## Posizione 190: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.22: Nge7 Re1 O-O a3 Bxc3 bxc3 d5 exd5 exd5 Bb3
  - 0.00: a6 a3 Be7 Nd5 d6 Nxe7 Ngxe7 Qd3 O-O Ba2
  - 0.00: d6 Qc2 Nf6 Rd1 Bd7 Nb5 Rc8 Qe2 O-O Bg5
- Fascia: 869 partite; vince il Bianco 44.6%, patta 8.1%, vince il Nero 47.3%
- Mosse più giocate: Nge7 77.3%, Bxc3 16.9%, Nf6 3.5%, a6 1.4%, d6 0.8%
- La tua mossa: **Nge7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:a7a6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:g8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 49,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1g5]], compare nel 26% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [4] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"} [6] {"a":"g8e7","b":"a7a6","distacco":"piccolo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [8] {"level":4,"percent":26.02062741727546,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c1g5"}

## Posizione 191: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3 Bb4 7. O-O

- FEN: `r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - -0.22: Nge7 Re1 O-O a3 Bxc3 bxc3 d5 exd5 exd5 Bb3
  - 0.00: a6 a3 Be7 Nd5 d6 Nxe7 Ngxe7 Qd3 O-O Ba2
  - 0.00: d6 Qc2 Nf6 Rd1 Bd7 Nb5 Rc8 Qe2 O-O Bg5
- Fascia: 869 partite; vince il Bianco 44.6%, patta 8.1%, vince il Nero 47.3%
- Mosse più giocate: Nge7 77.3%, Bxc3 16.9%, Nf6 3.5%, a6 1.4%, d6 0.8%
- La tua mossa: **Nge7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in e7, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:a7a6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:g8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 49,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1g5]], compare nel 26% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [4] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","type":"migliore","uci":"g8e7"} [6] {"a":"g8e7","b":"a7a6","distacco":"piccolo","pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":49.78354978354979,"pos":"r1bqk1nr/pp1p1ppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [8] {"level":4,"percent":26.02062741727546,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c1g5"}

## Posizione 192: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.08: Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6
  - 0.00: Nb3 Nbd7 Qd2 Qc7 O-O-O b5 a3 Be7 Kb1 Rb8
  - 0.00: Qd3 Qxb2 Rb1 Qa3 f5 Be7 fxe6 fxe6 Be2 Qa5
- Fascia: 777 partite; vince il Bianco 44.9%, patta 7.7%, vince il Nero 47.4%
- Mosse più giocate: Qd2 60.0%, Nb3 21.1%, a3 8.4%, Qd3 4.8%, Bxf6 3.9%
- Avversario: **Qd2** (60.0%, 466 partite, solida)
  - Base (mossa): Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d4b3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:d1d2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 46,4% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b6b2]], compare nell'84,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"d4b3","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":46.36015325670498,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [6] {"level":4,"percent":84.71074380165288,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b2"} [7] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b6b2"}
- Avversario: **Nb3** (21.1%, 164 partite, solida)
  - Base (mossa): Il cavallo in b3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in b3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d1d2]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:d4b3]] si vede nel 21,1% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b8d7]], compare nel 34,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"b3","pezzo":"n"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [3] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [5] {"a":"d1d2","b":"d4b3","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":21.10682110682111,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"frequenza","uci":"d4b3"} [7] {"level":5,"percent":34.146341463414636,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b8d7"}
- Avversario: **a3** (8.4%, 65 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi preferisce [[l:P:d1d2]], e questa mossa resta poco indietro [[f:2]][[f:3]]. La mossa [[l:P:a2a3]] compare nell'8,4% delle partite tra giocatori da 2200 in su [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:b8c6]], che compare nel 36,9% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:6]], che difende il cavallo in f6 [[f:7]].
  - Fatti: [1] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [3] {"a":"d1d2","b":"a2a3","distacco":"piccolo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [4] {"level":5,"percent":8.365508365508365,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"frequenza","uci":"a2a3"} [5] {"level":5,"percent":36.92307692307693,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [6] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b8d7"} [7] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"n","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 193: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. Qd2 b5

- FEN: `rnbqkb1r/5ppp/p2ppn2/1p4B1/3NP3/2N5/PPPQ1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.13: f3 Be7 g4 b4 Nce2 h6 Be3 e5 Nf5 Bxf5
  - +0.06: Bxf6 Qxf6 a4 b4 Na2 Be7 Nxb4 Bb7 Bd3 O-O
  - 0.00: O-O-O Be7 a3 h6 Bxf6 Bxf6 h4 Bd7 Rh3 Bxh4
  - 0.00: a3 Be7 h4 h6 Bxf6 Bxf6 O-O-O Bd7 Rh3 Bxh4
  - -0.09: Bd3 Be7 f3 b4 Nd1 O-O O-O h6 Bh4 a5
- Fascia: 29 partite; vince il Bianco 41.4%, patta 3.4%, vince il Nero 55.2%
- Mosse più giocate: a3 34.5%, f3 31.0%, O-O-O 10.3%, Bd3 10.3%, f4 6.9%
- Fine della linea: dati-insufficienti

## Posizione 194: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6

- FEN: `rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-cloud-eval`:
  - +0.36: Bh4 g5 h3 Ne5 Bg3 Bg7 Nf5 Bxf5 exf5 Nbc6
  - +0.22: Bc1 Nf6 Bd3 e5 Nde2 Be6 f4 Qc7 O-O Nbd7
  - -0.35: Bd2 Qb6 f3 Qxd4 fxg4 Nd7 Qe2 Qc5 Be3 Qc6
  - -1.23: f3 hxg5 fxg4 Nd7 Qd2 g6 Be2 Ne5 Nd5 Bg7
  - -1.36: Be3 Nxe3 fxe3 g6 Qd2 Bg7 a4 O-O Bc4 Nc6
- Fascia: 258 partite; vince il Bianco 50.8%, patta 11.2%, vince il Nero 38.0%
- Mosse più giocate: Bh4 94.2%, Bc1 5.0%, Bd2 0.4%, Bf4 0.4%
- Avversario: **Bh4** (94.2%, 243 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in h6: in h4 è al sicuro, e da lì difende il pedone in f2, che il cavallo in g4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in h6: in h4 è al sicuro, e da lì difende il pedone in f2, che il cavallo in g4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g5c1]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g5h4]] compare nel 94,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:g7g5]], compare nel 98,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5h4"} [2] {"kind":"difende","params":{"attaccante":"g4","casa":"f2","chi":"n","con":"b","da":"h4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"g5h4"} [3] {"pos":"rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"g5h4"} [5] {"a":"g5h4","b":"g5c1","distacco":"minimo","pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":94.18604651162791,"pos":"rnbqkb1r/1p2ppp1/p2p3p/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"level":5,"percent":98.35390946502058,"pos":"rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g5"} [8] {"pos":"rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"g7g5"}

## Posizione 195: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bc1 Nf6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 36126 partite; vince il Bianco 48.5%, patta 7.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 25.2%, Be3 18.3%, Be2 12.0%, Bc4 10.8%, f3 9.9%
- Fine della linea: copertura

## Posizione 196: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Qd2 Nxe3

- FEN: `rnbqkb1r/1p2pppp/p2p4/8/3NP3/2N1n3/PPPQ1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -0.15: Qxe3 Nc6 h4 e6 O-O-O Qb6 Nf5 Qxe3+ Nxe3 b5
  - -1.20: fxe3 e6 a4 Be7 a5 Bd7 Bd3 Bh4+ g3 Bf6
  - -4.39: f4 Nxf1 Rxf1 g6 f5 Bg7 O-O-O Nc6 Qe3 Nxd4
  - -4.45: h4 Nxf1 Rxf1 Nc6 O-O-O h5 Kb1 g6 Nxc6 bxc6
  - -4.56: Nb3 Nxf1 Rxf1 g6 f4 Nc6 O-O-O Bg7 Kb1 Bg4
- Fascia: 43 partite; vince il Bianco 25.6%, patta 11.6%, vince il Nero 62.8%
- Mosse più giocate: Qxe3 97.7%, fxe3 2.3%
- Fine della linea: dati-insufficienti

## Posizione 197: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. Be3 Be7

- FEN: `rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.45: f4 e5 fxe5 dxe5 Nf5 Qxd1+ Rxd1 Bxf5 exf5 Bb4
  - +0.30: a3 O-O Qd2 e5 Nb3 Ng4 Bxg4 Bxg4 f3 Be6
  - +0.28: Qd2 O-O a3 e5 Nb3 Ng4 Bxg4 Bxg4 f3 Be6
- Fascia: 441 partite; vince il Bianco 47.2%, patta 10.2%, vince il Nero 42.6%
- Mosse più giocate: O-O 50.6%, Qd2 20.9%, g4 13.6%, f4 6.6%, a4 3.9%
- Avversario: **O-O** (50.6%, 223 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:f2f4]], e questa mossa resta poco indietro [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 50,6% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 67,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d8c7]] [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","type":"migliore","uci":"f2f4"} [4] {"a":"f2f4","b":"e1g1","distacco":"piccolo","pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":50.56689342403629,"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":67.68802228412257,"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"migliore","uci":"d8c7"}

## Posizione 198: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. O-O Qc7

- FEN: `rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.27: a4 Nc6 Nxc6 bxc6 a5 d5 Be3 Bd6 h3 O-O
  - +0.24: f4 Be7 Be3 Nc6 Qe1 Nxd4 Bxd4 O-O Qg3 b5
  - +0.23: Be3 Nc6 Qe1 Be7 f4 Nxd4 Bxd4 O-O Qg3 b5
  - +0.20: Qd3 b5 b4 Bb7 a4 bxa4 Qg3 Be7 b5 O-O
  - +0.20: Kh1 Be7 a4 Nc6 f4 O-O Be3 Nxd4 Bxd4 e5
- Fascia: 84 partite; vince il Bianco 40.5%, patta 9.5%, vince il Nero 50.0%
- Mosse più giocate: Be3 45.2%, a4 16.7%, f4 14.3%, Bg5 10.7%, Kh1 7.1%
- Avversario: **Be3** (45.2%, 38 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e3 [[f:1]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e3 [[f:1]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:a2a4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c1e3]] compare nel 45,2% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:b7b5]]: la trovi nel 47,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8d7]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","type":"effetto","uci":"c1e3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","type":"effetto","uci":"c1e3"} [3] {"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","type":"migliore","uci":"a2a4"} [5] {"a":"a2a4","b":"c1e3","distacco":"minimo","pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":45.23809523809524,"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1e3"} [7] {"level":5,"percent":47.05882352941176,"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"migliore","uci":"b8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"effetto","uci":"b8d7"}

## Posizione 199: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4 e6 7. Bb3 b5

- FEN: `rnbqkb1r/5ppp/p2ppn2/1p6/3NP3/1BN5/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: a3 Be7 Be3 O-O f3 Bb7 Qe2 Nc6 O-O-O Na5
  - 0.00: f3 Be7 Be3 O-O a3 Bb7 Qe2 Nc6 O-O-O Na5
  - 0.00: Be3 Be7 a3 O-O f3 Bb7 Qe2 Nc6 O-O-O Na5
  - 0.00: Qe2 Be7 Be3 O-O a3 Bb7 f3 Nc6 O-O-O Na5
  - 0.00: O-O Qc7 a4 b4 Na2 Qb7 a5 Be7 Qe1 Qxe4
- Fascia: 604 partite; vince il Bianco 47.8%, patta 7.1%, vince il Nero 45.0%
- Mosse più giocate: O-O 26.8%, a3 25.0%, f3 20.7%, Bg5 7.8%, Be3 6.8%
- Fine della linea: copertura

## Posizione 200: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bc4 e6 7. O-O b5

- FEN: `rnbqkb1r/5ppp/p2ppn2/1p6/2BNP3/2N5/PPP2PPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.11: Bd3 Be7 a4 b4 Na2 e5 Nf3 Nc6 Qe2 O-O
  - +0.07: Bb3 Qc7 a4 b4 Na2 Qb7 Qe1 Qxe4 Qxe4 Nxe4
  - -0.25: Be2 Bb7 Re1 Nbd7 Bd3 Ne5 Nf3 Nxd3 cxd3 Be7
- Fascia: 221 partite; vince il Bianco 47.1%, patta 5.9%, vince il Nero 47.1%
- Mosse più giocate: Bb3 66.5%, Bd3 32.1%, Be2 0.9%, Ncxb5 0.5%
- Fine della linea: copertura

## Posizione 201: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.23: Be3 h5 Nd5 Bxd5 exd5 Nbd7 Qd2 g6 O-O-O Nb6
  - 0.00: a3 Be7 Be3 Nbd7 Qd2 h5 O-O-O b5 Kb1 Rc8
  - 0.00: f4 exf4 Bxf4 Nc6 Nd4 Qb6 Nxe6 fxe6 Qd3 Ng4
  - 0.00: h4 Be7 Be3 h5 Qd2 Nbd7 O-O-O Rc8 Kb1 b5
  - 0.00: Be2 Nbd7 Be3 Qc7 O-O Be7 a4 O-O Qd2 Rfd8
- Fascia: 1755 partite; vince il Bianco 47.8%, patta 8.9%, vince il Nero 43.3%
- Mosse più giocate: Be3 91.5%, Bg5 5.4%, Nd5 1.5%, g4 0.5%, Be2 0.5%
- Avversario: **Be3** (91.5%, 1606 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da e3 controlla la casa d4 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da e3 controlla la casa d4 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1e3]] compare nell'81,1% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 57,5% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:h7h5]] [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"b"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [4] {"openingId":"eba56b868d","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [5] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"a2a3","distacco":"piccolo","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":81.10375275938189,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN2P2/PPP3PP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [9] {"level":4,"percent":57.53635750746412,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [10] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h5"}

## Posizione 202: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4 d5

- FEN: `rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.27: exd5 Nxd5 Nde2 h5 Nxd5 exd5 Qd3 hxg4 Bd2 Nd7
  - +0.22: Nde2 Bc5 exd5 Qb6 Be3 Bxe3 fxe3 Qxb2 dxe6 Bxe6
  - +0.15: Bg2 Nxe4 Nxe4 dxe4 O-O Qc7 Re1 Bd6 Rxe4 O-O
  - +0.04: Qd3 e5 Nf3 Bb4 Bg5 d4 O-O-O Nc6 Nd5 Be7
  - +0.02: Nb3 Bb4 Bg2 O-O exd5 Nxd5 O-O Nxc3 bxc3 Bxc3
- Fascia: 127 partite; vince il Bianco 39.4%, patta 21.3%, vince il Nero 39.4%
- Mosse più giocate: exd5 42.5%, Bg2 30.7%, e5 13.4%, Nde2 10.2%, g5 3.1%
- Avversario: **exd5** (42.5%, 54 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d4e2]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e4d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 42,5% delle partite [[f:5]]. Aspettati [[l:Q:f6d5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 98,1% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"d4e2","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":42.51968503937008,"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":5,"percent":98.14814814814815,"pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"}
- Avversario: **Bg2** (30.7%, 39 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g2: da lì difende il pedone in e4, che il pedone in d5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g2: da lì difende il pedone in e4, che il pedone in d5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:e4d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:f1g2]] si vede nel 30,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f6e4]] [[f:8]], che prende il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g2","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"b","da":"g2","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"effetto","uci":"f1g2"} [4] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"migliore","uci":"e4d5"} [6] {"a":"e4d5","b":"f1g2","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":5,"percent":30.708661417322837,"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1g2"} [8] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [9] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"}

## Posizione 203: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6

- FEN: `r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-cloud-eval`:
  - 0.00: Bg5 e6 O-O-O Be7 Rhe1 O-O e5 dxe5 Nxe5 Qc7
  - -0.12: Qd3 g6 O-O Bg7 Rd1 O-O Be3 Rc8 a4 Qa5
  - -0.12: O-O e6 Rd1 Qb6 Qd3 Be7 a4 O-O Nd4 Rfd8
  - -0.16: Be3 g6 O-O Bg7 Rfd1 Rc8 a4 O-O Qd3 b6
  - -0.19: a4 e6 O-O Be7 Qd3 O-O h3 a6 Nd4 Qc7
- Fascia: 735 partite; vince il Bianco 49.7%, patta 11.7%, vince il Nero 38.6%
- Mosse più giocate: Bg5 91.0%, O-O 6.8%, Be3 0.7%, b3 0.3%, Bf4 0.3%
- Avversario: **Bg5** (91.0%, 669 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4d3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 79% delle partite [[f:6]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 33,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","type":"migliore","uci":"c1g5"} [5] {"a":"c1g5","b":"d4d3","distacco":"minimo","pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":78.96223991780118,"pos":"r2qkb1r/pp2pppp/2bp1n2/8/3QP3/2N2N2/PPP2PPP/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [7] {"level":4,"percent":33.05374339857099,"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 204: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2 e6 7. c3 Be7

- FEN: `r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.03: d4 O-O Rd1 Qc7 a4 a6 d5 exd5 exd5 Rae8
  - +0.02: Rd1 O-O d4 Qc7 a4 a6 d5 exd5 exd5 Rae8
  - 0.00: d3 O-O a4 Nb8 Na3 Nc6 Bf4 a6 Rfe1 Nh5
  - 0.00: b3 O-O c4 Ne5 Bb2 Nxf3+ Qxf3 d5 e5 Ne8
- Fascia: 62 partite; vince il Bianco 37.1%, patta 8.1%, vince il Nero 54.8%
- Mosse più giocate: d4 93.5%, Rd1 4.8%, Na3 1.6%
- Avversario: **d4** (93.5%, 58 partite, solida)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in e2 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in e2 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f1d1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d2d4]] compare nel 93,5% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e8g8]], compare nel 71,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qe2"},"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1d1","distacco":"minimo","pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":93.54838709677419,"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/4P3/2P2N2/PP1PQPPP/RNB2RK1 w kq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":5,"percent":71.42857142857143,"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 205: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2 e6 7. b3 g6

- FEN: `r2qkb1r/pp1n1p1p/3ppnp1/2p5/4P3/1P3N2/P1PPQPPP/RNB2RK1 w kq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.26: c4 Bg7 d4 O-O Bb2 cxd4 Nxd4 Qb6 Nf3 Nc5
  - +0.26: Bb2 Bg7 d4 cxd4 Bxd4 O-O c4 Qa5 Rc1 Rfc8
  - +0.23: c3 Bg7 d4 O-O Rd1 Qb8 Bf4 b5 a4 bxa4
  - +0.21: d4 cxd4 Nxd4 Nc5 Nd2 Bg7 a4 Qd7 Ba3 O-O
  - +0.16: Rd1 Bg7 d4 cxd4 Ba3 e5 Bxd6 Qb6 Ba3 Rc8
- Fascia: 1 partite; vince il Bianco 100.0%, patta 0.0%, vince il Nero 0.0%
- Mosse più giocate: Bb2 100.0%
- Fine della linea: dati-insufficienti

## Posizione 206: 1. e4 c5 2. Nf3 d6 3. c3 Nf6 4. Be2 g6 5. O-O Bg7 6. Re1 O-O 7. Bf1 Nc6

- FEN: `r1bq1rk1/pp2ppbp/2np1np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQRBK1 w - -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - 0.00: d4 cxd4 Nxd4 d5 exd5 Nxd4 Qxd4 Nxd5 Qe4 Be6
  - -0.22: h3 e5 Bb5 Re8 d3 a6 Ba4 b5 Bc2 Bb7
  - -0.25: d3 e5 c4 h6 Nc3 a5 Bd2 Ne8 Rb1 Nc7
  - -0.27: Bb5 Bd7 d3 a6 Ba4 b5 Bc2 Qc7 h3 a5
  - -0.36: a4 e5 Na3 h6 d3 d5 Bd2 Bg4 exd5 Nxd5
- Fascia: 125 partite; vince il Bianco 40.0%, patta 8.8%, vince il Nero 51.2%
- Mosse più giocate: d4 63.2%, h3 35.2%, d3 1.6%
- Fine della linea: copertura

## Posizione 207: 1. e4 c5 2. Nc3 Nc6 3. Bb5 Nd4 4. Nf3 a6 5. Bd3 g6 6. Nxd4 cxd4 7. Ne2 d5

- FEN: `r1bqkbnr/1p2pp1p/p5p1/3p4/3pP3/3B4/PPPPNPPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: c3 dxc3 Qa4+ Bd7 Qd4 dxe4 Bxe4 cxb2 Bxb2 Nf6
  - -0.14: O-O Bg7 exd5 Qxd5 c3 Bd7 Qb3 Qxb3 axb3 Bc6
  - -0.16: exd5 Qxd5 O-O Bg7 c3 Bd7 Qb3 Qxb3 axb3 Bc6
  - -0.20: e5 Bg7 f4 f6 e6 Bxe6 Nxd4 Bf7 f5 Nh6
  - -0.45: Ng3 dxe4 Bxe4 Nf6 Bf3 Bg7 d3 O-O O-O Ra7
- Fascia: 45 partite; vince il Bianco 33.3%, patta 8.9%, vince il Nero 57.8%
- Mosse più giocate: c3 40.0%, O-O 28.9%, exd5 17.8%, e5 13.3%
- Fine della linea: dati-insufficienti

## Posizione 208: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6 7. Bc4 Nb6

- FEN: `r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.03: Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 e6 O-O a6
  - -0.07: Bb3 dxe5 Nxe5 Nxe5 dxe5 Qxd1+ Bxd1 Bf5 Nc3 e6
  - -0.38: b3 Nxc4 bxc4 g6 O-O Bg7 exd6 Qxd6 Ba3 Qd8
  - -0.42: Bd3 Bg4 h3 Bxf3 Qxf3 Nxd4 Qxb7 dxe5 Nc3 e6
  - -0.48: Be2 dxe5 dxe5 Qxd1+ Bxd1 Bf5 Nc3 e6 O-O Bb4
- Fascia: 1785 partite; vince il Bianco 44.3%, patta 12.3%, vince il Nero 43.4%
- Mosse più giocate: Bb5 64.8%, Bb3 27.6%, Bxf7+ 5.8%, Bd3 1.1%, Qb3 0.4%
- Avversario: **Bb5** (64.8%, 1156 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del cavallo in b6: in b5 è al sicuro, e da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del cavallo in b6: in b5 è al sicuro, e da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c4b3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c4b5]] compare nel 64,8% delle partite [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 57,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b5","attaccante":"b6","con":"n","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [3] {"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c4b5"} [5] {"a":"c4b5","b":"c4b3","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":64.76190476190476,"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b5"} [7] {"level":5,"percent":57.14285714285714,"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d6e5"}

## Posizione 209: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 d6 6. cxd4 Nc6 7. Bc4 Nb6

- FEN: `r1bqkb1r/pp2pppp/1nnp4/4P3/2BP4/5N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.03: Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 e6 O-O a6
  - -0.07: Bb3 dxe5 Nxe5 Nxe5 dxe5 Qxd1+ Bxd1 Bf5 Nc3 e6
  - -0.38: b3 Nxc4 bxc4 g6 O-O Bg7 exd6 Qxd6 Ba3 Qd8
  - -0.42: Bd3 Bg4 h3 Bxf3 Qxf3 Nxd4 Qxb7 dxe5 Nc3 e6
  - -0.48: Be2 dxe5 dxe5 Qxd1+ Bxd1 Bf5 Nc3 e6 O-O Bb4
- Fascia: 1785 partite; vince il Bianco 44.3%, patta 12.3%, vince il Nero 43.4%
- Mosse più giocate: Bb5 64.8%, Bb3 27.6%, Bxf7+ 5.8%, Bd3 1.1%, Qb3 0.4%
- Fine della linea: copertura

## Posizione 210: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3 c4 7. Bc2 d6

- FEN: `r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: exd6 Qxd6 O-O Bg4 Re1 Ne5 Rxe5 Bxf3 Qe1 Bc6
  - +0.12: Qe2 Nxe5 Nxe5 dxe5 Qxe5 Bd7 Na3 Bc6 O-O e6
  - -0.13: a4 dxe5 a5 Nd7 Qe2 Nxa5 Na3 a6 Nxc4 Nxc4
- Fascia: 297 partite; vince il Bianco 46.5%, patta 8.4%, vince il Nero 45.1%
- Mosse più giocate: exd6 87.9%, Qe2 7.7%, d4 3.0%, O-O 0.7%, a4 0.3%
- Avversario: **exd6** (87.9%, 261 partite, solida)
  - Base (mossa): Il Bianco prende in d6 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in d6 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1e2]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e5d6]] compare nell'87,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d8d6]], compare nell'88,1% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e5d6"} [2] {"pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e5d6"} [4] {"a":"e5d6","b":"d1e2","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":87.87878787878788,"pos":"r1bqkb1r/pp2pppp/1nnp4/4P3/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e5d6"} [6] {"level":5,"percent":88.12664907651715,"pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d8d6"} [7] {"pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d8d6"}

## Posizione 211: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O Nge7

- FEN: `r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - -0.26: Bg5 h6 Bh4 O-O Rc1 Bxc3 Rxc3 d5 exd5 exd5
  - -0.27: Be3 O-O Rc1 Ng6 Qd2 a6 Rfd1 Be7 Be2 b5
  - -0.28: Qe2 O-O Rd1 Ng6 Bg5 Be7 Bxe7 Qxe7 Nb5 a6
- Fascia: 676 partite; vince il Bianco 42.8%, patta 8.1%, vince il Nero 49.1%
- Mosse più giocate: Bg5 26.9%, Qe2 19.7%, Nb5 14.9%, Bf4 11.8%, Qc2 10.2%
- Avversario: **Bg5** (26.9%, 182 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in e7 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in e7 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 26,9% delle partite [[f:7]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 36,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"e7"},"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"effetto","uci":"c1g5"} [4] {"pos":"r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"c1e3","distacco":"minimo","pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":26.923076923076923,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":5,"percent":36.81318681318682,"pos":"r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -","type":"migliore","uci":"e8g8"}
- Avversario: **Qe2** (19.7%, 133 partite, solida)
  - Base (mossa): Da e2 la donna protegge l'alfiere in c4, che prima era senza protezione [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Da e2 la donna protegge l'alfiere in c4, che prima era senza protezione [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:c1g5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d1e2]] si gioca nel 19,7% dei casi [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 66,2% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"q","da":"e2","pezzo":"b","stato":"scoperto"},"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"effetto","uci":"d1e2"} [2] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"migliore","uci":"c1g5"} [4] {"a":"c1g5","b":"d1e2","distacco":"minimo","pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","secondo":false,"type":"confronto"} [5] {"level":5,"percent":19.674556213017752,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -","type":"frequenza","uci":"d1e2"} [6] {"level":5,"percent":66.22516556291392,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 212: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Bc4 e6 6. Nf3 Bb4 7. O-O Nge7

- FEN: `r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP3PPP/R1BQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - -0.26: Bg5 h6 Bh4 O-O Rc1 Bxc3 Rxc3 d5 exd5 exd5
  - -0.27: Be3 O-O Rc1 Ng6 Qd2 a6 Rfd1 Be7 Be2 b5
  - -0.28: Qe2 O-O Rd1 Ng6 Bg5 Be7 Bxe7 Qxe7 Nb5 a6
- Fascia: 676 partite; vince il Bianco 42.8%, patta 8.1%, vince il Nero 49.1%
- Mosse più giocate: Bg5 26.9%, Qe2 19.7%, Nb5 14.9%, Bf4 11.8%, Qc2 10.2%
- Fine della linea: copertura

## Posizione 213: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.10: Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2
  - +0.43: Nc6 Bxf6 gxf6 Nb3 Qc7 O-O-O b5 Kb1 h5 Ne2
  - +0.58: Nbd7 O-O-O Qc7 Be2 Be7 g4 h6 Bxf6 Nxf6 h4
  - +0.72: h6 Bxf6 gxf6 O-O-O h5 Bc4 Nc6 Nxc6 Qxc6 Bb3
  - +0.73: Qc7 Bxf6 gxf6 O-O-O Nc6 Nxc6 Qxc6 Be2 h5 Rhf1
- Fascia: 466 partite; vince il Bianco 44.6%, patta 8.6%, vince il Nero 46.8%
- Mosse più giocate: Qxb2 85.0%, Nc6 11.6%, Be7 1.7%, Nbd7 1.3%, e5 0.2%
- La tua mossa: **Qxb2** (regola: migliore)
  - Base (mossa): Il Nero prende in b2 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna attacca la torre in a1, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in b2 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna attacca la torre in a1, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b8c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b6b2]] compare nell'84,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:a1b1]], compare nel 90,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b2","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"b6b2"} [2] {"kind":"attacca","params":{"casa":"a1","con":"q","da":"b2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"b6b2"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b6b2"} [5] {"a":"b6b2","b":"b8c6","distacco":"piccolo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":84.71074380165288,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b2"} [7] {"level":4,"percent":90.22801302931596,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"a1b1"} [8] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"a1b1"}

## Posizione 214: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Nb3

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 37, fonte `lichess-eval-archive`:
  - 0.00: Nbd7 Qd2 Qc7 O-O-O b5 a3 Rb8 g4 Be7 h4
  - +0.06: Be7 Qd2 Nbd7 O-O-O Qc7 g4 h6 Bxf6 Bxf6 h4
  - +0.28: Qe3+ Qe2 Ng4 Nd1 Qxe2+ Bxe2 h5 h3 Nf6 Nc3
  - +0.48: Nc6 Bxf6 gxf6 Qd2 h5 O-O-O Qc7 Kb1 b5 Ne2
  - +0.63: h6 Bxf6 gxf6 Qd2 Bd7 O-O-O h5 Kb1 Nc6 Be2
- Fascia: 164 partite; vince il Bianco 48.2%, patta 8.5%, vince il Nero 43.3%
- Mosse più giocate: Nbd7 34.1%, Be7 30.5%, Qe3+ 13.4%, Nc6 10.4%, h6 6.1%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il cavallo in f6, sotto il tiro dell'alfiere in g5, riceve la difesa del cavallo in d7 [[f:1]]. Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f6, sotto il tiro dell'alfiere in g5, riceve la difesa del cavallo in d7 [[f:1]]. Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b8d7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 34,1% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d1f3]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 54,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d1e2]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"n","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8d7"} [4] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b8d7"} [6] {"a":"b8d7","b":"f8e7","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":34.146341463414636,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"level":5,"percent":54.23728813559322,"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1f3"} [9] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1e2"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 215: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. a3

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - -0.20: Nbd7 Nb3 Be7 Qf3 Qc7 O-O-O b5 g4 Rb8 h4
  - +0.05: Nc6 Nb3 Be7 Qd2 Ng4 Bxe7 Kxe7 O-O-O Rd8 Nd4
  - +0.18: Be7 Qd2 h6 Bxf6 Bxf6 O-O-O Qxd4 Qxd4 Bxd4 Rxd4
  - +0.23: Bd7 Qd2 Nc6 Bxf6 gxf6 Nb3 Na5 Nxa5 Qxa5 O-O-O
- Fascia: 65 partite; vince il Bianco 44.6%, patta 3.1%, vince il Nero 52.3%
- Mosse più giocate: Nc6 36.9%, Nbd7 35.4%, Be7 20.0%, Qxb2 3.1%, h6 3.1%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il cavallo in d7 difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]]. Il Nero porta in gioco il cavallo: da d7 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in d7 difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]]. Il Nero porta in gioco il cavallo: da d7 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8c6]], resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:b8d7]] compare nel 35,4% delle partite tra giocatori da 2200 in su [[f:7]]. L'analisi risponde con [[l:Q:g5h4]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"n","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8d7"} [4] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b8d7"} [6] {"a":"b8d7","b":"b8c6","distacco":"piccolo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":35.38461538461539,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"b8d7"} [8] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"g5h4"}

## Posizione 216: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4

- FEN: `rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.21: g5 h3 Ne5 Bg3 Bg7 Nf5 Bxf5 exf5 Nbd7 Be2
  - +0.60: Nc6 Be2 Nf6 Bxf6 gxf6 Qd3 h5 f4 e6 O-O-O
  - +0.74: Nf6 Bxf6 gxf6 Qh5 Nc6 O-O-O Nxd4 Rxd4 Qb6 Rd2
  - +0.76: Ne5 f4 Ng6 Bg3 Nxf4 Bxf4 e5 Bg3 exd4 Qxd4
  - +1.09: Rg8 Bc4 g5 Bg3 Ne5 Bb3 Qa5 Qe2 Nbc6 Nxc6
- Fascia: 243 partite; vince il Bianco 49.8%, patta 11.9%, vince il Nero 38.3%
- Mosse più giocate: g5 98.4%, Nc6 0.8%, Qb6 0.4%, Ne5 0.4%
- La tua mossa: **g5** (regola: migliore)
  - Base (mossa): Il pedone in g5 attacca l'alfiere in h4, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in g5 attacca l'alfiere in h4, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8c6]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g7g5]] compare nel 98,4% delle partite [[f:5]]. Aspettati [[l:Q:h4g3]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 98,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"h4","con":"p","da":"g5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"g7g5"} [2] {"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"g7g5"} [4] {"a":"g7g5","b":"b8c6","distacco":"piccolo","pos":"rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":98.35390946502058,"pos":"rnbqkb1r/1p2ppp1/p2p3p/8/3NP1nB/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g5"} [6] {"level":5,"percent":98.74476987447699,"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"h4g3"} [7] {"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"h4g3"}

## Posizione 217: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. Be3 Be7 8. O-O

- FEN: `rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - +0.18: Qc7 f4 Nc6 Qe1 Nxd4 Bxd4 O-O Kh1 b5 Qg3
  - +0.22: Nc6 f4 O-O Kh1 Qc7 a4 Nxd4 Bxd4 e5 Bg1
  - +0.23: O-O a4 Nc6 f4 Qc7 Qe1 Nxd4 Bxd4 e5 Be3
- Fascia: 359 partite; vince il Bianco 42.3%, patta 13.6%, vince il Nero 44.0%
- Mosse più giocate: O-O 67.7%, Qc7 14.2%, b5 9.2%, Nbd7 3.6%, Nc6 2.5%
- La tua mossa: **Qc7** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:2]][[f:3]]. Tra giocatori da 2200 in su [[l:P:d8c7]] si vede nel 14,2% delle partite [[f:4]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f2f4]], compare nel 58,5% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnb1k2r/1pq1bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"migliore","uci":"d8c7"} [3] {"a":"d8c7","b":"b8c6","distacco":"minimo","pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":14.206128133704734,"pos":"rnbqk2r/1p2bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"frequenza","uci":"d8c7"} [5] {"level":5,"percent":58.51063829787234,"pos":"rnb1k2r/1pq1bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w kq -","top":true,"type":"frequenza","uci":"f2f4"} [6] {"pos":"rnb1k2r/1pq1bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w kq -","type":"migliore","uci":"f2f4"}

## Posizione 218: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. O-O Qc7 8. Be3

- FEN: `rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.08: Nbd7 a4 b6 f4 Be7 Kh1 Bb7 Bf3 Rc8 Qe2
  - +0.22: Be7 f4 Nc6 Qe1 O-O Qg3 Nxd4 Bxd4 b5 Kh1
  - +0.23: Nc6 f4 Be7 Qe1 Nxd4 Bxd4 O-O Qg3 b5 Kh1
- Fascia: 102 partite; vince il Bianco 33.3%, patta 9.8%, vince il Nero 56.9%
- Mosse più giocate: b5 47.1%, Be7 29.4%, Nbd7 17.6%, Nc6 3.9%, b6 2.0%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in d7, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f8e7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:b8d7]] si vede nel 17,6% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1b1kb1r/1pqn1ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"migliore","uci":"b8d7"} [5] {"a":"b8d7","b":"f8e7","distacco":"minimo","pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":17.647058823529413,"pos":"rnb1kb1r/1pq2ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -","type":"frequenza","uci":"b8d7"} [7] {"pos":"r1b1kb1r/1pqn1ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w kq -","type":"migliore","uci":"a2a4"}

## Posizione 219: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: h5 Be2 Nbd7 f4 Qc7 h3 Be7 O-O b5 a3
  - +0.27: Be7 Qd2 h5 Nd5 Nxd5 exd5 Bf5 Be2 a5 a4
  - +0.28: Nbd7 g4 h6 Qd2 b5 O-O-O Qc7 Kb1 Nb6 Bxb6
  - +0.30: Nc6 Qe2 Rc8 O-O-O Na5 Qf2 Rxc3 bxc3 Nd7 f4
  - +0.36: h6 Qd2 Nbd7 g4 b5 O-O-O Qc7 h4 Nb6 Bxb6
- Fascia: 2976 partite; vince il Bianco 47.7%, patta 8.5%, vince il Nero 43.7%
- Mosse più giocate: Be7 47.5%, Nbd7 23.4%, h5 21.3%, Nc6 3.1%, d5 2.5%
- La tua mossa: **h5** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f8e7]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h7h5]] si gioca nell'11,4% dei casi [[f:4]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:d1d2]], che compare nel 71,5% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h5"} [3] {"a":"h7h5","b":"f8e7","distacco":"minimo","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":11.393624193393046,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1BP2/PPP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"h7h5"} [5] {"level":4,"percent":71.5312724658519,"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [6] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"f1e2"} [7] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 220: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4 d5 8. exd5

- FEN: `rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.35: Nxd5 Nde2 h5 Nxd5 exd5 Qd3 hxg4 Bd2 Nc6 O-O-O
  - +2.72: Bb4 dxe6 fxe6 Bg2 e5 Nf3 Qxd1+ Kxd1 Nc6 Re1
  - +2.76: Bc5 Bg2 Ba7 Be3 Nxd5 Bxd5 exd5 Qf3 Bxd4 Bxd4
  - +3.00: exd5 Bg2 Be7 Be3 O-O Qd2 Nc6 g5 Ne4 Nxc6
  - +3.26: e5 Nde2 Nbd7 Bg2 h6 O-O Bd6 Ng3 O-O a4
- Fascia: 54 partite; vince il Bianco 42.6%, patta 24.1%, vince il Nero 33.3%
- Mosse più giocate: Nxd5 98.1%, Bc5 1.9%
- La tua mossa: **Nxd5** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f8b4]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:f6d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 98,1% delle partite [[f:6]]. Aspettati [[l:Q:d4e2]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 58,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"f8b4","distacco":"sensibile","pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":98.14814814814815,"pos":"rnbqkb1r/1p3ppp/p3pn2/3P4/3N2P1/2N4P/PPP2P2/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":5,"percent":58.490566037735846,"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4e2"} [8] {"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"migliore","uci":"d4e2"}

## Posizione 221: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4 d5 8. Bg2

- FEN: `rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.08: Nxe4 Nxe4 dxe4 O-O h5 Re1 hxg4 hxg4 Nd7 Rxe4
  - +0.35: dxe4 g5 Nd5 Nxe4 Qc7 O-O Nf4 Bxf4 Qxf4 Re1
  - +0.45: Bb4 O-O Nxe4 Nxe4 dxe4 Bf4 Nd7 Qe2 O-O c3
  - +0.60: e5 exd5 exd4 Qxd4 Nbd7 d6 Qb6 Qxb6 Nxb6 Bf4
  - +1.08: Nc6 exd5 Nxd5 Nxd5 exd5 Be3 Bd6 Qd2 Ne7 O-O-O
- Fascia: 39 partite; vince il Bianco 33.3%, patta 25.6%, vince il Nero 41.0%
- Mosse più giocate: Bb4 51.3%, dxe4 20.5%, Nxe4 17.9%, Bc5 5.1%, Nc6 2.6%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in e4 e l'avversario può riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in e4 e l'avversario può riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d5e4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:f6e4]] si gioca nel 17,9% dei casi [[f:6]]. L'analisi risponde con [[l:Q:c3e4]] [[f:7]], che prende il cavallo in e4 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"rnbqkb1r/1p3ppp/p3p3/3p4/3Nn1P1/2N4P/PPP2PB1/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d5e4","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":17.94871794871795,"pos":"rnbqkb1r/1p3ppp/p3pn2/3p4/3NP1P1/2N4P/PPP2PB1/R1BQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"pos":"rnbqkb1r/1p3ppp/p3p3/3p4/3Nn1P1/2N4P/PPP2PB1/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"} [8] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/1p3ppp/p3p3/3p4/3Nn1P1/2N4P/PPP2PB1/R1BQK2R w KQkq -","type":"effetto","uci":"c3e4"}

## Posizione 222: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5

- FEN: `r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: e6 O-O-O Be7 Rhe1 O-O e5 dxe5 Nxe5 Qc7 Qc4
  - +0.14: Qb6 Bxf6 gxf6 O-O-O Qxd4 Nxd4 e6 Rd3 a6 f4
  - +0.19: Nd7 Be3 Qb6 O-O-O Qxd4 Nxd4 a6 h4 g6 g4
  - +0.46: Qa5 O-O Qc5 Bxf6 gxf6 Qd3 e6 a3 Bg7 b4
  - +0.68: h5 Bxf6 gxf6 Qd3 e6 O-O-O Qb6 Qe2 O-O-O Rd3
- Fascia: 709 partite; vince il Bianco 51.2%, patta 10.4%, vince il Nero 38.4%
- Mosse più giocate: e6 62.6%, e5 14.4%, Qa5 6.9%, h6 4.5%, Qb6 4.2%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8b6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 33,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1c1]], compare nell'82,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"d8b6","distacco":"minimo","pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":33.05374339857099,"pos":"r2qkb1r/pp2pppp/2bp1n2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":82.22996515679442,"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","top":true,"type":"frequenza","uci":"e1c1"} [7] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","type":"migliore","uci":"e1c1"}

## Posizione 223: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2 e6 7. c3 Be7 8. d4

- FEN: `r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: O-O e5 Ne8 Bf4 Qb6 Be3 Qc7 Bf4
  - +0.17: Qc7 e5 dxe5 dxe5 Nd5 c4 Nb4 Nc3 O-O h4
  - +0.18: a6 e5 dxe5 dxe5 Nd5 c4 Nb4 Nc3 Nc6 Re1
  - +0.32: cxd4 cxd4 O-O Nc3 Nb6 Rd1 Rc8 Rd3 Qd7 a4
  - +0.36: Qc8 e5 dxe5 dxe5 Nd5 Bg5 h6 Bxe7 Nxe7 a4
- Fascia: 63 partite; vince il Bianco 34.9%, patta 7.9%, vince il Nero 57.1%
- Mosse più giocate: O-O 71.4%, cxd4 28.6%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d8c7]], resta poco indietro [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 71,4% delle partite [[f:5]]. L'analisi risponde con [[l:Q:e4e5]] [[f:6]], che attacca il cavallo in f6 [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r2q1rk1/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d8c7","distacco":"piccolo","pos":"r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":71.42857142857143,"pos":"r2qk2r/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"pos":"r2q1rk1/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 w - -","type":"migliore","uci":"e4e5"} [7] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r2q1rk1/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 w - -","type":"effetto","uci":"e4e5"}

## Posizione 224: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6 7. Bc4 Nb6 8. Bb5

- FEN: `r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - 0.00: dxe5 Nxe5 Bd7 Bxc6 Bxc6 Nxc6 bxc6 Be3 g6 Nc3
  - 0.00: Bd7 Nc3 dxe5 dxe5 g6 Qe2 Bg7 O-O O-O Bf4
  - +0.23: e6 O-O dxe5 Bxc6+ bxc6 Nxe5 Bd6 Bf4 O-O Nc3
  - +0.30: g6 d5 a6 Bxc6+ bxc6 dxc6 Bg7 exd6 Qxd6 Qxd6
  - +0.35: a6 Bxc6+ bxc6 O-O Bf5 Bd2 a5 Qc1 Qd7 exd6
- Fascia: 1183 partite; vince il Bianco 44.7%, patta 13.7%, vince il Nero 41.6%
- Mosse più giocate: dxe5 57.1%, Bd7 19.9%, a6 9.3%, d5 8.0%, e6 2.7%
- La tua mossa: **dxe5** (regola: migliore)
  - Base (mossa): Il Nero prende in e5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone sfida il pedone avversario in d4, al centro [[f:1]][[f:2]]. La casa d6 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in e5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone sfida il pedone avversario in d4, al centro [[f:1]][[f:2]]. La casa d6 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c8d7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d6e5]] compare nel 57,1% delle partite [[f:7]]. Aspettati [[l:Q:f3e5]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 97,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d6e5"} [2] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d6e5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d6e5"} [4] {"pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d6e5"} [6] {"a":"d6e5","b":"c8d7","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":57.14285714285714,"pos":"r1bqkb1r/pp2pppp/1nnp4/1B2P3/3P4/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"level":5,"percent":97.33333333333334,"pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 225: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3 c4 7. Bc2 d6 8. exd6

- FEN: `r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-cloud-eval`:
  - +0.16: Qxd6 O-O Bg4 Re1 Ne5 Rxe5 Bxf3 Qe1 Bc6 Na3
  - +0.19: g6 O-O Qxd6 b3 Bg7 Na3 cxb3 axb3 O-O d4
  - +0.39: Bg4 h3 Bh5 Qe2 Qxd6 Na3 Bg6 b3 Bxc2 Nxc2
  - +0.55: e5 a4 Bxd6 a5 Nd5 d3 cxd3 Qxd3 Nde7 Nbd2
  - +0.66: a6 O-O Qxd6 Na3 g6 Qe2 Be6 b3 cxb3 axb3
- Fascia: 379 partite; vince il Bianco 46.4%, patta 7.4%, vince il Nero 46.2%
- Mosse più giocate: Qxd6 88.1%, e5 6.3%, exd6 3.7%, e6 1.6%, Bg4 0.3%
- La tua mossa: **Qxd6** (regola: migliore)
  - Base (mossa): Il Nero prende in d6 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, d5 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d6 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, d5 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g7g6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d8d6]] compare nell'88,1% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e1g1]], compare nell'84,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8d6"} [2] {"kind":"controlla-centro","params":{"case":"d4 d5 e5","da":"d6","pezzo":"q"},"pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8d6"} [3] {"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d8d6"} [5] {"a":"d8d6","b":"g7g6","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":88.12664907651715,"pos":"r1bqkb1r/pp2pppp/1nnP4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d8d6"} [7] {"level":5,"percent":84.0909090909091,"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 226: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O Nge7 8. Bg5

- FEN: `r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - -0.22: O-O Rc1 h6 Bh4 Qb6 Na4 Qa5 a3 b5 axb4
  - -0.18: h6 Bh4 O-O Rc1 Qb6 Bb3 Bxc3 Rxc3 d5 exd5
  - -0.12: Bxc3 bxc3 b6 Qd6 Na5 Bb5 Nb7 Qg3 f6 Be3
  - -0.09: f6 Bd2 O-O a3 Bd6 Rc1 Bb8 Re1 Qe8 Nd5
  - -0.04: Na5 Be2 Bxc3 bxc3 O-O Qd6 f6 Be3 b6 Nd4
- Fascia: 182 partite; vince il Bianco 41.2%, patta 8.8%, vince il Nero 50.0%
- Mosse più giocate: O-O 36.8%, h6 22.0%, f6 19.2%, Bxc3 14.8%, Qa5 4.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 36,8% delle partite [[f:5]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:d1e2]]: la trovi nel 31,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a1c1]] [[f:7]], che difende il cavallo in c3 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 w - -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":36.81318681318682,"pos":"r1bqk2r/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":31.428571428571427,"pos":"r1bq1rk1/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"d1e2"} [7] {"pos":"r1bq1rk1/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 w - -","type":"migliore","uci":"a1c1"} [8] {"kind":"difende","params":{"attaccante":"b4","casa":"c3","chi":"b","con":"r","da":"c1","pezzo":"n","stato":"attaccato"},"pos":"r1bq1rk1/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 w - -","type":"effetto","uci":"a1c1"}

## Posizione 227: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O Nge7 8. Qe2

- FEN: `r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - -0.19: O-O Rd1 Ng6 Bg5 Be7 Bxe7 Qxe7 Nb5 a6 Nd6
  - -0.15: Ng6 Rd1 Be7 Be3 O-O Rac1 b6 a3 Bb7 Rd2
  - -0.07: d6 Rd1 O-O a3 Bxc3 bxc3 Qc7 a4 Rd8 Nd4
  - 0.00: a6 a3 Bxc3 bxc3 O-O Rd1 Qa5 Bd3 d5 a4
  - 0.00: h6 Bf4 O-O Rfd1 a6 a3 Bxc3 bxc3 d5 Bd3
- Fascia: 151 partite; vince il Bianco 50.3%, patta 9.9%, vince il Nero 39.7%
- Mosse più giocate: O-O 66.2%, Bxc3 19.9%, Ng6 10.6%, a6 2.0%, d5 0.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7g6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 66,2% delle partite [[f:5]]. Aspettati [[l:Q:f1d1]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 63,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"e7g6","distacco":"minimo","pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":66.22516556291392,"pos":"r1bqk2r/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":63.725490196078425,"pos":"r1bq1rk1/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 w - -","top":true,"type":"frequenza","uci":"f1d1"} [7] {"pos":"r1bq1rk1/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 w - -","type":"migliore","uci":"f1d1"}

## Posizione 228: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.05: Rb1 Qa3 f5 Be7 fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7
  - 0.00: Nb3 Qa3 Bxf6 gxf6 Be2 Bd7 O-O Nc6 Qe3 Bg7
  - -0.37: Rd1 Nbd7 Be2 Be7 O-O h6 Bh4 O-O Kh1 Bd8
- Fascia: 396 partite; vince il Bianco 46.0%, patta 8.6%, vince il Nero 45.5%
- Mosse più giocate: Rb1 90.9%, Nb3 8.8%, Rd1 0.3%
- Avversario: **Rb1** (90.9%, 360 partite, solida)
  - Base (mossa): La torre si toglie dall'attacco della donna in b2: in b1 è al sicuro, e da lì attacca la donna in b2, che vale più della torre [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: La torre si toglie dall'attacco della donna in b2: in b1 è al sicuro, e da lì attacca la donna in b2, che vale più della torre [[f:1]][[f:2]]. Da b1 la torre controlla una colonna senza pedoni del Bianco [[f:3]]. Spostando la torre, il Bianco rinuncia all'arrocco dalla parte della donna [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4b3]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a1b1]] compare nel 90,2% delle partite [[f:8]]. Aspettati [[l:Q:b2a3]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 99,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b1","attaccante":"b2","con":"q","da":"a1","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [2] {"kind":"attacca","params":{"casa":"b2","con":"r","da":"b1","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [3] {"kind":"colonna","params":{"casa":"b1","colonna":"b","tipo":"semiaperta"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [4] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [5] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"a1b1"} [7] {"a":"a1b1","b":"d4b3","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":90.22801302931596,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"a1b1"} [9] {"level":4,"percent":99.63898916967509,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b2a3"} [10] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"b2a3"}

## Posizione 229: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Nb3 Nbd7

- FEN: `r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.04: Qe2 Qc7 g4 Be7 f5 h6 Bd2 b5 a3 Ne5
  - +0.01: Qd2 Qc7 O-O-O b5 a3 Be7 Kb1 Bb7 Bd3 O-O
  - 0.00: a3 h6 Bxf6 Nxf6 Qf3 Bd7 O-O-O Rc8 Kb1 Be7
  - -0.13: Qf3 Be7 O-O-O Qc7 a3 b5 g4 Rb8 h4 b4
  - -0.18: Bxf6 Nxf6 Qf3 g6 O-O-O Bd7 Kb1 Bg7 e5 dxe5
- Fascia: 59 partite; vince il Bianco 44.1%, patta 8.5%, vince il Nero 47.5%
- Mosse più giocate: Qf3 54.2%, Qd2 23.7%, Bd3 10.2%, Be2 6.8%, Qe2 3.4%
- Avversario: **Qf3** (54.2%, 32 partite, solida)
  - Base (mossa): La donna in f3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in f3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d1e2]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d1f3]] compare nel 54,2% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b6c7]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1f3"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1f3"} [3] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1e2"} [5] {"a":"d1e2","b":"d1f3","distacco":"piccolo","pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":54.23728813559322,"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1f3"} [7] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R b KQkq -","type":"migliore","uci":"b6c7"}

## Posizione 230: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. a3 Nbd7

- FEN: `r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/3NPP2/P1N5/1PP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - 0.00: Bh4 e5 fxe5 dxe5 Nb3 Nc5 Bxf6 Qxf6 Bc4 Nxe4
  - -0.04: f5 h6 Bc1 Ne5 Be3 Bd7 Qd2 Rc8 O-O-O Qa5
  - -0.12: Bc4 Be7 Qd2 Nc5 Bxf6 Bxf6 O-O-O Bd7 Rhf1 O-O-O
  - -0.13: Nb3 Be7 Qf3 Qc7 Qh3 b5 Bd3 h6 O-O Bb7
  - -0.14: Bxf6 Nxf6 Qd2 e5 Nb3 Be7 O-O-O O-O Kb1 a5
- Fascia: 27 partite; vince il Bianco 40.7%, patta 0.0%, vince il Nero 59.3%
- Mosse più giocate: Be2 22.2%, Bh4 18.5%, Nb3 14.8%, Bc4 14.8%, Qd2 11.1%
- Fine della linea: dati-insufficienti

## Posizione 231: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5

- FEN: `rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.29: Bg3 Bg7 h3 Nf6 Bc4 b5 Bb3 b4 Nd5 Nxe4
  - +0.24: h3 Ne5 Bg3 Bg7 h4 g4 Be2 Nbc6 Nb3 Na5
  - 0.00: Be2 Bg7 h3 Nc6 Nxc6 bxc6 Bxg4 gxh4 O-O Rg8
  - -0.53: Nf5 Nf6 Bg3 Nxe4 Nxe4 Bxf5 Bd3 Nc6 O-O Be6
  - -0.69: f3 gxh4 fxg4 Bg7 Be2 Qa5 Qd2 Nc6 Nb3 Bxc3
- Fascia: 239 partite; vince il Bianco 49.4%, patta 12.1%, vince il Nero 38.5%
- Mosse più giocate: Bg3 98.7%, h3 1.3%
- Avversario: **Bg3** (98.7%, 236 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in g5: in g3 è al sicuro, e da lì difende il pedone in h2, che il cavallo in g4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in g5: in g3 è al sicuro, e da lì difende il pedone in h2, che il cavallo in g4 attacca [[f:1]][[f:2]]. Da g3 l'alfiere controlla la casa e5 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:h4g3]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 98,7% delle partite [[f:7]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 98,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"g5","con":"p","da":"h4","pezzo":"b"},"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"h4g3"} [2] {"kind":"difende","params":{"attaccante":"g4","casa":"h2","chi":"n","con":"b","da":"g3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"h4g3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"g3","pezzo":"b"},"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"h4g3"} [4] {"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"h4g3"} [6] {"a":"h4g3","b":"h2h3","distacco":"minimo","pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":98.74476987447699,"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1nB/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"h4g3"} [8] {"level":5,"percent":98.30508474576271,"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 232: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. Be3 Be7 8. O-O Qc7

- FEN: `rnb1k2r/1pq1bppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w kq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.29: f4 Nc6 Qe1 O-O a4 Bd7 Qg3 Rac8 Rad1 d5
  - +0.19: a4 b6 f4 Nbd7 f5 e5 Nb3 Bb7 Nd5 Bxd5
  - +0.14: Qd2 Nbd7 a4 b6 f3 Bb7 Rad1 Rc8 Qe1 Ne5
- Fascia: 94 partite; vince il Bianco 34.0%, patta 10.6%, vince il Nero 55.3%
- Mosse più giocate: f4 58.5%, Qd2 16.0%, a4 6.4%, Rc1 4.3%, Kh1 4.3%
- Fine della linea: copertura

## Posizione 233: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be2 e6 7. O-O Qc7 8. Be3 Nbd7

- FEN: `r1b1kb1r/1pqn1ppp/p2ppn2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w kq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.30: a4 Be7 a5 O-O Nb3 b5 axb6 Nxb6 Qd3 Rb8
  - +0.12: f3 Be7 a4 b6 Qe1 Bb7 Rd1 Rc8 Qf2 Nc5
  - +0.11: Qe1 Be7 a4 b6 f3 Bb7 Rd1 Rc8 Qf2 Ne5
  - +0.02: Qd2 b6 a4 Be7 f3 Bb7 Rfd1 O-O Qe1 Rfd8
  - 0.00: Re1 Be7 a4 b6 f4 Bb7 Bf2 O-O Bf3 Rad8
- Fascia: 28 partite; vince il Bianco 35.7%, patta 3.6%, vince il Nero 60.7%
- Mosse più giocate: f4 46.4%, a4 17.9%, Kh1 14.3%, Qd2 10.7%, Nb3 7.1%
- Fine della linea: dati-insufficienti

## Posizione 234: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5

- FEN: `rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.19: Be2 Nc6 Qd2 d5 exd5 Nxd5 Nxd5 Qxd5 Qxd5 Bxd5
  - +0.19: a4 Nbd7 Be2 Be7 Qd2 O-O Nd5 Bxd5 exd5 Rb8
  - +0.10: Nd5 Bxd5 exd5 g6 Qd2 Nbd7 O-O-O Nb6 Kb1 Nfxd5
  - +0.08: Qd2 Nbd7 O-O-O Rc8 Kb1 Be7 Bd3 b5 f4 Qc7
  - 0.00: a3 Be7 Qd2 Nbd7 O-O-O Rc8 Kb1 O-O h3 h4
- Fascia: 703 partite; vince il Bianco 46.1%, patta 8.1%, vince il Nero 45.8%
- Mosse più giocate: Qd2 69.0%, Nd5 19.3%, Be2 7.1%, h4 2.0%, Bd3 1.0%
- Avversario: **Qd2** (69.0%, 485 partite, solida)
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. La donna in d2 difende l'alfiere in e3, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. La donna in d2 difende l'alfiere in e3, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:f1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d1d2]] compare nel 69% delle partite [[f:6]]. Aspettati [[l:Q:b8d7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'83,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e3","chi":"","con":"q","da":"d2","pezzo":"b","stato":"scoperto"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [3] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"d1d2","distacco":"minimo","pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":68.9900426742532,"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [7] {"level":5,"percent":83.46938775510205,"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b8d7"}
- Avversario: **Nd5** (19.3%, 136 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in d5 occupa il centro e difende l'alfiere in e3, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa il cavallo in d5 occupa il centro e difende l'alfiere in e3, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:f1e2]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:c3d5]] si vede nel 19,3% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:e6d5]], compare nell'83,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"c3d5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e3","chi":"","con":"n","da":"d5","pezzo":"b","stato":"scoperto"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"c3d5"} [3] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"c3d5","distacco":"minimo","pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":19.34566145092461,"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPP3PP/R2QKB1R w KQkq -","type":"frequenza","uci":"c3d5"} [7] {"level":5,"percent":83.08823529411765,"pos":"rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 235: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4 d5 8. exd5 Nxd5

- FEN: `rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.23: Nde2 h5 Nxd5 exd5 gxh5 Nc6 Be3 Rxh5 Qd2 Be6
  - +0.04: Bd2 b5 Bg2 Bb7 Nxd5 Bxd5 Bxd5 Qxd5 Qf3 Qxf3
  - 0.00: Ne4 Be7 Bg2 Qc7 O-O O-O Qd3 Rd8 Qg3 e5
  - 0.00: Bg2 Nxc3 bxc3 Qc7 O-O Bd6 Qd3 O-O Rd1 Be7
  - 0.00: Qd2 Nb4 a3 Qxd4 axb4 Qxd2+ Bxd2 Bxb4 Bg2 Nc6
- Fascia: 53 partite; vince il Bianco 41.5%, patta 24.5%, vince il Nero 34.0%
- Mosse più giocate: Nde2 58.5%, Bg2 24.5%, Nxd5 5.7%, Ne4 5.7%, Bd2 3.8%
- Avversario: **Nde2** (58.5%, 31 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in e2 difende il cavallo in c3, che il cavallo in d5 attacca, e controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa il cavallo in e2 difende il cavallo in c3, che il cavallo in d5 attacca, e controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c1d2]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d4e2]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 58,5% delle partite [[f:6]]. L'analisi risponde con [[l:Q:h7h5]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"c3","chi":"n","con":"n","da":"e2","pezzo":"n","stato":"attaccato"},"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"effetto","uci":"d4e2"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e2","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"effetto","uci":"d4e2"} [3] {"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/6P1/2N4P/PPP1NP2/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","type":"migliore","uci":"d4e2"} [5] {"a":"d4e2","b":"c1d2","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":58.490566037735846,"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/3N2P1/2N4P/PPP2P2/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4e2"} [7] {"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/6P1/2N4P/PPP1NP2/R1BQKB1R b KQkq -","type":"migliore","uci":"h7h5"}

## Posizione 236: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4 d5 8. Bg2 Nxe4

- FEN: `rnbqkb1r/1p3ppp/p3p3/3p4/3Nn1P1/2N4P/PPP2PB1/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.15: Nxe4 dxe4 O-O h5 Re1 hxg4 hxg4 Nd7 Rxe4 Nf6
  - -0.51: Bxe4 dxe4 Bf4 f6 Nde2 Qxd1+ Rxd1 Bd7 Nxe4 Bc6
  - -0.86: O-O Nxc3 bxc3 Be7 c4 dxc4 Rb1 O-O Bf4 Bc5
  - -1.04: Rb1 Nxc3 bxc3 Qc7 O-O Be7 f4 O-O f5 Nc6
  - -1.07: Qd3 Nxc3 Qxc3 e5 Ne2 Nc6 O-O Be6 f4 f6
- Fascia: 7 partite; vince il Bianco 28.6%, patta 28.6%, vince il Nero 42.9%
- Mosse più giocate: Nxe4 100.0%
- Fine della linea: dati-insufficienti

## Posizione 237: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6

- FEN: `r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: O-O-O Be7 Qd3 Qa5 Bh4 O-O Nd4 Rfe8 Kb1 Qb6
  - 0.00: Qd3 Be7 O-O-O Qa5 Bh4 O-O Nd4 Rfe8 Kb1 Qb6
  - 0.00: Bxf6 Qxf6 Qe3 Be7 O-O-O O-O Kb1 Bd8 Rxd6 Bb6
  - 0.00: Qe3 Be7 O-O-O Qa5 Bxf6 Bxf6 Rxd6 Bxc3 Qxc3 Qxc3
  - -0.09: h4 Be7 O-O-O h6 Bxf6 Bxf6 Qe3 Qa5 Nd4 Rc8
- Fascia: 496 partite; vince il Bianco 47.4%, patta 12.1%, vince il Nero 40.5%
- Mosse più giocate: O-O-O 92.9%, O-O 3.0%, Bxf6 2.2%, Qd3 1.2%, Rd1 0.6%
- Avversario: **O-O-O** (92.9%, 461 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per c1 e la torre gli si mette accanto, in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con l'arrocco il re lascia il centro per c1 e la torre gli si mette accanto, in d1 [[f:1]]. Le torri di Bianco si proteggono a vicenda, senza pezzi in mezzo [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d4d3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e1c1]] compare nel 92,9% delle partite [[f:6]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 94,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","type":"effetto","uci":"e1c1"} [2] {"kind":"collega-torri","params":{},"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","type":"effetto","uci":"e1c1"} [3] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","type":"migliore","uci":"e1c1"} [5] {"a":"e1c1","b":"d4d3","distacco":"minimo","pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":92.94354838709677,"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/R3K2R w KQkq -","top":true,"type":"frequenza","uci":"e1c1"} [7] {"level":5,"percent":94.79392624728851,"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","type":"migliore","uci":"f8e7"}

## Posizione 238: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7 5. O-O Ngf6 6. Qe2 e6 7. c3 Be7 8. d4 O-O

- FEN: `r2q1rk1/pp1nbppp/3ppn2/2p5/3PP3/2P2N2/PP2QPPP/RNB2RK1 w - -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.13: e5 Ne8 Bf4 Qb6 Rd1 cxd4 cxd4 Nc7 Nc3 Rfd8
  - 0.00: Rd1 Qc7 e5 dxe5 dxe5 Nd5 a4 Rfd8 Na3 a6
  - 0.00: a3 d5 e5 Ne4 Rd1 Qb6 a4 Rac8 a5 Qc7
  - 0.00: Re1 Rc8 e5 Ne8 h3 cxd4 cxd4 dxe5 dxe5 Nc7
  - -0.03: h3 d5 exd5 exd5 Bf4 c4 a4 Re8 Qc2 a6
- Fascia: 45 partite; vince il Bianco 28.9%, patta 6.7%, vince il Nero 64.4%
- Mosse più giocate: e5 33.3%, Rd1 33.3%, Bf4 13.3%, Bg5 6.7%, Nbd2 4.4%
- Fine della linea: dati-insufficienti

## Posizione 239: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6 7. Bc4 Nb6 8. Bb5 dxe5

- FEN: `r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: Nxe5 Bd7 Bxc6 Bxc6 O-O g6 Nxc6 bxc6 Be3 Bg7
  - -0.09: Bxc6+ bxc6 Nxe5 Ba6 Nc3 e6 Qf3 Qc7 Qxc6+ Qxc6
  - -0.20: Nc3 exd4 Nxd4 Bd7 Be3 e5 Nf3 Bb4 O-O Bxc3
  - -0.29: O-O exd4 Nxd4 Bd7 Nc3 Nxd4 Qxd4 Bxb5 Qxd8+ Rxd8
  - -0.34: Be3 Bg4 Nc3 exd4 Qxd4 Bxf3 Qxd8+ Kxd8 gxf3 e6
- Fascia: 675 partite; vince il Bianco 41.2%, patta 16.1%, vince il Nero 42.7%
- Mosse più giocate: Nxe5 97.3%, Bxc6+ 1.6%, d5 0.6%, dxe5 0.3%, O-O 0.1%
- Avversario: **Nxe5** (97.3%, 657 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in e5 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in e5 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b5c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f3e5]] compare nel 97,3% delle partite [[f:6]]. Aspettati [[l:Q:c8d7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 97,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"b5c6","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":97.33333333333334,"pos":"r1bqkb1r/pp2pppp/1nn5/1B2p3/3P4/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [7] {"level":5,"percent":97.56468797564688,"pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [8] {"pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"}

## Posizione 240: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3 c4 7. Bc2 d6 8. exd6 Qxd6

- FEN: `r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.23: O-O Bg4 Re1 e6 b3 Be7 Na3 cxb3 axb3 Nd5
  - +0.15: Na3 Ne5 Nxe5 Qxe5+ Qe2 Qxe2+ Kxe2 e5 b3 Bxa3
  - -0.11: b3 Qe6+ Kf1 g6 Na3 cxb3 Bxb3 Qf5 h4 Bg7
  - -0.15: Qe2 Qe6 Na3 Qxe2+ Kxe2 e5 b3 Be6 Be4 Bxa3
  - -0.20: d4 cxd3 Bxd3 Bg4 Qe2 O-O-O Bc2 e6 Be3 Qc7
- Fascia: 352 partite; vince il Bianco 45.2%, patta 7.4%, vince il Nero 47.4%
- Mosse più giocate: O-O 84.1%, d4 7.7%, Na3 2.6%, h3 2.0%, Qe2 1.4%
- Avversario: **O-O** (84.1%, 296 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1a3]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e1g1]] compare nell'84,1% delle partite [[f:5]]. Aspettati [[l:Q:c8g4]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nell'80,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1a3","distacco":"minimo","pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":84.0909090909091,"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":80.65395095367847,"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [7] {"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c8g4"}

## Posizione 241: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O Nge7 8. Bg5 O-O

- FEN: `r1bq1rk1/pp1pnppp/2n1p3/6B1/1bB1P3/2N2N2/PP3PPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.44: Rc1 h6 Bh4 Bxc3 Rxc3 d5 exd5 exd5 Bb3 Be6
  - -0.48: Qc2 h6 Bh4 Qa5 Rfd1 Bxc3 Qxc3 Qxc3 bxc3 d5
  - -0.50: Qd3 Na5 Rad1 Bxc3 Qxc3 Nxc4 Qxc4 f6 Bd2 a5
  - -0.54: Qb3 h6 Bh4 Qb6 Na4 Qa5 a3 Bd6 Rfd1 Bf4
  - -0.63: Bh4 f6 Rc1 Bxc3 Rxc3 d5 exd5 exd5 Rd3 Be6
- Fascia: 70 partite; vince il Bianco 42.9%, patta 5.7%, vince il Nero 51.4%
- Mosse più giocate: Qe2 31.4%, Rc1 21.4%, Nb5 14.3%, e5 11.4%, Qc2 10.0%
- Fine della linea: copertura

## Posizione 242: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Bb4 7. O-O Nge7 8. Qe2 O-O

- FEN: `r1bq1rk1/pp1pnppp/2n1p3/8/1bB1P3/2N2N2/PP2QPPP/R1B2RK1 w - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.21: Rd1 d6 Be3 Bxc3 bxc3 Qc7 Bb3 Na5 Qd2 b6
  - -0.42: Be3 f5 Rad1 Qe8 exf5 Nxf5 a3 Nxe3 fxe3 Be7
  - -0.43: a3 Bxc3 bxc3 Qc7 Rd1 h6 Nd4 d5 Bd3 Bd7
  - -0.49: Bf4 Ng6 Bg3 Bxc3 bxc3 e5 Bb3 d6 Rfd1 Qf6
  - -0.54: h3 Ng6 Rd1 h6 Be3 Bxc3 bxc3 b6 Bb5 Bb7
- Fascia: 102 partite; vince il Bianco 51.0%, patta 9.8%, vince il Nero 39.2%
- Mosse più giocate: Rd1 63.7%, Bg5 15.7%, e5 13.7%, Bf4 3.9%, a3 1.0%
- Fine della linea: copertura

## Posizione 243: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 O-O
  - +1.99: Nxe4 Rxb2 Nxd2 Kxd2 d5 Bh4 Bd6 Bg3 b5 Bd3
  - +4.17: Qxb1+ Nxb1 Nxe4 Qa5 Nxg5 Qc7 Nd7 fxg5 d5 h4
  - +6.25: Qxc3 Qxc3 Nbd7 Bxf6 gxf6 Bxa6 Be7 Bb5 Bd8 O-O
  - +6.72: Qxa2 Nxa2 Be7 Nc3 Nbd7 g3 O-O Bg2 a5 Rb5
- Fascia: 360 partite; vince il Bianco 45.3%, patta 8.6%, vince il Nero 46.1%
- Mosse più giocate: Qa3 100.0%
- La tua mossa: **Qa3** (regola: identita)
  - Base (mossa): Così la donna si toglie dall'attacco della torre in b1 e in a3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Così la donna si toglie dall'attacco della torre in b1 e in a3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6e4]], che resta più indietro [[f:4]][[f:5]]. [[l:P:b2a3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,6% delle partite [[f:6]]. Aspettati [[l:Q:f4f5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 30,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a3","attaccante":"b1","con":"r","da":"b2","pezzo":"q"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"b2a3"} [2] {"openingId":"8e140f7b1c","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"nome"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"b2a3"} [5] {"a":"b2a3","b":"f6e4","distacco":"sensibile","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":99.63898916967509,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b2a3"} [7] {"level":4,"percent":30.852994555353902,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4f5"} [8] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4f5"}

## Posizione 244: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Nb3 Nbd7 9. Qf3

- FEN: `r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.07: Qc7 O-O-O b5 Bd3 b4 Ne2 Be7 Kb1 a5 Nbd4
  - +0.09: Be7 O-O-O Qc7 Kb1 b5 Bd3 b4 Ne2 a5 Nbd4
  - +0.26: h6 Bxf6 Nxf6 O-O-O Be7 Kb1 Qc7 Bd3 b5 g4
  - +0.57: Qa7 a4 Be7 O-O-O h6 Bh4 e5 Bf2 Qb8 a5
  - +0.73: Qc6 O-O-O Qc7 g4 b5 a3 Be7 Bh4 h6 Kb1
- Fascia: 32 partite; vince il Bianco 40.6%, patta 15.6%, vince il Nero 43.8%
- Mosse più giocate: Qc7 59.4%, Be7 31.3%, h6 9.4%
- La tua mossa: **Qc7** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f8e7]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Tra giocatori da 2200 in su [[l:P:b6c7]] si vede nel 59,4% delle partite [[f:4]]. Per l'analisi la risposta è [[l:Q:f1d3]] [[f:5]], che porta in gioco l'alfiere [[f:6]].
  - Fatti: [1] {"pos":"r1b1kb1r/1pqn1ppp/p2ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R b KQkq -","type":"migliore","uci":"b6c7"} [3] {"a":"b6c7","b":"f8e7","distacco":"minimo","pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":59.375,"pos":"r1b1kb1r/1p1n1ppp/pq1ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R b KQkq -","type":"frequenza","uci":"b6c7"} [5] {"pos":"r1b1kb1r/1pqn1ppp/p2ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1b1kb1r/1pqn1ppp/p2ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R w KQkq -","type":"effetto","uci":"f1d3"}

## Posizione 245: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3

- FEN: `rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.16: Bg7 h3 Ne5 Nf5 Bxf5 exf5 Nbc6 Nd5 e6 fxe6
  - +0.74: Nf6 h4 g4 Bc4 Bg7 O-O O-O Nd5 e5 Nxf6+
  - +0.91: Ne5 Qd2 Nbc6 Nxc6 bxc6 Bxe5 dxe5 Bd3 e6 Nd1
  - +0.93: Nc6 Nxc6 bxc6 h3 Ne5 Bxe5 dxe5 Qf3 Be6 a3
  - +1.06: h5 h4 gxh4 Bxh4 Be6 Nxe6 fxe6 Bc4 Qc8 Bb3
- Fascia: 236 partite; vince il Bianco 48.7%, patta 12.3%, vince il Nero 39.0%
- Mosse più giocate: Bg7 98.3%, h5 1.3%, Nc6 0.4%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:g4f6]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8g7]] compare nel 98,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f1e2]], la risposta più giocata del Bianco tra giocatori da 2200 in su: compare nel 32,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:9]], che attacca il cavallo in g4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8g7"} [6] {"a":"f8g7","b":"g4f6","distacco":"sensibile","pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":98.30508474576271,"pos":"rnbqkb1r/1p2pp2/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"level":5,"percent":32.758620689655174,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [9] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"h2h3"} [10] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"h2h3"}

## Posizione 246: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Qd2

- FEN: `rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.19: Nbd7 Nd5 Nxd5 exd5 Bf5 Na5 Be7 Be2 Bh4+ g3
  - +0.20: Be7 Be2 Nbd7 Nd5 Bxd5 exd5 Qc7 c4 a5 a4
  - +0.50: Qc7 Nd5 Bxd5 exd5 g6 O-O-O Nbd7 Kb1 Bg7 Rg1
  - +0.62: Qc8 O-O-O Be7 Kb1 Nbd7 Nd5 Nxd5 exd5 Bf5 Bd3
  - +0.72: b6 Be2 Nbd7 a4 Be7 Nc1 Nc5 Nd5 Bxd5 exd5
- Fascia: 490 partite; vince il Bianco 46.1%, patta 9.4%, vince il Nero 44.5%
- Mosse più giocate: Nbd7 83.5%, Be7 15.1%, b5 0.4%, Qc7 0.4%, Nc6 0.2%
- La tua mossa: **Nbd7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in d7 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero sviluppa il cavallo in d7 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f8e7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8d7]] compare nell'83,5% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:e1c1]], che compare nel 64,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c3d5]] [[f:7]], che occupa la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b8d7"} [4] {"a":"b8d7","b":"f8e7","distacco":"minimo","pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":83.46938775510205,"pos":"rn1qkb1r/1p3pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [6] {"level":5,"percent":64.65201465201466,"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"e1c1"} [7] {"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"c3d5"} [8] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"c3d5"}

## Posizione 247: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Nd5

- FEN: `rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.18: Bxd5 exd5 Nbd7 Qd2 g6 O-O-O Nb6 Qa5 Bh6 Bxh6
  - +0.38: Nxd5 exd5 Bf5 Bd3 Bxd3 Qxd3 Be7 O-O-O Bg5 Nd2
  - +0.55: Nbd7 c4 a5 Be2 a4 Nd2 h4 Nb1 Nc5 O-O
  - +0.89: Nfd7 Qd2 Bxd5 exd5 Nf6 O-O-O Nbd7 Be2 g6 Na5
  - +1.60: Be7 Bb6 Qc8 Nc7+ Kf8 Nxa8 Nbd7 Bf2 Qxa8 h4
- Fascia: 136 partite; vince il Bianco 47.1%, patta 5.9%, vince il Nero 47.1%
- Mosse più giocate: Bxd5 83.1%, Nxd5 11.8%, Nbd7 5.1%
- La tua mossa: **Bxd5** (regola: migliore)
  - Base (mossa): Il Nero prende il cavallo in d5 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende il cavallo in d5 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:f6d5]], resta poco indietro [[f:3]][[f:4]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'83,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e4d5]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"e6d5"} [2] {"pos":"rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"e6d5"} [4] {"a":"e6d5","b":"f6d5","distacco":"piccolo","pos":"rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":83.08823529411765,"pos":"rn1qkb1r/1p3pp1/p2pbn2/3Np2p/4P3/1N2BP2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [6] {"level":5,"percent":100,"pos":"rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [7] {"pos":"rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"e4d5"}

## Posizione 248: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4 d5 8. exd5 Nxd5 9. Nde2

- FEN: `rnbqkb1r/1p3ppp/p3p3/3n4/6P1/2N4P/PPP1NP2/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.11: h5 Nxd5 exd5 gxh5 Nc6 Be3 Be6 Qd2 Rxh5 O-O-O
  - +0.19: Nc6 Nxd5 exd5 Bg2 h5 Nf4 hxg4 Qe2+ Be7 hxg4
  - +0.20: Bb4 a3 Ba5 Bg2 Nc6 O-O Nxc3 Nxc3 Bxc3 bxc3
  - +0.20: Nxc3 Qxd8+ Kxd8 Nxc3 Bd7 Be3 Bc6 O-O-O+ Nd7 Rg1
  - +0.37: Qa5 Bg2 Nxc3 Nxc3 Nc6 O-O Bd7 Qf3 Be7 Bf4
- Fascia: 31 partite; vince il Bianco 41.9%, patta 29.0%, vince il Nero 29.0%
- Mosse più giocate: Bb4 45.2%, Nc6 19.4%, h5 16.1%, Nxc3 9.7%, Bc5 9.7%
- La tua mossa: **h5** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:2]][[f:3]]. Tra giocatori da 2200 in su [[l:P:h7h5]] si vede nel 16,1% delle partite [[f:4]]. Per l'analisi la risposta è [[l:Q:c3d5]] [[f:5]], che prende il cavallo in d5 [[f:6]].
  - Fatti: [1] {"pos":"rnbqkb1r/1p3pp1/p3p3/3n3p/6P1/2N4P/PPP1NP2/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/6P1/2N4P/PPP1NP2/R1BQKB1R b KQkq -","type":"migliore","uci":"h7h5"} [3] {"a":"h7h5","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p3p3/3n4/6P1/2N4P/PPP1NP2/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":16.129032258064516,"pos":"rnbqkb1r/1p3ppp/p3p3/3n4/6P1/2N4P/PPP1NP2/R1BQKB1R b KQkq -","type":"frequenza","uci":"h7h5"} [5] {"pos":"rnbqkb1r/1p3pp1/p3p3/3n3p/6P1/2N4P/PPP1NP2/R1BQKB1R w KQkq -","type":"migliore","uci":"c3d5"} [6] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/1p3pp1/p3p3/3n3p/6P1/2N4P/PPP1NP2/R1BQKB1R w KQkq -","type":"effetto","uci":"c3d5"}

## Posizione 249: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O

- FEN: `r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.01: Be7 Qd3 Qa5 h4 h6 Bd2 e5 Kb1 Qa6 Qxa6
  - +0.40: Qa5 Bxf6 gxf6 Qd3 O-O-O Nd4 d5 Kb1 Bb4 Nxc6
  - +0.67: h5 Qd2 Be7 Nd4 Rc8 f4 a6 Rhe1 O-O Qe2
  - +0.83: Rc8 Bxf6 Qxf6 Qxa7 Be7 Qe3 O-O a3 Qg6 Nd4
  - +0.91: Rg8 Rhe1 Be7 e5 dxe5 Qc4 Qc8 Nxe5 h6 Be3
- Fascia: 461 partite; vince il Bianco 48.2%, patta 11.9%, vince il Nero 39.9%
- Mosse più giocate: Be7 94.8%, h6 3.7%, a6 0.4%, Rc8 0.4%, Qa5 0.2%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): L'alfiere esce in e7 e da lì difende il cavallo in f6, che la donna in d4 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e7 e da lì difende il cavallo in f6, che la donna in d4 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 94,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:h1e1]], compare nel 50,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"f6","chi":"q","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","type":"effetto","uci":"f8e7"} [4] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"d8a5","distacco":"piccolo","pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":94.79392624728851,"pos":"r2qkb1r/pp3ppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R b kq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"level":5,"percent":50.45454545454545,"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","top":true,"type":"frequenza","uci":"h1e1"} [9] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","type":"migliore","uci":"h1e1"}

## Posizione 250: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6 7. Bc4 Nb6 8. Bb5 dxe5 9. Nxe5

- FEN: `r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.11: Bd7 Nxd7 Qxd7 Nc3 e6 O-O Rd8 Be3 Be7 Qg4
  - +1.10: Qd5 Bxc6+ bxc6 O-O f6 Nc3 Qe6 Nd3 Qg4 Ne2
  - +1.20: a6 Bxc6+ bxc6 Nc3 Be6 O-O g6 Nxc6 Qc7 Nb4
  - +1.97: Qd6 Nc3 a6 Bxc6+ bxc6 O-O g6 Re1 Bg7 Qb3
  - +2.54: Nd7 Nxc6 bxc6 Bxc6 Rb8 O-O e6 d5 Be7 dxe6
- Fascia: 657 partite; vince il Bianco 41.1%, patta 16.3%, vince il Nero 42.6%
- Mosse più giocate: Bd7 97.6%, Qd5 2.0%, Qd6 0.3%, Qc7 0.2%
- La tua mossa: **Bd7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in d7: da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in d7: da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:d8d5]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c8d7]] compare nel 97,6% delle partite [[f:6]]. Aspettati [[l:Q:e5d7]]: è la risposta più giocata del Bianco tra giocatori da 2200 in su (nel 72,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [2] {"kind":"difende","params":{"attaccante":"b5","casa":"c6","chi":"b","con":"b","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [3] {"pos":"r2qkb1r/pp1bpppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"} [5] {"a":"c8d7","b":"d8d5","distacco":"sensibile","pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":97.56468797564688,"pos":"r1bqkb1r/pp2pppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [7] {"level":5,"percent":72.23088923556942,"pos":"r2qkb1r/pp1bpppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e5d7"} [8] {"pos":"r2qkb1r/pp1bpppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e5d7"}

## Posizione 251: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3 c4 7. Bc2 d6 8. exd6 Qxd6 9. O-O

- FEN: `r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.13: Bg4 h3 Bh5 b3 O-O-O bxc4 Nxc4 d4 e5 Qe2
  - +0.22: g6 b3 Bg7 Na3 cxb3 axb3 O-O d4 Bg4 Be4
  - +0.28: Be6 Na3 g6 b3 Bg7 Re1 cxb3 axb3 O-O d4
  - +0.36: Qd5 d4 cxd3 Bb3 Qa5 Ng5 e6 Qxd3 Be7 Qg3
  - +0.63: a6 Na3 g6 Qe2 Be6 b3 cxb3 axb3 Bg7 Ng5
- Fascia: 367 partite; vince il Bianco 46.6%, patta 8.4%, vince il Nero 45.0%
- Mosse più giocate: Bg4 80.7%, g6 14.4%, e5 3.5%, e6 1.1%, Be6 0.3%
- La tua mossa: **Bg4** (regola: migliore)
  - Base (mossa): L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g7g6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c8g4]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'80,7% delle partite [[f:7]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:f1e1]]: la trovi nel 51,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d1e2]] [[f:9]], che controlla le case e4 ed e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [4] {"pos":"r3kb1r/pp2pppp/1nnq4/8/2p3b1/2P2N2/PPBP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c8g4"} [6] {"a":"c8g4","b":"g7g6","distacco":"minimo","pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":80.65395095367847,"pos":"r1b1kb1r/pp2pppp/1nnq4/8/2p5/2P2N2/PPBP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"level":5,"percent":51.33333333333333,"pos":"r3kb1r/pp2pppp/1nnq4/8/2p3b1/2P2N2/PPBP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [9] {"pos":"r3kb1r/pp2pppp/1nnq4/8/2p3b1/2P2N2/PPBP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1e2"} [10] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"e2","pezzo":"q"},"pos":"r3kb1r/pp2pppp/1nnq4/8/2p3b1/2P2N2/PPBP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d1e2"}

## Posizione 252: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - 0.00: f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 O-O O-O
  - 0.00: e5 dxe5 fxe5 h6 Bh4 g5 exf6 gxh4 Be2 Qa5
  - 0.00: Be2 Be7 e5 dxe5 fxe5 Nfd7 Rb3 Bxg5 Qxg5 Qa5
- Fascia: 360 partite; vince il Bianco 45.3%, patta 8.6%, vince il Nero 46.1%
- Mosse più giocate: f5 40.6%, e5 31.1%, Bxf6 11.9%, Be2 7.5%, Bc4 4.4%
- Avversario: **f5** (40.6%, 146 partite, solida)
  - Base (mossa): La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:f4f5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 30,9% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 39,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f8e7]] [[f:7]], che difende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bg5"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"f4f5"} [2] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4f5"} [4] {"a":"f4f5","b":"e4e5","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":30.852994555353902,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4f5"} [6] {"level":4,"percent":39.411764705882355,"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"}
- Avversario: **e5** (31.1%, 112 partite, solida)
  - Base (mossa): Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:f4f5]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e4e5]] compare nel 31,1% delle partite tra giocatori da 2200 in su [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d6e5]], compare nel 72,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"e4e5"} [2] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4f5"} [4] {"a":"f4f5","b":"e4e5","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":31.11111111111111,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"frequenza","uci":"e4e5"} [6] {"level":5,"percent":72.32142857142857,"pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"d6e5"} [7] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"d6e5"}

## Posizione 253: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Nb3 Nbd7 9. Qf3 Qc7

- FEN: `r1b1kb1r/1pqn1ppp/p2ppn2/6B1/4PP2/1NN2Q2/PPP3PP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-cloud-eval`:
  - 0.00: Bd3 Be7 a4 h6 Qh3 Nc5 Nxc5 Qxc5 Bh4 Bd7
  - 0.00: a4 Be7 Bd3 h6 Qh3 Nc5 Nxc5 Qxc5 Bh4 Bd7
  - -0.09: O-O-O Be7 a3 b5 g4 Rb8 h4 O-O Bxf6 Bxf6
  - -0.13: Bxf6 Nxf6 g4 Nd7 h4 Be7 g5 b5 a3 Rb8
  - -0.17: a3 b5 O-O-O Be7 g4 Rb8 h4 O-O Bxf6 Nxf6
- Fascia: 19 partite; vince il Bianco 47.4%, patta 10.5%, vince il Nero 42.1%
- Mosse più giocate: O-O-O 94.7%, Bd3 5.3%
- Fine della linea: dati-insufficienti

## Posizione 254: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7

- FEN: `rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.26: h3 Ne5 Nf5 Bxf5 exf5 Nbd7 Be2 Rc8 O-O O-O
  - +0.17: Qd2 Nc6 Nb3 b5 h4 gxh4 Rxh4 Nge5 O-O-O Rb8
  - +0.03: Be2 h5 Bxg4 Bxg4 f3 Be6 Bf2 Nc6 O-O Nxd4
  - 0.00: h4 Nc6 Nxc6 bxc6 Bc4 Qb6 Qf3 Rf8 Bb3 Bd4
  - -0.05: Rb1 h5 h4 gxh4 Bxh4 Nc6 Nb3 Bxc3+ bxc3 Qc7
- Fascia: 232 partite; vince il Bianco 48.7%, patta 12.5%, vince il Nero 38.8%
- Mosse più giocate: Be2 32.8%, Qd2 25.9%, h3 25.4%, f3 6.5%, h4 4.7%
- Avversario: **Be2** (32.8%, 76 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:h2h3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f1e2]] compare nel 32,8% delle partite [[f:6]]. Aspettati [[l:Q:h6h5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 48,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"h2h3"} [5] {"a":"h2h3","b":"f1e2","distacco":"piccolo","pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":32.758620689655174,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":5,"percent":48.68421052631579,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -","top":true,"type":"frequenza","uci":"h6h5"} [8] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -","type":"migliore","uci":"h6h5"}
- Avversario: **Qd2** (25.9%, 60 partite, solida)
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:h2h3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:d1d2]] si vede nel 25,9% delle partite [[f:5]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 90% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"d1d2","distacco":"minimo","pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":25.862068965517242,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"frequenza","uci":"d1d2"} [6] {"level":5,"percent":90,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **h3** (25.4%, 59 partite, solida)
  - Base (mossa): Con questa mossa il pedone in h3 mette sotto tiro il cavallo in g4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con questa mossa il pedone in h3 mette sotto tiro il cavallo in g4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1d2]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 2200 in su [[l:P:h2h3]] si vede nel 25,4% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 2200 in su è [[l:Q:g4e5]], che compare nel 79,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g4f6]] [[f:7]], che mette al sicuro il cavallo [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"h2h3"} [2] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"d1d2","distacco":"minimo","pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":25.43103448275862,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP2PPP/R2QKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [6] {"level":5,"percent":79.66101694915254,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4e5"} [7] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","type":"migliore","uci":"g4f6"} [8] {"kind":"mette-in-salvo","params":{"a":"f6","attaccante":"h3","con":"p","da":"g4","pezzo":"n"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","type":"effetto","uci":"g4f6"}

## Posizione 255: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Qd2 Nbd7

- FEN: `r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.24: Nd5 Nxd5 exd5 Bf5 Na5 Be7 Be2 Bh4+ g3 Bf6
  - +0.14: O-O-O Rc8 Kb1 Be7 Nd5 Nxd5 exd5 Bf5 Rc1 O-O
  - +0.12: a3 Rc8 O-O-O b5 Kb1 Be7 h3 h4 f4 Qc7
  - 0.00: a4 Rc8 Be2 Nb6 a5 Nc4 Bxc4 Rxc4 Qd3 Qc8
  - 0.00: Be2 Rc8 a4 Nb6 a5 Nc4 Bxc4 Rxc4 Qd3 Qc8
- Fascia: 546 partite; vince il Bianco 44.1%, patta 10.4%, vince il Nero 45.4%
- Mosse più giocate: O-O-O 64.7%, Nd5 21.8%, Be2 9.7%, h4 1.1%, a4 0.9%
- Avversario: **O-O-O** (64.7%, 353 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per c1 e la torre gli si mette accanto, in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per c1 e la torre gli si mette accanto, in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c3d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e1c1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 64,7% delle partite [[f:5]]. Aspettati [[l:Q:a8c8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 44,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"e1c1"} [2] {"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"c3d5"} [4] {"a":"c3d5","b":"e1c1","distacco":"minimo","pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":64.65201465201466,"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"e1c1"} [6] {"level":5,"percent":44.91525423728814,"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","top":true,"type":"frequenza","uci":"a8c8"} [7] {"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","type":"migliore","uci":"a8c8"}

## Posizione 256: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Nd5 Bxd5

- FEN: `rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.32: exd5 g6 Qd2 Nbd7 O-O-O Nb6 Kb1 Nbxd5 Bg5 Be7
  - -4.53: g4 Be6 g5 Nfd7 Qd2 Nc6 O-O-O Qc7 Kb1 g6
  - -4.75: Nd2 Be6 Nc4 Nc6 Nb6 Rb8 c4 Be7 Nd5 Nd4
  - -4.76: Qd2 Be6 O-O-O Be7 Kb1 Qc7 c4 Nc6 Be2 Nd7
  - -4.85: Bxa6 Bxe4 fxe4 Nxa6 Nd2 Ng4 Bg1 Qc7 h3 Nf6
- Fascia: 112 partite; vince il Bianco 45.5%, patta 5.4%, vince il Nero 49.1%
- Mosse più giocate: exd5 100.0%
- Avversario: **exd5** (100.0%, 112 partite, solida)
  - Base (mossa): Il pedone prende l'alfiere in d5 e il conto del materiale torna uguale [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone prende l'alfiere in d5 e il conto del materiale torna uguale [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:g2g4]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e4d5]] compare nel 100% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:b8d7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 72,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:7]], che lasciando g7 apre la strada all'alfiere in f8 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"b","riprende":"si"},"pos":"rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"g2g4","distacco":"sensibile","pos":"rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":100,"pos":"rn1qkb1r/1p3pp1/p2p1n2/3bp2p/4P3/1N2BP2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":5,"percent":72.32142857142857,"pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"g7g6"} [8] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 257: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. h3 e6 7. g4 d5 8. exd5 Nxd5 9. Nde2 h5

- FEN: `rnbqkb1r/1p3pp1/p3p3/3n3p/6P1/2N4P/PPP1NP2/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.18: Nxd5 exd5 gxh5 Rxh5 Be3 Qa5+ Qd2 Qxd2+ Bxd2 Nc6
  - +0.10: g5 Nc6 Bg2 Be7 Nxd5 exd5 Qxd5 Qxd5 Bxd5 Bf5
  - 0.00: gxh5 Rxh5 Bg2 Nc6 Nxd5 exd5 Be3 Be6 Nf4 Rf5
  - 0.00: Bg2 hxg4 hxg4 Rxh1+ Bxh1 Qh4 Bf3 Nxc3 Nxc3 Qh2
  - -0.07: Rg1 Nc6 Nxd5 exd5 Be3 Ne5 Nd4 hxg4 hxg4 Qa5+
- Fascia: 5 partite; vince il Bianco 40.0%, patta 20.0%, vince il Nero 40.0%
- Mosse più giocate: Nxd5 60.0%, Bg2 40.0%
- Fine della linea: dati-insufficienti

## Posizione 258: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O Be7

- FEN: `r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - 0.00: Rhe1 O-O e5 dxe5 Nxe5 Bxg2 Rg1 Qxd4 Rxd4 h6
  - 0.00: Qd3 Qa5 h4 h6 Bd2 e5 Kb1 Qa6 Qxa6 bxa6
  - 0.00: Bxf6 Bxf6 Qxd6 Qxd6 Rxd6 Bxc3 bxc3 Bxe4 Ne5 Rc8
  - -0.02: e5 dxe5 Qxe5 Qb8 Qxb8+ Rxb8 Nd4 Bd7 Rhe1 Rd8
  - -0.06: Qe3 Qa5 Bxf6 Bxf6 Rxd6 Bxc3 Qxc3 Qxc3 bxc3 Bxe4
- Fascia: 440 partite; vince il Bianco 47.7%, patta 11.8%, vince il Nero 40.5%
- Mosse più giocate: Rhe1 50.5%, Qd3 25.2%, h4 8.4%, Kb1 6.8%, e5 5.0%
- Avversario: **Rhe1** (50.5%, 222 partite, solida)
  - Base (mossa): La torre in e1 difende il pedone in e4, che l'alfiere in c6 attacca [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La torre in e1 difende il pedone in e4, che l'alfiere in c6 attacca [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d4d3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:h1e1]] compare nel 50,5% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 55,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"e4","chi":"b","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","type":"effetto","uci":"h1e1"} [2] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","type":"migliore","uci":"h1e1"} [4] {"a":"h1e1","b":"d4d3","distacco":"minimo","pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":50.45454545454545,"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","top":true,"type":"frequenza","uci":"h1e1"} [6] {"level":5,"percent":55.4054054054054,"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -","type":"migliore","uci":"e8g8"}
- Avversario: **Qd3** (25.2%, 111 partite, solida)
  - Base (mossa): Da d3 la donna controlla la casa d4 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Da d3 la donna controlla la casa d4 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:h1e1]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:d4d3]] si gioca nel 25,2% dei casi [[f:5]]. Per l'analisi la risposta è [[l:Q:d8a5]] [[f:6]], che controlla le case d5 ed e5 al centro [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"d3","pezzo":"q"},"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","type":"effetto","uci":"d4d3"} [2] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","type":"migliore","uci":"h1e1"} [4] {"a":"h1e1","b":"d4d3","distacco":"minimo","pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":25.227272727272727,"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KR3R w kq -","type":"frequenza","uci":"d4d3"} [6] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","type":"migliore","uci":"d8a5"} [7] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"a5","pezzo":"q"},"pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","type":"effetto","uci":"d8a5"}

## Posizione 259: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6 6. Nf3 Nc6 7. Bc4 Nb6 8. Bb5 dxe5 9. Nxe5 Bd7

- FEN: `r2qkb1r/pp1bpppp/1nn5/1B2N3/3P4/8/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - +0.02: Nxd7 Qxd7 Nc3 e6 O-O a6 Bxc6 Qxc6 Be3 Nd5
  - 0.00: Nc3 Nxe5 dxe5 Bxb5 Nxb5 Qxd1+ Kxd1 O-O-O+ Ke2 Rd5
  - 0.00: Bxc6 Bxc6 Nxc6 bxc6 Be3 g6 O-O Bg7 Nc3 O-O
  - 0.00: a4 Nxe5 dxe5 e6 O-O Bxb5 axb5 Qxd1 Rxd1 Nd5
  - -0.01: Nxc6 bxc6 Be2 g6 Nc3 Bg7 Be3 O-O O-O Bf5
- Fascia: 641 partite; vince il Bianco 40.7%, patta 16.5%, vince il Nero 42.7%
- Mosse più giocate: Nxd7 72.2%, Bxc6 14.4%, Nc3 8.3%, Nxc6 3.4%, Qf3 0.8%
- Fine della linea: copertura

## Posizione 260: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3 c4 7. Bc2 d6 8. exd6 Qxd6 9. O-O Bg4

- FEN: `r3kb1r/pp2pppp/1nnq4/8/2p3b1/2P2N2/PPBP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.14: Qe2 g6 a4 Bg7 a5 Nd5 Qxc4 Bxf3 gxf3 Be5
  - +0.10: Re1 Ne5 Rxe5 Bxf3 Qe1 Bc6 Na3 g6 Nb5 Qd7
  - 0.00: h3 Bh5 a4 Ne5 Be4 Bxf3 Bxf3 Nxf3+ Qxf3 Qd5
  - 0.00: a4 Ne5 Be4 Nxf3+ Bxf3 Bxf3 Qxf3 Qd5 Qxd5 Nxd5
  - -0.06: b3 Ne5 Be4 Qc7 h3 Bxf3 Bxf3 e6 bxc4 Nxf3+
- Fascia: 300 partite; vince il Bianco 46.7%, patta 8.7%, vince il Nero 44.7%
- Mosse più giocate: Re1 51.3%, h3 33.3%, Qe2 4.3%, d4 4.3%, Na3 3.3%
- Fine della linea: copertura

## Posizione 261: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. f5

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Be7 fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7 Bxe6 Nc5 Bb3
  - +0.12: Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 e5 dxe5 Bxf6
  - +0.35: b5 fxe6 Bxe6 Bxf6 gxf6 Nd5 Qc5 Nb3 Qa7 Nxf6+
- Fascia: 146 partite; vince il Bianco 46.6%, patta 12.3%, vince il Nero 41.1%
- Mosse più giocate: Nc6 57.5%, Be7 28.8%, e5 4.8%, h6 4.1%, Qa5 1.4%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): L'alfiere esce in e7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f8e7]] si gioca nel 32,9% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f5e6]], compare nel 78,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [4] {"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"b8c6","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":32.94117647058823,"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"frequenza","uci":"f8e7"} [8] {"level":4,"percent":78.57142857142857,"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f5e6"} [9] {"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f5e6"}

## Posizione 262: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. e5

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: dxe5 fxe5 h6 Bh4 g5 exf6 gxh4 Be2 Qa5 Bf3
  - 0.00: h6 Bh4 dxe5 fxe5 g5 exf6 gxh4 Be2 Qa5 Bf3
  - +0.19: Nfd7 f5 Nxe5 fxe6 Bxe6 Rxb7 h6 Bh4 Nbd7 Bb5
- Fascia: 112 partite; vince il Bianco 43.8%, patta 3.6%, vince il Nero 52.7%
- Mosse più giocate: dxe5 72.3%, h6 20.5%, Nfd7 6.3%, Nd5 0.9%
- La tua mossa: **dxe5** (regola: migliore)
  - Base (mossa): Il Nero prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d6 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in a3 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d6 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in a3 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d6e5]] compare nel 72,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f4e5]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"d6e5"} [2] {"kind":"apre","params":{"pezzi":"bf8 qa3"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"d6e5"} [3] {"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"d6e5"} [5] {"a":"d6e5","b":"h7h6","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":72.32142857142857,"pos":"rnb1kb1r/1p3ppp/p2ppn2/4P1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"d6e5"} [7] {"level":5,"percent":100,"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4e5"} [8] {"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4e5"}

## Posizione 263: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. Be2

- FEN: `rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.35: h5 h4 gxh4 Bxh4 Nc6 Nb3 Be6 Qd2 Rc8 f3
  - +0.65: Nf6 Qd2 Qb6 Nb3 Be6 O-O-O Nbd7 h4 g4 Nd4
  - +0.78: Ne5 Nd5 e6 Ne3 Nbd7 Qd2 Nf6 f3 Nh5 Bf2
  - +0.90: Qa5 O-O Nf6 Nb3 Qc7 f4 Be6 Nd4 gxf4 Bxf4
  - +0.95: Qb6 Nd5 Qxd4 Nc7+ Kd8 Nxa8 Qxb2 Rb1 Qc3+ Kf1
- Fascia: 76 partite; vince il Bianco 46.1%, patta 14.5%, vince il Nero 39.5%
- Mosse più giocate: h5 48.7%, Ne5 38.2%, Nf6 13.2%
- La tua mossa: **h5** (regola: migliore)
  - Base (mossa): Il cavallo in g4, sotto il tiro dell'alfiere in e2, riceve la difesa del pedone in h5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in g4, sotto il tiro dell'alfiere in e2, riceve la difesa del pedone in h5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:g4f6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:h6h5]] compare nel 48,7% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:e2g4]] [[f:6]], che prende il cavallo in g4 [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"e2","casa":"g4","chi":"b","con":"p","da":"h5","pezzo":"n","stato":"attaccato"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -","type":"effetto","uci":"h6h5"} [2] {"pos":"rnbqk2r/1p2ppb1/p2p4/6pp/3NP1n1/2N3B1/PPP1BPPP/R2QK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -","type":"migliore","uci":"h6h5"} [4] {"a":"h6h5","b":"g4f6","distacco":"piccolo","pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":48.68421052631579,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPP1BPPP/R2QK2R b KQkq -","top":true,"type":"frequenza","uci":"h6h5"} [6] {"pos":"rnbqk2r/1p2ppb1/p2p4/6pp/3NP1n1/2N3B1/PPP1BPPP/R2QK2R w KQkq -","type":"migliore","uci":"e2g4"} [7] {"kind":"cattura","params":{"casa":"g4","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqk2r/1p2ppb1/p2p4/6pp/3NP1n1/2N3B1/PPP1BPPP/R2QK2R w KQkq -","type":"effetto","uci":"e2g4"}

## Posizione 264: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. Qd2

- FEN: `rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.16: Nc6 Nb3 Nge5 h4 gxh4 Rxh4 b5 O-O-O Rb8 Nd4
  - +0.52: Qb6 O-O-O Nc6 Nxc6 bxc6 Na4 Qa7 h4 gxh4 Bxh4
  - +0.76: h5 h4 gxh4 Bxh4 Qb6 O-O-O Nc6 Nb3 Be6 Nd5
  - +0.86: Ne5 f3 Be6 O-O-O Nbc6 Bf2 Ng6 Nb3 Rc8 Nd5
  - +0.87: Rg8 f3 Qb6 O-O-O Bxd4 Qxd4 Qxd4 Rxd4 Nc6 Rd2
- Fascia: 60 partite; vince il Bianco 48.3%, patta 13.3%, vince il Nero 38.3%
- Mosse più giocate: Nc6 90.0%, Qb6 6.7%, b6 1.7%, h5 1.7%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d8b6]], resta poco indietro [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 90% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:d4b3]], compare nell'88,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"d8b6","distacco":"piccolo","pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":90,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":88.88888888888889,"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [8] {"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","type":"migliore","uci":"d4b3"}

## Posizione 265: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. h3

- FEN: `rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.29: Nf6 Be2 Qb6 Nb3 Be6 O-O Nbd7 a4 Nc5 a5
  - +0.35: Ne5 Nf5 Bxf5 exf5 Nbd7 Be2 Rc8 O-O O-O Re1
  - +1.23: Qb6 Nd5 Qxd4 Qxd4 Bxd4 hxg4 Ra7 c3 Be5 Bxe5
  - +2.10: e5 Ndb5 O-O Nxd6 Nf6 h4 g4 Nxc8 Qxc8 Bd3
  - +2.49: Bxd4 Qxd4 Ne5 Bxe5 dxe5 Qxe5 f6 Qg3 Be6 Be2
- Fascia: 59 partite; vince il Bianco 54.2%, patta 13.6%, vince il Nero 32.2%
- Mosse più giocate: Ne5 79.7%, Nf6 20.3%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in h3: in f6 è al sicuro, e da lì controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Lasciando g4, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in h3: in f6 è al sicuro, e da lì controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Lasciando g4, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g4e5]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 2200 in su [[l:P:g4f6]] si vede nel 20,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d1f3]] [[f:8]], che difende il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f6","attaccante":"h3","con":"p","da":"g4","pezzo":"n"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","type":"effetto","uci":"g4f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","type":"effetto","uci":"g4f6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","type":"effetto","uci":"g4f6"} [4] {"pos":"rnbqk2r/1p2ppb1/p2p1n1p/6p1/3NP3/2N3BP/PPP2PP1/R2QKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","type":"migliore","uci":"g4f6"} [6] {"a":"g4f6","b":"g4e5","distacco":"minimo","pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":20.33898305084746,"pos":"rnbqk2r/1p2ppb1/p2p3p/6p1/3NP1n1/2N3BP/PPP2PP1/R2QKB1R b KQkq -","type":"frequenza","uci":"g4f6"} [8] {"pos":"rnbqk2r/1p2ppb1/p2p1n1p/6p1/3NP3/2N3BP/PPP2PP1/R2QKB1R w KQkq -","type":"migliore","uci":"d1f3"} [9] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/1p2ppb1/p2p1n1p/6p1/3NP3/2N3BP/PPP2PP1/R2QKB1R w KQkq -","type":"effetto","uci":"d1f3"}

## Posizione 266: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Qd2 Nbd7 10. O-O-O

- FEN: `r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.08: Rc8 h3 b5 Kb1 Be7 Bd3 Nb6 Qf2 Nfd7 Bd2
  - +0.10: Be7 Kb1 Rc8 h3 b5 Bd3 Nb6 Qf2 Nfd7 Bd2
  - +0.15: b5 Nd5 Rc8 Kb1 Bxd5 exd5 Nb6 Qa5 Nbxd5 Bf2
  - +0.40: Qc7 Nd5 Nxd5 exd5 Bf5 Kb1 Be7 Bd3 Bxd3 Qxd3
  - +0.52: Rb8 Kb1 Be7 h4 Qc7 Nd5 Bxd5 exd5 Nb6 Qa5
- Fascia: 354 partite; vince il Bianco 42.9%, patta 9.0%, vince il Nero 48.0%
- Mosse più giocate: Rc8 44.9%, Be7 27.4%, b5 15.3%, Qc7 9.3%, g6 2.0%
- La tua mossa: **Rc8** (regola: migliore)
  - Base (mossa): Da c8 la torre controlla una colonna senza pedoni del Nero [[f:1]]. Spostando la torre, il Nero rinuncia all'arrocco dalla parte della donna [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Da c8 la torre controlla una colonna senza pedoni del Nero [[f:1]]. Spostando la torre, il Nero rinuncia all'arrocco dalla parte della donna [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a8c8]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 44,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c1b1]], compare nel 69,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"colonna","params":{"casa":"c8","colonna":"c","tipo":"semiaperta"},"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","type":"effetto","uci":"a8c8"} [2] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","type":"effetto","uci":"a8c8"} [3] {"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w k -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","type":"migliore","uci":"a8c8"} [5] {"a":"a8c8","b":"f8e7","distacco":"minimo","pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":44.91525423728814,"pos":"r2qkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b kq -","top":true,"type":"frequenza","uci":"a8c8"} [7] {"level":5,"percent":69.6969696969697,"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w k -","top":true,"type":"frequenza","uci":"c1b1"} [8] {"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w k -","type":"migliore","uci":"c1b1"}

## Posizione 267: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Nd5 Bxd5 10. exd5

- FEN: `rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.25: g6 Qd2 Nbd7 O-O-O Nb6 Qa5 Bh6 Bxh6 Rxh6 Qd2
  - +0.30: Nbd7 Qd2 g6 O-O-O Qc7 Kb1 Bg7 Be2 O-O g4
  - +0.33: Qc7 Qd2 Nbd7 O-O-O g6 Kb1 Bg7 Be2 O-O g4
  - +0.64: Be7 Qd2 O-O O-O-O a5 a3 a4 Nc5 dxc5 d6
  - +0.79: Qc8 Qd2 Be7 O-O-O Nbd7 Kb1 Bd8 Qf2 b5 Bd3
- Fascia: 112 partite; vince il Bianco 45.5%, patta 5.4%, vince il Nero 49.1%
- Mosse più giocate: Nbd7 72.3%, g6 20.5%, Be7 4.5%, Qc7 1.8%, b5 0.9%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g7g6]] si gioca nel 20,5% dei casi [[f:5]]. L'analisi risponde con [[l:Q:d1d2]] [[f:6]], che difende l'alfiere in e3 [[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rn1qkb1r/1p3p2/p2p1np1/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"b8d7","distacco":"minimo","pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":20.535714285714285,"pos":"rn1qkb1r/1p3pp1/p2p1n2/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"pos":"rn1qkb1r/1p3p2/p2p1np1/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [7] {"kind":"difende","params":{"attaccante":"","casa":"e3","chi":"","con":"q","da":"d2","pezzo":"b","stato":"scoperto"},"pos":"rn1qkb1r/1p3p2/p2p1np1/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"}

## Posizione 268: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O Be7 10. Rhe1

- FEN: `r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - 0.00: O-O e5 dxe5 Nxe5 Qc7 Qc4 h6 Nxc6 bxc6 Bf4
  - +0.12: Qa5 Bxf6 Bxf6 Qxd6 Rd8 Qg3 Bxc3 Rxd8+ Qxd8 bxc3
  - +0.53: a5 Bxf6 Bxf6 Qxd6 Qxd6 Rxd6 O-O Re3 Rac8 Ne2
  - +0.58: a6 Bxf6 Bxf6 Qxd6 Qb6 Qa3 Rc8 Rd2 Be7 Qb3
  - +0.63: h6 Bxf6 Bxf6 Qxd6 Qxd6 Rxd6 O-O Re3 g5 h3
- Fascia: 222 partite; vince il Bianco 46.8%, patta 14.4%, vince il Nero 38.7%
- Mosse più giocate: O-O 55.4%, Qa5 17.6%, Qc7 11.3%, h6 6.3%, Qb6 3.6%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8a5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 55,4% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:e4e5]], che compare nel 46,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d4d3]] [[f:7]], che controlla la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d8a5","distacco":"minimo","pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":55.4054054054054,"pos":"r2qk2r/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":46.34146341463415,"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","type":"migliore","uci":"d4d3"} [8] {"kind":"controlla-centro","params":{"case":"d4","da":"d3","pezzo":"q"},"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","type":"effetto","uci":"d4d3"}

## Posizione 269: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O Be7 10. Qd3

- FEN: `r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: Qa5 Bh4 O-O Nd4 Rfe8 Rhe1 h6 a3 Rac8 Ncb5
  - +0.03: h6 Bh4 O-O Nd4 Qc7 Rhe1 Rfe8 Kb1 Rac8 Ncb5
  - +0.19: Rc8 Nd4 a6 f4 b5 a3 O-O f5 Bd7 Kb1
  - +0.21: a6 Nd4 Rc8 f4 b5 a3 O-O f5 Bd7 Kb1
  - +0.22: Qc7 h4 O-O Nd4 d5 exd5 Bxd5 Nf5 exf5 Nxd5
- Fascia: 114 partite; vince il Bianco 50.0%, patta 10.5%, vince il Nero 39.5%
- Mosse più giocate: Qa5 35.1%, O-O 35.1%, h6 14.0%, Qc7 8.8%, a6 3.5%
- La tua mossa: **Qa5** (regola: migliore)
  - Base (mossa): La donna in a5 tiene d'occhio le case d5 ed e5 al centro [[f:1]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in a5 tiene d'occhio le case d5 ed e5 al centro [[f:1]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 2200 in su [[l:P:d8a5]] si vede nel 35,1% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g5h4]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"a5","pezzo":"q"},"pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","type":"effetto","uci":"d8a5"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","type":"effetto","uci":"d8a5"} [3] {"pos":"r3k2r/pp2bppp/2bppn2/q5B1/4P3/2NQ1N2/PPP2PPP/2KR3R w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","type":"migliore","uci":"d8a5"} [5] {"a":"d8a5","b":"h7h6","distacco":"minimo","pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":35.08771929824561,"pos":"r2qk2r/pp2bppp/2bppn2/6B1/4P3/2NQ1N2/PPP2PPP/2KR3R b kq -","type":"frequenza","uci":"d8a5"} [7] {"pos":"r3k2r/pp2bppp/2bppn2/q5B1/4P3/2NQ1N2/PPP2PPP/2KR3R w kq -","type":"migliore","uci":"g5h4"}

## Posizione 270: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. f5 Be7

- FEN: `rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.07: fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7 Bxe6 Nc5 Bb3 Rc8
  - -0.39: Be2 e5 Nb3 Nbd7 O-O b5 Qe1 d5 exd5 O-O
  - -0.52: Bd3 e5 Nb3 Nbd7 Qe2 d5 Bxf6 Nxf6 Nxd5 O-O
  - -0.54: Bc4 e5 Nb3 Nbd7 O-O Rb8 Qe1 b5 Bc1 Qb4
  - -0.61: Be3 b5 Bd3 b4 Rb3 Qa5 fxe6 fxe6 Nd1 e5
- Fascia: 42 partite; vince il Bianco 54.8%, patta 9.5%, vince il Nero 35.7%
- Mosse più giocate: fxe6 95.2%, Bc4 2.4%, Be2 2.4%
- Fine della linea: dati-insufficienti

## Posizione 271: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. e5 dxe5

- FEN: `rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-cloud-eval`:
  - 0.00: fxe5 h6 Bh4 g5 exf6 gxh4 Be2 Nd7 O-O Qa5
  - -2.51: Rb3 Qd6 fxe5 Qxe5+ Be2 Nbd7 O-O Bc5 Be3 O-O
  - -2.62: Bxf6 gxf6 fxe5 Bh6 Qd3 f5 g4 Nd7 gxf5 Nxe5
  - -2.65: Nf3 exf4 Bd3 Nbd7 Bxf4 Bd6 Bxd6 Qxd6 O-O b6
  - -2.78: Nf5 exf5 fxe5 Qe7 Kd1 Qxe5 Bb5+ axb5 Re1 Qxe1+
- Fascia: 81 partite; vince il Bianco 43.2%, patta 3.7%, vince il Nero 53.1%
- Mosse più giocate: fxe5 100.0%
- Avversario: **fxe5** (100.0%, 81 partite, solida)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b1b3]], che resta più indietro [[f:5]][[f:6]]. [[l:P:f4e5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 100% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f6d7]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 72,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"f4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"f4e5"} [3] {"kind":"apre","params":{"pezzi":"bg5"},"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"f4e5"} [4] {"pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4e5"} [6] {"a":"f4e5","b":"b1b3","distacco":"sensibile","pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":100,"pos":"rnb1kb1r/1p3ppp/p3pn2/4p1B1/3N1P2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4e5"} [8] {"level":5,"percent":72.8395061728395,"pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"f6d7"} [9] {"pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"h7h6"}

## Posizione 272: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. Be2 h5

- FEN: `rnbqk2r/1p2ppb1/p2p4/6pp/3NP1n1/2N3B1/PPP1BPPP/R2QK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.08: Bxg4 Bxg4 f3 Be6 Bf2 Nc6 O-O Rc8 Nd5 Nxd4
  - 0.00: h4 gxh4 Bxh4 Nc6 Nb3 Bxc3+ bxc3 Qb6 Rb1 Rg8
  - -0.12: Nf5 Bxf5 exf5 h4 Bxd6 Nxf2 Kxf2 Qb6+ Kf1 exd6
  - -0.30: Nb3 h4 Bxd6 Nxf2 Kxf2 exd6 Rf1 Be6 Nd5 h3
  - -0.53: Nd5 Nc6 c3 h4 Bxd6 Qxd6 Bxg4 Bxd4 cxd4 h3
- Fascia: 37 partite; vince il Bianco 51.4%, patta 10.8%, vince il Nero 37.8%
- Mosse più giocate: h4 45.9%, h3 43.2%, Bxg4 5.4%, Nf5 2.7%, O-O 2.7%
- Fine della linea: dati-insufficienti

## Posizione 273: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. Qd2 Nc6

- FEN: `r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.22: Nb3 Nge5 h4 g4 Nd5 b5 c3 O-O Rd1 f5
  - 0.00: Nxc6 bxc6 Na4 Bd7 Rd1 Nf6 f3 c5 Nc3 Nh5
  - -0.02: Nce2 Qb6 O-O-O Bd7 f3 Nxd4 Nxd4 Bxd4 Qxd4 Qxd4
  - -0.20: Nf5 Bxf5 exf5 Nf6 Bd3 Qa5 Rb1 Rc8 a3 Kf8
  - -0.44: Nde2 Nge5 Bxe5 Bxe5 h4 Rg8 g3 Bg4 Bg2 Qb6
- Fascia: 54 partite; vince il Bianco 48.1%, patta 14.8%, vince il Nero 37.0%
- Mosse più giocate: Nb3 88.9%, Nf3 3.7%, Nce2 1.9%, Nxc6 1.9%, Nde2 1.9%
- Avversario: **Nb3** (88.9%, 48 partite, solida)
  - Base (mossa): Il cavallo in b3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d2 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in b3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d2 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d4c6]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d4b3]] compare nell'88,9% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Nero è [[l:Q:c8e6]]: la trovi nel 70% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4e5]] [[f:8]], che occupa la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"b3","pezzo":"n"},"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","type":"effetto","uci":"d4b3"} [2] {"kind":"apre","params":{"pezzi":"qd2"},"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","type":"effetto","uci":"d4b3"} [3] {"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","type":"migliore","uci":"d4b3"} [5] {"a":"d4b3","b":"d4c6","distacco":"piccolo","pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":88.88888888888889,"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/3NP1n1/2N3B1/PPPQ1PPP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [7] {"level":5,"percent":70,"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"g4e5"} [9] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"g4e5"}

## Posizione 274: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. h3 Nf6

- FEN: `rnbqk2r/1p2ppb1/p2p1n1p/6p1/3NP3/2N3BP/PPP2PP1/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.32: Qf3 Qb6 O-O-O Nc6 Nxc6 Qxc6 Be2 Qc5 Rhe1 Be6
  - +0.25: Be2 Bd7 Bf3 O-O e5 dxe5 Bxe5 Qb6 O-O Nc6
  - +0.25: Bd3 Qb6 Nb3 Nc6 O-O Be6 Kh1 Ne5 f4 gxf4
- Fascia: 12 partite; vince il Bianco 66.7%, patta 16.7%, vince il Nero 16.7%
- Mosse più giocate: Qf3 41.7%, Qd2 16.7%, Nf5 8.3%, Bc4 8.3%, Bd3 8.3%
- Fine della linea: dati-insufficienti

## Posizione 275: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Qd2 Nbd7 10. O-O-O Rc8

- FEN: `2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w k -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.16: Kb1 Be7 Nd5 Bxd5 exd5 Nb6 Bd3 Nbxd5 Bg5 b5
  - +0.01: g3 Be7 Kb1 b5 Nd5 Nxd5 exd5 Bf5 Bd3 Bxd3
  - +0.01: h3 Be7 Kb1 h4 Bd3 b5 f4 Qc7 Rhf1 O-O
  - 0.00: a4 Qc7 Kb1 Be7 Rg1 Nc5 Nxc5 dxc5 Nd5 Nxd5
  - 0.00: a3 Be7 Kb1 b5 h3 h4 f4 Qc7 Bd3 Nb6
- Fascia: 165 partite; vince il Bianco 45.5%, patta 6.1%, vince il Nero 48.5%
- Mosse più giocate: Kb1 69.7%, Nd5 10.3%, h3 6.7%, Be2 3.6%, f4 3.0%
- Avversario: **Kb1** (69.7%, 115 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:2]][[f:3]]. [[l:P:c1b1]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 69,7% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:f8e7]], compare nel 48,7% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w k -","type":"migliore","uci":"c1b1"} [3] {"a":"c1b1","b":"g2g3","distacco":"minimo","pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w k -","secondo":true,"type":"confronto"} [4] {"level":5,"percent":69.6969696969697,"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w k -","top":true,"type":"frequenza","uci":"c1b1"} [5] {"level":5,"percent":48.69565217391305,"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","top":true,"type":"frequenza","uci":"f8e7"} [6] {"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","type":"migliore","uci":"f8e7"}

## Posizione 276: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Nd5 Bxd5 10. exd5 g6

- FEN: `rn1qkb1r/1p3p2/p2p1np1/3Pp2p/8/1N2BP2/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.22: Qd2 Nbd7 Be2 Bg7 Na5 Qc7 c4 e4 Rc1 exf3
  - +0.17: Be2 Bg7 Qd2 Nbd7 Na5 Qc7 c4 e4 O-O exf3
  - -0.01: c4 Bg7 Be2 Nbd7 O-O a5 Nd2 Bh6 Bxh6 Qb6+
- Fascia: 23 partite; vince il Bianco 34.8%, patta 8.7%, vince il Nero 56.5%
- Mosse più giocate: Qd2 87.0%, c4 13.0%
- Fine della linea: dati-insufficienti

## Posizione 277: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O Be7 10. Rhe1 O-O

- FEN: `r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - 0.00: Qd3 Qa5 Bh4 Rfd8 Nd4 Qh5 Bg3 Qa5
  - 0.00: e5 dxe5 Nxe5 Bxg2 Rg1 Qxd4 Rxd4 h6 Bf4 Bh3
  - -0.03: a3 h6 Bxf6 Bxf6 Qxd6 Qb6 e5 Rfd8 Qb4 Bxf3
  - -0.16: Bh4 b5 e5 dxe5 Qxd8 Rfxd8 Nxe5 Be8 Ne4 h5
  - -0.29: Re3 Qa5 a3 Rfd8 Qd2 h6 Bh4 Qh5 Qe2 Rac8
- Fascia: 123 partite; vince il Bianco 40.7%, patta 17.1%, vince il Nero 42.3%
- Mosse più giocate: e5 46.3%, Kb1 33.3%, Qd2 11.4%, Bxf6 4.1%, Qd3 1.6%
- Avversario: **e5** (46.3%, 57 partite, solida)
  - Base (mossa): Il pedone in e5 attacca il cavallo in f6, che vale più del pedone [[f:1]]. La casa e4 si libera e si allunga la linea davanti alla donna in d4 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in e5 attacca il cavallo in f6, che vale più del pedone [[f:1]]. La casa e4 si libera e si allunga la linea davanti alla donna in d4 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d4d3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nel 46,3% delle partite [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 93% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","type":"effetto","uci":"e4e5"} [2] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","type":"effetto","uci":"e4e5"} [3] {"pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","type":"migliore","uci":"d4d3"} [5] {"a":"d4d3","b":"e4e5","distacco":"minimo","pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":46.34146341463415,"pos":"r2q1rk1/pp2bppp/2bppn2/6B1/3QP3/2N2N2/PPP2PPP/2KRR3 w - -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":5,"percent":92.98245614035088,"pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","type":"migliore","uci":"d6e5"}

## Posizione 278: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O Be7 10. Qd3 Qa5

- FEN: `r3k2r/pp2bppp/2bppn2/q5B1/4P3/2NQ1N2/PPP2PPP/2KR3R w kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Bh4 O-O Nd4 Rfe8 Rhe1 Rac8 Kb1 h6 Ncb5 g5
  - 0.00: h4 h6 Bd2 e5 Kb1 Qa6 Qxa6 bxa6 Rde1 Ng4
  - -0.06: Bd2 Ng4 Be1 Ne5 Nxe5 Qxe5 Bd2 O-O Kb1 Qc5
  - -0.06: Kb1 O-O h4 h6 Bd2 Qa6 Qxa6 bxa6 Rde1 Rfc8
  - -0.10: Rhe1 O-O Bh4 Rac8 Nd4 Qh5 Bg3 Rfd8 f4 Be8
- Fascia: 42 partite; vince il Bianco 45.2%, patta 14.3%, vince il Nero 40.5%
- Mosse più giocate: h4 73.8%, Bh4 9.5%, Kb1 7.1%, Bd2 7.1%, Bf4 2.4%
- Fine della linea: dati-insufficienti

## Posizione 279: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. e5 dxe5 11. fxe5

- FEN: `rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - 0.00: h6 Bh4 g5 exf6 gxh4 Be2 Qa5 O-O Nd7 Kh1
  - 0.00: Nfd7 Ne4 h6 Bf4 Qxa2 Rd1 Qd5 Qe3 Nc6 Nxc6
  - +3.00: Ng4 Be2 Be7 Rb3 Qc5 Bxe7 Qxe7 Na4 Nd7 Bxg4
  - +3.14: Rg8 exf6 gxf6 Be3 Nd7 g3 Ne5 Be2 Be7 Nf3
  - +3.17: Nbd7 exf6 gxf6 Be3 b5 g3 b4 Rb3 Qa5 Qg2
- Fascia: 81 partite; vince il Bianco 43.2%, patta 3.7%, vince il Nero 53.1%
- Mosse più giocate: Nfd7 72.8%, h6 16.0%, Nd5 9.9%, Qc5 1.2%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6d7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:h7h6]] si gioca nel 16% dei casi [[f:5]]. L'analisi risponde con [[l:Q:g5h4]] [[f:6]], che mette al sicuro l'alfiere [[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnb1kb1r/1p3pp1/p3pn1p/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"f6d7","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":16.049382716049383,"pos":"rnb1kb1r/1p3ppp/p3pn2/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"frequenza","uci":"h7h6"} [6] {"pos":"rnb1kb1r/1p3pp1/p3pn1p/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"g5h4"} [7] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnb1kb1r/1p3pp1/p3pn1p/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"g5h4"}

## Posizione 280: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. Qd2 Nc6 11. Nb3

- FEN: `r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.10: Nge5 h4 gxh4 Rxh4 b5 O-O-O Rb8 Nd4 Nxd4 Qxd4
  - +0.12: b5 h4 gxh4 Rxh4 Nge5 O-O-O Rb8 Nd4 Nxd4 Qxd4
  - +0.25: Be6 h4 Bxc3 Qxc3 Rg8 f3 Nge5 O-O-O Qb6 Kb1
  - +0.32: Bxc3 Qxc3 Nge5 Qe3 Qc7 O-O-O Be6 Kb1 Rg8 h4
  - +0.40: Rg8 f3 Bxc3 Qxc3 Nge5 Bf2 Be6 O-O-O Rc8 Kb1
- Fascia: 50 partite; vince il Bianco 46.0%, patta 14.0%, vince il Nero 40.0%
- Mosse più giocate: Be6 70.0%, b5 14.0%, Nge5 8.0%, h5 4.0%, e6 2.0%
- La tua mossa: **Nge5** (regola: migliore)
  - Base (mossa): Il cavallo occupa e5, una casa del centro [[f:1]]. La casa g4 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo occupa e5, una casa del centro [[f:1]]. La casa g4 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b7b5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su la mossa [[l:P:g4e5]] si gioca nell'8% dei casi [[f:6]]. Per l'analisi la risposta è [[l:Q:h2h4]] [[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"g4e5"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"g4e5"} [3] {"pos":"r1bqk2r/1p2ppb1/p1np3p/4n1p1/4P3/1NN3B1/PPPQ1PPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"g4e5"} [5] {"a":"g4e5","b":"b7b5","distacco":"minimo","pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":8,"pos":"r1bqk2r/1p2ppb1/p1np3p/6p1/4P1n1/1NN3B1/PPPQ1PPP/R3KB1R b KQkq -","type":"frequenza","uci":"g4e5"} [7] {"pos":"r1bqk2r/1p2ppb1/p1np3p/4n1p1/4P3/1NN3B1/PPPQ1PPP/R3KB1R w KQkq -","type":"migliore","uci":"h2h4"}

## Posizione 281: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Qd2 Nbd7 10. O-O-O Rc8 11. Kb1

- FEN: `2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.17: Be7 a3 b5 h3 h4 f4 Qc7 Bd3 Nb6 f5
  - +0.25: b5 Nd5 Bxd5 exd5 Nb6 Qa5 Nbxd5 Bf2 Qc7 Qxc7
  - +0.42: Qc7 Nd5 Nxd5 exd5 Bf5 Rc1 Nf6 Bd3 Bxd3 Qxd3
  - +0.71: Nb6 f4 Qc7 h3 Be7 Qf2 Nbd7 Bd3 b5 Rhf1
  - +0.76: g6 Be2 b5 Rhf1 Be7 f4 Bc4 Rde1 Rb8 Qd1
- Fascia: 115 partite; vince il Bianco 48.7%, patta 5.2%, vince il Nero 46.1%
- Mosse più giocate: Be7 48.7%, b5 39.1%, Qc7 10.4%, Nb6 0.9%, g6 0.9%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b7b5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8e7]] compare nel 48,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:c3d5]], che compare nel 37,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","type":"effetto","uci":"f8e7"} [3] {"pos":"2rqk2r/1p1nbpp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R w k -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"b7b5","distacco":"minimo","pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":48.69565217391305,"pos":"2rqkb1r/1p1n1pp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R b k -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":5,"percent":37.117903930131,"pos":"2rqk2r/1p1nbpp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R w k -","top":true,"type":"frequenza","uci":"c3d5"} [8] {"pos":"2rqk2r/1p1nbpp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R w k -","type":"migliore","uci":"h2h3"}

## Posizione 282: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O Be7 10. Rhe1 O-O 11. e5

- FEN: `r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - 0.00: dxe5 Nxe5 Qxd4 Rxd4 Rfc8 Nxc6 Rxc6 Ne4 e5 Rd3
  - +0.16: Bxf3 gxf3 dxe5 Qxe5 Qb8 Qxb8 Raxb8 Ne4 Rfc8 Nxf6+
  - +0.24: Nd5 Bxe7 Qxe7 exd6 Qxd6 Ne5 Rfd8 g3 b6 Nxc6
  - +1.19: Nd7 Bxe7 Qxe7 Qxd6 Qxd6 Rxd6 Rfd8 Ne4 Kf8 b3
  - +1.90: Nh5 Bxe7 Qxe7 exd6 Qf6 Ne5 Bxg2 Rg1 Bc6 Nxc6
- Fascia: 57 partite; vince il Bianco 36.8%, patta 21.1%, vince il Nero 42.1%
- Mosse più giocate: dxe5 93.0%, Bxf3 5.3%, Nd5 1.8%
- La tua mossa: **dxe5** (regola: migliore)
  - Base (mossa): Il Nero prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d6, la mossa dà più spazio all'alfiere in e7 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d6, la mossa dà più spazio all'alfiere in e7 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c6f3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d6e5]] compare nel 93% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f3e5]], compare nel 67,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","type":"effetto","uci":"d6e5"} [2] {"kind":"apre","params":{"pezzi":"be7 qd8"},"pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","type":"effetto","uci":"d6e5"} [3] {"pos":"r2q1rk1/pp2bppp/2b1pn2/4p1B1/3Q4/2N2N2/PPP2PPP/2KRR3 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","type":"migliore","uci":"d6e5"} [5] {"a":"d6e5","b":"c6f3","distacco":"piccolo","pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":92.98245614035088,"pos":"r2q1rk1/pp2bppp/2bppn2/4P1B1/3Q4/2N2N2/PPP2PPP/2KRR3 b - -","top":true,"type":"frequenza","uci":"d6e5"} [7] {"level":5,"percent":67.9245283018868,"pos":"r2q1rk1/pp2bppp/2b1pn2/4p1B1/3Q4/2N2N2/PPP2PPP/2KRR3 w - -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"r2q1rk1/pp2bppp/2b1pn2/4p1B1/3Q4/2N2N2/PPP2PPP/2KRR3 w - -","type":"migliore","uci":"f3e5"}

## Posizione 283: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. e5 dxe5 11. fxe5 h6

- FEN: `rnb1kb1r/1p3pp1/p3pn1p/4P1B1/3N4/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - 0.00: Bh4 Nfd7 Ne4 Qxa2 Rd1 Qd5 Qe3 Qxe5 Be2 Bc5
  - -0.42: Bf4 g5 Bg3 Nh5 Bf2 Nd7 Nb3 Bg7 h4 Bxe5
  - -0.78: Bxf6 gxf6 exf6 Nd7 Ne4 Qxa2 Rd1 Qd5 Qe3 Qe5
  - -1.16: Be3 Ng4 Bf4 Qa5 Be2 Nxe5 O-O Be7 Nb3 Qc7
  - -1.26: Rb3 Qa5 Bf4 g5 Bg3 Nh5 Bf2 Nd7 Be2 Nf4
- Fascia: 13 partite; vince il Bianco 46.2%, patta 0.0%, vince il Nero 53.8%
- Mosse più giocate: Bh4 76.9%, Bxf6 15.4%, exf6 7.7%
- Fine della linea: dati-insufficienti

## Posizione 284: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Be3 Ng4 7. Bg5 h6 8. Bh4 g5 9. Bg3 Bg7 10. Qd2 Nc6 11. Nb3 Nge5

- FEN: `r1bqk2r/1p2ppb1/p1np3p/4n1p1/4P3/1NN3B1/PPPQ1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.17: h4 gxh4 Rxh4 b5 O-O-O Rb8 Nd4 Nxd4 Qxd4 Rg8
  - 0.00: f3 b5 Bf2 Rb8 Be2 Be6 h4 Rg8 Nd4 Qa5
  - 0.00: Nd5 b5 Ne3 Be6 Bxe5 Nxe5 Nd4 Qb6 c3 Rb8
  - -0.11: O-O-O b5 h4 Nc4 Qd5 Qb6 Bxc4 Be6 Bxb5 axb5
  - -0.18: Nd1 a5 a4 Be6 Ra3 Rc8 h4 Nc4 Bxc4 Bxc4
- Fascia: 4 partite; vince il Bianco 25.0%, patta 25.0%, vince il Nero 50.0%
- Mosse più giocate: h4 75.0%, O-O-O 25.0%
- Fine della linea: dati-insufficienti

## Posizione 285: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. f3 e5 7. Nb3 Be6 8. Be3 h5 9. Qd2 Nbd7 10. O-O-O Rc8 11. Kb1 Be7

- FEN: `2rqk2r/1p1nbpp1/p2pbn2/4p2p/4P3/1NN1BP2/PPPQ2PP/1K1R1B1R w k -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.11: h3 h4 Bd3 Qc7 f4 b5 Qf2 b4 Nd5 Nxd5
  - +0.10: f4 b5 h3 Qc7 Bd3 h4 Qf2 b4 Nd5 Nxd5
  - +0.10: Bd3 b5 h3 h4 f4 Qc7 Qf2 b4 Nd5 Nxd5
  - 0.00: g3 b5 Nd5 Nxd5 exd5 Bf5 Bd3 Bxd3 Qxd3 O-O
  - 0.00: a3 b5 f4 O-O h3 Rxc3 Qxc3 Nxe4 Qe1 Bh4
- Fascia: 229 partite; vince il Bianco 45.0%, patta 6.6%, vince il Nero 48.5%
- Mosse più giocate: Nd5 37.1%, h3 20.5%, Be2 10.0%, Bd3 7.0%, h4 7.0%
- Fine della linea: copertura

## Posizione 286: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Qxd4 Nc6 6. Bb5 Bd7 7. Bxc6 Bxc6 8. Bg5 e6 9. O-O-O Be7 10. Rhe1 O-O 11. e5 dxe5

- FEN: `r2q1rk1/pp2bppp/2b1pn2/4p1B1/3Q4/2N2N2/PPP2PPP/2KRR3 w - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.01: Nxe5 Bxg2 Rg1 Qxd4 Rxd4 h6 Bd2 Bh3 Bxh6 Nh5
  - -0.13: Qh4 Qc7 Nxe5 Rfd8 Qc4 Rxd1+ Nxd1 Ne4 Bxe7 Qxe5
  - -0.16: Qxe5 Qb6 Nd4 Rad8 Nxc6 Qxc6 f3 h6 Bf4 Rc8
  - -0.84: Qe3 Nd7 Bxe7 Qxe7 Nxe5 Nxe5 Qxe5 Bxg2 Rg1 f6
  - -1.69: Rxe5 h6 Bf4 b5 Qxd8 Rfxd8 Nd4 Bxg2 Rxb5 Ng4
- Fascia: 53 partite; vince il Bianco 37.7%, patta 22.6%, vince il Nero 39.6%
- Mosse più giocate: Nxe5 67.9%, Qh4 24.5%, Qxd8 3.8%, Qxe5 3.8%
- Fine della linea: copertura
