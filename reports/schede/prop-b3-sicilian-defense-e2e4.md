# Scheda dei fatti: Sicilian Defense (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b3-sicilian-defense-e2e4` (altra), albero `b3-sicilian-defense-e2e4`
- Metriche: solidità -13 cp, popolarità 14.3%, posizioni da imparare 36, copertura alla mossa 5 11.7%, S 0.17, T 0.00
- Pro: Meno da studiare: le posizioni da imparare sono 36, contro 50 di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":36} [2] {"metric":"theoryLoad","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":50}
- Contro: Scelta meno comune: i giocatori da 1400 a 1799 fanno queste mosse di partenza con una frequenza del 14%, contro una del 50% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.1425626640405549} [2] {"metric":"popularity","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.4980530010649465}
- Contro: Meno prevedibile: solo il 12% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 21% di «Rispondere 1...e5 a 1.e4» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.11659676685818371} [2] {"metric":"coverage5","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.2071792776590041}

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
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l3`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:22:19.131Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 73748576 partite; vince il Bianco 49.5%, patta 4.3%, vince il Nero 46.2%
- Mosse più giocate: e4 65.5%, d4 23.9%, c4 2.6%, Nf3 2.4%, e3 1.2%
- Avversario: **e4** (65.5%, 48306652 partite, solida)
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
- Fascia: 48306652 partite; vince il Bianco 49.3%, patta 4.2%, vince il Nero 46.5%
- Mosse più giocate: e5 49.8%, c5 14.3%, e6 8.9%, c6 8.6%, d5 8.0%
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
- Fascia: 6875548 partite; vince il Bianco 46.8%, patta 4.2%, vince il Nero 49.0%
- Mosse più giocate: Nf3 49.7%, Bc4 15.4%, d4 7.9%, Nc3 7.2%, c3 6.8%
- Avversario: **Nf3** (49.7%, 3417483 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e controlla d4 ed e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d6]], che controlla la casa e5 [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo verso il centro, sulle case d4 ed e5 [[f:1]][[f:2]]. Molti Neri giocano [[l:Q:b8c6]], che è la scelta più frequente [[f:4]]. Il repertorio usa invece [[l:Q:d7d6]]: protegge il pedone in c5 e sorveglia e5 [[f:5]][[f:3]]. Lasciando d7, apre anche la strada all'alfiere in c8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [6] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **Bc4** (15.4%, 1059240 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Bowdler Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Bowdler Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:f1c4]] si gioca nel 20,5% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 28,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"4a5ef2078c","pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"f1c4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":1,"percent":20.517120640261926,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [8] {"level":1,"percent":28.66285693940041,"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **d4** (7.9%, 543199 partite, solida)
  - Base (mossa): Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. Questa mossa porta alla posizione chiamata «Gambetto Smith-Morra» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:7]][[f:8]]. La mossa [[l:P:d2d4]] compare nel 10,1% delle partite tra giocatori sotto i 1000 [[f:9]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:c5d4]], compare nel 50,9% delle partite ed è anche quella dell'analisi [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"openingId":"d9824d8f36","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"a":"g1f3","b":"d2d4","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [9] {"level":1,"percent":10.131417398026466,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [10] {"level":1,"percent":50.92898467131596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [11] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **Nc3** (7.2%, 495879 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Questa mossa porta alla posizione chiamata «Siciliana chiusa» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:b1c3]] si vede nel 12,3% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:b8c6]], compare nel 37,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"1dee9e87de","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":12.337228866354417,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":1,"percent":37.584,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **c3** (6.8%, 464454 partite, solida)
  - Base (mossa): Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Alapin» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 6,8% dei casi [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che attacca il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"openingId":"0c44576052","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":6.755156098103017,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":35.43438256658596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 3: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 3443643 partite; vince il Bianco 47.5%, patta 4.3%, vince il Nero 48.1%
- Mosse più giocate: Nc6 48.0%, d6 26.2%, e6 15.4%, g6 4.7%, a6 3.2%
- La tua mossa: **d6** (regola: identita)
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":3,"percent":24.68451368698228,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":40.960886499533714,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 4: 1. e4 c5 2. Bc4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: e6 Nf3 Nf6 Nc3 Nc6 d4 d5 exd5 exd5 Bb5
  - 0.00: Nc6 Nf3 e6 d4 Nf6 Nc3 d5 exd5 exd5 Bb5
  - 0.00: a6 d4 cxd4 Nf3 Qc7 Qxd4 Nc6 Qe3 e6 O-O
  - 0.00: Nf6 e5 d5 Bb5+ Bd7 Be2 Ng8 c3 d4 d3
  - +0.08: d6 Nf3 Nf6 Nc3 e6 d4 cxd4 Nxd4 a6 a4
- Fascia: 1058281 partite; vince il Bianco 44.6%, patta 3.9%, vince il Nero 51.4%
- Mosse più giocate: e6 38.5%, Nc6 35.6%, d6 14.9%, g6 4.0%, a6 3.2%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se l'alfiere in c4 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:e7e6]] si vede nel 26,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:g1f3]], compare nel 37,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c4","da":"e6","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":26.22658976002279,"pos":"rnbqkbnr/pp1ppppp/8/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":1,"percent":37.11530841368379,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 5: 1. e4 c5 2. d4

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: cxd4 Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3
  - +0.60: e6 d5 Nf6 Nc3 d6 Nf3 exd5 exd5 Be7 Be2
  - +0.76: g6 dxc5 Bg7 Nc3 Bxc3+ bxc3 Nf6 e5 Ne4 Bc4
  - +0.80: a6 d5 g6 c4 Bg7 Nc3 d6 Bd3 e6 Nf3
  - +1.00: d5 dxc5 Nf6 exd5 Qxd5 Qxd5 Nxd5 Bc4 Be6 Nf3
- Fascia: 552861 partite; vince il Bianco 46.7%, patta 3.8%, vince il Nero 49.5%
- Mosse più giocate: cxd4 86.0%, e6 6.2%, Nc6 3.0%, d6 1.7%, b6 0.8%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e7e6]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 50,9% delle partite [[f:5]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:d1d4]]: la trovi nell'81,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:7]], che attacca il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"e7e6","distacco":"sensibile","pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":50.92898467131596,"pos":"rnbqkbnr/pp1ppppp/8/2p5/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":1,"percent":81.2040156776456,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [7] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 6: 1. e4 c5 2. Nc3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.19: Nc6 Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4
  - +0.22: a6 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Nb3
  - +0.27: d6 Nf3 a6 d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Nd5
- Fascia: 498810 partite; vince il Bianco 46.0%, patta 4.2%, vince il Nero 49.9%
- Mosse più giocate: Nc6 45.5%, d6 20.4%, e6 18.7%, g6 6.1%, a6 5.2%
- La tua mossa: **Nc6** (regola: identita)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Closed, Traditional» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 37,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:g1f3]], che compare nel 52,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1e2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"fb842f0b39","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":37.584,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":1,"percent":52.803538861511,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1e2"}

## Posizione 7: 1. e4 c5 2. c3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Nf6 e5 Nd5 Nf3 d6 d4 cxd4 cxd4 Nc6 Bc4
  - +0.14: d5 exd5 Qxd5 d4 Nc6 Nf3 e6 Na3 Nf6 Be3
  - +0.14: Nc6 d4 d5 exd5 Qxd5 Nf3 e6 Na3 Nf6 Be3
  - +0.21: e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Qh5
  - +0.21: e6 d4 d5 e5 Nc6 Nf3 Bd7 Be2 Nge7 O-O
- Fascia: 464625 partite; vince il Bianco 49.7%, patta 4.4%, vince il Nero 45.9%
- Mosse più giocate: Nc6 35.4%, d6 15.4%, e6 14.4%, d5 12.1%, Nf6 7.7%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:g8f6]] si vede nel 7,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e4e5]], compare nel 65,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":7.747538337368846,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":65.40899738642051,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 8: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 911450 partite; vince il Bianco 46.8%, patta 4.6%, vince il Nero 48.6%
- Mosse più giocate: d4 41.0%, Bc4 24.7%, Nc3 9.6%, c3 9.4%, Bb5+ 6.6%
- Avversario: **d4** (41.0%, 373338 partite, solida)
  - Base (mossa): Il Bianco spinge in d4: il pedone occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:3]].
  - Approfondita: Ecco la spinta al centro del Bianco: pedone in d4, con un occhio su e5 [[f:1]][[f:2]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:b1c3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Bc4** (24.7%, 224987 partite, solida)
  - Base (mossa): L'alfiere bianco si mette in c4, guarda d5 e libera la strada all'arrocco [[f:1]][[f:2]][[f:3]]. Tu rispondi con [[l:Q:g8f6]] e vai sul pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 [[f:1]][[f:2]]. Ora tra il re e la torre non restano pezzi e l'arrocco corto è pronto [[f:3]]. La risposta del repertorio è [[l:Q:g8f6]]: il cavallo esce e attacca e4, che nessun pezzo protegge [[f:5]][[f:4]]. È anche la mossa più giocata qui [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"level":2,"percent":33.943120558686594,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}
- Avversario: **Nc3** (9.6%, 87640 partite, solida)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:b1c3]] si gioca nel 23,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":23.076144700227673,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":35.44834490958013,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}
- Avversario: **c3** (9.4%, 85299 partite, solida)
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 9,4% dei casi [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 44,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":9.35860442152614,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c3"} [7] {"level":3,"percent":44.413248566603194,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Bb5+** (6.6%, 59777 partite, solida)
  - Base (mossa): L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:f1b5]] si vede nel 6,6% delle partite [[f:8]]. Aspettati [[l:Q:c8d7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 62,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"openingId":"168ba02f1c","pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":6.5584508201217835,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [9] {"level":3,"percent":62.88942830836193,"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [10] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"}

## Posizione 9: 1. e4 c5 2. Bc4 e6

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf3 a6 d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5
  - -0.07: Qe2 Be7 Nf3 d5 Bb5+ Kf8 c3 dxe4 Qxe4 a6
  - -0.09: d4 cxd4 Qxd4 Nc6 Qe3 Nf6 Nf3 Be7 O-O Qc7
  - -0.14: c3 Nc6 Nf3 d5 exd5 exd5 Bb5 a6 Bxc6+ bxc6
  - -0.22: Nc3 a6 a4 Nf6 d3 d5 Bb3 Nc6 Nf3 Be7
- Fascia: 419280 partite; vince il Bianco 43.6%, patta 4.0%, vince il Nero 52.4%
- Mosse più giocate: Nf3 33.5%, Nc3 19.8%, d3 15.2%, d4 7.2%, a3 5.5%
- Avversario: **Nf3** (33.5%, 140370 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 37,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000 è [[l:Q:b8c6]], che compare nel 28,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1e2","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":37.11530841368379,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":1,"percent":28.269708606279647,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"}
- Avversario: **Nc3** (19.8%, 83069 partite, solida)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:b1c3]] compare nel 19,8% delle partite tra giocatori da 1400 a 1799 [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:a7a6]], compare nel 41,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":19.81229727151307,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":41.471934713375795,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"a7a6"}
- Avversario: **d3** (15.2%, 63895 partite, solida)
  - Base (mossa): Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:1]]. Da d3 il pedone protegge l'alfiere in c4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:1]]. Da d3 il pedone protegge l'alfiere in c4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d2d3]] si vede nel 15,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 29,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"p","da":"d3","pezzo":"b","stato":"scoperto"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"d2d3","distacco":"piccolo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":15.23921961457737,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"d2d3"} [7] {"level":3,"percent":29.81208894456624,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 10: 1. e4 c5 2. d4 cxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Nf3 e5 c3 Nc6 cxd4 exd4 Nxd4 Nf6 Nc3 Bb4
  - 0.00: Qxd4 Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6
  - -0.12: c3 dxc3 Nxc3 Nc6 Nf3 e6 Be2 Nf6 O-O Qc7
  - -0.43: Ne2 Nf6 Qxd4 Nc6 Qd3 d5 exd5 Qxd5 Nec3 Qe5+
  - -0.54: Bd3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Qxd4 Nf6 exd5 Nc6
- Fascia: 475335 partite; vince il Bianco 45.8%, patta 3.8%, vince il Nero 50.3%
- Mosse più giocate: Qxd4 48.8%, c3 37.6%, Nf3 10.6%, Bc4 1.4%, f4 0.6%
- Avversario: **Qxd4** (48.8%, 231839 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Da d4 la donna protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d1d4]] compare nell'81,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nell'83,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":81.2040156776456,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":1,"percent":83.16021537287489,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **c3** (37.6%, 178854 partite, solida)
  - Base (mossa): Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Gambetto Smith-Morra» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c2c3]] si gioca nel 37,6% dei casi [[f:7]]. Aspettati [[l:Q:d4c3]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 72,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"openingId":"8a61a5c571","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":37.62693679194673,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":72.65261827111874,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"}

## Posizione 11: 1. e4 c5 2. Nc3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: Nge2 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - +0.20: Nf3 g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O
  - 0.00: Bb5 Nd4 Nf3 a6 Bd3 e6 O-O Nc6 Be2 Nd4
  - 0.00: g3 g6 Nge2 Bg7 d3 e6 Bg2 d6 Be3 Nge7
  - 0.00: a4 e6 Nf3 d5 exd5 exd5 Bb5 Ne7 d4 a6
- Fascia: 226897 partite; vince il Bianco 45.9%, patta 4.1%, vince il Nero 50.0%
- Mosse più giocate: Nf3 37.2%, f4 17.4%, Bc4 15.6%, Bb5 11.5%, g3 6.9%
- Avversario: **Nf3** (37.2%, 84439 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g1e2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 52,8% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 21,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e7e5]] [[f:8]], che occupa la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":52.803538861511,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":1,"percent":21.0813587619598,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [9] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"}

## Posizione 12: 1. e4 c5 2. c3 Nf6

- FEN: `rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e5 Nd5 Nf3 d6 d4 cxd4 Bc4 Nb6 Bb3 Nc6
  - -0.04: Qc2 Qc7 g3 d5 exd5 Nxd5 Bg2 e6 Nf3 Nc6
  - -0.05: Bd3 e5 Nf3 Nc6 O-O d5 Bb5 dxe4 Nxe5 Qc7
  - -0.20: d3 g6 g3 Nc6 Bg2 d5 exd5 Nxd5 Nf3 Bg7
  - -0.25: Qa4 Qc7 Nf3 Qc6 Qxc6 Nxc6 e5 Nd5 Na3 f6
- Fascia: 35966 partite; vince il Bianco 44.9%, patta 4.4%, vince il Nero 50.7%
- Mosse più giocate: e5 65.4%, d3 10.8%, d4 8.3%, f3 3.8%, Qc2 3.1%
- Avversario: **e5** (65.4%, 23525 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 65,4% delle partite [[f:6]]. Aspettati [[l:Q:f6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 96,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":65.40899738642051,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":3,"percent":96.12112963593059,"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f6d5"}

## Posizione 13: 1. e4 c5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.28: cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.93: Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2 Nc6 Nb3
  - +0.94: Nd7 d5 g6 Nc3 Bg7 Be2 Ne5 Nxe5 Bxe5 O-O
  - +0.98: Qa5+ Bd2 Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2
- Fascia: 376453 partite; vince il Bianco 48.2%, patta 4.6%, vince il Nero 47.2%
- Mosse più giocate: cxd4 93.3%, Nf6 1.6%, Nc6 1.2%, b6 0.9%, Bg4 0.9%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il tuo cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]][[f:2]]. Un contrattacco al centro.
  - Approfondita: Invece di pensare al pedone in d4, contrattacchi: il cavallo in f6 punta il pedone in e4, rimasto senza difesa [[f:1]]. Da f6 il cavallo controlla le case d5 ed e4 [[f:2]][[f:3]]. Non è l'unica strada: [[l:P:c5d4]] è quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco può difendersi sviluppando, con [[l:Q:b1c3]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c5d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 14: 1. e4 c5 2. Nf3 d6 3. Bc4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 e6 O-O a6 d4 cxd4 Nxd4 Be7 a4
  - +0.13: e6 O-O Nf6 Re1 Nc6 Bf1 Be7 c3 e5 d4
  - +0.23: a6 O-O Nf6 Re1 e6 Bf1 Be7 c3 O-O d4
  - +0.28: Nc6 d4 cxd4 Nxd4 e5 Nf3 Be6 Bd5 Nf6 c4
  - +0.33: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 d5 Bb5+
- Fascia: 278245 partite; vince il Bianco 45.2%, patta 4.1%, vince il Nero 50.7%
- Mosse più giocate: Nf6 33.2%, e6 24.8%, Nc6 21.8%, a6 5.5%, g6 4.7%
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
- Fascia: 121695 partite; vince il Bianco 44.2%, patta 4.7%, vince il Nero 51.1%
- Mosse più giocate: Nf6 37.9%, Nc6 27.6%, a6 11.6%, g6 7.4%, e6 6.5%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a7a6]] compare nel 5% delle partite tra giocatori sotto i 1000 [[f:5]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 43,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":4.974657405669232,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":1,"percent":43.86281588447653,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 16: 1. e4 c5 2. Nf3 d6 3. c3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 h3 Nc6 Bd3 e5 Bc2 d5 exd5 Qxd5 Qe2
  - +0.52: Qa5 d4 cxd4 b4 Qc7 cxd4 d5 Nbd2 e6 a3
  - +0.54: g6 d4 Nf6 Bd3 Bg7 O-O cxd4 cxd4 Bg4 Nbd2
- Fascia: 92961 partite; vince il Bianco 50.0%, patta 4.7%, vince il Nero 45.3%
- Mosse più giocate: Nf6 44.4%, Nc6 25.9%, g6 6.0%, e5 5.9%, a6 5.5%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d2d3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 21,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d8a5","distacco":"sensibile","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":44.413248566603194,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":21.408919779901538,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 17: 1. e4 c5 2. Nf3 d6 3. Bb5+

- FEN: `rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.14: Bd7 Bxd7+ Nxd7 c4 e6 Nc3 a6 O-O Qa5 Qe2
  - +0.16: Nd7 c4 e5 Nc3 Ne7 d3 a6 Ba4 Nc6 a3
  - +0.33: Nc6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 59735 partite; vince il Bianco 46.4%, patta 5.4%, vince il Nero 48.2%
- Mosse più giocate: Bd7 62.9%, Nc6 21.8%, Nd7 15.3%, Qd7 0.1%
- La tua mossa: **Bd7** (regola: identita)
  - Base (mossa): L'alfiere esce in d7 e da lì ferma lo scacco [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in d7 e da lì ferma lo scacco [[f:1]][[f:2]]. L'alfiere in d7 attacca l'alfiere in b5, che nessun pezzo protegge [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Moscow Variation, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c8d7]] compare nel 62,9% delle partite [[f:8]]. Aspettati [[l:Q:b5d7]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 70% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [2] {"kind":"para-scacco","params":{"a":"d7","modo":"in-mezzo","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [3] {"kind":"attacca","params":{"casa":"b5","con":"b","da":"d7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c8d7"} [4] {"openingId":"a465f5c731","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c8d7"} [7] {"a":"c8d7","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":62.88942830836193,"pos":"rnbqkbnr/pp2pppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [9] {"level":3,"percent":70.01251364519823,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d7"} [10] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d7"}

## Posizione 18: 1. e4 c5 2. Bc4 e6 3. Nf3

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.07: a6 d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5 c3
  - 0.00: Nf6 Nc3 Nc6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: Nc6 Nc3 Nf6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: d5 exd5 exd5 Bb5+ Nc6 Nc3 Qe7+ Qe2 Qxe2+ Nxe2
  - 0.00: Be7 Nc3 Nc6 O-O d6 d4 cxd4 Nxd4 Nf6 Be3
- Fascia: 256658 partite; vince il Bianco 43.6%, patta 4.1%, vince il Nero 52.3%
- Mosse più giocate: a6 31.3%, Nc6 28.9%, d5 22.7%, Nf6 5.4%, d6 3.7%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in a6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:a7a6]] si gioca nel 15,6% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 30,2% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"a6","pezzo":"b"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":15.552292749039982,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":1,"percent":30.244604316546763,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 19: 1. e4 c5 2. Bc4 e6 3. Nc3

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.19: a6 a4 Nc6 d3 d6 Nf3 Nf6 O-O Be7 h3
  - -0.16: Qc7 Nf3 a6 a4 b6 O-O Bb7 d3 Nc6 Ne2
  - 0.00: Nc6 Nf3 Nf6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - 0.00: Nf6 Nf3 Nc6 d4 Nxe4 Nxe4 d5 dxc5 dxe4 Qxd8+
  - +0.03: d6 a4 a6 Nf3 Qc7 O-O Nf6 Bb3 Nc6 d4
- Fascia: 100480 partite; vince il Bianco 45.6%, patta 4.1%, vince il Nero 50.3%
- Mosse più giocate: a6 41.5%, Nc6 33.0%, Nf6 9.8%, Ne7 4.0%, d6 4.0%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d8c7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 41,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:a2a3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 32,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"d8c7","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":41.471934713375795,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"level":3,"percent":32.83042731954106,"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"a2a3"} [7] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 20: 1. e4 c5 2. Bc4 e6 3. d3

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.21: Nf6 Nf3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Qe2 Nc6 O-O
  - -0.21: d5 Bb5+ Bd7 Bxd7+ Qxd7 Nf3 Nc6 exd5 Qxd5 Nc3
  - -0.15: Nc6 Nc3 a6 a4 Nf6 Nf3 Be7 O-O O-O Bf4
  - -0.13: Be7 Nf3 d5 Bb5+ Bd7 a4 Bd6 exd5 exd5 d4
  - 0.00: Ne7 Nc3 Nbc6 Nf3 d5 Bb3 d4 Ne2 Ng6 h4
- Fascia: 63860 partite; vince il Bianco 44.1%, patta 4.0%, vince il Nero 51.9%
- Mosse più giocate: a6 29.8%, d5 27.4%, Nc6 27.1%, Nf6 4.2%, d6 3.2%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g8f6]] si gioca nel 4,2% dei casi [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 25,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1f3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":4.248355778264955,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":3,"percent":25.429017160686428,"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 21: 1. e4 c5 2. d4 cxd4 3. Qxd4

- FEN: `rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Nc6 Qd3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - 0.00: Nc6 Qd3 Nf6 Nc3 a6 Nd5 e6 Nxf6+ Qxf6 c3
  - +0.10: d6 Nc3 Nc6 Qd2 e6 b3 Nf6 Bb2 d5 exd5
- Fascia: 231761 partite; vince il Bianco 42.2%, patta 4.1%, vince il Nero 53.7%
- Mosse più giocate: Nc6 91.1%, d6 2.7%, e6 2.5%, Nf6 2.3%, a6 0.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:g8f6]] si gioca nel 3,6% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:e4e5]], che compare nel 37% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d4a4]] [[f:8]], che controlla la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":3.557044134480858,"pos":"rnbqkbnr/pp1ppppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":1,"percent":37.03703703703704,"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"d4a4"} [9] {"kind":"controlla-centro","params":{"case":"d4","da":"a4","pezzo":"q"},"pos":"rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"d4a4"}

## Posizione 22: 1. e4 c5 2. d4 cxd4 3. c3

- FEN: `rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.09: dxc3 Nxc3 d6 Nf3 Nc6 Bc4 a6 Bf4 Nf6 O-O
  - 0.00: e5 Nf3 Nc6 cxd4 exd4 Nxd4 Bb4+ Nc3 Nf6 Bc4
  - 0.00: Nf6 e5 Nd5 cxd4 d6 Nf3 Nc6 Bc4 Nb6 Bb5
  - +0.10: d5 exd5 Qxd5 cxd4 e5 Nf3 exd4 Qxd4 Nf6 Nc3
  - +0.22: a6 cxd4 d5 exd5 Nf6 Nf3 Nxd5 Bc4 e6 O-O
- Fascia: 178763 partite; vince il Bianco 50.9%, patta 3.6%, vince il Nero 45.5%
- Mosse più giocate: dxc3 72.7%, Nc6 9.0%, e5 4.1%, d3 3.5%, Nf6 3.4%
- La tua mossa: **dxc3** (regola: identita)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Smith-Morra accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Smith-Morra accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d4c3]] compare nel 72,7% delle partite [[f:6]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'86,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d4c3"} [2] {"openingId":"a2cf2512de","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"} [5] {"a":"d4c3","b":"e7e5","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":72.65261827111874,"pos":"rnbqkbnr/pp1ppppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [7] {"level":3,"percent":86.33570939737172,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 23: 1. e4 c5 2. Nc3 Nc6 3. Nf3

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: e5 Bc4 Be7 O-O d6 Nd5 Nf6 Nxf6+ Bxf6 c3
  - +0.23: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 Bc4 O-O Bb3
  - +0.29: e6 d4 cxd4 Nxd4 Qc7 Be3 a6 Qf3 b5 Nxc6
  - +0.30: Qc7 d4 cxd4 Nxd4 e6 Be2 a6 Nxc6 bxc6 Qd3
  - +0.36: a6 d4 cxd4 Nxd4 e6 Be2 Qc7 Nxc6 bxc6 Qd3
- Fascia: 233245 partite; vince il Bianco 44.9%, patta 4.3%, vince il Nero 50.8%
- Mosse più giocate: g6 25.6%, e6 25.5%, d6 20.8%, e5 11.8%, Nf6 7.8%
- La tua mossa: **e5** (regola: identita)
  - Base (mossa): Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Closed, Anti-Sveshnikov Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g7g6]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:e7e5]] compare nel 16,5% delle partite tra giocatori sotto i 1000 [[f:8]]. Aspettati [[l:Q:f1c4]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 46,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"openingId":"c3a742ac70","pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"g7g6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":16.45155076093238,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e5"} [9] {"level":1,"percent":46.56467315716273,"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 24: 1. e4 c5 2. c3 Nf6 3. e5

- FEN: `rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.06: Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5
  - +0.68: Ng8 d4 Nc6 Nf3 cxd4 cxd4 d5 Qb3 e6 Nc3
  - +2.61: d5 exf6 gxf6 d4 e5 Nf3 Nc6 Be3 Qb6 Qb3
  - +2.61: Ne4 d3 Nxf2 Kxf2 d6 Nf3 Nc6 Qe1 Be6 Nbd2
  - +2.65: Nc6 exf6 gxf6 d4 d5 dxc5 e5 b4 Bg7 b5
- Fascia: 23512 partite; vince il Bianco 47.4%, patta 4.8%, vince il Nero 47.8%
- Mosse più giocate: Nd5 96.1%, Ng8 2.4%, Ne4 1.0%, Ng4 0.4%, Nh5 0.0%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6g8]], che resta più indietro [[f:4]][[f:5]]. [[l:P:f6d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 96,1% delle partite [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 65,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"f6g8","distacco":"sensibile","pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":96.12112963593059,"pos":"rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":3,"percent":65.91763613040209,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 25: 1. e4 c5 2. Nf3 d6 3. d4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.39: Nc3 cxd4 Nxd4 a6 f3 e5 Nb3 Be6 Be3 Be7
  - +0.33: dxc5 Nxe4 cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7
  - +0.20: Bb5+ Bd7 Bxd7+ Qxd7 dxc5 Nxe4 cxd6 Nxd6 Nc3 Nc6
  - +0.10: Bd3 cxd4 Nxd4 Nc6 Nxc6 bxc6 O-O g6 h3 Bg7
  - 0.00: e5 dxe5 Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5
- Fascia: 6020 partite; vince il Bianco 50.0%, patta 4.6%, vince il Nero 45.4%
- Mosse più giocate: dxc5 37.0%, Nc3 35.8%, e5 11.8%, Bd3 4.4%, Bb5+ 2.9%
- Avversario: **dxc5** (37.0%, 2228 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in c5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6e4]] [[f:2]].
  - Approfondita: Il pedone bianco lascia d4 e prende in c5 [[f:1]]. Tranquillo: quel pedone si può riprendere [[f:1]]. La tua mossa è [[l:Q:f6e4]]: il cavallo se la prende prima con il pedone in e4 [[f:5]]. La prima scelta dell'analisi per il Bianco era [[l:P:b1c3]], con una differenza minima [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c5"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"}
- Avversario: **Nc3** (35.8%, 2153 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":34.35840707964602,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}
- Avversario: **e5** (11.8%, 713 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:e4e5]] compare nell'11,8% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'81,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"e4e5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":11.843853820598007,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e4e5"} [7] {"level":3,"percent":81.69014084507043,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6e5"}

## Posizione 26: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: Nc3 a6 d4 cxd4 Nxd4 e6 O-O Be7 a4 Nc6
  - 0.00: c3 Nxe4 Qa4+ Nd7 Bxf7+ Kxf7 Qxe4 Nf6 Qc4+ e6
  - -0.02: Qe2 Nc6 h3 g6 O-O Bg7 Rd1 O-O d4 cxd4
  - -0.05: d3 e6 O-O Be7 a4 Nc6 Bb3 Na5 Ba2 a6
  - -0.13: Bb5+ Bd7 Bxd7+ Qxd7 d3 e6 h3 Be7 Bf4 Nc6
- Fascia: 92927 partite; vince il Bianco 43.6%, patta 4.1%, vince il Nero 52.4%
- Mosse più giocate: d3 32.2%, Nc3 29.4%, Ng5 14.6%, e5 7.7%, O-O 6.5%
- Avversario: **d3** (32.2%, 29920 partite, solida)
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d2d3]] si gioca nel 24,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 40,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":24.54488805804068,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [7] {"level":2,"percent":40.255312400888045,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"}
- Avversario: **Nc3** (29.4%, 27360 partite, solida)
  - Base (mossa): Il cavallo in c3 protegge il pedone in e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:e7e6]], che sorveglia d5 con un pedone [[f:4]].
  - Approfondita: Esce il secondo cavallo, in c3: serve a difendere e4 e a guardare d5 [[f:1]][[f:2]][[f:3]]. Molti giocatori qui fanno [[l:Q:g7g6]], ma è un errore [[f:5]][[f:6]]. Il guaio si vede in [[l:rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -:e4e5]], con il pedone bianco che avanza [[f:7]]. Tu invece gioca [[l:Q:e7e6]], con il pedone che controlla d5 [[f:4]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [5] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}
- Avversario: **Ng5** (14.6%, 13544 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in g5 mette sotto tiro il pedone in f7, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in g5 [[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in g5 mette sotto tiro il pedone in f7, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in g5 [[f:2]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:f3g5]] compare nel 35,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:e7e6]], compare nel 49,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"g5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f3g5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":1,"percent":35.283781409242664,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3g5"} [8] {"level":1,"percent":49.09428704133767,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 27: 1. e4 c5 2. Nf3 d6 3. Nc3 a6

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: d4 cxd4 Nxd4 Nf6 Be3 e5 Nb3 Be6 h3 Nbd7
  - +0.12: h3 e5 Bc4 b5 Bd5 Ra7 a3 Nf6 d3 Be7
  - +0.12: g3 e5 d3 Nc6 Nd5 g6 h4 h6 Nd2 Nce7
  - +0.10: a4 Bg4 Be2 Nc6 h3 Bxf3 Bxf3 g6 O-O Bg7
- Fascia: 17422 partite; vince il Bianco 44.8%, patta 4.5%, vince il Nero 50.7%
- Mosse più giocate: d4 40.5%, Bc4 24.7%, a3 8.0%, d3 6.1%, a4 5.8%
- Avversario: **d4** (40.5%, 7062 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:h2h3]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 40,5% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 92,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"h2h3","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":40.53495580300769,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 28: 1. e4 c5 2. Nf3 d6 3. c3 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: h3 Nc6 Bd3 e5 Bc2 d5 exd5 Qxd5 Qe2 Be6
  - 0.00: Bc4 Nxe4 Qa4+ Nc6 Bxf7+ Kxf7 Qxe4 d5 Ng5+ Kg8
  - 0.00: Be2 g6 O-O Bg7 d3 O-O Nbd2 Nc6 d4 cxd4
  - 0.00: Bd3 Bg4 h3 Bh5 Bc2 Nc6 d4 cxd4 cxd4 Bxf3
  - 0.00: Qe2 Nc6 d4 cxd4 cxd4 d5 e5 Ne4 Nc3 Qa5
- Fascia: 41436 partite; vince il Bianco 47.0%, patta 4.6%, vince il Nero 48.4%
- Mosse più giocate: d3 21.4%, e5 20.1%, d4 15.0%, Be2 12.8%, Qc2 8.6%
- Fine della linea: copertura

## Posizione 29: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7

- FEN: `rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.25: Bxd7+ Qxd7 c4 e5 Nc3 Be7 O-O Nc6 d3 Bd8
  - +0.08: c4 Nc6 d4 cxd4 Nxd4 g6 Nc3 Nf6 h3 Nxd4
  - +0.05: a4 Nf6 Nc3 g6 d4 cxd4 Nxd4 Bg7 Be3 O-O
- Fascia: 37559 partite; vince il Bianco 46.0%, patta 5.7%, vince il Nero 48.2%
- Mosse più giocate: Bxd7+ 70.0%, Nc3 8.5%, Qe2 7.5%, Bc4 6.7%, a4 4.7%
- Avversario: **Bxd7+** (70.0%, 26296 partite, solida)
  - Base (mossa): Il Bianco prende in d7 un alfiere con un suo alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d7 un alfiere con un suo alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c2c4]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b5d7]] compare nel 70% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:b8d7]], compare nel 64,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [2] {"kind":"scacco","params":{"da":"d7","pezzo":"b"},"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d7"} [3] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d7"} [5] {"a":"b5d7","b":"c2c4","distacco":"piccolo","pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":70.01251364519823,"pos":"rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d7"} [7] {"level":3,"percent":64.27674869727284,"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8d7"}

## Posizione 30: 1. e4 c5 2. Bc4 e6 3. Nf3 a6

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d4 b5 Bd3 c4 Be2 Nf6 e5 Nd5 c3 Nc6
  - 0.00: O-O b5 Be2 Bb7 d3 Nc6 Bf4 Nf6 Nbd2 Be7
  - 0.00: Be2 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 Qc7 Nxc6 bxc6
  - -0.04: Bb3 d5 exd5 exd5 d3 Nf6 O-O Be7 Re1 O-O
  - -0.09: d3 d5 exd5 exd5 Bb3 Nf6 O-O Be7 Re1 O-O
- Fascia: 96979 partite; vince il Bianco 43.3%, patta 4.0%, vince il Nero 52.7%
- Mosse più giocate: d4 18.5%, a3 17.5%, O-O 17.1%, a4 16.0%, Nc3 10.5%
- Fine della linea: copertura

## Posizione 31: 1. e4 c5 2. Bc4 e6 3. Nc3 a6

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/2p5/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.20: a4 Nf6 d3 d5 Ba2 dxe4 Nxe4 Be7 Nf3 Nbd7
  - -0.22: Bb3 b5 d3 Nc6 Nf3 Na5 O-O Bb7 Re1 Be7
  - -0.22: d3 b5 Bb3 Nc6 Nf3 Bb7 O-O Bd6 a4 b4
  - -0.36: Nf3 b5 Be2 Bb7 d3 Nc6 O-O Bd6 Nb1 Nf6
  - -0.38: a3 b5 Ba2 Nc6 d3 Bb7 f4 Qh4+ g3 Qd8
- Fascia: 44276 partite; vince il Bianco 44.3%, patta 4.1%, vince il Nero 51.6%
- Mosse più giocate: a3 32.8%, a4 30.7%, Nf3 17.5%, d3 9.7%, d4 4.7%
- Fine della linea: copertura

## Posizione 32: 1. e4 c5 2. Bc4 e6 3. d3 Nf6

- FEN: `rnbqkb1r/pp1p1ppp/4pn2/2p5/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.21: Nf3 d5 exd5 exd5 Bb5+ Nbd7 O-O Be7 d4 O-O
  - -0.23: Qe2 d5 exd5 Nxd5 Nf3 Be7 Nc3 O-O Bxd5 exd5
  - -0.23: a4 Nc6 Nc3 Be7 Nf3 O-O Ba2 d5 O-O b6
  - -0.25: Nd2 Be7 e5 Nd5 Ne4 O-O Bb3 d6 exd6 Bxd6
  - -0.29: Nc3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Nf3 Nc6 O-O Be7
- Fascia: 4487 partite; vince il Bianco 43.4%, patta 4.0%, vince il Nero 52.6%
- Mosse più giocate: Bg5 25.4%, Nf3 22.5%, Nc3 13.0%, a3 9.8%, h3 9.2%
- Fine della linea: copertura

## Posizione 33: 1. e4 c5 2. d4 cxd4 3. Qxd4 Nf6

- FEN: `rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - 0.00: Qa4 Nc6 Nc3 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nc3 Nc6 Qa4 e6 Nf3 Qc7 Nb5 Qb8 Nbd4 e5
  - 0.00: Nf3 Nc6 Qd3 d5 exd5 Qxd5 Nc3 Qxd3 Bxd3 Nb4
- Fascia: 5406 partite; vince il Bianco 39.8%, patta 3.4%, vince il Nero 56.8%
- Mosse più giocate: e5 33.9%, Nc3 30.6%, Nf3 7.4%, Bg5 7.4%, Qd1 3.4%
- Fine della linea: copertura

## Posizione 34: 1. e4 c5 2. d4 cxd4 3. c3 dxc3

- FEN: `rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - -0.12: Nxc3 Nc6 Nf3 e6 Be2 Be7 O-O d6 Qb3 Nf6
  - -0.83: Bc4 cxb2 Bxb2 e6 Nf3 Na6 Nc3 b6 O-O Nc5
  - -0.85: Nf3 cxb2 Bxb2 e6 Bd3 Na6 O-O Nc5 Nc3 b6
- Fascia: 130047 partite; vince il Bianco 51.3%, patta 3.6%, vince il Nero 45.1%
- Mosse più giocate: Nxc3 86.3%, Bc4 11.2%, Nf3 1.9%, bxc3 0.3%, Bd3 0.1%
- Avversario: **Nxc3** (86.3%, 112277 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f1c4]], la differenza è sensibile [[f:6]][[f:7]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'86,3% delle partite [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 48,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"f1c4","distacco":"sensibile","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":86.33570939737172,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":3,"percent":48.37128906946078,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 35: 1. e4 c5 2. Nc3 Nc6 3. Nf3 e5

- FEN: `r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.33: Bc4 d6 d3 Be7 Nd2 Nf6 Nf1 a6 a4 Bg4
  - +0.25: Nd5 d6 c3 Nf6 Bc4 Be7 d3 O-O Bd2 a6
  - +0.15: Bb5 d6 d3 Nf6 Bg5 Be7 Bc4 Rb8 a4 Nb4
  - +0.11: a4 Nf6 Bb5 d6 d3 Be7 Bg5 O-O Bxf6 Bxf6
- Fascia: 31398 partite; vince il Bianco 46.3%, patta 4.5%, vince il Nero 49.2%
- Mosse più giocate: Bc4 41.4%, Bb5 32.1%, d3 12.2%, a3 3.8%, Nd5 2.5%
- Fine della linea: copertura

## Posizione 36: 1. e4 c5 2. c3 Nf6 3. e5 Nd5

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: d4 cxd4 Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5
  - +0.06: Nf3 d6 d4 cxd4 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5
  - +0.01: Bc4 Nb6 Bb3 d6 exd6 Qxd6 d4 cxd4 Nf3 Nc6
- Fascia: 22607 partite; vince il Bianco 46.7%, patta 4.9%, vince il Nero 48.4%
- Mosse più giocate: d4 65.9%, Bc4 14.0%, Nf3 10.3%, c4 8.1%, Qf3 0.6%
- Avversario: **d4** (65.9%, 14902 partite, solida)
  - Base (mossa): Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d4 attacca il pedone in c5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Il pedone in d4 difende il pedone in e5, che prima nessun pezzo proteggeva [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 65,9% delle partite [[f:8]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 74,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":65.91763613040209,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":74.7652505088975,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [10] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 37: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.26: Nxe4 cxd6 Nc6 Be3 Nxd6 Nc3 g6 Nb5 Bg7 c3
  - +0.45: Qa5+ Bd2 Qxc5 Nc3 g6 Be3 Qa5 Nd2 Bg7 Nb3
  - +1.34: Nc6 Nc3 Qa5 cxd6 Nxe4 Qd5 Nxc3 Qxa5 Nxa5 Bd2
  - +1.54: Nbd7 Nc3 Nxc5 e5 Nfe4 Nxe4 Nxe4 Qd5 Nc5 exd6
  - +1.85: e6 Nc3 Qa5 cxd6 Nxe4 Qd3 Nxd6 Bf4 Qb4 Qd4
- Fascia: 2220 partite; vince il Bianco 49.2%, patta 4.9%, vince il Nero 45.9%
- Mosse più giocate: Nxe4 57.4%, Qa5+ 24.9%, dxc5 11.3%, Nc6 2.7%, d5 0.9%
- La tua mossa: **Nxe4** (regola: identita)
  - Base (mossa): Il cavallo prende il pedone in e4 e il materiale torna uguale [[f:1]]. Da lì attacca il pedone in c5, che non ha difensori [[f:2]].
  - Approfondita: Il cavallo arriva al centro e il materiale torna uguale [[f:1]]. Da e4 punta il pedone in c5, senza difesa [[f:2]], e intanto difende il pedone in d6 [[f:3]]. C'è anche [[l:P:d8a5]], poco indietro per l'analisi [[f:4]][[f:5]]. Per il Bianco una possibile continuazione è [[l:Q:c5d6]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"e4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"difende","params":{"attaccante":"c5","casa":"d6","chi":"p","con":"n","da":"e4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d8a5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"}

## Posizione 38: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 19017 partite; vince il Bianco 45.9%, patta 4.8%, vince il Nero 49.3%
- Mosse più giocate: cxd4 90.6%, Bg4 1.8%, Nc6 1.5%, g6 1.5%, b6 1.0%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 39: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - -0.07: dxe5 Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5 Ke2
  - +0.62: Nfd7 Bc4 cxd4 e6 fxe6 Nxd4 Nc5 Be3 Bd7 b4
  - +0.92: Ne4 dxc5 Nxc5 Nc3 Nc6 Be3 a6 exd6 exd6 Bc4
- Fascia: 710 partite; vince il Bianco 45.8%, patta 4.6%, vince il Nero 49.6%
- Mosse più giocate: dxe5 81.7%, Nd5 6.8%, Ne4 4.9%, Nfd7 3.1%, Ng4 2.1%
- La tua mossa: **dxe5** (regola: migliore)
  - Base (mossa): Il Nero prende in e5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone sfida il pedone avversario in d4, al centro [[f:1]][[f:2]]. Lasciando d6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in e5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone sfida il pedone avversario in d4, al centro [[f:1]][[f:2]]. Lasciando d6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f6d7]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d6e5]] compare nell'81,7% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:d4e5]]: la trovi nel 52,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1b5]] [[f:9]], che dà scacco al re [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [2] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6e5"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6e5"} [6] {"a":"d6e5","b":"f6d7","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":81.69014084507043,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"level":3,"percent":52.749140893470795,"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [9] {"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 40: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - 0.00: Nc6 O-O e6 Re1 Be7 c3 O-O a4 d5 Bb3
  - 0.00: e6 O-O Be7 a4 Nc6 Re1 O-O c3 d5 Bb3
  - 0.00: a6 O-O e6 a4 Be7 c3 O-O Re1 Nc6 Bf4
  - +0.06: h6 O-O e6 Re1 Be7 a4 O-O Bb3 Nc6 c3
  - +0.07: Qc7 O-O e6 c3 a6 a4 Be7 Bf4 O-O h3
- Fascia: 32393 partite; vince il Bianco 44.8%, patta 4.4%, vince il Nero 50.8%
- Mosse più giocate: g6 32.8%, e6 22.4%, Nc6 19.1%, a6 14.8%, Bg4 4.9%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1000 a 1399 [[l:P:b8c6]] si vede nel 16,8% delle partite [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Bianco è [[l:Q:f3g5]]: la trovi nel 26% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h2h3]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":16.841103710751664,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":25.99409863706618,"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3g5"} [8] {"pos":"r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 41: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e6 d4 cxd4 Nxd4 Be7 a4 O-O O-O Nc6 Be3
  - 0.00: a6 d4 cxd4 Nxd4 e6 a4 Nc6 Be3 Be7 O-O
  - +0.21: Qc7 O-O a6 Nd5 Nxd5 exd5 g6 Be2 Bg7 d4
- Fascia: 49120 partite; vince il Bianco 42.8%, patta 4.3%, vince il Nero 52.8%
- Mosse più giocate: g6 30.4%, e6 26.0%, Nc6 17.5%, a6 16.8%, Bg4 4.7%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. Meglio di [[l:P:g7g6]], la scelta più popolare, che per l'analisi è un errore [[f:2]][[f:3]][[f:4]].
  - Approfondita: Da e6 il pedone si mette di guardia alla casa d5 [[f:1]]. Se ti viene voglia di [[l:P:g7g6]], sappi che è la mossa più giocata qui ma che l'analisi la giudica un errore [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:d2d3]] [[f:5]]. Anche quel pedone dà un difensore a e4 [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [3] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"level":2,"percent":36.38965653375444,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 42: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Ng5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - -0.40: e6 d3 d5 Bb5+ Bd7 Bxd7+ Qxd7 e5 Ng8 c3
  - +0.10: d5 exd5 h6 Nf3 Nxd5 O-O e6 d4 Be7 Nc3
  - +3.79: Bg4 Bxf7+ Kd7 f3 h6 Bd5 hxg5 Bxb7 Nc6 fxg4
  - +4.51: Be6 Nxe6 fxe6 Bxe6 g6 d3 Bg7 c3 Na6 O-O
  - +4.81: Qa5 Bxf7+ Kd7 f4 Nc6 Nc3 Kc7 O-O h6 Ne6+
- Fascia: 13760 partite; vince il Bianco 40.7%, patta 3.6%, vince il Nero 55.7%
- Mosse più giocate: e6 93.4%, d5 3.8%, Be6 1.0%, h6 0.6%, g6 0.4%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d6d5]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 49,1% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 21,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d3]] [[f:7]], che difende il pedone in e4 [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"d6d5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":49.09428704133767,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":1,"percent":21.272727272727273,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 43: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.32: cxd4 Nxd4 Nf6 f3 e5 Nb3 Be7 Be3 Be6 Qd2
  - +0.50: Nd7 Be3 cxd4 Nxd4 Ngf6 Be2 e6 g4 h6 f4
  - +1.15: b6 dxc5 bxc5 e5 e6 exd6 Qxd6 Qxd6 Bxd6 Ne4
- Fascia: 7202 partite; vince il Bianco 47.9%, patta 4.3%, vince il Nero 47.8%
- Mosse più giocate: cxd4 92.2%, b6 2.4%, Bg4 0.9%, Nc6 0.8%, Nd7 0.8%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:b8d7]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 92,2% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'80,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"b8d7","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 44: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+

- FEN: `rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Nxd7 O-O Ngf6 Qe2 a6 Rd1 g6 c3 Bh6 c4
  - +0.23: Qxd7 c4 Nf6 Nc3 g6 d4 cxd4 Qxd4 Bg7 Qd3
  - +1.37: Kxd7 c3 Ke8 d4 e6 d5 Nf6 O-O e5 Qe2
- Fascia: 26291 partite; vince il Bianco 46.9%, patta 6.2%, vince il Nero 46.9%
- Mosse più giocate: Nxd7 64.3%, Qxd7 35.7%, Kxd7 0.0%
- La tua mossa: **Nxd7** (regola: migliore)
  - Base (mossa): Con la presa dell'alfiere in d7 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con la presa dell'alfiere in d7 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8d7]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b8d7]] compare nel 64,3% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 50,5% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d1e2]] [[f:10]], che difende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d7","conto":"uguale","pezzo":"n","preso":"b","riprende":"no"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"para-scacco","params":{"a":"d7","modo":"prende","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b8d7"} [5] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b8d7"} [7] {"a":"b8d7","b":"d8d7","distacco":"minimo","pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":64.27674869727284,"pos":"rn1qkbnr/pp1Bpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [9] {"level":3,"percent":50.476528739714674,"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [10] {"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [11] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"e2","pezzo":"p","stato":"scoperto"},"pos":"r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 45: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3

- FEN: `rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - -0.22: Nc6 Nf3 d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2
  - -0.17: e6 Nf3 Be7 Bc4 a6 O-O Nc6 Nd5 d6 Nxe7
  - -0.15: d6 Bc4 Nc6 Bg5 Nf6 Bxf6 gxf6 Nge2 e6 O-O
  - -0.06: a6 Nf3 e6 Bf4 Nc6 Be2 Nge7 Rc1 d5 exd5
  - 0.00: h6 Nf3 e6 Be2 Nc6 O-O d6 Qb3 Nf6 Rd1
- Fascia: 112236 partite; vince il Bianco 51.7%, patta 3.6%, vince il Nero 44.6%
- Mosse più giocate: Nc6 48.4%, e6 17.7%, e5 9.8%, d6 9.4%, g6 6.4%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 48,4% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 62,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":48.37128906946078,"pos":"rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":3,"percent":62.259074995393405,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 46: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4

- FEN: `rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: cxd4 Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5
  - +0.07: d6 Bc4 Nb6 Bb5+ Bd7 Bxd7+ Qxd7 dxc5 dxc5 f4
  - +0.46: Nc6 dxc5 e6 Nf3 Bxc5 b4 Be7 b5 Na5 c4
  - +0.47: e6 dxc5 Bxc5 Nf3 Qb6 Qe2 a5 g3 d6 exd6
  - +1.19: b6 dxc5 e6 cxb6 Qxb6 Nd2 Ba6 Ngf3 Bxf1 Kxf1
- Fascia: 15229 partite; vince il Bianco 47.2%, patta 5.2%, vince il Nero 47.6%
- Mosse più giocate: cxd4 74.8%, e6 13.5%, d6 6.3%, Nc6 3.4%, b6 0.4%
- La tua mossa: **cxd4** (regola: identita)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Smith-Morra Declined» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Alapin Variation, Smith-Morra Declined» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 74,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:c3d4]], che compare nell'84,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1f3]] [[f:8]], che attacca il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"openingId":"2af4b03ea9","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":74.7652505088975,"pos":"rnbqkb1r/pp1ppppp/8/2pnP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [7] {"level":3,"percent":84.20334135084184,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 47: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4

- FEN: `rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.29: cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7 Qe2 O-O
  - 0.00: Bb5+ Nc6 cxd6 Nxd6 Ba4 b5 Bb3 e6 O-O Be7
  - -0.09: Be3 Nxc5 Bxc5 dxc5 Qxd8+ Kxd8 Nc3 e6 O-O-O+ Nd7
  - -0.22: b4 e6 Bb2 dxc5 Qxd8+ Kxd8 Bd3 Nf6 b5 Nbd7
  - -0.32: Nc3 Nxc5 Be3 Ne6 h4 h5 Bb5+ Bd7 O-O Nc6
- Fascia: 1274 partite; vince il Bianco 43.6%, patta 5.8%, vince il Nero 50.5%
- Mosse più giocate: cxd6 82.4%, Bb5+ 5.5%, Be3 3.0%, Bc4 1.9%, Bd3 1.4%
- Avversario: **cxd6** (82.4%, 1050 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in d6, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:b8c6]] [[f:2]][[f:3]].
  - Approfondita: Il pedone bianco da c5 prende in d6 [[f:1]]. Potresti riprendere subito in d6, ma la tua mossa è [[l:Q:b8c6]], con il cavallo che entra in gioco [[f:1]][[f:2]][[f:3]]. Con quella mossa esce un cavallo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:f1b5]], poco indietro [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c5d6"} [2] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"} [5] {"a":"c5d6","b":"f1b5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"}

## Posizione 48: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 17220 partite; vince il Bianco 44.6%, patta 4.9%, vince il Nero 50.6%
- Mosse più giocate: Nxd4 82.1%, Qxd4 17.5%, Bb5+ 0.3%, Nd5 0.1%, Nb5 0.0%
- Avversario: **Nxd4** (82.1%, 14139 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 49: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. e5 dxe5

- FEN: `rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - 0.00: Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5 Bd2 e6
  - -0.02: dxe5 Qxd1+ Kxd1 Nd5 Bb5+ Nc6 Bxc6+ bxc6 Bd2 h5
  - -0.51: dxc5 Qxd1+ Kxd1 Nc6 Bb5 Bd7 Nc3 Rd8 Ke2 Nd4+
  - -0.63: Nxe5 Qxd4 Qxd4 cxd4 c3 dxc3 Nxc3 e6 g3 Nc6
- Fascia: 582 partite; vince il Bianco 43.6%, patta 4.6%, vince il Nero 51.7%
- Mosse più giocate: dxe5 52.7%, Nxe5 37.6%, Bb5+ 6.2%, dxc5 0.9%, d5 0.7%
- Fine della linea: copertura

## Posizione 50: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3 Nc6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/2p5/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.02: h3 g6 O-O Bg7 Nc3 a6 Nd5 Nd7 c3 e6
  - 0.00: a4 g6 c3 Bg7 O-O O-O Re1 h6 Be3 e5
  - 0.00: O-O g6 h3 Bg7 Nc3 O-O Be3 a6 a4 b6
  - 0.00: c3 g6 O-O Bg7 Re1 O-O a4 h6 Be3 e5
  - -0.06: Nc3 e6 d4 cxd4 Nxd4 Be7 O-O O-O Re1 Bd7
- Fascia: 15326 partite; vince il Bianco 45.2%, patta 4.3%, vince il Nero 50.5%
- Mosse più giocate: O-O 16.5%, Nc3 15.3%, Ng5 14.8%, Bg5 13.0%, c3 12.1%
- Fine della linea: copertura

## Posizione 51: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: d4 cxd4 Nxd4 a6 a4 Be7 O-O O-O Be3 Nc6
  - +0.04: a4 Nc6 d4 d5 exd5 exd5 Bb5 Be7 O-O O-O
  - 0.00: Be2 a6 d4 cxd4 Nxd4 Qc7 a4 b6 f4 Bb7
  - 0.00: O-O a6 d4 b5 Bd3 cxd4 Nxd4 Be7 a4 b4
- Fascia: 19693 partite; vince il Bianco 40.8%, patta 4.3%, vince il Nero 54.9%
- Mosse più giocate: d3 35.2%, O-O 24.8%, d4 23.6%, e5 6.0%, a3 4.6%
- Fine della linea: copertura

## Posizione 52: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Ng5 e6

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.47: d3 d5 Bb5+ Bd7 Bxd7+ Qxd7 Qe2 h6 Nf3 Nc6
  - -0.62: Qe2 Nc6 Bb5 Bd7 d3 Be7 Nf3 a6 Bxc6 Bxc6
  - -0.63: Bb5+ Bd7 Bxd7+ Qxd7 Nc3 Nc6 O-O O-O-O Nf3 d5
- Fascia: 12861 partite; vince il Bianco 38.6%, patta 3.6%, vince il Nero 57.8%
- Mosse più giocate: d3 26.8%, O-O 21.2%, Nc3 14.9%, d4 14.2%, Qf3 7.5%
- Fine della linea: copertura

## Posizione 53: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.35: Nxd4 Nf6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 h5
  - +0.25: Qxd4
  - -0.49: Nb1 e5 c3 Nf6 cxd4 Nxe4 Bd3 Nf6 dxe5 dxe5
  - -0.75: Ne2 e5 c3 Nf6 Bg5 Be7 Bxf6 Bxf6 cxd4 exd4
  - -1.13: Nd5 e6 Nf4 Nf6 Bd3 Nbd7 O-O Nc5 Re1 e5
- Fascia: 6637 partite; vince il Bianco 47.4%, patta 4.2%, vince il Nero 48.4%
- Mosse più giocate: Nxd4 80.6%, Qxd4 19.2%, Nd5 0.1%, Bc4 0.0%, Ne2 0.0%
- Avversario: **Nxd4** (80.6%, 5349 partite, solida)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1d4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f3d4]] compare nell'80,6% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 35,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":3,"percent":35.59879419018909,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 54: 1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Nxd7

- FEN: `r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.23: Qe2 e6 O-O Be7 d4 cxd4 Nxd4 Ngf6 b3 O-O
  - +0.19: c4 e6 Nc3 Rc8 Rb1 Be7 O-O a6 h3 Qc7
  - +0.19: O-O e6 Qe2 Be7 d4 cxd4 Nxd4 Ngf6 b3 O-O
  - +0.15: c3 Ngf6 Qe2 e6 d4 Be7 e5 dxe5 dxe5 Nd5
  - +0.10: d3 e6 O-O Be7 h3 Ngf6 c4 Ne5 Nc3 O-O
- Fascia: 16893 partite; vince il Bianco 46.9%, patta 6.0%, vince il Nero 47.1%
- Mosse più giocate: O-O 50.5%, d4 16.9%, Nc3 14.4%, d3 7.2%, c4 4.5%
- Fine della linea: copertura

## Posizione 55: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.26: Nf3 d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2 Nh5
  - -0.27: Bc4 e6 Nf3 Bb4 O-O Nge7 Be3 O-O Rc1 Ng6
  - -0.39: h3 e6 Nf3 a6 Be2 Bc5 a3 Nge7 O-O O-O
- Fascia: 54270 partite; vince il Bianco 50.9%, patta 3.7%, vince il Nero 45.4%
- Mosse più giocate: Nf3 62.3%, Bc4 30.4%, Bb5 2.2%, Bf4 2.0%, f4 1.0%
- Avversario: **Nf3** (62.3%, 33788 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 62,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 23,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e7e6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":62.259074995393405,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":3,"percent":23.7557976485816,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 56: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.07: Nf3 d6 cxd4 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - +0.05: cxd4 d6 Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7
  - 0.00: Bc4 Nb6 Bb3 d6 Nf3 Nc6 cxd4 dxe5 Nxe5 Nxe5
- Fascia: 15383 partite; vince il Bianco 46.5%, patta 5.0%, vince il Nero 48.5%
- Mosse più giocate: cxd4 84.2%, Nf3 7.1%, Qxd4 4.3%, Bc4 3.2%, c4 1.0%
- Avversario: **cxd4** (84.2%, 12953 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1f3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c3d4]] compare nell'84,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7d6]] [[f:8]], che sfida il pedone in e5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c3d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c3d4"} [3] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c3d4","distacco":"minimo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":84.20334135084184,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"level":3,"percent":35.76337941153757,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d6"} [9] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 57: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6

- FEN: `rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.23: Nc6 Be3 Nxd6 Nc3 e5 Bd3 Be7 Qe2 O-O Rd1
  - +0.39: Nxd6 Bf4 Nc6 Nc3 g6 Nb5 Bg4 Nxd6+ exd6 Be2
  - +0.52: Qxd6 Qxd6 Nxd6 Nc3 Nc6 Nd5 Kd7 Bf4 e6 Nc3
  - +0.56: a6 Qe2 Nxd6 Nc3 Nc6 Bf4 f6 O-O-O e5 Be3
  - +0.72: Bf5 Nd4 Bd7 dxe7 Bxe7 Bd3 Nf6 Nc3 Nc6 Be3
- Fascia: 1050 partite; vince il Bianco 45.0%, patta 5.9%, vince il Nero 49.0%
- Mosse più giocate: Nxd6 41.6%, Nc6 32.2%, Qxd6 14.9%, exd6 5.1%, Qb6 4.2%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il tuo cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. Così il centro ha un guardiano in più [[f:2]].
  - Approfondita: Prima lo sviluppo: il cavallo in c6 guarda il centro [[f:1]][[f:2]]. L'alternativa [[l:P:e4d6]] resta poco indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:c1e3]] [[f:5]]. Da e3 il pezzo appena uscito difende il pedone in f2 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [4] {"a":"b8c6","b":"e4d6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 58: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 175046 partite; vince il Bianco 46.5%, patta 4.6%, vince il Nero 48.8%
- Mosse più giocate: a6 54.0%, g6 28.4%, Nc6 7.1%, e5 4.5%, e6 3.8%
- La tua mossa: **a6** (regola: identita)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 59: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4 5. Nxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.24: Nf6 h3 e5 Nde2 h5 g3 b5 Nd5 Nbd7 Bg5
  - +0.28: Nc6 h3 Nf6 g4 g6 Be3 Nxd4 Bxd4 e5 Be3
  - +0.35: e6 g4 b5 a3 Bb7 Be3 Ne7 h4 Nbc6 f4
  - +0.48: e5 Nf5 Be6 Ne3 Nf6 g3 g6 Bg2 Bg7 O-O
  - +0.58: g6 Be3 Bg7 Qd2 Nf6 f3 h5 h3 b6 Bc4
- Fascia: 18245 partite; vince il Bianco 49.1%, patta 4.3%, vince il Nero 46.6%
- Mosse più giocate: Nf6 35.6%, e6 16.4%, Nc6 15.4%, e5 12.5%, g6 9.6%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 35,6% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 20,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c1e3]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.59879419018909,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":20.796067049694962,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [10] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 60: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3

- FEN: `r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.17: e6 Be2 Nf6 O-O Qc7 Nb5 Qb8 e5 Nd5 Bc4
  - -0.09: d6 Bc4 a6 O-O Nf6 Bf4 e6 Qe2 Nh5 Be3
  - 0.00: h6 Bc4 d6 O-O Bd7 Bf4 e5 Qb3 Na5 Bxf7+
- Fascia: 46355 partite; vince il Bianco 52.0%, patta 3.7%, vince il Nero 44.3%
- Mosse più giocate: d6 23.8%, e6 23.7%, g6 19.9%, e5 18.3%, Nf6 7.0%
- La tua mossa: **e6** (regola: migliore)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa d5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:e7e6]] compare nel 23,7% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 59,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1e2]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":23.69539424010355,"pos":"r1bqkbnr/pp1ppppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":3,"percent":59.687346134908914,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 61: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4

- FEN: `rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d6 Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7
  - +0.18: e6 Nf3 d6 Bc4 Be7 O-O O-O Qe2 a6 Nc3
  - +0.26: Nc6 Nc3 e6 Nf3 d6 Bd3 dxe5 dxe5 Nxc3 bxc3
- Fascia: 12949 partite; vince il Bianco 46.1%, patta 5.2%, vince il Nero 48.7%
- Mosse più giocate: Nc6 35.8%, d6 35.7%, e6 23.6%, g6 1.7%, Qa5+ 0.9%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e7e6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 35,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:g1f3]], compare nel 35,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":35.732488995289216,"pos":"rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":3,"percent":35.66839378238342,"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 62: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6

- FEN: `r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.20: Be3 Qxd6 Nbd2 Nf6 Nc4 Qxd1+ Rxd1 e6 Nd6+ Bxd6
  - +0.15: dxe7 Qxd1+ Kxd1 Bxe7 Be3 O-O a3 Rd8+ Kc1 Be6
  - 0.00: c3 Nxd6 Na3 e5 Be3 f6 Qc2 Be6 O-O-O Qa5
  - 0.00: a4 Qxd6 Qxd6 Nxd6 Na3 e5 Be3 f6 Nb5 Nxb5
  - 0.00: Nbd2 Nxd6 Nc4 e5 Be3 Be6 Nxd6+ Bxd6 Ng5 Bd5
- Fascia: 361 partite; vince il Bianco 35.2%, patta 3.6%, vince il Nero 61.2%
- Mosse più giocate: dxe7 26.9%, Bd3 24.4%, Bb5 23.0%, Nc3 6.1%, Bf4 4.4%
- Avversario: **dxe7** (26.9%, 97 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in e7, e tu puoi riprenderlo [[f:1]]. La tua risposta è lo scambio [[l:Q:d8d1]] [[f:2]].
  - Approfondita: Il pedone bianco prosegue la corsa e prende il pedone in e7 [[f:1]]. Lasciando d6, apre la strada alla donna bianca in d1 [[f:3]]. La tua mossa è [[l:Q:d8d1]], che dà scacco al re [[f:6]]. Appena sopra, per l'analisi, c'era [[l:P:c1e3]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d6e7"} [2] {"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d6e7"} [4] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [5] {"a":"c1e3","b":"d6e7","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"}

## Posizione 63: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 101298 partite; vince il Bianco 46.4%, patta 4.5%, vince il Nero 49.1%
- Mosse più giocate: Bg5 20.8%, Bc4 18.0%, Be3 16.3%, Bd3 15.5%, Be2 9.3%
- Fine della linea: copertura

## Posizione 64: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4 5. Nxd4 Nf6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 101298 partite; vince il Bianco 46.4%, patta 4.5%, vince il Nero 49.1%
- Mosse più giocate: Bg5 20.8%, Bc4 18.0%, Be3 16.3%, Bd3 15.5%, Be2 9.3%
- Fine della linea: copertura

## Posizione 65: 1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.09: Be2 Nf6 O-O d5 exd5 exd5 Qb3 Bb4 Rd1 Bxc3
  - -0.22: Bc4 Bb4 O-O Nge7 a3 Bxc3 bxc3 d5 exd5 exd5
  - -0.25: Bf4 Bb4 Qc2 Nge7 a3 Ba5 Be2 a6 O-O Bc7
  - -0.30: Bd3 d6 O-O Be7 Qe2 Nf6 Rd1 Bd7 Bf4 e5
  - -0.37: h3 Be7 Bb5 a6 Bxc6 bxc6 Qd4 Nf6 e5 Nd5
- Fascia: 16248 partite; vince il Bianco 49.1%, patta 3.7%, vince il Nero 47.2%
- Mosse più giocate: Bc4 59.7%, Bb5 8.1%, Be2 8.1%, Bf4 7.0%, Bd3 6.5%
- Fine della linea: copertura

## Posizione 66: 1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 d6

- FEN: `rnbqkb1r/pp2pppp/3p4/3nP3/3P4/8/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nf3 Nc6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7
  - 0.00: Bc4 Nb6 Bb3 dxe5 Qh5 e6 dxe5 Qd3 Nc3 Nc6
  - -0.09: exd6 Nc6 Nc3 Qxd6 Nf3 Bg4 Be2 e6 h3 Bh5
- Fascia: 4825 partite; vince il Bianco 42.4%, patta 5.6%, vince il Nero 52.0%
- Mosse più giocate: Nf3 35.7%, Bc4 27.0%, exd6 13.1%, Nc3 7.7%, f4 7.5%
- Fine della linea: copertura

## Posizione 67: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7

- FEN: `r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.10: Qxd1+ Kxd1 Bxe7 Be3 O-O a3 Rd8+ Kc1 Bg4 Bd3
  - +0.89: Bxe7 Qxd8+ Bxd8 Nbd2 Bf5 Nxe4 Bxe4 c3 Bd5 Be2
  - +0.91: Qxe7 Be2 Qf6 O-O Be7 Nbd2 Nxd2 Qxd2 O-O c3
- Fascia: 96 partite; vince il Bianco 32.3%, patta 5.2%, vince il Nero 62.5%
- Mosse più giocate: Qxd1+ 95.8%, Bxe7 3.1%, Qxe7 1.0%
- La tua mossa: **Qxd1+** (regola: migliore)
  - Base (mossa): La tua donna prende la donna in d1 con scacco [[f:1]][[f:2]]. Il Bianco può riprendere [[f:1]].
  - Approfondita: Scambio di donne, e con lo scacco [[f:1]][[f:2]]. L'analisi preferisce il cambio a [[l:P:f8e7]], che resta più indietro [[f:3]][[f:4]]. Le donne escono di scena insieme [[f:1]]. Il Bianco ha la mossa di re [[l:Q:e1d1]] per rispondere [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [2] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [3] {"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"} [4] {"a":"d8d1","b":"f8e7","distacco":"sensibile","pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"}

## Posizione 68: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+

- FEN: `r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.15: Kxd1 Bxe7 Be3 O-O Kc1 Rd8 a3 Be6 Bd3 Nf6
- Fascia: 88 partite; vince il Bianco 33.0%, patta 5.7%, vince il Nero 61.4%
- Mosse più giocate: Kxd1 100.0%
- Avversario: **Kxd1** (100.0%, 88 partite, solida)
  - Base (mossa): Il re bianco prende la donna in d1 e così esce dallo scacco [[f:1]][[f:2]]. Muovendosi rinuncia all'arrocco da entrambe le parti [[f:3]].
  - Approfondita: Il Bianco prende la donna con il re [[f:1]][[f:2]]. Il prezzo: addio arrocco, corto e lungo [[f:3]]. La tua mossa è [[l:Q:f8e7]], con l'alfiere che prende il pedone in e7 [[f:5]]. È anche la scelta dell'analisi per il Bianco [[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"k","preso":"q","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [2] {"kind":"para-scacco","params":{"a":"d1","modo":"re-prende","pezzo":"k"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [3] {"kind":"perde-arrocco","params":{"lato":"entrambi","pezzo":"k"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [4] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"} [5] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"}

## Posizione 69: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1

- FEN: `r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.21: Bxe7 Be3 O-O a3 Bf6 Kc1 Bf5 Bd3 Bg6 Rd1
  - +1.02: Nxe7 Bb5+ Nc6 Re1 Bf5 Be3 O-O-O+ Ke2 Bb4 c3
  - +1.14: Nxf2+ Ke1 Nxh1 exf8=Q+ Rxf8 Bd3 Bg4 Bd2 O-O-O Bc3
  - +1.44: Kxe7 Be3 Nf6 Bc4 Ng4 Re1 Nxe3+ Rxe3+ Kf6 Nbd2
  - +4.75: f5 exf8=Q+ Rxf8 Ke1 Be6 Be3 O-O-O Nbd2 Nf6 Bd3
- Fascia: 87 partite; vince il Bianco 33.3%, patta 5.7%, vince il Nero 60.9%
- Mosse più giocate: Bxe7 79.3%, Nxf2+ 20.7%
- La tua mossa: **Bxe7** (regola: migliore)
  - Base (mossa): Il tuo alfiere prende il pedone in e7 ed entra in gioco [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone che era arrivato fino a e7 sparisce, e l'alfiere intanto si sviluppa [[f:1]][[f:2]]. Ti avvicini anche all'arrocco corto [[f:3]]. L'analisi la preferisce a [[l:P:c6e7]], che resta più indietro [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:c1e3]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [4] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c6e7","distacco":"sensibile","pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"migliore","uci":"c1e3"}

## Posizione 70: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7

- FEN: `r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.06: Be3 O-O Nbd2 Rd8 a3 Nxd2 Nxd2 Bf5 c3 Ne5
  - -0.10: Ke1 O-O c3 Nc5 Nbd2 Re8 Nb3 Bf6+ Kd1 Rd8+
  - -0.62: Ke2 O-O Be3 Rd8 Nbd2 Nc5 Kd1 a6 Bc4 Bf5
  - -1.74: Rg1 Nxf2+ Ke2 Ne4 Be3 Bf5 g4 Bg6 Nc3 Nxc3+
  - -6.27: Bd3 Nxf2+ Ke2 Nxh1 Be3 O-O Nc3 Nb4 Rxh1 Nxd3
- Fascia: 68 partite; vince il Bianco 36.8%, patta 5.9%, vince il Nero 57.4%
- Mosse più giocate: Be3 63.2%, Ke1 13.2%, Ke2 11.8%, Bb5 5.9%, Bd3 2.9%
- Avversario: **Be3** (63.2%, 43 partite, solida)
  - Base (mossa): L'alfiere bianco esce in e3 e difende il pedone in f2, attaccato dal cavallo in e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:e8g8]] [[f:3]][[f:4]].
  - Approfondita: L'alfiere in e3 entra in gioco e protegge il pedone in f2 [[f:1]][[f:2]]. Da e3 controlla anche la casa d4 [[f:5]]. La tua mossa è [[l:Q:e8g8]]: arrocco corto, con il re in g8 [[f:3]][[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:d1e1]], poco indietro rispetto all'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [2] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [3] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"migliore","uci":"e8g8"} [4] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"effetto","uci":"e8g8"} [5] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"b"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [6] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"d1e1","distacco":"piccolo","pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","secondo":true,"type":"confronto"}

## Posizione 71: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7 8. Be3

- FEN: `r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.18: O-O a3 Rd8+ Kc1 Na5 Nbd2 Bf5 Nd4 Bg6 Bd3
  - +0.37: Bf6 Kc1 Bf5 Nbd2 Nxd2 Bxd2 O-O Bc3 Bxc3 bxc3
  - +0.43: Bg4 Bd3 O-O-O Nd2 Nxd2 Kxd2 Bf6 Kc1 Nb4 Bc4
  - +0.44: Bf5 Bd3 Rd8 Ke2 O-O Nc3 Nxc3+ bxc3 Be6 Rhd1
  - +0.48: Be6 Nbd2 O-O-O Kc1 Nxd2 Bxd2 Bf5 Bb5 Be4 Re1
- Fascia: 43 partite; vince il Bianco 44.2%, patta 9.3%, vince il Nero 46.5%
- Mosse più giocate: O-O 76.7%, Bg4 9.3%, Be6 4.7%, Nb4 2.3%, Bf5 2.3%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto: il re in g8 e la torre in f8 [[f:1]]. Il re lascia il centro.
  - Approfondita: Con l'arrocco il re si sposta di lato e la torre si attiva in f8 [[f:1]]. Una sola mossa e hai sistemato re e torre [[f:1]]. C'è anche [[l:P:e7f6]], poco indietro per l'analisi [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:a2a3]] [[f:4]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"e7f6","distacco":"piccolo","pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","secondo":true,"type":"confronto"} [4] {"pos":"r1b2rk1/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R w - -","type":"migliore","uci":"a2a3"}

## Posizione 72: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7 8. Be3 O-O

- FEN: `r1b2rk1/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.23: a3 Rd8+ Kc1 Be6 Nbd2 Nxd2 Nxd2 Rac8 c3 Na5
  - +0.22: Kc1 Bf5 a3 Bf6 Bd3 Bg6 Rd1 Na5 Nbd2 Nxd2
  - +0.19: Bd3 Nc5 Bc4 Bf5 Kc1 Rfd8 Rd1 Nb4 Rxd8+ Rxd8
  - +0.15: Bb5 Rd8+ Ke2 Nd6 Nc3 Bf6 Bd3 Be6 Ng5 Bc4
  - +0.12: Bc4 Bg4 Kc1 Rfd8 Re1 Bxf3 gxf3 Nxf2 a4 Nh3
- Fascia: 33 partite; vince il Bianco 42.4%, patta 12.1%, vince il Nero 45.5%
- Mosse più giocate: Bd3 63.6%, Nbd2 18.2%, Bb5 12.1%, a3 3.0%, c3 3.0%
- Fine della linea: dati-insufficienti
