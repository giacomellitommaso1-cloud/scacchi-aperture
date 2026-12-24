# Scheda dei fatti: Indian Defense (Nero, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b2-indian-defense-d2d4` (classica-tattica), albero `b2-indian-defense-d2d4`
- Metriche: solidità 4 cp, popolarità 10.3%, posizioni da imparare 11, copertura alla mossa 5 0.4%, S 0.38, T 0.00
- Contro: Scelta meno comune: i giocatori della tua fascia fanno queste mosse di partenza con una frequenza del 10%, contro una del 57% per «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b2-indian-defense-d2d4","type":"metrica","value":0.10287150527497141} [2] {"metric":"popularity","treeId":"b2-queen-s-pawn-game-d2d4","type":"metrica","value":0.5721341711635571}
- Contro: Cambi mosse più spesso: le tue prime 5 mosse sono le stesse solo nel 38% delle linee, contro il 78% di «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b2-indian-defense-d2d4","type":"metrica","value":0.3777610676047163} [2] {"metric":"S","treeId":"b2-queen-s-pawn-game-d2d4","type":"metrica","value":0.7784040005454961}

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
- Avversario: **d4** (20.9%, 11842812 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:e2e4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 20,9% delle partite di questa fascia [[f:8]]. Aspettati soprattutto [[l:Q:d7d5]], la risposta più giocata del Nero: compare nel 57,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:g8f6]] [[f:10]], che porta in gioco il cavallo [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"43219de980","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":20.89914626258727,"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 11842813 partite; vince il Bianco 51.0%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: d5 57.2%, Nf6 10.3%, e6 8.2%, e5 7.4%, d6 3.3%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Indiana» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Indiana» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:g8f6]] si gioca nel 10,3% dei casi [[f:7]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:c1f4]], che compare nel 25% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"057e31846b","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":10.287150527497142,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":24.980320320205045,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [10] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 2: 1. d4 Nf6

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.15: Nf3 e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6
  - +0.12: c4 e6 g3 Bb4+ Nd2 d5 Bg2 O-O Nf3 a5
  - +0.11: Bf4 e6 Nf3 c5 e3 d5 Nbd2 Qb6 Rb1 Bd6
- Fascia: 1215721 partite; vince il Bianco 47.8%, patta 4.0%, vince il Nero 48.2%
- Mosse più giocate: Bf4 25.0%, c4 20.6%, Nf3 16.6%, Nc3 14.7%, e3 8.7%
- Avversario: **Bf4** (25.0%, 303691 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Indian Defense: Accelerated London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Indian Defense: Accelerated London System» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:c1f4]] compare nel 25% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero: compare nel 31,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"c2bf71286c","pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1f4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":24.980320320205045,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":2,"percent":31.38436782822021,"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **c4** (20.6%, 251041 partite, solida)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Il pedone in c4 controlla la casa d5: se il cavallo in f6 si mette lì, può essere preso [[f:3]]. Questa mossa porta alla posizione chiamata «Indian Defense: Normal Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nelle partite di questa fascia la mossa [[l:P:c2c4]] si gioca nel 20,6% dei casi [[f:8]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,4% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"ef0bec5811","pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":20.649556929591576,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c4"} [9] {"level":2,"percent":33.40489496865677,"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"}
- Avversario: **Nf3** (16.6%, 201381 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 16,6% delle partite di questa fascia [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"38b3fb75bc","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.56473812659319,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Nc3** (14.7%, 178311 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:b1c3]] si gioca nel 14,7% dei casi [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"b1c3","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":14.66709878335572,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":2,"percent":33.315676809156635,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 3: 1. d4 Nf6 2. Bf4

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: d5 e3 e6 Nf3 c5 c3 Bd6 Bb5+ Nc6 O-O
  - 0.00: e6 e3 d5 Nf3 c5 c3 Bd6 Nbd2 O-O dxc5
  - +0.07: g6 e3 Bg7 c3 O-O Nf3 Nh5 Bg5 d5 Nbd2
- Fascia: 303272 partite; vince il Bianco 48.4%, patta 4.0%, vince il Nero 47.6%
- Mosse più giocate: g6 31.4%, d5 24.3%, d6 15.0%, e6 11.9%, Nc6 8.5%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:d7d5]] si vede nel 24,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco: compare nel 58,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b1d2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":24.27227043709937,"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":2,"percent":58.43445399451574,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [10] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 4: 1. d4 Nf6 2. c4

- FEN: `rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: e6 g3 Bb4+ Bd2 Be7 Bg2 O-O Nf3 d5 Qc2
  - +0.24: c6 Nf3 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.32: g6 f3 d6 e4 Bg7 Be3 c5 Nc3 O-O Nge2
  - +0.42: Nc6 Nf3 e6 a3 g6 b4 d6 e3 Bg7 Be2
  - +0.43: d6 Nc3 g6 h3 Bg7 e4 e5 d5 Nbd7 Bd3
- Fascia: 261779 partite; vince il Bianco 49.9%, patta 3.8%, vince il Nero 46.3%
- Mosse più giocate: g6 33.4%, d5 23.3%, e6 20.6%, d6 8.7%, Nc6 3.1%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Indian Defense: West Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Indian Defense: West Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata della tua fascia in questa posizione, nel 33,4% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco: compare nel 59,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:h2h4]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"02fe1e4433","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.40489496865677,"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":59.47594407134207,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"}

## Posizione 5: 1. d4 Nf6 2. Nf3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.11: d5 c4 e6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.20: e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.22: g6 c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3
  - +0.23: c6 c4 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.23: b6 g3 e6 c4 Ba6 b3 d5 Bg2 Nbd7 O-O
- Fascia: 234408 partite; vince il Bianco 47.4%, patta 4.2%, vince il Nero 48.4%
- Mosse più giocate: g6 33.1%, d5 30.9%, e6 13.0%, Nc6 8.3%, d6 7.7%
- La tua mossa: **g6** (regola: identita)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata della tua fascia in questa posizione, nel 33,1% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco (nel 23,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"d6a7b54507","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 6: 1. d4 Nf6 2. Nc3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.11: d5 Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O h3
  - +0.30: e6 e4 d5 e5 Nfd7 f4 c5 Nf3 Be7 Be3
  - +0.40: g6 e4 d6 Bf4 Bg7 Qd2 c6 Nf3 O-O h4
  - +0.46: d6 e4 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O a4
  - +0.64: c5 d5 d6 e4 e6 Nge2 exd5 Nxd5 Nxd5 Qxd5
- Fascia: 183124 partite; vince il Bianco 48.7%, patta 3.9%, vince il Nero 47.4%
- Mosse più giocate: g6 33.3%, d5 33.3%, e6 14.7%, Nc6 5.9%, d6 5.9%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. La mossa [[l:P:d7d5]] compare nel 33,3% delle partite di questa fascia [[f:8]]. La risposta più giocata del Bianco, [[l:Q:c1f4]], compare nel 43,8% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"6038c084a1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":33.259976846289945,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":43.801482541633284,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 7: 1. d4 Nf6 2. Bf4 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nd2 c5 e3 e6 Ngf3 Qb6 Rb1 cxd4 exd4 Bd7
  - +0.10: Nf3 c5 e3 e6 Nbd2 Qb6 Rb1 Bd7 dxc5 Bxc5
  - +0.10: e3 e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7
  - 0.00: c3 c5 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: h3 c5 e3 cxd4 exd4 Bf5 Nf3 Nc6 Bb5 Rc8
- Fascia: 433970 partite; vince il Bianco 51.8%, patta 4.3%, vince il Nero 43.9%
- Mosse più giocate: e3 58.4%, Nf3 23.0%, Nc3 11.4%, h3 1.8%, Nd2 1.5%
- Avversario: **e3** (58.4%, 253588 partite, solida)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1d2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata della tua fascia in questa posizione, nel 58,4% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero: compare nel 31,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":58.43445399451574,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":31.649507326932795,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 8: 1. d4 Nf6 2. c4 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.28: h4 c6 Nc3 d5 cxd5 cxd5 Bf4 Bg7 e3 Nc6
  - +0.17: e3 Bg7 Be2 O-O Nf3 b6 O-O Bb7 Nc3 d5
  - +0.17: Nf3 Bg7 Nc3 d5 Qb3 dxc4 Qxc4 O-O e4 a6
  - +0.16: Nc3 d5 Bg5 Ne4 cxd5 Nxg5 h4 Ne4 Nxe4 Qxd5
  - +0.13: h3 Bg7 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
- Fascia: 90830 partite; vince il Bianco 47.8%, patta 4.0%, vince il Nero 48.2%
- Mosse più giocate: Nc3 59.5%, Nf3 17.1%, e3 7.3%, Bg5 4.2%, Bf4 2.6%
- Avversario: **Nc3** (59.5%, 54022 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Indiana di Re» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Indiana di Re» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:h2h4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b1c3]] è la scelta più giocata della tua fascia in questa posizione, nel 59,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8g7]], la risposta più giocata del Nero: compare nell'87,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:9]], che attacca il pedone in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"1f603578a1","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":59.47594407134207,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":87.64169497586268,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 9: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 81313 partite; vince il Bianco 44.9%, patta 4.2%, vince il Nero 50.9%
- Mosse più giocate: e3 23.5%, Nc3 21.4%, Bf4 20.1%, c4 8.5%, Bg5 7.9%
- Fine della linea: copertura

## Posizione 10: 1. d4 Nf6 2. Nc3 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O Be2 c6
  - -0.11: Nf3 c5 dxc5 Nc6 e3 e6 Bd3 Bxc5 O-O O-O
  - -0.14: e3 a6 Nf3 e6 Bd3 c5 dxc5 Nbd7 O-O Nxc5
  - -0.15: Bg5 Nbd7 Nf3 e6 e4 h6 Bxf6 Nxf6 Qd3 c6
- Fascia: 514252 partite; vince il Bianco 49.0%, patta 4.2%, vince il Nero 46.8%
- Mosse più giocate: Bf4 43.8%, Nf3 22.0%, Bg5 11.4%, e3 6.0%, f3 5.9%
- Fine della linea: copertura

## Posizione 11: 1. d4 Nf6 2. Bf4 d5 3. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.01: c5 dxc5 Nc6 Bb5 Qa5+ Nc3 a6 Bxc6+ bxc6 Nf3
  - +0.03: e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - +0.11: Bf5 Bd3 Bxd3 cxd3 e6 Nc3 c6 Rc1 Be7 h3
  - +0.20: Bg4 Nf3 e6 Nbd2 Bd6 Bxd6 Qxd6 c4 Nbd7 Be2
  - +0.21: g6 c3 Bg7 Nd2 O-O Be2 c5 Ngf3 cxd4 cxd4
- Fascia: 253312 partite; vince il Bianco 52.0%, patta 4.2%, vince il Nero 43.7%
- Mosse più giocate: Nc6 31.6%, e6 22.3%, Bf5 18.8%, c5 4.7%, g6 4.6%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Il pedone, in c5, è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:c7c5]] si vede nel 4,7% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 47,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:b1d2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":4.747110282971198,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [10] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 12: 1. d4 Nf6 2. c4 g6 3. Nc3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2
  - +0.52: d6 Nf3 Bg7 e4 O-O Be2 e5 O-O Bg4 d5
  - +0.53: Bg7 e4 d6 Be2 O-O Be3 Na6 h3 e5 d5
- Fascia: 55930 partite; vince il Bianco 48.9%, patta 4.1%, vince il Nero 47.0%
- Mosse più giocate: Bg7 87.6%, d5 5.8%, d6 4.0%, c6 1.0%, e6 0.7%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Il pedone occupa d5 al centro e controlla la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Difesa Grünfeld» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d6]], resta poco indietro [[f:7]][[f:8]]. Nella tua fascia [[l:P:d7d5]] si vede nel 5,8% delle partite [[f:9]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco (nel 27,4% delle partite) e l'analisi la sceglie anche lei [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"19be6816ef","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [9] {"level":2,"percent":5.817986769175755,"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [10] {"level":2,"percent":27.390268798911194,"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [11] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 13: 1. d4 Nf6 2. Bf4 d5 3. e3 c5

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd2 Nc6 Ngf3 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: dxc5 e6 b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6
- Fascia: 14238 partite; vince il Bianco 44.8%, patta 3.2%, vince il Nero 52.0%
- Mosse più giocate: c3 47.3%, Nf3 21.3%, dxc5 10.8%, c4 4.7%, Bb5+ 4.3%
- Avversario: **c3** (47.3%, 6728 partite, solida)
  - Base (mossa): Lasciando c2, la mossa apre la strada alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando c2, la mossa apre la strada alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:b1d2]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:c2c3]] compare nel 47,3% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero: compare nel 44,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d8b6]] [[f:7]], che attacca il pedone in b2 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [4] {"a":"b1d2","b":"c2c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [6] {"level":2,"percent":44.79727069938328,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [8] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 14: 1. d4 Nf6 2. c4 g6 3. Nc3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5
  - +0.19: cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Bg4
  - +0.11: h3 Bg7 cxd5 Nxd5 Nf3 O-O e4 Nxc3 bxc3 c5
  - +0.11: Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O
  - +0.08: Bd2 c5 cxd5 Nxd5 e4 Nxc3 Bxc3 cxd4 Bxd4 e5
- Fascia: 5878 partite; vince il Bianco 48.0%, patta 3.9%, vince il Nero 48.1%
- Mosse più giocate: Nf3 27.4%, cxd5 21.3%, Bg5 16.0%, e3 14.6%, Bf4 8.1%
- Fine della linea: copertura

## Posizione 15: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Qb6 Qc2 Nc6 Nf3 g6 h3 Bf5 dxc5 Qxc5 Qb3
  - 0.00: Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2 Nd4 Ne4 Qc1
  - 0.00: e6 Nf3 Bd6 Bb5+ Nc6 O-O O-O Bxc6 bxc6 Bxd6
  - +0.14: Bg4 Nf3 Nc6 Nbd2 e6 Qb3 Qc8 Nh4 Bh5 h3
  - +0.21: Bd7 Nd2 Qb6 Ngf3 e6 Qc2 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 7621 partite; vince il Bianco 45.7%, patta 3.0%, vince il Nero 51.2%
- Mosse più giocate: Nc6 44.8%, e6 14.7%, Qb6 11.5%, cxd4 10.1%, Bf5 7.5%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:d8b6]] si gioca nell'11,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:d1c2]], la risposta più giocata del Bianco: compare nel 26,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1b3]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"a":"d8b6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":11.520797795564887,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"d8b6"} [7] {"level":2,"percent":26.704545454545453,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1c2"} [8] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1b3"}

## Posizione 16: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Qb3 c4 Qc2 g6 Nf3 Bf5 Qc1 Nc6 h3 Bg7
  - -0.05: Qc2 Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7
  - -0.11: Qc1 Nc6 Nf3 Nh5 dxc5 Qxc5 Bc7 d4 Be2 dxe3
  - -0.21: Qe2 Nc6 dxc5 Qxc5 Nf3 g6 Nbd2 a6 Qd1 Bg7
  - -0.21: b3 cxd4 exd4 Bf5 Nf3 e6 a4 Nc6 Be2 h6
- Fascia: 880 partite; vince il Bianco 31.9%, patta 1.5%, vince il Nero 66.6%
- Mosse più giocate: Qc2 26.7%, Qb3 25.6%, b3 19.2%, Nf3 6.7%, Nd2 4.7%
- Avversario: **Qc2** (26.7%, 235 partite, solida)
  - Base (mossa): Con questa mossa la donna in c2 difende il pedone in b2, che la donna in b6 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa la donna in c2 difende il pedone in b2, che la donna in b6 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d1b3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d1c2]] compare nel 26,7% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero (nel 61,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [5] {"a":"d1b3","b":"d1c2","distacco":"minimo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":26.704545454545453,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1c2"} [7] {"level":2,"percent":61.627906976744185,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 17: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.21: Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7 Bd3
  - -0.01: g6 a4 Nc6 a5 Qd8 Bb5 Nh5 dxc5 Bg7 Bg3
  - +0.10: Bd7 Nf3 Nh5 Be5 Nc6 h4 Nf6 Nbd2 e6 Bf4
  - +0.14: Nh5 Be5 Nc6 Be2 Nf6 Nf3 g6 dxc5 Qxc5 Bxf6
  - +0.17: e6 a4 Nc6 Be2 Bd7 Nd2 Rc8 Qb1 h6 Qa2
- Fascia: 258 partite; vince il Bianco 31.8%, patta 1.2%, vince il Nero 67.1%
- Mosse più giocate: Nc6 61.6%, e6 8.1%, g6 7.8%, Bf5 6.6%, cxd4 6.2%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 61,6% delle partite [[f:6]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 45,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"g7g6","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":61.627906976744185,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":45.412844036697244,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 18: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2 Nc6

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 g6 h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5
  - -0.08: Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 e6 Ngf3 Bd7
  - -0.08: Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 e6 Ngf3 Bd7
  - -0.28: Be2 Bf5 dxc5 Bxc2 cxb6 e5 Bg3 axb6 Nf3 Nd7
  - -0.28: Be2 Bf5 dxc5 Bxc2 cxb6 e5 Bg3 axb6 Nf3 Nd7
- Fascia: 218 partite; vince il Bianco 24.8%, patta 1.8%, vince il Nero 73.4%
- Mosse più giocate: Nf3 45.4%, Nd2 27.5%, Bd3 15.6%, b3 2.3%, Na3 1.8%
- Avversario: **Nf3** (45.4%, 99 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro del pedone in c5, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro del pedone in c5, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b1d2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:g1f3]] compare nel 45,4% delle partite [[f:7]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:c8f5]], che compare nel 32,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:9]], che lasciando g7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"b1d2","distacco":"minimo","pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":45.412844036697244,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":32.42718446601941,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [9] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g7g6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 19: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2 Nc6 6. Nf3

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - 0.00: g6 Nbd2 Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3
  - 0.00: Nh5 Be5 f6 dxc5 Qxc5 Bd4 Qa5 b4 Qc7 c4
  - +0.08: cxd4 exd4 Bf5 Qb3 e6 Nbd2 Be7 Nh4 Qxb3 axb3
  - +0.15: Bg4 dxc5 Qxc5 Nbd2 Bxf3 Nxf3 e6 Rc1 Qb6 Bd3
  - +0.21: Bd7 Nbd2 Rc8 dxc5 Qxc5 Qb3 Nh5 Be5 f6 Bd4
- Fascia: 515 partite; vince il Bianco 27.8%, patta 2.7%, vince il Nero 69.5%
- Mosse più giocate: Bf5 32.4%, Nh5 19.2%, g6 17.1%, cxd4 8.2%, Bg4 8.2%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f6h5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:g7g6]] compare nel 17,1% delle partite di questa fascia [[f:5]]. La risposta più giocata del Bianco, [[l:Q:b1d2]], compare nel 40,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"f6h5","distacco":"minimo","pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":17.0873786407767,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":2,"percent":40.21739130434783,"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1d2"}

## Posizione 20: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6

- FEN: `r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.01: Nbd2 Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3 f5
  - 0.00: h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5 Be3 f5
  - -0.08: a4 Bg7 Nbd2 Bf5 dxc5 Qxc5 Qb3 O-O Qb5 Qb6
  - -0.13: Na3 Bg7 Be2 a6 O-O O-O h3 Bf5 Qb3 Qa7
  - -0.22: Be2 Nh5 Be5 f6 Bg3 cxd4 cxd4 e5 Nc3 Bf5
- Fascia: 92 partite; vince il Bianco 23.9%, patta 2.2%, vince il Nero 73.9%
- Mosse più giocate: Nbd2 40.2%, Be2 16.3%, Bd3 13.0%, Ne5 8.7%, h3 7.6%
- Avversario: **Nbd2** (40.2%, 37 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in d2, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in d2, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b1d2]] compare nel 40,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8g7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [4] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"h2h3","distacco":"minimo","pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.21739130434783,"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [8] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8g7"} [9] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 21: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6 7. Nbd2

- FEN: `r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3 f5 Nb3
  - +0.04: Nh5 Be5 f6 dxc5 Qxc5 Nb3 Qb6 Bd4 Nxd4 cxd4
  - +0.18: Bf5 dxc5 Qxc5 Qb3 Na5 Qd1 Qc8 Nd4 a6 Qa4+
  - +0.22: cxd4 exd4 Nh5 Be3 Bg7 Be2 Qc7 Nb3 Nf4 Bf1
  - +0.25: Bd7 h3 Bg7 a4 Bf5 dxc5 Qxc5 Qb3 O-O g4
- Fascia: 49 partite; vince il Bianco 26.5%, patta 2.0%, vince il Nero 71.4%
- Mosse più giocate: Bf5 57.1%, Bg7 32.7%, Nh5 10.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f6h5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:f8g7]] si vede nel 32,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"f6h5","distacco":"minimo","pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":32.6530612244898,"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"frequenza","uci":"f8g7"} [7] {"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 22: 1. d4 Nf6 2. Bf4 d5 3. e3 c5 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6 7. Nbd2 Bg7

- FEN: `r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.08: h3 O-O Be2 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.09: h3 O-O Be2 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.10: Be2 O-O h3 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.10: Be2 O-O h3 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.13: a4 Bf5 dxc5 Qxc5 Qb3 O-O Qb5 Nd7 Nb3 Bxc3+
- Fascia: 17 partite; vince il Bianco 29.4%, patta 0.0%, vince il Nero 70.6%
- Mosse più giocate: Bd3 35.3%, Be2 23.5%, b3 17.6%, Ne5 11.8%, c4 5.9%
- Fine della linea: dati-insufficienti
