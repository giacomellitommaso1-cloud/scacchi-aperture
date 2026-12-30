# Scheda dei fatti: King's Pawn Game (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b3-king-s-pawn-game-e2e4` (classica-tattica), albero `b3-king-s-pawn-game-e2e4`
- Metriche: solidità -1 cp, popolarità 49.8%, posizioni da imparare 50, copertura alla mossa 5 20.7%, S 0.10, T 0.05
- Pro: Scelta più comune: i giocatori da 1400 a 1799 fanno queste mosse di partenza con una frequenza del 50%, contro una del 14% per «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.4980530010649465} [2] {"metric":"popularity","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.1425626640405549}
- Pro: Più prevedibile: il 21% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 12% di «Difesa Siciliana» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.2071792776590041} [2] {"metric":"coverage5","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.11659676685818371}
- Contro: Più da studiare: le posizioni da imparare sono 50, contro 36 di «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":50} [2] {"metric":"theoryLoad","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":36}

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 7%, e5d4 7%
- Arrocco corto o lungo a 12 semimosse dalla chiave, sui rami con reach >= 5% che ci arrivano (reach totale 0.162207): Bianco 100%, Nero 44%
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nf3 99%, Nero Nc6 79%, Nero Nf6 58%, Bianco Bb5 52%, Bianco Ba4 34%, Nero Be7 19%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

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
- La tua mossa: **e5** (regola: identita)
  - Base (mossa): Il Nero risponde a tono: il suo pedone in e5 occupa il centro e controlla d4 [[f:1]][[f:2]]. Lasciando e7, apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in e5 si mette di fronte a quello bianco [[f:1]]. Da lì controlla la casa d4 [[f:2]]. La mossa più frequente del Bianco è [[l:Q:g1f3]] [[f:4]]. Quel cavallo attacca subito il pedone in e5, che nessun pezzo protegge [[f:5]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8c6]], che difende il pedone [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [6] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 2: 1. e4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5
  - +0.13: Nc3 Nc6 Nf3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6
  - +0.11: Bc4 Nf6 Nc3 Nc6 d3 Bb4 Nf3 d6 O-O Bxc3
  - -0.03: d3 Nc6 Nf3 Nf6 c4 Bc5 Be2 O-O O-O d6
  - -0.04: d4 exd4 Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5
- Fascia: 24028081 partite; vince il Bianco 50.7%, patta 4.2%, vince il Nero 45.1%
- Mosse più giocate: Nf3 66.5%, Bc4 11.6%, Nc3 5.7%, d4 5.1%, f4 5.0%
- Avversario: **Nf3** (66.5%, 15967406 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Bc4** (11.6%, 2797244 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e controlla la casa d5 [[f:1]][[f:2]]. È l'Apertura dell'Alfiere (Bishop's Opening) [[f:3]].
  - Approfondita: Il Bianco comincia dall'alfiere in c4 [[f:1]]. Da lì guarda d5 [[f:2]]. L'analisi preferisce [[l:P:g1f3]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"940ddf1d4d","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Nc3** (5.7%, 1367825 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Questa mossa porta alla posizione chiamata «Partita Viennese» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:b1c3]] si vede nel 5,9% delle partite [[f:8]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori sotto i 1000 (nel 37,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"56aefe7423","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":5.9224371758801,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":1,"percent":37.35466103770321,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **d4** (5.1%, 1216451 partite, solida)
  - Base (mossa): Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Ora l'alfiere in f8 non ha più libera la casa c5, controllata dal pedone in d4 [[f:3]]. Questa mossa porta alla posizione chiamata «Partita del Centro» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d2d4]] si gioca nel 5,1% dei casi [[f:8]]. Aspettati [[l:Q:e5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 72,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"0686b56021","pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"d2d4","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":5.062622354236279,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":72.57430234590049,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 3: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 15960147 partite; vince il Bianco 50.9%, patta 4.3%, vince il Nero 44.8%
- Mosse più giocate: Nc6 67.9%, d6 15.2%, Nf6 8.9%, Bc5 2.2%, Qf6 1.8%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Intanto il Nero fa uscire un pezzo e controlla la casa d4 [[f:2]][[f:3]].
  - Approfondita: È la mossa che fa due cose: protegge e5 e mette in gioco il cavallo [[f:1]][[f:2]]. Da c6 il cavallo controlla anche la casa d4 [[f:3]]. La risposta più comune del Bianco è [[l:Q:f1c4]] [[f:4]]. Si vedono anche [[l:Q:b1c3]], [[l:Q:d2d4]] e [[l:Q:f1b5]] [[f:5]][[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":9.54201736700008,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [6] {"level":3,"percent":20.4202691770404,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":19.493850892954438,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 4: 1. e4 e5 2. Bc4

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 Bc5 Nf3 d6 d4 exd4 Nxd4 O-O O-O
  - +0.20: Nc6 Nf3 Bc5 O-O Nf6 d3 d6 c3 a6 a4
  - +0.21: Bc5 Nf3 Nc6 O-O Nf6 d3 d6 c3 O-O Re1
  - +0.22: d6 Nf3 Nf6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O
  - +0.41: c6 Nc3 Bc5 Qg4 g6 d3 d6 Qe2 Nf6 a4
- Fascia: 2794414 partite; vince il Bianco 50.3%, patta 4.1%, vince il Nero 45.6%
- Mosse più giocate: Nf6 36.9%, Nc6 30.6%, Bc5 13.2%, d6 8.5%, c6 2.4%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4 [[f:1]]. Controlla anche la casa d5 [[f:2]].
  - Approfondita: Il cavallo in f6 punta il pedone in e4 [[f:1]][[f:3]]. Controlla le case d5 ed e4 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b8c6]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:b1c3]], che difende il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 5: 1. e4 e5 2. Nc3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.08: Nf6 Nf3 Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3
  - +0.10: Nc6 Nf3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3
  - +0.23: Bc5 Nf3 d6 d4 exd4 Nxd4 Nf6 Bf4 Nc6 Nxc6
  - +0.37: Bb4 Nd5 Bc5 d4 Bxd4 Nf3 Nc6 Bc4 Bc5 b4
  - +0.40: d6 d4 Nf6 Nf3 Nbd7 Bc4 Be7 a4 exd4 Qxd4
- Fascia: 1397342 partite; vince il Bianco 51.0%, patta 4.0%, vince il Nero 45.0%
- Mosse più giocate: Nf6 34.2%, Nc6 32.3%, Bc5 10.8%, d6 8.0%, Bb4 4.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Vienna Game: Falkbeer Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Vienna Game: Falkbeer Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 37,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:g1f3]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 54,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f1c4]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"2400f9cfff","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":37.35466103770321,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":1,"percent":54.8249040453789,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [10] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 6: 1. e4 e5 2. d4

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.11: exd4 Nf3 Bb4+ Nbd2 Nc6 Bd3 Nf6 O-O O-O e5
  - +0.40: d6 Nf3 exd4 Nxd4 Nf6 Nc3 Be7 g3 O-O Bg2
  - +0.64: Nc6 d5 Nce7 Nf3 Ng6 h4 h5 Nc3 Nf6 Bg5
  - +0.68: Qe7 Nf3 Nf6 dxe5 Nxe4 Be3 Nc6 Qd5 f5 Nbd2
  - +1.01: a6 dxe5 Nc6 Nf3 d6 Bg5 Be7 Bf4 Bg4 exd6
- Fascia: 1247538 partite; vince il Bianco 51.5%, patta 3.7%, vince il Nero 44.8%
- Mosse più giocate: exd4 72.6%, Nc6 9.4%, d6 5.5%, d5 2.6%, Nf6 2.3%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Center Game Accepted» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Center Game Accepted» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:d7d6]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e5d4]] compare nel 72,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:d1d4]], che compare nel 37% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:8]], che attacca il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e5d4"} [2] {"openingId":"38e2d4a3c2","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"d7d6","distacco":"sensibile","pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":72.57430234590049,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":3,"percent":36.990095639362345,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 7: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 10993954 partite; vince il Bianco 50.8%, patta 4.3%, vince il Nero 44.9%
- Mosse più giocate: Bc4 43.3%, d4 20.4%, Bb5 19.5%, Nc3 9.5%, c3 3.9%
- Avversario: **Bc4** (43.3%, 4756568 partite, solida)
  - Base (mossa): L'alfiere bianco esce in c4, controlla la casa d5 e spiana la strada all'arrocco [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove guarda la casa d5 [[f:1]][[f:2]]. Tra il re e la torre non restano pezzi e l'arrocco corto è più vicino [[f:3]]. Il repertorio risponde con [[l:Q:g8f6]]: il cavallo attacca il pedone in e4, che non ha difensori [[f:4]]. È anche la scelta più frequente in questa posizione [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"level":2,"percent":36.779757082116674,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}
- Avversario: **d4** (20.4%, 2244995 partite, solida)
  - Base (mossa): Il tuo pedone in d4 sfida subito il pedone in e5 [[f:1]]. È il colpo che definisce la «Partita Scozzese» («Scotch Game») [[f:2]].
  - Approfondita: Al centro si fa sul serio: il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apri la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Controlli anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:5]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"openingId":"85f4186ace","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}
- Avversario: **Bb5** (19.5%, 2143145 partite, solida)
  - Base (mossa): L'alfiere esce in b5: è la Partita Spagnola (Ruy Lopez) [[f:1]]. E l'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: L'alfiere bianco esce in b5 [[f:3]]. Si arriva così alla Partita Spagnola, in inglese Ruy Lopez [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto è a portata di mano [[f:2]]. L'analisi la sceglie per prima, con [[l:P:f1c4]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"openingId":"b6c46d6106","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [5] {"a":"f1b5","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Nc3** (9.5%, 1049045 partite, solida)
  - Base (mossa): Anche il secondo cavallo entra in gioco: da c3 protegge il pedone in e4 e guarda la casa d5 [[f:1]][[f:2]][[f:3]]. Nasce così la «Partita dei Tre Cavalli» («Three Knights Opening») [[f:7]].
  - Approfondita: Il cavallo esce in c3, protegge e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. Il Nero risponde più spesso con [[l:Q:g8f6]] [[f:4]]. Anche quel cavallo controlla il centro [[f:5]]. Se il Nero gioca [[l:Q:g8f6]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -:d2d4]], che apre il gioco [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [7] {"openingId":"8dd17036a8","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"}

## Posizione 8: 1. e4 e5 2. Bc4 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nc3 Bc5 Nf3 d6 O-O O-O d4 exd4 Nxd4 Bg4
  - 0.00: d3 c6 Nf3 d5 Bb3 Bd6 Nc3 O-O O-O dxe4
  - -0.11: d4 exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O
  - -0.14: Qf3 c6 Nc3 b5 Bb3 b4 Na4 d6 Ne2 c5
  - -0.25: Qe2 Bc5 Nf3 O-O d3 c6 Be3 Bxe3 fxe3 d5
- Fascia: 1031228 partite; vince il Bianco 50.6%, patta 3.9%, vince il Nero 45.5%
- Mosse più giocate: d3 42.2%, Nf3 21.4%, Nc3 18.7%, d4 7.9%, Qf3 6.1%
- Avversario: **d3** (42.2%, 435007 partite, solida)
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d2d3]] compare nel 31,4% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f8c5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 30,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":31.369922899610525,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [7] {"level":2,"percent":30.928514820098275,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"}
- Avversario: **Nf3** (21.4%, 220814 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:g1f3]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f6e4]] [[f:2]], che prende il pedone in e4 senza che si possa riprendere [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:g1f3]] il Nero ha un leggero vantaggio [[f:5]].
  - Approfondita: La mossa [[l:P:g1f3]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f6e4]] [[f:2]], che prende il pedone in e4 senza che si possa riprendere [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:g1f3]] il Nero ha un leggero vantaggio [[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 21,4% dei casi [[f:6]].
  - Fatti: [1] {"minCp":58,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"perdita","uci":"g1f3"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6e4"} [3] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"level":3,"percent":21.41272347143406,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"g1f3"}
- Avversario: **Nc3** (18.7%, 192991 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Vienna Game: Stanley Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d2d3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:b1c3]] si gioca nel 18,7% dei casi [[f:8]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8c5]], compare nel 33,4% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"160af83607","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":18.71467803434352,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":3,"percent":33.36965534447208,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 9: 1. e4 e5 2. Nc3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Bc4 Nc6 d3 Na5 Bb3 Bb4 Nf3 Nxb3 axb3 O-O
  - +0.03: Nf3 Nc6 h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3
  - 0.00: a3 Nc6 Nf3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
  - 0.00: h3 d5 exd5 Nxd5 Nf3 Nxc3 bxc3 e4 Qe2 Qe7
  - -0.03: g3 Bc5 Bg2 O-O Nge2 c6 O-O d5 exd5 cxd5
- Fascia: 528252 partite; vince il Bianco 52.1%, patta 4.0%, vince il Nero 43.9%
- Mosse più giocate: f4 42.2%, Nf3 28.5%, Bc4 15.1%, d3 5.0%, d4 2.5%
- Avversario: **f4** (42.2%, 223157 partite, solida)
  - Base (mossa): Il pedone in f4 sfida il pedone avversario in e5, al centro [[f:1]]. In f4 il pedone è indifeso [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in f4 sfida il pedone avversario in e5, al centro [[f:1]]. In f4 il pedone è indifeso [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:f1c4]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:f2f4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 42,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e5f4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 36,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che sfida il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"f4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"kind":"indifeso","params":{"casa":"f4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"statico"} [3] {"openingId":"2b8cc76b0d","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"f2f4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":42.24442122320408,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"level":3,"percent":36.203492786636296,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5f4"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Nf3** (28.5%, 150448 partite, solida)
  - Base (mossa): Il cavallo in f3 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in f3 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Petrov's Defense: Three Knights Game» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:f1c4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 28,5% dei casi [[f:8]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:b8c6]], compare nel 49,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"37006d27d7","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [7] {"a":"f1c4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":28.48034650129105,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [9] {"level":3,"percent":49.208502534851405,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 10: 1. e4 e5 2. d4 exd4

- FEN: `rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf3 Bb4+ Nbd2 c5 Bc4 d6 O-O Nc6 c3 dxc3
  - 0.00: Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5 Nxd5 Nxd5
  - -0.24: Ne2 c5 c3 Nf6 e5 Ng4 cxd4 cxd4 Nxd4 Nxe5
  - -0.27: Bc4 Nf6 Nf3 Bb4+ c3 dxc3 bxc3 d5 exd5 Bd6
- Fascia: 904753 partite; vince il Bianco 50.1%, patta 3.6%, vince il Nero 46.3%
- Mosse più giocate: Qxd4 37.0%, c3 35.6%, Nf3 17.5%, f4 4.2%, Bc4 3.9%
- Avversario: **Qxd4** (37.0%, 334669 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Partita del Centro» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. La donna in d4 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Questa mossa porta alla posizione chiamata «Partita del Centro» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:d1d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 37% delle partite [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'85,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"openingId":"9db26d8a8a","pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":36.990095639362345,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [9] {"level":3,"percent":85.30611024751883,"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **c3** (35.6%, 321652 partite, solida)
  - Base (mossa): Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Il pedone in c3 controlla la casa b4: se l'alfiere in f8 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Danese» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:c2c3]] si vede nel 35,6% delle partite [[f:8]]. Aspettati [[l:Q:d4c3]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 73,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"f8","da":"c3","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [4] {"openingId":"d84dcf3d14","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":35.551360426547355,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [9] {"level":3,"percent":73.79214881174568,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"}

## Posizione 11: 1. e4 e5 2. Nf3 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: Nf6 d3 Bc5 O-O d6 c3 a5 Re1 O-O h3
  - +0.10: Bc5 d3 Nf6 O-O d6 Re1 O-O c3 a5 Bb3
  - +0.35: Be7 d4 exd4 Nxd4 Nf6 Nc3 d6 O-O O-O Re1
  - +0.39: d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1
- Fascia: 5077851 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.7%
- Mosse più giocate: Nf6 30.8%, Bc5 30.7%, h6 17.8%, d6 5.2%, Nd4 4.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Contrattacco: il cavallo in f6 punta subito il pedone in e4, che nessun pezzo protegge [[f:1]]. E mentre lo fa, si sviluppa e guarda d5 [[f:2]][[f:3]].
  - Approfondita: Invece di aspettare, il Nero risponde colpo su colpo: il cavallo attacca e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche la casa d5 [[f:2]][[f:3]]. Il Bianco ha tre strade frequenti: [[l:Q:f3g5]], che punta f7 [[f:4]]. Poi [[l:Q:d2d3]], che protegge e4 con un pedone [[f:5]][[f:6]]. Infine [[l:Q:b1c3]], che fa uscire l'altro cavallo [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:f3g5]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:d7d5]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [5] {"level":2,"percent":26.94721024775068,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [7] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 12: 1. e4 e5 2. Nf3 Nc6 3. d4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5
  - +0.45: Nxd4 Nxd4 exd4 Qxd4 Qf6 Qc4 c6 Nc3 b5 Qd3
  - +0.72: Bd6 c3 exd4 cxd4 Bb4+ Nc3 d5 exd5 Qxd5 Be2
  - +0.76: d6 d5 Nb8 Be3 Nf6 Bd3 g6 h3 Bg7 c4
  - +0.81: d5 Nxe5 dxe4 Bb5 Bd7 Bxc6 Bxc6 O-O Bd6 Nxc6
- Fascia: 2271661 partite; vince il Bianco 53.5%, patta 4.2%, vince il Nero 42.2%
- Mosse più giocate: exd4 78.1%, d6 7.6%, Nf6 2.5%, d5 2.3%, Bd6 2.1%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in d4, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f3d4]] [[f:2]].
  - Approfondita: Il pedone nero in e5 prende il pedone in d4 [[f:1]]. La tua mossa è [[l:Q:f3d4]], con il cavallo che prende in d4 [[f:2]]. Così il materiale torna uguale [[f:2]]. Per l'analisi il Nero aveva anche [[l:P:c6d4]], poco indietro [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 13: 1. e4 e5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.18: Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1
  - +0.19: a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4
  - +0.36: Bc5 c3 Nf6 d4 exd4 e5 Nd5 cxd4 Bb4+ Nbd2
  - +0.37: Be7 c3 Nf6 d3 d6 h3 O-O O-O a6 Ba4
  - +0.43: Nge7 Nc3 a6 Bc4 d6 O-O Be6 Bb3 Bxb3 axb3
- Fascia: 2144138 partite; vince il Bianco 51.7%, patta 4.6%, vince il Nero 43.7%
- Mosse più giocate: d6 26.6%, a6 19.9%, Nf6 17.4%, Bc5 10.7%, Nge7 7.2%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]]. È la difesa Berlino della Spagnola [[f:2]].
  - Approfondita: Il Nero contrattacca: il cavallo in f6 punta il pedone in e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche le case d5 ed e4 [[f:3]]. Questa posizione si chiama Spagnola Berlino (Ruy Lopez: Berlin Defense) [[f:2]]. È la prima scelta dell'analisi, con [[l:P:a7a6]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:e1g1]], cioè l'arrocco corto [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"openingId":"ab4ecc6cd7","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [8] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 14: 1. e4 e5 2. Nf3 Nc6 3. Nc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.44: Bb4 Nd5 Nf6 Nxb4 Nxb4 d4 exd4 e5 Ne4 Nxd4
  - +0.56: Be7 d4 exd4 Nxd4 Nf6 Nxc6 dxc6 Qxd8+ Bxd8 Bf4
- Fascia: 1214234 partite; vince il Bianco 46.9%, patta 4.6%, vince il Nero 48.4%
- Mosse più giocate: Nf6 49.3%, Bc5 25.5%, Bb4 8.4%, d6 7.7%, a6 2.6%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6 e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]], che sfida subito il pedone in e5 [[f:3]].
  - Approfondita: Il cavallo nero entra in gioco e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]]: il pedone sfida quello in e5 [[f:4]][[f:3]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:5]]. Molti giocano invece [[l:Q:f1c4]] o [[l:Q:f1b5]], ma il repertorio apre il centro [[f:6]][[f:7]][[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [5] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [6] {"level":2,"percent":45.48394046181425,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"level":2,"percent":18.950867754629307,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 15: 1. e4 e5 2. Bc4 Nf6 3. d3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.03: c6 Nf3 d5 Bb3 a5 a4 Bb4+ c3 Bd6 O-O
  - +0.05: d6 Nf3 Be7 O-O O-O a4 Be6 Nc3 c6 Bxe6
  - +0.07: Bc5 Nf3 d6 O-O O-O c3 Bb6 Re1 c6 h3
  - +0.12: Be7 Nf3 d6 Nc3 c6 a4 O-O O-O Be6 Bxe6
  - +0.14: h6 Nf3 d6 O-O Be7 Nc3 O-O a4 c5 a5
- Fascia: 434729 partite; vince il Bianco 50.3%, patta 4.3%, vince il Nero 45.4%
- Mosse più giocate: Bc5 33.7%, Nc6 19.8%, h6 14.2%, d5 11.4%, c6 7.8%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone in c6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Bishop's Opening: Paulsen Defense» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:c7c6]] compare nel 6% delle partite tra giocatori da 1000 a 1399 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:g1f3]], che compare nel 33,2% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"c6","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"openingId":"b77b0b7680","pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":6.000317007449675,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"c7c6"} [9] {"level":2,"percent":33.21142284569139,"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"}

## Posizione 16: 1. e4 e5 2. Bc4 Nf6 3. Nf3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.50: Nxe4 Nxe5 d5 Be2 Bd6 Nf3 O-O d3 Nf6 O-O
  - 0.00: d5 exd5 e4 Ne5 Qe7 d4 exd3 f4 Ng4 O-O
  - +0.24: Nc6 d3 Bc5 O-O d6 c3 O-O Re1 a5 h3
  - +0.36: d6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O Nxe4 Nxe4
  - +0.80: Bd6 d4 Nc6 Nxe5 Bxe5 dxe5 Nxe5 Be2 d6 Nc3
- Fascia: 447734 partite; vince il Bianco 51.4%, patta 3.4%, vince il Nero 45.2%
- Mosse più giocate: Nc6 32.8%, Nxe4 21.2%, Bc5 20.1%, d6 8.1%, d5 6.2%
- La tua mossa: **Nxe4** (regola: punizione)
  - Base (mossa): Il Nero prende il pedone in e4 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende il pedone in e4 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d5]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:f6e4]] si gioca nel 21,2% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:f3e5]], compare nel 40,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d7d5","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":21.203884449248882,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"level":3,"percent":40.73640837574953,"pos":"rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 17: 1. e4 e5 2. Bc4 Nf6 3. Nc3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bc5 Nge2 d6 d4 exd4 Nxd4 O-O O-O Re8 Bg5
  - +0.06: Nc6 d3 Na5 Nge2 c6 O-O Bc5 h3 O-O a4
  - +0.11: Nxe4 Qh5 Nd6 Qxe5+ Qe7 Qxe7+ Bxe7 Be2 Nf5 Nf3
  - +0.16: Bb4 a3 Bc5 d3 c6 Nf3 d6 Ba2 Bb6 Ne2
  - +0.28: Be7 Nf3 Nc6 d3 O-O a3 d6 O-O Bg4 h3
- Fascia: 272562 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.6%
- Mosse più giocate: Bc5 33.4%, Nc6 22.4%, Bb4 13.8%, c6 10.9%, Nxe4 6.4%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:f8c5]] si vede nel 30,6% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 58,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [4] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":30.58271597137757,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"level":1,"percent":58.40812089052947,"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 18: 1. e4 e5 2. Nc3 Nf6 3. f4

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.21: d5 fxe5 Nxe4 Nf3 Bc5 d4 Bb4 Bd2 c5 Bd3
  - +0.29: d6 Nf3 Be7 d4 exd4 Qxd4 Nc6 Qd2 O-O a3
  - +0.48: exf4 e5 Ng8 Nf3 d6 d4 dxe5 Bb5+ c6 Bc4
- Fascia: 230475 partite; vince il Bianco 57.8%, patta 3.4%, vince il Nero 38.8%
- Mosse più giocate: exf4 36.2%, d6 23.9%, Nc6 17.9%, d5 13.3%, Bb4 3.2%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 sfida il pedone avversario in e4, al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 sfida il pedone avversario in e4, al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d6]], resta poco indietro [[f:6]][[f:7]]. La mossa [[l:P:d7d5]] compare nel 13,3% delle partite tra giocatori da 1400 a 1799 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:f4e5]], compare nell'82,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"0bc59714b2","pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":13.32031673717323,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":3,"percent":82.49111470113085,"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f4e5"} [10] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"f4e5"}

## Posizione 19: 1. e4 e5 2. Nc3 Nf6 3. Nf3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.39: Bb4 Nxe5 O-O Nd3 Bxc3 dxc3 Nxe4 Be2 d6 O-O
  - +0.47: d6 d4 Nbd7 Bc4 Be7 O-O O-O a4 exd4 Nxd4
- Fascia: 670059 partite; vince il Bianco 50.0%, patta 4.4%, vince il Nero 45.7%
- Mosse più giocate: Nc6 49.2%, Bc5 21.9%, Bb4 12.7%, d6 9.0%, d5 3.2%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Partita dei Quattro Cavalli» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 49,2% delle partite [[f:8]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 36,7% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:10]], che sfida il pedone in e5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"openingId":"8810204e4c","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"f8b4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":49.208502534851405,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":3,"percent":36.696865430016146,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [11] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 20: 1. e4 e5 2. d4 exd4 3. Qxd4

- FEN: `rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.08: Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5 exd5 Nxd5 Nxd5
  - -0.05: Nf6 Bd2 Be7 Nc3 Nc6 Qe3 d5 exd5 Nxd5 Nxd5
  - +0.35: a6 Nc3 Nc6 Qe3 Nf6 Bd2 Be7 O-O-O O-O Qg3
- Fascia: 334520 partite; vince il Bianco 45.4%, patta 4.1%, vince il Nero 50.5%
- Mosse più giocate: Nc6 85.3%, d6 4.8%, Nf6 3.0%, c5 2.6%, Qf6 1.8%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Il Nero sviluppa il cavallo in c6, da dove controlla la casa e5 al centro [[f:3]][[f:4]]. Questa mossa porta alla posizione chiamata «Center Game: Normal Variation» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:7]][[f:8]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'85,3% delle partite [[f:9]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:d4d1]]: la trovi nel 38,3% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [5] {"openingId":"a24a4be68d","pos":"r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"nome"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"} [8] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [9] {"level":3,"percent":85.30611024751883,"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"level":3,"percent":38.29595532167761,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"d4d1"}

## Posizione 21: 1. e4 e5 2. d4 exd4 3. c3

- FEN: `rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.28: dxc3 Nxc3 Bc5 Bc4 d6 Qb3 Qh4 Qc2 Qg4 f3
  - -0.18: Qe7 cxd4 Qxe4+ Be3 Bb4+ Nc3 Bxc3+ bxc3 Qc6 Qb3
  - 0.00: d5 exd5 Qxd5 cxd4 Bb4+ Nc3 Nc6 Nf3 Bg4 Be2
  - 0.00: Nf6 e5 Qe7 Nf3 d6 cxd4 dxe5 dxe5 Bg4 Nc3
  - 0.00: Ne7 Bd3 d5 cxd4 Nbc6 Ne2 dxe4 Bxe4 Bf5 Bf3
- Fascia: 321480 partite; vince il Bianco 53.9%, patta 3.3%, vince il Nero 42.8%
- Mosse più giocate: dxc3 73.8%, Nc6 9.4%, d5 4.0%, Nf6 3.2%, d6 2.7%
- La tua mossa: **dxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Gambetto Danese accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Gambetto Danese accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d8e7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d4c3]] compare nel 73,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 77,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:8]], che prende il pedone in c3 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d4c3"} [2] {"openingId":"12dff39c2a","pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"} [5] {"a":"d4c3","b":"d8e7","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":73.79214881174568,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [7] {"level":3,"percent":77.37384196414666,"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.10: d3 Bc5 O-O O-O Nc3 h6 h3 d6 Na4 Bb6
  - 0.00: d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6
  - 0.00: Qe2 Bc5 d3 O-O O-O Na5 Nxe5 d5 exd5 Re8
  - 0.00: Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5
  - 0.00: Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O O-O
- Fascia: 1711189 partite; vince il Bianco 50.8%, patta 3.8%, vince il Nero 45.4%
- Mosse più giocate: d3 33.0%, Ng5 30.5%, Nc3 17.5%, O-O 7.4%, d4 7.4%
- Avversario: **d3** (33.0%, 564939 partite, solida)
  - Base (mossa): Il Bianco, con il pedone in d3, difende il pedone in e4 attaccato dal cavallo in f6 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 [[f:2]].
  - Approfondita: Una mossa tranquilla e utile: il pedone in e4 era attaccato dal cavallo in f6, e ora è difeso [[f:1]]. La casa d2 si libera, con più spazio per l'alfiere in c1 [[f:2]]. La tua risposta è [[l:Q:f8c5]], che porta fuori l'alfiere [[f:4]]. La posizione ha un nome lungo, «Italian Game: Two Knights Defense, Modern Bishop's Opening» [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"ce9e077303","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}
- Avversario: **Ng5** (30.5%, 522371 partite, solida)
  - Base (mossa): Il cavallo in g5 punta il pedone in f7: se lo prende, il re non può riprendere [[f:1]]. Niente panico: la risposta è [[l:Q:d7d5]], che colpisce l'alfiere in c4 [[f:2]].
  - Approfondita: Il Bianco punta f7, il pedone protetto dal solo re, che qui non riuscirebbe a riprendere [[f:1]]. Lo stesso cavallo dà anche un difensore al pedone in e4 [[f:3]]. La tua mossa è [[l:Q:d7d5]]: il pedone attacca l'alfiere in c4 e sfida il pedone in e4 [[f:2]][[f:4]]. Attento a [[l:Q:f8c5]]: sembra una mossa di sviluppo, ma è un errore [[f:5]][[f:6]]. In quel caso una possibile continuazione è [[l:r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -:c4f7]], con l'alfiere che prende in f7 dando scacco, e poi [[l:r1bqk2r/pppp1Bpp/2n2n2/2b1p1N1/4P3/8/PPPP1PPP/RNBQK2R b KQkq -:e8e7]] [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [2] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"g5","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [4] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"minCp":87,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f8c5"} [6] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [7] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4f7"} [8] {"kind":"scacco","params":{"da":"f7","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4f7"}
- Avversario: **Nc3** (17.5%, 300034 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Italian Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:d2d3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:b1c3]] compare nel 21,7% delle partite tra giocatori da 1000 a 1399 [[f:8]]. Aspettati soprattutto [[l:Q:f8c5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 44,9% delle partite [[f:9]]. L'analisi risponde con [[l:Q:f6e4]] [[f:10]], che prende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"701e255f87","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [7] {"a":"d2d3","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":44.881786176247914,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [11] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"}
- Avversario: **d4** (7.4%, 126023 partite, solida)
  - Base (mossa): Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Il pedone in d4 controlla la casa c5: se l'alfiere in f8 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Two Knights Defense, Open Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:d2d3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 7,4% delle partite tra giocatori da 1400 a 1799 [[f:8]]. Aspettati [[l:Q:e5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 61,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"dad6c56a98","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [7] {"a":"d2d3","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":7.364645284652951,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":61.77821372629529,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 23: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O
  - -0.06: Bc4 Bb4+ c3 dxc3 O-O Nf6 e5 d5 exf6 dxc4
  - -0.25: c3 dxc3 Nxc3 Bb4 Bd3 d6 O-O Bxc3 bxc3 Nf6
  - -0.31: Nbd2 Be7 Nb3 Nf6 Bd3 d5 e5 Ne4 O-O Bg4
- Fascia: 1846885 partite; vince il Bianco 52.7%, patta 4.2%, vince il Nero 43.1%
- Mosse più giocate: Nxd4 56.5%, Bc4 25.8%, Ng5 10.5%, c3 6.2%, Bb5 0.3%
- Avversario: **Nxd4** (56.5%, 1042676 partite, solida)
  - Base (mossa): Il tuo cavallo prende il pedone in d4 e il materiale torna uguale [[f:1]]. Attenzione: il Nero può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Ecco il cavallo al centro, al posto del pedone nero [[f:1]]. Lasciando f3, apre la strada alla donna in d1 [[f:2]]. L'alternativa [[l:P:f1c4]] resta poco indietro [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:g8f6]], che attacca il pedone in e4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [4] {"a":"f3d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Bc4** (25.8%, 476832 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Questa mossa porta alla posizione chiamata «Gambetto Scozzese» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:f3d4]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:f1c4]] si vede nel 25,8% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:h7h6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 23,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"8fa186854d","pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [7] {"a":"f3d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":25.818174926971633,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [9] {"level":3,"percent":23.792990059617786,"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"}

## Posizione 24: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O
  - +0.17: d3 Bc5 c3 O-O O-O d6 Nbd2 a6 Bxc6 bxc6
  - +0.12: Nc3 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+
  - 0.00: Qe2 Bc5 O-O O-O Bxc6 dxc6 a4 Re8 Na3 Nh5
- Fascia: 373766 partite; vince il Bianco 52.6%, patta 4.4%, vince il Nero 43.0%
- Mosse più giocate: O-O 34.1%, Bxc6 24.0%, d3 21.9%, Nc3 16.4%, d4 1.4%
- Avversario: **O-O** (34.1%, 127389 partite, solida)
  - Base (mossa): Il Bianco arrocca corto e per ora lascia il pedone in e4 dove sta [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Re in g1 e torre in f1 [[f:1]]. Il pedone in e4 per ora resta dov'è [[f:1]]. L'analisi la mette al primo posto [[f:3]]. L'alternativa [[l:P:d2d3]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:f6e4]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"}
- Avversario: **Bxc6** (24.0%, 89763 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:e1g1]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b5c6]] compare nel 33,3% delle partite [[f:6]]. Aspettati [[l:Q:d7c6]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 65,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"b5c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.31458014586321,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"level":2,"percent":65.88825165699372,"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"}
- Avversario: **d3** (21.9%, 81907 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Anti-Berlin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e1g1]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d2d3]] si vede nel 21,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8c5]], compare nel 36,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"d6a85572ce","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [6] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":21.913978264475634,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [8] {"level":3,"percent":36.12456240927997,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}
- Avversario: **Nc3** (16.4%, 61335 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:e1g1]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:b1c3]] si vede nel 16,4% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 27,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:c6d4]] [[f:10]], che occupa la casa d4 al centro [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"ac3247a876","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [7] {"a":"e1g1","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":16.409999839471755,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":3,"percent":27.226974383907137,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"c6d4"} [11] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"c6d4"}

## Posizione 25: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 940767 partite; vince il Bianco 47.7%, patta 4.7%, vince il Nero 47.6%
- Mosse più giocate: Bc4 36.7%, d4 22.6%, Bb5 21.3%, d3 7.6%, a3 3.1%
- Avversario: **Bc4** (36.7%, 345232 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Italian Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:d2d4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:f1c4]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 51,3% delle partite [[f:8]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:f8c5]]: la trovi nel 53,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"701e255f87","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"f1c4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":1,"percent":51.29349729907637,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"level":1,"percent":53.811411981690604,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"}

## Posizione 26: 1. e4 e5 2. Bc4 Nf6 3. d3 c6

- FEN: `rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.11: Bb3 a5 a4 d5 Nf3 Bb4+ c3 Bd6 O-O O-O
  - +0.06: Nf3 d5 Bb3 a5 a4 Bb4+ c3 Bd6 O-O O-O
  - -0.04: Ne2 d5 exd5 cxd5 Bb3 a5 a4 Bc5 Be3 Bxe3
- Fascia: 35284 partite; vince il Bianco 44.7%, patta 3.9%, vince il Nero 51.4%
- Mosse più giocate: Nf3 25.2%, Bg5 23.6%, a3 12.7%, Nc3 11.9%, h3 7.3%
- Fine della linea: copertura

## Posizione 27: 1. e4 e5 2. Bc4 Nf6 3. Nf3 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.40: Nxe5 d5 Be2 Bd6 Nf3 O-O d3 Nf6 O-O Re8
  - -0.48: d3 Nc5 Nxe5 d5 Bb3 Nxb3 axb3 Bd6 d4 Bxe5
  - -0.52: Nc3 Nxc3 dxc3 f6 O-O Nc6 b4 d6 a4 Qe7
- Fascia: 94893 partite; vince il Bianco 47.0%, patta 3.3%, vince il Nero 49.7%
- Mosse più giocate: Nxe5 40.7%, Qe2 16.0%, O-O 13.6%, d3 11.7%, Bxf7+ 8.3%
- Fine della linea: copertura

## Posizione 28: 1. e4 e5 2. Bc4 Nf6 3. Nc3 Bc5

- FEN: `rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Nf3 d6 d3 c6 a4 O-O h3 Re8 Ng5 Rf8
  - 0.00: d3 c6 Nf3 d6 h3 O-O a4 Re8 Ng5 Rf8
  - 0.00: a4 O-O Nf3 d6 d3 c6 h3 Re8 Ng5 Rf8
  - 0.00: h3 d6 d3 c6 Nf3 O-O a4 Re8 Ng5 Rf8
  - 0.00: Nge2 d6 O-O O-O d4 exd4 Nxd4 Re8 Bg5 Nbd7
- Fascia: 118943 partite; vince il Bianco 50.0%, patta 4.0%, vince il Nero 46.0%
- Mosse più giocate: Nf3 35.8%, d3 35.0%, h3 14.3%, f4 5.1%, Qf3 2.3%
- Fine della linea: copertura

## Posizione 29: 1. e4 e5 2. Nc3 Nf6 3. f4 d5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - -0.13: fxe5 Nxe4 Qf3 f5 d3 Nxc3 bxc3 d4 Be2 dxc3
  - -0.34: Nf3 exf4 exd5 Nxd5 Bb5+ c6 Qe2+ Be6 Nxd5 Qxd5
  - -0.42: exd5 Nxd5 Nf3 exf4 Bb5+ c6 Qe2+ Be6 Nxd5 Qxd5
  - -0.52: d3 exf4 Nf3 Nc6 Bxf4 Bb4 exd5 Nxd5 Bd2 O-O
  - -0.78: Qf3 Nc6 Bb5 Bd7 Nge2 dxe4 Nxe4 Qe7 fxe5 Qxe5
- Fascia: 30950 partite; vince il Bianco 45.5%, patta 3.9%, vince il Nero 50.6%
- Mosse più giocate: fxe5 82.5%, exd5 10.5%, Nf3 2.2%, d3 2.2%, d4 0.8%
- Avversario: **fxe5** (82.5%, 25531 partite, solida)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f4e5]] compare nell'82,5% delle partite [[f:6]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 92,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"f4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"f4e5"} [3] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"f4e5"} [5] {"a":"f4e5","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":82.49111470113085,"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f4e5"} [7] {"level":3,"percent":92.8868161153786,"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6e4"}

## Posizione 30: 1. e4 e5 2. Nc3 Nf6 3. Nf3 Nc6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 940767 partite; vince il Bianco 47.7%, patta 4.7%, vince il Nero 47.6%
- Mosse più giocate: Bc4 36.7%, d4 22.6%, Bb5 21.3%, d3 7.6%, a3 3.1%
- Fine della linea: copertura

## Posizione 31: 1. e4 e5 2. d4 exd4 3. Qxd4 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.01: Qe3 Nf6 Bd2 Be7 Nc3 d5 Nxd5 Nxd5 exd5 Qxd5
  - -0.07: Qd3 d5 Qxd5 Qxd5 exd5 Nb4 Bb5+ Bd7 Bxd7+ Kxd7
  - -0.21: Qc4 Nf6 Nc3 Bb4 Ne2 O-O Bg5 h6 Bxf6 Qxf6
  - -0.28: Qa4 Bc5 Nf3 d6 Nc3 Ne7 Qc4 O-O Be2 Bg4
  - -0.34: Qd2 Nf6 Nc3 Bb4 f3 d5 a3 Bxc3 Qxc3 O-O
- Fascia: 285239 partite; vince il Bianco 44.9%, patta 4.0%, vince il Nero 51.1%
- Mosse più giocate: Qd1 38.3%, Qe3 32.6%, Qa4 12.3%, Qd3 4.8%, Qc4 4.5%
- Fine della linea: copertura

## Posizione 32: 1. e4 e5 2. d4 exd4 3. c3 dxc3

- FEN: `rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.21: Nxc3 Bc5 Bc4 d6 Nf3 Nf6 Bg5 O-O O-O Nbd7
  - -0.34: Bc4 cxb2 Bxb2 Nf6 e5 Bb4+ Bc3 Qe7 Qe2 Ng8
  - -0.62: Nf3 cxb2 Bxb2 Nf6 Nc3 d6 Bc4 Be7 e5 dxe5
  - -0.91: Qb3 cxb2 Bxb2 Nf6 Nc3 Bc5 e5 Ng4 Ne4 Qe7
  - -1.46: Bd3 cxb2 Bxb2 d6 Nf3 Nf6 O-O Nbd7 Qc2 Be7
- Fascia: 237579 partite; vince il Bianco 55.4%, patta 3.2%, vince il Nero 41.4%
- Mosse più giocate: Bc4 77.4%, Nxc3 17.7%, Nf3 3.5%, bxc3 0.4%, Qb3 0.2%
- Fine della linea: copertura

## Posizione 33: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.09: Bc5 c3 d6 h3 O-O O-O a5 Re1 h6 Bb5
  - +0.17: a6 O-O Bc5 a4 O-O c3 d6 h3 Ba7 Re1
  - +0.24: h6 c3 Be7 O-O d6 a4 O-O Re1 Be6 Bxe6
  - +0.27: Be7 O-O d6 c3 h6 a4 O-O Re1 Be6 Bxe6
  - +0.36: d5 exd5 Nxd5 O-O Be7 Re1 f6 c3 Bg4 h3
- Fascia: 599928 partite; vince il Bianco 51.2%, patta 4.2%, vince il Nero 44.6%
- Mosse più giocate: Bc5 47.6%, h6 18.7%, d5 12.4%, Be7 8.0%, d6 5.9%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): Il tuo alfiere esce in c5 e da lì controlla la casa d4 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Alfiere in c5, a guardare dritto verso il centro [[f:1]][[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. Il nome della posizione è «Italian Game: Giuoco Pianissimo, Normal» [[f:4]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"75fe97079a","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 34: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3
  - +1.06: Bc5 Bxf7+ Ke7 Bc4 Rf8 Nc3 h6 Nf3 d6 O-O
  - +2.36: Qe7 Bxf7+ Kd8 Bb3 Ke8 Nf7 Rg8 Nc3 Nd4 Ng5
- Fascia: 522634 partite; vince il Bianco 51.8%, patta 3.2%, vince il Nero 45.0%
- Mosse più giocate: d5 78.8%, Bc5 10.5%, Nxe4 7.4%, Qe7 1.2%, h6 0.5%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca l'alfiere in c4 e sfida il pedone in e4: due problemi in una mossa per il Bianco [[f:1]][[f:2]]. È la scelta migliore contro il cavallo in g5 [[f:3]].
  - Approfondita: Ecco l'antidoto: il pedone attacca l'alfiere in c4, che vale più del pedone, e insieme sfida il pedone in e4 [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. La risposta che arriva quasi sempre è [[l:Q:e4d5]] [[f:5]][[f:6]]. Se il Bianco gioca [[l:Q:e4d5]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -:c6a5]], con il cavallo che va sull'alfiere [[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"level":2,"percent":94.18180908982941,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [7] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"}

## Posizione 35: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O Bg4 Bxc6+
  - +0.05: Bc5 d3 a6 O-O d6 a3 Nd4 h3 O-O Nxd4
  - +0.22: Be7 O-O O-O d3 d6 a4 Na5 Ba2 c5 Bd2
- Fascia: 701370 partite; vince il Bianco 46.7%, patta 4.4%, vince il Nero 48.9%
- Mosse più giocate: Bc5 40.4%, Nxe4 19.5%, Bb4 11.7%, h6 11.4%, d6 5.9%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:f6e4]] si vede nel 4,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:c3e4]], compare nell'87,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":4.812697262492445,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"}

## Posizione 36: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: exd4 e5 Ne4 Qe2 Nc5 c3 d3 Qe3 Be7 b4
  - +0.39: d6 d5 Nb8 Nc3 Be7 b3 O-O a4 Nbd7 Ba3
  - +0.55: Nxe4 dxe5 d6 Bxf7+ Kxf7 Qd5+ Be6 Qxe4 h6 Nc3
- Fascia: 131514 partite; vince il Bianco 54.1%, patta 3.3%, vince il Nero 42.6%
- Mosse più giocate: exd4 61.8%, Nxe4 12.0%, d6 9.3%, d5 5.6%, Nxd4 3.9%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, Dubois Réti Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, Dubois Réti Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e5d4]] compare nel 61,8% delle partite [[f:6]]. Aspettati [[l:Q:e4e5]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 50,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"openingId":"b43988e612","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"d7d6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":61.77821372629529,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":3,"percent":50.24326398975033,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 37: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.06: Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.17: Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.17: Qf6 c3 Bc5 Be3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.36: Bb4+ c3 Bc5 Be3 Bb6 Nf5 Bxe3 Nxe3 d6 Bd3
  - +0.51: Be7 Nc3 Nf6 Bf4 d6 Qd2 Nxd4 Qxd4 a6 O-O-O
- Fascia: 1043295 partite; vince il Bianco 51.5%, patta 4.8%, vince il Nero 43.6%
- Mosse più giocate: Nxd4 44.1%, Bc5 20.8%, Nf6 11.6%, Qf6 6.5%, Ne5 4.1%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Scotch Game: Schmidt Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8c5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 14,1% delle partite tra giocatori da 1000 a 1399 [[f:8]]. Aspettati soprattutto [[l:Q:d4c6]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 55,8% delle partite [[f:9]]. L'analisi risponde con [[l:Q:b1c3]] [[f:10]], che difende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"f2ef9c76fc","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8c5","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":14.12887103022385,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":55.830388692579504,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [11] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 38: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - -0.09: Bb4+ c3 dxc3 bxc3 Ba5 O-O Bb6 a4 d6 Nbd2
  - 0.00: Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O
  - 0.00: Bc5 Ng5 Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ g6 Qxc5
  - +0.32: d6 Nxd4 Nf6 O-O Be7 Nxc6 bxc6 Nc3 O-O b3
  - +0.34: Be7 Nxd4 Nf6 Nc3 d6 O-O O-O Nxc6 bxc6 b3
- Fascia: 489619 partite; vince il Bianco 55.3%, patta 3.7%, vince il Nero 41.0%
- Mosse più giocate: h6 23.8%, Bc5 21.5%, Nf6 19.6%, Bb4+ 9.5%, d6 9.3%
- La tua mossa: **Bb4+** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì dà scacco al re [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, London Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì dà scacco al re [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, London Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f8b4]] compare nel 9,5% delle partite tra giocatori da 1400 a 1799 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c2c3]], compare nell'89,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"scacco","params":{"da":"b4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"4a7b1e9152","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":9.547832089849456,"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":3,"percent":89.34503424657534,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"}

## Posizione 39: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4
  - +0.38: Bc5 Nxe5 Nxe4 Qe2 Nxe5 d4 Be7 dxe5 a6 Bd3
  - +0.42: Be7 Re1 d6 c3 a6 Bxc6+ bxc6 d4 exd4 cxd4
- Fascia: 127285 partite; vince il Bianco 57.5%, patta 4.2%, vince il Nero 38.4%
- Mosse più giocate: Bc5 29.2%, Nxe4 25.6%, d6 18.1%, a6 12.3%, Bd6 4.3%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il cavallo nero prende il pedone in e4 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 prende il pedone in e4 [[f:1]]. Lasciando f6, apre anche la linea della donna in d8 [[f:3]]. È la prima scelta dell'analisi; [[l:P:f8c5]] resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Per il Bianco una possibile continuazione è [[l:Q:f1e1]], con la torre sulla colonna del cavallo [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 40: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Bxc6

- FEN: `r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.13: dxc6 Qe2 Nd7 Nc3 Bd6 d4 O-O O-O Re8 Bg5
  - +0.21: bxc6 O-O d5 Nxe5 dxe4 d4 c5 dxc5 Ba6 Qxd8+
  - +3.75: Be7 Ba4 Nxe4 Nxe5 O-O O-O d6 Nf3 d5 d3
  - +3.89: Bd6 Ba4 Nxe4 d4 exd4 Qxd4 O-O O-O Nc5 Nc3
- Fascia: 89738 partite; vince il Bianco 48.8%, patta 4.8%, vince il Nero 46.4%
- Mosse più giocate: dxc6 71.8%, bxc6 27.7%, Nxe4 0.2%, Bc5 0.1%, a6 0.0%
- La tua mossa: **dxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:b7c6]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d7c6]] compare nel 65,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f3e5]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 47,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d3]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [4] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":65.88825165699372,"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"level":2,"percent":47.329078737780186,"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 41: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.07: Bc5 c3 O-O O-O d5 exd5 Qxd5 Bc4 Qd8 Bg5
  - +0.15: d6 O-O Be7 c3 a6 Ba4 O-O Re1 b5 Bc2
  - +0.20: Bd6 Nbd2 a6 Bxc6 dxc6 Nc4 Qe7 O-O O-O Re1
  - +0.33: Ne7 d4 Nxe4 dxe5 c6 Bd3 Nc5 O-O d5 exd6
  - +0.43: Qe7 O-O g6 Nc3 a6 Ba4 Bg7 Bg5 Qd6 d4
- Fascia: 81983 partite; vince il Bianco 51.3%, patta 4.3%, vince il Nero 44.4%
- Mosse più giocate: Bc5 36.1%, d6 21.2%, a6 15.7%, h6 5.6%, Nd4 5.3%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da c5 controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da c5 controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8c5]] compare nel 36,1% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 31,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:9]], che controlla la casa d4 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"d7d6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":36.12456240927997,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"level":3,"percent":31.846208572953106,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [10] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"}

## Posizione 42: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Nc3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.02: Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5 Qe2+
  - +0.04: Bb4 O-O O-O Bxc6 dxc6 Nxe5 Re8 Nd3 Bxc3 dxc3
  - +0.09: Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Neg4 h3
  - +0.12: Bd6 d3 O-O O-O h6 Bc4 Re8 a3 Bf8 Be3
  - +0.35: h6 d4 Bb4 Nxe5 Nxe4 Qd3 Nf6 O-O O-O Ne2
- Fascia: 263272 partite; vince il Bianco 49.4%, patta 5.0%, vince il Nero 45.6%
- Mosse più giocate: d6 27.2%, Bc5 22.6%, a6 18.0%, Bb4 12.7%, Nd4 9.3%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation, Rubinstein Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation, Rubinstein Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c6d4]] si gioca nel 9,3% dei casi [[f:6]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 39,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"openingId":"f7cd5ca90a","pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"c6d4"} [5] {"a":"c6d4","b":"f8b4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":9.303685921784314,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"c6d4"} [7] {"level":3,"percent":39.268699865629706,"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 43: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O Bg4 Bxc6+
  - +0.05: Bc5 d3 a6 O-O d6 a3 Nd4 h3 O-O Nxd4
  - +0.22: Be7 O-O O-O d3 d6 a4 Na5 Ba2 c5 Bd2
- Fascia: 701370 partite; vince il Bianco 46.7%, patta 4.4%, vince il Nero 48.9%
- Mosse più giocate: Bc5 40.4%, Nxe4 19.5%, Bb4 11.7%, h6 11.4%, d6 5.9%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:f6e4]] si vede nel 4,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:c3e4]], compare nell'87,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":4.812697262492445,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"}

## Posizione 44: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - -0.17: Nxe4 Nf3 Bc5 d4 Bb4 Bd2 c5 Nxe4 dxe4 c3
  - +1.50: d4 exf6 dxc3 bxc3 Qxf6 Nf3 Qc6 Be2 Be7 O-O
  - +1.71: Bg4 Be2 Bxe2 Qxe2 d4 exf6 dxc3 bxc3 Qxf6 Nf3
- Fascia: 25516 partite; vince il Bianco 46.2%, patta 3.8%, vince il Nero 50.0%
- Mosse più giocate: Nxe4 92.9%, d4 3.0%, Ng4 2.9%, Bg4 0.5%, dxe4 0.3%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Così il cavallo si toglie dall'attacco del pedone in e5 e in e4 è al sicuro [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Così il cavallo si toglie dall'attacco del pedone in e5 e in e4 è al sicuro [[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d5d4]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f6e4]] compare nel 92,9% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d1f3]], compare nel 44% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6e4"} [6] {"a":"f6e4","b":"d5d4","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":92.8868161153786,"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"level":3,"percent":44.042391487924334,"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1f3"} [9] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"d1f3"}

## Posizione 45: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: c3 O-O O-O d6 h3 h6 Nbd2 a5 Re1 Be6
  - +0.15: O-O d6 c3 O-O h3 a5 Re1 h6 Bb5 Ba7
  - +0.14: h3 a5 O-O d6 c3 h6 Nbd2 Ba7 Bb5 O-O
  - +0.14: Nc3 h6 O-O O-O a3 a6 Be3 d6 Bxc5 dxc5
- Fascia: 447377 partite; vince il Bianco 49.5%, patta 4.2%, vince il Nero 46.2%
- Mosse più giocate: O-O 21.2%, Bg5 16.5%, c3 16.2%, Nc3 12.4%, Ng5 11.9%
- Avversario: **O-O** (21.2%, 94701 partite, solida)
  - Base (mossa): Il Bianco fa l'arrocco corto: il re si sistema in g1 e la torre in f1 [[f:1]]. La tua risposta è [[l:Q:e8g8]], lo stesso arrocco dall'altra parte [[f:2]][[f:3]].
  - Approfondita: Il re bianco si mette al riparo, con la torre in f1 accanto [[f:1]]. La tua mossa è [[l:Q:e8g8]]: arrocchi anche tu [[f:6]][[f:3]]. Così il tuo re lascia il centro, con la torre in f8 accanto [[f:3]]. La prima scelta dell'analisi per il Bianco era [[l:P:c2c3]], con una differenza minima [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"level":3,"percent":39.36696009193248,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [3] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}
- Avversario: **Bg5** (16.5%, 73686 partite, solida)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:c2c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c1g5]] compare nel 16,5% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati soprattutto [[l:Q:h7h6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 44,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"c1g5","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":16.47067238592954,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c1g5"} [7] {"level":3,"percent":44.54847914995463,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [8] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"effetto","uci":"e8g8"}
- Avversario: **c3** (16.2%, 72572 partite, solida)
  - Base (mossa): Il pedone in c3 controlla la casa d4 [[f:1]]. Così l'alfiere in c5 non ha più libera la casa b4 [[f:2]].
  - Approfondita: Il pedone in c3 controlla d4 [[f:1]]. Lasciando c2, apre la linea della donna in d1 [[f:3]]. Intanto toglie all'alfiere in c5 la casa b4 [[f:2]]. È la prima scelta dell'analisi, ma [[l:P:e1g1]] è quasi allo stesso livello [[f:4]][[f:5]]. Dopo la mossa la posizione resta in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 46: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nh3 Bc5
  - -1.53: Bb5 dxe4 Bxc6+ bxc6 Qe2 Bg4 Qa6 Qd7 Nc3 Nd5
  - -1.85: Bb3 Nxe4 Nxe4 dxe4 O-O Qd6 f3 exf3 Qxf3 f6
  - -2.02: Be2 dxe4 Nc3 Bf5 d3 exd3 cxd3 h6 Nge4 Qe7
  - -2.69: Bf1 dxe4 Nc3 Bg4 Be2 Bxe2 Qxe2 Nd4 Qd1 Nd5
- Fascia: 411522 partite; vince il Bianco 51.4%, patta 3.3%, vince il Nero 45.3%
- Mosse più giocate: exd5 97.6%, Nxf7 1.0%, Bxd5 0.7%, Bb3 0.4%, Bb5 0.2%
- Avversario: **exd5** (97.6%, 401496 partite, solida)
  - Base (mossa): Il Bianco prende in d5 e il suo pedone ora punta il cavallo in c6 [[f:1]][[f:2]]. La tua mossa è [[l:Q:c6a5]]: riprendere con il cavallo, con [[l:Q:f6d5]], è un errore [[f:3]][[f:4]][[f:5]].
  - Approfondita: Il pedone bianco si piazza in d5 e da lì disturba il cavallo in c6 [[f:1]][[f:2]]. La mossa [[l:Q:f6d5]] è un errore [[f:4]]. Il guaio si vede in [[l:r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -:g5f7]], con il cavallo bianco che prende il pedone in f7 [[f:6]]. La tua mossa è [[l:Q:c6a5]]: il cavallo si salva e attacca l'alfiere in c4 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6a5"} [4] {"minCp":63,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f6d5"} [5] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [6] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f7"} [7] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [8] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"}

## Posizione 47: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.21: Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O
  - -0.50: Qe2 Nxc3 bxc3 d6 d4 Be7 dxe5 O-O Bf4 Bg4
  - -0.71: O-O Nxc3 dxc3 f6 b4 Ne7 Re1 d6 a4 Bd7
  - -1.23: d4 Nxc3 bxc3 d5 Bb5 e4 Ne5 Bd7 Qh5 g6
  - -1.32: Nd5 Nd6 Bb3 e4 Ng1 a5 a3 Nd4 Ba2 c6
- Fascia: 136869 partite; vince il Bianco 37.8%, patta 3.9%, vince il Nero 58.3%
- Mosse più giocate: Nxe4 67.6%, Bxf7+ 20.0%, d3 4.6%, O-O 3.9%, Qe2 1.4%
- Avversario: **Nxe4** (67.6%, 92506 partite, solida)
  - Base (mossa): Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d1e2]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'87,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:d7d5]], compare nell'89,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"d1e2","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 48: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: e5 Ne4 Qe2 Nc5 O-O Ne6 c3 d5 exd6 Bxd6
  - -0.08: O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qd7 Nxe4 Be7
  - -0.34: Ng5 d5 exd5 Qe7+ Kf1 Ne5 Qxd4 Nxc4 Qxc4 h6
  - -0.65: Nxd4 Nxe4 Bxf7+ Kxf7 Qh5+ g6 Qd5+ Kg7 Nxc6 Qe8
  - -0.71: Qd3 Bb4+ c3 dxc3 Nxc3 Bxc3+ bxc3 O-O O-O d6
- Fascia: 181079 partite; vince il Bianco 52.3%, patta 3.4%, vince il Nero 44.3%
- Mosse più giocate: e5 50.2%, O-O 18.9%, Nxd4 14.8%, Ng5 7.6%, c3 5.1%
- Fine della linea: copertura

## Posizione 49: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.10: Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5
  - +0.06: Nxc6 bxc6 Bd3 d5 Nc3 Bb4 exd5 O-O O-O cxd5
  - -0.18: Bb5 Nxe4 O-O Nxd4 Qxd4 Nc5 Re1+ Ne6 Nd2 Qg5
  - -0.23: Qd3 Bb4+ Bd2 Qe7 Nf5 Qxe4+ Qxe4+ Nxe4 Nxg7+ Kf8
  - -0.38: f3 Bc5 Nb3 Bb6 Nc3 a5 Bb5 Ne5 f4 Ng6
- Fascia: 122647 partite; vince il Bianco 45.9%, patta 4.9%, vince il Nero 49.2%
- Mosse più giocate: Nxc6 56.1%, Nc3 32.8%, Bg5 4.3%, e5 2.2%, f3 1.4%
- Avversario: **Nxc6** (56.1%, 68753 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d4c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 55,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:b7c6]], compare nell'80,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [3] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d4c6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":55.830388692579504,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [7] {"level":2,"percent":80.14524631195722,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7c6"}
- Avversario: **Nc3** (32.8%, 40250 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:b1c3]] si vede nel 24,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:c6d4]], che compare nel 45,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f8b4]] [[f:9]], che inchioda il cavallo in c3 al re [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":24.17744017265822,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [10] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 50: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.09: c3 dxc3 O-O Nf6 e5 d5 exf6 dxc4 fxg7 Rg8
  - -0.21: Bd2 Bxd2+ Qxd2 Nf6 Bd5 O-O O-O Re8 Re1 h6
  - -0.29: Nbd2 Nf6 e5 Ng4 O-O O-O Re1 d5 exd6 Qxd6
  - -0.96: Nfd2 Nf6 c3 dxc3 Nxc3 O-O O-O d6 a3 Bg4
  - -1.17: Kf1 Nf6 e5 d5 exf6 dxc4 c3 Bf8 cxd4 Qxf6
- Fascia: 46720 partite; vince il Bianco 53.5%, patta 3.7%, vince il Nero 42.8%
- Mosse più giocate: c3 89.3%, Bd2 9.5%, Nbd2 1.0%, Kf1 0.1%, Nc3 0.1%
- Avversario: **c3** (89.3%, 41742 partite, solida)
  - Base (mossa): Con questa mossa il pedone in c3 ferma lo scacco e attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in c3 ferma lo scacco e attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Nel centro il pedone in c3 contesta quello avversario in d4 [[f:3]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1d2]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c2c3]] compare nell'89,3% delle partite [[f:8]]. Aspettati [[l:Q:d4c3]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 97,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"c3","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"c3","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [5] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [7] {"a":"c2c3","b":"c1d2","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":89.34503424657534,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"level":3,"percent":97.5544324414956,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [10] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d4c3"}

## Posizione 51: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6
  - +0.14: d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 h3 Be7
  - -0.04: Qe2 Ng5 Nxg5 Qxg5 d4 Qe7 dxe5 Nd4 Qd1 Nxb5
  - -0.12: Qe1 Ng5 Nxg5 Qxg5 d4 Qf5 Bd3 Qe6 Nc3 Nxd4
  - -0.18: Bxc6 dxc6 Qe2 Ng5 Qxe5+ Ne6 Re1 Be7 Nc3 O-O
- Fascia: 32628 partite; vince il Bianco 55.4%, patta 4.9%, vince il Nero 39.7%
- Mosse più giocate: Re1 68.7%, d4 20.1%, Bxc6 7.4%, d3 1.4%, Qe2 1.0%
- Avversario: **Re1** (68.7%, 22431 partite, solida)
  - Base (mossa): La torre in e1 attacca il cavallo in e4, che non ha difensori [[f:1]]. La colonna e è semiaperta [[f:2]].
  - Approfondita: La torre in e1 punta il cavallo in e4 [[f:1]]. Nessun pezzo nero lo protegge [[f:1]]. Ha anche la colonna e semiaperta [[f:2]]. È la prima scelta dell'analisi, con [[l:P:d2d4]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e4d6]], con il cavallo che si mette in salvo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"r","da":"e1","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"kind":"colonna","params":{"casa":"e1","colonna":"e","tipo":"semiaperta"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [7] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"}

## Posizione 52: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Bxc6 dxc6

- FEN: `r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - -0.13: d3 Bd6 h3 h6 Be3 Qe7 Nbd2 a5 Nc4 b5
  - -0.13: Nc3 Bd6 h3 h6 d4 Bb4 Nxe5 Nxe4 O-O Nxc3
  - -0.15: Qe2 Be6 d3 Bd6 Ng5 Bg4 Nf3 Nd7 h3 Bh5
  - -0.21: h3 Nxe4 d3 Nd6 Nxe5 Be7 O-O O-O Re1 Re8
  - -0.25: O-O Nxe4 Re1 Nd6 Nxe5 Be7 d3 O-O a4 Re8
- Fascia: 64528 partite; vince il Bianco 46.6%, patta 4.8%, vince il Nero 48.5%
- Mosse più giocate: d3 35.5%, Nxe5 30.8%, Nc3 16.1%, O-O 12.1%, h3 2.1%
- Fine della linea: copertura

## Posizione 53: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.08: c3 O-O O-O d5 exd5 Qxd5 Bc4 Qd8 Nbd2 h6
  - +0.07: Bxc6 dxc6 O-O Bg4 h3 Bh5 Be3 Nd7 Qe2 Bd6
  - 0.00: Ba4 O-O O-O d6 c3 Ne7 Bc2 Ng6 Nbd2 Bg4
  - 0.00: Nbd2 O-O Nb3 Bb6 Bxc6 bxc6 Nxe5 d5 O-O dxe4
  - 0.00: O-O Nd4 Bc4 d6 a4 a5 Be3 Bg4 Nbd2 Nxf3+
- Fascia: 33734 partite; vince il Bianco 47.1%, patta 4.1%, vince il Nero 48.8%
- Mosse più giocate: O-O 31.8%, Bxc6 21.0%, Bg5 14.1%, h3 12.0%, c3 10.7%
- Fine della linea: copertura

## Posizione 54: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Nc3 Nd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.05: Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5 Qe2+ Qe6
  - 0.00: Bc4 Bc5 Nxe5 Qe7 Nf3 d5 Nxd5 Qxe4+ Ne3 Bg4
  - 0.00: O-O c6 Bd3 Nxf3+ Qxf3 d6 Be2 Be7 Qe3 Be6
  - 0.00: Bd3 Nxf3+ Qxf3 c6 O-O d6 Be2 Be7 Qe3 O-O
- Fascia: 24559 partite; vince il Bianco 44.8%, patta 4.3%, vince il Nero 50.9%
- Mosse più giocate: Nxd4 39.3%, Nxe5 25.4%, Bc4 11.1%, d3 7.7%, O-O 6.3%
- Fine della linea: copertura

## Posizione 55: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4 Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.21: Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O
  - -0.50: Qe2 Nxc3 bxc3 d6 d4 Be7 dxe5 O-O Bf4 Bg4
  - -0.71: O-O Nxc3 dxc3 f6 b4 Ne7 Re1 d6 a4 Bd7
  - -1.23: d4 Nxc3 bxc3 d5 Bb5 e4 Ne5 Bd7 Qh5 g6
  - -1.32: Nd5 Nd6 Bb3 e4 Ng1 a5 a3 Nd4 Ba2 c6
- Fascia: 136869 partite; vince il Bianco 37.8%, patta 3.9%, vince il Nero 58.3%
- Mosse più giocate: Nxe4 67.6%, Bxf7+ 20.0%, d3 4.6%, O-O 3.9%, Qe2 1.4%
- Avversario: **Nxe4** (67.6%, 92506 partite, solida)
  - Base (mossa): Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d1e2]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'87,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:d7d5]], compare nell'89,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"d1e2","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 56: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4

- FEN: `rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - 0.00: Qf3 f5 d3 Nxc3 bxc3 d4 Be2 dxc3 Qg3 g6
  - -0.16: Nf3 Bc5 d4 Bb4 Bd2 c5 Nxe4 dxe4 c3 exf3
  - -0.42: Nxe4 dxe4 d4 exd3 Qxd3 Qh4+ g3 Qe7 Bg2 Nd7
  - -0.50: d3 Nxc3 bxc3 d4 c4 Bb4+ Bd2 a5 Nf3 Qe7
  - -0.63: Qe2 Nc6 Nf3 Bf5 d3 Nxc3 bxc3 d4 c4 Qd7
- Fascia: 23684 partite; vince il Bianco 45.4%, patta 3.9%, vince il Nero 50.8%
- Mosse più giocate: Qf3 44.0%, Nxe4 27.5%, Nf3 21.3%, d4 3.5%, d3 2.6%
- Fine della linea: copertura

## Posizione 57: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: O-O c3 d6 Re1 a5 h3 h6 d4 Ba7 Be3
  - +0.17: d6 Re1 a5 h3 h6 Bb5 O-O c3 Ba7 Nbd2
  - +0.20: h6 c3 d6 Re1 O-O Nbd2 a6 Nf1 Be6 Bxe6
  - +0.23: a6 c3 Ba7 Nbd2 d6 b4 h6 a4 O-O h3
  - +0.24: a5 c3 d6 Re1 O-O h3 Bb6 Nbd2 h6 Bb5
- Fascia: 179262 partite; vince il Bianco 48.8%, patta 4.5%, vince il Nero 46.7%
- Mosse più giocate: O-O 39.4%, d6 27.7%, h6 22.4%, d5 4.3%, Ng4 2.1%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto anche per te: il re in g8, la torre in f8 [[f:1]]. Il tuo re lascia il centro.
  - Approfondita: Con l'arrocco il re va al riparo e la torre si avvicina al centro, in f8 [[f:1]]. Anche [[l:P:d7d6]] si può giocare: è quasi allo stesso livello [[f:2]][[f:3]]. Il Bianco può mettere la torre in e1, con [[l:Q:f1e1]] [[f:4]]. Da lì la torre difende il pedone in e4 [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [4] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [5] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 58: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. Bg5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.12: O-O O-O h6 Bh4 Be7 Bg3 d6 a4 g5 a5
  - +0.13: h6 Bh4 O-O c3 Be7 Nbd2 d6 a4 Nh5 Bg3
  - +0.24: d6 c3 h6 Bh4 g5 Bg3 a6 Nbd2 Ba7 O-O
- Fascia: 76043 partite; vince il Bianco 50.7%, patta 4.2%, vince il Nero 45.2%
- Mosse più giocate: h6 44.5%, O-O 30.4%, d6 17.3%, Be7 3.9%, Nd4 1.1%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e8g8]] compare nel 30,4% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 49,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.388069907815314,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":3,"percent":49.64417280643001,"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -","type":"migliore","uci":"b1c3"}

## Posizione 59: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: a6 a4 d6 O-O h6 Re1 a5 Bb5 O-O h3
  - +0.16: O-O O-O d6 Re1 Bb6 h3 h6 Nbd2 a6 b4
  - +0.16: d6 O-O Bb6 Nbd2 h6 Re1 O-O h3 Ne7 a4
  - +0.23: a5 O-O d6 Re1 O-O h3 Ba7 Bb3 h6 Nbd2
  - +0.28: h6 b4 Bb6 a4 a6 O-O O-O Re1 d6 h3
- Fascia: 169121 partite; vince il Bianco 51.2%, patta 4.2%, vince il Nero 44.5%
- Mosse più giocate: O-O 30.7%, d6 28.9%, h6 18.9%, d5 7.7%, a6 5.0%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora l'alfiere in c4 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora l'alfiere in c4 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:a7a6]] si vede nel 5% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e1g1]], che compare nel 21,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b2b4]] [[f:7]], che attacca l'alfiere in c5 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"a6","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":5.024804725610657,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":3,"percent":21.531619481505587,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2b4"} [8] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2b4"}

## Posizione 60: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 h4 h6 Qh5
  - +0.29: b5 Bf1 Nxd5 Bxb5 Bb7 Qh5 Qd7 d4 a6 Bxc6
  - +0.44: Nd4 c3 b5 Bf1 Nxd5 cxd4 Qxg5 Bxb5+ Kd8 O-O
  - +0.62: Nb4 d6 Nbd5 dxc7 Qxc7 Bb5+ Bd7 Bxd7+ Qxd7 O-O
  - +0.63: Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4
- Fascia: 401377 partite; vince il Bianco 51.8%, patta 3.3%, vince il Nero 44.9%
- Mosse più giocate: Na5 42.1%, Nxd5 37.5%, Nd4 12.6%, b5 6.2%, Ne7 0.4%
- La tua mossa: **Na5** (regola: migliore)
  - Base (mossa): Il cavallo scappa dal pedone e intanto punta l'alfiere in c4, che nessuno difende [[f:1]][[f:2]]. Riprendere invece subito il pedone in d5 con [[l:P:f6d5]] per l'analisi è un errore [[f:3]][[f:4]][[f:5]].
  - Approfondita: Il cavallo si toglie dall'attacco in a5 e si trasforma in attaccante: ora è l'alfiere in c4 a essere nei guai [[f:1]][[f:2]]. Perché non [[l:P:f6d5]]? Perché l'analisi la segna come un errore [[f:4]]. Il guaio si vede nella risposta del Bianco, [[l:r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -:g5f7]] [[f:6]]. La risposta più frequente del Bianco è lo scacco [[l:Q:c4b5]] [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:c4b5]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:c7c6]] [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [2] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6a5"} [4] {"minCp":63,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f6d5"} [5] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [6] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f7"} [7] {"level":2,"percent":58.672290482303325,"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b5"} [8] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [9] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 61: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.10: d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O Bg5
  - +3.60: Bb4 a3 Ba5 Bd5 Ne7 Ba2 d5 Nxe5 Ng6 Nxg6
  - +3.78: Na5 Bd5 c6 Nxe5 cxd5 Nxf7 Qe7 Nd6+ Kd8 Qh5
  - +3.93: Be7 Bd5 Nb4 Bb3 d5 Nxe5 Nc6 Nxf7 Kxf7 Qh5+
  - +4.06: d6 Bd5 Ne7 Bb3 Ng6 Nc3 a5 a4 d5 Qe2
- Fascia: 92489 partite; vince il Bianco 34.7%, patta 4.1%, vince il Nero 61.2%
- Mosse più giocate: d5 99.7%, d6 0.1%, Nd4 0.1%, f5 0.0%, Nb4 0.0%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Difesa dei Due Cavalli» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], che resta più indietro [[f:7]][[f:8]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'89,7% delle partite [[f:9]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:c4d5]]: la trovi nel 47,6% delle partite [[f:10]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"c4","casa2":"e4","chi":"","chiPezzo":"","con":"p","da":"d5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"eefd590bd2","pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","type":"nome"} [6] {"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"f8b4","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"level":1,"percent":47.58484836048755,"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 62: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6

- FEN: `r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.12: bxc6 Bd3 d5 exd5 cxd5 O-O Be7 Bf4 O-O h3
  - +0.52: dxc6 Qxd8+ Kxd8 f3 a5 Nc3 Nd7 Bd2 Nc5 O-O-O
  - +5.67: Bb4+ Nxb4 Qe7 c3 O-O Be2 Qxe4 O-O Re8 Bf3
  - +6.59: Qe7 Nxe7 Bxe7 e5 Ne4 Be3 c6 Qd4 Nc5 Nc3
  - +6.60: Nxe4 Nxd8 Kxd8 Bd3 Bb4+ c3 Re8 O-O Bf8 Bxe4
- Fascia: 68728 partite; vince il Bianco 46.3%, patta 5.1%, vince il Nero 48.6%
- Mosse più giocate: bxc6 89.3%, dxc6 10.5%, b6 0.1%, Nxe4 0.0%, d6 0.0%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d7c6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b7c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'80,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:e4e5]], che compare nel 34,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7c6"} [6] {"a":"b7c6","b":"d7c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":80.14524631195722,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"level":2,"percent":34.82981290063155,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 63: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5 h3
  - +0.15: Nxe4 Nxe4 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O
  - +0.30: Bc5 Be3 Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5
- Fascia: 195936 partite; vince il Bianco 50.1%, patta 4.9%, vince il Nero 45.0%
- Mosse più giocate: Nxd4 35.3%, Bb4 32.6%, Bc5 18.4%, d6 4.4%, Ne5 2.7%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:f8b4]] si vede nel 21,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:d4c6]], compare nel 59,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"f6e4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":21.426165255936564,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"}

## Posizione 64: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.10: dxc3 O-O Nf6 e5 d5 exf6 dxc4 fxg7 Rg8 Qxd8+
  - +1.11: Ba5 O-O Bb6 cxd4 d6 Nc3 Bg4 Bb5 Bxf3 gxf3
  - +1.43: b5 Bxf7+ Kxf7 cxb4 Nf6 Nxd4 Nxd4 Qxd4 Re8 Nc3
- Fascia: 41749 partite; vince il Bianco 54.5%, patta 3.5%, vince il Nero 41.9%
- Mosse più giocate: dxc3 97.6%, Ba5 1.1%, Bc5 0.8%, Be7 0.2%, d3 0.1%
- La tua mossa: **dxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Il pedone in c3 attacca il pedone in b2, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Il pedone in c3 attacca il pedone in b2, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b4a5]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d4c3]] compare nel 97,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b2c3]], compare nel 59,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d4c3"} [2] {"kind":"attacca","params":{"casa":"b2","con":"p","da":"c3","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d4c3"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d4c3"} [5] {"a":"d4c3","b":"b4a5","distacco":"sensibile","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":97.5544324414956,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [7] {"level":3,"percent":59.54160438465371,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 65: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.15: Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re1
  - +0.47: Nf6 Nxe5 Be7 d4 O-O h3 a6 Bf1 d5 Nxc6
  - +1.49: f5 Bxc6 bxc6 d3 Nf6 Nxe5 Be7 Qe2 Bb7 Nf3
  - +2.10: Ng5 Nxg5 Qxg5 d4 Qh4 Bxc6 dxc6 Rxe5+ Be7 Bg5
  - +2.35: Nxf2 Kxf2 Bc5+ Kf1 O-O Bxc6 bxc6 Rxe5 d5 d4
- Fascia: 22413 partite; vince il Bianco 55.8%, patta 5.2%, vince il Nero 39.0%
- Mosse più giocate: Nd6 47.5%, Nf6 19.0%, d5 17.4%, f5 7.0%, Ng5 4.2%
- La tua mossa: **Nd6** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco della torre in e1: in d6 è al sicuro, e da lì attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco della torre in e1: in d6 è al sicuro, e da lì attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in d6 tiene d'occhio la casa e4 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e4f6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e4d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 47,5% delle partite [[f:7]]. Aspettati [[l:Q:f3e5]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 48,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [6] {"a":"e4d6","b":"e4f6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":47.45906393610851,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e4d6"} [8] {"level":3,"percent":48.07113285660519,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"}

## Posizione 66: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4 Nxe4 5. Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.10: d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O Bg5
  - +3.60: Bb4 a3 Ba5 Bd5 Ne7 Ba2 d5 Nxe5 Ng6 Nxg6
  - +3.78: Na5 Bd5 c6 Nxe5 cxd5 Nxf7 Qe7 Nd6+ Kd8 Qh5
  - +3.93: Be7 Bd5 Nb4 Bb3 d5 Nxe5 Nc6 Nxf7 Kxf7 Qh5+
  - +4.06: d6 Bd5 Ne7 Bb3 Ng6 Nc3 a5 a4 d5 Qe2
- Fascia: 92489 partite; vince il Bianco 34.7%, patta 4.1%, vince il Nero 61.2%
- Mosse più giocate: d5 99.7%, d6 0.1%, Nd4 0.1%, f5 0.0%, Nb4 0.0%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Difesa dei Due Cavalli» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], che resta più indietro [[f:7]][[f:8]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'89,7% delle partite [[f:9]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:c4d5]]: la trovi nel 47,6% delle partite [[f:10]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"c4","casa2":"e4","chi":"","chiPezzo":"","con":"p","da":"d5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"eefd590bd2","pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","type":"nome"} [6] {"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"f8b4","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"level":1,"percent":47.58484836048755,"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 67: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.15: Re1 a5 c3 d6 h3 h6 Bb5 Bd7 a4 Re8
  - +0.14: c3 d6 h3 a5 Re1 h6 Bb5 Bb6 a4 Be6
  - +0.14: h3 d6 c3 a5 Re1 h6 Bb5 Bd7 Nbd2 Ba7
  - +0.11: Nbd2 d6 c3 a5 Re1 Be6 Bb5 Qb8 Nf1 Qa7
  - +0.10: a4 a5 c3 d6 Re1 Ng4 Re2 Be6 Bg5 Nf6
- Fascia: 71602 partite; vince il Bianco 50.5%, patta 4.5%, vince il Nero 45.0%
- Mosse più giocate: Bg5 24.9%, c3 23.0%, Nc3 16.8%, h3 11.6%, Be3 6.7%
- Avversario: **Bg5** (24.9%, 17845 partite, solida)
  - Base (mossa): L'alfiere bianco esce in g5 e inchioda il cavallo in f6 contro la tua donna [[f:1]][[f:2]]. La tua risposta è [[l:Q:h7h6]] [[f:3]][[f:4]].
  - Approfondita: Ecco un'inchiodatura: l'alfiere in g5 guarda il cavallo in f6. Dietro il cavallo c'è la tua donna in d8 [[f:2]]. La tua mossa è [[l:Q:h7h6]], che chiede subito conto all'alfiere [[f:4]]. Per l'analisi il Bianco aveva di poco meglio in [[l:P:f1e1]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"c1g5"} [3] {"level":3,"percent":51.422187849101995,"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","top":true,"type":"frequenza","uci":"h7h6"} [4] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"h7h6"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [6] {"a":"f1e1","b":"c1g5","distacco":"piccolo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","secondo":false,"type":"confronto"}

## Posizione 68: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. Bg5 O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - +0.20: Nc3 h6 Bxf6 Qxf6 Nd5 Qd8 c3 a5 d4 exd4
  - +0.13: O-O h6 Bh4 Be7 Bg3 d6 a4 g5 Nbd2 g4
  - +0.10: c3 Be7 O-O h6 Bxf6 Bxf6 a4 d6 Re1 Ne7
- Fascia: 23888 partite; vince il Bianco 53.5%, patta 4.3%, vince il Nero 42.2%
- Mosse più giocate: Nc3 49.6%, O-O 22.8%, c3 7.1%, h3 4.6%, Nbd2 3.9%
- Fine della linea: copertura

## Posizione 69: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6

- FEN: `r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.16: b4 Ba7 Nbd2 O-O O-O d6 a4 h6 h3 Be6
  - +0.16: O-O d6 Nbd2 O-O a4 Be6 b4 Ba7 Bxe6 fxe6
  - +0.15: h3 O-O O-O d6 a4 Ba7 Nbd2 Be6 Bxe6 fxe6
  - +0.13: Nbd2 Ba7 O-O d6 Re1 Ng4 Re2 O-O h3 Nf6
  - +0.12: a4 Ba7 O-O O-O Re1 d6 h3 Be6 Nbd2 Nh5
- Fascia: 9219 partite; vince il Bianco 49.0%, patta 4.4%, vince il Nero 46.6%
- Mosse più giocate: O-O 21.5%, b4 17.4%, a4 14.4%, Bb3 12.8%, Bg5 8.0%
- Fine della linea: copertura

## Posizione 70: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5

- FEN: `r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - 0.00: Bb5+ c6 dxc6 bxc6 Bd3 Nd5 h4 h6 Qh5 Qf6
  - -0.26: d3 h6 Nf3 e4 Nd4 Bc5 c3 O-O O-O Re8
  - -0.67: Be2 h6 Nf3 e4 Nd4 Qxd5 Nb3 Nxb3 axb3 Qg5
  - -0.74: b3 h6 Nf3 e4 Ne5 Bd6 Bb5+ c6 dxc6 O-O
  - -0.85: Qe2 Nxc4 Qxc4 Qxd5 Qxd5 Nxd5 d3 Nb4 Kd1 Nc6
- Fascia: 168886 partite; vince il Bianco 45.3%, patta 3.7%, vince il Nero 50.9%
- Mosse più giocate: Bb5+ 75.6%, Qe2 6.6%, Bb3 5.8%, d3 5.2%, Bd3 1.6%
- Avversario: **Bb5+** (75.6%, 127654 partite, solida)
  - Base (mossa): L'alfiere scappa in b5 e dà scacco al re [[f:1]][[f:2]]. Tu fermi lo scacco con [[l:Q:c7c6]], che attacca proprio l'alfiere [[f:3]][[f:4]].
  - Approfondita: Il Bianco salva l'alfiere in b5 e nello stesso momento ti mette sotto scacco [[f:1]][[f:2]]. La risposta da ricordare è [[l:Q:c7c6]]: chiude la diagonale e attacca l'alfiere, che vale più del pedone [[f:3]][[f:4]]. È anche la scelta più frequente [[f:5]]. Dopo la tua [[l:Q:c7c6]], il Bianco quasi sempre prende in c6, con [[l:r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -:d5c6]] [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b5","attaccante":"a5","con":"n","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [3] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [4] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [5] {"level":2,"percent":73.74306044256784,"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c7c6"} [6] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [7] {"level":2,"percent":96.60125172377214,"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d5c6"}

## Posizione 71: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Nxe4 d5

- FEN: `r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Bd3 dxe4 Bxe4 Bd6 O-O O-O Re1 Bg4 c3 Kh8
  - -1.19: Bxd5 Qxd5 Nc3 Qd6 d3 Bg4 h3 Bh5 Ne4 Qd5
  - -1.42: d4 dxc4 d5 Nd4 O-O Qxd5 Nxd4 Qxd4 Qf3 Qb6
- Fascia: 92018 partite; vince il Bianco 34.6%, patta 4.1%, vince il Nero 61.4%
- Mosse più giocate: Bxd5 51.4%, Bd3 17.9%, Bb5 13.6%, Bb3 4.3%, Nxe5 2.8%
- Avversario: **Bxd5** (51.4%, 47335 partite, errore-utile: vantaggio, tattica)
  - Base (errore-avversario): Giocare [[l:P:c4d5]] è un errore [[f:1]]. L'alfiere in d5 è indifeso, e con [[l:Q:d8d5]] il Nero lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c4d5]] il vantaggio è del Nero, ma è leggero [[f:5]].
  - Approfondita: Giocare [[l:P:c4d5]] è un errore [[f:1]]. L'alfiere in d5 è indifeso, e con [[l:Q:d8d5]] il Nero lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c4d5]] il vantaggio è del Nero, ma è leggero [[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:c4d5]] si vede nel 51,4% delle partite [[f:6]].
  - Fatti: [1] {"minCp":119,"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","type":"perdita","uci":"c4d5"} [2] {"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d8d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d8d5"} [4] {"kind":"indifeso","params":{"casa":"d5"},"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"statico"} [5] {"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"level":3,"percent":51.44102240865918,"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","type":"frequenza","uci":"c4d5"}

## Posizione 72: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6

- FEN: `r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.15: Nc3 d5 Bf4 Rb8 Bd3 Rxb2 O-O Be7 exd5 cxd5
  - +0.10: Bd3 d5 Nc3 Bd6 O-O O-O Bg5 h6 Bh4 Rb8
  - 0.00: e5 Qe7 Qe2 Nd5 c4 Nb6 Nc3 a5 f4 Ba6
  - 0.00: Qe2 Bc5 e5 Nd5 c4 Nb6 Qg4 g6 Nc3 Qe7
  - -0.02: Nd2 Bc5 Nb3 Nxe4 Nxc5 Nxc5 Be3 Qe7 Qh5 d5
- Fascia: 61332 partite; vince il Bianco 45.9%, patta 5.0%, vince il Nero 49.2%
- Mosse più giocate: Nc3 31.0%, e5 29.2%, Bd3 23.6%, Bg5 8.1%, f3 2.5%
- Fine della linea: copertura

## Posizione 73: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O c6 h3 O-O
  - -0.10: f3 O-O Nxc6 bxc6 Bd3 Re8 O-O d5 Kh1 Bxc3
  - -0.25: Bg5 h6 Nxc6 bxc6 Bd2 Qe7 f3 d5 Bd3 dxe4
  - -0.25: Bc4 Nxe4 O-O Nxc3 bxc3 Be7 Qh5 O-O Nf3 d5
  - -0.30: Be3 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O O-O
- Fascia: 64790 partite; vince il Bianco 43.2%, patta 5.2%, vince il Nero 51.6%
- Mosse più giocate: Nxc6 71.2%, Bg5 6.0%, f3 4.5%, Bd2 3.3%, Bd3 3.2%
- Avversario: **Nxc6** (71.2%, 46134 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f2f3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d4c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 59,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:b7c6]], compare nel 75,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [3] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"} [5] {"a":"d4c6","b":"f2f3","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [7] {"level":2,"percent":75.25950143032284,"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7c6"}

## Posizione 74: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.11: bxc3 Ba5 O-O Bb6 Ba3 Nge7 e5 O-O Re1 h6
  - -0.11: O-O Nf6 e5 d5 exf6 dxc4 Qxd8+ Nxd8 fxg7 Rg8
  - -0.18: Nxc3 d6 Ng5 Nh6 O-O O-O Nd5 Ne5 Be2 a5
- Fascia: 44154 partite; vince il Bianco 54.2%, patta 3.5%, vince il Nero 42.3%
- Mosse più giocate: bxc3 59.5%, O-O 21.6%, Nxc3 17.2%, Bxf7+ 0.7%, Qd5 0.4%
- Avversario: **bxc3** (59.5%, 26290 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in c3 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b2c3]] compare nel 59,5% delle partite [[f:7]]. Aspettati [[l:Q:b4a5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 44,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"c3","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2c3"} [6] {"a":"b2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":59.54160438465371,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"level":3,"percent":44.208523592085236,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b4a5"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b4a5"}

## Posizione 75: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6

- FEN: `r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.16: Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O d4 Bf6 Re1 Re8
  - +0.08: a4 Be7 Nc3 a6 Bf1 e4 Nxe4 Nxe4 Rxe4 d5
  - 0.00: Ba4 Be7 Nxe5 Nxe5 Rxe5 O-O d4 Nc4 Re1 d5
- Fascia: 10628 partite; vince il Bianco 42.0%, patta 8.0%, vince il Nero 50.0%
- Mosse più giocate: Nxe5 48.1%, Bxc6 44.7%, Bf1 2.4%, Ba4 1.9%, Nc3 1.1%
- Fine della linea: copertura

## Posizione 76: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4 Nxe4 5. Nxe4 d5

- FEN: `r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Bd3 dxe4 Bxe4 Bd6 O-O O-O Re1 Bg4 c3 Kh8
  - -1.19: Bxd5 Qxd5 Nc3 Qd6 d3 Bg4 h3 Bh5 Ne4 Qd5
  - -1.42: d4 dxc4 d5 Nd4 O-O Qxd5 Nxd4 Qxd4 Qf3 Qb6
- Fascia: 92018 partite; vince il Bianco 34.6%, patta 4.1%, vince il Nero 61.4%
- Mosse più giocate: Bxd5 51.4%, Bd3 17.9%, Bb5 13.6%, Bb3 4.3%, Nxe5 2.8%
- Fine della linea: copertura

## Posizione 77: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.03: h6 Bh4 g5 Bg3 d6 c3 a5 Nbd2 Ba7 Bb3
  - +0.06: d6 Nc3 h6 Bh4 Bg4 h3 Be6 Kh1 Nd4 Nxd4
  - +0.07: a6 Nbd2 h6 Bh4 Ba7 c3 d6 Bb3 g5 Bg3
- Fascia: 23274 partite; vince il Bianco 51.1%, patta 4.7%, vince il Nero 44.2%
- Mosse più giocate: h6 51.4%, d6 22.0%, Be7 15.8%, a6 3.0%, Nd4 2.4%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più di un pedone [[f:1]]. Ora tocca al Bianco scegliere: l'alfiere resta o se ne va?
  - Approfondita: Un colpetto di pedone sul lato e l'alfiere in g5 è attaccato [[f:1]]. L'alfiere vale più del pedone che lo attacca [[f:1]]. Si può giocare anche [[l:P:d7d6]]: per l'analisi la differenza è minima [[f:2]][[f:3]]. Una ritirata possibile per l'alfiere è [[l:Q:g5h4]] [[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"h7h6"} [3] {"a":"h7h6","b":"d7d6","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 b - -","secondo":true,"type":"confronto"} [4] {"level":3,"percent":80.68096469999165,"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","top":true,"type":"frequenza","uci":"g5h4"}

## Posizione 78: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+

- FEN: `r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O Nf4 Re1
  - +0.23: Bd7 Qe2 Be7 Nf3 Nxd5 Nxe5 c6 Bd3 Be6 O-O
  - +1.44: Nd7 Ne6 fxe6 dxe6 h5 Qe2 Bd6 Nc3 Qe7 exd7+
- Fascia: 127623 partite; vince il Bianco 46.9%, patta 3.6%, vince il Nero 49.4%
- Mosse più giocate: c6 78.5%, Bd7 21.0%, Nd7 0.5%, Nc6 0.0%, Qd7 0.0%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 ferma lo scacco e attacca l'alfiere in b5 [[f:1]][[f:2]]. Se il Bianco gioca [[l:Q:d5c6]], la tua mossa è [[l:r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:b7c6]]: riprendi il pedone [[f:3]][[f:4]].
  - Approfondita: Parare uno scacco e attaccare nello stesso momento: il pedone si mette in mezzo e intanto punta l'alfiere in b5 [[f:1]][[f:2]]. Lasciando c7, apre una strada anche alla donna in d8 [[f:5]]. Il Bianco quasi sempre gioca [[l:Q:d5c6]], e il suo pedone in c6 attacca b7 [[f:3]][[f:6]]. Se il Bianco gioca [[l:Q:d5c6]], la tua mossa è [[l:r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:b7c6]]: riprendi il pedone e torni ad attaccare l'alfiere [[f:4]][[f:7]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [3] {"level":2,"percent":96.60125172377214,"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d5c6"} [4] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [5] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [6] {"kind":"attacca","params":{"casa":"b7","con":"p","da":"c6","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [7] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"}

## Posizione 79: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Nxe4 d5 6. Bxd5

- FEN: `r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - -0.92: Qxd5 Nc3 Qd6 O-O Bg4 h3 Bh5 Ne4 Qd7 Ng3
  - +3.36: f5 Nc3 e4 Ng1 Qg5 g3 Qe7 d4 exd3+ Kf1
  - +3.86: Be7 Bxc6+ bxc6 d3 f5 Ng3 O-O O-O Bb7 Nxe5
  - +3.91: Bb4 Bxc6+ bxc6 O-O O-O c3 Be7 d4 f5 Qb3+
  - +4.00: Na5 Nc3 c6 Bb3 Bd6 d4 exd4 Qxd4 Qe7+ Be3
- Fascia: 47314 partite; vince il Bianco 34.2%, patta 4.2%, vince il Nero 61.6%
- Mosse più giocate: Qxd5 99.9%, Qd6 0.1%, Qd7 0.0%, Nb4 0.0%, f5 0.0%
- La tua mossa: **Qxd5** (regola: punizione)
  - Base (mossa): Il Nero prende in d5 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il Nero prende in d5 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Il pedone in e5, sotto il tiro del cavallo in f3, riceve la difesa della donna in d5 [[f:3]]. La donna in d5 tiene d'occhio la casa d4 al centro [[f:4]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:5]]. L'analisi la preferisce alla mossa [[l:P:f7f5]], che resta più indietro [[f:6]][[f:7]]. [[l:P:d8d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 99,9% delle partite [[f:8]]. Aspettati [[l:Q:e4c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 55,1% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d8d5"} [2] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d8d5"} [3] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"q","da":"d5","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d8d5"} [4] {"kind":"controlla-centro","params":{"case":"d4 e4","da":"d5","pezzo":"q"},"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d8d5"} [5] {"pos":"r1b1kb1r/ppp2ppp/2n5/3qp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [6] {"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d8d5"} [7] {"a":"d8d5","b":"f7f5","distacco":"sensibile","pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":99.86261994335715,"pos":"r1bqkb1r/ppp2ppp/2n5/3Bp3/4N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [9] {"level":3,"percent":55.065342172706664,"pos":"r1b1kb1r/ppp2ppp/2n5/3qp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4c3"} [10] {"pos":"r1b1kb1r/ppp2ppp/2n5/3qp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"e4c3"}

## Posizione 80: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6

- FEN: `r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.08: bxc6 Bd3 d5 Bd2 O-O O-O a5 Re1 Re8 a3
  - +0.39: Bxc3+ bxc3 bxc6 Bd3 O-O O-O Re8 Re1 d6 Bg5
  - +0.58: dxc6 Qxd8+ Kxd8 Bd2 Be6 Be2 Re8 a3 Bf8 f4
  - +6.60: O-O Nxd8 Bxc3+ bxc3 Rxd8 f3 d6 c4 Be6 Qd2
- Fascia: 46115 partite; vince il Bianco 46.0%, patta 5.8%, vince il Nero 48.2%
- Mosse più giocate: bxc6 80.2%, Bxc3+ 13.6%, dxc6 6.1%, b6 0.1%, Nxe4 0.0%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b4c3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b7c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 75,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:f1d3]], compare nel 30,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7c6"} [6] {"a":"b7c6","b":"b4c3","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":75.25950143032284,"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"level":2,"percent":30.542332885796817,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 81: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. bxc3

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.15: Ba5 O-O Bb6 a4 d6 Nbd2 Na5 e5 Ne7 exd6
  - +0.46: Bf8 O-O d6 Na3 Nh6 Bb3 Be7 Bxh6 gxh6 Nc2
  - +0.50: Bc5 Bxf7+ Kxf7 Qd5+ Kf8 Qxc5+ Qe7 Qe3 Nf6 e5
- Fascia: 26280 partite; vince il Bianco 55.0%, patta 3.4%, vince il Nero 41.6%
- Mosse più giocate: Ba5 44.2%, Bc5 31.0%, Be7 14.7%, Bd6 3.9%, Bxc3+ 2.2%
- La tua mossa: **Ba5** (regola: migliore)
  - Base (mossa): L'alfiere era sotto il tiro del pedone in c3: in a5 si mette al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del pedone in c3: in a5 si mette al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b4f8]], la differenza è sensibile [[f:3]][[f:4]]. [[l:P:b4a5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e1g1]], compare nel 56,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"c3","con":"p","da":"b4","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b4a5"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b4a5"} [4] {"a":"b4a5","b":"b4f8","distacco":"sensibile","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":44.208523592085236,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b4a5"} [6] {"level":3,"percent":56.39520040847587,"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 82: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6

- FEN: `r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.21: Bh4 Be7 Bg3 d6 a4 g5 a5 a6 Qe1 g4
  - 0.00: Be3 Bb6 Nc3 d6 a4 Be6 Nd2 Na5 Bd5 Nc6
  - -0.16: Bd2 Re8 Re1 d6 h3 a5 a4 Be6 Nc3 Bxc4
- Fascia: 11983 partite; vince il Bianco 49.7%, patta 5.0%, vince il Nero 45.3%
- Mosse più giocate: Bh4 80.7%, Bxf6 13.2%, Be3 2.9%, Bd2 1.3%, Bxh6 1.0%
- Avversario: **Bh4** (80.7%, 9668 partite, solida)
  - Base (mossa): Il Bianco ritira l'alfiere in h4 e lo mette in salvo dal pedone in h6 [[f:1]]. La tua risposta è [[l:Q:c5e7]] [[f:4]].
  - Approfondita: L'alfiere attaccato si sposta di una casa, in h4, dove il pedone in h6 non lo tocca più [[f:1]]. La tua mossa è [[l:Q:c5e7]], con l'alfiere che lascia c5 per e7 [[f:4]]. Per il Bianco la ritirata in h4 è la scelta dell'analisi [[f:2]]. Tornare in e3 con [[l:P:g5e3]] resta poco indietro [[f:3]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"g5h4"} [2] {"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"migliore","uci":"g5h4"} [3] {"a":"g5h4","b":"g5e3","distacco":"piccolo","pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1Q1RK1 w - -","secondo":true,"type":"confronto"} [4] {"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"c5e7"}

## Posizione 83: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6

- FEN: `r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.12: dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 Nc3 O-O Be2 f5
  - -1.27: Be2 cxd5 Nf3 Nc6 d4 e4 Ne5 Bd6 Nxc6 bxc6
  - -1.73: Bd3 cxd5 Be2 Bd6 d3 O-O O-O h6 Nf3 Qc7
  - -1.77: Bf1 cxd5 Be2 Bd6 d3 O-O O-O h6 Nf3 Qc7
  - -2.15: Ba4 h6 Nf3 e4 dxc6 bxc6 Ng1 Bc5 d4 exd3
- Fascia: 100105 partite; vince il Bianco 46.6%, patta 3.5%, vince il Nero 49.8%
- Mosse più giocate: dxc6 99.2%, Ba4 0.5%, Bd3 0.1%, d6 0.1%, Be2 0.1%
- Avversario: **dxc6** (99.2%, 99277 partite, solida)
  - Base (mossa): Il Bianco prende in c6, e il suo pedone ora guarda b7 [[f:1]][[f:2]]. La tua mossa è [[l:Q:b7c6]]: ti riprendi il pedone [[f:3]].
  - Approfondita: Il pedone bianco entra in c6 e da lì punta b7 [[f:1]]. Se prendesse in b7, non potresti riprendere perché la presa darebbe scacco [[f:2]]. Per questo si riprende subito con [[l:Q:b7c6]], come succede in nove partite su dieci [[f:4]][[f:3]]. Il nuovo pedone in c6 attacca l'alfiere in b5 [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [2] {"kind":"attacca","params":{"casa":"b7","con":"p","da":"c6","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [3] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"level":2,"percent":90.2364003866772,"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [5] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"}

## Posizione 84: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Nxe4 d5 6. Bxd5 Qxd5

- FEN: `r1b1kb1r/ppp2ppp/2n5/3qp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - -1.15: Nc3 Qd6 O-O Bg4 h3 Bh5 Ne4 Qd5 Nc3 Qa5
  - -1.16: d3 Bg4 h3 Bh5 Bd2 O-O-O Bc3 Bb4 O-O f5
  - -1.86: Qe2 Bg4 Nc3 Qa5 Qd3 Rd8 Qe3 Nb4 Kd1 Bf5
  - -2.07: Ng3 h5 Ne2 h4 Nc3 Qd6 h3 Qg6 Kf1 Bf5
- Fascia: 47213 partite; vince il Bianco 34.2%, patta 4.2%, vince il Nero 61.6%
- Mosse più giocate: Nc3 55.1%, d3 37.2%, Qe2 4.2%, Neg5 1.3%, O-O 0.8%
- Fine della linea: copertura

## Posizione 85: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6

- FEN: `r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Bd3 O-O O-O d5 exd5 cxd5 h3 c6 Qf3 Re8
  - -0.03: Bd2 Qe7 Bd3 Bxc3 bxc3 d5 O-O dxe4 Re1 O-O
  - -0.12: f3 Qe7 Be2 d5 O-O O-O Bd3 Bxc3 bxc3 Re8
  - -0.13: Bg5 h6 Bh4 O-O Bd3 d5 O-O Bxc3 bxc3 dxe4
  - -0.14: Be2 O-O e5 Nd5 Bd2 Nxc3 bxc3 Ba3 O-O Re8
- Fascia: 48354 partite; vince il Bianco 44.4%, patta 5.6%, vince il Nero 50.0%
- Mosse più giocate: Bd3 47.3%, Bd2 20.8%, Bg5 8.1%, e5 7.5%, Qd4 3.8%
- Fine della linea: copertura

## Posizione 86: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. bxc3 Ba5

- FEN: `r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.12: O-O Bb6 a4 d6 Qb3 Be6 Bxe6 fxe6 Nbd2 Qd7
  - -0.47: Qb3 Qe7 O-O Nf6 Nbd2 O-O Re1 Ne5 Nxe5 Qxe5
  - -0.65: Ba3 Nge7 Ng5 d5 Bb3 Ne5 f4 Bg4 Bxe7 Qxe7
- Fascia: 11751 partite; vince il Bianco 46.9%, patta 3.2%, vince il Nero 49.9%
- Mosse più giocate: O-O 56.4%, Qb3 11.9%, Qd5 9.8%, Ng5 9.5%, Ba3 4.3%
- Fine della linea: copertura

## Posizione 87: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4

- FEN: `r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.08: Be7 Bg3 d6 a4 g5 a5 a6 Re1 g4 Nfd2
  - +0.14: g5 Bg3 d6 c3 a5 Re1 Ba7 Nbd2 Nh7 d4
  - +0.18: d6 c3 a5 Nbd2 g5 Bg3 Ba7 Re1 Nh7 d4
  - +0.24: a5 Nc3 Be7 Bg3 d6 h3 Be6 b3 Nh7 Bxe6
  - +0.24: a6 c3 d6 Nbd2 g5 Bg3 Ba7 a4 Kg7 Ba2
- Fascia: 10603 partite; vince il Bianco 51.8%, patta 4.8%, vince il Nero 43.4%
- Mosse più giocate: d6 36.3%, Be7 29.4%, g5 14.8%, Nd4 5.0%, a6 4.9%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Il tuo alfiere si sistema in e7, davanti al re. Per l'analisi è la prima scelta in questa posizione [[f:1]].
  - Approfondita: L'alfiere lascia c5 e si sistema in e7. Non è l'unica strada: [[l:P:g7g5]] è quasi allo stesso livello [[f:1]][[f:2]]. Il Bianco può rispondere spostando l'alfiere, con [[l:Q:h4g3]] [[f:3]]. Da g3 quell'alfiere controlla la casa e5 [[f:4]].
  - Fatti: [1] {"pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -","type":"migliore","uci":"c5e7"} [2] {"a":"c5e7","b":"g7g5","distacco":"minimo","pos":"r1bq1rk1/pppp1pp1/2n2n1p/2b1p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 b - -","secondo":true,"type":"confronto"} [3] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"migliore","uci":"h4g3"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"g3","pezzo":"b"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"h4g3"}

## Posizione 88: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6

- FEN: `r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: bxc6 Bd3 Nd5 h4 h6 Qh5 Qf6 Ne4 Qe6 Ng5
  - +0.39: Nxc6 d3 Bc5 O-O O-O Bxc6 bxc6 Nd2 h6 Ngf3
  - +3.67: Ke7 Qe2 Nxc6 Bxc6 bxc6 Qxe5+ Be6 O-O Qd5 Re1
  - +4.20: Nd7 cxd7+ Bxd7 Nxf7 Kxf7 Qf3+ Ke8 Qh5+ g6 Qxe5+
  - +5.71: Bd7 cxd7+ Nxd7 Qg4 Nc6 Bc4 f5 Qxf5 Qf6 Qxf6
- Fascia: 99260 partite; vince il Bianco 46.8%, patta 3.5%, vince il Nero 49.7%
- Mosse più giocate: bxc6 92.6%, Nxc6 7.1%, b6 0.1%, Qd5 0.1%, a6 0.0%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Riprendi il pedone in c6 e intanto attacchi l'alfiere in b5 [[f:1]][[f:2]]. Due risultati con una sola mossa, mica male [[f:1]][[f:2]].
  - Approfondita: Che bella ripresa: il pedone torna in c6 e da lì costringe l'alfiere in b5 a occuparsi di sé [[f:1]][[f:2]]. Lasciando b7, fa anche spazio all'alfiere in c8 [[f:3]]. La risposta più comune è [[l:Q:b5a4]], che però è un errore [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:b5a4]], la tua mossa è [[l:r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -:h7h6]], e il cavallo in g5 è sotto attacco [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"level":2,"percent":50.136445592320065,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5a4"} [5] {"minCp":150,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"b5a4"} [6] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 89: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7

- FEN: `r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.11: Bg3 d6 a4 g5 a5 a6 Nbd2 g4 Nh4 Kh8
  - +0.07: a4 d5 exd5 Nxd5 Bg3 Bg4 c3 Nb6 Bb3 a5
  - +0.02: Nc3 d6 a4 g5 Bg3 Bg4 Nb1 Bc8 a5 a6
  - 0.00: c3 d6 a4 g5 Bg3 g4 Ne1 Nh5 a5 a6
  - 0.00: Nbd2 d6 a4 g5 Bg3 g4 Ne1 Nh5 c3 Bg5
- Fascia: 3359 partite; vince il Bianco 46.4%, patta 6.3%, vince il Nero 47.2%
- Mosse più giocate: Nc3 48.2%, Bg3 11.8%, c3 10.5%, Nbd2 7.5%, h3 6.6%
- Avversario: **Nc3** (48.2%, 1618 partite, solida)
  - Base (mossa): Il cavallo bianco esce in c3 e difende il pedone in e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d6]] [[f:3]].
  - Approfondita: Il pedone in e4 era nel mirino del cavallo in f6: ora il cavallo in c3 lo difende [[f:1]]. Nello stesso tempo il Bianco mette in gioco un cavallo, che guarda la casa d5 [[f:2]][[f:4]]. La tua mossa è [[l:Q:d7d6]] [[f:3]]. Appena sopra, per l'analisi, c'era [[l:P:h4g3]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"migliore","uci":"d7d6"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","type":"migliore","uci":"h4g3"} [6] {"a":"h4g3","b":"b1c3","distacco":"minimo","pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/3P1N2/PPP2PPP/RN1Q1RK1 w - -","secondo":false,"type":"confronto"}

## Posizione 90: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6

- FEN: `r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bd3 Nd5 Nf3 Bd6 O-O Nf4 Nc3 Nxd3 cxd3 O-O
  - 0.00: Be2 h6 Nf3 e4 Ne5 Bd6 d4 exd3 Nxd3 O-O
  - 0.00: Qf3 cxb5 Qxa8 Be7 O-O O-O d4 exd4 Qf3 h6
  - -0.35: Bf1 h6 Nh3 Nb7 Nc3 Bc5 Be2 O-O O-O Bxh3
  - -1.50: Ba4 h6 Nh3 Qd4 Nc3 Bg4 f3 Bxh3 gxh3 Qh4+
- Fascia: 91869 partite; vince il Bianco 46.1%, patta 3.5%, vince il Nero 50.3%
- Mosse più giocate: Ba4 42.0%, Bd3 23.2%, Qf3 18.5%, Be2 14.5%, Qe2 0.6%
- Avversario: **Ba4** (42.0%, 38593 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Il Bianco ritira l'alfiere in a4, ma è un errore [[f:1]]. La risposta è [[l:Q:h7h6]], che attacca il cavallo in g5 [[f:2]][[f:3]]. Secondo l'analisi il Nero ha un vantaggio chiaro [[f:4]].
  - Approfondita: È la ritirata più frequente, ma l'analisi la considera un errore [[f:1]][[f:5]]. La risposta da ricordare è [[l:Q:h7h6]]: il pedone attacca il cavallo in g5, che vale molto più del pedone [[f:2]][[f:3]]. Il cavallo si toglie dai guai in f3 [[f:6]]. Una possibile continuazione è [[l:r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -:g5f3]] e poi la tua [[l:r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -:e5e4]], con un'altra spinta che lo colpisce ancora [[f:7]]. Il risultato per il Nero è un vantaggio chiaro [[f:4]].
  - Fatti: [1] {"minCp":150,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"b5a4"} [2] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"} [3] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [4] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"level":2,"percent":50.136445592320065,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5a4"} [6] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [7] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"}

## Posizione 91: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3

- FEN: `r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - 0.00: d6 a4 g5 Bg3 Bg4 Nb1 h5 h3 h4 hxg4
  - +0.12: a6 a4 d6 Bxf6 Bxf6 Nd5 g6 c3 Bg7 Ne3
  - +0.14: Rb8 Bg3 d6 d4 Nxd4 Nxd4 exd4 Qxd4 a6 a4
  - +0.24: a5 h3 d6 Bg3 Be6 Bb3 Nd7 Re1 Bxb3 axb3
  - +0.28: Kh8 Bg3 d6 d4 Nxd4 Nxd4 exd4 Qxd4 Nh5 Nd5
- Fascia: 4839 partite; vince il Bianco 46.6%, patta 6.2%, vince il Nero 47.1%
- Mosse più giocate: d6 56.0%, Ng4 6.7%, Nh7 6.1%, a6 6.1%, Na5 6.0%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Il pedone in d6 difende il tuo pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Lasciando d7, apre la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Il pedone in e5, che il cavallo in f3 attaccava, ora è difeso [[f:1]]. Inoltre la casa d7 si libera e l'alfiere in c8 ha strada [[f:2]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:3]][[f:4]]. Se il Bianco spinge sul lato con [[l:Q:a2a4]], sappi che è una delle strade possibili [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"a7a6","distacco":"minimo","pos":"r1bq1rk1/ppppbpp1/2n2n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 92: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4

- FEN: `r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -2.30: h6 Nf3 e4 Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3
  - +0.41: Bg4 f3 Bc8 d3 h6 Ne4 Nxe4 fxe4 Bc5 Qe2
  - +0.57: Bc5 Nc3 Bg4 f3 Bf5 Qe2 O-O g4 Bd7 Nce4
  - +0.80: Be7 d3 h6 Nf3 e4 dxe4 Qxd1+ Kxd1 Nxe4 Be3
  - +0.89: Qb6 Qe2 Bg4 Qxe5+ Kd7 O-O Re8 Qc3 Bc5 b4
- Fascia: 38545 partite; vince il Bianco 41.7%, patta 3.1%, vince il Nero 55.2%
- Mosse più giocate: h6 49.7%, Bc5 11.1%, Nd5 8.3%, Bd7 7.0%, Be7 6.1%
- La tua mossa: **h6** (regola: punizione)
  - Base (mossa): Il pedone in h6 caccia il cavallo, che vale molto più del pedone [[f:1]]. Ora il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: Con un piccolo passo il pedone in h6 obbliga il cavallo in g5 a scegliere una casa [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]]. Il Bianco di solito ripiega con [[l:Q:g5f3]] [[f:3]][[f:4]]. Se il Bianco gioca [[l:Q:g5f3]], la tua mossa è [[l:r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -:e5e4]]: il pedone va subito addosso al cavallo [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"level":2,"percent":75.55985958116452,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [4] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [5] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"}

## Posizione 93: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6

- FEN: `r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.11: a4 g5 Bg3 Bg4 Nb1 Kh8 c3 Bd7 Nbd2 g4
  - 0.00: a3 g5 Bg3 Bg4 h3 Bh5 Bh2 g4 hxg4 Bxg4
  - -0.03: h3 Na5 Nd2 Nxc4 Nxc4 Be6 a4 g6 Ne3 Nh5
  - -0.07: Qe2 Bg4 Qe3 a5 a3 Be6 h3 Nh5 Bxe7 Nxe7
  - -0.08: Bxf6 Bxf6 Nd5 Na5 Bb3 Nxb3 axb3 Be6 Nxf6+ Qxf6
- Fascia: 2749 partite; vince il Bianco 42.5%, patta 6.6%, vince il Nero 50.9%
- Mosse più giocate: h3 59.4%, Nd5 8.9%, Bxf6 7.2%, d4 4.9%, a3 4.3%
- Avversario: **h3** (59.4%, 1634 partite, solida)
  - Base (mossa): Il pedone in h3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. La tua risposta è [[l:Q:c6a5]] [[f:2]].
  - Approfondita: Una piccola mossa di pedone che toglie al tuo alfiere la casa g4 [[f:1]]. La tua mossa è [[l:Q:c6a5]]. Il cavallo va sul bordo [[f:2]]. Il Bianco poteva anche giocare [[l:P:a2a4]], che l'analisi mette appena davanti [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"h3","pezzo":"b"},"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","type":"effetto","uci":"h2h3"} [2] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"c6a5"} [3] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","type":"migliore","uci":"a2a4"} [4] {"a":"a2a4","b":"h2h3","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N2/PPP2PPP/R2Q1RK1 w - -","secondo":false,"type":"confronto"}

## Posizione 94: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - -1.61: Nh3 Bg4 f3 Bxh3 gxh3 Bc5 Nc3 O-O Qe2 Nh5
  - -1.81: Nf3 e4 Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3 Bxh3
  - -2.27: Nxf7 Kxf7 O-O Bd6 d3 Rf8 Nd2 Kg8 h3 c5
  - -2.50: d3 hxg5 Bxg5 Bg4 Qxg4 Nxg4 Bxd8 Kxd8 Nd2 Kc7
  - -2.81: Nc3 hxg5 a3 Qc7 d3 g4 O-O Nb7 b4 Nd8
- Fascia: 19180 partite; vince il Bianco 33.8%, patta 3.0%, vince il Nero 63.2%
- Mosse più giocate: Nf3 83.8%, Nxf7 4.3%, b4 3.5%, Qf3 3.3%, Nh3 3.1%
- Avversario: **Nf3** (83.8%, 16082 partite, solida)
  - Base (mossa): Il cavallo torna in f3, al sicuro, e da lì punta il pedone in e5 [[f:1]][[f:2]]. Non serve difenderlo: con [[l:Q:e5e4]] il pedone avanza e attacca il cavallo [[f:3]].
  - Approfondita: Il Bianco rimette il cavallo in f3 e attacca il pedone in e5, rimasto senza difensori [[f:1]][[f:2]]. Nonostante questo, il Nero ha un vantaggio chiaro [[f:4]]. La tua mossa è [[l:Q:e5e4]]: il pedone scappa e nello stesso tempo colpisce il cavallo [[f:5]][[f:3]]. È anche la scelta più frequente in questa posizione [[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [2] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [3] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [4] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"f3","con":"n","da":"e5","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [6] {"level":2,"percent":69.22090413594101,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5e4"}

## Posizione 95: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3

- FEN: `r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - 0.00: Na5 Bb3 Nxb3 axb3 c5 Nd2 Be6 Nc4 Qd7 Bg3
  - 0.00: g5 Bg3 g4 hxg4 Bxg4 Qd2 Kh7 Nh2 Bd7 Rae1
  - +0.12: Be6 Bb3 a6 Bg3 Qd7 Re1 Rad8 Bxe6 Qxe6 Ne2
  - +0.19: a6 a3 Be6 Bxf6 Bxf6 Nd5 Nb8 Re1 Nd7 Nxf6+
  - +0.23: Rb8 a4 g5 Bg3 g4 hxg4 Bxg4 Qd2 Kh7 Nh2
- Fascia: 2402 partite; vince il Bianco 46.2%, patta 6.7%, vince il Nero 47.2%
- Mosse più giocate: Be6 31.9%, Na5 14.5%, a6 13.8%, Nh7 8.4%, Nh5 7.7%
- La tua mossa: **Na5** (regola: migliore)
  - Base (mossa): Il tuo cavallo si sposta sul bordo, in a5. Per l'analisi è la prima scelta qui [[f:1]].
  - Approfondita: Il cavallo lascia c6 per a5, sul lato della scacchiera. L'alternativa [[l:P:g7g5]] per l'analisi vale quasi lo stesso [[f:1]][[f:2]]. Il Bianco può spostare l'alfiere con [[l:Q:c4b3]] [[f:3]]. Per il Bianco quella mossa è la migliore [[f:3]].
  - Fatti: [1] {"pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"c6a5"} [2] {"a":"c6a5","b":"g7g5","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [3] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -","type":"migliore","uci":"c4b3"}

## Posizione 96: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -2.23: e4 Qe2 Be6 Ng1 Bc5 b4 Bxb4 Bb3 Bc8 Qe3
  - -0.24: Ba6 d3 e4 Nfd2 Bc5 Nb3 Bb6 O-O O-O Nc3
  - +0.45: Bc5 O-O Ba6 d4 Bxf1 Qxf1 e4 dxc5 exf3 Qe1+
  - +0.72: Be6 c3 e4 Nd4 Bd7 O-O c5 Nf5 g6 Ng3
  - +0.76: Be7 d3 e4 dxe4 Qxd1+ Kxd1 Nxe4 Be3 Bg4 Nd2
- Fascia: 16079 partite; vince il Bianco 34.0%, patta 3.1%, vince il Nero 62.9%
- Mosse più giocate: e4 79.9%, Bd6 7.8%, Bg4 5.9%, Bc5 2.7%, Ba6 0.9%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone si salva attaccando: da e4 colpisce il cavallo in f3 [[f:1]][[f:2]]. Il Nero ha un vantaggio chiaro [[f:3]].
  - Approfondita: Ancora una volta un pedone caccia il cavallo, e intanto si toglie lui stesso dall'attacco [[f:1]][[f:2]]. Il Nero ha un vantaggio chiaro [[f:3]]. Se il Bianco avanza con [[l:Q:f3e5]], è un errore [[f:4]]. Se il Bianco gioca [[l:Q:f3e5]], la tua mossa è [[l:r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -:d8d4]], che colpisce insieme l'alfiere in a4 e il cavallo in e5 [[f:5]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"f3","con":"n","da":"e5","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [2] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [3] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [4] {"minCp":142,"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"f3e5"} [5] {"kind":"doppio-attacco","params":{"casa1":"a4","casa2":"e5","chi":"","chiPezzo":"","con":"q","da":"d4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8d4"}

## Posizione 97: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3 Na5

- FEN: `r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -0.04: Bb3 a6 d4 exd4 Qxd4 b5 a3 Nxb3 cxb3 Bb7
  - -0.06: Nd2 Nxc4 Nxc4 Be6 a4 a5 b3 c6 Bg3 Re8
  - -0.15: b3 c6 d4 Nxc4 bxc4 Be6 c5 exd4 cxd6 Bxd6
  - -0.27: Qe2 Nxc4 dxc4 Be6 Bxf6 Bxf6 Rad1 b6 Nh2 Qe8
  - -0.31: a4 Nxc4 dxc4 g5 Bg3 Kh7 a5 Rg8 Nh2 Be6
- Fascia: 348 partite; vince il Bianco 40.8%, patta 7.2%, vince il Nero 52.0%
- Mosse più giocate: Bb3 74.1%, Bb5 6.3%, Bxf6 4.0%, Bd5 3.7%, Nd2 3.7%
- Avversario: **Bb3** (74.1%, 258 partite, solida)
  - Base (mossa): L'alfiere bianco si ritrova in b3, sulla diagonale di prima. La tua risposta è [[l:Q:a5b3]] [[f:1]][[f:2]].
  - Approfondita: L'alfiere lascia c4 e si mette in b3, ancora sulla stessa diagonale. La tua mossa è [[l:Q:a5b3]]: il cavallo prende l'alfiere, e il Bianco può riprendere [[f:2]]. Scambi così il cavallo con l'alfiere [[f:2]]. Per l'analisi il Bianco aveva anche [[l:P:f3d2]], quasi allo stesso livello [[f:3]][[f:4]].
  - Fatti: [1] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"a5b3"} [2] {"kind":"cattura","params":{"casa":"b3","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"effetto","uci":"a5b3"} [3] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -","type":"migliore","uci":"c4b3"} [4] {"a":"c4b3","b":"f3d2","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/2B1P2B/2NP1N1P/PPP2PP1/R2Q1RK1 w - -","secondo":true,"type":"confronto"}

## Posizione 98: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3 e4

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -1.93: Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3 Bxh3 gxh3 Bxf2+
  - -2.18: Qe2 Be6 Ne5 Qd4 Bxc6+ Nxc6 Qb5 Bc5 Qxc6+ Ke7
  - -2.60: Nc3 exf3 Qxf3 Be7 d3 O-O O-O Bd7 Qg3 Kh8
  - -2.71: Nh4 Ng4 g3 Qd4 O-O Qxa4 d4 Bb4 Nd2 Nf6
  - -2.73: O-O exf3 Qxf3 Be7 a3 O-O b4 Nc4 Qe2 Nd6
- Fascia: 12847 partite; vince il Bianco 31.0%, patta 3.0%, vince il Nero 66.0%
- Mosse più giocate: Qe2 39.9%, Ne5 35.1%, Ng1 12.5%, Nd4 7.8%, Nh4 4.0%
- Fine della linea: copertura

## Posizione 99: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3 Na5 10. Bb3

- FEN: `r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - 0.00: Nxb3 axb3 c5 Nd2 Be6 Nc4 a6 Qf3 b5 Ne3
  - 0.00: g5 Bg3 Nxb3 axb3 c5 Nd2 Kh7 Nc4 Be6 Ne3
  - 0.00: a6 d4 exd4 Qxd4 b5 Rad1 c5 Qe3 c4 e5
- Fascia: 273 partite; vince il Bianco 43.2%, patta 8.1%, vince il Nero 48.7%
- Mosse più giocate: Nxb3 88.3%, c6 4.0%, a6 1.8%, Be6 1.5%, c5 1.1%
- La tua mossa: **Nxb3** (regola: migliore)
  - Base (mossa): Il tuo cavallo prende l'alfiere in b3, e il Bianco può riprendere [[f:1]]. Per l'analisi è la prima scelta [[f:2]].
  - Approfondita: Qui scambi il cavallo con l'alfiere [[f:1]]. Il cavallo in a5 prende in b3, e il Bianco può riprendere [[f:1]]. Con [[l:P:g7g5]] la differenza sarebbe minima [[f:2]][[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:a2b3]] [[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b3","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"effetto","uci":"a5b3"} [2] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","type":"migliore","uci":"a5b3"} [3] {"a":"a5b3","b":"g7g5","distacco":"minimo","pos":"r1bq1rk1/ppp1bpp1/3p1n1p/n3p3/4P2B/1BNP1N1P/PPP2PP1/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [4] {"pos":"r1bq1rk1/ppp1bpp1/3p1n1p/4p3/4P2B/1nNP1N1P/PPP2PP1/R2Q1RK1 w - -","type":"migliore","uci":"a2b3"}

## Posizione 100: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Nc3 d6 9. h3 Na5 10. Bb3 Nxb3

- FEN: `r1bq1rk1/ppp1bpp1/3p1n1p/4p3/4P2B/1nNP1N1P/PPP2PP1/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 20, fonte `lichess-cloud-eval`:
  - -0.25: axb3 c5 Bxf6 Bxf6 Nd5 Be6 Nxf6+ Qxf6 Re1 a5
  - -0.70: cxb3 g5 Bg3 c5 a3 a5 Nd2 Kh7 Nc4 Rg8
  - -2.86: Bxf6 Nxa1 Bxe7 Qxe7 Nd5 Qd8 Qxa1 f5 Qd1 Be6
  - -4.00: Rb1 Nc5 Re1 Ncd7 d4 Re8 Bg3 Bf8 dxe5 Nxe5
  - -4.60: Nd5 Nxd5 axb3 Bxh4 Nxh4 Qxh4 exd5 Qg5 Kh2 Bd7
- Fascia: 241 partite; vince il Bianco 44.0%, patta 7.9%, vince il Nero 48.1%
- Mosse più giocate: axb3 97.9%, cxb3 2.1%
- Fine della linea: copertura
