# Scheda dei fatti: Sicilian Defense (Nero, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b2-sicilian-defense-e2e4` (classica-tattica), albero `b2-sicilian-defense-e2e4`
- Metriche: solidità -13 cp, popolarità 7.7%, posizioni da imparare 21, copertura alla mossa 5 3.2%, S 0.21, T 0.03
- Contro: Scelta meno comune: i giocatori della tua fascia fanno queste mosse di partenza con una frequenza dell'8%, contro una del 60% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b2-sicilian-defense-e2e4","type":"metrica","value":0.07667651391690104} [2] {"metric":"popularity","treeId":"b2-king-s-pawn-game-e2e4","type":"metrica","value":0.600237314154908}
- Contro: Meno prevedibile: solo il 3% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 16% di «Rispondere 1...e5 a 1.e4» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b2-sicilian-defense-e2e4","type":"metrica","value":0.03234844586458836} [2] {"metric":"coverage5","treeId":"b2-king-s-pawn-game-e2e4","type":"metrica","value":0.1583041145372115}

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
- Avversario: **e4** (68.8%, 38973655 partite, solida)
  - Base (mossa): Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Apertura di pedone di Re» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:e2e4]] è la scelta più giocata della tua fascia in questa posizione, nel 68,8% delle partite [[f:8]]. La risposta più giocata del Nero, [[l:Q:e7e5]], compare nel 60% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"openingId":"596d40279b","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":68.7772562996538,"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"level":2,"percent":60.0237314154908,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [10] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"}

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
- La tua mossa: **c5** (regola: identita)
  - Base (mossa): Da c5 il pedone controlla la casa d4 al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Da c5 il pedone controlla la casa d4 al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Siciliana» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:e7e5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nella tua fascia [[l:P:c7c5]] si vede nel 7,7% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco (nel 40,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"c7c5","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":7.667651391690105,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 2: 1. e4 c5

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
  - +0.27: Nc3 d6 Nf3 e5 Bc4 Be7 d3 Nc6 O-O Nf6
  - +0.07: Be2 Nc6 Nf3 Nf6 Nc3 e5 O-O Be7 Re1 O-O
- Fascia: 2980059 partite; vince il Bianco 46.6%, patta 3.7%, vince il Nero 49.7%
- Mosse più giocate: Nf3 40.9%, Bc4 19.0%, d4 11.7%, Nc3 9.3%, c3 3.8%
- Avversario: **Nf3** (40.9%, 1218378 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata della tua fascia in questa posizione, nel 40,9% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 47,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che controlla la casa e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"1c0bde5867","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **Bc4** (19.0%, 567497 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Bowdler Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Bowdler Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:f1c4]] si gioca nel 19% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero: compare nel 35,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"4a5ef2078c","pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"f1c4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":19.043146461194222,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [8] {"level":2,"percent":35.59265194891382,"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **d4** (11.7%, 349246 partite, solida)
  - Base (mossa): Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. Questa mossa porta alla posizione chiamata «Gambetto Smith-Morra» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:7]][[f:8]]. La mossa [[l:P:d2d4]] compare nell'11,7% delle partite di questa fascia [[f:9]]. La risposta più giocata del Nero, [[l:Q:c5d4]], compare nel 71,5% delle partite ed è anche quella dell'analisi [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"openingId":"d9824d8f36","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"a":"g1f3","b":"d2d4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [9] {"level":2,"percent":11.719432400499453,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [10] {"level":2,"percent":71.53436085654455,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [11] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **Nc3** (9.3%, 275785 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia [[l:P:b1c3]] si vede nel 9,3% delle partite [[f:8]]. La risposta più giocata del Nero, [[l:Q:b8c6]], compare nel 44,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"1dee9e87de","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":9.254346977694066,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":44.246812586188895,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 3: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 1229375 partite; vince il Bianco 48.1%, patta 3.7%, vince il Nero 48.2%
- Mosse più giocate: Nc6 47.5%, d6 24.2%, e6 13.8%, g6 5.2%, a6 2.8%
- La tua mossa: **d6** (regola: identita)
  - Base (mossa): Il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Il pedone in d6 controlla la casa e5: se il cavallo in f3 si mette lì, può essere preso [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Modern Variations» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:7]][[f:8]]. Nelle partite di questa fascia la mossa [[l:P:d7d6]] si gioca nel 24,2% dei casi [[f:9]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 32,6% delle partite [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [5] {"openingId":"22a0c7e80c","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [8] {"a":"d7d6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":2,"percent":24.157071682765633,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [10] {"level":2,"percent":32.55593877564479,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"}

## Posizione 4: 1. e4 c5 2. Bc4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: e6 Nf3 Nf6 Nc3 Nc6 d4 d5 exd5 exd5 Bb5
  - 0.00: Nc6 Nf3 e6 d4 Nf6 Nc3 d5 exd5 exd5 Bb5
  - 0.00: a6 d4 cxd4 Nf3 Qc7 Qxd4 Nc6 Qe3 e6 O-O
  - 0.00: Nf6 e5 d5 Bb5+ Bd7 Be2 Ng8 c3 d4 d3
  - +0.08: d6 Nf3 Nf6 Nc3 e6 d4 cxd4 Nxd4 a6 a4
- Fascia: 566572 partite; vince il Bianco 45.2%, patta 3.5%, vince il Nero 51.3%
- Mosse più giocate: Nc6 35.6%, e6 32.6%, d6 15.8%, g6 4.6%, Nf6 4.0%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se l'alfiere in c4 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:e7e6]] si vede nel 32,6% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 40,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c4","da":"e6","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":32.566558177954434,"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":2,"percent":40.73724057462951,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 5: 1. e4 c5 2. d4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: cxd4 Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3
  - +0.60: e6 d5 Nf6 Nc3 d6 Nf3 exd5 exd5 Be7 Be2
  - +0.76: g6 dxc5 Bg7 Nc3 Bxc3+ bxc3 Nf6 e5 Ne4 Bc4
  - +0.80: a6 d5 g6 c4 Bg7 Nc3 d6 Bd3 e6 Nf3
  - +1.00: d5 dxc5 Nf6 exd5 Qxd5 Qxd5 Nxd5 Bc4 Be6 Nf3
- Fascia: 355288 partite; vince il Bianco 46.5%, patta 3.7%, vince il Nero 49.8%
- Mosse più giocate: cxd4 71.5%, e6 9.6%, d6 5.3%, Nc6 4.6%, b6 2.9%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e7e6]], la differenza è sensibile [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:c5d4]] compare nel 71,5% delle partite [[f:5]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:d1d4]]: la trovi nel 77,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:7]], che attacca il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"e7e6","distacco":"sensibile","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":71.53436085654455,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":77.34043684216743,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 6: 1. e4 c5 2. Nc3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.19: Nc6 Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4
  - +0.22: a6 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Nb3
  - +0.27: d6 Nf3 a6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Nd5
- Fascia: 277733 partite; vince il Bianco 45.8%, patta 3.8%, vince il Nero 50.4%
- Mosse più giocate: Nc6 44.2%, d6 20.0%, e6 16.5%, g6 6.1%, a6 4.4%
- La tua mossa: **Nc6** (regola: identita)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata della tua fascia in questa posizione, nel 44,2% delle partite [[f:7]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:g1f3]], che compare nel 50,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1e2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"fb842f0b39","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":44.246812586188895,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":50.11528152318259,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 7: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 303278 partite; vince il Bianco 47.2%, patta 3.9%, vince il Nero 48.9%
- Mosse più giocate: Bc4 32.6%, d4 30.3%, Nc3 16.0%, Bb5+ 6.8%, c3 5.1%
- Avversario: **Bc4** (32.6%, 98735 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:b1c3]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:f1c4]] è la scelta più giocata della tua fascia in questa posizione, nel 32,6% delle partite [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 33,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1c4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":32.55593877564479,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":2,"percent":33.943120558686594,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **d4** (30.3%, 91799 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia [[l:P:d2d4]] si vede nel 30,3% delle partite [[f:8]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:c5d4]]: la trovi nel 79,5% delle partite [[f:9]]. L'analisi risponde con [[l:Q:g8f6]] [[f:10]], che attacca il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"4ee5622982","pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":30.268928178107213,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":79.53172675758142,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [10] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Nc3** (16.0%, 48625 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:b1c3]] si gioca nel 16% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero: compare nel 37,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.033144507679424,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":37.758350871512604,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 8: 1. e4 c5 2. Bc4 e6

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf3 a6 d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5
  - -0.07: Qe2 Be7 Nf3 d5 Bb5+ Kf8 c3 dxe4 Qxe4 a6
  - -0.09: d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Nf3 Be7 O-O Qc7
  - -0.14: c3 Nc6 Nf3 d5 exd5 exd5 Bb5 a6 Bxc6+ bxc6
  - -0.22: Nc3 a6 a4 Nf6 d3 d5 Bb3 Nc6 Nf3 Be7
- Fascia: 189409 partite; vince il Bianco 43.4%, patta 3.5%, vince il Nero 53.0%
- Mosse più giocate: Nf3 40.7%, Nc3 14.3%, d3 13.8%, d4 7.6%, Qf3 6.6%
- Avversario: **Nf3** (40.7%, 77160 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata della tua fascia in questa posizione, nel 40,7% delle partite [[f:7]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:b8c6]], che compare nel 28,9% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1e2","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.73724057462951,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":28.870416442118163,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 9: 1. e4 c5 2. d4 cxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3 Bb4
  - 0.00: Qxd4 Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6
  - -0.12: c3 dxc3 Nxc3 Nc6 Nf3 e6 Be2 Nf6 O-O Qc7
  - -0.43: Ne2 Nf6 Qxd4 Nc6 Qd3 d5 exd5 Qxd5 Nec3 Qe5+
  - -0.54: Bd3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Qxd4 Nf6 exd5 Nc6
- Fascia: 253959 partite; vince il Bianco 44.0%, patta 3.6%, vince il Nero 52.4%
- Mosse più giocate: Qxd4 77.3%, c3 12.4%, Nf3 7.6%, Bc4 1.1%, Bd3 0.3%
- Avversario: **Qxd4** (77.3%, 196413 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Da d4 la donna protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d1d4]] compare nel 77,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero: compare nel 90,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":77.34043684216743,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":2,"percent":90.9417853577032,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 10: 1. e4 c5 2. Nc3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: Nge2 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - +0.20: Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - 0.00: Bb5 Nd4 Nf3 a6 Bd3 e6 O-O Nc6 Be2 Nd4
  - 0.00: g3 g6 Nge2 Bg7 d3 e6 Bg2 d6 Be3 Nge7
  - 0.00: a4 e6 Nf3 d5 exd5 exd5 Bb5 Ne7 d4 a6
- Fascia: 122743 partite; vince il Bianco 45.2%, patta 3.8%, vince il Nero 51.0%
- Mosse più giocate: Nf3 50.1%, Bc4 19.3%, Bb5 9.4%, f4 6.4%, d3 5.3%
- Avversario: **Nf3** (50.1%, 61513 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata della tua fascia in questa posizione, nel 50,1% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 23,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:8]], che occupa la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":50.11528152318259,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":2,"percent":23.532379614254694,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [9] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"}

## Posizione 11: 1. e4 c5 2. Nf3 d6 3. Bc4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 e6 O-O a6 d4 cxd4 Nxd4 Be7 a4
  - +0.13: e6 O-O Nf6 Re1 Nc6 Bf1 Be7 c3 e5 d4
  - +0.23: a6 O-O Nf6 Re1 e6 Bf1 Be7 c3 O-O d4
  - +0.28: Nc6 d4 cxd4 Nxd4 e5 Nf3 Be6 Bd5 Nf6 c4
  - +0.33: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 d5 Bb5+
- Fascia: 130592 partite; vince il Bianco 46.8%, patta 3.7%, vince il Nero 49.5%
- Mosse più giocate: Nf6 33.9%, Nc6 21.3%, e6 19.0%, g6 5.9%, a6 5.6%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata della tua fascia in questa posizione, nel 33,9% delle partite [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco (nel 28,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":33.943120558686594,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":28.101215115502736,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 12: 1. e4 c5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.28: cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.93: Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2 Nc6 Nb3
  - +0.94: Nd7 d5 g6 Nc3 Bg7 Be2 Ne5 Nxe5 Bxe5 O-O
  - +0.98: Qa5+ Bd2 Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2
- Fascia: 96354 partite; vince il Bianco 49.7%, patta 3.9%, vince il Nero 46.4%
- Mosse più giocate: cxd4 79.5%, Nc6 4.8%, Nf6 4.4%, b6 2.8%, Bg4 1.8%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c5d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g8f6]] compare nel 4,4% delle partite di questa fascia [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco (nel 34,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"c5d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":4.440915789692177,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":34.35840707964602,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 13: 1. e4 c5 2. Nf3 d6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: a6 d4 cxd4 Nxd4 Nf6 Be2 e5 Nb3 Be7 O-O
  - +0.18: Nf6 d4 cxd4 Nxd4 a6 Be2 e5 Nb3 Be7 O-O
  - +0.22: e5 Bc4 Nc6 d3 h6 O-O Be7 Nd5 Nf6 c3
- Fascia: 74124 partite; vince il Bianco 45.1%, patta 4.1%, vince il Nero 50.8%
- Mosse più giocate: Nf6 37.8%, Nc6 27.6%, a6 9.5%, g6 8.1%, e6 5.2%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a7a6]] compare nel 9,5% delle partite di questa fascia [[f:5]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco: compare nel 41,2% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":9.502994981382548,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":2,"percent":41.23228038843621,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 14: 1. e4 c5 2. Bc4 e6 3. Nf3

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.07: a6 d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5 c3
  - 0.00: Nf6 Nc3 Nc6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: Nc6 Nc3 Nf6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: d5 exd5 exd5 Bb5+ Nc6 Nc3 Qe7+ Qe2 Qxe2+ Nxe2
  - 0.00: Be7 Nc3 Nc6 O-O d6 d4 cxd4 Nxd4 Nf6 Be3
- Fascia: 135457 partite; vince il Bianco 44.4%, patta 3.6%, vince il Nero 52.0%
- Mosse più giocate: Nc6 28.9%, a6 24.3%, d5 24.2%, Nf6 9.2%, d6 3.7%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite di questa fascia la mossa [[l:P:a7a6]] si gioca nel 24,3% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco: compare nel 23,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"a6","pezzo":"b"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":24.302915316299636,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":2,"percent":23.272360166334156,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 15: 1. e4 c5 2. d4 cxd4 3. Qxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Nc6 Qd3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - 0.00: Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - +0.10: d6 Nc3 Nc6 Qd2 e6 b3 Nf6 Bb2 d5 exd5
- Fascia: 196308 partite; vince il Bianco 42.8%, patta 3.8%, vince il Nero 53.4%
- Mosse più giocate: Nc6 90.9%, d6 3.3%, Nf6 2.2%, e6 2.1%, a6 0.4%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:g8f6]] si gioca nel 2,2% dei casi [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:e4e5]], che compare nel 41,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d4a4]] [[f:8]], che controlla la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":2.242394604397172,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":2,"percent":41.52445961319681,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"d4a4"} [9] {"kind":"controlla-centro","params":{"case":"d4","da":"a4","pezzo":"q"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"d4a4"}

## Posizione 16: 1. e4 c5 2. Nc3 Nc6 3. Nf3

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: e5 Bc4 Be7 O-O d6 Nd5 Nf6 Nxf6+ Bxf6 c3
  - +0.23: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O Bb3
  - +0.29: e6 d4 cxd4 Nxd4 Qc7 Be3 a6 Qf3 b5 Nxc6
  - +0.30: Qc7 d4 cxd4 Nxd4 e6 Be2 a6 Nxc6 bxc6 Qd3
  - +0.36: a6 d4 cxd4 Nxd4 e6 Be2 Qc7 Nxc6 bxc6 Qd3
- Fascia: 156580 partite; vince il Bianco 45.4%, patta 3.9%, vince il Nero 50.7%
- Mosse più giocate: g6 23.5%, e6 22.2%, d6 19.0%, e5 15.4%, Nf6 11.0%
- La tua mossa: **e5** (regola: identita)
  - Base (mossa): Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Closed, Anti-Sveshnikov Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g7g6]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:e7e5]] compare nel 15,4% delle partite di questa fascia [[f:8]]. Aspettati [[l:Q:f1c4]]: è la risposta più giocata del Bianco (nel 48,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"openingId":"c3a742ac70","pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"g7g6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":15.388299910588838,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e5"} [9] {"level":2,"percent":48.42728548447822,"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 17: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: Nc3 a6 d4 cxd4 Nxd4 e6 O-O Be7 a4 Nc6
  - 0.00: c3 Nxe4 Qa4+ Nd7 Bxf7+ Kxf7 Qxe4 Nf6 Qc4+ e6
  - -0.02: Qe2 Nc6 h3 g6 O-O Bg7 Rd1 O-O d4 cxd4
  - -0.05: d3 e6 O-O Be7 a4 Nc6 Bb3 Na5 Ba2 a6
  - -0.13: Bb5+ Bd7 Bxd7+ Qxd7 d3 e6 h3 Be7 Bf4 Nc6
- Fascia: 44934 partite; vince il Bianco 45.6%, patta 3.7%, vince il Nero 50.7%
- Mosse più giocate: Nc3 28.1%, Ng5 25.3%, d3 24.5%, O-O 7.2%, e5 5.9%
- Avversario: **Nc3** (28.1%, 12627 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b1c3]] compare nel 28,1% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero: compare nel 37,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"c2c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":28.101215115502736,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Ng5** (25.3%, 11384 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in g5 mette sotto tiro il pedone in f7, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in g5 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in g5 mette sotto tiro il pedone in f7, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in g5 [[f:2]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:f3g5]] si gioca nel 25,3% dei casi [[f:7]]. La risposta più giocata del Nero, [[l:Q:e7e6]], compare nell'80,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"g5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f3g5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":25.334935683446837,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"f3g5"} [8] {"level":2,"percent":80.37527973833706,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **d3** (24.5%, 11029 partite, solida)
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:d2d3]] si gioca nel 24,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero: compare nel 40,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":24.54488805804068,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [7] {"level":2,"percent":40.255312400888045,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 18: 1. e4 c5 2. Nf3 d6 3. d4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.39: Nc3 cxd4 Nxd4 a6 f3 e5 Nb3 Be6 Be3 Be7
  - +0.33: dxc5 Nxe4 cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7
  - +0.20: Bb5+ Bd7 Bxd7+ Qxd7 dxc5 Nxe4 cxd6 Nxd6 Nc3 Nc6
  - +0.10: Bd3 cxd4 Nxd4 Nc6 Nxc6 bxc6 O-O g6 h3 Bg7
  - 0.00: e5 dxe5 Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5
- Fascia: 4520 partite; vince il Bianco 54.3%, patta 3.6%, vince il Nero 42.1%
- Mosse più giocate: Nc3 34.4%, dxc5 29.0%, e5 14.8%, d5 5.1%, Bd3 4.3%
- Avversario: **Nc3** (34.4%, 1553 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,4% delle partite [[f:7]]. La risposta più giocata del Nero, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":34.35840707964602,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **dxc5** (29.0%, 1312 partite, solida)
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nella tua fascia [[l:P:d4c5]] si vede nel 29% delle partite [[f:6]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero (nel 46,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c5"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":29.02654867256637,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d4c5"} [7] {"level":2,"percent":46.829640947288006,"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"}

## Posizione 19: 1. e4 c5 2. Nf3 d6 3. Nc3 a6

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: d4 cxd4 Nxd4 Nf6 Be3 e5 Nb3 Be6 h3 Nbd7
  - +0.12: h3 e5 Bc4 b5 Bd5 Ra7 a3 Nf6 d3 Be7
  - +0.12: g3 e5 d3 Nc6 Nd5 g6 h4 h6 Nd2 Nce7
  - +0.10: a4 Bg4 Be2 Nc6 h3 Bxf3 Bxf3 g6 O-O Bg7
- Fascia: 8959 partite; vince il Bianco 45.5%, patta 3.7%, vince il Nero 50.8%
- Mosse più giocate: Bc4 41.2%, d4 31.9%, d3 6.4%, a3 3.3%, Nd5 3.2%
- Fine della linea: copertura

## Posizione 20: 1. e4 c5 2. Bc4 e6 3. Nf3 a6

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5 c3 Nc6
  - 0.00: O-O b5 Be2 Bb7 d3 Nc6 Bf4 Nf6 Nbd2 Be7
  - 0.00: Be2 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 Qc7 Nxc6 bxc6
  - -0.04: Bb3 d5 exd5 exd5 d3 Nf6 O-O Be7 Re1 O-O
  - -0.09: d3 d5 exd5 exd5 Bb3 Nf6 O-O Be7 Re1 O-O
- Fascia: 41603 partite; vince il Bianco 43.9%, patta 3.3%, vince il Nero 52.8%
- Mosse più giocate: O-O 23.3%, d4 16.7%, Nc3 16.5%, d3 14.5%, a4 7.1%
- Fine della linea: copertura

## Posizione 21: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6

- FEN: `rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: Qa4 Nc6 Nc3 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nc3 Nc6 Qa4 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nf3 Nc6 Qd3 d5 exd5 Qxd5 Nc3 Qxd3 Bxd3 Nb4
- Fascia: 4395 partite; vince il Bianco 42.9%, patta 3.3%, vince il Nero 53.8%
- Mosse più giocate: e5 41.5%, Nc3 25.3%, Nf3 7.8%, Bg5 6.5%, Bc4 4.8%
- Avversario: **e5** (41.5%, 1825 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:e4e5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:b8c6]] [[f:2]], che attacca la donna in d4 [[f:3]] e difende il pedone in a7 [[f:4]]. Dopo [[l:P:e4e5]] il Nero ha un leggero vantaggio [[f:5]].
  - Approfondita: Giocare [[l:P:e4e5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:b8c6]] [[f:2]], che attacca la donna in d4 [[f:3]] e difende il pedone in a7 [[f:4]]. Dopo [[l:P:e4e5]] il Nero ha un leggero vantaggio [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:e4e5]] si gioca nel 41,5% dei casi [[f:6]].
  - Fatti: [1] {"minCp":96,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"perdita","uci":"e4e5"} [2] {"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"} [3] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"level":2,"percent":41.52445961319681,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"frequenza","uci":"e4e5"}

## Posizione 22: 1. e4 c5 2. Nc3 Nc6 3. Nf3 e5

- FEN: `r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.33: Bc4 d6 d3 Be7 Nd2 Nf6 Nf1 a6 a4 Bg4
  - +0.25: Nd5 d6 c3 Nf6 Bc4 Be7 d3 O-O Bd2 a6
  - +0.15: Bb5 d6 d3 Nf6 Bg5 Be7 Bc4 Rb8 a4 Nb4
  - +0.11: a4 Nf6 Bb5 d6 d3 Be7 Bg5 O-O Bxf6 Bxf6
- Fascia: 29217 partite; vince il Bianco 47.9%, patta 4.3%, vince il Nero 47.8%
- Mosse più giocate: Bc4 48.4%, Bb5 25.1%, d3 13.3%, Nd5 2.9%, d4 2.7%
- Fine della linea: copertura

## Posizione 23: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e6 d4 cxd4 Nxd4 Be7 a4 O-O O-O Nc6 Be3
  - 0.00: a6 d4 cxd4 Nxd4 e6 a4 Nc6 Be3 Be7 O-O
  - +0.21: Qc7 O-O a6 Nd5 Nxd5 exd5 g6 Be2 Bg7 d4
- Fascia: 29987 partite; vince il Bianco 45.5%, patta 4.0%, vince il Nero 50.5%
- Mosse più giocate: g6 37.5%, e6 20.2%, Nc6 14.9%, a6 12.1%, Bg4 5.7%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nella tua fascia [[l:P:e7e6]] si vede nel 20,2% delle partite [[f:5]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:d2d3]]: la trovi nel 36,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":20.152065895221263,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":2,"percent":36.38965653375444,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [7] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 24: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Ng5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - -0.40: e6 d3 d5 Bb5+ Bd7 Bxd7+ Qxd7 e5 Ng8 c3
  - +0.10: d5 exd5 h6 Nf3 Nxd5 O-O e6 d4 Be7 Nc3
  - +3.79: Bg4 Bxf7+ Kd7 f3 h6 Bd5 hxg5 Bxb7 Nc6 fxg4
  - +4.51: Be6 Nxe6 fxe6 Bxe6 g6 d3 Bg7 c3 Na6 O-O
  - +4.81: Qa5 Bxf7+ Kd7 f4 Nc6 Nc3 Kc7 O-O h6 Ne6+
- Fascia: 11618 partite; vince il Bianco 45.1%, patta 3.5%, vince il Nero 51.4%
- Mosse più giocate: e6 80.4%, d5 8.0%, Be6 5.3%, g6 1.7%, h6 1.4%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d6d5]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e7e6]] compare nell'80,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco: compare nel 23,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d3]] [[f:7]], che difende il pedone in e4 [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"d6d5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":80.37527973833706,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":2,"percent":23.701887194796885,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 25: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 O-O e6 Re1 Be7 c3 O-O a4 d5 Bb3
  - 0.00: e6 O-O Be7 a4 Nc6 Re1 O-O c3 d5 Bb3
  - 0.00: a6 O-O e6 a4 Be7 c3 O-O Re1 Nc6 Bf4
  - +0.06: h6 O-O e6 Re1 Be7 a4 O-O Bb3 Nc6 c3
  - +0.07: Qc7 O-O e6 c3 a6 a4 Be7 Bf4 O-O h3
- Fascia: 12612 partite; vince il Bianco 46.5%, patta 3.9%, vince il Nero 49.6%
- Mosse più giocate: g6 40.3%, Nc6 16.8%, e6 16.2%, a6 11.1%, Bg4 5.1%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:b8c6]] si vede nel 16,8% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:f3g5]]: la trovi nel 26% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h2h3]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":16.841103710751664,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":25.99409863706618,"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3g5"} [8] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 26: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 9651 partite; vince il Bianco 49.1%, patta 4.2%, vince il Nero 46.7%
- Mosse più giocate: cxd4 73.7%, Nc6 5.3%, Bg4 4.2%, g6 4.1%, b6 2.5%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata della tua fascia in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 27: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.26: Nxe4 cxd6 Nc6 Be3 Nxd6 Nc3 g6 Nb5 Bg7 c3
  - +0.45: Qa5+ Bd2 Qxc5 Nc3 g6 Be3 Qa5 Nd2 Bg7 Nb3
  - +1.34: Nc6 Nc3 Qa5 cxd6 Nxe4 Qd5 Nxc3 Qxa5 Nxa5 Bd2
  - +1.54: Nbd7 Nc3 Nxc5 e5 Nfe4 Nxe4 Nxe4 Qd5 Nc5 exd6
  - +1.85: e6 Nc3 Qa5 cxd6 Nxe4 Qd3 Nxd6 Bf4 Qb4 Qd4
- Fascia: 1309 partite; vince il Bianco 55.3%, patta 3.2%, vince il Nero 41.5%
- Mosse più giocate: Nxe4 46.8%, dxc5 20.7%, Qa5+ 19.9%, d5 3.3%, Nc6 3.1%
- La tua mossa: **Nxe4** (regola: identita)
  - Base (mossa): Il Nero prende in e4 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo attacca il pedone in c5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in e4 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo attacca il pedone in c5, che nessun pezzo protegge [[f:1]][[f:2]]. Il pedone in d6, sotto il tiro del pedone in c5, riceve la difesa del cavallo in e4 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:f6e4]] compare nel 46,8% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:c5d6]], compare nel 74,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"e4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"difende","params":{"attaccante":"c5","casa":"d6","chi":"p","con":"n","da":"e4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [6] {"a":"f6e4","b":"d8a5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":46.829640947288006,"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"level":2,"percent":74.42996742671009,"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c5d6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"}

## Posizione 28: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6 4. e5

- FEN: `rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - -0.96: Nc6 Qc3 e6 Bd2 Ne4 Qe3 Nxd2 Nxd2 Qc7 Ngf3
  - +0.80: Ng8 Bf4 e6 Nc3 Nc6 Qe3 a6 Nf3 b5 Bd3
  - +1.39: Qa5+ Qc3 Qxc3+ Nxc3 Ng4 f4 h5 Nb5 Na6 Nf3
  - +3.10: Nh5 g4 Nc6 Qd2 d5 gxh5 Nxe5 Bg2 Bg4 h3
  - +3.66: d5 exf6 gxf6 Nc3 e6 Qh4 h5 Be3 Nc6 O-O-O
- Fascia: 1822 partite; vince il Bianco 44.1%, patta 2.5%, vince il Nero 53.4%
- Mosse più giocate: Nc6 79.4%, Nh5 9.4%, Ng8 7.2%, Qa5+ 2.5%, Ng4 0.9%
- La tua mossa: **Nc6** (regola: punizione)
  - Base (mossa): Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:5]].
  - Approfondita: Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Il cavallo esce in c6 e tiene d'occhio la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f6g8]], la differenza è sensibile [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 79,4% delle partite [[f:8]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:d4e3]], che compare nel 30,6% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d4c3]] [[f:10]], che mette al sicuro la donna [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"r1bqkb1r/pp1ppppp/2n2n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"f6g8","distacco":"sensibile","pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":79.41822173435786,"pos":"rnbqkb1r/pp1ppppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":2,"percent":30.567081604426004,"pos":"r1bqkb1r/pp1ppppp/2n2n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e3"} [10] {"pos":"r1bqkb1r/pp1ppppp/2n2n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"d4c3"} [11] {"kind":"mette-in-salvo","params":{"a":"c3","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pp1ppppp/2n2n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"d4c3"}

## Posizione 29: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: d4 cxd4 Nxd4 a6 a4 Be7 O-O O-O Be3 Nc6
  - +0.04: a4 Nc6 d4 d5 exd5 exd5 Bb5 Be7 O-O O-O
  - 0.00: Be2 a6 d4 cxd4 Nxd4 Qc7 a4 b6 f4 Bb7
  - 0.00: O-O a6 d4 b5 Bd3 cxd4 Nxd4 Be7 a4 b4
- Fascia: 10132 partite; vince il Bianco 43.7%, patta 4.1%, vince il Nero 52.2%
- Mosse più giocate: d3 36.4%, O-O 28.1%, d4 17.5%, e5 8.9%, Ng5 2.2%
- Avversario: **d3** (36.4%, 3687 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d2d4]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d2d3]] compare nel 36,4% delle partite [[f:6]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:f8e7]], che compare nel 36,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a7a6]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"d2d3","distacco":"piccolo","pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":36.38965653375444,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [7] {"level":2,"percent":36.68331252600915,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 30: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Ng5 e6

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.47: d3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Qe2 h6 Nf3 Nc6
  - -0.62: Qe2 Nc6 Bb5 Bd7 d3 Be7 Nf3 a6 Bxc6 Bxc6
  - -0.62: Qe2 Nc6 Bb5 Bd7 d3 Be7 Nf3 a6 Bxc6 Bxc6
  - -0.63: Bb5+ Bd7 Bxd7+ Qxd7 Nc3 Nc6 O-O O-O-O Nf3 d5
  - -0.63: Bb5+ Bd7 Bxd7+ Qxd7 Nc3 Nc6 O-O O-O-O Nf3 d5
- Fascia: 9379 partite; vince il Bianco 39.9%, patta 3.6%, vince il Nero 56.5%
- Mosse più giocate: O-O 23.7%, d3 18.8%, Nc3 17.8%, d4 11.0%, Qf3 8.3%
- Fine della linea: copertura

## Posizione 31: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.02: h3 g6 O-O Bg7 Nc3 a6 Nd5 Nd7 c3 e6
  - 0.00: a4 g6 c3 Bg7 O-O O-O Re1 h6 Be3 e5
  - 0.00: O-O g6 h3 Bg7 Nc3 O-O Be3 a6 a4 b6
  - 0.00: c3 g6 O-O Bg7 Re1 O-O a4 h6 Be3 e5
  - -0.06: Nc3 e6 d4 cxd4 Nxd4 Be7 O-O O-O Re1 Bd7
- Fascia: 7117 partite; vince il Bianco 45.5%, patta 3.9%, vince il Nero 50.6%
- Mosse più giocate: Ng5 26.0%, O-O 18.9%, Nc3 16.4%, Bg5 10.8%, c3 7.7%
- Fine della linea: copertura

## Posizione 32: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 7114 partite; vince il Bianco 45.3%, patta 4.1%, vince il Nero 50.6%
- Mosse più giocate: Nxd4 78.6%, Qxd4 20.5%, Bb5+ 0.3%, Nd5 0.3%, Nb5 0.1%
- Avversario: **Nxd4** (78.6%, 5592 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 33: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4

- FEN: `rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.29: cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7 Qe2 O-O
  - 0.00: Bb5+ Nc6 cxd6 Nxd6 Ba4 b5 Bb3 e6 O-O Be7
  - -0.09: Be3 Nxc5 Bxc5 dxc5 Qxd8+ Kxd8 Nc3 e6 O-O-O+ Nd7
  - -0.22: b4 e6 Bb2 dxc5 Qxd8+ Kxd8 Bd3 Nf6 b5 Nbd7
  - -0.32: Nc3 Nxc5 Be3 Ne6 h4 h5 Bb5+ Bd7 O-O Nc6
- Fascia: 614 partite; vince il Bianco 49.8%, patta 3.1%, vince il Nero 47.1%
- Mosse più giocate: cxd6 74.4%, Bb5+ 6.5%, Be3 4.1%, Bd3 3.6%, Nc3 1.8%
- Fine della linea: copertura

## Posizione 34: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6 4. e5 Nc6

- FEN: `r1bqkb1r/pp1ppppp/2n2n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.77: Qc3 e6 Bd2 Ne4 Qe3 Nxd2 Nxd2 Qc7 Ngf3 Nb4
  - -1.24: Qa4 Nxe5 Nc3 g6 Be2 Nc6 Nf3 Bg7 Qh4 O-O
  - -1.36: Qh4 Nxe5 Nc3 e6 Qg3 Nc6 Be3 d5 O-O-O Bd6
  - -1.37: Qe3 Qa5+ Bd2 Qxe5 Qxe5 Nxe5 f4 Nc6 Nc3 a6
  - -1.42: Qf4 Qa5+ Bd2 Qxe5+ Qxe5 Nxe5 Nc3 a6 f4 Nc6
- Fascia: 1446 partite; vince il Bianco 39.9%, patta 2.8%, vince il Nero 57.3%
- Mosse più giocate: Qe3 30.6%, Qc3 22.1%, Qf4 20.6%, Qd1 10.0%, Qa4 4.0%
- Fine della linea: copertura

## Posizione 35: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.19: a6 a4 Be7 O-O Nc6 Re1 h6 h3 O-O Bb3
  - -0.13: Be7 a4 a6 O-O Nc6 h3 O-O Re1 h6 Bb3
  - -0.09: Bd7 O-O Nc6 d4 cxd4 Nxd4 Be7 Be3 a6 Bd3
  - -0.08: Nc6 d4 cxd4 Nxd4 Be7 O-O O-O Be3 Qc7 Bd3
  - -0.05: Qc7 a4 a6 O-O Be7 h3 b6 Ba2 Bb7 Re1
- Fascia: 4806 partite; vince il Bianco 43.4%, patta 4.0%, vince il Nero 52.6%
- Mosse più giocate: Be7 36.7%, a6 20.2%, Nc6 15.4%, d5 10.9%, g6 9.5%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a7a6]] compare nel 20,2% delle partite di questa fascia [[f:5]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:c1g5]], che compare nel 38% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a3]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":20.224719101123593,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":2,"percent":38,"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [7] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 36: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 31435 partite; vince il Bianco 47.3%, patta 4.1%, vince il Nero 48.6%
- Mosse più giocate: a6 37.2%, g6 37.2%, e5 9.1%, Nc6 8.6%, e6 3.9%
- La tua mossa: **a6** (regola: identita)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata della tua fascia in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 37: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.11: a3 b5 Ba2 Nbd7 O-O Bb7 Re1 Be7 Ne2 O-O
  - -0.17: a4 Nc6 O-O Be7 h3 h6 Re1 O-O Bb3 Na5
  - -0.17: Bb3 Nc6 Ne2 Na5 c3 Nxb3 axb3 Be7 Ng3 b5
  - -0.24: Ne2 b5 Bb3 Qc7 Ng3 Be7 Qe2 O-O O-O Nc6
  - -0.29: O-O b5 Bb3 Be7 Ne2 Qc7 c3 Bb7 Bc2 c4
- Fascia: 1850 partite; vince il Bianco 40.6%, patta 3.9%, vince il Nero 55.5%
- Mosse più giocate: Bg5 38.0%, O-O 16.1%, a3 10.8%, a4 7.8%, Be3 7.1%
- Avversario: **Bg5** (38.0%, 703 partite, solida)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:a2a3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:c1g5]] compare nel 38% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 66,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"a2a3"} [6] {"a":"a2a3","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":38,"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":2,"percent":66.79536679536679,"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 38: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 13092 partite; vince il Bianco 46.0%, patta 3.8%, vince il Nero 50.2%
- Mosse più giocate: Bc4 22.8%, Bg5 20.4%, Bd3 15.6%, Be3 12.9%, Be2 6.3%
- Fine della linea: copertura

## Posizione 39: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - -0.52: h6 Bxf6 Qxf6 d4 b5 Bd3 Nd7 O-O Be7 e5
  - -0.50: b5 Bb3 Be7 O-O h6 Bd2 O-O a4 b4 Ne2
  - -0.28: Be7 a4 Nc6 h3 h6 Bf4 b6 Bg3 Bb7 O-O
  - -0.18: Nc6 d4 cxd4 Nxd4 Bd7 O-O Be7 a4 O-O Be3
  - -0.18: Bd7 a4 Be7 h3 h6 Be3 Bc6 Bf4 d5 exd5
- Fascia: 777 partite; vince il Bianco 41.8%, patta 3.5%, vince il Nero 54.7%
- Mosse più giocate: Be7 66.8%, b5 13.6%, h6 6.6%, Nbd7 6.2%, Nc6 3.3%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in h6 mette sotto tiro l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]].
  - Approfondita: Con questa mossa il pedone in h6 mette sotto tiro l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b7b5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nella tua fascia [[l:P:h7h6]] si vede nel 6,6% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:g5h4]], la risposta più giocata del Bianco: compare nel 49% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g5f6]] [[f:7]], che prende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"b7b5","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":6.563706563706563,"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":2,"percent":49.01960784313725,"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"migliore","uci":"g5f6"} [8] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"effetto","uci":"g5f6"}

## Posizione 40: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5 h6

- FEN: `rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.49: Bxf6 Qxf6 d4 b5 Bd3 cxd4 Ne2 Be7 O-O Bb7
  - -0.51: Bd2 b5 Bb3 d5 exd5 exd5 a3 Be7 h3 O-O
  - -0.58: Bc1 b5 Bb3 d5 exd5 exd5 a3 d4 Ne2 Bd6
  - -0.60: Bh4 g5 Bg3 Nh5 Ne2 Nxg3 hxg3 Bg7 c3 b5
  - -0.66: Bf4 g5 Bg3 Nh5 Ne2 Nxg3 hxg3 Bg7 c3 b5
- Fascia: 51 partite; vince il Bianco 51.0%, patta 2.0%, vince il Nero 47.1%
- Mosse più giocate: Bh4 49.0%, Bxf6 45.1%, e5 3.9%, Be3 2.0%
- Avversario: **Bh4** (49.0%, 25 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]]. L'analisi preferisce [[l:P:g5f6]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:g5h4]] è la scelta più giocata della tua fascia in questa posizione, nel 49% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:g7g5]] [[f:6]], che attacca l'alfiere in h4 [[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"effetto","uci":"g5h4"} [2] {"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"migliore","uci":"g5f6"} [4] {"a":"g5f6","b":"g5h4","distacco":"minimo","pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":49.01960784313725,"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","top":true,"type":"frequenza","uci":"g5h4"} [6] {"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"g7g5"} [7] {"kind":"attacca","params":{"casa":"h4","con":"p","da":"g5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"g7g5"}

## Posizione 41: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5 h6 7. Bh4

- FEN: `rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -0.64: g5 Bg3 Nh5 Ne2 Nxg3 hxg3 b5 Bb3 Nd7 c3
  - -0.54: b5 Bb3 Bb7 a4 g5 Bg3 c4 Ba2 b4 Ne2
  - -0.46: Nc6 O-O b5 Bb3 Be7 a4 b4 Ne2 O-O Re1
  - -0.38: Bd7 h3 Nc6 Bg3 g5 Qd2 Rg8 Bh2 b5 Bb3
  - -0.30: Be7 a4 Bd7 O-O Nc6 d4 cxd4 Nxd4 Rc8 Bb3
- Fascia: 26 partite; vince il Bianco 53.8%, patta 0.0%, vince il Nero 46.2%
- Mosse più giocate: Be7 42.3%, g5 30.8%, b5 11.5%, Nc6 11.5%, g6 3.8%
- La tua mossa: **g5** (regola: migliore)
  - Base (mossa): Il pedone in g5 attacca l'alfiere in h4, che vale più del pedone [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: Il pedone in g5 attacca l'alfiere in h4, che vale più del pedone [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b7b5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite di questa fascia la mossa [[l:P:g7g5]] si gioca nel 30,8% dei casi [[f:5]]. Per l'analisi la risposta è [[l:Q:h4g3]] [[f:6]], che mette al sicuro l'alfiere [[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"h4","con":"p","da":"g5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"g7g5"} [2] {"pos":"rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P2B/2NP1N2/PPP2PPP/R2QK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"g7g5"} [4] {"a":"g7g5","b":"b7b5","distacco":"minimo","pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":30.76923076923077,"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"frequenza","uci":"g7g5"} [6] {"pos":"rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P2B/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"migliore","uci":"h4g3"} [7] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"g5","con":"p","da":"h4","pezzo":"b"},"pos":"rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P2B/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"effetto","uci":"h4g3"}

## Posizione 42: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5 h6 7. Bh4 g5

- FEN: `rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P2B/2NP1N2/PPP2PPP/R2QK2R w KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - -0.64: Bg3 Nh5 Ne2 Nxg3 hxg3 Bg7 c3 b5 Bb3 Bb7
  - -1.77: e5 gxh4 exf6 Qxf6 Qe2 Be7 Bb3 b5 O-O-O Bb7
  - -2.21: Nxg5 hxg5 Bxg5 Be7 Bb3 Nc6 h4 b5 h5 Bb7
  - -3.09: Bxg5 hxg5 Nxg5 b5 Bb3 Nh7 Nxf7 Kxf7 Qh5+ Kg7
  - -3.17: Bxe6 Bxe6 Bg3 Nc6 h4 g4 Nd2 Bg7 O-O Nh5
- Fascia: 8 partite; vince il Bianco 50.0%, patta 0.0%, vince il Nero 50.0%
- Mosse più giocate: Bg3 100.0%
- Fine della linea: dati-insufficienti
