# Scheda dei fatti: King's Pawn Game (Nero, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b4-king-s-pawn-game-e2e4` (classica-tattica), albero `b4-king-s-pawn-game-e2e4`
- Metriche: solidità -1 cp, popolarità 34.8%, posizioni da imparare 108, copertura alla mossa 5 31.1%, S 0.10, T 0.03
- Pro: Scelta più comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 35%, contro una del 24% per «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":0.34790753626212423} [2] {"metric":"popularity","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":0.24473678551888306}
- Pro: Più prevedibile: il 31% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 25% di «Difesa Siciliana» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":0.31122272475530216} [2] {"metric":"coverage5","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":0.2540176025081855}
- Contro: Più da studiare: le posizioni da imparare sono 108, contro 87 di «Difesa Siciliana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b4-king-s-pawn-game-e2e4","type":"metrica","value":108} [2] {"metric":"theoryLoad","treeId":"b4-sicilian-defense-e2e4","type":"metrica","value":87}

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
- Fascia: 6983745 partite; vince il Bianco 50.2%, patta 5.3%, vince il Nero 44.5%
- Mosse più giocate: Nf3 68.5%, Bc4 8.9%, f4 8.5%, Nc3 5.8%, d4 5.2%
- Avversario: **Nf3** (68.5%, 4786865 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Bc4** (8.9%, 624333 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e controlla la casa d5 [[f:1]][[f:2]]. È l'Apertura dell'Alfiere (Bishop's Opening) [[f:3]].
  - Approfondita: Il Bianco comincia dall'alfiere in c4 [[f:1]]. Da lì guarda d5 [[f:2]]. L'analisi preferisce [[l:P:g1f3]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"940ddf1d4d","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Nc3** (5.8%, 408360 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Questa mossa porta alla posizione chiamata «Partita Viennese» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:b1c3]] si vede nel 5,9% delle partite [[f:8]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori sotto i 1000 (nel 37,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"56aefe7423","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":5.9224371758801,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":1,"percent":37.35466103770321,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **d4** (5.2%, 359724 partite, solida)
  - Base (mossa): Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Ora l'alfiere in f8 non ha più libera la casa c5, controllata dal pedone in d4 [[f:3]]. Questa mossa porta alla posizione chiamata «Partita del Centro» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:g1f3]], e questa mossa resta poco indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d2d4]] si gioca nel 5,1% dei casi [[f:8]]. Aspettati [[l:Q:e5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 72,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"0686b56021","pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"d2d4","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":5.062622354236279,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":72.57430234590049,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 3: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 4785156 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Nc6 70.5%, d6 12.9%, Nf6 9.8%, d5 3.0%, Bc5 1.3%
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
- Fascia: 623945 partite; vince il Bianco 49.3%, patta 5.1%, vince il Nero 45.6%
- Mosse più giocate: Nf6 37.4%, Nc6 33.5%, Bc5 11.9%, d6 7.9%, c6 3.3%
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
- Fascia: 415003 partite; vince il Bianco 51.4%, patta 5.1%, vince il Nero 43.5%
- Mosse più giocate: Nc6 36.7%, Nf6 35.6%, Bc5 9.7%, d6 7.5%, c6 3.6%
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
- Fascia: 366421 partite; vince il Bianco 52.2%, patta 4.6%, vince il Nero 43.2%
- Mosse più giocate: exd4 83.1%, Nc6 8.0%, d6 3.5%, Nf6 1.5%, d5 1.5%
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
- Fascia: 3422841 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Bc4 42.5%, Bb5 24.9%, d4 20.8%, Nc3 6.0%, c3 4.0%
- Avversario: **Bc4** (42.5%, 1454394 partite, solida)
  - Base (mossa): L'alfiere bianco esce in c4, controlla la casa d5 e spiana la strada all'arrocco [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove guarda la casa d5 [[f:1]][[f:2]]. Tra il re e la torre non restano pezzi e l'arrocco corto è più vicino [[f:3]]. Il repertorio risponde con [[l:Q:g8f6]]: il cavallo attacca il pedone in e4, che non ha difensori [[f:4]]. È anche la scelta più frequente in questa posizione [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"level":2,"percent":36.779757082116674,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}
- Avversario: **Bb5** (24.9%, 852792 partite, solida)
  - Base (mossa): L'alfiere esce in b5: è la Partita Spagnola (Ruy Lopez) [[f:1]]. E l'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: L'alfiere bianco esce in b5 [[f:3]]. Si arriva così alla Partita Spagnola, in inglese Ruy Lopez [[f:1]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto è a portata di mano [[f:2]]. L'analisi la sceglie per prima, con [[l:P:f1c4]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"openingId":"b6c46d6106","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [5] {"a":"f1b5","b":"f1c4","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **d4** (20.8%, 710516 partite, solida)
  - Base (mossa): Il tuo pedone in d4 sfida subito il pedone in e5 [[f:1]]. È il colpo che definisce la «Partita Scozzese» («Scotch Game») [[f:2]].
  - Approfondita: Al centro si fa sul serio: il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apri la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Controlli anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:5]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"openingId":"85f4186ace","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}
- Avversario: **Nc3** (6.0%, 204201 partite, solida)
  - Base (mossa): Anche il secondo cavallo entra in gioco: da c3 protegge il pedone in e4 e guarda la casa d5 [[f:1]][[f:2]][[f:3]]. Nasce così la «Partita dei Tre Cavalli» («Three Knights Opening») [[f:7]].
  - Approfondita: Il cavallo esce in c3, protegge e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. Il Nero risponde più spesso con [[l:Q:g8f6]] [[f:4]]. Anche quel cavallo controlla il centro [[f:5]]. Se il Nero gioca [[l:Q:g8f6]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -:d2d4]], che apre il gioco [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [7] {"openingId":"8dd17036a8","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"}
- Avversario: **c3** (4.0%, 137623 partite, solida)
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Ora il cavallo in c6 non ha più libera la casa b4, controllata dal pedone in c3 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura Ponziani» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:f1b5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c2c3]] si gioca nel 4% dei casi [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:g8f6]], che compare nel 44,1% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"openingId":"e38f504071","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [7] {"a":"f1b5","b":"c2c3","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":4.020724304751521,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c3"} [9] {"level":4,"percent":44.107183678134646,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}

## Posizione 8: 1. e4 e5 2. Bc4 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nc3 Bc5 Nf3 d6 O-O O-O d4 exd4 Nxd4 Bg4
  - 0.00: d3 c6 Nf3 d5 Bb3 Bd6 Nc3 O-O O-O dxe4
  - -0.11: d4 exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O
  - -0.14: Qf3 c6 Nc3 b5 Bb3 b4 Na4 d6 Ne2 c5
  - -0.25: Qe2 Bc5 Nf3 O-O d3 c6 Be3 Bxe3 fxe3 d5
- Fascia: 233634 partite; vince il Bianco 49.4%, patta 5.0%, vince il Nero 45.6%
- Mosse più giocate: d3 41.7%, Nc3 21.5%, Nf3 18.4%, d4 13.5%, Qf3 2.9%
- Avversario: **d3** (41.7%, 97412 partite, solida)
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d2d3]] compare nel 31,4% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f8c5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 30,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c6]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":31.369922899610525,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [7] {"level":2,"percent":30.928514820098275,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"}
- Avversario: **Nc3** (21.5%, 50273 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Vienna Game: Stanley Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d2d3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:b1c3]] si gioca nel 18,7% dei casi [[f:8]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8c5]], compare nel 33,4% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"160af83607","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":18.71467803434352,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":3,"percent":33.36965534447208,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8c5"}
- Avversario: **Nf3** (18.4%, 42880 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:g1f3]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f6e4]] [[f:2]], che prende il pedone in e4 senza che si possa riprendere [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:g1f3]] il Nero ha un leggero vantaggio [[f:5]].
  - Approfondita: La mossa [[l:P:g1f3]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f6e4]] [[f:2]], che prende il pedone in e4 senza che si possa riprendere [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:g1f3]] il Nero ha un leggero vantaggio [[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 21,4% dei casi [[f:6]].
  - Fatti: [1] {"minCp":58,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"perdita","uci":"g1f3"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6e4"} [3] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"level":3,"percent":21.41272347143406,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"frequenza","uci":"g1f3"}
- Avversario: **d4** (13.5%, 31609 partite, solida)
  - Base (mossa): Il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]].
  - Approfondita: Il Bianco apre il centro con il pedone in d4 [[f:1]]. La casa d2 si libera: alfiere e donna hanno la strada aperta [[f:2]]. Il pedone controlla anche c5, una delle case dell'alfiere in f8 [[f:3]]. L'analisi preferisce [[l:P:b1c3]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:7]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d2d4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 9: 1. e4 e5 2. Nc3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Bc4 Nc6 d3 Na5 Bb3 Bb4 Nf3 Nxb3 axb3 O-O
  - +0.03: Nf3 Nc6 h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3
  - 0.00: a3 Nc6 Nf3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
  - 0.00: h3 d5 exd5 Nxd5 Nf3 Nxc3 bxc3 e4 Qe2 Qe7
  - -0.03: g3 Bc5 Bg2 O-O Nge2 c6 O-O d5 exd5 cxd5
- Fascia: 169515 partite; vince il Bianco 51.2%, patta 5.1%, vince il Nero 43.7%
- Mosse più giocate: f4 48.0%, Nf3 21.6%, Bc4 18.2%, g3 3.7%, d3 3.3%
- Avversario: **f4** (48.0%, 81416 partite, solida)
  - Base (mossa): Il pedone in f4 sfida il pedone avversario in e5, al centro [[f:1]]. In f4 il pedone è indifeso [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in f4 sfida il pedone avversario in e5, al centro [[f:1]]. In f4 il pedone è indifeso [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:f1c4]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:f2f4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 42,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e5f4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 36,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che sfida il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"f4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"kind":"indifeso","params":{"casa":"f4"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"statico"} [3] {"openingId":"2b8cc76b0d","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"f2f4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":42.24442122320408,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"level":3,"percent":36.203492786636296,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e5f4"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **Nf3** (21.6%, 36597 partite, solida)
  - Base (mossa): Il cavallo in f3 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in f3 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Petrov's Defense: Three Knights Game» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:f1c4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 28,5% dei casi [[f:8]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:b8c6]], compare nel 49,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"37006d27d7","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [7] {"a":"f1c4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":28.48034650129105,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [9] {"level":3,"percent":49.208502534851405,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"}
- Avversario: **Bc4** (18.2%, 30931 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Stanley Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Stanley Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f1c4]] compare nel 13,8% delle partite tra giocatori sotto i 1000 [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000 è [[l:Q:b8c6]], che compare nel 33,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f8c5]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"160af83607","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":13.824598349240855,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [8] {"level":1,"percent":33.461544536939044,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8c5"} [10] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"}

## Posizione 10: 1. e4 e5 2. d4 exd4

- FEN: `rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf3 Bb4+ Nbd2 c5 Bc4 d6 O-O Nc6 c3 dxc3
  - 0.00: Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5 Nxd5 Nxd5
  - -0.24: Ne2 c5 c3 Nf6 e5 Ng4 cxd4 cxd4 Nxd4 Nxe5
  - -0.27: Bc4 Nf6 Nf3 Bb4+ c3 dxc3 bxc3 d5 exd5 Bd6
- Fascia: 304551 partite; vince il Bianco 51.9%, patta 4.6%, vince il Nero 43.5%
- Mosse più giocate: c3 44.5%, Nf3 21.3%, Qxd4 20.8%, f4 6.5%, Bc4 5.6%
- Avversario: **c3** (44.5%, 135457 partite, solida)
  - Base (mossa): Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Il pedone in c3 controlla la casa b4: se l'alfiere in f8 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Danese» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:c2c3]] si vede nel 35,6% delle partite [[f:8]]. Aspettati [[l:Q:d4c3]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 73,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"f8","da":"c3","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [4] {"openingId":"d84dcf3d14","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"c2c3","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":35.551360426547355,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [9] {"level":3,"percent":73.79214881174568,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"}
- Avversario: **Nf3** (21.3%, 64928 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f3 mette sotto tiro il pedone in d4, che nessun pezzo protegge [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f3 mette sotto tiro il pedone in d4, che nessun pezzo protegge [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Center Game: Kieseritzky Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d1d4]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g1f3]] si gioca nel 21,3% dei casi [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8c6]], che compare nel 47,7% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:f8c5]] [[f:10]], che difende il pedone in d4 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"bcd26c907c","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":21.319253589710755,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [9] {"level":4,"percent":47.7114412526199,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8c5"} [11] {"kind":"difende","params":{"attaccante":"d1","casa":"d4","chi":"q","con":"b","da":"c5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8c5"}
- Avversario: **Qxd4** (20.8%, 63417 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Partita del Centro» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. La donna in d4 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Questa mossa porta alla posizione chiamata «Partita del Centro» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:d1d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 37% delle partite [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'85,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"openingId":"9db26d8a8a","pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":36.990095639362345,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [9] {"level":3,"percent":85.30611024751883,"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 11: 1. e4 e5 2. Nf3 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: Nf6 d3 Bc5 O-O d6 c3 a5 Re1 O-O h3
  - +0.10: Bc5 d3 Nf6 O-O d6 Re1 O-O c3 a5 Bb3
  - +0.35: Be7 d4 exd4 Nxd4 Nf6 Nc3 d6 O-O O-O Re1
  - +0.39: d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1
- Fascia: 1532938 partite; vince il Bianco 49.2%, patta 5.2%, vince il Nero 45.6%
- Mosse più giocate: Bc5 37.4%, Nf6 32.8%, h6 9.0%, Be7 6.4%, f5 4.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Contrattacco: il cavallo in f6 punta subito il pedone in e4, che nessun pezzo protegge [[f:1]]. E mentre lo fa, si sviluppa e guarda d5 [[f:2]][[f:3]].
  - Approfondita: Invece di aspettare, il Nero risponde colpo su colpo: il cavallo attacca e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche la casa d5 [[f:2]][[f:3]]. Il Bianco ha tre strade frequenti: [[l:Q:f3g5]], che punta f7 [[f:4]]. Poi [[l:Q:d2d3]], che protegge e4 con un pedone [[f:5]][[f:6]]. Infine [[l:Q:b1c3]], che fa uscire l'altro cavallo [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:f3g5]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:d7d5]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [5] {"level":2,"percent":26.94721024775068,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [7] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 12: 1. e4 e5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.18: Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1
  - +0.19: a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4
  - +0.36: Bc5 c3 Nf6 d4 exd4 e5 Nd5 cxd4 Bb4+ Nbd2
  - +0.37: Be7 c3 Nf6 d3 d6 h3 O-O O-O a6 Ba4
  - +0.43: Nge7 Nc3 a6 Bc4 d6 O-O Be6 Bb3 Bxb3 axb3
- Fascia: 852967 partite; vince il Bianco 51.3%, patta 5.9%, vince il Nero 42.8%
- Mosse più giocate: a6 33.1%, d6 21.5%, Nf6 16.3%, Bc5 12.3%, Nge7 4.7%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]]. È la difesa Berlino della Spagnola [[f:2]].
  - Approfondita: Il Nero contrattacca: il cavallo in f6 punta il pedone in e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche le case d5 ed e4 [[f:3]]. Questa posizione si chiama Spagnola Berlino (Ruy Lopez: Berlin Defense) [[f:2]]. È la prima scelta dell'analisi, con [[l:P:a7a6]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:e1g1]], cioè l'arrocco corto [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"openingId":"ab4ecc6cd7","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"a7a6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [8] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 13: 1. e4 e5 2. Nf3 Nc6 3. d4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5
  - +0.45: Nxd4 Nxd4 exd4 Qxd4 Qf6 Qc4 c6 Nc3 b5 Qd3
  - +0.72: Bd6 c3 exd4 cxd4 Bb4+ Nc3 d5 exd5 Qxd5 Be2
  - +0.76: d6 d5 Nb8 Be3 Nf6 Bd3 g6 h3 Bg7 c4
  - +0.81: d5 Nxe5 dxe4 Bb5 Bd7 Bxc6 Bxc6 O-O Bd6 Nxc6
- Fascia: 723301 partite; vince il Bianco 51.6%, patta 5.7%, vince il Nero 42.7%
- Mosse più giocate: exd4 89.7%, d6 4.1%, Nf6 1.1%, Nxd4 1.1%, d5 1.0%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in d4, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f3d4]] [[f:2]].
  - Approfondita: Il pedone nero in e5 prende il pedone in d4 [[f:1]]. La tua mossa è [[l:Q:f3d4]], con il cavallo che prende in d4 [[f:2]]. Così il materiale torna uguale [[f:2]]. Per l'analisi il Nero aveva anche [[l:P:c6d4]], poco indietro [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 14: 1. e4 e5 2. Nf3 Nc6 3. Nc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.44: Bb4 Nd5 Nf6 Nxb4 Nxb4 d4 exd4 e5 Ne4 Nxd4
  - +0.56: Be7 d4 exd4 Nxd4 Nf6 Nxc6 dxc6 Qxd8+ Bxd8 Bf4
- Fascia: 241099 partite; vince il Bianco 49.7%, patta 5.9%, vince il Nero 44.4%
- Mosse più giocate: Nf6 52.5%, Bc5 26.4%, d6 8.0%, Bb4 4.9%, f5 2.2%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6 e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]], che sfida subito il pedone in e5 [[f:3]].
  - Approfondita: Il cavallo nero entra in gioco e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]]: il pedone sfida quello in e5 [[f:4]][[f:3]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:5]]. Molti giocano invece [[l:Q:f1c4]] o [[l:Q:f1b5]], ma il repertorio apre il centro [[f:6]][[f:7]][[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [5] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [6] {"level":2,"percent":45.48394046181425,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"level":2,"percent":18.950867754629307,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 15: 1. e4 e5 2. Nf3 Nc6 3. c3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.18: d5 Qa4 Bd7 exd5 Nd4 Qd1 Nxf3+ Qxf3 Nf6 Be2
  - 0.00: Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 Nc4 dxc4 Bxe4
  - +0.22: Nge7 Bc4 d5 exd5 Nxd5 O-O Be7 Re1 Bg4 h3
  - +0.39: f5 exf5 Qf6 d4 e4 Nfd2 d5 Qh5+ Kd8 Be2
  - +0.48: d6 d4 Nf6 d5 Ne7 Bd3 Ng6 h3 Be7 c4
- Fascia: 139984 partite; vince il Bianco 48.8%, patta 5.2%, vince il Nero 46.0%
- Mosse più giocate: Nf6 44.1%, Bc5 20.1%, d5 14.3%, d6 10.8%, f5 3.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:g8f6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:d7d5]] si vede nel 14,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e4d5]], che compare nel 50,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d1a4]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"g8f6","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":14.279489084466796,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":50.69378823295369,"pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [9] {"pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [10] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"q","da":"a4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1a4"}

## Posizione 16: 1. e4 e5 2. Bc4 Nf6 3. d3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.03: c6 Nf3 d5 Bb3 a5 a4 Bb4+ c3 Bd6 O-O
  - +0.05: d6 Nf3 Be7 O-O O-O a4 Be6 Nc3 c6 Bxe6
  - +0.07: Bc5 Nf3 d6 O-O O-O c3 Bb6 Re1 c6 h3
  - +0.12: Be7 Nf3 d6 Nc3 c6 a4 O-O O-O Be6 Bxe6
  - +0.14: h6 Nf3 d6 O-O Be7 Nc3 O-O a4 c5 a5
- Fascia: 97374 partite; vince il Bianco 48.3%, patta 5.2%, vince il Nero 46.6%
- Mosse più giocate: Bc5 34.8%, Nc6 18.3%, c6 15.1%, h6 11.5%, d5 8.7%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone in c6 controlla la casa b5: se l'alfiere in c4 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Bishop's Opening: Paulsen Defense» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:c7c6]] compare nel 6% delle partite tra giocatori da 1000 a 1399 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:g1f3]], che compare nel 33,2% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"c6","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"openingId":"b77b0b7680","pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":6.000317007449675,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"c7c6"} [9] {"level":2,"percent":33.21142284569139,"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"}

## Posizione 17: 1. e4 e5 2. Bc4 Nf6 3. Nc3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bc5 Nge2 d6 d4 exd4 Nxd4 O-O O-O Re8 Bg5
  - +0.06: Nc6 d3 Na5 Nge2 c6 O-O Bc5 h3 O-O a4
  - +0.11: Nxe4 Qh5 Nd6 Qxe5+ Qe7 Qxe7+ Bxe7 Be2 Nf5 Nf3
  - +0.16: Bb4 a3 Bc5 d3 c6 Nf3 d6 Ba2 Bb6 Ne2
  - +0.28: Be7 Nf3 Nc6 d3 O-O a3 d6 O-O Bg4 h3
- Fascia: 81177 partite; vince il Bianco 49.4%, patta 5.4%, vince il Nero 45.2%
- Mosse più giocate: Bc5 33.5%, Nc6 21.4%, c6 12.4%, Nxe4 12.0%, Bb4 9.9%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:f8c5]] si vede nel 30,6% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 58,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [4] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":30.58271597137757,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"level":1,"percent":58.40812089052947,"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 18: 1. e4 e5 2. Bc4 Nf6 3. Nf3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.50: Nxe4 Nxe5 d5 Be2 Bd6 Nf3 O-O d3 Nf6 O-O
  - 0.00: d5 exd5 e4 Ne5 Qe7 d4 exd3 f4 Ng4 O-O
  - +0.24: Nc6 d3 Bc5 O-O d6 c3 O-O Re1 a5 h3
  - +0.36: d6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O Nxe4 Nxe4
  - +0.80: Bd6 d4 Nc6 Nxe5 Bxe5 dxe5 Nxe5 Be2 d6 Nc3
- Fascia: 108417 partite; vince il Bianco 48.1%, patta 4.6%, vince il Nero 47.3%
- Mosse più giocate: Nc6 33.8%, Nxe4 32.2%, Bc5 16.8%, d6 5.9%, d5 4.2%
- La tua mossa: **Nxe4** (regola: punizione)
  - Base (mossa): Il Nero prende il pedone in e4 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende il pedone in e4 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d5]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:f6e4]] si gioca nel 21,2% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:f3e5]], compare nel 40,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d7d5","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":21.203884449248882,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"level":3,"percent":40.73640837574953,"pos":"rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 19: 1. e4 e5 2. Bc4 Nf6 3. d4

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.18: exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O Re1
  - +0.34: Nc6 d5 Nb8 Nc3 Bc5 Qf3 d6 Nge2 c6 h3
  - +0.67: d5 dxe5 dxc4 Qxd8+ Kxd8 exf6 gxf6 Be3 Be6 Nc3
  - +0.69: Qe7 Nf3 d5 dxe5 dxc4 exf6 Qxf6 Bg5 Qd6 Qe2
  - +0.82: Nxe4 dxe5 c6 Qe2 Qe7 Qxe4 d5 Qe2 dxc4 Nc3
- Fascia: 31816 partite; vince il Bianco 54.5%, patta 4.8%, vince il Nero 40.7%
- Mosse più giocate: exd4 51.6%, Nxe4 22.8%, Nc6 9.8%, d6 6.5%, d5 5.3%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il pedone in e5 prende il pedone in d4, e il Bianco può riprendere [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero accetta lo scambio e prende il pedone in d4 [[f:1]]. L'analisi la mette al primo posto [[f:3]]. La seconda, [[l:P:b8c6]], resta più indietro [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:g1f3]], con il cavallo che attacca il pedone in d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e5d4"} [2] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"b8c6","distacco":"sensibile","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2BPP3/8/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 20: 1. e4 e5 2. Nc3 Nf6 3. f4

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.21: d5 fxe5 Nxe4 Nf3 Bc5 d4 Bb4 Bd2 c5 Bd3
  - +0.29: d6 Nf3 Be7 d4 exd4 Qxd4 Nc6 Qd2 O-O a3
  - +0.48: exf4 e5 Ng8 Nf3 d6 d4 dxe5 Bb5+ c6 Bc4
- Fascia: 84643 partite; vince il Bianco 54.3%, patta 4.5%, vince il Nero 41.2%
- Mosse più giocate: d5 32.9%, d6 28.0%, exf4 22.2%, Nc6 11.4%, Bb4 3.0%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 sfida il pedone avversario in e4, al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 sfida il pedone avversario in e4, al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit, Main Line» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:d7d6]], resta poco indietro [[f:6]][[f:7]]. La mossa [[l:P:d7d5]] compare nel 13,3% delle partite tra giocatori da 1400 a 1799 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:f4e5]], compare nell'82,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"0bc59714b2","pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":13.32031673717323,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":3,"percent":82.49111470113085,"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f4e5"} [10] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"f4e5"}

## Posizione 21: 1. e4 e5 2. Nc3 Nf6 3. Nf3

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.39: Bb4 Nxe5 O-O Nd3 Bxc3 dxc3 Nxe4 Be2 d6 O-O
  - +0.47: d6 d4 Nbd7 Bc4 Be7 O-O O-O a4 exd4 Nxd4
- Fascia: 197170 partite; vince il Bianco 47.6%, patta 6.0%, vince il Nero 46.4%
- Mosse più giocate: Nc6 56.5%, Bc5 16.2%, Bb4 15.2%, d6 8.6%, d5 1.9%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Partita dei Quattro Cavalli» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 49,2% delle partite [[f:8]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 36,7% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:10]], che sfida il pedone in e5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"openingId":"8810204e4c","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"f8b4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":49.208502534851405,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":3,"percent":36.696865430016146,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [11] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 22: 1. e4 e5 2. Nc3 Nf6 3. Bc4

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bc5 Nge2 d6 d4 exd4 Nxd4 O-O O-O Re8 Bg5
  - +0.06: Nc6 d3 Na5 Nge2 c6 O-O Bc5 h3 O-O a4
  - +0.11: Nxe4 Qh5 Nd6 Qxe5+ Qe7 Qxe7+ Bxe7 Be2 Nf5 Nf3
  - +0.16: Bb4 a3 Bc5 d3 c6 Nf3 d6 Ba2 Bb6 Ne2
  - +0.28: Be7 Nf3 Nc6 d3 O-O a3 d6 O-O Bg4 h3
- Fascia: 81177 partite; vince il Bianco 49.4%, patta 5.4%, vince il Nero 45.2%
- Mosse più giocate: Bc5 33.5%, Nc6 21.4%, c6 12.4%, Nxe4 12.0%, Bb4 9.9%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:f8c5]] si vede nel 30,6% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 58,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"f8c5"} [4] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":30.58271597137757,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"level":1,"percent":58.40812089052947,"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 23: 1. e4 e5 2. d4 exd4 3. c3

- FEN: `rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.28: dxc3 Nxc3 Bc5 Bc4 d6 Qb3 Qh4 Qc2 Qg4 f3
  - -0.18: Qe7 cxd4 Qxe4+ Be3 Bb4+ Nc3 Bxc3+ bxc3 Qc6 Qb3
  - 0.00: d5 exd5 Qxd5 cxd4 Bb4+ Nc3 Nc6 Nf3 Bg4 Be2
  - 0.00: Nf6 e5 Qe7 Nf3 d6 cxd4 dxe5 dxe5 Bg4 Nc3
  - 0.00: Ne7 Bd3 d5 cxd4 Nbc6 Ne2 dxe4 Bxe4 Bf5 Bf3
- Fascia: 135418 partite; vince il Bianco 52.9%, patta 4.7%, vince il Nero 42.4%
- Mosse più giocate: dxc3 69.4%, d5 9.3%, Nc6 6.3%, d6 3.7%, d3 3.5%
- La tua mossa: **dxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Gambetto Danese accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Questa mossa porta alla posizione chiamata «Gambetto Danese accettato» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d8e7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d4c3]] compare nel 73,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 77,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:8]], che prende il pedone in c3 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d4c3"} [2] {"openingId":"12dff39c2a","pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d4c3"} [5] {"a":"d4c3","b":"d8e7","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":73.79214881174568,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [7] {"level":3,"percent":77.37384196414666,"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 24: 1. e4 e5 2. d4 exd4 3. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Bc5 Bc4 d6 Nxd4 Qf6 Nf3 Nc6 Nc3 Qg6 O-O
  - 0.00: Bb4+ Nbd2 c5 Bc4 d6 O-O Nf6 Nb3 Nc6 Bg5
  - +0.07: Nc6 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 d5 exd5
  - +0.25: d5 Qxd4 Nc6 Bb5 dxe4 Qxd8+ Kxd8 Bxc6 bxc6 Ng5
  - +0.28: c5 Bc4 Nc6 O-O Be7 c3 Nf6 e5 Ng4 cxd4
- Fascia: 64888 partite; vince il Bianco 52.4%, patta 4.7%, vince il Nero 42.9%
- Mosse più giocate: Nc6 47.7%, c5 19.9%, d6 7.7%, d5 6.5%, Bc5 6.3%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): L'alfiere esce in c5 e da lì difende il pedone in d4, che la donna in d1 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in c5 e da lì difende il pedone in d4, che la donna in d1 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f8c5]] si vede nel 6,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f3d4]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 54,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f1c4]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"difende","params":{"attaccante":"d1","casa":"d4","chi":"q","con":"b","da":"c5","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"pos":"rnbqk1nr/pppp1ppp/8/2b5/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8c5"} [5] {"a":"f8c5","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":6.264640611515226,"pos":"rnbqkbnr/pppp1ppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"f8c5"} [7] {"level":4,"percent":54.18793722820949,"pos":"rnbqk1nr/pppp1ppp/8/2b5/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"rnbqk1nr/pppp1ppp/8/2b5/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [9] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk1nr/pppp1ppp/8/2b5/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 25: 1. e4 e5 2. d4 exd4 3. Qxd4

- FEN: `rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.08: Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5 exd5 Nxd5 Nxd5
  - -0.05: Nf6 Bd2 Be7 Nc3 Nc6 Qe3 d5 exd5 Nxd5 Nxd5
  - +0.35: a6 Nc3 Nc6 Qe3 Nf6 Bd2 Be7 O-O-O O-O Qg3
- Fascia: 63392 partite; vince il Bianco 50.5%, patta 4.5%, vince il Nero 45.0%
- Mosse più giocate: Nc6 87.1%, d6 4.8%, Nf6 2.9%, c5 2.3%, Qf6 1.4%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Il cavallo in c6 attacca la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Il Nero sviluppa il cavallo in c6, da dove controlla la casa e5 al centro [[f:3]][[f:4]]. Questa mossa porta alla posizione chiamata «Center Game: Normal Variation» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:7]][[f:8]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'85,3% delle partite [[f:9]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:d4d1]]: la trovi nel 38,3% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [5] {"openingId":"a24a4be68d","pos":"r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","type":"nome"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"} [8] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [9] {"level":3,"percent":85.30611024751883,"pos":"rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"level":3,"percent":38.29595532167761,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"d4d1"}

## Posizione 26: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.10: d3 Bc5 O-O O-O Nc3 h6 h3 d6 Na4 Bb6
  - 0.00: d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6
  - 0.00: Qe2 Bc5 d3 O-O O-O Na5 Nxe5 d5 exd5 Re8
  - 0.00: Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5
  - 0.00: Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O O-O
- Fascia: 539667 partite; vince il Bianco 48.2%, patta 5.0%, vince il Nero 46.7%
- Mosse più giocate: d3 38.4%, Ng5 26.3%, Nc3 11.7%, O-O 11.1%, d4 9.9%
- Avversario: **d3** (38.4%, 207066 partite, solida)
  - Base (mossa): Il Bianco, con il pedone in d3, difende il pedone in e4 attaccato dal cavallo in f6 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 [[f:2]].
  - Approfondita: Una mossa tranquilla e utile: il pedone in e4 era attaccato dal cavallo in f6, e ora è difeso [[f:1]]. La casa d2 si libera, con più spazio per l'alfiere in c1 [[f:2]]. La tua risposta è [[l:Q:f8c5]], che porta fuori l'alfiere [[f:4]]. La posizione ha un nome lungo, «Italian Game: Two Knights Defense, Modern Bishop's Opening» [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"ce9e077303","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}
- Avversario: **Ng5** (26.3%, 141689 partite, solida)
  - Base (mossa): Il cavallo in g5 punta il pedone in f7: se lo prende, il re non può riprendere [[f:1]]. Niente panico: la risposta è [[l:Q:d7d5]], che colpisce l'alfiere in c4 [[f:2]].
  - Approfondita: Il Bianco punta f7, il pedone protetto dal solo re, che qui non riuscirebbe a riprendere [[f:1]]. Lo stesso cavallo dà anche un difensore al pedone in e4 [[f:3]]. La tua mossa è [[l:Q:d7d5]]: il pedone attacca l'alfiere in c4 e sfida il pedone in e4 [[f:2]][[f:4]]. Attento a [[l:Q:f8c5]]: sembra una mossa di sviluppo, ma è un errore [[f:5]][[f:6]]. In quel caso una possibile continuazione è [[l:r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -:c4f7]], con l'alfiere che prende in f7 dando scacco, e poi [[l:r1bqk2r/pppp1Bpp/2n2n2/2b1p1N1/4P3/8/PPPP1PPP/RNBQK2R b KQkq -:e8e7]] [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [2] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"g5","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [4] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"minCp":87,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f8c5"} [6] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [7] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4f7"} [8] {"kind":"scacco","params":{"da":"f7","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4f7"}
- Avversario: **Nc3** (11.7%, 63256 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Italian Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:d2d3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:b1c3]] compare nel 21,7% delle partite tra giocatori da 1000 a 1399 [[f:8]]. Aspettati soprattutto [[l:Q:f8c5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 44,9% delle partite [[f:9]]. L'analisi risponde con [[l:Q:f6e4]] [[f:10]], che prende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"701e255f87","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [7] {"a":"d2d3","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":44.881786176247914,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [11] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"}
- Avversario: **d4** (9.9%, 53192 partite, solida)
  - Base (mossa): Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Il pedone in d4 controlla la casa c5: se l'alfiere in f8 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Two Knights Defense, Open Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:d2d3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 7,4% delle partite tra giocatori da 1400 a 1799 [[f:8]]. Aspettati [[l:Q:e5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 61,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"dad6c56a98","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [7] {"a":"d2d3","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":7.364645284652951,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":61.77821372629529,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 27: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.19: O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O
  - +0.17: d3 Bc5 c3 O-O O-O d6 Nbd2 a6 Bxc6 bxc6
  - +0.12: Nc3 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+
  - 0.00: Qe2 Bc5 O-O O-O Bxc6 dxc6 a4 Re8 Na3 Nh5
- Fascia: 139353 partite; vince il Bianco 50.1%, patta 6.2%, vince il Nero 43.6%
- Mosse più giocate: O-O 53.2%, d3 25.7%, Bxc6 9.0%, Nc3 8.5%, d4 1.3%
- Avversario: **O-O** (53.2%, 74129 partite, solida)
  - Base (mossa): Il Bianco arrocca corto e per ora lascia il pedone in e4 dove sta [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Re in g1 e torre in f1 [[f:1]]. Il pedone in e4 per ora resta dov'è [[f:1]]. L'analisi la mette al primo posto [[f:3]]. L'alternativa [[l:P:d2d3]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:f6e4]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"}
- Avversario: **d3** (25.7%, 35871 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Ruy Lopez: Berlin Defense, Anti-Berlin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e1g1]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d2d3]] si vede nel 21,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8c5]], compare nel 36,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"d6a85572ce","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [6] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":21.913978264475634,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [8] {"level":3,"percent":36.12456240927997,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}
- Avversario: **Bxc6** (9.0%, 12595 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:e1g1]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b5c6]] compare nel 33,3% delle partite [[f:6]]. Aspettati [[l:Q:d7c6]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 65,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"b5c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.31458014586321,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"level":2,"percent":65.88825165699372,"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"}
- Avversario: **Nc3** (8.5%, 11858 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:e1g1]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:b1c3]] si vede nel 16,4% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 27,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:c6d4]] [[f:10]], che occupa la casa d4 al centro [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"ac3247a876","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [7] {"a":"e1g1","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":16.409999839471755,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":3,"percent":27.226974383907137,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"c6d4"} [11] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"c6d4"}

## Posizione 28: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O
  - -0.06: Bc4 Bb4+ c3 dxc3 O-O Nf6 e5 d5 exf6 dxc4
  - -0.25: c3 dxc3 Nxc3 Bb4 Bd3 d6 O-O Bxc3 bxc3 Nf6
  - -0.31: Nbd2 Be7 Nb3 Nf6 Bd3 d5 e5 Ne4 O-O Bg4
- Fascia: 679662 partite; vince il Bianco 51.3%, patta 5.6%, vince il Nero 43.1%
- Mosse più giocate: Nxd4 52.3%, Bc4 34.5%, c3 9.1%, Ng5 3.5%, Bb5 0.2%
- Avversario: **Nxd4** (52.3%, 355335 partite, solida)
  - Base (mossa): Il tuo cavallo prende il pedone in d4 e il materiale torna uguale [[f:1]]. Attenzione: il Nero può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Ecco il cavallo al centro, al posto del pedone nero [[f:1]]. Lasciando f3, apre la strada alla donna in d1 [[f:2]]. L'alternativa [[l:P:f1c4]] resta poco indietro [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:g8f6]], che attacca il pedone in e4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [4] {"a":"f3d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Bc4** (34.5%, 234467 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in c4 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Questa mossa porta alla posizione chiamata «Gambetto Scozzese» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:f3d4]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:f1c4]] si vede nel 25,8% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:h7h6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 23,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"8fa186854d","pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [7] {"a":"f3d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":25.818174926971633,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [9] {"level":3,"percent":23.792990059617786,"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"}
- Avversario: **c3** (9.1%, 61980 partite, solida)
  - Base (mossa): Il pedone in c3 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in c3 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Il pedone in c3 controlla la casa b4: se il cavallo in c6 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Göring Gambit» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:f3d4]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:c2c3]] si vede nel 9,1% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d4c3]], compare nel 65,7% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"openingId":"f970d268bd","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [7] {"a":"f3d4","b":"c2c3","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":9.119238680402907,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c3"} [9] {"level":4,"percent":65.72059583666181,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [10] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d4c3"}

## Posizione 29: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 240409 partite; vince il Bianco 47.8%, patta 6.3%, vince il Nero 45.9%
- Mosse più giocate: Bc4 30.7%, d4 26.4%, Bb5 23.6%, d3 5.4%, a3 4.1%
- Avversario: **Bc4** (30.7%, 73920 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Italian Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:d2d4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:f1c4]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 51,3% delle partite [[f:8]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:f8c5]]: la trovi nel 53,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"701e255f87","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"f1c4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":1,"percent":51.29349729907637,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"level":1,"percent":53.811411981690604,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"}
- Avversario: **d4** (26.4%, 63458 partite, solida)
  - Base (mossa): È il momento di aprire il centro: il pedone in d4 sfida quello in e5 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]].
  - Approfondita: Il pedone in d4 sfida quello in e5: si discute il centro, e a voce alta [[f:1]]. La risposta più frequente è [[l:Q:e5d4]], con il pedone nero che elimina il tuo e punta il cavallo in c3 [[f:3]][[f:4]][[f:5]]. Se il Nero gioca [[l:Q:e5d4]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -:f3d4]] [[f:6]]. Il cavallo riprende e il materiale torna uguale [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"level":2,"percent":60.79108488178987,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [4] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [5] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [6] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"}
- Avversario: **Bb5** (23.6%, 56657 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Spanish Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:d2d4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f1b5]] compare nel 23,6% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 33,8% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"openingId":"ac3247a876","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1b5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":23.566921371496075,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"level":4,"percent":33.76785506909766,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"}

## Posizione 30: 1. e4 e5 2. Nf3 Nc6 3. c3 d5

- FEN: `r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.03: Qa4 Bd7 exd5 Nd4 Qd1 Nxf3+ Qxf3 Nf6 Be2 Bd6
  - -0.04: d3 Nf6 Nbd2 Bd6 Be2 h6 O-O O-O exd5 Nxd5
  - -0.09: exd5 Qxd5 d4 Nf6 Be2 e4 Nfd2 e3 Nf3 exf2+
  - -0.31: d4 dxe4 Nxe5 Nxe5 dxe5 Qxd1+ Kxd1 Bf5 Be3 Ne7
  - -1.30: Qe2 dxe4 Qxe4 Nf6 Qa4 Bc5 Be2 e4 Ne5 Qd5
- Fascia: 20107 partite; vince il Bianco 41.2%, patta 5.4%, vince il Nero 53.4%
- Mosse più giocate: exd5 50.7%, Qa4 26.1%, Bb5 9.1%, d4 5.2%, Bd3 3.6%
- Avversario: **exd5** (50.7%, 10193 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:d1a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e4d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 50,7% delle partite [[f:5]]. Aspettati [[l:Q:d8d5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 99,2% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [4] {"a":"d1a4","b":"e4d5","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":50.69378823295369,"pos":"r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":4,"percent":99.16568511974873,"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [7] {"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d5"}

## Posizione 31: 1. e4 e5 2. Bc4 Nf6 3. d3 c6

- FEN: `rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.11: Bb3 a5 a4 d5 Nf3 Bb4+ c3 Bd6 O-O O-O
  - +0.06: Nf3 d5 Bb3 a5 a4 Bb4+ c3 Bd6 O-O O-O
  - -0.04: Ne2 d5 exd5 cxd5 Bb3 a5 a4 Bc5 Be3 Bxe3
- Fascia: 14925 partite; vince il Bianco 42.1%, patta 4.4%, vince il Nero 53.5%
- Mosse più giocate: Nf3 23.6%, Nc3 17.7%, Bg5 15.7%, a3 10.3%, h3 6.2%
- Avversario: **Nf3** (23.6%, 3521 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f3 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f3 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:c4b3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 23,6% delle partite [[f:8]]. Aspettati [[l:Q:d7d5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 70,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"c4b3"} [7] {"a":"c4b3","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":23.591289782244555,"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"level":4,"percent":70.29390332766577,"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 32: 1. e4 e5 2. Bc4 Nf6 3. Nc3 Bc5

- FEN: `rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Nf3 d6 d3 c6 a4 O-O h3 Re8 Ng5 Rf8
  - 0.00: d3 c6 Nf3 d6 h3 O-O a4 Re8 Ng5 Rf8
  - 0.00: a4 O-O Nf3 d6 d3 c6 h3 Re8 Ng5 Rf8
  - 0.00: h3 d6 d3 c6 Nf3 O-O a4 Re8 Ng5 Rf8
  - 0.00: Nge2 d6 O-O O-O d4 exd4 Nxd4 Re8 Bg5 Nbd7
- Fascia: 36831 partite; vince il Bianco 50.0%, patta 5.2%, vince il Nero 44.8%
- Mosse più giocate: d3 48.8%, Nf3 26.3%, h3 11.1%, f4 5.4%, Nge2 3.5%
- Avversario: **d3** (48.8%, 17964 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in d3 [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Bishop's Opening: Vienna Hybrid, Spielmann Attack» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:g1f3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d2d3]] compare nel 48,8% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 25,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"d0189348bd","pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d2d3","distacco":"minimo","pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":48.77413048790421,"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [8] {"level":4,"percent":25.275739332952497,"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 33: 1. e4 e5 2. Bc4 Nf6 3. Nf3 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/4p3/2B1n3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.40: Nxe5 d5 Be2 Bd6 Nf3 O-O d3 Nf6 O-O Re8
  - -0.48: d3 Nc5 Nxe5 d5 Bb3 Nxb3 axb3 Bd6 d4 Bxe5
  - -0.52: Nc3 Nxc3 dxc3 f6 O-O Nc6 b4 d6 a4 Qe7
- Fascia: 34911 partite; vince il Bianco 42.5%, patta 4.6%, vince il Nero 52.8%
- Mosse più giocate: Nxe5 31.6%, O-O 19.9%, Qe2 14.9%, Nc3 11.5%, d3 9.3%
- Fine della linea: copertura

## Posizione 34: 1. e4 e5 2. Bc4 Nf6 3. d4 exd4

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.25: Nf3 Bb4+ c3 dxc3 bxc3 Bc5 O-O d5 exd5 O-O
  - -0.61: Qxd4 Nc6 Qe3 Bb4+ c3 Ba5 Qe2 O-O Bg5 Nd4
  - -0.76: e5 d5 Bb3 Ne4 Ne2 Bc5 O-O Bg4 Qe1 c6
  - -0.98: Nd2 Bb4 Nf3 Nxe4 O-O Nf6 Re1+ Be7 Nb3 d5
  - -1.02: Bg5 Nc6 Nf3 Be7 O-O Nxe4 Bxe7 Nxe7 Re1 Nf6
- Fascia: 18826 partite; vince il Bianco 48.7%, patta 4.9%, vince il Nero 46.4%
- Mosse più giocate: Nf3 57.3%, e5 34.5%, Qxd4 4.9%, c3 1.5%, Bg5 1.3%
- Fine della linea: copertura

## Posizione 35: 1. e4 e5 2. Nc3 Nf6 3. f4 d5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - -0.13: fxe5 Nxe4 Qf3 f5 d3 Nxc3 bxc3 d4 Be2 dxc3
  - -0.34: Nf3 exf4 exd5 Nxd5 Bb5+ c6 Qe2+ Be6 Nxd5 Qxd5
  - -0.42: exd5 Nxd5 Nf3 exf4 Bb5+ c6 Qe2+ Be6 Nxd5 Qxd5
  - -0.52: d3 exf4 Nf3 Nc6 Bxf4 Bb4 exd5 Nxd5 Bd2 O-O
  - -0.78: Qf3 Nc6 Bb5 Bd7 Nge2 dxe4 Nxe4 Qe7 fxe5 Qxe5
- Fascia: 28197 partite; vince il Bianco 45.8%, patta 5.3%, vince il Nero 48.8%
- Mosse più giocate: fxe5 86.7%, exd5 9.2%, Nf3 1.7%, d3 1.2%, Qf3 0.3%
- Avversario: **fxe5** (86.7%, 24443 partite, solida)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f4e5]] compare nell'82,5% delle partite [[f:6]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 92,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"f4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"f4e5"} [3] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"f4e5"} [5] {"a":"f4e5","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":82.49111470113085,"pos":"rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f4e5"} [7] {"level":3,"percent":92.8868161153786,"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6e4"}

## Posizione 36: 1. e4 e5 2. Nc3 Nf6 3. Nf3 Nc6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 240409 partite; vince il Bianco 47.8%, patta 6.3%, vince il Nero 45.9%
- Mosse più giocate: Bc4 30.7%, d4 26.4%, Bb5 23.6%, d3 5.4%, a3 4.1%
- Fine della linea: copertura

## Posizione 37: 1. e4 e5 2. Nc3 Nf6 3. Bc4 Bc5

- FEN: `rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Nf3 d6 d3 c6 a4 O-O h3 Re8 Ng5 Rf8
  - 0.00: d3 c6 Nf3 d6 h3 O-O a4 Re8 Ng5 Rf8
  - 0.00: a4 O-O Nf3 d6 d3 c6 h3 Re8 Ng5 Rf8
  - 0.00: h3 d6 d3 c6 Nf3 O-O a4 Re8 Ng5 Rf8
  - 0.00: Nge2 d6 O-O O-O d4 exd4 Nxd4 Re8 Bg5 Nbd7
- Fascia: 36831 partite; vince il Bianco 50.0%, patta 5.2%, vince il Nero 44.8%
- Mosse più giocate: d3 48.8%, Nf3 26.3%, h3 11.1%, f4 5.4%, Nge2 3.5%
- Fine della linea: copertura

## Posizione 38: 1. e4 e5 2. d4 exd4 3. c3 dxc3

- FEN: `rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.21: Nxc3 Bc5 Bc4 d6 Nf3 Nf6 Bg5 O-O O-O Nbd7
  - -0.34: Bc4 cxb2 Bxb2 Nf6 e5 Bb4+ Bc3 Qe7 Qe2 Ng8
  - -0.62: Nf3 cxb2 Bxb2 Nf6 Nc3 d6 Bc4 Be7 e5 dxe5
  - -0.91: Qb3 cxb2 Bxb2 Nf6 Nc3 Bc5 e5 Ng4 Ne4 Qe7
  - -1.46: Bd3 cxb2 Bxb2 d6 Nf3 Nf6 O-O Nbd7 Qc2 Be7
- Fascia: 94044 partite; vince il Bianco 55.0%, patta 4.3%, vince il Nero 40.7%
- Mosse più giocate: Bc4 79.3%, Nxc3 18.1%, Nf3 2.0%, Bd3 0.2%, Qb3 0.2%
- Avversario: **Bc4** (79.3%, 74588 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 79,3% delle partite [[f:6]]. Aspettati [[l:Q:c3b2]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 39,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1c4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":79.31181149249288,"pos":"rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"level":4,"percent":39.93804728252853,"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c3b2"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c3b2"}

## Posizione 39: 1. e4 e5 2. d4 exd4 3. Nf3 Bc5

- FEN: `rnbqk1nr/pppp1ppp/8/2b5/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bc4 d6 Nxd4 Qf6 Nf3 Be6 Be2 h6 Nc3 Nd7
  - -0.07: Bg5 f6 Bf4 Nc6 c3 dxc3 Nxc3 d6 Bc4 Bg4
  - -0.07: Nxd4 Nf6 Nc3 O-O Be2 Re8 Bg5 Nc6 Nxc6 bxc6
  - -0.17: c3 dxc3 Bc4 cxb2 Bxb2 Nf6 e5 d5 exf6 dxc4
  - -0.21: Nbd2 d6 Nb3 Bb4+ Bd2 Bxd2+ Qxd2 c5 e5 Nc6
- Fascia: 10578 partite; vince il Bianco 51.7%, patta 4.0%, vince il Nero 44.3%
- Mosse più giocate: Nxd4 54.2%, Bc4 31.3%, c3 8.7%, Ng5 2.7%, Bd3 2.0%
- Fine della linea: copertura

## Posizione 40: 1. e4 e5 2. d4 exd4 3. Qxd4 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.01: Qe3 Nf6 Bd2 Be7 Nc3 d5 Nxd5 Nxd5 exd5 Qxd5
  - -0.07: Qd3 d5 Qxd5 Qxd5 exd5 Nb4 Bb5+ Bd7 Bxd7+ Kxd7
  - -0.21: Qc4 Nf6 Nc3 Bb4 Ne2 O-O Bg5 h6 Bxf6 Qxf6
  - -0.28: Qa4 Bc5 Nf3 d6 Nc3 Ne7 Qc4 O-O Be2 Bg4
  - -0.34: Qd2 Nf6 Nc3 Bb4 f3 d5 a3 Bxc3 Qxc3 O-O
- Fascia: 55229 partite; vince il Bianco 50.4%, patta 4.5%, vince il Nero 45.2%
- Mosse più giocate: Qe3 56.7%, Qd1 23.6%, Qa4 11.5%, Qc4 3.1%, Qd3 2.8%
- Fine della linea: copertura

## Posizione 41: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.09: Bc5 c3 d6 h3 O-O O-O a5 Re1 h6 Bb5
  - +0.17: a6 O-O Bc5 a4 O-O c3 d6 h3 Ba7 Re1
  - +0.24: h6 c3 Be7 O-O d6 a4 O-O Re1 Be6 Bxe6
  - +0.27: Be7 O-O d6 c3 h6 a4 O-O Re1 Be6 Bxe6
  - +0.36: d5 exd5 Nxd5 O-O Be7 Re1 f6 c3 Bg4 h3
- Fascia: 213162 partite; vince il Bianco 48.6%, patta 5.5%, vince il Nero 45.9%
- Mosse più giocate: Bc5 53.3%, Be7 17.0%, h6 15.6%, d5 7.5%, d6 4.0%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): Il tuo alfiere esce in c5 e da lì controlla la casa d4 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Alfiere in c5, a guardare dritto verso il centro [[f:1]][[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. Il nome della posizione è «Italian Game: Giuoco Pianissimo, Normal» [[f:4]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"75fe97079a","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 42: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3
  - +1.06: Bc5 Bxf7+ Ke7 Bc4 Rf8 Nc3 h6 Nf3 d6 O-O
  - +2.36: Qe7 Bxf7+ Kd8 Bb3 Ke8 Nf7 Rg8 Nc3 Nd4 Ng5
- Fascia: 141666 partite; vince il Bianco 48.3%, patta 4.3%, vince il Nero 47.4%
- Mosse più giocate: d5 82.9%, Bc5 10.5%, Nxe4 5.6%, Qe7 0.2%, Na5 0.2%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca l'alfiere in c4 e sfida il pedone in e4: due problemi in una mossa per il Bianco [[f:1]][[f:2]]. È la scelta migliore contro il cavallo in g5 [[f:3]].
  - Approfondita: Ecco l'antidoto: il pedone attacca l'alfiere in c4, che vale più del pedone, e insieme sfida il pedone in e4 [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. La risposta che arriva quasi sempre è [[l:Q:e4d5]] [[f:5]][[f:6]]. Se il Bianco gioca [[l:Q:e4d5]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -:c6a5]], con il cavallo che va sull'alfiere [[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"level":2,"percent":94.18180908982941,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [7] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"}

## Posizione 43: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O Bg4 Bxc6+
  - +0.05: Bc5 d3 a6 O-O d6 a3 Nd4 h3 O-O Nxd4
  - +0.22: Be7 O-O O-O d3 d6 a4 Na5 Ba2 c5 Bd2
- Fascia: 148171 partite; vince il Bianco 44.1%, patta 5.6%, vince il Nero 50.3%
- Mosse più giocate: Bc5 37.8%, Nxe4 32.4%, Be7 9.6%, Bb4 8.6%, h6 5.7%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:f6e4]] si vede nel 4,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:c3e4]], compare nell'87,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":4.812697262492445,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"}

## Posizione 44: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: exd4 e5 Ne4 Qe2 Nc5 c3 d3 Qe3 Be7 b4
  - +0.39: d6 d5 Nb8 Nc3 Be7 b3 O-O a4 Nbd7 Ba3
  - +0.55: Nxe4 dxe5 d6 Bxf7+ Kxf7 Qd5+ Be6 Qxe4 h6 Nc3
- Fascia: 55286 partite; vince il Bianco 51.2%, patta 4.9%, vince il Nero 43.9%
- Mosse più giocate: exd4 70.3%, Nxe4 10.9%, d6 8.0%, d5 3.3%, Nxd4 3.0%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, Dubois Réti Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, Dubois Réti Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e5d4]] compare nel 61,8% delle partite [[f:6]]. Aspettati [[l:Q:e4e5]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 50,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"openingId":"b43988e612","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"d7d6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":61.77821372629529,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":3,"percent":50.24326398975033,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 45: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4
  - +0.38: Bc5 Nxe5 Nxe4 Qe2 Nxe5 d4 Be7 dxe5 a6 Bd3
  - +0.42: Be7 Re1 d6 c3 a6 Bxc6+ bxc6 d4 exd4 cxd4
- Fascia: 74083 partite; vince il Bianco 52.1%, patta 6.7%, vince il Nero 41.2%
- Mosse più giocate: Nxe4 36.0%, d6 26.3%, Bc5 22.1%, a6 6.9%, Be7 4.2%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il cavallo nero prende il pedone in e4 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f6 prende il pedone in e4 [[f:1]]. Lasciando f6, apre anche la linea della donna in d8 [[f:3]]. È la prima scelta dell'analisi; [[l:P:f8c5]] resta poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:2]]. Per il Bianco una possibile continuazione è [[l:Q:f1e1]], con la torre sulla colonna del cavallo [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 46: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.07: Bc5 c3 O-O O-O d5 exd5 Qxd5 Bc4 Qd8 Bg5
  - +0.15: d6 O-O Be7 c3 a6 Ba4 O-O Re1 b5 Bc2
  - +0.20: Bd6 Nbd2 a6 Bxc6 dxc6 Nc4 Qe7 O-O O-O Re1
  - +0.33: Ne7 d4 Nxe4 dxe5 c6 Bd3 Nc5 O-O d5 exd6
  - +0.43: Qe7 O-O g6 Nc3 a6 Ba4 Bg7 Bg5 Qd6 d4
- Fascia: 35876 partite; vince il Bianco 48.8%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: Bc5 44.6%, d6 31.2%, a6 7.4%, Ne7 4.1%, h6 3.6%
- La tua mossa: **Bc5** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da c5 controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da c5 controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f8c5]] compare nel 36,1% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 31,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:9]], che controlla la casa d4 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"d7d6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":36.12456240927997,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"level":3,"percent":31.846208572953106,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [10] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"}

## Posizione 47: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Bxc6

- FEN: `r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.13: dxc6 Qe2 Nd7 Nc3 Bd6 d4 O-O O-O Re8 Bg5
  - +0.21: bxc6 O-O d5 Nxe5 dxe4 d4 c5 dxc5 Ba6 Qxd8+
  - +3.75: Be7 Ba4 Nxe4 Nxe5 O-O O-O d6 Nf3 d5 d3
  - +3.89: Bd6 Ba4 Nxe4 d4 exd4 Qxd4 O-O O-O Nc5 Nc3
- Fascia: 12592 partite; vince il Bianco 45.0%, patta 6.3%, vince il Nero 48.8%
- Mosse più giocate: dxc6 86.8%, bxc6 13.0%, Nxe4 0.1%, Bc5 0.1%, a6 0.0%
- La tua mossa: **dxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:b7c6]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d7c6]] compare nel 65,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f3e5]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 47,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d3]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [4] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":65.88825165699372,"pos":"r1bqkb1r/pppp1ppp/2B2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"level":2,"percent":47.329078737780186,"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 48: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Nc3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.02: Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5 Qe2+
  - +0.04: Bb4 O-O O-O Bxc6 dxc6 Nxe5 Re8 Nd3 Bxc3 dxc3
  - +0.09: Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Neg4 h3
  - +0.12: Bd6 d3 O-O O-O h6 Bc4 Re8 a3 Bf8 Be3
  - +0.35: h6 d4 Bb4 Nxe5 Nxe4 Qd3 Nf6 O-O O-O Ne2
- Fascia: 68888 partite; vince il Bianco 49.4%, patta 6.6%, vince il Nero 44.0%
- Mosse più giocate: d6 33.8%, Bc5 22.6%, Nd4 15.4%, Bb4 13.1%, a6 9.5%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation, Rubinstein Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation, Rubinstein Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c6d4]] si gioca nel 9,3% dei casi [[f:6]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 39,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"openingId":"f7cd5ca90a","pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"c6d4"} [5] {"a":"c6d4","b":"f8b4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":9.303685921784314,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"c6d4"} [7] {"level":3,"percent":39.268699865629706,"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 49: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.06: Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.17: Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.17: Qf6 c3 Bc5 Be3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.36: Bb4+ c3 Bc5 Be3 Bb6 Nf5 Bxe3 Nxe3 d6 Bd3
  - +0.51: Be7 Nc3 Nf6 Bf4 d6 Qd2 Nxd4 Qxd4 a6 O-O-O
- Fascia: 355641 partite; vince il Bianco 50.6%, patta 6.3%, vince il Nero 43.1%
- Mosse più giocate: Bc5 30.9%, Nxd4 26.4%, Nf6 16.4%, Qf6 6.9%, d6 6.8%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Scotch Game: Schmidt Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8c5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 14,1% delle partite tra giocatori da 1000 a 1399 [[f:8]]. Aspettati soprattutto [[l:Q:d4c6]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 55,8% delle partite [[f:9]]. L'analisi risponde con [[l:Q:b1c3]] [[f:10]], che difende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"f2ef9c76fc","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8c5","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":14.12887103022385,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":55.830388692579504,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [11] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 50: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - -0.09: Bb4+ c3 dxc3 bxc3 Ba5 O-O Bb6 a4 d6 Nbd2
  - 0.00: Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O
  - 0.00: Bc5 Ng5 Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ g6 Qxc5
  - +0.32: d6 Nxd4 Nf6 O-O Be7 Nxc6 bxc6 Nc3 O-O b3
  - +0.34: Be7 Nxd4 Nf6 Nc3 d6 O-O O-O Nxc6 bxc6 b3
- Fascia: 240695 partite; vince il Bianco 52.2%, patta 5.1%, vince il Nero 42.7%
- Mosse più giocate: Nf6 25.8%, Bc5 17.3%, h6 15.2%, Bb4+ 12.6%, d6 12.4%
- La tua mossa: **Bb4+** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì dà scacco al re [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, London Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì dà scacco al re [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, London Defense» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f8b4]] compare nel 9,5% delle partite tra giocatori da 1400 a 1799 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c2c3]], compare nell'89,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"scacco","params":{"da":"b4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"4a7b1e9152","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":9.547832089849456,"pos":"r1bqkbnr/pppp1ppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":3,"percent":89.34503424657534,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"}

## Posizione 51: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. c3

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.19: dxc3 Nxc3 Bb4 Bc4 d6 Ng5 Nh6 O-O O-O Nd5
  - 0.00: Nf6 e5 Nd5 cxd4 Bb4+ Nbd2 d6 a3 Bxd2+ Bxd2
  - 0.00: d5 exd5 Qxd5 cxd4 Bb4+ Nc3 Bg4 Be2 Bxf3 Bxf3
  - +0.10: Nge7 Bc4 d5 exd5 Nxd5 O-O Nb6 Bb3 Be6 Bxe6
  - +0.44: a6 cxd4 d5 exd5 Nb4 Bc4 Bf5 Bb3 Nd3+ Kf1
- Fascia: 63843 partite; vince il Bianco 54.5%, patta 4.9%, vince il Nero 40.6%
- Mosse più giocate: dxc3 65.7%, d5 10.9%, d6 6.4%, Nf6 5.3%, d3 4.5%
- La tua mossa: **dxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:g8f6]], resta poco indietro [[f:3]][[f:4]]. [[l:P:d4c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 65,7% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:b1c3]], che compare nel 65,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f1c4]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d4c3"} [2] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d4c3"} [4] {"a":"d4c3","b":"g8f6","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":65.72059583666181,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [6] {"level":4,"percent":65.5265335066777,"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [8] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 52: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O Bg4 Bxc6+
  - +0.05: Bc5 d3 a6 O-O d6 a3 Nd4 h3 O-O Nxd4
  - +0.22: Be7 O-O O-O d3 d6 a4 Na5 Ba2 c5 Bd2
- Fascia: 148171 partite; vince il Bianco 44.1%, patta 5.6%, vince il Nero 50.3%
- Mosse più giocate: Bc5 37.8%, Nxe4 32.4%, Be7 9.6%, Bb4 8.6%, h6 5.7%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:f6e4]] si vede nel 4,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:c3e4]], compare nell'87,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":4.812697262492445,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"}

## Posizione 53: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.27: Bb4 Nxe5 Bxc3+ bxc3 Qe7 f3 Nxe5 dxe5 Qxe5 Qd4
  - +0.54: d6 Bb5 exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Qb8 O-O
  - +0.84: Bd6 dxe5 Nxe5 Nb5 Nxf3+ gxf3 Be7 Rg1 O-O Bh6
  - +0.93: d5 Nxe5 Nxe4 Qh5 Nxe5 Qxe5+ Be6 Nxe4 dxe4 Qxe4
- Fascia: 64554 partite; vince il Bianco 50.4%, patta 6.9%, vince il Nero 42.7%
- Mosse più giocate: exd4 81.6%, Bb4 7.1%, d6 6.7%, Nxd4 1.9%, d5 1.1%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 e il suo pedone attacca il cavallo in c3 [[f:1]][[f:2]]. Non preoccuparti: con [[l:Q:f3d4]] ti riprendi il pedone [[f:3]].
  - Approfondita: Il pedone nero si installa in d4 e da lì punta il cavallo in c3 [[f:1]][[f:2]]. La risposta che arriva quasi sempre è [[l:Q:f3d4]] [[f:4]]. Il cavallo si prende il pedone e il materiale torna uguale [[f:3]]. Dopo la tua [[l:Q:f3d4]], tieni d'occhio [[l:r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -:f8b4]], che inchioda il tuo cavallo in c3 al re [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [3] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [4] {"level":2,"percent":96.08165084354164,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [5] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 54: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bb5

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.02: Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5 Qe2+
  - +0.04: Bb4 O-O O-O Bxc6 dxc6 Nxe5 Re8 Nd3 Bxc3 dxc3
  - +0.09: Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Neg4 h3
  - +0.12: Bd6 d3 O-O O-O h6 Bc4 Re8 a3 Bf8 Be3
  - +0.35: h6 d4 Bb4 Nxe5 Nxe4 Qd3 Nf6 O-O O-O Ne2
- Fascia: 68888 partite; vince il Bianco 49.4%, patta 6.6%, vince il Nero 44.0%
- Mosse più giocate: d6 33.8%, Bc5 22.6%, Nd4 15.4%, Bb4 13.1%, a6 9.5%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation, Rubinstein Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero mette il cavallo in d4, nel cuore della scacchiera [[f:1]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Spanish Variation, Rubinstein Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c6d4]] si gioca nel 9,3% dei casi [[f:6]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 39,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"openingId":"f7cd5ca90a","pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"c6d4"} [5] {"a":"c6d4","b":"f8b4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":9.303685921784314,"pos":"r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"c6d4"} [7] {"level":3,"percent":39.268699865629706,"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 55: 1. e4 e5 2. Nf3 Nc6 3. c3 d5 4. exd5

- FEN: `r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.12: Qxd5 d4 Bf5 Be2 exd4 cxd4 Bxb1 Rxb1 Bb4+ Bd2
  - +2.03: Nce7 Bb5+ Bd7 Qb3 c6 dxc6 Nxc6 Bxc6 bxc6 Nxe5
  - +2.33: e4 dxc6 exf3 Qxf3 bxc6 Bb5 cxb5 Qxa8 Bd6 O-O
  - +2.39: Nb8 Bb5+ Bd7 Qe2 Nf6 Nxe5 Be7 d4 O-O Bxd7
- Fascia: 10188 partite; vince il Bianco 38.6%, patta 5.3%, vince il Nero 56.1%
- Mosse più giocate: Qxd5 99.2%, e4 0.6%, Nce7 0.1%, Qd7 0.0%, Qd6 0.0%
- La tua mossa: **Qxd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e5, che il cavallo in f3 attacca [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e5, che il cavallo in f3 attacca [[f:1]][[f:2]]. La donna in d5 tiene d'occhio le case d4 ed e4 al centro [[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c6e7]], che resta più indietro [[f:5]][[f:6]]. [[l:P:d8d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d2d4]], compare nel 30,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d5"} [2] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"q","da":"d5","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d5"} [3] {"kind":"controlla-centro","params":{"case":"d4 e4","da":"d5","pezzo":"q"},"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d5"} [4] {"pos":"r1b1kbnr/ppp2ppp/2n5/3qp3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d5"} [6] {"a":"d8d5","b":"c6e7","distacco":"sensibile","pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.16568511974873,"pos":"r1bqkbnr/ppp2ppp/2n5/3Pp3/8/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [8] {"level":4,"percent":30.37657709717808,"pos":"r1b1kbnr/ppp2ppp/2n5/3qp3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"pos":"r1b1kbnr/ppp2ppp/2n5/3qp3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 56: 1. e4 e5 2. Bc4 Nf6 3. d3 c6 4. Nf3

- FEN: `rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: d5 Bb3 a5 a4 Bb4+ c3 Bd6 O-O O-O Re1
  - +0.20: Be7 O-O Qc7 Re1 O-O Bb3 a5 c3 d6 h3
  - +0.29: Qc7 O-O Be7 Re1 O-O Bb3 d6 h3 b5 d4
- Fascia: 4117 partite; vince il Bianco 44.6%, patta 4.7%, vince il Nero 50.7%
- Mosse più giocate: d5 70.3%, d6 9.2%, Be7 6.6%, Bd6 3.7%, Qc7 3.2%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca l'alfiere in c4, che vale più del pedone, e sfida il pedone avversario in e4, al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5 attacca l'alfiere in c4, che vale più del pedone, e sfida il pedone avversario in e4, al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f8e7]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 70,3% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e4d5]]: la trovi nell'81% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c4b3]] [[f:9]], che mette al sicuro l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"f8e7","distacco":"piccolo","pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":70.29390332766577,"pos":"rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":81.04281767955801,"pos":"rnbqkb1r/pp3ppp/2p2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [9] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c4b3"} [10] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"d5","con":"p","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b3"}

## Posizione 57: 1. e4 e5 2. Bc4 Nf6 3. Nc3 Bc5 4. d3

- FEN: `rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.03: c6 Nf3 d6 a4 O-O h3 a5 Be3 Bxe3 fxe3
  - 0.00: a5 Nf3 d6 Ne2 O-O c3 Be6 Bxe6 fxe6 O-O
  - 0.00: O-O Nf3 d6 Na4 Bb4+ c3 d5 exd5 Be7 b4
- Fascia: 22757 partite; vince il Bianco 51.4%, patta 5.1%, vince il Nero 43.5%
- Mosse più giocate: d6 25.3%, h6 25.1%, O-O 21.7%, c6 11.9%, Nc6 11.4%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da c6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in c6 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a5]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c7c6]] compare nell'11,9% delle partite tra giocatori da 1800 a 2199 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c1g5]], che compare nel 23,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1f3]] [[f:9]], che attacca il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"pos":"rnbqk2r/pp1p1ppp/2p2n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"a7a5","distacco":"minimo","pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":11.908423781693545,"pos":"rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"c7c6"} [8] {"level":4,"percent":23.66248853561602,"pos":"rnbqk2r/pp1p1ppp/2p2n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqk2r/pp1p1ppp/2p2n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [10] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp1p1ppp/2p2n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 58: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - -0.17: Nxe4 Nf3 Bc5 d4 Bb4 Bd2 c5 Nxe4 dxe4 c3
  - +1.50: d4 exf6 dxc3 bxc3 Qxf6 Nf3 Qc6 Be2 Be7 O-O
  - +1.71: Bg4 Be2 Bxe2 Qxe2 d4 exf6 dxc3 bxc3 Qxf6 Nf3
- Fascia: 24438 partite; vince il Bianco 46.3%, patta 5.3%, vince il Nero 48.4%
- Mosse più giocate: Nxe4 98.0%, d4 1.0%, Ng4 0.8%, Bg4 0.1%, dxe4 0.1%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Così il cavallo si toglie dall'attacco del pedone in e5 e in e4 è al sicuro [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Così il cavallo si toglie dall'attacco del pedone in e5 e in e4 è al sicuro [[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d5d4]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f6e4]] compare nel 92,9% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d1f3]], compare nel 44% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6e4"} [6] {"a":"f6e4","b":"d5d4","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":92.8868161153786,"pos":"rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"level":3,"percent":44.042391487924334,"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1f3"} [9] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"d1f3"}

## Posizione 59: 1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4

- FEN: `rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - -0.51: cxb2 Bxb2 Nf6 e5 Bb4+ Bc3 Qe7 Qe2 Ng8 Nf3
  - -0.14: d6 Nf3 Nc6 O-O Nf6 Qb3 Qd7 Nxc3 Na5 Qb5
  - -0.13: Nc6 Nxc3 Nf6 Nf3 d6 Qb3 Qd7 O-O Na5 Qb4
  - -0.12: Nf6 Nxc3 Nc6 Nf3 d6 Qb3 Qd7 O-O Na5 Qb5
  - -0.02: Bb4 Nxc3 Bxc3+ bxc3 Nc6 Nf3 d6 Ng5 Ne5 Bb3
- Fascia: 74573 partite; vince il Bianco 55.1%, patta 4.3%, vince il Nero 40.6%
- Mosse più giocate: cxb2 39.9%, d6 14.9%, Nc6 14.3%, Nf6 6.7%, Bb4 4.3%
- La tua mossa: **cxb2** (regola: migliore)
  - Base (mossa): Il Nero prende in b2 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende in b2 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c3b2]] compare nel 39,9% delle partite [[f:5]]. Aspettati [[l:Q:c1b2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 99,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b2","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"c3b2"} [2] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"c3b2"} [4] {"a":"c3b2","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":39.93804728252853,"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c3b2"} [6] {"level":4,"percent":99.26791591107529,"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c1b2"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"c1b2"}

## Posizione 60: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: c3 O-O O-O d6 h3 h6 Nbd2 a5 Re1 Be6
  - +0.15: O-O d6 c3 O-O h3 a5 Re1 h6 Bb5 Ba7
  - +0.14: h3 a5 O-O d6 c3 h6 Nbd2 Ba7 Bb5 O-O
  - +0.14: Nc3 h6 O-O O-O a3 a6 Be3 d6 Bxc5 dxc5
- Fascia: 153179 partite; vince il Bianco 47.4%, patta 5.5%, vince il Nero 47.1%
- Mosse più giocate: c3 29.8%, O-O 27.3%, Nc3 11.6%, Bg5 11.1%, h3 7.8%
- Avversario: **c3** (29.8%, 45685 partite, solida)
  - Base (mossa): Il pedone in c3 controlla la casa d4 [[f:1]]. Così l'alfiere in c5 non ha più libera la casa b4 [[f:2]].
  - Approfondita: Il pedone in c3 controlla d4 [[f:1]]. Lasciando c2, apre la linea della donna in d1 [[f:3]]. Intanto toglie all'alfiere in c5 la casa b4 [[f:2]]. È la prima scelta dell'analisi, ma [[l:P:e1g1]] è quasi allo stesso livello [[f:4]][[f:5]]. Dopo la mossa la posizione resta in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}
- Avversario: **O-O** (27.3%, 41871 partite, solida)
  - Base (mossa): Il Bianco fa l'arrocco corto: il re si sistema in g1 e la torre in f1 [[f:1]]. La tua risposta è [[l:Q:e8g8]], lo stesso arrocco dall'altra parte [[f:2]][[f:3]].
  - Approfondita: Il re bianco si mette al riparo, con la torre in f1 accanto [[f:1]]. La tua mossa è [[l:Q:e8g8]]: arrocchi anche tu [[f:6]][[f:3]]. Così il tuo re lascia il centro, con la torre in f8 accanto [[f:3]]. La prima scelta dell'analisi per il Bianco era [[l:P:c2c3]], con una differenza minima [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"level":3,"percent":39.36696009193248,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [3] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}
- Avversario: **Nc3** (11.6%, 17816 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Italian Game: Giuoco Pianissimo, Italian Four Knights Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:c2c3]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:b1c3]] si vede nell'11,6% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 37,1% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"fefeecade7","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [7] {"a":"c2c3","b":"b1c3","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":11.6308371251934,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":4,"percent":37.13417247963836,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [10] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"h7h6"}
- Avversario: **Bg5** (11.1%, 16969 partite, solida)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:c2c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c1g5]] compare nel 16,5% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati soprattutto [[l:Q:h7h6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 44,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"c1g5","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":16.47067238592954,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c1g5"} [7] {"level":3,"percent":44.54847914995463,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [8] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"effetto","uci":"e8g8"}
- Avversario: **h3** (7.8%, 11992 partite, solida)
  - Base (mossa): Il pedone in h3 controlla la casa g4: se il cavallo in f6 si mette lì, può essere preso [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in h3 controlla la casa g4: se il cavallo in f6 si mette lì, può essere preso [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:c2c3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h2h3]] si gioca nel 7,8% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d7d6]], compare nel 39,1% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g4","chi":"f6","da":"h3","pezzo":"n"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"h2h3"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [4] {"a":"c2c3","b":"h2h3","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":7.828749371650161,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"h2h3"} [6] {"level":4,"percent":39.0827099209956,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 61: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nh3 Bc5
  - -1.53: Bb5 dxe4 Bxc6+ bxc6 Qe2 Bg4 Qa6 Qd7 Nc3 Nd5
  - -1.85: Bb3 Nxe4 Nxe4 dxe4 O-O Qd6 f3 exf3 Qxf3 f6
  - -2.02: Be2 dxe4 Nc3 Bf5 d3 exd3 cxd3 h6 Nge4 Qe7
  - -2.69: Bf1 dxe4 Nc3 Bg4 Be2 Bxe2 Qxe2 Nd4 Qd1 Nd5
- Fascia: 117409 partite; vince il Bianco 48.1%, patta 4.5%, vince il Nero 47.5%
- Mosse più giocate: exd5 99.4%, Nxf7 0.3%, Bxd5 0.1%, Bb3 0.1%, Bb5 0.1%
- Avversario: **exd5** (99.4%, 116757 partite, solida)
  - Base (mossa): Il Bianco prende in d5 e il suo pedone ora punta il cavallo in c6 [[f:1]][[f:2]]. La tua mossa è [[l:Q:c6a5]]: riprendere con il cavallo, con [[l:Q:f6d5]], è un errore [[f:3]][[f:4]][[f:5]].
  - Approfondita: Il pedone bianco si piazza in d5 e da lì disturba il cavallo in c6 [[f:1]][[f:2]]. La mossa [[l:Q:f6d5]] è un errore [[f:4]]. Il guaio si vede in [[l:r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -:g5f7]], con il cavallo bianco che prende il pedone in f7 [[f:6]]. La tua mossa è [[l:Q:c6a5]]: il cavallo si salva e attacca l'alfiere in c4 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6a5"} [4] {"minCp":63,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f6d5"} [5] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [6] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f7"} [7] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [8] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"}

## Posizione 62: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.21: Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O
  - -0.50: Qe2 Nxc3 bxc3 d6 d4 Be7 dxe5 O-O Bf4 Bg4
  - -0.71: O-O Nxc3 dxc3 f6 b4 Ne7 Re1 d6 a4 Bd7
  - -1.23: d4 Nxc3 bxc3 d5 Bb5 e4 Ne5 Bd7 Qh5 g6
  - -1.32: Nd5 Nd6 Bb3 e4 Ng1 a5 a3 Nd4 Ba2 c6
- Fascia: 48119 partite; vince il Bianco 36.9%, patta 5.2%, vince il Nero 58.0%
- Mosse più giocate: Nxe4 46.0%, Bxf7+ 45.2%, O-O 4.4%, d3 1.6%, Qe2 1.2%
- Avversario: **Nxe4** (46.0%, 22157 partite, solida)
  - Base (mossa): Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d1e2]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'87,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:d7d5]], compare nell'89,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"d1e2","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"}
- Avversario: **Bxf7+** (45.2%, 21741 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:c4f7]] è un errore [[f:1]]. L'alfiere in f7 è indifeso [[f:2]]. Dopo [[l:P:c4f7]] il vantaggio del Nero è chiaro [[f:5]].
  - Approfondita: La mossa [[l:P:c4f7]] è un errore [[f:1]]. L'alfiere in f7 è indifeso [[f:2]]. La risposta migliore è [[l:Q:e8f7]] [[f:3]], che prende l'alfiere in f7 senza che si possa riprendere [[f:4]]. Dopo [[l:P:c4f7]] il vantaggio del Nero è chiaro [[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c4f7]] si vede nel 45,2% delle partite [[f:6]].
  - Fatti: [1] {"minCp":94,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"perdita","uci":"c4f7"} [2] {"kind":"indifeso","params":{"casa":"f7"},"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"statico"} [3] {"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8f7"} [4] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"k","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8f7"} [5] {"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [6] {"level":4,"percent":45.18173694382676,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"frequenza","uci":"c4f7"}

## Posizione 63: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: e5 Ne4 Qe2 Nc5 O-O Ne6 c3 d5 exd6 Bxd6
  - -0.08: O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qd7 Nxe4 Be7
  - -0.34: Ng5 d5 exd5 Qe7+ Kf1 Ne5 Qxd4 Nxc4 Qxc4 h6
  - -0.65: Nxd4 Nxe4 Bxf7+ Kxf7 Qh5+ g6 Qd5+ Kg7 Nxc6 Qe8
  - -0.71: Qd3 Bb4+ c3 dxc3 Nxc3 Bxc3+ bxc3 O-O O-O d6
- Fascia: 103620 partite; vince il Bianco 47.2%, patta 5.3%, vince il Nero 47.4%
- Mosse più giocate: e5 53.8%, O-O 31.7%, Nxd4 5.6%, Ng5 4.9%, c3 2.4%
- Avversario: **e5** (53.8%, 55790 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, Advance Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Ora l'alfiere in f8 non ha più libera la casa d6, controllata dal pedone in e5 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Scotch Gambit, Advance Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 33,8% delle partite [[f:8]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 27,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4e5"} [3] {"kind":"controlla-casa","params":{"casa":"d6","chi":"f8","da":"e5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4e5"} [4] {"openingId":"a26a9b4f32","pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4e5"} [7] {"a":"e4e5","b":"e1g1","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":33.80960737408909,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"level":2,"percent":27.827657943720574,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6e4"}
- Avversario: **O-O** (31.7%, 32815 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Scotch Gambit» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Scotch Gambit» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:e4e5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:e1g1]] si vede nel 31,7% delle partite [[f:6]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 36,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"openingId":"395743ee94","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"nome"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"e1g1","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":31.668596795985334,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [7] {"level":4,"percent":36.84066101591561,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"}

## Posizione 64: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6
  - +0.14: d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 h3 Be7
  - -0.04: Qe2 Ng5 Nxg5 Qxg5 d4 Qe7 dxe5 Nd4 Qd1 Nxb5
  - -0.12: Qe1 Ng5 Nxg5 Qxg5 d4 Qf5 Bd3 Qe6 Nc3 Nxd4
  - -0.18: Bxc6 dxc6 Qe2 Ng5 Qxe5+ Ne6 Re1 Be7 Nc3 O-O
- Fascia: 26657 partite; vince il Bianco 44.3%, patta 9.1%, vince il Nero 46.6%
- Mosse più giocate: Re1 63.2%, d4 31.1%, Bxc6 4.0%, Qe2 0.7%, d3 0.4%
- Avversario: **Re1** (63.2%, 16853 partite, solida)
  - Base (mossa): La torre in e1 attacca il cavallo in e4, che non ha difensori [[f:1]]. La colonna e è semiaperta [[f:2]].
  - Approfondita: La torre in e1 punta il cavallo in e4 [[f:1]]. Nessun pezzo nero lo protegge [[f:1]]. Ha anche la colonna e semiaperta [[f:2]]. È la prima scelta dell'analisi, con [[l:P:d2d4]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e4d6]], con il cavallo che si mette in salvo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"r","da":"e1","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"kind":"colonna","params":{"casa":"e1","colonna":"e","tipo":"semiaperta"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [7] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"}
- Avversario: **d4** (31.1%, 8283 partite, solida)
  - Base (mossa): Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Il pedone in d4 controlla la casa c5: se il cavallo in e4 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:f1e1]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d2d4]] si gioca nel 31,1% dei casi [[f:7]]. Aspettati [[l:Q:e4d6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 71,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"e4","da":"d4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [6] {"a":"f1e1","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":31.072513786247512,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":71.61629434954008,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e4d6"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e4d6"}

## Posizione 65: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.08: c3 O-O O-O d5 exd5 Qxd5 Bc4 Qd8 Nbd2 h6
  - +0.07: Bxc6 dxc6 O-O Bg4 h3 Bh5 Be3 Nd7 Qe2 Bd6
  - 0.00: Ba4 O-O O-O d6 c3 Ne7 Bc2 Ng6 Nbd2 Bg4
  - 0.00: Nbd2 O-O Nb3 Bb6 Bxc6 bxc6 Nxe5 d5 O-O dxe4
  - 0.00: O-O Nd4 Bc4 d6 a4 a5 Be3 Bg4 Nbd2 Nxf3+
- Fascia: 16923 partite; vince il Bianco 45.0%, patta 5.2%, vince il Nero 49.7%
- Mosse più giocate: O-O 44.4%, c3 25.0%, Bxc6 12.2%, h3 6.0%, Bg5 5.8%
- Avversario: **O-O** (44.4%, 7507 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c2c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 44,4% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 49,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c6d4]] [[f:7]], che attacca l'alfiere in b5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [4] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":44.3597470897595,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":49.39641902292797,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c6d4"} [8] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c6d4"}
- Avversario: **c3** (25.0%, 4233 partite, solida)
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Ora l'alfiere in c5 non ha più libera la casa b4, controllata dal pedone in c3 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b5c6]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c2c3]] compare nel 25% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 38,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e8g8]] [[f:9]], che arrocca [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [6] {"a":"c2c3","b":"b5c6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":25.01329551497961,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":4,"percent":38.715540745228715,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e8g8"} [10] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 66: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Bxc6 dxc6

- FEN: `r1bqkb1r/ppp2ppp/2p2n2/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - -0.13: d3 Bd6 h3 h6 Be3 Qe7 Nbd2 a5 Nc4 b5
  - -0.13: Nc3 Bd6 h3 h6 d4 Bb4 Nxe5 Nxe4 O-O Nxc3
  - -0.15: Qe2 Be6 d3 Bd6 Ng5 Bg4 Nf3 Nd7 h3 Bh5
  - -0.21: h3 Nxe4 d3 Nd6 Nxe5 Be7 O-O O-O Re1 Re8
  - -0.25: O-O Nxe4 Re1 Nd6 Nxe5 Be7 d3 O-O a4 Re8
- Fascia: 10936 partite; vince il Bianco 44.2%, patta 6.3%, vince il Nero 49.5%
- Mosse più giocate: d3 38.8%, O-O 25.2%, Nxe5 15.1%, Nc3 13.7%, h3 4.9%
- Fine della linea: copertura

## Posizione 67: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. Nc3 Nd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.05: Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5 Qe2+ Qe6
  - 0.00: Bc4 Bc5 Nxe5 Qe7 Nf3 d5 Nxd5 Qxe4+ Ne3 Bg4
  - 0.00: O-O c6 Bd3 Nxf3+ Qxf3 d6 Be2 Be7 Qe3 Be6
  - 0.00: Bd3 Nxf3+ Qxf3 c6 O-O d6 Be2 Be7 Qe3 O-O
- Fascia: 10599 partite; vince il Bianco 41.8%, patta 6.9%, vince il Nero 51.3%
- Mosse più giocate: Nxd4 27.2%, Nxe5 19.4%, Bc4 19.4%, Ba4 11.1%, O-O 10.3%
- Fine della linea: copertura

## Posizione 68: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.10: Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5
  - +0.06: Nxc6 bxc6 Bd3 d5 Nc3 Bb4 exd5 O-O O-O cxd5
  - -0.18: Bb5 Nxe4 O-O Nxd4 Qxd4 Nc5 Re1+ Ne6 Nd2 Qg5
  - -0.23: Qd3 Bb4+ Bd2 Qe7 Nf5 Qxe4+ Qxe4+ Nxe4 Nxg7+ Kf8
  - -0.38: f3 Bc5 Nb3 Bb6 Nc3 a5 Bb5 Ne5 f4 Ng6
- Fascia: 58338 partite; vince il Bianco 43.7%, patta 7.0%, vince il Nero 49.2%
- Mosse più giocate: Nxc6 52.3%, Nc3 40.1%, Bg5 3.1%, f3 2.3%, Bc4 0.6%
- Avversario: **Nxc6** (52.3%, 30513 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d4c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 55,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:b7c6]], compare nell'80,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [3] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"d4c6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":55.830388692579504,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [7] {"level":2,"percent":80.14524631195722,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7c6"}
- Avversario: **Nc3** (40.1%, 23404 partite, solida)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:b1c3]] si vede nel 24,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:c6d4]], che compare nel 45,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f8b4]] [[f:9]], che inchioda il cavallo in c3 al re [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":24.17744017265822,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [10] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 69: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.09: c3 dxc3 O-O Nf6 e5 d5 exf6 dxc4 fxg7 Rg8
  - -0.21: Bd2 Bxd2+ Qxd2 Nf6 Bd5 O-O O-O Re8 Re1 h6
  - -0.29: Nbd2 Nf6 e5 Ng4 O-O O-O Re1 d5 exd6 Qxd6
  - -0.96: Nfd2 Nf6 c3 dxc3 Nxc3 O-O O-O d6 a3 Bg4
  - -1.17: Kf1 Nf6 e5 d5 exf6 dxc4 c3 Bf8 cxd4 Qxf6
- Fascia: 30208 partite; vince il Bianco 52.2%, patta 4.2%, vince il Nero 43.6%
- Mosse più giocate: c3 93.4%, Bd2 5.7%, Nbd2 0.7%, Kf1 0.1%, Qd2 0.0%
- Avversario: **c3** (93.4%, 28227 partite, solida)
  - Base (mossa): Con questa mossa il pedone in c3 ferma lo scacco e attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in c3 ferma lo scacco e attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Nel centro il pedone in c3 contesta quello avversario in d4 [[f:3]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1d2]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c2c3]] compare nell'89,3% delle partite [[f:8]]. Aspettati [[l:Q:d4c3]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 97,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"c3","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"c3","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [5] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [7] {"a":"c2c3","b":"c1d2","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":89.34503424657534,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"level":3,"percent":97.5544324414956,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [10] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d4c3"}

## Posizione 70: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. c3 dxc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.09: Bc4 Nf6 Nxc3 d6 Qb3 Qd7 Qc2 Be7 O-O O-O
  - -0.12: Nxc3 Bc5 Bc4 d6 O-O Be6 Bxe6 fxe6 Qb3 Qd7
  - -0.28: Qb3 cxb2 Bxb2 Bb4+ Nc3 Nf6 Bc4 O-O O-O Bxc3
- Fascia: 42305 partite; vince il Bianco 57.0%, patta 4.4%, vince il Nero 38.5%
- Mosse più giocate: Nxc3 65.5%, Bc4 34.1%, bxc3 0.1%, Bd3 0.1%, Ng5 0.0%
- Avversario: **Nxc3** (65.5%, 27721 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in c3 un pedone con il cavallo senza che l'avversario possa riprendere subito: da lì il cavallo difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:3]][[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:f1c4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 65,5% delle partite [[f:8]]. Aspettati [[l:Q:f8b4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 51,2% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [7] {"a":"f1c4","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":65.5265335066777,"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2p2N2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":4,"percent":51.20837624442156,"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [10] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 71: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4 Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.21: Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O
  - -0.50: Qe2 Nxc3 bxc3 d6 d4 Be7 dxe5 O-O Bf4 Bg4
  - -0.71: O-O Nxc3 dxc3 f6 b4 Ne7 Re1 d6 a4 Bd7
  - -1.23: d4 Nxc3 bxc3 d5 Bb5 e4 Ne5 Bd7 Qh5 g6
  - -1.32: Nd5 Nd6 Bb3 e4 Ng1 a5 a3 Nd4 Ba2 c6
- Fascia: 48119 partite; vince il Bianco 36.9%, patta 5.2%, vince il Nero 58.0%
- Mosse più giocate: Nxe4 46.0%, Bxf7+ 45.2%, O-O 4.4%, d3 1.6%, Qe2 1.2%
- Fine della linea: copertura

## Posizione 72: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5
  - -0.23: Nd5 Nb4 Nxf6+ Qxf6 a3 Nc6 Bd3 d6 Bb5 Bg4
  - -1.28: Nb5 Nxe4 Bd3 Bb4+ c3 dxc3 O-O d5 bxc3 Nxc3
  - -1.77: Ne2 Nxe4 Nfxd4 Bc5 Be3 O-O g3 d5 Bg2 Ne5
- Fascia: 52681 partite; vince il Bianco 49.7%, patta 7.0%, vince il Nero 43.3%
- Mosse più giocate: Nxd4 93.6%, Nd5 5.9%, e5 0.2%, Nb5 0.1%, Qxd4 0.1%
- Avversario: **Nxd4** (93.6%, 49294 partite, solida)
  - Base (mossa): Il cavallo riprende il pedone in d4 e il materiale torna uguale [[f:1]]. Un bel cavallo nel mezzo della scacchiera [[f:1]].
  - Approfondita: Il cavallo si piazza in d4 e il materiale torna uguale [[f:1]]. Lasciando f3, offre anche una nuova via alla donna [[f:2]]. La risposta più comune è [[l:Q:c6d4]], che però è un errore [[f:3]][[f:4]]. Ti possono capitare anche [[l:Q:f8b4]], che inchioda il tuo cavallo in c3 al re, e [[l:Q:f8c5]] [[f:5]][[f:6]][[f:7]]. Se il Nero gioca [[l:Q:f8b4]], una possibile continuazione è [[l:r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -:d4c6 b7c6 f1d3]] [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [4] {"minCp":74,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c6d4"} [5] {"level":2,"percent":21.426165255936564,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [6] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [7] {"level":2,"percent":19.804939605066867,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"} [9] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 73: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bb5 Nd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/1B2p3/3nP3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.05: Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5 Qe2+ Qe6
  - 0.00: Bc4 Bc5 Nxe5 Qe7 Nf3 d5 Nxd5 Qxe4+ Ne3 Bg4
  - 0.00: O-O c6 Bd3 Nxf3+ Qxf3 d6 Be2 Be7 Qe3 Be6
  - 0.00: Bd3 Nxf3+ Qxf3 c6 O-O d6 Be2 Be7 Qe3 O-O
- Fascia: 10599 partite; vince il Bianco 41.8%, patta 6.9%, vince il Nero 51.3%
- Mosse più giocate: Nxd4 27.2%, Nxe5 19.4%, Bc4 19.4%, Ba4 11.1%, O-O 10.3%
- Fine della linea: copertura

## Posizione 74: 1. e4 e5 2. Nf3 Nc6 3. c3 d5 4. exd5 Qxd5

- FEN: `r1b1kbnr/ppp2ppp/2n5/3qp3/8/2P2N2/PP1P1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - -0.30: d4 Nf6 Nxe5 Nxe5 Qe2 Ng4 h3 Qe6 Kd2 Nc4+
  - -0.43: Qb3 Nf6 Qxd5 Nxd5 Bb5 e4 Ng5 Bf5 f3 exf3
  - -1.02: d3 Bf5 Nh4 Be6 Qb3 Qxb3 axb3 Bxb3 Nd2 Be6
  - -1.12: Qa4 e4 Nd4 Bd7 Qb3 Qxb3 Nxb3 Bf5 Bb5 O-O-O
  - -1.34: b3 e4 Bc4 Qf5 Qe2 Be6 Bxe6 fxe6 Nd4 Nxd4
- Fascia: 10383 partite; vince il Bianco 38.4%, patta 5.3%, vince il Nero 56.3%
- Mosse più giocate: d4 30.4%, d3 20.5%, Be2 19.0%, c4 17.4%, b3 3.8%
- Fine della linea: copertura

## Posizione 75: 1. e4 e5 2. Bc4 Nf6 3. d3 c6 4. Nf3 d5

- FEN: `rnbqkb1r/pp3ppp/2p2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bb3 a5 a4 Bb4+ c3 Bd6 O-O O-O Re1 dxe4
  - 0.00: exd5 cxd5 Bb3 Nc6 O-O Be6 Re1 Bd6 Bg5 O-O
  - -2.09: Nxe5 dxc4 Nxc4 b5 Ne3 Bc5 O-O O-O h3 Re8
- Fascia: 2896 partite; vince il Bianco 43.2%, patta 4.9%, vince il Nero 52.0%
- Mosse più giocate: exd5 81.0%, Bb3 18.7%, h3 0.1%, Nc3 0.0%, Bg5 0.0%
- Fine della linea: copertura

## Posizione 76: 1. e4 e5 2. Bc4 Nf6 3. Nc3 Bc5 4. d3 c6

- FEN: `rnbqk2r/pp1p1ppp/2p2n2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: Nf3 d6 O-O O-O Ne2 a5 a4 Re8 Ng3 d5
  - 0.00: Bb3 d6 Nf3 a5 a4 Na6 Ne2 Ba7 Bc4 Nc5
  - -0.03: Qf3 b5 Bb3 a5 a4 b4 Nd1 d5 Bg5 dxe4
  - -0.11: f4 exf4 e5 d5 exf6 Qxf6 Qe2+ Kd8 Qf3 Bxg1
  - -0.13: Be3 Bxe3 fxe3 b5 Bb3 O-O Nf3 a5 a3 d6
- Fascia: 3271 partite; vince il Bianco 48.5%, patta 5.0%, vince il Nero 46.4%
- Mosse più giocate: Bg5 23.7%, Nf3 18.6%, f4 15.4%, h3 13.1%, a3 7.5%
- Fine della linea: copertura

## Posizione 77: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4

- FEN: `rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - 0.00: Qf3 f5 d3 Nxc3 bxc3 d4 Be2 dxc3 Qg3 g6
  - -0.16: Nf3 Bc5 d4 Bb4 Bd2 c5 Nxe4 dxe4 c3 exf3
  - -0.42: Nxe4 dxe4 d4 exd3 Qxd3 Qh4+ g3 Qe7 Bg2 Nd7
  - -0.50: d3 Nxc3 bxc3 d4 c4 Bb4+ Bd2 a5 Nf3 Qe7
  - -0.63: Qe2 Nc6 Nf3 Bf5 d3 Nxc3 bxc3 d4 c4 Qd7
- Fascia: 23946 partite; vince il Bianco 46.0%, patta 5.3%, vince il Nero 48.7%
- Mosse più giocate: Qf3 59.3%, Nf3 23.9%, Nxe4 9.1%, d3 5.9%, d4 1.5%
- Avversario: **Qf3** (59.3%, 14201 partite, solida)
  - Base (mossa): La donna in f3 tiene d'occhio la casa e4 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit, Paulsen Attack» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in f3 tiene d'occhio la casa e4 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit, Paulsen Attack» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1f3]], resta poco indietro [[f:4]][[f:5]]. [[l:P:d1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 59,3% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e4c3]]: la trovi nel 50,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f7f5]] [[f:8]], che difende il cavallo in e4 [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e4","da":"f3","pezzo":"q"},"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1f3"} [2] {"openingId":"3a4291cb77","pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","type":"migliore","uci":"d1f3"} [5] {"a":"d1f3","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":59.30426793618976,"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1f3"} [7] {"level":4,"percent":50.098577665117595,"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"e4c3"} [8] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","type":"migliore","uci":"f7f5"} [9] {"kind":"difende","params":{"attaccante":"c3","casa":"e4","chi":"n","con":"p","da":"f5","pezzo":"n","stato":"attaccato"},"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","type":"effetto","uci":"f7f5"}

## Posizione 78: 1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2

- FEN: `rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.65: Bxb2 Nf6 e5 Bb4+ Bc3 Qe7 Qe2 Ng8 Nf3 Nh6
  - -3.27: Bxf7+ Kxf7 Qh5+ g6 Qd5+ Ke8 Bxb2 Nf6 Qb3 Na6
  - -7.36: Bd2 bxa1=Q Bc3 Qxc3+ Nxc3 Nc6 Nge2 Nf6 O-O Bc5
- Fascia: 29778 partite; vince il Bianco 53.9%, patta 3.8%, vince il Nero 42.2%
- Mosse più giocate: Bxb2 99.3%, Bxf7+ 0.7%, Qb3 0.0%, Nf3 0.0%, Qf3 0.0%
- Avversario: **Bxb2** (99.3%, 29560 partite, solida)
  - Base (mossa): Il Bianco prende il pedone in b2 senza che l'avversario possa riprendere subito [[f:1]]. L'alfiere esce in b2 e tiene d'occhio le case d4 ed e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il Bianco prende il pedone in b2 senza che l'avversario possa riprendere subito [[f:1]]. L'alfiere esce in b2 e tiene d'occhio le case d4 ed e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c4f7]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1b2]] compare nel 99,3% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8b4]]: la trovi nel 40,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g8f6]] [[f:9]], che attacca il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b2","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"c1b2"} [2] {"kind":"sviluppa","params":{"a":"b2","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"c1b2"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"b2","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"c1b2"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"c1b2"} [6] {"a":"c1b2","b":"c4f7","distacco":"sensibile","pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.26791591107529,"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"c1b2"} [8] {"level":4,"percent":40.323453782649885,"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","type":"migliore","uci":"g8f6"} [10] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 79: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: a6 a4 d6 O-O h6 Re1 a5 Bb5 O-O h3
  - +0.16: O-O O-O d6 Re1 Bb6 h3 h6 Nbd2 a6 b4
  - +0.16: d6 O-O Bb6 Nbd2 h6 Re1 O-O h3 Ne7 a4
  - +0.23: a5 O-O d6 Re1 O-O h3 Ba7 Bb3 h6 Nbd2
  - +0.28: h6 b4 Bb6 a4 a6 O-O O-O Re1 d6 h3
- Fascia: 96596 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: d6 40.2%, O-O 22.5%, h6 19.8%, a6 6.4%, d5 4.6%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Ora l'alfiere in c4 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora l'alfiere in c4 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:a7a6]] si vede nel 5% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e1g1]], che compare nel 21,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b2b4]] [[f:7]], che attacca l'alfiere in c5 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c4","da":"a6","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":5.024804725610657,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":3,"percent":21.531619481505587,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2b4"} [8] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2b4"}

## Posizione 80: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: O-O c3 d6 Re1 a5 h3 h6 d4 Ba7 Be3
  - +0.17: d6 Re1 a5 h3 h6 Bb5 O-O c3 Ba7 Nbd2
  - +0.20: h6 c3 d6 Re1 O-O Nbd2 a6 Nf1 Be6 Bxe6
  - +0.23: a6 c3 Ba7 Nbd2 d6 b4 h6 a4 O-O h3
  - +0.24: a5 c3 d6 Re1 O-O h3 Bb6 Nbd2 h6 Bb5
- Fascia: 77123 partite; vince il Bianco 47.2%, patta 5.8%, vince il Nero 47.0%
- Mosse più giocate: d6 38.7%, O-O 29.8%, h6 25.7%, a6 2.5%, d5 1.8%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto anche per te: il re in g8, la torre in f8 [[f:1]]. Il tuo re lascia il centro.
  - Approfondita: Con l'arrocco il re va al riparo e la torre si avvicina al centro, in f8 [[f:1]]. Anche [[l:P:d7d6]] si può giocare: è quasi allo stesso livello [[f:2]][[f:3]]. Il Bianco può mettere la torre in e1, con [[l:Q:f1e1]] [[f:4]]. Da lì la torre difende il pedone in e4 [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [4] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [5] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 81: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. Nc3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: h6 O-O O-O h3 a6 a4 d6 Be3 Bxe3 fxe3
  - +0.16: O-O Bg5 h6 Bxf6 Qxf6 Nd5 Qd8 c3 d6 b4
  - +0.16: a6 Nd5 Nxd5 Bxd5 d6 O-O O-O c3 Ba7 h3
  - +0.25: d6 Na4 Bb6 a3 h6 h3 O-O O-O Re8 Re1
- Fascia: 76983 partite; vince il Bianco 47.5%, patta 6.1%, vince il Nero 46.4%
- Mosse più giocate: d6 37.1%, h6 33.4%, O-O 22.0%, a6 4.1%, Ng4 1.5%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Il pedone in h6 controlla la casa g5: se l'alfiere in c1 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 controlla la casa g5: se l'alfiere in c1 si mette lì, può essere preso [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e8g8]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:h7h6]] compare nel 33,4% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 27,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"c1","da":"h6","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":33.404777678188694,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":27.731526966234032,"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 82: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. Bg5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.12: O-O O-O h6 Bh4 Be7 Bg3 d6 a4 g5 a5
  - +0.13: h6 Bh4 O-O c3 Be7 Nbd2 d6 a4 Nh5 Bg3
  - +0.24: d6 c3 h6 Bh4 g5 Bg3 a6 Nbd2 Ba7 O-O
- Fascia: 17287 partite; vince il Bianco 45.4%, patta 5.3%, vince il Nero 49.3%
- Mosse più giocate: h6 50.8%, d6 24.2%, O-O 20.6%, Be7 2.4%, a6 0.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e8g8]] compare nel 30,4% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 49,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.388069907815314,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":3,"percent":49.64417280643001,"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -","type":"migliore","uci":"b1c3"}

## Posizione 83: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. h3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.10: d6 c3 a5 Nbd2 h6 Bb5 O-O O-O Ba7 Re1
  - +0.11: h6 c3 a5 Nbd2 d6 O-O Ba7 Bb5 O-O Re1
  - +0.17: a5 O-O d6 Be3 Bxe3 fxe3 O-O a4 Ne7 Nc3
- Fascia: 14303 partite; vince il Bianco 46.9%, patta 5.9%, vince il Nero 47.2%
- Mosse più giocate: d6 39.1%, h6 25.8%, O-O 24.6%, d5 5.4%, a6 3.5%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d7d6]] compare nel 39,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e1g1]]: la trovi nel 22,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a4]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":39.0827099209956,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"level":4,"percent":22.28402769894426,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 84: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 h4 h6 Qh5
  - +0.29: b5 Bf1 Nxd5 Bxb5 Bb7 Qh5 Qd7 d4 a6 Bxc6
  - +0.44: Nd4 c3 b5 Bf1 Nxd5 cxd4 Qxg5 Bxb5+ Kd8 O-O
  - +0.62: Nb4 d6 Nbd5 dxc7 Qxc7 Bb5+ Bd7 Bxd7+ Qxd7 O-O
  - +0.63: Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4
- Fascia: 116739 partite; vince il Bianco 48.1%, patta 4.5%, vince il Nero 47.4%
- Mosse più giocate: Na5 59.1%, Nxd5 15.0%, Nd4 12.7%, b5 12.5%, Ne7 0.2%
- La tua mossa: **Na5** (regola: migliore)
  - Base (mossa): Il cavallo scappa dal pedone e intanto punta l'alfiere in c4, che nessuno difende [[f:1]][[f:2]]. Riprendere invece subito il pedone in d5 con [[l:P:f6d5]] per l'analisi è un errore [[f:3]][[f:4]][[f:5]].
  - Approfondita: Il cavallo si toglie dall'attacco in a5 e si trasforma in attaccante: ora è l'alfiere in c4 a essere nei guai [[f:1]][[f:2]]. Perché non [[l:P:f6d5]]? Perché l'analisi la segna come un errore [[f:4]]. Il guaio si vede nella risposta del Bianco, [[l:r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -:g5f7]] [[f:6]]. La risposta più frequente del Bianco è lo scacco [[l:Q:c4b5]] [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:c4b5]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:c7c6]] [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [2] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6a5"} [4] {"minCp":63,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f6d5"} [5] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [6] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f7"} [7] {"level":2,"percent":58.672290482303325,"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b5"} [8] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [9] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 85: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.10: d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O Bg5
  - +3.60: Bb4 a3 Ba5 Bd5 Ne7 Ba2 d5 Nxe5 Ng6 Nxg6
  - +3.78: Na5 Bd5 c6 Nxe5 cxd5 Nxf7 Qe7 Nd6+ Kd8 Qh5
  - +3.93: Be7 Bd5 Nb4 Bb3 d5 Nxe5 Nc6 Nxf7 Kxf7 Qh5+
  - +4.06: d6 Bd5 Ne7 Bb3 Ng6 Nc3 a5 a4 d5 Qe2
- Fascia: 22153 partite; vince il Bianco 35.3%, patta 5.8%, vince il Nero 58.9%
- Mosse più giocate: d5 99.9%, d6 0.1%, f5 0.0%, Nd4 0.0%, Ke7 0.0%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Difesa dei Due Cavalli» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], che resta più indietro [[f:7]][[f:8]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'89,7% delle partite [[f:9]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:c4d5]]: la trovi nel 47,6% delle partite [[f:10]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"c4","casa2":"e4","chi":"","chiPezzo":"","con":"p","da":"d5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"eefd590bd2","pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","type":"nome"} [6] {"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"f8b4","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"level":1,"percent":47.58484836048755,"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 86: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Bxf7+

- FEN: `r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -1.15: Kxf7 Nxe4 d5 Ng3 e4 Ng1 h5 d4 h4 N3e2
  - +2.71: Ke7 Bd5 Nf6 d4 d6 O-O Bg4 Bxc6 bxc6 Re1
- Fascia: 21737 partite; vince il Bianco 37.8%, patta 4.6%, vince il Nero 57.6%
- Mosse più giocate: Kxf7 99.9%, Ke7 0.1%
- La tua mossa: **Kxf7** (regola: punizione)
  - Base (mossa): Il Nero prende l'alfiere in f7 senza che l'avversario possa riprendere subito [[f:1]]. Così il re risponde anche allo scacco [[f:2]]. Dopo questa mossa il vantaggio del Nero è chiaro [[f:4]].
  - Approfondita: Il Nero prende l'alfiere in f7 senza che l'avversario possa riprendere subito [[f:1]]. Così il re risponde anche allo scacco [[f:2]]. Spostando il re, il Nero rinuncia all'arrocco [[f:3]]. Dopo questa mossa il vantaggio del Nero è chiaro [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e8e7]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8f7]] compare nel 99,9% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c3e4]], compare nel 99,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"k","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8f7"} [2] {"kind":"para-scacco","params":{"a":"f7","modo":"re-prende","pezzo":"k"},"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8f7"} [3] {"kind":"perde-arrocco","params":{"lato":"entrambi","pezzo":"k"},"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8f7"} [4] {"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8f7"} [6] {"a":"e8f7","b":"e8e7","distacco":"sensibile","pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.86198647467451,"pos":"r1bqkb1r/pppp1Bpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e8f7"} [8] {"level":4,"percent":99.50239587172871,"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"c3e4"} [9] {"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -","type":"migliore","uci":"c3e4"}

## Posizione 87: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4 5. e5

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Ne4 Qe2 Nc5 O-O Ne6 c3 d5 exd6 Bxd6 Bg5
  - 0.00: d5 Bb5 Nd7 O-O Be7 Bxc6 bxc6 Nxd4 Nb8 Qf3
  - +0.11: Ng4 O-O d6 exd6 Qxd6 h3 Nf6 Re1+ Be7 b3
- Fascia: 55767 partite; vince il Bianco 45.9%, patta 5.0%, vince il Nero 49.1%
- Mosse più giocate: d5 70.1%, Ng4 12.0%, Ne4 8.0%, Qe7 5.9%, Ng8 2.2%
- La tua mossa: **Ne4** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in e4 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in e4 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f6e4]] si vede nell'8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 36,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n5/4P3/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6e4"} [6] {"a":"f6e4","b":"d7d5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":7.958111427905393,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4P3/2Bp4/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [8] {"level":4,"percent":36.668920441739914,"pos":"r1bqkb1r/pppp1ppp/2n5/4P3/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n5/4P3/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 88: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4 5. O-O

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qd7 Nxe4 Be7 Bg5
  - +0.22: Bc5 e5 d5 exf6 dxc4 fxg7 Rg8 Bg5 Be7 Bxe7
  - +0.32: Be7 Nxd4 O-O Nc3 Re8 Be3 d6 Nxc6 bxc6 h3
- Fascia: 32798 partite; vince il Bianco 50.4%, patta 5.9%, vince il Nero 43.7%
- Mosse più giocate: Nxe4 36.8%, Bc5 25.6%, d6 17.9%, Be7 10.3%, d5 5.8%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in e4 senza che l'avversario possa riprendere subito [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende il pedone in e4 senza che l'avversario possa riprendere subito [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Scotch Gambit, Double Gambit Accepted» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f8c5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:f6e4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,8% delle partite [[f:7]]. Aspettati [[l:Q:f1e1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 79,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f6e4"} [3] {"openingId":"c1a27ddaf9","pos":"r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f6e4"} [6] {"a":"f6e4","b":"f8c5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":36.84066101591561,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"level":4,"percent":79.07565685343462,"pos":"r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 89: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.15: Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re1
  - +0.47: Nf6 Nxe5 Be7 d4 O-O h3 a6 Bf1 d5 Nxc6
  - +1.49: f5 Bxc6 bxc6 d3 Nf6 Nxe5 Be7 Qe2 Bb7 Nf3
  - +2.10: Ng5 Nxg5 Qxg5 d4 Qh4 Bxc6 dxc6 Rxe5+ Be7 Bg5
  - +2.35: Nxf2 Kxf2 Bc5+ Kf1 O-O Bxc6 bxc6 Rxe5 d5 d4
- Fascia: 16839 partite; vince il Bianco 44.0%, patta 9.6%, vince il Nero 46.4%
- Mosse più giocate: Nd6 88.6%, d5 4.9%, Nf6 3.6%, f5 1.5%, Nc5 0.5%
- La tua mossa: **Nd6** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco della torre in e1: in d6 è al sicuro, e da lì attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco della torre in e1: in d6 è al sicuro, e da lì attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]][[f:2]]. Il cavallo in d6 tiene d'occhio la casa e4 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e4f6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e4d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 47,5% delle partite [[f:7]]. Aspettati [[l:Q:f3e5]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 48,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"e1","con":"r","da":"e4","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e4d6"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e4d6"} [6] {"a":"e4d6","b":"e4f6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":47.45906393610851,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e4d6"} [8] {"level":3,"percent":48.07113285660519,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"}

## Posizione 90: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4

- FEN: `r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.14: Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 h3 Be7 Nc3
  - +0.26: a6 Bxc6 dxc6 Qe2 Bf5 Re1 h6 Nxe5 Be7 Nd2
  - +0.29: Be7 Qe2 Nd6 Bxc6 bxc6 dxe5 Nb7 Re1 O-O b3
  - +0.52: exd4 Re1 f5 Nxd4 Nxd4 Qxd4 c6 f3 cxb5 fxe4
  - +0.89: f5 dxe5 Be7 Qd5 Nb4 Qb3 Nc6 a3 Nc5 Qe3
- Fascia: 8371 partite; vince il Bianco 45.6%, patta 8.8%, vince il Nero 45.6%
- Mosse più giocate: Nd6 71.6%, exd4 10.7%, Be7 4.6%, d5 4.5%, Nxd4 4.0%
- La tua mossa: **Nd6** (regola: migliore)
  - Base (mossa): Il cavallo in d6 attacca l'alfiere in b5, che nessun pezzo protegge, e controlla la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Ruy Lopez: Berlin Defense, l'Hermet Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in d6 attacca l'alfiere in b5, che nessun pezzo protegge, e controlla la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Ruy Lopez: Berlin Defense, l'Hermet Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e4d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 71,6% delle partite [[f:7]]. Aspettati [[l:Q:b5c6]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'81,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e4d6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e4d6"} [3] {"openingId":"9f4e1fbd9e","pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e4d6"} [6] {"a":"e4d6","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":71.61629434954008,"pos":"r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e4d6"} [8] {"level":4,"percent":81.6057419462527,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b5c6"} [9] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"b5c6"}

## Posizione 91: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. O-O

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.04: Nd4 Be3 Nxf3+ Qxf3 Bxe3 Qxe3 c6 Bc4 d6 Nc3
  - +0.15: d6 Re1 O-O c3 Bb6 a4 Ne7 d4 c6 Bd3
  - +0.32: Qe7 c3 O-O Nbd2 h6 h3 a5 a4 d6 Re1
  - +0.74: O-O Bxc6 bxc6 Nxe5 d5 d4 Bb6 exd5 Qxd5 Be3
  - +0.88: h6 Bxc6 bxc6 Nxe5 O-O d4 Bb6 a4 a5 Re1
- Fascia: 12343 partite; vince il Bianco 48.0%, patta 5.5%, vince il Nero 46.5%
- Mosse più giocate: d6 49.4%, O-O 21.1%, Nd4 12.0%, h6 9.4%, a6 3.9%
- La tua mossa: **Nd4** (regola: migliore)
  - Base (mossa): Il cavallo in d4 attacca l'alfiere in b5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo in d4 attacca l'alfiere in b5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c6d4]] compare nel 12% delle partite tra giocatori da 1800 a 2199 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3d4]], compare nel 70,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c6d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c6d4"} [3] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c6d4"} [5] {"a":"c6d4","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":11.974398444462448,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"c6d4"} [7] {"level":4,"percent":70.29769959404601,"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f3d4"}

## Posizione 92: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. c3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: O-O O-O d5 Nbd2 dxe4 Nxe4 Nxe4 dxe4 Qe7 b4
  - +0.20: d6 d4 exd4 cxd4 Bb4+ Bd2 O-O Bxc6 Bxd2+ Nbxd2
  - +0.23: d5 exd5 Qxd5 Bc4 Qd7 b4 Bd6 O-O O-O Re1
- Fascia: 6602 partite; vince il Bianco 48.0%, patta 5.1%, vince il Nero 46.9%
- Mosse più giocate: d6 38.7%, O-O 32.2%, a6 9.5%, h6 8.9%, d5 3.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e8g8]] si gioca nel 32,2% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e1g1]]: la trovi nel 60,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c1g5]] [[f:7]], che inchioda il cavallo in f6 alla donna [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":32.24780369584974,"pos":"r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":60.92062000939408,"pos":"r1bq1rk1/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"migliore","uci":"c1g5"} [8] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"effetto","uci":"c1g5"}

## Posizione 93: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6

- FEN: `r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.12: bxc6 Bd3 d5 exd5 cxd5 O-O Be7 Bf4 O-O h3
  - +0.52: dxc6 Qxd8+ Kxd8 f3 a5 Nc3 Nd7 Bd2 Nc5 O-O-O
  - +5.67: Bb4+ Nxb4 Qe7 c3 O-O Be2 Qxe4 O-O Re8 Bf3
  - +6.59: Qe7 Nxe7 Bxe7 e5 Ne4 Be3 c6 Qd4 Nc5 Nc3
  - +6.60: Nxe4 Nxd8 Kxd8 Bd3 Bb4+ c3 Re8 O-O Bf8 Bxe4
- Fascia: 30504 partite; vince il Bianco 44.2%, patta 7.2%, vince il Nero 48.6%
- Mosse più giocate: bxc6 93.0%, dxc6 6.9%, b6 0.1%, d6 0.0%, b5 0.0%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d7c6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b7c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'80,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:e4e5]], che compare nel 34,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7c6"} [6] {"a":"b7c6","b":"d7c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":80.14524631195722,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"level":2,"percent":34.82981290063155,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 94: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5 h3
  - +0.15: Nxe4 Nxe4 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O
  - +0.30: Bc5 Be3 Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5
- Fascia: 72932 partite; vince il Bianco 47.7%, patta 7.0%, vince il Nero 45.3%
- Mosse più giocate: Bb4 51.6%, Bc5 17.5%, Nxd4 17.0%, d6 6.1%, Be7 2.0%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:f8b4]] si vede nel 21,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:d4c6]], compare nel 59,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"f6e4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":21.426165255936564,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"}

## Posizione 95: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.10: dxc3 O-O Nf6 e5 d5 exf6 dxc4 fxg7 Rg8 Qxd8+
  - +1.11: Ba5 O-O Bb6 cxd4 d6 Nc3 Bg4 Bb5 Bxf3 gxf3
  - +1.43: b5 Bxf7+ Kxf7 cxb4 Nf6 Nxd4 Nxd4 Qxd4 Re8 Nc3
- Fascia: 28226 partite; vince il Bianco 52.7%, patta 4.1%, vince il Nero 43.3%
- Mosse più giocate: dxc3 97.9%, Ba5 1.1%, Bc5 0.5%, Be7 0.3%, d3 0.1%
- La tua mossa: **dxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Il pedone in c3 attacca il pedone in b2, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Il pedone in c3 attacca il pedone in b2, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b4a5]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d4c3]] compare nel 97,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b2c3]], compare nel 59,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d4c3"} [2] {"kind":"attacca","params":{"casa":"b2","con":"p","da":"c3","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d4c3"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d4c3"} [5] {"a":"d4c3","b":"b4a5","distacco":"sensibile","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":97.5544324414956,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bBpP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d4c3"} [7] {"level":3,"percent":59.54160438465371,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 96: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. c3 dxc3 5. Nxc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.12: Bb4 Bc4 d6 Ng5 Nh6 O-O O-O Nd5 Ne5 Be2
  - -0.08: Bc5 Bc4 d6 O-O Nge7 Na4 O-O Nxc5 dxc5 Bf4
  - 0.00: d6 Bb5 Be7 Bf4 Bd7 O-O Nf6 Bxc6 Bxc6 e5
- Fascia: 29130 partite; vince il Bianco 57.1%, patta 4.7%, vince il Nero 38.3%
- Mosse più giocate: Bb4 51.2%, d6 23.7%, Bc5 9.7%, Nf6 8.3%, Be7 2.1%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Göring Gambit, Main Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Göring Gambit, Main Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f8c5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8b4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1c4]], compare nel 92,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"e8a9e48752","pos":"r1bqk1nr/pppp1ppp/2n5/8/1b2P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1b2P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"f8c5","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":51.20837624442156,"pos":"r1bqkbnr/pppp1ppp/2n5/8/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":92.73161350222163,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1b2P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1b2P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 97: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5 h3
  - +0.15: Nxe4 Nxe4 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O
  - +0.30: Bc5 Be3 Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5
- Fascia: 72932 partite; vince il Bianco 47.7%, patta 7.0%, vince il Nero 45.3%
- Mosse più giocate: Bb4 51.6%, Bc5 17.5%, Nxd4 17.0%, d6 6.1%, Be7 2.0%
- La tua mossa: **Bb4** (regola: migliore)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:f8b4]] si vede nel 21,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:d4c6]], compare nel 59,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"f6e4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":21.426165255936564,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"}

## Posizione 98: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3

- FEN: `rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.02: f5 d3 Nxc3 bxc3 d4 Be2 Nc6 Qg3 Be6 c4
  - 0.00: Nc6 Bb5 Nxc3 dxc3 Qh4+ g3 Qe4+ Qxe4 dxe4 Ne2
  - 0.00: Be6 Nxe4 dxe4 Qxe4 Bd5 Qf4 Nc6 b3 Nb4 Kd1
  - 0.00: Nxc3 bxc3 c5 Qg3 h5 Bb5+ Nc6 Nh3 h4 Qf3
  - +0.46: g6 Nxe4 dxe4 Qxe4 Bg7 c3 O-O Nf3 c5 Bc4
- Fascia: 14202 partite; vince il Bianco 46.7%, patta 5.5%, vince il Nero 47.8%
- Mosse più giocate: Nxc3 50.1%, Nc6 20.4%, f5 20.2%, Bc5 4.9%, Be6 1.3%
- La tua mossa: **f5** (regola: migliore)
  - Base (mossa): Il pedone in f5 difende il cavallo in e4, che il cavallo in c3 attacca [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit, Bardeleben Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in f5 difende il cavallo in e4, che il cavallo in c3 attacca [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Vienna Game: Vienna Gambit, Bardeleben Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f7f5]] si vede nel 20,2% delle partite [[f:6]]. Aspettati [[l:Q:d2d3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 58,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"e4","chi":"n","con":"p","da":"f5","pezzo":"n","stato":"attaccato"},"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","type":"effetto","uci":"f7f5"} [2] {"openingId":"664c393653","pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","type":"nome"} [3] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","type":"migliore","uci":"f7f5"} [5] {"a":"f7f5","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":20.159132516546965,"pos":"rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N2Q2/PPPP2PP/R1B1KBNR b KQkq -","type":"frequenza","uci":"f7f5"} [7] {"level":4,"percent":58.80503144654088,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","top":true,"type":"frequenza","uci":"d2d3"} [8] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","type":"migliore","uci":"d2d3"}

## Posizione 99: 1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2

- FEN: `rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.40: Nf6 e5 Bb4+ Bc3 Qe7 Qe2 Ng8 Nf3 Nh6 O-O
  - -0.32: Bb4+ Nc3 Nf6 Qb3 Bxc3+ Qxc3 O-O Nf3 d6 O-O
  - -0.25: Nc6 Nf3 Bb4+ Nc3 Nf6 O-O Bxc3 Bxc3 O-O Ng5
  - -0.04: c6 Nf3 d5 exd5 cxd5 Bxd5 Nf6 Bxf7+ Kxf7 Qxd8
  - 0.00: d5 Bxd5 Nf6 Bxf7+ Kxf7 Qxd8 Bb4+ Qd2 Bxd2+ Nxd2
- Fascia: 29556 partite; vince il Bianco 54.0%, patta 3.9%, vince il Nero 42.2%
- Mosse più giocate: Bb4+ 40.3%, Nf6 16.6%, d6 12.4%, d5 8.7%, Nc6 8.2%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Danish Gambit Accepted: Classical Defense» [[f:4]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 16,6% delle partite tra giocatori da 1800 a 2199 [[f:8]]. Aspettati [[l:Q:e4e5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 57,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"1daaf50989","pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":16.598998511300582,"pos":"rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":4,"percent":57.78955954323002,"pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 100: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6

- FEN: `r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.16: b4 Ba7 Nbd2 O-O O-O d6 a4 h6 h3 Be6
  - +0.16: O-O d6 Nbd2 O-O a4 Be6 b4 Ba7 Bxe6 fxe6
  - +0.15: h3 O-O O-O d6 a4 Ba7 Nbd2 Be6 Bxe6 fxe6
  - +0.13: Nbd2 Ba7 O-O d6 Re1 Ng4 Re2 O-O h3 Nf6
  - +0.12: a4 Ba7 O-O O-O Re1 d6 h3 Be6 Nbd2 Nh5
- Fascia: 6298 partite; vince il Bianco 45.2%, patta 5.5%, vince il Nero 49.3%
- Mosse più giocate: O-O 23.8%, Bb3 21.0%, a4 18.0%, b4 14.3%, Nbd2 6.2%
- Avversario: **O-O** (23.8%, 1500 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b2b4]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 23,8% delle partite [[f:5]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 45,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2b4"} [4] {"a":"b2b4","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":23.817084788821848,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":45.60559685177088,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d7d6"}

## Posizione 101: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.15: Re1 a5 c3 d6 h3 h6 Bb5 Bd7 a4 Re8
  - +0.14: c3 d6 h3 a5 Re1 h6 Bb5 Bb6 a4 Be6
  - +0.14: h3 d6 c3 a5 Re1 h6 Bb5 Bd7 Nbd2 Ba7
  - +0.11: Nbd2 d6 c3 a5 Re1 Be6 Bb5 Qb8 Nf1 Qa7
  - +0.10: a4 a5 c3 d6 Re1 Ng4 Re2 Be6 Bg5 Nf6
- Fascia: 23223 partite; vince il Bianco 48.9%, patta 5.9%, vince il Nero 45.2%
- Mosse più giocate: c3 35.2%, Bg5 20.0%, h3 14.0%, Nc3 11.2%, a3 5.7%
- Avversario: **c3** (35.2%, 8177 partite, solida)
  - Base (mossa): Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Ora l'alfiere in c5 non ha più libera la casa b4, controllata dal pedone in c3 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:f1e1]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c2c3]] compare nel 35,2% delle partite [[f:7]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 37% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [6] {"a":"f1e1","b":"c2c3","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":35.21078241398614,"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"level":4,"percent":37.00104493207942,"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"migliore","uci":"d7d6"}

## Posizione 102: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. Nc3 h6

- FEN: `r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.14: O-O O-O h3 a6 a4 d6 Be3 Bxe3 fxe3 Be6
  - +0.13: h3 a6 Be3 d6 a4 O-O O-O Bxe3 fxe3 Be6
  - +0.09: a4 d6 O-O O-O a5 Ne7 Ne2 Ng6 Ng3 c6
  - +0.08: a3 a6 Be3 d6 O-O Ba7 a4 O-O Nd5 Nxd5
- Fascia: 38678 partite; vince il Bianco 46.9%, patta 6.6%, vince il Nero 46.5%
- Mosse più giocate: O-O 27.7%, Be3 27.3%, h3 23.6%, a3 10.7%, Nd5 3.4%
- Fine della linea: copertura

## Posizione 103: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. Bg5 O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R w KQ -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - +0.20: Nc3 h6 Bxf6 Qxf6 Nd5 Qd8 c3 a5 d4 exd4
  - +0.13: O-O h6 Bh4 Be7 Bg3 d6 a4 g5 Nbd2 g4
  - +0.10: c3 Be7 O-O h6 Bxf6 Bxf6 a4 d6 Re1 Ne7
- Fascia: 3657 partite; vince il Bianco 49.7%, patta 5.8%, vince il Nero 44.5%
- Mosse più giocate: Nc3 54.1%, O-O 23.6%, c3 7.1%, h3 4.4%, Nbd2 3.3%
- Fine della linea: copertura

## Posizione 104: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. h3 d6

- FEN: `r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N1P/PPP2PP1/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.07: a4 Be6 Bxe6 fxe6 a5 a6 c3 Qe7 Nbd2 Ba7
  - +0.04: c3 h6 Nbd2 a5 O-O Be6 a4 O-O Re1 Ba7
  - +0.03: Nc3 Na5 Bb3 a6 Ne2 O-O O-O Nh5 Nc3 h6
  - 0.00: O-O h6 c3 a6 Be3 Bxe3 fxe3 Na5 Qa4+ Nc6
  - 0.00: a3 a5 O-O O-O c3 Be6 Nbd2 h6 Bb5 Na7
- Fascia: 8809 partite; vince il Bianco 46.3%, patta 6.0%, vince il Nero 47.7%
- Mosse più giocate: O-O 22.3%, Nc3 18.0%, Bg5 16.6%, a3 16.6%, c3 16.0%
- Fine della linea: copertura

## Posizione 105: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5

- FEN: `r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - 0.00: Bb5+ c6 dxc6 bxc6 Bd3 Nd5 h4 h6 Qh5 Qf6
  - -0.26: d3 h6 Nf3 e4 Nd4 Bc5 c3 O-O O-O Re8
  - -0.67: Be2 h6 Nf3 e4 Nd4 Qxd5 Nb3 Nxb3 axb3 Qg5
  - -0.74: b3 h6 Nf3 e4 Ne5 Bd6 Bb5+ c6 dxc6 O-O
  - -0.85: Qe2 Nxc4 Qxc4 Qxd5 Qxd5 Nxd5 d3 Nb4 Kd1 Nc6
- Fascia: 68993 partite; vince il Bianco 46.1%, patta 4.5%, vince il Nero 49.4%
- Mosse più giocate: Bb5+ 88.1%, d3 5.6%, Qe2 2.5%, Bb3 1.6%, b3 0.8%
- Avversario: **Bb5+** (88.1%, 60750 partite, solida)
  - Base (mossa): L'alfiere scappa in b5 e dà scacco al re [[f:1]][[f:2]]. Tu fermi lo scacco con [[l:Q:c7c6]], che attacca proprio l'alfiere [[f:3]][[f:4]].
  - Approfondita: Il Bianco salva l'alfiere in b5 e nello stesso momento ti mette sotto scacco [[f:1]][[f:2]]. La risposta da ricordare è [[l:Q:c7c6]]: chiude la diagonale e attacca l'alfiere, che vale più del pedone [[f:3]][[f:4]]. È anche la scelta più frequente [[f:5]]. Dopo la tua [[l:Q:c7c6]], il Bianco quasi sempre prende in c6, con [[l:r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -:d5c6]] [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b5","attaccante":"a5","con":"n","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [3] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [4] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [5] {"level":2,"percent":73.74306044256784,"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c7c6"} [6] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [7] {"level":2,"percent":96.60125172377214,"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d5c6"}

## Posizione 106: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Nxe4 d5

- FEN: `r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Bd3 dxe4 Bxe4 Bd6 O-O O-O Re1 Bg4 c3 Kh8
  - -1.19: Bxd5 Qxd5 Nc3 Qd6 d3 Bg4 h3 Bh5 Ne4 Qd5
  - -1.42: d4 dxc4 d5 Nd4 O-O Qxd5 Nxd4 Qxd4 Qf3 Qb6
- Fascia: 22112 partite; vince il Bianco 35.3%, patta 5.8%, vince il Nero 59.0%
- Mosse più giocate: Bxd5 44.3%, Bd3 36.3%, Bb5 10.4%, Qe2 2.3%, Bb3 1.7%
- Fine della linea: copertura

## Posizione 107: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Bxf7+ Kxf7

- FEN: `r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-eval-archive`:
  - -1.25: Nxe4 d5 Ng3 e4 Ng1 h5 d4 h4 N3e2 Qf6
  - -3.36: d4 Nxc3 bxc3 d5 Nxe5+ Nxe5 dxe5 Be7 O-O Rf8
  - -3.40: b4 Nf6 b5 Nd4 Nxe5+ Kg8 O-O d6 Nd3 Bf5
- Fascia: 21704 partite; vince il Bianco 37.7%, patta 4.6%, vince il Nero 57.7%
- Mosse più giocate: Nxe4 99.5%, Nxe5+ 0.3%, d3 0.1%, O-O 0.0%, Qe2 0.0%
- Avversario: **Nxe4** (99.5%, 21596 partite, solida)
  - Base (mossa): Il cavallo prende il cavallo in e4 e il conto del materiale torna uguale [[f:1]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: Il cavallo prende il cavallo in e4 e il conto del materiale torna uguale [[f:1]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d2d4]], che resta più indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c3e4]] compare nel 99,5% delle partite [[f:5]]. Aspettati [[l:Q:d7d5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'87,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -","type":"effetto","uci":"c3e4"} [2] {"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"d2d4","distacco":"sensibile","pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":99.50239587172871,"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":4,"percent":87.6700286851115,"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"d7d5"} [7] {"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","type":"migliore","uci":"d7d5"}

## Posizione 108: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4 5. e5 Ne4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4P3/2Bpn3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: O-O Be7 Re1 d5 exd6 Nxd6 Bd5 Nf5 Bxc6+ bxc6
  - 0.00: Qe2 Nc5 O-O Ne6 c3 d5 exd6 Bxd6 Bg5 Be7
  - 0.00: Bd5 Nc5 O-O Be7 c3 dxc3 Nxc3 O-O Be3 d6
- Fascia: 4437 partite; vince il Bianco 45.9%, patta 5.2%, vince il Nero 48.9%
- Mosse più giocate: O-O 36.7%, Bd5 18.8%, Nxd4 16.7%, Qe2 14.8%, c3 8.0%
- Fine della linea: copertura

## Posizione 109: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4 5. O-O Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Re1 d5 Bxd5 Qxd5 Nc3 Qh5 Nxe4 Be6 Bg5 Bd6
  - -0.69: Nxd4 d5 Bb5 Bd7 Nxc6 bxc6 Bd3 Nc5 c4 Be6
  - -0.86: Bb5 Bc5 c3 dxc3 Qc2 Nf6 Re1+ Be7 Nxc3 O-O
  - -0.88: Bb3 Be7 Nxd4 O-O Nf5 d5 Nxe7+ Nxe7 Re1 Be6
  - -0.97: Bd5 Nf6 c4 Be7 Nxd4 Nxd5 cxd5 Nxd4 Qxd4 O-O
- Fascia: 12636 partite; vince il Bianco 42.7%, patta 7.5%, vince il Nero 49.8%
- Mosse più giocate: Re1 79.1%, Nc3 12.0%, Nxd4 6.1%, Bd5 1.5%, c3 1.0%
- Fine della linea: copertura

## Posizione 110: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6

- FEN: `r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.16: Nxe5 Nxe5 Rxe5+ Be7 Bf1 O-O d4 Bf6 Re1 Re8
  - +0.08: a4 Be7 Nc3 a6 Bf1 e4 Nxe4 Nxe4 Rxe4 d5
  - 0.00: Ba4 Be7 Nxe5 Nxe5 Rxe5 O-O d4 Nc4 Re1 d5
- Fascia: 14917 partite; vince il Bianco 41.3%, patta 10.3%, vince il Nero 48.4%
- Mosse più giocate: Nxe5 55.5%, Bxc6 37.2%, Ba4 1.8%, Bf1 1.7%, a4 1.7%
- Avversario: **Nxe5** (55.5%, 8286 partite, solida)
  - Base (mossa): Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa il cavallo in e5 mette sotto tiro il cavallo in c6, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa il cavallo in e5 mette sotto tiro il cavallo in c6, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3e5]] compare nel 55,5% delle partite [[f:7]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 51% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [2] {"kind":"attacca","params":{"casa":"c6","con":"n","da":"e5","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"a2a4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":55.547362070121345,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"level":4,"percent":50.98394301581553,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"f8e7"}
- Avversario: **Bxc6** (37.2%, 5555 partite, solida)
  - Base (mossa): Il Bianco prende il cavallo in c6 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende il cavallo in c6 con l'alfiere: l'avversario ha modo di riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:f3e5]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:b5c6]] compare nel 37,2% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d7c6]], compare nel 94,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b5c6"} [2] {"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"} [4] {"a":"f3e5","b":"b5c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":37.23939129851847,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"frequenza","uci":"b5c6"} [6] {"level":4,"percent":94.63353142445526,"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"d7c6"}

## Posizione 111: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6

- FEN: `r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Be7 Rd1+ Ke8
  - 0.00: dxe5 Nxb5 a4 Nbd4 Nxd4 d5 exd6 Nxd4 Qxd4 Qxd6
  - -0.16: Ba4 e4 Ne5 Be7 Nc3 O-O Bb3 Na5 Bd5 c6
- Fascia: 5991 partite; vince il Bianco 40.5%, patta 10.2%, vince il Nero 49.3%
- Mosse più giocate: Bxc6 81.6%, dxe5 11.3%, Ba4 4.6%, d5 0.6%, Re1 0.6%
- Avversario: **Bxc6** (81.6%, 4889 partite, solida)
  - Base (mossa): L'alfiere prende il cavallo in c6 e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: L'alfiere prende il cavallo in c6 e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:d4e5]], resta poco indietro [[f:3]][[f:4]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'81,6% delle partite [[f:5]]. Aspettati [[l:Q:d7c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 91,1% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b5c6"} [2] {"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"b5c6"} [4] {"a":"b5c6","b":"d4e5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":81.6057419462527,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b5c6"} [6] {"level":4,"percent":91.11566018423746,"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d7c6"}

## Posizione 112: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. O-O Nd4

- FEN: `r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.07: Nxd4 Bxd4 Nd2 c6 Bc4 d6 c3 Bb6 Bb3 h6
  - +0.07: Bc4 d6 a4 a5 Be3 Bg4 Nbd2 O-O h3 Nxf3+
  - +0.06: Be3 Nxf3+ Qxf3 Bxe3 fxe3 O-O Bc4 d6 Qg3 h6
- Fascia: 1478 partite; vince il Bianco 27.5%, patta 4.9%, vince il Nero 67.7%
- Mosse più giocate: Nxd4 70.3%, Bc4 17.8%, Ba4 5.3%, Nxe5 3.1%, c3 1.1%
- Avversario: **Nxd4** (70.3%, 1039 partite, solida)
  - Base (mossa): Il Bianco prende in d4 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende l'alfiere in b5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende l'alfiere in b5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b5c4]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 70,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5d4]], compare nel 97,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f3d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"b5","chi":"","con":"n","da":"d4","pezzo":"b","stato":"scoperto"},"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f3d4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f3d4"} [4] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f3d4"} [6] {"a":"f3d4","b":"b5c4","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":70.29769959404601,"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3nP3/3P1N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"level":4,"percent":97.6878612716763,"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c5d4"}

## Posizione 113: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. c3 O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQK2R w KQ -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.14: Bg5 Be7 O-O d6 Re1 h6 Bc1 a6 Ba4 b5
  - +0.09: O-O d5 Nbd2 dxe4 dxe4 a5 a4 Qe7 h3 Nd8
  - +0.06: Nbd2 Re8 O-O a6 Bc4 d6 a4 Ba7 Re1 h6
  - 0.00: Bxc6 bxc6 Nxe5 d5 d4 Ba6 dxc5 Re8 Qa4 Qc8
  - 0.00: h3 d5 Nbd2 dxe4 dxe4 Re8 O-O a6 Bxc6 bxc6
- Fascia: 2129 partite; vince il Bianco 44.4%, patta 4.7%, vince il Nero 50.9%
- Mosse più giocate: O-O 60.9%, Bxc6 11.5%, Bg5 8.3%, Nbd2 8.2%, h3 6.4%
- Fine della linea: copertura

## Posizione 114: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6

- FEN: `r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.15: Nc3 d5 Bf4 Rb8 Bd3 Rxb2 O-O Be7 exd5 cxd5
  - +0.10: Bd3 d5 Nc3 Bd6 O-O O-O Bg5 h6 Bh4 Rb8
  - 0.00: e5 Qe7 Qe2 Nd5 c4 Nb6 Nc3 a5 f4 Ba6
  - 0.00: Qe2 Bc5 e5 Nd5 c4 Nb6 Qg4 g6 Nc3 Qe7
  - -0.02: Nd2 Bc5 Nb3 Nxe4 Nxc5 Nxc5 Be3 Qe7 Qh5 d5
- Fascia: 28351 partite; vince il Bianco 44.1%, patta 7.1%, vince il Nero 48.8%
- Mosse più giocate: Bd3 37.7%, e5 35.3%, Nc3 17.7%, Bg5 3.7%, Qe2 1.4%
- Avversario: **Bd3** (37.7%, 10689 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1d3]] compare nel 37,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d7d5]], compare nel 46,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1d3","distacco":"minimo","pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":37.702373813974816,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":46.083294337856806,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"}
- Avversario: **e5** (35.3%, 10006 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Scotch Game: Mieses Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Scotch Game: Mieses Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:b1c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:e4e5]] si vede nel 35,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d8e7]], compare nel 52,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"3cacb54f98","pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":35.29328771471906,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e4e5"} [8] {"level":4,"percent":52.21911235505797,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [9] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8e7"}

## Posizione 115: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O c6 h3 O-O
  - -0.10: f3 O-O Nxc6 bxc6 Bd3 Re8 O-O d5 Kh1 Bxc3
  - -0.25: Bg5 h6 Nxc6 bxc6 Bd2 Qe7 f3 d5 Bd3 dxe4
  - -0.25: Bc4 Nxe4 O-O Nxc3 bxc3 Be7 Qh5 O-O Nf3 d5
  - -0.30: Be3 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O O-O
- Fascia: 37878 partite; vince il Bianco 42.9%, patta 7.6%, vince il Nero 49.5%
- Mosse più giocate: Nxc6 78.6%, f3 6.7%, Bg5 5.4%, Qd3 2.6%, Bd3 1.4%
- Avversario: **Nxc6** (78.6%, 29764 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f2f3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d4c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 59,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:b7c6]], compare nel 75,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [3] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"} [5] {"a":"d4c6","b":"f2f3","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [7] {"level":2,"percent":75.25950143032284,"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7c6"}

## Posizione 116: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.11: bxc3 Ba5 O-O Bb6 Ba3 Nge7 e5 O-O Re1 h6
  - -0.11: O-O Nf6 e5 d5 exf6 dxc4 Qxd8+ Nxd8 fxg7 Rg8
  - -0.18: Nxc3 d6 Ng5 Nh6 O-O O-O Nd5 Ne5 Be2 a5
- Fascia: 29561 partite; vince il Bianco 52.6%, patta 4.0%, vince il Nero 43.4%
- Mosse più giocate: bxc3 59.7%, O-O 30.8%, Nxc3 9.0%, Bxf7+ 0.2%, Qd5 0.1%
- Avversario: **bxc3** (59.7%, 17638 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in c3 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in b4, che vale più del pedone [[f:1]][[f:2]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b2c3]] compare nel 59,5% delle partite [[f:7]]. Aspettati [[l:Q:b4a5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 44,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"c3","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2c3"} [6] {"a":"b2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":59.54160438465371,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"level":3,"percent":44.208523592085236,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b4a5"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b4a5"}
- Avversario: **O-O** (30.8%, 9118 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:b2c3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e1g1]] si gioca nel 30,8% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:g8e7]]: la trovi nel 21,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:7]], che attacca il pedone in e4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b2c3"} [4] {"a":"b2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":30.844694022529684,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":21.506909409958325,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"} [8] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"}

## Posizione 117: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. c3 dxc3 5. Nxc3 Bb4

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1b2P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - -0.09: Bc4 d6 Ng5 Nh6 O-O O-O Nd5 Ne5 Be2 a5
  - -0.14: Bd3 Nge7 O-O O-O a3 Bxc3 bxc3 h6 h3 d5
  - -0.17: Bb5 a6 Ba4 Nge7 O-O O-O Nd5 Bc5 Bg5 f6
- Fascia: 15079 partite; vince il Bianco 58.4%, patta 4.5%, vince il Nero 37.1%
- Mosse più giocate: Bc4 92.7%, Qb3 2.7%, Bd2 2.4%, Bd3 0.9%, Ng5 0.2%
- Fine della linea: copertura

## Posizione 118: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bb4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O c6 h3 O-O
  - -0.10: f3 O-O Nxc6 bxc6 Bd3 Re8 O-O d5 Kh1 Bxc3
  - -0.25: Bg5 h6 Nxc6 bxc6 Bd2 Qe7 f3 d5 Bd3 dxe4
  - -0.25: Bc4 Nxe4 O-O Nxc3 bxc3 Be7 Qh5 O-O Nf3 d5
  - -0.30: Be3 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O O-O
- Fascia: 37878 partite; vince il Bianco 42.9%, patta 7.6%, vince il Nero 49.5%
- Mosse più giocate: Nxc6 78.6%, f3 6.7%, Bg5 5.4%, Qd3 2.6%, Bd3 1.4%
- Fine della linea: copertura

## Posizione 119: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 f5

- FEN: `rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.13: d3 Nxc3 bxc3 d4 Be2 Nc6 Qg3 Be6 c4 Qd7
  - -0.28: d4 Be7 Nh3 O-O Bd3 c5 Nf4 Nc6 Ncxd5 Nxd4
  - -0.46: exf6 Nxf6 d4 Bb4 Bg5 O-O O-O-O Bg4 Qxg4 Nxg4
- Fascia: 2862 partite; vince il Bianco 38.3%, patta 4.1%, vince il Nero 57.6%
- Mosse più giocate: d3 58.8%, exf6 19.0%, d4 13.2%, Nxe4 2.4%, Nge2 2.0%
- Avversario: **d3** (58.8%, 1683 partite, solida)
  - Base (mossa): Il pedone in d3 attacca il cavallo in e4, che vale più del pedone [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in d3 attacca il cavallo in e4, che vale più del pedone [[f:1]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d2d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 58,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e4c3]], compare nel 98,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"p","da":"d3","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","type":"effetto","uci":"d2d3"} [3] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","type":"migliore","uci":"d2d3"} [5] {"a":"d2d3","b":"d2d4","distacco":"minimo","pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","secondo":true,"type":"confronto"} [6] {"level":4,"percent":58.80503144654088,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR w KQkq f6","top":true,"type":"frequenza","uci":"d2d3"} [7] {"level":4,"percent":98.69281045751634,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"e4c3"} [8] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","type":"migliore","uci":"e4c3"}

## Posizione 120: 1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.42: e5 Bb4+ Bc3 Qe7 Qe2 Ng8 Nf3 Nh6 O-O O-O
  - -0.63: Nc3 d5 exd5 Bd6 Nf3 Qe7+ Be2 O-O O-O Re8
  - -0.89: Nd2 Bb4 Nf3 O-O O-O d6 Nb3 Nbd7 a3 Bc5
  - -0.91: Nf3 Bb4+ Nbd2 O-O O-O d6 Nb3 Nbd7 a3 d5
  - -1.01: Ne2 Be7 e5 d5 exf6 Bxf6 Bb5+ c6 Qc1 cxb5
- Fascia: 4904 partite; vince il Bianco 47.8%, patta 3.6%, vince il Nero 48.6%
- Mosse più giocate: e5 57.8%, Nf3 13.8%, Nc3 10.6%, Qb3 9.2%, Nd2 6.4%
- Avversario: **e5** (57.8%, 2834 partite, solida)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f6: in e5 è al sicuro, e da lì attacca il cavallo in f6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b1c3]], resta poco indietro [[f:4]][[f:5]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 57,8% delle partite [[f:6]]. Aspettati [[l:Q:f8b4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 50,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"f6","con":"n","da":"e4","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"b1c3","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":57.78955954323002,"pos":"rnbqkb1r/pppp1ppp/5n2/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":4,"percent":50.18764926646195,"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [8] {"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","type":"migliore","uci":"f8b4"}

## Posizione 121: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O

- FEN: `r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.27: d6 h3 h6 a4 O-O Re1 Ba7 Nbd2 Re8 b4
  - +0.28: Ba7 a4 O-O Re1 d6 h3 h6 b4 Re8 Nbd2
  - +0.41: O-O d4 Ba7 dxe5 Nxe4 Bd5 Nc5 b4 Ne6 Nbd2
  - +0.44: Bb6 Bg5 d6 Nbd2 O-O Bh4 Ne7 Bxf6 gxf6 d4
  - +0.48: b5 Bb3 d6 a4 b4 d4 Ba7 dxe5 Nxe5 cxb4
- Fascia: 2287 partite; vince il Bianco 47.1%, patta 5.2%, vince il Nero 47.7%
- Mosse più giocate: d6 45.6%, Ba7 22.2%, O-O 14.5%, h6 9.1%, b5 5.6%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c5a7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d7d6]] compare nel 45,6% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c4b3]]: la trovi nel 21,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f1e1]] [[f:9]], che difende il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"45cc7c3cc2","pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"nome"} [4] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"c5a7","distacco":"minimo","pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":45.60559685177088,"pos":"r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"level":4,"percent":21.920289855072465,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c4b3"} [9] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [10] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"}

## Posizione 122: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. c3

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.15: d6 Re1 a5 Nbd2 Ng4 Re2 Kh8 h3 f5 exf5
  - +0.16: d5 exd5 Nxd5 a4 a5 Re1 Bg4 Nbd2 Nb6 Bb5
  - +0.23: Bb6 Bg5 d6 Nbd2 Kh8 a4 a5 Ba2 h6 Bh4
  - +0.23: h6 b4 Bb6 a4 a6 Nbd2 d6 h3 Be6 Re1
  - +0.32: a5 d4 Bb6 dxe5 Ng4 Bf4 Qe8 Qd5 Ne7 Qd2
- Fascia: 19140 partite; vince il Bianco 50.8%, patta 5.4%, vince il Nero 43.8%
- Mosse più giocate: d6 37.0%, h6 21.7%, d5 20.8%, a6 9.6%, Bb6 2.4%
- La tua mossa: **d6** (regola: migliore)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. E lasciando d7 si apre la strada all'alfiere in c8 [[f:2]].
  - Approfondita: Ora il pedone in d6 lo difende dal cavallo in f3 [[f:1]]. La casa d7 si libera e l'alfiere in c8 ha la linea aperta [[f:2]]. L'analisi mette questa mossa al primo posto, con [[l:P:d7d5]] quasi allo stesso livello [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Bianco è [[l:Q:f1e1]], che difende con la torre il pedone in e4 dal cavallo in f6 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"d7d5","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [7] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 123: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+

- FEN: `r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O Nf4 Re1
  - +0.23: Bd7 Qe2 Be7 Nf3 Nxd5 Nxe5 c6 Bd3 Be6 O-O
  - +1.44: Nd7 Ne6 fxe6 dxe6 h5 Qe2 Bd6 Nc3 Qe7 exd7+
- Fascia: 60739 partite; vince il Bianco 46.6%, patta 4.5%, vince il Nero 49.0%
- Mosse più giocate: c6 87.3%, Bd7 12.6%, Nd7 0.1%, Nc6 0.0%, Ke7 0.0%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 ferma lo scacco e attacca l'alfiere in b5 [[f:1]][[f:2]]. Se il Bianco gioca [[l:Q:d5c6]], la tua mossa è [[l:r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:b7c6]]: riprendi il pedone [[f:3]][[f:4]].
  - Approfondita: Parare uno scacco e attaccare nello stesso momento: il pedone si mette in mezzo e intanto punta l'alfiere in b5 [[f:1]][[f:2]]. Lasciando c7, apre una strada anche alla donna in d8 [[f:5]]. Il Bianco quasi sempre gioca [[l:Q:d5c6]], e il suo pedone in c6 attacca b7 [[f:3]][[f:6]]. Se il Bianco gioca [[l:Q:d5c6]], la tua mossa è [[l:r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:b7c6]]: riprendi il pedone e torni ad attaccare l'alfiere [[f:4]][[f:7]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [3] {"level":2,"percent":96.60125172377214,"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d5c6"} [4] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [5] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [6] {"kind":"attacca","params":{"casa":"b7","con":"p","da":"c6","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [7] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"}

## Posizione 124: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Bxf7+ Kxf7 6. Nxe4

- FEN: `r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 35, fonte `lichess-eval-archive`:
  - -1.25: d5 Ng3 e4 Ng1 h5 d4 exd3 Qxd3 Qe8+ N1e2
  - -0.25: Kg8 c4 h6 Nc3 Bc5 d3 d6 O-O Kh7 Be3
  - -0.04: Be7 d4 d5 Neg5+ Kg8 dxe5 h6 Nh3 Bxh3 gxh3
- Fascia: 21614 partite; vince il Bianco 37.8%, patta 4.6%, vince il Nero 57.6%
- Mosse più giocate: d5 87.7%, Be7 7.5%, h6 3.7%, d6 0.4%, Kg8 0.3%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca il cavallo in e4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:4]].
  - Approfondita: Il pedone in d5 attacca il cavallo in e4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f7g8]], la differenza è sensibile [[f:5]][[f:6]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'87,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e4g5]], che compare nel 45,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e4g3]] [[f:9]], che mette al sicuro il cavallo [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","type":"effetto","uci":"d7d5"} [4] {"pos":"r1bq1b1r/ppp2kpp/2n5/3pp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQ -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"f7g8","distacco":"sensibile","pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":87.6700286851115,"pos":"r1bq1b1r/pppp1kpp/2n5/4p3/4N3/5N2/PPPP1PPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":45.205045653665486,"pos":"r1bq1b1r/ppp2kpp/2n5/3pp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e4g5"} [9] {"pos":"r1bq1b1r/ppp2kpp/2n5/3pp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQ -","type":"migliore","uci":"e4g3"} [10] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"d5","con":"p","da":"e4","pezzo":"n"},"pos":"r1bq1b1r/ppp2kpp/2n5/3pp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQ -","type":"effetto","uci":"e4g3"}

## Posizione 125: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5

- FEN: `r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.47: Be7 Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re2 Nf5 c3
  - +0.47: Nxe5 Bf1 Be7 Rxe5 O-O d4 Bf6 Re2 Nf5 d5
  - +3.38: Ne7 Qf3 f6 Qh5+ g6 Nxg6 hxg6 Qxh8 Nxb5 Qxf6
  - +4.75: Qe7 Nxc6 dxc6 Rxe7+ Bxe7 Be2 Be6 d3 O-O-O Bf4
  - +4.97: Ne4 Rxe4 Be7 d4 O-O Nc3 d5 Nxc6 bxc6 Bxc6
- Fascia: 8283 partite; vince il Bianco 43.2%, patta 12.4%, vince il Nero 44.5%
- Mosse più giocate: Be7 51.0%, Nxe5 48.0%, Nxb5 0.7%, Ne7 0.1%, a6 0.0%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c6e5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8e7]] compare nel 51% delle partite [[f:6]]. Aspettati [[l:Q:b5f1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 41,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c6e5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":50.98394301581553,"pos":"r1bqkb1r/pppp1ppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":41.76735370765222,"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"b5f1"} [8] {"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"}

## Posizione 126: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Bxc6

- FEN: `r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.13: dxc6 Nxe5 Be7 h3 O-O Nc3 Re8 d3 Be6 Nf3
  - +0.62: bxc6 Nxe5 Be7 Qe2 Bb7 Nd3 Ba6 Nc3 Bxd3 Qxd3
  - +4.72: Be7 Bd5 c6 Bb3 Nf5 Nxe5 d5 d4 O-O Nf3
  - +5.06: a5 Nxe5 Be7 Ba4 O-O d4 b5 Bb3 a4 Bd5
  - +5.21: e4 Bxe4 Nxe4 d3 Be7 dxe4 O-O Qd3 d6 Nc3
- Fascia: 5553 partite; vince il Bianco 38.5%, patta 7.5%, vince il Nero 54.0%
- Mosse più giocate: dxc6 94.6%, bxc6 5.2%, Be7 0.1%, e4 0.0%
- La tua mossa: **dxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b7c6]], la differenza è sensibile [[f:5]][[f:6]]. [[l:P:d7c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 94,6% delle partite [[f:7]]. Aspettati [[l:Q:f3e5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'81,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"d7c6"} [4] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":94.63353142445526,"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"level":4,"percent":81.76522506619594,"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"}

## Posizione 127: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6

- FEN: `r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: dxc6 dxe5 Nf5 Qxd8+ Kxd8 Rd1+ Ke8 Nc3 Ne7 a4
  - +0.73: bxc6 dxe5 Nf5 Bg5 Be7 Bxe7 Nxe7 Nc3 O-O Ne4
  - +1.81: e4 Bg5 f6 Bd5 c6 Bb3 fxg5 Ne5 Qf6 Nd2
  - +4.10: exd4 Bd5 Be7 Re1 O-O Rxe7 Qxe7 Bg5 Qe8 Qd3
  - +4.23: Be7 Bd5 exd4 Re1 O-O Rxe7 Qxe7 Bg5 Qe8 Qd3
- Fascia: 4885 partite; vince il Bianco 40.8%, patta 10.2%, vince il Nero 49.0%
- Mosse più giocate: dxc6 91.1%, bxc6 8.6%, e4 0.2%, Nb5 0.0%
- La tua mossa: **dxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b7c6]], che resta più indietro [[f:5]][[f:6]]. [[l:P:d7c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 91,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d4e5]], compare nell'84,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d7c6"} [4] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":91.11566018423746,"pos":"r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"level":4,"percent":84.668911335578,"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"d4e5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d4e5"}

## Posizione 128: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. O-O Nd4 6. Nxd4

- FEN: `r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - 0.00: Bxd4 Bc4 c6 c3 Bb6 Qf3 d6 Qg3 Nh5 Qf3
  - +1.18: exd4 e5 Nd5 Qg4 Kf8 Qh5 c6 Bc4 d6 Nd2
  - +1.97: a6 Nf5 g6 Ng7+ Kf8 Bh6 Kg8 Bc4 Bf8 f4
  - +3.10: c6 Nf5 d5 Nxg7+ Ke7 Qf3 Qd6 d4 Bxd4 Bd3
  - +4.00: O-O Nf3 c6 Ba4 Ng4 Bb3 Kh8 h3 f5 Bg5
- Fascia: 1038 partite; vince il Bianco 27.8%, patta 4.5%, vince il Nero 67.6%
- Mosse più giocate: Bxd4 97.7%, exd4 2.2%, Ng4 0.1%
- La tua mossa: **Bxd4** (regola: migliore)
  - Base (mossa): Il Nero prende in d4 un cavallo con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un cavallo con l'alfiere e il materiale dei due colori torna uguale: da lì l'alfiere difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e5d4]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 97,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c2c3]], compare nell'89,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"b","preso":"n","riprende":"no"},"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c5d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"b","da":"d4","pezzo":"p","stato":"scoperto"},"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c5d4"} [3] {"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"e5d4","distacco":"sensibile","pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":97.6878612716763,"pos":"r1bqk2r/pppp1ppp/5n2/1Bb1p3/3NP3/3P4/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c5d4"} [7] {"level":4,"percent":89.76608187134502,"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c2c3"}

## Posizione 129: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. Bd3

- FEN: `r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: d5 Nc3 Bd6 O-O O-O Bg5 h6 Bh4 Rb8 Re1
  - +0.36: g6 Bg5 d6 Qf3 Be7 Nc3 O-O O-O Rb8 b3
  - +0.43: d6 Nc3 g6 e5 dxe5 Qf3 Bd7 Bg5 Be7 O-O-O
  - +0.52: Bb4+ c3 Be7 e5 Nd5 O-O O-O Nd2 d6 Nf3
  - +0.63: Bd6 O-O O-O Re1 Re8 Nd2 a5 h3 Bb7 Nc4
- Fascia: 10685 partite; vince il Bianco 44.0%, patta 7.4%, vince il Nero 48.6%
- Mosse più giocate: d5 46.1%, Bc5 34.2%, d6 6.6%, Be7 4.5%, Bb4+ 3.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in d3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 46,1% delle partite [[f:7]]. Aspettati [[l:Q:e4d5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 44,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"d3","da":"d5","pezzo":"b"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"r1bqkb1r/p1p2ppp/2p2n2/3p4/4P3/3B4/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"g7g6","distacco":"piccolo","pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":46.083294337856806,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/3B4/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":44.75070936359951,"pos":"r1bqkb1r/p1p2ppp/2p2n2/3p4/4P3/3B4/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [9] {"pos":"r1bqkb1r/p1p2ppp/2p2n2/3p4/4P3/3B4/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4d5"}

## Posizione 130: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5

- FEN: `r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: Qe7 Qe2 Nd5 c4 Ba6 b3 g6 Ba3 Nb4 Bb2
  - +0.32: Nd5 c4 Nb6 Be3 d5 exd6 cxd6 Bd3 d5 O-O
  - +0.66: Ne4 Nd2 Nxd2 Bxd2 d5 Bd3 Qh4 Be3 Bb4+ c3
- Fascia: 10004 partite; vince il Bianco 46.7%, patta 6.4%, vince il Nero 46.9%
- Mosse più giocate: Qe7 52.2%, Nd5 43.5%, Ne4 3.5%, Ng8 0.6%, Ng4 0.2%
- La tua mossa: **Qe7** (regola: migliore)
  - Base (mossa): La donna in e7 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La donna in e7 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:f6d5]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d8e7]] compare nel 52,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d1e2]], compare nell'85,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"q","da":"e7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8e7"} [2] {"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8e7"} [4] {"a":"d8e7","b":"f6d5","distacco":"piccolo","pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":52.21911235505797,"pos":"r1bqkb1r/p1pp1ppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [6] {"level":4,"percent":85.72520542709726,"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1e2"} [7] {"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"}

## Posizione 131: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6

- FEN: `r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.08: bxc6 Bd3 d5 Bd2 O-O O-O a5 Re1 Re8 a3
  - +0.39: Bxc3+ bxc3 bxc6 Bd3 O-O O-O Re8 Re1 d6 Bg5
  - +0.58: dxc6 Qxd8+ Kxd8 Bd2 Be6 Be2 Re8 a3 Bf8 f4
  - +6.60: O-O Nxd8 Bxc3+ bxc3 Rxd8 f3 d6 c4 Be6 Qd2
- Fascia: 29755 partite; vince il Bianco 45.1%, patta 8.4%, vince il Nero 46.5%
- Mosse più giocate: bxc6 86.6%, Bxc3+ 9.5%, dxc6 3.8%, b6 0.1%, b5 0.0%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b4c3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b7c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 75,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:f1d3]], compare nel 30,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7c6"} [6] {"a":"b7c6","b":"b4c3","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":75.25950143032284,"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"level":2,"percent":30.542332885796817,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 132: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. bxc3

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.15: Ba5 O-O Bb6 a4 d6 Nbd2 Na5 e5 Ne7 exd6
  - +0.46: Bf8 O-O d6 Na3 Nh6 Bb3 Be7 Bxh6 gxh6 Nc2
  - +0.50: Bc5 Bxf7+ Kxf7 Qd5+ Kf8 Qxc5+ Qe7 Qe3 Nf6 e5
- Fascia: 17637 partite; vince il Bianco 52.4%, patta 3.8%, vince il Nero 43.9%
- Mosse più giocate: Ba5 64.9%, Bc5 14.4%, Be7 13.1%, Bd6 3.8%, Qf6 2.0%
- La tua mossa: **Ba5** (regola: migliore)
  - Base (mossa): L'alfiere era sotto il tiro del pedone in c3: in a5 si mette al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del pedone in c3: in a5 si mette al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b4f8]], la differenza è sensibile [[f:3]][[f:4]]. [[l:P:b4a5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e1g1]], compare nel 56,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"c3","con":"p","da":"b4","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b4a5"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","type":"migliore","uci":"b4a5"} [4] {"a":"b4a5","b":"b4f8","distacco":"sensibile","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":44.208523592085236,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2P2N2/P4PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b4a5"} [6] {"level":3,"percent":56.39520040847587,"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 133: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. O-O

- FEN: `r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Nf6 e5 d5 exf6 dxc4 fxg7 Rg8 Qxd8+ Nxd8 Nxc3
  - +0.12: d6 a3 Bc5 b4 Bb6 Qb3 Be6 Bxe6 fxe6 Qxe6+
  - +0.31: cxb2 Bxb2 Nf6 e5 Nh5 Nbd2 O-O Ne4 d5 exd6
- Fascia: 9118 partite; vince il Bianco 53.8%, patta 4.3%, vince il Nero 41.8%
- Mosse più giocate: Nge7 21.5%, d6 20.6%, Nf6 20.3%, cxb2 19.3%, c2 4.5%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:g8f6]] si vede nel 20,3% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e4e5]], compare nel 52,9% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [4] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"d7d6","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":20.267602544417635,"pos":"r1bqk1nr/pppp1ppp/2n5/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"g8f6"} [9] {"level":4,"percent":52.87069395906141,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"e4e5"} [10] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"e4e5"}

## Posizione 134: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 f5 6. d3

- FEN: `rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.13: Nxc3 bxc3 d4 g3 Nc6 Bg2 dxc3 Ne2 Nd4 Nxd4
  - +1.07: d4 dxe4 dxc3 exf5 Qh4+ g3 Qd4 Be3 Qxe5 O-O-O
  - +1.69: Nc5 Qxd5 Qxd5 Nxd5 Ne6 c3 c5 Nf3 Nc6 Be2
  - +2.27: Be7 dxe4 fxe4 Qh5+ g6 Qh6 Bf8 Qf4 Bg7 Qg3
- Fascia: 1683 partite; vince il Bianco 42.9%, patta 3.8%, vince il Nero 53.3%
- Mosse più giocate: Nxc3 98.7%, Ng5 0.6%, Bb4 0.2%, d4 0.2%, Nc5 0.2%
- La tua mossa: **Nxc3** (regola: migliore)
  - Base (mossa): Il Nero prende in c3 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende il pedone in d5, che la donna in f3 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende il pedone in d5, che la donna in f3 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d5d4]], che resta più indietro [[f:4]][[f:5]]. [[l:P:e4c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 98,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b2c3]], compare nel 99,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","type":"effetto","uci":"e4c3"} [2] {"kind":"difende","params":{"attaccante":"f3","casa":"d5","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","type":"effetto","uci":"e4c3"} [3] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","type":"migliore","uci":"e4c3"} [5] {"a":"e4c3","b":"d5d4","distacco":"sensibile","pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":98.69281045751634,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/4n3/2NP1Q2/PPP3PP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"e4c3"} [7] {"level":4,"percent":99.93979530403372,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 135: 1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5

- FEN: `rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.38: Bb4+ Bc3 Qe7 Qe2 Ng8 Nf3 Nh6 O-O O-O Qe4
  - -0.26: d5 exf6 Bb4+ Bc3 Bxc3+ Nxc3 dxc4 fxg7 Rg8 Qf3
  - -0.07: Ne4 Bxf7+ Kxf7 Qd5+ Ke8 Qxe4 Qg5 Nh3 Qg6 Qe3
- Fascia: 2931 partite; vince il Bianco 49.2%, patta 3.6%, vince il Nero 47.2%
- Mosse più giocate: Bb4+ 50.2%, d5 17.4%, Qe7 14.4%, Ne4 8.8%, Ng8 8.1%
- La tua mossa: **Bb4+** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì dà scacco al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì dà scacco al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8b4]] compare nel 50,2% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1c3]]: la trovi nel 47,1% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b2c3]] [[f:9]], che attacca l'alfiere in b4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"scacco","params":{"da":"b4","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"rnbqk2r/pppp1ppp/5n2/4P3/1bB5/8/PB3PPP/RN1QK1NR w KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":50.18764926646195,"pos":"rnbqkb1r/pppp1ppp/5n2/4P3/2B5/8/PB3PPP/RN1QK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":47.11080897348742,"pos":"rnbqk2r/pppp1ppp/5n2/4P3/1bB5/8/PB3PPP/RN1QK1NR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqk2r/pppp1ppp/5n2/4P3/1bB5/8/PB3PPP/RN1QK1NR w KQkq -","type":"migliore","uci":"b2c3"} [10] {"kind":"attacca","params":{"casa":"b4","con":"b","da":"c3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqk2r/pppp1ppp/5n2/4P3/1bB5/8/PB3PPP/RN1QK1NR w KQkq -","type":"effetto","uci":"b2c3"}

## Posizione 136: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6

- FEN: `r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: Re1 h6 Nbd2 O-O Nf1 Be6 Bxe6 fxe6 Be3 Bxe3
  - +0.18: a4 Ba7 b4 O-O Nbd2 Ne7 Re1 Ng6 d4 c6
  - +0.17: b4 Ba7 a4 O-O Nbd2 Be6 Bxe6 fxe6 h3 Qe8
  - +0.13: Nbd2 Ba7 Bb3 h6 Re1 Be6 Nf1 O-O h3 Re8
- Fascia: 3864 partite; vince il Bianco 45.8%, patta 6.0%, vince il Nero 48.2%
- Mosse più giocate: Bb3 21.9%, a4 19.9%, h3 12.8%, b4 12.6%, d4 7.2%
- Avversario: **Bb3** (21.9%, 847 partite, solida)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. La prima scelta dell'analisi è [[l:P:f1e1]], con una differenza piccola rispetto a questa [[f:2]][[f:3]]. [[l:P:c4b3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 21,9% delle partite [[f:4]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c5a7]]: la trovi nel 33,5% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:6]], che arrocca [[f:7]].
  - Fatti: [1] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [3] {"a":"f1e1","b":"c4b3","distacco":"piccolo","pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","secondo":false,"type":"confronto"} [4] {"level":4,"percent":21.920289855072465,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c4b3"} [5] {"level":4,"percent":33.54148082069581,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c5a7"} [6] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [7] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"}

## Posizione 137: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. O-O O-O 6. c3 d6

- FEN: `r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: Re1 Bb6 h3 a5 Nbd2 Be6 Bb5 Ne7 d4 c6
  - +0.11: h3 a5 Re1 h6 Bb5 Ba7 Nbd2 Ne7 d4 Ng6
  - +0.07: a4 a5 h3 h6 Nbd2 Be6 Re1 Ba7 Bb3 Qd7
- Fascia: 11372 partite; vince il Bianco 47.9%, patta 5.7%, vince il Nero 46.5%
- Mosse più giocate: h3 29.4%, Nbd2 12.3%, a4 12.1%, Bg5 10.8%, b4 10.5%
- Fine della linea: copertura

## Posizione 138: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6

- FEN: `r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.12: dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 Nc3 O-O Be2 f5
  - -1.27: Be2 cxd5 Nf3 Nc6 d4 e4 Ne5 Bd6 Nxc6 bxc6
  - -1.73: Bd3 cxd5 Be2 Bd6 d3 O-O O-O h6 Nf3 Qc7
  - -1.77: Bf1 cxd5 Be2 Bd6 d3 O-O O-O h6 Nf3 Qc7
  - -2.15: Ba4 h6 Nf3 e4 dxc6 bxc6 Ng1 Bc5 d4 exd3
- Fascia: 52996 partite; vince il Bianco 46.6%, patta 4.3%, vince il Nero 49.1%
- Mosse più giocate: dxc6 99.6%, Ba4 0.1%, Be2 0.1%, d6 0.1%, Bd3 0.1%
- Avversario: **dxc6** (99.6%, 52778 partite, solida)
  - Base (mossa): Il Bianco prende in c6, e il suo pedone ora guarda b7 [[f:1]][[f:2]]. La tua mossa è [[l:Q:b7c6]]: ti riprendi il pedone [[f:3]].
  - Approfondita: Il pedone bianco entra in c6 e da lì punta b7 [[f:1]]. Se prendesse in b7, non potresti riprendere perché la presa darebbe scacco [[f:2]]. Per questo si riprende subito con [[l:Q:b7c6]], come succede in nove partite su dieci [[f:4]][[f:3]]. Il nuovo pedone in c6 attacca l'alfiere in b5 [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [2] {"kind":"attacca","params":{"casa":"b7","con":"p","da":"c6","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [3] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"level":2,"percent":90.2364003866772,"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [5] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"}

## Posizione 139: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Bxf7+ Kxf7 6. Nxe4 d5

- FEN: `r1bq1b1r/ppp2kpp/2n5/3pp3/4N3/5N2/PPPP1PPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -1.58: Ng3 e4 Ng1 h5 d4 exd3 Qxd3 Qe7+ Qe3 Nd4
  - -2.15: Nc3 e4 Ng1 Bf5 d4 exd3 cxd3 Nb4 Qf3 Nxd3+
  - -2.23: Neg5+ Kg8 d4 h6 Nh3 Bg4 dxe5 Nxe5 Nf4 c6
  - -3.56: Nfg5+ Ke8 d3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h5
  - -3.75: d3 dxe4 Ng5+ Kg8 Nxe4 Bf5 c3 Qd5 Qf3 Qd7
- Fascia: 18947 partite; vince il Bianco 36.7%, patta 4.4%, vince il Nero 58.9%
- Mosse più giocate: Neg5+ 45.2%, Ng3 32.4%, Nc3 16.6%, Nfg5+ 5.1%, Nxe5+ 0.6%
- Fine della linea: copertura

## Posizione 140: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7

- FEN: `r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-cloud-eval`:
  - +0.17: Bf1 Nxe5 Rxe5 O-O d4 Bf6 Re2 b6 Re1 Bb7
  - 0.00: Nxc6 dxc6 Bf1 Be6 c3 Qd7 d4 O-O-O a4 Rhe8
  - 0.00: Ba4 Nxe5 Rxe5 O-O d4 Nc4 Re1 d5 Nd2 c6
  - -0.01: Bd3 Nxe5 Rxe5 O-O Re1 Ne8 c4 d5 Nc3 dxc4
  - -0.04: a4 Nxe5 Rxe5 Nxb5 axb5 O-O Nc3 d6 Re4 Re8
- Fascia: 4221 partite; vince il Bianco 40.0%, patta 13.9%, vince il Nero 46.1%
- Mosse più giocate: Bf1 41.8%, Nxc6 28.2%, Bxc6 10.4%, Ba4 7.9%, Nc3 4.1%
- Avversario: **Bf1** (41.8%, 1763 partite, solida)
  - Base (mossa): L'alfiere era sotto il tiro del cavallo in d6: in f1 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del cavallo in d6: in f1 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:e5c6]], resta poco indietro [[f:3]][[f:4]]. [[l:P:b5f1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 41,8% delle partite [[f:5]]. Aspettati [[l:Q:c6e5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 70,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f1","attaccante":"d6","con":"n","da":"b5","pezzo":"b"},"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b5f1"} [2] {"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"} [4] {"a":"b5f1","b":"e5c6","distacco":"piccolo","pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":41.76735370765222,"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"b5f1"} [6] {"level":4,"percent":70.41484716157204,"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","top":true,"type":"frequenza","uci":"c6e5"} [7] {"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","type":"migliore","uci":"c6e5"}
- Avversario: **Nxc6** (28.2%, 1192 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:b5f1]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:e5c6]] si vede nel 28,2% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d7c6]], compare nel 96,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"e5c6"} [2] {"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"} [4] {"a":"b5f1","b":"e5c6","distacco":"piccolo","pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":28.23975361288794,"pos":"r1bqk2r/ppppbppp/2nn4/1B2N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"frequenza","uci":"e5c6"} [6] {"level":4,"percent":96.63865546218487,"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"d7c6"}

## Posizione 141: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Bxc6 dxc6

- FEN: `r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.16: Nxe5 Be7 h3 O-O d3 Re8 Nc3 Be6 Nf3 Nf5
  - -0.21: Nc3 Be7 Nxe5 O-O h3 Re8 d3 Be6 Nf3 Nf5
  - -0.24: h3 f6 Nc3 Be7 d4 exd4 Qxd4 O-O Bf4 Re8
  - -0.25: c3 a5 Nxe5 Be7 d4 O-O Bf4 a4 a3 Re8
  - -0.30: Rxe5+ Be7 Nc3 O-O Re1 Re8 d3 Bf8 Rxe8 Qxe8
- Fascia: 5665 partite; vince il Bianco 37.1%, patta 7.4%, vince il Nero 55.4%
- Mosse più giocate: Nxe5 81.8%, Rxe5+ 14.9%, d4 3.1%, Qe2 0.1%, Nc3 0.1%
- Avversario: **Nxe5** (81.8%, 4632 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in e5 e il conto del materiale torna uguale [[f:1]]. Con questa mossa il cavallo in e5 mette sotto tiro il pedone in c6, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo prende il pedone in e5 e il conto del materiale torna uguale [[f:1]]. Con questa mossa il cavallo in e5 mette sotto tiro il pedone in c6, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:2]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f3e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'81,8% delle partite [[f:7]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 92,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [2] {"kind":"attacca","params":{"casa":"c6","con":"n","da":"e5","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"f3e5"} [4] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":81.76522506619594,"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/8/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"level":4,"percent":92.81565928156593,"pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"f8e7"}

## Posizione 142: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6

- FEN: `r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.13: dxe5 Nf5 Qxd8+ Kxd8 h3 Be7 Nc3 Nh4 Nxh4 Bxh4
  - -0.08: Bg5 f6 dxe5 fxg5 exd6 cxd6 Re1+ Be7 Qe2 Kf7
  - -0.27: Nxe5 Be7 Re1 O-O Bf4 Re8 Nd2 Bf8 c3 Be6
  - -0.59: Re1 e4 Nbd2 f5 Ne5 Be6 f3 Nf7 Ndc4 Qh4
  - -0.73: Nc3 e4 Re1 f5 Bg5 Be7 Bxe7 Qxe7 Ne5 O-O
- Fascia: 4455 partite; vince il Bianco 39.5%, patta 10.5%, vince il Nero 50.0%
- Mosse più giocate: dxe5 84.7%, Nxe5 13.0%, Re1 2.2%, Bg5 0.1%, Qe2 0.1%
- Avversario: **dxe5** (84.7%, 3772 partite, solida)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone attacca il cavallo in d6, che vale più del pedone [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone attacca il cavallo in d6, che vale più del pedone [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c1g5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d4e5]] compare nell'84,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d6f5]], compare nel 93,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d4e5"} [2] {"kind":"attacca","params":{"casa":"d6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d4e5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d4e5"} [4] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d4e5"} [6] {"a":"d4e5","b":"c1g5","distacco":"piccolo","pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":84.668911335578,"pos":"r1bqkb1r/ppp2ppp/2pn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"d4e5"} [8] {"level":4,"percent":93.46960445978232,"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d6f5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d6f5"}

## Posizione 143: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. O-O Nd4 6. Nxd4 Bxd4

- FEN: `r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - 0.00: c3 Bb6 Ba4 c6 Na3 d6 Nc4 Bc7 Bb3 h6
  - 0.00: h3 c6 Ba4 d6 Nd2 O-O c3 Bb6 Nf3 h6
  - 0.00: Ba4 c6 Nd2 d6 c3 Bb6 Nc4 Bc7 Bb3 h6
  - 0.00: Bc4 c6 c3 Bb6 Bb3 d5 exd5 Nxd5 Qe2 O-O
  - 0.00: Nd2 c6 Ba4 d6 c3 Bb6 Nc4 Bc7 Bb3 h6
- Fascia: 1026 partite; vince il Bianco 28.2%, patta 4.6%, vince il Nero 67.3%
- Mosse più giocate: c3 89.8%, Nd2 3.9%, Nc3 1.8%, Bc4 1.1%, Bg5 0.9%
- Avversario: **c3** (89.8%, 921 partite, solida)
  - Base (mossa): Il pedone in c3 attacca l'alfiere in d4, che vale più del pedone [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in c3 attacca l'alfiere in d4, che vale più del pedone [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:h2h3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c2c3]] compare nell'89,8% delle partite [[f:6]]. Aspettati [[l:Q:d4b6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 96,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"c3","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c2c3"} [3] {"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"h2h3","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":89.76608187134502,"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/3P4/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c2c3"} [7] {"level":4,"percent":96.08695652173913,"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d4b6"} [8] {"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d4b6"}

## Posizione 144: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. Bd3 d5

- FEN: `r1bqkb1r/p1p2ppp/2p2n2/3p4/4P3/3B4/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.06: exd5 cxd5 O-O Be7 c4 d4 Nd2 O-O Ne4 Nxe4
  - 0.00: Nc3 Bd6 O-O O-O Bg5 h6 Bh4 Rb8 Re1 g5
  - -0.08: Qe2 dxe4 Nc3 Bb4 Bxe4 O-O Bxc6 Rb8 O-O Qd6
  - -0.10: Nd2 Bc5 O-O O-O h3 Re8 exd5 cxd5 b3 Bd4
  - -0.15: O-O dxe4 Qe1 Qe7 Qc3 Qc5 Re1 Be6 Bxe4 Nxe4
- Fascia: 4934 partite; vince il Bianco 38.0%, patta 8.4%, vince il Nero 53.7%
- Mosse più giocate: exd5 44.8%, e5 38.1%, O-O 5.1%, Nc3 4.4%, Qe2 4.0%
- Fine della linea: copertura

## Posizione 145: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7

- FEN: `r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Qe2 Nd5 c4 Ba6 b3 g6 Ba3 Nb4 Bb2 Bg7
  - -0.54: Qd4 d6 Nd2 Nd5 Nc4 f6 f4 g6 Be2 dxe5
  - -0.71: f4 d6 Qf3 Bd7 Be2 dxe5 O-O e4 Qf2 Nd5
  - -0.90: Bf4 Nd5 Bg3 Qb4+ Nd2 Qxb2 Rb1 Qd4 Rb3 Be7
  - -1.31: Be2 Qxe5 O-O Bd6 g3 O-O Nc3 Re8 Bf4 Qe7
- Fascia: 5233 partite; vince il Bianco 40.6%, patta 7.4%, vince il Nero 52.0%
- Mosse più giocate: Qe2 85.7%, Bf4 5.6%, f4 4.0%, Be2 2.7%, Qd4 0.7%
- Avversario: **Qe2** (85.7%, 4486 partite, solida)
  - Base (mossa): La donna in e2 difende il pedone in e5, che la donna in e7 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in e2 difende il pedone in e5, che la donna in e7 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], che resta più indietro [[f:4]][[f:5]]. [[l:P:d1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'85,7% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f6d5]], compare nel 98,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"e7","casa":"e5","chi":"q","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"e2","pezzo":"q"},"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"} [3] {"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"} [5] {"a":"d1e2","b":"d1d4","distacco":"sensibile","pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":85.72520542709726,"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1e2"} [7] {"level":4,"percent":98.82222222222222,"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"f6d5"}

## Posizione 146: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6

- FEN: `r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Bd3 O-O O-O d5 exd5 cxd5 h3 c6 Qf3 Re8
  - -0.03: Bd2 Qe7 Bd3 Bxc3 bxc3 d5 O-O dxe4 Re1 O-O
  - -0.12: f3 Qe7 Be2 d5 O-O O-O Bd3 Bxc3 bxc3 Re8
  - -0.13: Bg5 h6 Bh4 O-O Bd3 d5 O-O Bxc3 bxc3 dxe4
  - -0.14: Be2 O-O e5 Nd5 Bd2 Nxc3 bxc3 Ba3 O-O Re8
- Fascia: 29331 partite; vince il Bianco 43.4%, patta 8.4%, vince il Nero 48.1%
- Mosse più giocate: Bd3 75.7%, Bd2 7.2%, Bg5 4.5%, e5 3.6%, Qd4 3.1%
- Avversario: **Bd3** (75.7%, 22206 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c1d2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 30,5% delle partite [[f:7]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 46,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che sfida il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"a":"f1d3","b":"c1d2","distacco":"minimo","pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":30.542332885796817,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":2,"percent":46.65605095541402,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 147: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. bxc3 Ba5

- FEN: `r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - -0.12: O-O Bb6 a4 d6 Qb3 Be6 Bxe6 fxe6 Nbd2 Qd7
  - -0.47: Qb3 Qe7 O-O Nf6 Nbd2 O-O Re1 Ne5 Nxe5 Qxe5
  - -0.65: Ba3 Nge7 Ng5 d5 Bb3 Ne5 f4 Bg4 Bxe7 Qxe7
- Fascia: 11623 partite; vince il Bianco 45.4%, patta 3.9%, vince il Nero 50.6%
- Mosse più giocate: O-O 61.9%, Qb3 16.7%, Ng5 6.4%, Qd5 6.0%, Ba3 4.2%
- Avversario: **O-O** (61.9%, 7191 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1b3]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 61,9% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 29,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:a5b6]] [[f:7]], che controlla la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d1b3","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":61.8687085950271,"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":29.654696132596687,"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"a5b6"} [8] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"a5b6"}

## Posizione 148: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. O-O Nf6

- FEN: `r1bqk2r/pppp1ppp/2n2n2/8/1bB1P3/2p2N2/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - -0.11: e5 d5 exf6 dxc4 fxg7 Rg8 Qxd8+ Nxd8 Nxc3 Bxc3
  - -0.15: a3 Be7 Nxc3 d6 h3 Ne5 Nxe5 dxe5 Qf3 Bc5
  - -0.16: bxc3 Bc5 e5 d5 Bb3 Ng8 Bxd5 Nge7 Bb3 Qxd1
  - -0.18: Nxc3 O-O Nd5 Be7 Re1 d6 h3 Ne5 Nxe5 dxe5
  - -0.52: Qb3 O-O e5 Ne4 Nxc3 Bxc3 bxc3 Na5 Bxf7+ Rxf7
- Fascia: 2003 partite; vince il Bianco 44.8%, patta 5.2%, vince il Nero 49.9%
- Mosse più giocate: e5 52.9%, bxc3 25.1%, a3 11.6%, Nxc3 6.2%, Qb3 2.1%
- Fine della linea: copertura

## Posizione 149: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 f5 6. d3 Nxc3

- FEN: `rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - -0.18: bxc3 d4 Be2 Nc6 Qg3 Be6 c4 Qd7 Rb1 O-O-O
  - -1.68: Qf4 Nb5 a4 Nd6 exd6 Bxd6 Qe3+ Kf7 Be2 Nd7
  - -2.92: Nh3 Qh4+ g3 Qg4 Bg2 Qxf3 Bxf3 Nb5 Bxd5 c5
- Fascia: 1661 partite; vince il Bianco 42.4%, patta 3.9%, vince il Nero 53.7%
- Mosse più giocate: bxc3 99.9%, b3 0.1%
- Avversario: **bxc3** (99.9%, 1660 partite, solida)
  - Base (mossa): Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d4 al centro [[f:1]][[f:2]]. La casa b2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d4 al centro [[f:1]][[f:2]]. La casa b2 si libera e si allunga la linea davanti all'alfiere in c1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f3f4]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b2c3]] compare nel 99,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d5d4]], compare nel 74,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","type":"migliore","uci":"b2c3"} [6] {"a":"b2c3","b":"f3f4","distacco":"sensibile","pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.93979530403372,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2nP1Q2/PPP3PP/R1B1KBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"level":4,"percent":74.21686746987952,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"d5d4"} [9] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","type":"migliore","uci":"d5d4"}

## Posizione 150: 1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Nf6 6. e5 Bb4+

- FEN: `rnbqk2r/pppp1ppp/5n2/4P3/1bB5/8/PB3PPP/RN1QK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.47: Bc3 Qe7 Qe2 Ng8 Nf3 Nh6 O-O O-O Qe4 d5
  - -0.99: Nc3 d5 exf6 Qxf6 Bb5+ c6 Ne2 cxb5 O-O Nc6
  - -1.24: Kf1 d5 exf6 dxc4 Qxd8+ Kxd8 a3 Ba5 fxg7 Rg8
  - -1.60: Nd2 d5 exf6 dxc4 fxg7 Rg8 Rc1 Be6 Nf3 Qd3
  - -2.50: Ke2 d5 a3 dxc4 exf6 Qxd1+ Kxd1 Ba5 fxg7 Rg8
- Fascia: 1471 partite; vince il Bianco 42.4%, patta 3.7%, vince il Nero 53.8%
- Mosse più giocate: Nc3 47.1%, Nd2 35.9%, Kf1 11.4%, Bc3 5.6%
- Fine della linea: copertura

## Posizione 151: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3

- FEN: `r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.03: O-O Re1 Ng4 Re2 Qf6 Nbd2 Nh6 Nf1 Bg4 Rc2
  - +0.12: h6 Re1 O-O h3 Ba7 Nbd2 Be6 Nf1 d5 exd5
  - +0.12: Ba7 Nbd2 O-O h3 h6 Re1 Be6 Nf1 d5 exd5
  - +0.13: Be6 d4 Bxb3 Qxb3 Bb6 Bg5 h6 Bxf6 Qxf6 d5
  - +0.14: Bd7 a4 h6 Nbd2 O-O Re1 Be6 Bxe6 fxe6 Nf1
- Fascia: 1121 partite; vince il Bianco 47.0%, patta 6.2%, vince il Nero 46.7%
- Mosse più giocate: Ba7 33.5%, h6 23.1%, O-O 15.2%, Bg4 14.5%, Be6 7.0%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e8g8]] si gioca nel 15,2% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1d2]]: la trovi nel 37,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:a2a4]] [[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":15.165031222123105,"pos":"r1bqk2r/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":37.44292237442922,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 152: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6

- FEN: `r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: bxc6 Bd3 Nd5 h4 h6 Qh5 Qf6 Ne4 Qe6 Ng5
  - +0.39: Nxc6 d3 Bc5 O-O O-O Bxc6 bxc6 Nd2 h6 Ngf3
  - +3.67: Ke7 Qe2 Nxc6 Bxc6 bxc6 Qxe5+ Be6 O-O Qd5 Re1
  - +4.20: Nd7 cxd7+ Bxd7 Nxf7 Kxf7 Qf3+ Ke8 Qh5+ g6 Qxe5+
  - +5.71: Bd7 cxd7+ Nxd7 Qg4 Nc6 Bc4 f5 Qxf5 Qf6 Qxf6
- Fascia: 52776 partite; vince il Bianco 46.7%, patta 4.3%, vince il Nero 49.0%
- Mosse più giocate: bxc6 96.9%, Nxc6 3.0%, b6 0.1%, Qd5 0.0%, a6 0.0%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Riprendi il pedone in c6 e intanto attacchi l'alfiere in b5 [[f:1]][[f:2]]. Due risultati con una sola mossa, mica male [[f:1]][[f:2]].
  - Approfondita: Che bella ripresa: il pedone torna in c6 e da lì costringe l'alfiere in b5 a occuparsi di sé [[f:1]][[f:2]]. Lasciando b7, fa anche spazio all'alfiere in c8 [[f:3]]. La risposta più comune è [[l:Q:b5a4]], che però è un errore [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:b5a4]], la tua mossa è [[l:r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -:h7h6]], e il cavallo in g5 è sotto attacco [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"level":2,"percent":50.136445592320065,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5a4"} [5] {"minCp":150,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"b5a4"} [6] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 153: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1

- FEN: `r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.09: Nxe5 Rxe5 O-O d4 Bf6 Re1 Re8 Bf4 Rxe1 Qxe1
  - +0.23: O-O Nf3 Nf5 d4 d5 c3 Bd6 a4 Re8 Rxe8+
  - +0.25: Nf5 Nf3 d5 d4 O-O c3 Bd6 a4 Re8 g3
  - +0.57: a6 d4 Nf5 Nxf7 Kxf7 d5 Rf8 dxc6 bxc6 Nd2
  - +0.71: Rb8 Nc3 Nxe5 Rxe5 O-O d4 Bf6 Bd3 Ne8 Re1
- Fascia: 1832 partite; vince il Bianco 44.5%, patta 19.7%, vince il Nero 35.8%
- Mosse più giocate: Nxe5 70.4%, O-O 27.8%, Nf5 1.7%, h6 0.1%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Nero prende in e5 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in e5 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c6e5]] compare nel 70,4% delle partite [[f:5]]. Aspettati [[l:Q:e1e5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 99,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","type":"effetto","uci":"c6e5"} [2] {"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","type":"migliore","uci":"c6e5"} [4] {"a":"c6e5","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":70.41484716157204,"pos":"r1bqk2r/ppppbppp/2nn4/4N3/8/8/PPPP1PPP/RNBQRBK1 b kq -","top":true,"type":"frequenza","uci":"c6e5"} [6] {"level":4,"percent":99.25373134328358,"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","top":true,"type":"frequenza","uci":"e1e5"} [7] {"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"migliore","uci":"e1e5"}

## Posizione 154: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Nxc6

- FEN: `r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.12: dxc6 Bf1 Be6 c3 Nf5 d3 O-O Bf4 c5 Nd2
  - +0.56: bxc6 Bf1 Nf5 d4 O-O c3 a5 Nd2 d6 Nf3
  - +9.97: a6 Nxe7 Qxe7 Rxe7+ Kxe7 Bf1 b5 d4 Bb7 Nc3
  - +10.05: Nxb5 Nxd8 Kxd8 Qe2 Bf6 Qxb5 c6 Qe2 d5 d4
  - +10.11: O-O Nxd8 Bxd8 Be2 Ne4 d3 Nf6 d4 Re8 Be3
- Fascia: 1190 partite; vince il Bianco 39.4%, patta 11.4%, vince il Nero 49.2%
- Mosse più giocate: dxc6 96.6%, bxc6 3.4%
- La tua mossa: **dxc6** (regola: migliore)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone attacca l'alfiere in b5, che vale più del pedone [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone attacca l'alfiere in b5, che vale più del pedone [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b7c6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:d7c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 96,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b5f1]], compare nel 50,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"n","riprende":"si"},"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"d7c6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"d7c6"} [4] {"pos":"r1bqk2r/ppp1bppp/2pn4/1B6/8/8/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"piccolo","pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":96.63865546218487,"pos":"r1bqk2r/ppppbppp/2Nn4/1B6/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"level":4,"percent":50.8695652173913,"pos":"r1bqk2r/ppp1bppp/2pn4/1B6/8/8/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"b5f1"} [9] {"pos":"r1bqk2r/ppp1bppp/2pn4/1B6/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"}

## Posizione 155: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Bxc6 dxc6 7. Nxe5

- FEN: `r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.17: Be7 d3 O-O h3 f6 Nf3 Qd7 Bf4 Re8 a4
  - -0.09: Be6 a4 Be7 a5 a6 d4 O-O Nd3 Re8 Bf4
  - +3.24: Qe7 Nxf7 Nxf7 Rxe7+ Bxe7 d3 O-O Bf4 Nd6 Qd2
  - +4.13: Ne4 Qf3 Be6 Rxe4 Qf6 d3 O-O-O Nc3 Qxf3 Nxf3
  - +4.30: Qf6 Ng4+ Qe6 Rxe6+ Bxe6 d3 h5 Ne3 O-O-O Bd2
- Fascia: 4649 partite; vince il Bianco 37.8%, patta 7.9%, vince il Nero 54.4%
- Mosse più giocate: Be7 92.8%, Be6 6.8%, Ke7 0.2%, Bf5 0.1%, Qe7 0.0%
- La tua mossa: **Be7** (regola: migliore)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8e6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 92,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:d2d4]], che compare nel 60,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d2d3]] [[f:8]], che controlla la casa e4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c8e6","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":92.81565928156593,"pos":"r1bqkb1r/ppp2ppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":60.09585330277141,"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d2d3"} [9] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"p"},"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d2d3"}

## Posizione 156: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5

- FEN: `r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.18: Nf5 Qxd8+ Kxd8 h3 Be7 Nc3 Nh4 Nxh4 Bxh4 Rd1+
  - +0.57: Ne4 Qe2 Bf5 Rd1 Qe7 Be3 Qe6 Nbd2 Nxd2 Rxd2
  - +0.85: Nc4 Qe2 Nb6 Rd1 Qe7 Bg5 f6 Bh4 Bd7 Re1
- Fascia: 3767 partite; vince il Bianco 40.2%, patta 11.0%, vince il Nero 48.8%
- Mosse più giocate: Nf5 93.5%, Nc4 2.6%, Ne4 2.3%, Nb5 1.7%, Bg4 0.0%
- La tua mossa: **Nf5** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in f5 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d6, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in f5 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d6, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d6e4]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d6f5]] compare nel 93,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d1d8]], compare nell'87,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f5","attaccante":"e5","con":"p","da":"d6","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d6f5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"f5","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d6f5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d6f5"} [4] {"pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d6f5"} [6] {"a":"d6f5","b":"d6e4","distacco":"piccolo","pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":93.46960445978232,"pos":"r1bqkb1r/ppp2ppp/2pn4/4P3/8/5N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d6f5"} [8] {"level":4,"percent":87.53195115024141,"pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"d1d8"} [9] {"pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1d8"}

## Posizione 157: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. O-O Nd4 6. Nxd4 Bxd4 7. c3

- FEN: `r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.09: Bb6 Ba4 c6 Na3 O-O Bg5 h6 Bh4 d5 exd5
  - +1.65: Bc5 d4 c6 dxc5 cxb5 Be3 d5 cxd6 O-O Na3
  - +3.56: a6 cxd4 axb5 dxe5 Ng8 Nc3 Ne7 Nxb5 O-O Qc2
  - +4.36: O-O cxd4 exd4 e5 Ne8 Ba4 d5 Nd2 c5 f4
  - +4.47: Bxf2+ Rxf2 c6 Ba4 d5 exd5 Nxd5 Bc2 O-O Qe2
- Fascia: 920 partite; vince il Bianco 28.4%, patta 4.7%, vince il Nero 67.0%
- Mosse più giocate: Bb6 96.1%, Bc5 3.3%, c6 0.4%, a6 0.2%
- La tua mossa: **Bb6** (regola: migliore)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in c3: in b6 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in c3: in b6 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d4c5]], che resta più indietro [[f:4]][[f:5]]. [[l:P:d4b6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 96,1% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c1g5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 41,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1a3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"c3","con":"p","da":"d4","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d4b6"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d4b6"} [3] {"pos":"r1bqk2r/pppp1ppp/1b3n2/1B2p3/4P3/2PP4/PP3PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d4b6"} [5] {"a":"d4b6","b":"d4c5","distacco":"sensibile","pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":96.08695652173913,"pos":"r1bqk2r/pppp1ppp/5n2/1B2p3/3bP3/2PP4/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d4b6"} [7] {"level":4,"percent":41.9391206313416,"pos":"r1bqk2r/pppp1ppp/1b3n2/1B2p3/4P3/2PP4/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"r1bqk2r/pppp1ppp/1b3n2/1B2p3/4P3/2PP4/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"b1a3"} [9] {"kind":"sviluppa","params":{"a":"a3","da":"b1","pezzo":"n"},"pos":"r1bqk2r/pppp1ppp/1b3n2/1B2p3/4P3/2PP4/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1a3"}

## Posizione 158: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2

- FEN: `r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Nd5 g3 g6 c4 Ba6 b3 O-O-O Bb2 Bg7 Bg2
  - +0.50: Ng8 Nc3 f6 Bf4 fxe5 Bxe5 d6 Bf4 Qxe2+ Bxe2
  - +3.44: Ng4 Qxg4 Qxe5+ Qe2 Qxe2+ Bxe2 d5 Bd3 c5 O-O
  - +3.60: Kd8 exf6 Qxf6 h4 Qf5 Nc3 Rb8 Qe3 Be7 Bd3
  - +3.66: d5 exf6 gxf6 Qxe7+ Bxe7 Bd3 Be6 Nc3 h5 O-O
- Fascia: 4500 partite; vince il Bianco 42.0%, patta 8.0%, vince il Nero 50.1%
- Mosse più giocate: Nd5 98.8%, d6 0.7%, Ng8 0.2%, Ng4 0.1%, d5 0.0%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in e7 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in e7 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f6g8]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f6d5]] compare nel 98,8% delle partite [[f:7]]. Aspettati [[l:Q:c2c4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 68,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"f6d5"} [3] {"kind":"apre","params":{"pezzi":"qe7"},"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"f6d5"} [4] {"pos":"r1b1kb1r/p1ppqppp/2p5/3nP3/8/8/PPP1QPPP/RNB1KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"f6d5"} [6] {"a":"f6d5","b":"f6g8","distacco":"piccolo","pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":98.82222222222222,"pos":"r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP1QPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"level":4,"percent":68.78366247755835,"pos":"r1b1kb1r/p1ppqppp/2p5/3nP3/8/8/PPP1QPPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [9] {"pos":"r1b1kb1r/p1ppqppp/2p5/3nP3/8/8/PPP1QPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c2c4"}

## Posizione 159: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6 7. Bd3

- FEN: `r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d5 Bd2 O-O O-O Rb8 Re1 Re8 exd5 cxd5 Rxe8+
  - 0.00: O-O O-O d5 exd5 cxd5 h3 c6 Bf4 Re8 Qf3
  - +0.32: d6 O-O O-O Bg5 h6 Bh4 g5 Bg3 Re8 Re1
- Fascia: 22225 partite; vince il Bianco 45.2%, patta 9.0%, vince il Nero 45.8%
- Mosse più giocate: d5 48.3%, O-O 38.5%, d6 3.7%, Bxc3+ 3.7%, h6 2.7%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in d3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e8g8]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d7d5]] compare nel 48,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e4d5]], che compare nel 70,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c1d2]] [[f:9]], che difende il cavallo in c3 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"d3","da":"d5","pezzo":"b"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":48.29696287964004,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":70.64927908898889,"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [9] {"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c1d2"} [10] {"kind":"difende","params":{"attaccante":"b4","casa":"c3","chi":"b","con":"b","da":"d2","pezzo":"n","stato":"attaccato"},"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1d2"}

## Posizione 160: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. bxc3 Ba5 7. O-O

- FEN: `r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - -0.05: Bb6 e5 Nge7 Ba3 O-O Re1 Na5 Bd3 d5 exd6
  - +0.08: d6 Qb3 Be6 Bxe6 fxe6 Ng5 Bb6 e5 dxe5 Nxe6
  - +0.51: Nf6 Ba3 d6 e5 Ng4 exd6 O-O d7 Qxd7 Bxf8
  - +0.52: Rb8 Re1 d6 Qb3 Be6 Bxe6 fxe6 Qxe6+ Qe7 Qb3
  - +0.59: h6 Qb3 Qf6 e5 Qg6 Re1 Bb6 Qd1 Nge7 Nh4
- Fascia: 7240 partite; vince il Bianco 46.2%, patta 4.1%, vince il Nero 49.7%
- Mosse più giocate: d6 29.7%, Bb6 22.7%, Nge7 21.5%, Nf6 16.0%, h6 7.5%
- La tua mossa: **Bb6** (regola: migliore)
  - Base (mossa): Da b6 l'alfiere controlla la casa d4 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Da b6 l'alfiere controlla la casa d4 al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a5b6]] compare nel 22,7% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c1a3]], che compare nel 15% delle partite [[f:6]]. L'analisi risponde con [[l:Q:e4e5]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"a5b6"} [2] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/2B1P3/2P2N2/P4PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"a5b6"} [4] {"a":"a5b6","b":"d7d6","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":22.679558011049725,"pos":"r1bqk1nr/pppp1ppp/2n5/b7/2B1P3/2P2N2/P4PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"a5b6"} [6] {"level":4,"percent":14.972611077297627,"pos":"r1bqk1nr/pppp1ppp/1bn5/8/2B1P3/2P2N2/P4PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1a3"} [7] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/2B1P3/2P2N2/P4PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"e4e5"}

## Posizione 161: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 f5 6. d3 Nxc3 7. bxc3

- FEN: `rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - -0.08: d4 g3 dxc3 Ne2 Nc6 Bg2 Be7 Qh5+ g6 Bxc6+
  - +0.43: c5 g3 Nc6 Bg2 d4 Bf4 dxc3 Ne2 Be7 O-O
  - +1.09: c6 Qg3 Na6 d4 Nc7 Bd3 Be6 Rb1 b6 h4
  - +1.16: Be7 Ne2 O-O Nf4 c6 d4 g5 Nd3 Na6 g3
  - +1.47: Nd7 d4 Qh4+ Kd1 Be7 a4 c6 Be2 Qg4 h4
- Fascia: 1660 partite; vince il Bianco 42.5%, patta 3.9%, vince il Nero 53.7%
- Mosse più giocate: d4 74.2%, Nc6 7.3%, c5 6.2%, Be7 5.8%, Be6 3.7%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 mette sotto tiro il pedone in c3, che nessun pezzo protegge [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa il pedone in d4 mette sotto tiro il pedone in c3, che nessun pezzo protegge [[f:1]]. Il pedone in d4 controlla la casa e3: se l'alfiere in c1 si mette lì, può essere preso [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c7c5]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:d5d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 74,2% delle partite [[f:6]]. Aspettati [[l:Q:f3g3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 41,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","type":"effetto","uci":"d5d4"} [2] {"kind":"controlla-casa","params":{"casa":"e3","chi":"c1","da":"d4","pezzo":"b"},"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","type":"effetto","uci":"d5d4"} [3] {"pos":"rnbqkb1r/ppp3pp/8/4Pp2/3p4/2PP1Q2/P1P3PP/R1B1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","type":"migliore","uci":"d5d4"} [5] {"a":"d5d4","b":"c7c5","distacco":"sensibile","pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":74.21686746987952,"pos":"rnbqkb1r/ppp3pp/8/3pPp2/8/2PP1Q2/P1P3PP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"d5d4"} [7] {"level":4,"percent":41.253051261187956,"pos":"rnbqkb1r/ppp3pp/8/4Pp2/3p4/2PP1Q2/P1P3PP/R1B1KBNR w KQkq -","top":true,"type":"frequenza","uci":"f3g3"} [8] {"pos":"rnbqkb1r/ppp3pp/8/4Pp2/3p4/2PP1Q2/P1P3PP/R1B1KBNR w KQkq -","type":"migliore","uci":"f3g3"}

## Posizione 162: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O

- FEN: `r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.17: a4 Ba7 Nbd2 Be6 h3 Re8 a5 Bxb3 Qxb3 Qd7
  - +0.15: Nbd2 h6 Re1 Be6 Nf1 Bxb3 Qxb3 Re8 Be3 Bxe3
  - +0.12: Re1 h6 Nbd2 Be6 Nf1 Bxb3 Qxb3 Re8 Be3 Bxe3
- Fascia: 438 partite; vince il Bianco 49.1%, patta 5.9%, vince il Nero 45.0%
- Mosse più giocate: Nbd2 37.4%, h3 29.5%, Re1 15.8%, Bg5 7.1%, Bc2 3.2%
- Avversario: **Nbd2** (37.4%, 164 partite, solida)
  - Base (mossa): Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:a2a4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1d2]] compare nel 37,4% delle partite [[f:6]]. Aspettati [[l:Q:c8e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 23% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"effetto","uci":"b1d2"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"effetto","uci":"b1d2"} [3] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","type":"migliore","uci":"a2a4"} [5] {"a":"a2a4","b":"b1d2","distacco":"minimo","pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":37.44292237442922,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP3PPP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"level":4,"percent":23.03473491773309,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"c8e6"}

## Posizione 163: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6

- FEN: `r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bd3 Nd5 Nf3 Bd6 O-O Nf4 Nc3 Nxd3 cxd3 O-O
  - 0.00: Be2 h6 Nf3 e4 Ne5 Bd6 d4 exd3 Nxd3 O-O
  - 0.00: Qf3 cxb5 Qxa8 Be7 O-O O-O d4 exd4 Qf3 h6
  - -0.35: Bf1 h6 Nh3 Nb7 Nc3 Bc5 Be2 O-O O-O Bxh3
  - -1.50: Ba4 h6 Nh3 Qd4 Nc3 Bg4 f3 Bxh3 gxh3 Qh4+
- Fascia: 51130 partite; vince il Bianco 46.4%, patta 4.3%, vince il Nero 49.3%
- Mosse più giocate: Bd3 35.7%, Qf3 25.3%, Ba4 19.6%, Be2 18.6%, Bf1 0.5%
- Avversario: **Bd3** (35.7%, 18244 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in c6: in d3 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in c6: in d3 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b5e2]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b5d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 35,7% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:h7h6]]: la trovi nel 36,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f6d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d3","attaccante":"c6","con":"p","da":"b5","pezzo":"b"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5d3"} [3] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d3"} [5] {"a":"b5d3","b":"b5e2","distacco":"minimo","pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":35.6815959319382,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5d3"} [7] {"level":4,"percent":36.53413764738141,"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [8] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"}
- Avversario: **Qf3** (25.3%, 12941 partite, solida)
  - Base (mossa): La donna in f3 tiene d'occhio le case d5 ed e4 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Two Knights Defense, Polerio Defense, Bogoljubow Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in f3 tiene d'occhio le case d5 ed e4 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Two Knights Defense, Polerio Defense, Bogoljubow Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b5d3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:d1f3]] si vede nel 25,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c8b7]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 26,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a8b8]] [[f:8]], che attacca l'alfiere in b5 [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f3","pezzo":"q"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1f3"} [2] {"openingId":"0625cc60f2","pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d3"} [5] {"a":"b5d3","b":"d1f3","distacco":"minimo","pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":25.30999413260317,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d1f3"} [7] {"level":4,"percent":26.76927836646299,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","top":true,"type":"frequenza","uci":"c8b7"} [8] {"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"migliore","uci":"a8b8"} [9] {"kind":"attacca","params":{"casa":"b5","con":"r","da":"b8","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"effetto","uci":"a8b8"}
- Avversario: **Ba4** (19.6%, 10021 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Il Bianco ritira l'alfiere in a4, ma è un errore [[f:1]]. La risposta è [[l:Q:h7h6]], che attacca il cavallo in g5 [[f:2]][[f:3]]. Secondo l'analisi il Nero ha un vantaggio chiaro [[f:4]].
  - Approfondita: È la ritirata più frequente, ma l'analisi la considera un errore [[f:1]][[f:5]]. La risposta da ricordare è [[l:Q:h7h6]]: il pedone attacca il cavallo in g5, che vale molto più del pedone [[f:2]][[f:3]]. Il cavallo si toglie dai guai in f3 [[f:6]]. Una possibile continuazione è [[l:r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -:g5f3]] e poi la tua [[l:r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -:e5e4]], con un'altra spinta che lo colpisce ancora [[f:7]]. Il risultato per il Nero è un vantaggio chiaro [[f:4]].
  - Fatti: [1] {"minCp":150,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"b5a4"} [2] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"} [3] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [4] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"level":2,"percent":50.136445592320065,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5a4"} [6] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [7] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"}
- Avversario: **Be2** (18.6%, 9492 partite, solida)
  - Base (mossa): L'alfiere era sotto il tiro del pedone in c6: in e2 si mette al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Difesa dei Due Cavalli» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere era sotto il tiro del pedone in c6: in e2 si mette al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Difesa dei Due Cavalli» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:b5d3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:b5e2]] si gioca nel 18,6% dei casi [[f:6]]. Aspettati [[l:Q:h7h6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 70,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e2","attaccante":"c6","con":"p","da":"b5","pezzo":"b"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5e2"} [2] {"openingId":"fcf5a2794a","pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5d3"} [5] {"a":"b5d3","b":"b5e2","distacco":"minimo","pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":18.56444357520047,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b5e2"} [7] {"level":4,"percent":70.22667369530838,"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [8] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 164: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5

- FEN: `r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.05: Rxe5 O-O d4 Bf6 Re1 Re8 c3 Rxe1 Qxe1 Qe7
  - -3.54: h4 Ng6 h5 Nh4 c4 O-O Nc3 Ne8 d4 Bg5
  - -3.74: Nc3 Ng6 h4 O-O h5 Nh4 d4 Bg5 Qd3 Bxc1
  - -3.74: d4 Ng6 Nc3 O-O Nd5 Re8 Nxe7+ Rxe7 c4 Rxe1
  - -3.77: g3 Ng6 h4 Nf5 h5 Nf8 d4 d5 c4 dxc4
- Fascia: 1474 partite; vince il Bianco 41.2%, patta 23.5%, vince il Nero 35.2%
- Mosse più giocate: Rxe5 99.3%, d4 0.3%, Re4 0.2%, Re2 0.1%, Nc3 0.1%
- Avversario: **Rxe5** (99.3%, 1463 partite, solida)
  - Base (mossa): Il Bianco prende in e5 un cavallo con la torre e il materiale dei due colori torna uguale: da lì la torre inchioda l'alfiere in e7 al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in e5 un cavallo con la torre e il materiale dei due colori torna uguale: da lì la torre inchioda l'alfiere in e7 al re [[f:1]][[f:2]]. La torre in e5 tiene d'occhio la casa d5 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:h2h4]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1e5]] compare nel 99,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e8g8]], compare nel 98,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"r","preso":"n","riprende":"no"},"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"effetto","uci":"e1e5"} [2] {"kind":"inchioda","params":{"con":"r","contro":"k","da":"e5","dietro":"e8","pezzo":"b","su":"e7"},"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"effetto","uci":"e1e5"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"e5","pezzo":"r"},"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"effetto","uci":"e1e5"} [4] {"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","type":"migliore","uci":"e1e5"} [6] {"a":"e1e5","b":"h2h4","distacco":"sensibile","pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.25373134328358,"pos":"r1bqk2r/ppppbppp/3n4/4n3/8/8/PPPP1PPP/RNBQRBK1 w kq -","top":true,"type":"frequenza","uci":"e1e5"} [8] {"level":4,"percent":98.82024216081962,"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 165: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Nxc6 dxc6

- FEN: `r1bqk2r/ppp1bppp/2pn4/1B6/8/8/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.07: Bf1 Be6 c3 Nf5 a4 c5 d3 Qd7 a5 O-O-O
  - 0.00: Ba4 O-O d4 Bg5 c3 Bxc1 Qxc1 Re8 Nd2 Rxe1+
  - 0.00: Be2 Nf5 c3 O-O d4 c5 dxc5 Bxc5 Qxd8 Rxd8
  - -0.12: Bd3 O-O Bf1 c5 c3 Re8 d3 Be6 Bf4 Bg5
  - -2.64: Rxe7+ Qxe7 Bf1 O-O a4 Re8 d3 b6 a5 c5
- Fascia: 1150 partite; vince il Bianco 39.2%, patta 11.5%, vince il Nero 49.3%
- Mosse più giocate: Bf1 50.9%, Ba4 39.0%, Bd3 5.3%, Be2 3.7%, Bc4 0.9%
- Fine della linea: copertura

## Posizione 166: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Bxc6 dxc6 7. Nxe5 Be7

- FEN: `r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - -0.14: d3 O-O h3 Re8 Nc3 Be6 Nf3 Bf8 Bf4 h6
  - -0.15: h3 O-O Nc3 Re8 d3 Be6 Nf3 Nf5 Bf4 h6
  - -0.17: Nc3 O-O h3 Re8 d3 Be6 Nf3 Bf8 Bf4 h6
  - -0.17: d4 O-O Bf4 Be6 c3 Re8 Nd2 Bf8 Ng4 Nf5
  - -0.28: a4 O-O d3 Re8 Nd2 Be6 b3 Nf5 Bb2 Nd4
- Fascia: 4799 partite; vince il Bianco 36.9%, patta 7.8%, vince il Nero 55.4%
- Mosse più giocate: d4 60.1%, Qe2 14.2%, Nc3 10.1%, d3 6.0%, Qf3 2.6%
- Avversario: **d4** (60.1%, 2884 partite, solida)
  - Base (mossa): Il pedone occupa d4, una casa del centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone occupa d4, una casa del centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d2d3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 60,1% delle partite [[f:6]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 94,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"d2d4"} [3] {"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"d2d3"} [5] {"a":"d2d3","b":"d2d4","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":60.09585330277141,"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/8/8/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"d2d4"} [7] {"level":4,"percent":94.44982252339464,"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 167: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5

- FEN: `r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.17: Qxd8+ Kxd8 Nc3 Ke8 h3 h5 Bf4 Bb4 Ne2 Be6
  - 0.00: Qe2 Nd4 Nxd4 Qxd4 h3 Be6 Rd1 Qc4 Rd3 Rd8
  - -0.20: Nc3 Qxd1 Rxd1 Bd7 b3 O-O-O Ng5 Re8 Nxf7 Rg8
- Fascia: 3521 partite; vince il Bianco 39.3%, patta 11.0%, vince il Nero 49.7%
- Mosse più giocate: Qxd8+ 87.5%, Qe2 9.3%, Nc3 1.2%, Bg5 1.1%, Qe1 0.1%
- Avversario: **Qxd8+** (87.5%, 3082 partite, solida)
  - Base (mossa): Il Bianco prende in d8 una donna con una sua donna (l'avversario può riprendere): da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d8 una donna con una sua donna (l'avversario può riprendere): da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1e2]], resta poco indietro [[f:4]][[f:5]]. [[l:P:d1d8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'87,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e8d8]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d8","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d1d8"} [2] {"kind":"scacco","params":{"da":"d8","pezzo":"q"},"pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"d1d8"} [3] {"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"d1d8"} [5] {"a":"d1d8","b":"d1e2","distacco":"piccolo","pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":87.53195115024141,"pos":"r1bqkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"d1d8"} [7] {"level":4,"percent":100,"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"e8d8"} [8] {"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","type":"migliore","uci":"e8d8"}

## Posizione 168: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Bc5 5. O-O Nd4 6. Nxd4 Bxd4 7. c3 Bb6

- FEN: `r1bqk2r/pppp1ppp/1b3n2/1B2p3/4P3/2PP4/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - 0.00: Na3 c6 Ba4 d6 h3 a5 Bc2 O-O Bg5 h6
  - 0.00: d4 O-O dxe5 Nxe4 Nd2 d5 Nxe4 dxe4 a4 a5
  - 0.00: Ba4 c6 Na3 d6 h3 h6 Bc2 O-O Nc4 Bc7
  - 0.00: Bc4 c6 Na3 a5 Bb3 d6 Nc4 Bc7 a4 Be6
  - 0.00: Nd2 c6 Ba4 O-O Nf3 d5 exd5 Qxd5 Bb3 Qd6
- Fascia: 887 partite; vince il Bianco 27.6%, patta 4.7%, vince il Nero 67.6%
- Mosse più giocate: Bg5 41.9%, Nd2 13.3%, Be3 10.5%, d4 7.3%, a4 6.1%
- Fine della linea: copertura

## Posizione 169: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5

- FEN: `r1b1kb1r/p1ppqppp/2p5/3nP3/8/8/PPP1QPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: c4 Ba6 b3 g6 Ba3 Nb4 Bb2 Bg7 a3 Nd5
  - -0.05: Nd2 g6 c4 Nf4 Qe3 Ne6 b3 f5 g3 Qc5
  - -0.07: h4 Qe6 Nd2 a5 Nf3 Bc5 c4 Nb6 Qc2 Qg6
  - -0.11: g3 g6 c4 Ba6 b3 Bg7 Bb2 O-O Bg2 Rae8
  - -0.13: b3 Qb4+ Bd2 Qb6 h4 a5 Nc3 Qd4 Rh3 Bb4
- Fascia: 4456 partite; vince il Bianco 41.6%, patta 8.0%, vince il Nero 50.4%
- Mosse più giocate: c4 68.8%, h4 18.3%, g3 5.9%, Nd2 1.8%, Bd2 1.5%
- Fine della linea: copertura

## Posizione 170: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6 7. Bd3 d5

- FEN: `r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Bd2 O-O O-O a5 Re1 Re8 a3 Bg4 Qc1 Bxc3
  - +0.06: exd5 O-O O-O cxd5 h3 c6 Qf3 Re8 Bf4 Nd7
  - -0.03: Bg5 h6 Bxf6 Qxf6 O-O O-O Qe1 Rb8 exd5 Bxc3
  - -0.08: O-O Bxc3 bxc3 dxe4 Be2 O-O c4 h6 h3 Be6
  - -0.33: e5 Ng4 O-O O-O Bf4 f6 exf6 Qxf6 Bg3 Bd6
- Fascia: 10889 partite; vince il Bianco 41.3%, patta 10.0%, vince il Nero 48.7%
- Mosse più giocate: exd5 70.6%, e5 11.1%, O-O 10.6%, Bd2 5.2%, Bg5 1.1%
- Avversario: **exd5** (70.6%, 7693 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando e4, la mossa apre la strada all'alfiere in d3 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando e4, la mossa apre la strada all'alfiere in d3 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c1d2]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:e4d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 70,6% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c6d5]]: la trovi nel 75,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"kind":"apre","params":{"pezzi":"bd3"},"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"e4d5"} [3] {"pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c1d2"} [5] {"a":"c1d2","b":"e4d5","distacco":"minimo","pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":70.64927908898889,"pos":"r1bqk2r/p1p2ppp/2p2n2/3p4/1b2P3/2NB4/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [7] {"level":4,"percent":75.21467603434816,"pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"c6d5"} [8] {"pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 171: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bb4+ 5. c3 dxc3 6. bxc3 Ba5 7. O-O Bb6

- FEN: `r1bqk1nr/pppp1ppp/1bn5/8/2B1P3/2P2N2/P4PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - -0.10: e5 Nge7 Ba3 O-O Re1 h6 Bb3 Re8 Nbd2 Na5
  - -0.10: Ba3 Nge7 e5 O-O Re1 h6 Bb3 Re8 Nbd2 Na5
  - -0.13: a4 d6 Nbd2 Na5 e5 Ne7 exd6 cxd6 Ng5 Nxc4
- Fascia: 1643 partite; vince il Bianco 37.4%, patta 4.1%, vince il Nero 58.4%
- Mosse più giocate: Ba3 15.0%, e5 13.8%, Ng5 13.5%, Bg5 13.3%, Qb3 11.6%
- Fine della linea: copertura

## Posizione 172: 1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 f5 6. d3 Nxc3 7. bxc3 d4

- FEN: `rnbqkb1r/ppp3pp/8/4Pp2/3p4/2PP1Q2/P1P3PP/R1B1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Qg3 Be6 Be2 Nc6 c4 Qd7 Nh3 h6 Nf4 Bb4+
  - 0.00: Be2 Nc6 Qg3 Be6 c4 Qd7 Nh3 h6 Nf4 Bb4+
  - -0.07: g3 Nc6 Bg2 dxc3 Ne2 Bc5 Qh5+ g6 Bxc6+ bxc6
  - -0.35: Qf4 dxc3 Qc4 c5 Nf3 Nc6 Be2 Nd4 Nxd4 Qxd4
  - -0.62: Ne2 Nc6 Rb1 Nxe5 Qg3 Ng6 Nxd4 Be7 Nf3 O-O
- Fascia: 1229 partite; vince il Bianco 37.5%, patta 4.2%, vince il Nero 58.3%
- Mosse più giocate: Qg3 41.3%, Ne2 15.9%, Bb2 10.1%, Bd2 9.3%, c4 6.1%
- Fine della linea: copertura

## Posizione 173: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2

- FEN: `r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.07: Be6 Re1 Re8 Nf1 Bxb3 Qxb3 h6 Be3 Bxe3 Nxe3
  - +0.07: h6 Re1 Be6 Nf1 Bxb3 Qxb3 Re8 Be3 Bxe3 Nxe3
  - +0.15: Re8 h3 Be6 Bc2 Ba7 Re1 h6 Nf1 d5 Bd2
- Fascia: 547 partite; vince il Bianco 51.9%, patta 5.5%, vince il Nero 42.6%
- Mosse più giocate: Be6 23.0%, h6 18.8%, Bg4 17.2%, Ba7 15.0%, b5 6.6%
- La tua mossa: **Be6** (regola: migliore)
  - Base (mossa): L'alfiere esce in e6 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e6 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8e6]] compare nel 23% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b3c2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 59,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1e1]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8e6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8e6"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8e6"} [4] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"c8e6"} [6] {"a":"c8e6","b":"h7h6","distacco":"minimo","pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":23.03473491773309,"pos":"r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c8e6"} [8] {"level":4,"percent":59.210526315789465,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"b3c2"} [9] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"}

## Posizione 174: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3

- FEN: `r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.12: Nd5 Nf3 Bd6 Nc3 O-O Be2 f5 d3 h6 O-O
  - +0.35: Ng4 Ne4 f5 Be2 h5 h3 fxe4 hxg4 Bc5 b4
  - +0.38: Bd6 Ne4 Nxe4 Bxe4 f5 Bf3 O-O d3 e4 Be2
  - +0.42: Bc5 O-O O-O Nc3 Bb6 b4 Nb7 Bb2 Ng4 Nf3
  - +0.46: Be7 Nc3 Nd5 Nf3 f6 O-O Nf4 Be2 Nxe2+ Qxe2
- Fascia: 18235 partite; vince il Bianco 49.2%, patta 4.6%, vince il Nero 46.2%
- Mosse più giocate: h6 36.5%, Nd5 27.8%, Bc5 9.9%, Be7 7.9%, Ng4 7.0%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il Nero mette il cavallo in d5, nel cuore della scacchiera [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero mette il cavallo in d5, nel cuore della scacchiera [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:f6g4]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f6d5]] si gioca nel 27,8% dei casi [[f:5]]. Aspettati [[l:Q:g5f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 44,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6d5"} [4] {"a":"f6d5","b":"f6g4","distacco":"piccolo","pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":27.781738415135727,"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f6d5"} [6] {"level":4,"percent":44.65981012658228,"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [7] {"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"g5f3"}

## Posizione 175: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Qf3

- FEN: `r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 62, fonte `lichess-eval-archive`:
  - 0.00: Rb8 Be2 Be7 Ne4 Nxe4 Qxe4 O-O d3 c5 Bf3
  - 0.00: cxb5 Qxa8 Be7 O-O O-O d4 Qxd4 c3 Qd6 Qf3
  - 0.00: h6 Ne4 cxb5 Nxf6+ gxf6 Qxa8 Qd7 b4 Nc6 a4
  - +0.14: Be7 Bd3 O-O Nc3 h6 Nge4 Nd5 Ng3 Nb4 Nf5
  - +0.25: Bb4 Bxc6+ Nxc6 Qxc6+ Bd7 Qc4 Qe7 O-O O-O a3
- Fascia: 12929 partite; vince il Bianco 49.2%, patta 4.2%, vince il Nero 46.6%
- Mosse più giocate: Bb7 26.8%, Be7 18.8%, cxb5 15.0%, Bd7 12.7%, Rb8 7.6%
- La tua mossa: **Rb8** (regola: migliore)
  - Base (mossa): La torre in b8 attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Two Knights Defense, Colman Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: La torre in b8 attacca l'alfiere in b5, che nessun pezzo protegge [[f:1]]. Da b8 la torre controlla una colonna senza pedoni del Nero [[f:2]]. Spostando la torre, il Nero rinuncia all'arrocco dalla parte della donna [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Two Knights Defense, Colman Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:c6b5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:a8b8]] si vede nel 7,6% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b5c6]]: la trovi nel 60,5% delle partite [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"r","da":"b8","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"effetto","uci":"a8b8"} [2] {"kind":"colonna","params":{"casa":"b8","colonna":"b","tipo":"semiaperta"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"effetto","uci":"a8b8"} [3] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"effetto","uci":"a8b8"} [4] {"openingId":"97faf640e7","pos":"1rbqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","type":"nome"} [5] {"pos":"1rbqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"migliore","uci":"a8b8"} [7] {"a":"a8b8","b":"c6b5","distacco":"minimo","pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":7.641735633072937,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQkq -","type":"frequenza","uci":"a8b8"} [9] {"level":4,"percent":60.526315789473685,"pos":"1rbqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","top":true,"type":"frequenza","uci":"b5c6"}

## Posizione 176: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4

- FEN: `r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -2.30: h6 Nf3 e4 Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3
  - +0.41: Bg4 f3 Bc8 d3 h6 Ne4 Nxe4 fxe4 Bc5 Qe2
  - +0.57: Bc5 Nc3 Bg4 f3 Bf5 Qe2 O-O g4 Bd7 Nce4
  - +0.80: Be7 d3 h6 Nf3 e4 dxe4 Qxd1+ Kxd1 Nxe4 Be3
  - +0.89: Qb6 Qe2 Bg4 Qxe5+ Kd7 O-O Re8 Qc3 Bc5 b4
- Fascia: 10015 partite; vince il Bianco 38.1%, patta 3.5%, vince il Nero 58.4%
- Mosse più giocate: h6 63.2%, Bc5 9.0%, Be7 4.9%, Nd5 4.5%, Bd7 4.4%
- La tua mossa: **h6** (regola: punizione)
  - Base (mossa): Il pedone in h6 caccia il cavallo, che vale molto più del pedone [[f:1]]. Ora il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: Con un piccolo passo il pedone in h6 obbliga il cavallo in g5 a scegliere una casa [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]]. Il Bianco di solito ripiega con [[l:Q:g5f3]] [[f:3]][[f:4]]. Se il Bianco gioca [[l:Q:g5f3]], la tua mossa è [[l:r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -:e5e4]]: il pedone va subito addosso al cavallo [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"level":2,"percent":75.55985958116452,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [4] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [5] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"}

## Posizione 177: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2

- FEN: `r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: h6 Nf3 e4 Ne5 Bd6 d4 exd3 Nxd3 O-O O-O
  - +0.69: Bf5 d3 h6 Nf3 Qc7 O-O Bd6 Nfd2 O-O Bf3
  - +0.80: Nd5 d3 Nf4 Bxf4 exf4 Ne4 Be7 Nbd2 f5 Nc3
- Fascia: 9485 partite; vince il Bianco 46.4%, patta 4.9%, vince il Nero 48.7%
- Mosse più giocate: h6 70.2%, Bc5 8.8%, Nd5 6.9%, Be7 6.2%, Bd6 4.2%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Il pedone in h6 attacca il cavallo in g5, che vale più del pedone [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Two Knights Defense, Polerio Defense, Suhle Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in h6 attacca il cavallo in g5, che vale più del pedone [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Two Knights Defense, Polerio Defense, Suhle Defense» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c8f5]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:h7h6]] compare nel 70,2% delle partite [[f:6]]. Aspettati [[l:Q:g5f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'89,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"openingId":"8b550d0651","pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"} [5] {"a":"h7h6","b":"c8f5","distacco":"sensibile","pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":70.22667369530838,"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/8/8/PPPPBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [7] {"level":4,"percent":89.92189846800841,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [8] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"g5f3"}

## Posizione 178: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5

- FEN: `r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - +0.10: O-O Nc3 Ne8 Nd5 Bd6 Re1 c6 Ne3 Be7 c4
  - +0.24: c6 d4 O-O Re1 Nf5 d5 Bf6 Nc3 d6 Bf4
  - +0.25: b6 d4 O-O Nc3 Bb7 Qd3 a5 Nd5 Bxd5 Rxd5
  - +0.59: a6 Nc3 O-O d4 c6 d5 Ne8 a4 d6 Re1
  - +0.71: a5 d4 O-O Nc3 c6 d5 Ne8 Bf4 d6 Re3
- Fascia: 3221 partite; vince il Bianco 45.4%, patta 17.9%, vince il Nero 36.7%
- Mosse più giocate: O-O 98.8%, f6 0.6%, Nc4 0.2%, c6 0.1%, Kf8 0.1%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 98,8% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d2d4]], compare nell'86,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c7c6","distacco":"minimo","pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":98.82024216081962,"pos":"r1bqk2r/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":86.62680931403398,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"d2d4"} [7] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"migliore","uci":"d2d4"}

## Posizione 179: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Bxc6 dxc6 7. Nxe5 Be7 8. d4

- FEN: `r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -0.25: O-O Bf4 Re8 Nd2 a5 a4 Bf8 c3 Be6 Ng4
  - -0.17: Be6 Nc3 O-O d5 cxd5 Nxd5 Nf5 Nxe7+ Qxe7 b3
  - -0.11: Nf5 c3 Be6 Bf4 a5 Nd2 a4 Nd3 O-O h3
  - 0.00: a6 Nc3 O-O d5 cxd5 Nxd5 Re8 Nxf7 Kxf7 Rxe7+
  - 0.00: h6 c4 Be6 d5 cxd5 cxd5 Bf5 Qa4+ Bd7 Qb3
- Fascia: 3099 partite; vince il Bianco 36.8%, patta 8.3%, vince il Nero 54.9%
- Mosse più giocate: O-O 94.4%, Be6 2.9%, Nf5 1.7%, Bf5 0.5%, f6 0.2%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8e6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 94,4% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1c3]]: la trovi nel 33,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c1f4]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 w - -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c8e6","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":94.44982252339464,"pos":"r1bqk2r/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":33.310580204778155,"pos":"r1bq1rk1/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 w - -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"r1bq1rk1/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 w - -","type":"migliore","uci":"c1f4"} [8] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bq1rk1/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 w - -","type":"effetto","uci":"c1f4"}

## Posizione 180: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+

- FEN: `r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.04: Kxd8 Nc3 Bd7 h3 h6 b3 Kc8 Bb2 b6 Rad1
- Fascia: 3079 partite; vince il Bianco 39.2%, patta 11.3%, vince il Nero 49.5%
- Mosse più giocate: Kxd8 100.0%
- La tua mossa: **Kxd8** (regola: migliore)
  - Base (mossa): Il re prende la donna in d8 e il conto del materiale torna uguale [[f:1]]. Così il re risponde anche allo scacco [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il re prende la donna in d8 e il conto del materiale torna uguale [[f:1]]. Così il re risponde anche allo scacco [[f:2]]. Spostando il re, il Nero rinuncia all'arrocco [[f:3]]. Questa mossa porta alla posizione chiamata «Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi in questa posizione [[f:6]]. [[l:P:e8d8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 100% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 39,6% delle partite [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d8","conto":"uguale","pezzo":"k","preso":"q","riprende":"no"},"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","type":"effetto","uci":"e8d8"} [2] {"kind":"para-scacco","params":{"a":"d8","modo":"re-prende","pezzo":"k"},"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","type":"effetto","uci":"e8d8"} [3] {"kind":"perde-arrocco","params":{"lato":"entrambi","pezzo":"k"},"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","type":"effetto","uci":"e8d8"} [4] {"openingId":"929d75145a","pos":"r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - -","type":"nome"} [5] {"pos":"r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","type":"migliore","uci":"e8d8"} [7] {"level":4,"percent":100,"pos":"r1bQkb1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 b kq -","top":true,"type":"frequenza","uci":"e8d8"} [8] {"level":4,"percent":39.61588541666667,"pos":"r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - -","top":true,"type":"frequenza","uci":"b1c3"}

## Posizione 181: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6 7. Bd3 d5 8. exd5

- FEN: `r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.08: O-O O-O cxd5 h3 c6 Qf3 Re8 Bg5 h6 Bh4
  - +0.08: cxd5 h3 O-O O-O c6 Qf3 Re8 Bg5 h6 Bh4
  - +0.27: Qe7+ Qe2 cxd5 O-O Qxe2 Nxe2 O-O Bf4 Ba5 Nd4
  - +0.41: Bxc3+ bxc3 O-O O-O cxd5 Qf3 c5 h3 Be6 Rd1
  - +0.62: Qxd5 O-O Bxc3 bxc3 O-O c4 Qe5 Rb1 Ng4 g3
- Fascia: 7686 partite; vince il Bianco 42.5%, patta 10.5%, vince il Nero 46.9%
- Mosse più giocate: cxd5 75.2%, O-O 17.1%, Nxd5 3.9%, Qe7+ 2.6%, Qxd5 0.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c6d5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e8g8]] si gioca nel 17,1% dei casi [[f:5]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'83% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c6d5","distacco":"minimo","pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":17.096018735362996,"pos":"r1bqk2r/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":83.0289193302892,"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"}

## Posizione 182: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6

- FEN: `r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.08: Re1 Bxb3 Qxb3 Re8 Nf1 h6 Be3 Bxe3 Nxe3 Qd7
  - +0.03: Bxe6 fxe6 a4 Qe8 b4 Ba7 Ba3 b5 Bc1 h6
  - +0.03: h3 h6 Bc2 d5 exd5 Qxd5 Qe2 Rad8 Re1 Rfe8
  - 0.00: Qc2 Ba7 Re1 Ng4 Re2 Nf6 Re1
  - 0.00: Nc4 h6 Re1 Ba7 Be3 b5 Ncd2 Bxb3 axb3 Bxe3
- Fascia: 152 partite; vince il Bianco 55.3%, patta 4.6%, vince il Nero 40.1%
- Mosse più giocate: Bc2 59.2%, Re1 17.1%, h3 14.5%, Nc4 5.3%, Bxe6 2.6%
- Avversario: **Bc2** (59.2%, 90 partite, solida)
  - Base (mossa): L'alfiere in c2 difende il pedone in d3, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: L'alfiere in c2 difende il pedone in d3, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Al primo posto l'analisi mette [[l:P:f1e1]] [[f:3]]. [[l:P:b3c2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 59,2% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h6]], compare nel 20% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"d3","chi":"","con":"b","da":"c2","pezzo":"p","stato":"scoperto"},"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","type":"effetto","uci":"b3c2"} [2] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [4] {"level":4,"percent":59.210526315789465,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/1BPP1N2/PP1N1PPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"b3c2"} [5] {"level":4,"percent":20,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"h7h6"}

## Posizione 183: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3 Nd5

- FEN: `r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Nf3 Bd6 O-O Nf4 Re1 Nxd3 cxd3 O-O Nc3 c5
  - 0.00: h4 h6 Qh5 Qf6 Ne4 Qe6 Ng5
  - -0.20: Ne4 f5 Ng3 g6 O-O h5 Re1 Kf7 Be2 h4
  - -0.63: Nh3 Bxh3 gxh3 Bc5 Nc3 O-O O-O Nf4 Qf3 Nxd3
  - -1.98: Nxf7 Kxf7 O-O Kg8 Be2 h5 d3 Nb7 c4 Nf4
- Fascia: 5056 partite; vince il Bianco 40.0%, patta 5.1%, vince il Nero 54.9%
- Mosse più giocate: Nf3 44.7%, Ne4 38.7%, h4 6.8%, Nxf7 2.9%, O-O 2.1%
- Avversario: **Nf3** (44.7%, 2258 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco della donna in d8: in f3 è al sicuro, e da lì attacca il pedone in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco della donna in d8: in f3 è al sicuro, e da lì attacca il pedone in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Da f3 il cavallo controlla la casa d4 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g5f3]] compare nel 44,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8d6]], compare nel 69,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"d8","con":"q","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [2] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [4] {"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"g5f3"} [6] {"a":"g5f3","b":"h2h4","distacco":"minimo","pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":44.65981012658228,"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [8] {"level":4,"percent":69.12156166814552,"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8d6"}
- Avversario: **Ne4** (38.7%, 1958 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco della donna in d8: in e4 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco della donna in d8: in e4 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:g5f3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g5e4]] si gioca nel 38,7% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:d5f4]], che compare nel 51,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f7f5]] [[f:8]], che attacca il cavallo in e4 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"d8","con":"q","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5e4"} [3] {"pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"g5f3"} [5] {"a":"g5f3","b":"g5e4","distacco":"piccolo","pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":38.72626582278481,"pos":"r1bqkb1r/p4ppp/2p5/n2np1N1/8/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"g5e4"} [7] {"level":4,"percent":51.71355498721228,"pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d5f4"} [8] {"pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f7f5"} [9] {"kind":"attacca","params":{"casa":"e4","con":"p","da":"f5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f7f5"}

## Posizione 184: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Qf3 Rb8

- FEN: `1rbqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.16: Be2 Be7 Ne4 Nxe4 Qxe4 O-O Nc3 c5 Bd3 g6
  - 0.00: Bd3 Bd6 Bf5 h6 Bxc8 hxg5 Bf5 g6 Bd3 Kf8
  - -0.49: Bf1 Be7 d3 O-O Qd1 Ng4 Nh3 Nh6 Bxh6 gxh6
- Fascia: 988 partite; vince il Bianco 45.1%, patta 3.5%, vince il Nero 51.3%
- Mosse più giocate: Bxc6+ 60.5%, Bd3 20.2%, Ba4 15.8%, Be2 3.3%, a4 0.1%
- Avversario: **Bxc6+** (60.5%, 598 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:b5c6]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:a5c6]] [[f:2]], che prende l'alfiere in c6 [[f:3]] e difende il pedone in e5 [[f:4]]. Dopo [[l:P:b5c6]] il Nero ha un leggero vantaggio [[f:5]].
  - Approfondita: La mossa [[l:P:b5c6]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:a5c6]] [[f:2]], che prende l'alfiere in c6 [[f:3]] e difende il pedone in e5 [[f:4]]. Dopo [[l:P:b5c6]] il Nero ha un leggero vantaggio [[f:5]]. La mossa [[l:P:b5c6]] compare nel 60,5% delle partite tra giocatori da 1800 a 2199 [[f:6]].
  - Fatti: [1] {"minCp":82,"pos":"1rbqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","type":"perdita","uci":"b5c6"} [2] {"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","type":"migliore","uci":"a5c6"} [3] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","type":"effetto","uci":"a5c6"} [4] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","type":"effetto","uci":"a5c6"} [5] {"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [6] {"level":4,"percent":60.526315789473685,"pos":"1rbqkb1r/p4ppp/2p2n2/nB2p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","type":"frequenza","uci":"b5c6"}

## Posizione 185: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - -1.61: Nh3 Bg4 f3 Bxh3 gxh3 Bc5 Nc3 O-O Qe2 Nh5
  - -1.81: Nf3 e4 Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3 Bxh3
  - -2.27: Nxf7 Kxf7 O-O Bd6 d3 Rf8 Nd2 Kg8 h3 c5
  - -2.50: d3 hxg5 Bxg5 Bg4 Qxg4 Nxg4 Bxd8 Kxd8 Nd2 Kc7
  - -2.81: Nc3 hxg5 a3 Qc7 d3 g4 O-O Nb7 b4 Nd8
- Fascia: 6317 partite; vince il Bianco 31.6%, patta 3.2%, vince il Nero 65.2%
- Mosse più giocate: Nf3 89.3%, Nh3 3.4%, Nxf7 2.4%, Qf3 2.4%, b4 1.6%
- Avversario: **Nf3** (89.3%, 5638 partite, solida)
  - Base (mossa): Il cavallo torna in f3, al sicuro, e da lì punta il pedone in e5 [[f:1]][[f:2]]. Non serve difenderlo: con [[l:Q:e5e4]] il pedone avanza e attacca il cavallo [[f:3]].
  - Approfondita: Il Bianco rimette il cavallo in f3 e attacca il pedone in e5, rimasto senza difensori [[f:1]][[f:2]]. Nonostante questo, il Nero ha un vantaggio chiaro [[f:4]]. La tua mossa è [[l:Q:e5e4]]: il pedone scappa e nello stesso tempo colpisce il cavallo [[f:5]][[f:3]]. È anche la scelta più frequente in questa posizione [[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [2] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [3] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [4] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"f3","con":"n","da":"e5","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [6] {"level":2,"percent":69.22090413594101,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5e4"}

## Posizione 186: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.04: Nf3 e4 Ne5 Bc5 O-O Qd6 d4 Qxd4 Qxd4 Bxd4
  - 0.00: Nh3 Bc5 Nc3 O-O O-O Nb7 d3 a5 Bf3 Nd6
  - -1.64: b4 Bxb4 Nh3 O-O O-O Rb8 Kh1 Bxh3 gxh3 Nd5
  - -2.02: Nxf7 Kxf7 Nc3 Bd6 Bh5+ Kg8 Bg6 Bg4 f3 Bh5
  - -2.49: d4 hxg5 dxe5 Qxd1+ Bxd1 Nd5 O-O Nc4 Re1 Be7
- Fascia: 6658 partite; vince il Bianco 42.6%, patta 5.0%, vince il Nero 52.4%
- Mosse più giocate: Nf3 89.9%, Nh3 8.6%, Nxf7 1.0%, Ne4 0.3%, b4 0.1%
- Avversario: **Nf3** (89.9%, 5987 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in h6: in f3 è al sicuro, e da lì attacca il pedone in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in h6: in f3 è al sicuro, e da lì attacca il pedone in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Da f3 il cavallo controlla la casa d4 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g5h3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g5f3]] compare nell'89,9% delle partite [[f:7]]. Aspettati [[l:Q:e5e4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'88,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [2] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [4] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"g5f3"} [6] {"a":"g5f3","b":"g5h3","distacco":"minimo","pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.92189846800841,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/8/8/PPPPBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [8] {"level":4,"percent":88.85547201336675,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5e4"} [9] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5e4"}

## Posizione 187: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O

- FEN: `r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.21: d4 Bf6 Re2 b6 Re1 Bb7 a4 Re8 Rxe8+ Qxe8
  - +0.09: Re1 Nf5 d4 d5 c3 c5 dxc5 Bxc5 Qf3 Nh4
  - +0.09: c3 Ne8 d4 d5 Bf4 c6 Re1 a5 Qf3 Bf5
  - +0.08: Qf3 Ne8 c3 c6 Re1 d5 d4 Be6 Nd2 Bd6
  - +0.06: Nc3 Bf6 Re1 Re8 Rxe8+ Nxe8 Nd5 Bg5 c4 c6
- Fascia: 3178 partite; vince il Bianco 45.0%, patta 18.1%, vince il Nero 36.9%
- Mosse più giocate: d4 86.6%, Nc3 9.4%, d3 1.2%, c3 1.0%, Re1 0.7%
- Avversario: **d4** (86.6%, 2753 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e difende la torre in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e difende la torre in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e5e1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'86,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7f6]], compare nell'87,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"effetto","uci":"d2d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"p","da":"d4","pezzo":"r","stato":"scoperto"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"e5e1","distacco":"minimo","pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":86.62680931403398,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/8/8/PPPP1PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":87.37337192474675,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","top":true,"type":"frequenza","uci":"e7f6"} [9] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","type":"migliore","uci":"e7f6"}

## Posizione 188: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Bxc6 dxc6 7. Nxe5 Be7 8. d4 O-O

- FEN: `r1bq1rk1/ppp1bppp/2pn4/4N3/3P4/8/PPP2PPP/RNBQR1K1 w - -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - -0.30: Bf4 Re8 Nd2 Bf8 c3 a5 a4 Be6 Ng4 Nf5
  - -0.32: Nc3 Re8 Bf4 Bf5 Rc1 f6 Nd3 Bf8 Rxe8 Qxe8
  - -0.34: c3 a5 a4 f6 Ng4 Nf5 Qe2 Bd6 Nd2 Bd7
  - -0.34: h3 Re8 Bf4 Bf8 Nd2 Be6 Ng4 f6 Ne3 Qd7
  - -0.41: Nf3 Re8 Bf4 Bf8 Rxe8 Qxe8 Nbd2 Be6 Ng5 Bf5
- Fascia: 2930 partite; vince il Bianco 36.2%, patta 8.5%, vince il Nero 55.3%
- Mosse più giocate: Nc3 33.3%, c3 22.7%, Bf4 14.4%, c4 9.7%, Nd2 6.5%
- Fine della linea: copertura

## Posizione 189: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ Kxd8

- FEN: `r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: h3 h5 Nc3 Be7 Ne2 Nh4 Nxh4 Bxh4 Bd2 c5
  - +0.06: Rd1+ Ke8 Nc3 Ne7 a4 Ng6 a5 Bg4 Ra4 Bxf3
  - +0.03: Bf4 Bd7 Rd1 Kc8 Ng5 Be8 g4 Ne7 Bg3 b6
  - 0.00: Nc3 Bd7 h3 h6 b3 c5 Nd5 a5 a4 Nd4
- Fascia: 3072 partite; vince il Bianco 39.2%, patta 11.3%, vince il Nero 49.5%
- Mosse più giocate: Nc3 39.6%, Bg5+ 18.1%, Rd1+ 17.5%, h3 9.7%, Ng5 4.3%
- Fine della linea: copertura

## Posizione 190: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6 7. Bd3 d5 8. exd5 O-O

- FEN: `r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.12: O-O cxd5 h3 c6 Re1 Ba5 Qf3 Rb8 a3 Bc7
  - 0.00: dxc6 Re8+ Kf1 Qd6 Be3 Bxc3 bxc3 Qxc6 Bd4 Bb7
  - -0.11: Qf3 Bg4 Qf4 Re8+ Be3 Bd6 Qa4 cxd5 O-O Bd7
- Fascia: 1314 partite; vince il Bianco 30.4%, patta 11.8%, vince il Nero 57.8%
- Mosse più giocate: O-O 83.0%, dxc6 15.4%, Bg5 0.6%, Bd2 0.5%, a3 0.2%
- Avversario: **O-O** (83.0%, 1091 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation Accepted, Main Line» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation Accepted, Main Line» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d5c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'83% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c6d5]]: la trovi nell'83,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8g4]] [[f:8]], che attacca la donna in d1 [[f:9]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"openingId":"74171e0e1e","pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"nome"} [3] {"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"d5c6","distacco":"minimo","pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":83.0289193302892,"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"level":4,"percent":83.11057108140947,"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c6d5"} [8] {"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"c8g4"} [9] {"kind":"attacca","params":{"casa":"d1","con":"b","da":"g4","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8g4"}

## Posizione 191: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2

- FEN: `r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.11: h6 h3 d5 Nxe5 Nxe5 d4 Nxe4 dxc5 Nxc5 b4
  - +0.14: d5 exd5 Qxd5 Ng5 Bf5 Nde4 Be7 Qf3 Qd7 Nxf6+
  - +0.15: Ba7 h3 h6 Re1 Re8 Nf1 d5 exd5 Bxd5 Ng3
- Fascia: 110 partite; vince il Bianco 52.7%, patta 7.3%, vince il Nero 40.0%
- Mosse più giocate: h6 20.0%, Ba7 17.3%, d5 13.6%, Ne7 12.7%, Bg4 10.0%
- La tua mossa: **h6** (regola: migliore)
  - Base (mossa): Il pedone in h6 controlla la casa g5: se il cavallo in f3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 controlla la casa g5: se il cavallo in f3 si mette lì, può essere preso [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d6d5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:h7h6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 20% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:6]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"f3","da":"h6","pezzo":"n"},"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","type":"effetto","uci":"h7h6"} [2] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"d6d5","distacco":"minimo","pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":20,"pos":"r2q1rk1/1pp2ppp/p1npbn2/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","type":"migliore","uci":"h2h3"}

## Posizione 192: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3 Nd5 9. Nf3

- FEN: `r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - 0.00: Bd6 Nc3 O-O Be2 f5 d3 e4 Nd4 e3 Nxd5
  - +0.25: Bc5 O-O Nf4 Be2 e4 Ne1 O-O d3 Nxe2+ Qxe2
  - +0.37: Nb4 O-O Nxd3 cxd3 Bd6 b4 Nb7 Bb2 a5 Nxe5
  - +0.40: Nf4 Bf1 Bb4 c3 Bd6 d3 O-O Bxf4 exf4 Be2
  - +0.56: Qc7 O-O Bd6 Nc3 O-O a3 f5 b4 e4 bxa5
- Fascia: 2254 partite; vince il Bianco 43.8%, patta 6.2%, vince il Nero 50.0%
- Mosse più giocate: Bd6 69.1%, Nf4 23.4%, Bg4 3.2%, f5 1.6%, Bc5 1.2%
- La tua mossa: **Bd6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in d6: da lì difende il pedone in e5, che il cavallo in f3 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in d6: da lì difende il pedone in e5, che il cavallo in f3 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f8c5]], resta poco indietro [[f:5]][[f:6]]. [[l:P:f8d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,1% delle partite [[f:7]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 78,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"b","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"f8c5","distacco":"piccolo","pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":69.12156166814552,"pos":"r1bqkb1r/p4ppp/2p5/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"level":4,"percent":78.53470437017995,"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 193: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3 Nd5 9. Ne4

- FEN: `r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-cloud-eval`:
  - -0.16: f5 Nec3 Bd6 O-O O-O Be2 Be6 d3 Qf6 Nxd5
  - -0.10: Nf4 O-O Nxd3 cxd3 Be7 b4 Qxd3 Re1 Nc4 Qb3
  - +0.11: Be7 Be2 Nf4 O-O O-O d3 Nxe2+ Qxe2 c5 Ng3
  - +0.23: h5 O-O Nf4 Re1 Bg4 f3 Nxd3 cxd3 Be6 Nbc3
  - +0.38: Be6 O-O f5 Ng3 g6 Nc3 Bg7 Nxd5 Qxd5 Be2
- Fascia: 1955 partite; vince il Bianco 38.8%, patta 4.5%, vince il Nero 56.7%
- Mosse più giocate: Nf4 51.7%, f5 38.7%, Be7 7.2%, Bf5 1.1%, Be6 0.3%
- La tua mossa: **f5** (regola: migliore)
  - Base (mossa): Il pedone in f5 attacca il cavallo in e4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in f5 attacca il cavallo in e4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d5f4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:f7f5]] compare nel 38,7% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e4c3]], compare nel 61,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"p","da":"f5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f7f5"} [2] {"pos":"r1bqkb1r/p5pp/2p5/n2npp2/4N3/3B4/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f7f5"} [4] {"a":"f7f5","b":"d5f4","distacco":"minimo","pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":38.670076726342714,"pos":"r1bqkb1r/p4ppp/2p5/n2np3/4N3/3B4/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f7f5"} [6] {"level":4,"percent":61.72185430463576,"pos":"r1bqkb1r/p5pp/2p5/n2npp2/4N3/3B4/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4c3"} [7] {"pos":"r1bqkb1r/p5pp/2p5/n2npp2/4N3/3B4/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4c3"}

## Posizione 194: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Qf3 Rb8 9. Bxc6+

- FEN: `1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -0.66: Nxc6 Qxc6+ Nd7 Nf3 Be7 O-O O-O Qc4 Rb6 d3
  - +2.67: Bd7 Bd5 Qc7 Bxf7+ Ke7 Nc3 h6 Qxf6+ gxf6 Nd5+
  - +3.62: Ke7 Qa3+ Qd6 Qxa5 Qxc6 Qxe5+ Kd7 Qxb8 Bd6 Qxa7+
- Fascia: 598 partite; vince il Bianco 40.6%, patta 4.0%, vince il Nero 55.4%
- Mosse più giocate: Nxc6 99.0%, Bd7 0.5%, Nd7 0.5%
- La tua mossa: **Nxc6** (regola: punizione)
  - Base (mossa): Il Nero prende in c6 un alfiere con il cavallo (l'avversario può riprendere): da lì il cavallo difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il cavallo (l'avversario può riprendere): da lì il cavallo difende il pedone in e5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il Nero ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c8d7]], la differenza è sensibile [[f:5]][[f:6]]. [[l:P:a5c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3c6]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","type":"effetto","uci":"a5c6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","type":"effetto","uci":"a5c6"} [3] {"kind":"para-scacco","params":{"a":"c6","modo":"prende","pezzo":"n"},"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","type":"effetto","uci":"a5c6"} [4] {"pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","type":"migliore","uci":"a5c6"} [6] {"a":"a5c6","b":"c8d7","distacco":"sensibile","pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":98.99665551839465,"pos":"1rbqkb1r/p4ppp/2B2n2/n3p1N1/8/5Q2/PPPP1PPP/RNB1K2R b KQk -","top":true,"type":"frequenza","uci":"a5c6"} [8] {"level":4,"percent":100,"pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","top":true,"type":"frequenza","uci":"f3c6"} [9] {"pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","type":"migliore","uci":"f3c6"}

## Posizione 195: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -2.23: e4 Qe2 Be6 Ng1 Bc5 b4 Bxb4 Bb3 Bc8 Qe3
  - -0.24: Ba6 d3 e4 Nfd2 Bc5 Nb3 Bb6 O-O O-O Nc3
  - +0.45: Bc5 O-O Ba6 d4 Bxf1 Qxf1 e4 dxc5 exf3 Qe1+
  - +0.72: Be6 c3 e4 Nd4 Bd7 O-O c5 Nf5 g6 Ng3
  - +0.76: Be7 d3 e4 dxe4 Qxd1+ Kxd1 Nxe4 Be3 Bg4 Nd2
- Fascia: 5637 partite; vince il Bianco 31.8%, patta 3.4%, vince il Nero 64.9%
- Mosse più giocate: e4 87.0%, Bd6 5.8%, Bg4 3.9%, Bc5 1.2%, Qc7 0.5%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone si salva attaccando: da e4 colpisce il cavallo in f3 [[f:1]][[f:2]]. Il Nero ha un vantaggio chiaro [[f:3]].
  - Approfondita: Ancora una volta un pedone caccia il cavallo, e intanto si toglie lui stesso dall'attacco [[f:1]][[f:2]]. Il Nero ha un vantaggio chiaro [[f:3]]. Se il Bianco avanza con [[l:Q:f3e5]], è un errore [[f:4]]. Se il Bianco gioca [[l:Q:f3e5]], la tua mossa è [[l:r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -:d8d4]], che colpisce insieme l'alfiere in a4 e il cavallo in e5 [[f:5]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"f3","con":"n","da":"e5","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [2] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [3] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [4] {"minCp":142,"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"f3e5"} [5] {"kind":"doppio-attacco","params":{"casa1":"a4","casa2":"e5","chi":"","chiPezzo":"","con":"q","da":"d4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8d4"}

## Posizione 196: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - -0.04: e4 Ne5 Bc5 O-O Qd6 d4 Qxd4 Qxd4 Bxd4 Nc4
  - +0.68: Bd6 d3 O-O O-O Qc7 Nc3 Bf5 Nd2 Nd5 Nce4
  - +0.77: Qc7 d3 Bd6 O-O O-O Nc3 Bf5 Nd2 Nd5 Nce4
  - +0.93: Bc5 d3 O-O O-O Re8 b3 e4 dxe4 Qxd1 Rxd1
  - +1.31: c5 Nxe5 Bd6 Bb5+ Kf8 Nf3 g5 Nc3 g4 Nh4
- Fascia: 5985 partite; vince il Bianco 42.3%, patta 5.1%, vince il Nero 52.7%
- Mosse più giocate: e4 88.9%, Bd6 8.3%, Bc5 1.9%, Bg4 0.2%, Qc7 0.2%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone si toglie dall'attacco del cavallo in f3: in e4 è al sicuro, e da lì attacca il cavallo in f3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone si toglie dall'attacco del cavallo in f3: in e4 è al sicuro, e da lì attacca il cavallo in f3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f8d6]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:e5e4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'88,9% delle partite [[f:6]]. Aspettati [[l:Q:f3e5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 79,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"f3","con":"n","da":"e5","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [2] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [3] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5e4"} [5] {"a":"e5e4","b":"f8d6","distacco":"sensibile","pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":88.85547201336675,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/8/5N2/PPPPBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5e4"} [7] {"level":4,"percent":79.59375587737446,"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 197: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4

- FEN: `r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.01: Bf6 Re1 Re8 c3 Rxe1 Qxe1 Ne8 Bf4 d5 Nd2
  - +0.20: Ne8 d5 d6 Re1 Bg5 a4 Bxc1 Qxc1 a5 Qd2
  - +0.28: b6 Nc3 Bb7 Qd3 Bf6 Re1 Bg5 Bxg5 Qxg5 Re5
  - +0.31: c6 Nc3 Bf6 Re1 Nf5 d5 d6 Bf4 Bd7 Qd3
  - +0.43: Re8 Nc3 Bf6 Rxe8+ Nxe8 Nd5 Bh4 g3 Bf6 Qf3
- Fascia: 2764 partite; vince il Bianco 45.7%, patta 18.6%, vince il Nero 35.7%
- Mosse più giocate: Bf6 87.4%, Ne8 6.3%, b6 2.0%, Re8 2.0%, f6 1.0%
- La tua mossa: **Bf6** (regola: migliore)
  - Base (mossa): Con questa mossa l'alfiere in f6 mette sotto tiro la torre in e5, che vale più dell'alfiere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con questa mossa l'alfiere in f6 mette sotto tiro la torre in e5, che vale più dell'alfiere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d6e8]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:e7f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'87,4% delle partite [[f:5]]. Aspettati [[l:Q:e5e1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 91% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"b","da":"f6","perche":"vale-di-piu","pezzo":"r"},"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","type":"effetto","uci":"e7f6"} [2] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","type":"migliore","uci":"e7f6"} [4] {"a":"e7f6","b":"d6e8","distacco":"piccolo","pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":87.37337192474675,"pos":"r1bq1rk1/ppppbppp/3n4/4R3/3P4/8/PPP2PPP/RNBQ1BK1 b - -","top":true,"type":"frequenza","uci":"e7f6"} [6] {"level":4,"percent":90.97308488612836,"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"e5e1"} [7] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"migliore","uci":"e5e1"}

## Posizione 198: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6 7. Bd3 d5 8. exd5 O-O 9. O-O

- FEN: `r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bg4 f3 Bh5 dxc6 Qd4+ Kh1 Bxc3 bxc3 Qxc3 Bf4
  - +0.07: cxd5 h3 c6 Bf4 Re8 Qf3 Bd6 Rfe1 Be6 b3
  - +0.27: Bxc3 bxc3 cxd5 Qf3 Bg4 Qf4 c5 c4 Bh5 cxd5
- Fascia: 3292 partite; vince il Bianco 38.6%, patta 11.5%, vince il Nero 49.8%
- Mosse più giocate: cxd5 83.1%, Bg4 11.8%, Bxc3 2.7%, Nxd5 1.8%, Ng4 0.2%
- La tua mossa: **Bg4** (regola: migliore)
  - Base (mossa): L'alfiere esce in g4 e da lì attacca la donna in d1, che vale più dell'alfiere [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g4 e da lì attacca la donna in d1, che vale più dell'alfiere [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c6d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c8g4]] compare nell'11,8% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Aspettati [[l:Q:f2f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 70,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8g4"} [2] {"kind":"attacca","params":{"casa":"d1","con":"b","da":"g4","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8g4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"effetto","uci":"c8g4"} [4] {"pos":"r2q1rk1/p1p2ppp/2p2n2/3P4/1b4b1/2NB4/PPP2PPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"migliore","uci":"c8g4"} [6] {"a":"c8g4","b":"c6d5","distacco":"minimo","pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":11.816524908869988,"pos":"r1bq1rk1/p1p2ppp/2p2n2/3P4/1b6/2NB4/PPP2PPP/R1BQ1RK1 b - -","type":"frequenza","uci":"c8g4"} [8] {"level":4,"percent":70.36082474226805,"pos":"r2q1rk1/p1p2ppp/2p2n2/3P4/1b4b1/2NB4/PPP2PPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"f2f3"} [9] {"pos":"r2q1rk1/p1p2ppp/2p2n2/3P4/1b4b1/2NB4/PPP2PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f2f3"}

## Posizione 199: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2 h6

- FEN: `r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.03: h3 d5 exd5 Qxd5 Qe2 Rad8 Re1 Bf5 Ne4 Be7
  - 0.00: a4 a5 Qe2 Kh8 Rd1 Ng4 Rf1
  - -0.14: a3 Re8 h3 d5 exd5 Qxd5 b4 Ba7 c4 Qd7
  - -0.14: b4 Ba7 a4 d5 h3 Re8 Bb2 dxe4 dxe4 Qd6
  - -0.21: Nb3 Ba7 Re1 Re8 Be3 Bxe3 Rxe3 Ne7 d4 Ng6
- Fascia: 78 partite; vince il Bianco 55.1%, patta 5.1%, vince il Nero 39.7%
- Mosse più giocate: Re1 43.6%, h3 43.6%, Nb3 3.8%, b4 2.6%, Qe2 2.6%
- Avversario: **Re1** (43.6%, 34 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:f1e1]] è un errore [[f:1]]. La risposta migliore è [[l:Q:f6g4]] [[f:2]], che attacca il pedone in f2 [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:f1e1]] il vantaggio del Nero è chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:f1e1]] è un errore [[f:1]]. La risposta migliore è [[l:Q:f6g4]] [[f:2]], che attacca il pedone in f2 [[f:3]] e lasciando f6 apre la strada alla donna in d8 [[f:4]]. Dopo [[l:P:f1e1]] il vantaggio del Nero è chiaro [[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1e1]] si gioca nel 43,6% dei casi [[f:6]].
  - Fatti: [1] {"minCp":136,"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","type":"perdita","uci":"f1e1"} [2] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"migliore","uci":"f6g4"} [3] {"kind":"attacca","params":{"casa":"f2","con":"n","da":"g4","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [5] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [6] {"level":4,"percent":43.58974358974359,"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQ1RK1 w - -","type":"frequenza","uci":"f1e1"}

## Posizione 200: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3 Nd5 9. Nf3 Bd6

- FEN: `r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - 0.00: O-O Nf4 Nc3 Nxd3 cxd3 O-O Ne4 Bc7 Re1 Qxd3
  - 0.00: Nc3 Nf4 O-O Nxd3 cxd3 O-O Ne4 Bc7 Re1 Qxd3
  - -1.06: g3 f5 Be2 e4 Nh4 f4 Nc3 Qe7 Nxd5 cxd5
  - -1.21: b4 Nxb4 O-O O-O Bb2 Nxd3 cxd3 Re8 Re1 f6
  - -1.37: h4 O-O Be2 Nf4 d3 Nxg2+ Kf1 Nf4 Bxf4 exf4
- Fascia: 1556 partite; vince il Bianco 40.0%, patta 6.6%, vince il Nero 53.4%
- Mosse più giocate: O-O 78.5%, Nc3 13.9%, Be4 1.9%, c4 1.3%, h3 1.1%
- Avversario: **O-O** (78.5%, 1222 partite, solida)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 78,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 59,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d5f4]] [[f:7]], che controlla la casa d5 al centro [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1c3","distacco":"minimo","pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":78.53470437017995,"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":59.885620915032675,"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d5f4"} [8] {"kind":"controlla-centro","params":{"case":"d5","da":"f4","pezzo":"n"},"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d5f4"}

## Posizione 201: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3 Nd5 9. Ne4 f5

- FEN: `r1bqkb1r/p5pp/2p5/n2npp2/4N3/3B4/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.14: Nec3 Bd6 Be2 O-O O-O Be6 d3 Qf6 Nxd5 cxd5
  - -0.17: Ng3 g6 O-O h5 Re1 h4 Nf1 Bg7 Be2 h3
  - -1.76: O-O fxe4 Qh5+ g6 Qxe5+ Kf7 Bxe4 Nf6 d3 Bd6
  - -2.04: Nbc3 fxe4 Qh5+ g6 Qxe5+ Kf7 Nxe4 Bg7 Nd6+ Kg8
  - -2.63: h3 fxe4 Qh5+ g6 Qxe5+ Kf7 Bxe4 Bh6 O-O Re8
- Fascia: 755 partite; vince il Bianco 40.5%, patta 3.8%, vince il Nero 55.6%
- Mosse più giocate: Nec3 61.7%, Ng3 36.6%, Qh5+ 1.2%, c4 0.3%, b4 0.1%
- Fine della linea: copertura

## Posizione 202: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Qf3 Rb8 9. Bxc6+ Nxc6

- FEN: `1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-eval-archive`:
  - -0.61: Qxc6+ Nd7 Nf3 Be7 Nc3 Rb6 Qe4 Bb7 Qe2 O-O
  - -3.42: Nxf7 Kxf7 Qxc6 Rb4 d3 Bb7 Qc3 Bxg2 a3 Rg4
  - -3.92: Ne6 Bxe6 Qxc6+ Bd7 Qf3 Rb6 d3 Re6 Nc3 Bc6
  - -4.07: O-O Nd4 Qd1 h6 Nf3 Bg4 d3 Bxf3 gxf3 Bd6
  - -4.09: d3 Qc7 c3 Bg4 Qe3 h6 Nf3 Bd6 O-O O-O
- Fascia: 592 partite; vince il Bianco 40.0%, patta 4.1%, vince il Nero 55.9%
- Mosse più giocate: Qxc6+ 100.0%
- Avversario: **Qxc6+** (100.0%, 592 partite, solida)
  - Base (mossa): Il Bianco prende in c6 un cavallo con la donna senza che l'avversario possa riprendere subito: da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con la donna senza che l'avversario possa riprendere subito: da lì la donna dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:g5f7]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:f3c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 100% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f6d7]], compare nell'85,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"q","preso":"n","riprende":"no"},"pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","type":"effetto","uci":"f3c6"} [2] {"kind":"scacco","params":{"da":"c6","pezzo":"q"},"pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","type":"effetto","uci":"f3c6"} [3] {"pos":"1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [4] {"pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","type":"migliore","uci":"f3c6"} [5] {"a":"f3c6","b":"g5f7","distacco":"sensibile","pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":100,"pos":"1rbqkb1r/p4ppp/2n2n2/4p1N1/8/5Q2/PPPP1PPP/RNB1K2R w KQk -","top":true,"type":"frequenza","uci":"f3c6"} [7] {"level":4,"percent":85.32883642495784,"pos":"1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -","top":true,"type":"frequenza","uci":"f6d7"} [8] {"pos":"1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -","type":"migliore","uci":"f6d7"}

## Posizione 203: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3 e4

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -1.93: Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3 Bxh3 gxh3 Bxf2+
  - -2.18: Qe2 Be6 Ne5 Qd4 Bxc6+ Nxc6 Qb5 Bc5 Qxc6+ Ke7
  - -2.60: Nc3 exf3 Qxf3 Be7 d3 O-O O-O Bd7 Qg3 Kh8
  - -2.71: Nh4 Ng4 g3 Qd4 O-O Qxa4 d4 Bb4 Nd2 Nf6
  - -2.73: O-O exf3 Qxf3 Be7 a3 O-O b4 Nc4 Qe2 Nd6
- Fascia: 4904 partite; vince il Bianco 30.0%, patta 3.2%, vince il Nero 66.8%
- Mosse più giocate: Qe2 46.0%, Ne5 27.7%, Ng1 20.7%, Nd4 2.8%, Nh4 2.0%
- Fine della linea: copertura

## Posizione 204: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -0.11: Ne5 Bd6 d4 exd3 Nxd3 O-O O-O Qc7 g3 Bf5
  - -1.33: Ng1 Bc5 d4 exd3 Qxd3 Qb6 Kf1 O-O Nc3 Rd8
  - -2.54: O-O exf3 Bxf3 Be7 d3 Qc7 c3 O-O Qa4 Bd7
  - -2.60: c3 exf3 Bxf3 Ba6 d3 Qxd3 Qxd3 Bxd3 b4 O-O-O
  - -2.65: b3 exf3 Bxf3 Bd6 O-O O-O d4 Bf5 c4 Re8
- Fascia: 5317 partite; vince il Bianco 41.1%, patta 4.9%, vince il Nero 54.0%
- Mosse più giocate: Ne5 79.6%, Ng1 17.2%, Nh4 1.7%, Nd4 1.4%, d4 0.1%
- Avversario: **Ne5** (79.6%, 4232 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e4: in e5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Lasciando f3, la mossa dà più spazio all'alfiere in e2 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e4: in e5 è al sicuro, e da lì occupa il centro [[f:1]][[f:2]]. Lasciando f3, la mossa dà più spazio all'alfiere in e2 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f3g1]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3e5]] compare nel 79,6% delle partite [[f:7]]. Aspettati [[l:Q:f8d6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 37,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"e4","con":"p","da":"f3","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"kind":"apre","params":{"pezzi":"be2"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"f3g1","distacco":"sensibile","pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":79.59375587737446,"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/4p3/5N2/PPPPBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"level":4,"percent":37.40241305890702,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8d6"}

## Posizione 205: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6

- FEN: `r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-cloud-eval`:
  - +0.06: Re1 Re8 Bf4 Rxe1 Qxe1 Ne8 c3 d5 Nd2 Bf5
  - +0.05: Re2 b6 Re1 Bb7 a4 Re8 Rxe8+ Nxe8 a5 d5
  - -0.18: Re3 Nf5 Rd3 b6 c4 d5 cxd5 Qxd5 Nc3 Qd7
  - -0.18: Bd3 Bxe5 dxe5 Ne8 Nc3 d6 Qh5 g6 Qh6 Be6
  - -0.24: Rh5 g6 Rh3 Nf5 c3 d5 Na3 h5 Bf4 Re8
- Fascia: 2415 partite; vince il Bianco 45.3%, patta 19.5%, vince il Nero 35.2%
- Mosse più giocate: Re1 91.0%, Bd3 4.6%, Re2 2.6%, Rh5 0.8%, Re3 0.5%
- Avversario: **Re1** (91.0%, 2197 partite, solida)
  - Base (mossa): La torre si toglie dall'attacco dell'alfiere in f6: in e1 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La torre si toglie dall'attacco dell'alfiere in f6: in e1 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e5e2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e5e1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 91% delle partite [[f:6]]. Aspettati [[l:Q:f8e8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 52,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e1","attaccante":"f6","con":"b","da":"e5","pezzo":"r"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"effetto","uci":"e5e1"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"e1","pezzo":"r"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"effetto","uci":"e5e1"} [3] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","type":"migliore","uci":"e5e1"} [5] {"a":"e5e1","b":"e5e2","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":90.97308488612836,"pos":"r1bq1rk1/pppp1ppp/3n1b2/4R3/3P4/8/PPP2PPP/RNBQ1BK1 w - -","top":true,"type":"frequenza","uci":"e5e1"} [7] {"level":4,"percent":52.27479526842585,"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"f8e8"} [8] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"migliore","uci":"f8e8"}

## Posizione 206: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6 7. Bd3 d5 8. exd5 O-O 9. O-O Bg4

- FEN: `r2q1rk1/p1p2ppp/2p2n2/3P4/1b4b1/2NB4/PPP2PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.21: f3 Bh5 dxc6 Qd4+ Kh1 Bxc3 bxc3 Qxc3 Bf4 Qxc6
  - +0.16: Ne2 cxd5 h3 Bh5 c4 Re8 Qc2 Bg6 Rd1 Bd6
  - +0.01: Qd2 cxd5 a3 Be7 h3 Be6 b4 h6 Nb5 a5
  - 0.00: Be2 Bxe2 Nxe2 cxd5 Bg5 Re8 Ng3 Re5 Qd4 Rxg5
  - -0.30: Qe1 Re8 Qd2 cxd5 h3 Bh5 a3 Bf8 Ne2 Bxe2
- Fascia: 388 partite; vince il Bianco 33.5%, patta 15.7%, vince il Nero 50.8%
- Mosse più giocate: f3 70.4%, Be2 18.8%, Qd2 5.9%, Ne2 3.6%, Bg5 0.5%
- Fine della linea: copertura

## Posizione 207: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2 h6 10. Re1

- FEN: `r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -1.33: Ng4 Re2 Bxf2+ Rxf2 Ne3 Qe2 Nxc2 Rb1 Bxa2 b4
  - +0.08: Re8 h3 Ba7 Nf1 d5 exd5 Nxd5 Ng3 Qd6 Nh4
  - +0.12: Bb6 Nf1 Re8 h3 d5 exd5 Bxd5 Ng3 Qd6 Bd2
  - +0.13: Ba7 Nf1 Re8 Ng3 d5 exd5 Bxd5 Nh4 Bc5 Nhf5
  - +0.23: Nh7 Nf1 Qf6 Ne3 Ba7 Nd5 Qd8 Be3 f5 Bxa7
- Fascia: 166 partite; vince il Bianco 48.2%, patta 3.0%, vince il Nero 48.8%
- Mosse più giocate: Ng4 27.7%, Ba7 13.3%, Ne7 12.0%, Bg4 10.8%, Re8 8.4%
- La tua mossa: **Ng4** (regola: punizione)
  - Base (mossa): Con questa mossa il cavallo in g4 mette sotto tiro il pedone in f2, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:3]].
  - Approfondita: Con questa mossa il cavallo in g4 mette sotto tiro il pedone in f2, che, una volta preso, non può essere ripreso: c'è solo il re a proteggerlo, e lì non può riprendere [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il Nero ha un vantaggio chiaro [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f8e8]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:f6g4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 27,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:e1e2]] [[f:7]], che difende il pedone in f2 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f2","con":"n","da":"g4","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"effetto","uci":"f6g4"} [3] {"pos":"r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [4] {"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","type":"migliore","uci":"f6g4"} [5] {"a":"f6g4","b":"f8e8","distacco":"sensibile","pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":27.710843373493976,"pos":"r2q1rk1/1pp2pp1/p1npbn1p/2b1p3/4P3/2PP1N2/PPBN1PPP/R1BQR1K1 b - -","top":true,"type":"frequenza","uci":"f6g4"} [7] {"pos":"r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -","type":"migliore","uci":"e1e2"} [8] {"kind":"difende","params":{"attaccante":"c5","casa":"f2","chi":"b","con":"r","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -","type":"effetto","uci":"e1e2"}

## Posizione 208: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3 Nd5 9. Nf3 Bd6 10. O-O

- FEN: `r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.09: Nf4 Nc3 Nxd3 cxd3 O-O Re1 c5 b3 f6 Ba3
  - +0.15: O-O Re1 f5 Nxe5 Qf6 Nf3 g5 g3 f4 Nc3
  - +0.41: f5 Nxe5 O-O Nf3 g5 g3 f4 Nc3 fxg3 fxg3
  - +0.60: Qc7 Nc3 O-O a3 f5 b4 e4 bxa5 exd3 Nxd5
  - +0.60: Bc7 Nc3 O-O Be2 c5 Re1 Bb7 Bf1 Nc6 d3
- Fascia: 1224 partite; vince il Bianco 40.9%, patta 7.8%, vince il Nero 51.3%
- Mosse più giocate: O-O 59.9%, Nf4 34.6%, f5 3.0%, Bg4 2.0%, Qe7 0.2%
- La tua mossa: **Nf4** (regola: migliore)
  - Base (mossa): Il cavallo in f4 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il cavallo in f4 tiene d'occhio la casa d5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e8g8]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d5f4]] si gioca nel 34,6% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1e1]]: la trovi nel 52,6% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b1c3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"f4","pezzo":"n"},"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"d5f4"} [2] {"pos":"r1bqk2r/p4ppp/2pb4/n3p3/5n2/3B1N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"d5f4"} [4] {"a":"d5f4","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":34.64052287581699,"pos":"r1bqk2r/p4ppp/2pb4/n2np3/8/3B1N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"frequenza","uci":"d5f4"} [6] {"level":4,"percent":52.63157894736842,"pos":"r1bqk2r/p4ppp/2pb4/n3p3/5n2/3B1N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [7] {"pos":"r1bqk2r/p4ppp/2pb4/n3p3/5n2/3B1N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqk2r/p4ppp/2pb4/n3p3/5n2/3B1N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"b1c3"}

## Posizione 209: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Qf3 Rb8 9. Bxc6+ Nxc6 10. Qxc6+

- FEN: `1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.79: Nd7 d3 Be7 Nf3 O-O Nc3 Rb4 Nd5 Bb7 Nxe7+
  - +0.88: Bd7 Qc4 Qe7 Nc3 h6 Nge4 Rc8 Nxf6+ Qxf6 Qe2
  - +1.61: Qd7 Qxd7+ Nxd7 O-O Be7 d3 Bb7 b3 O-O Na3
  - +2.97: Ke7 b3 Qd7 Qxd7+ Nxd7 Ba3+ Ke8 Bxf8 Rxf8 d3
- Fascia: 593 partite; vince il Bianco 40.0%, patta 4.0%, vince il Nero 56.0%
- Mosse più giocate: Nd7 85.3%, Bd7 14.3%, Qd7 0.3%
- La tua mossa: **Nd7** (regola: migliore)
  - Base (mossa): Con il cavallo in d7 lo scacco è parato [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]].
  - Approfondita: Con il cavallo in d7 lo scacco è parato [[f:1]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c8d7]], la differenza è sensibile [[f:3]][[f:4]]. [[l:P:f6d7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'85,3% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d2d3]], compare nel 47,8% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"d7","modo":"in-mezzo","pezzo":"n"},"pos":"1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -","type":"effetto","uci":"f6d7"} [2] {"pos":"1rbqkb1r/p2n1ppp/2Q5/4p1N1/8/8/PPPP1PPP/RNB1K2R w KQk -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [3] {"pos":"1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -","type":"migliore","uci":"f6d7"} [4] {"a":"f6d7","b":"c8d7","distacco":"sensibile","pos":"1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":85.32883642495784,"pos":"1rbqkb1r/p4ppp/2Q2n2/4p1N1/8/8/PPPP1PPP/RNB1K2R b KQk -","top":true,"type":"frequenza","uci":"f6d7"} [6] {"level":4,"percent":47.82608695652174,"pos":"1rbqkb1r/p2n1ppp/2Q5/4p1N1/8/8/PPPP1PPP/RNB1K2R w KQk -","top":true,"type":"frequenza","uci":"d2d3"} [7] {"pos":"1rbqkb1r/p2n1ppp/2Q5/4p1N1/8/8/PPPP1PPP/RNB1K2R w KQk -","type":"migliore","uci":"d2d3"}

## Posizione 210: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4 10. Ne5

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Bd6 d4 exd3 Nxd3 O-O O-O Qc7 Bf3 Bxh2+ Kh1
  - 0.00: Bc5 O-O Qd6 d4 Qxd4 Qxd4 Bxd4 Nc4 Nxc4 Bxc4
  - +0.26: Qc7 d4 exd3 Nxd3 Bd6 b3 Bf5 Bb2 O-O O-O
- Fascia: 4227 partite; vince il Bianco 43.9%, patta 5.1%, vince il Nero 51.0%
- Mosse più giocate: Bd6 37.4%, Qd4 24.0%, Bc5 21.5%, Qd5 12.4%, Qc7 2.1%
- La tua mossa: **Bd6** (regola: migliore)
  - Base (mossa): L'alfiere esce in d6 e da lì attacca il cavallo in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d6 e da lì attacca il cavallo in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f8c5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 37,4% delle partite [[f:7]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 60,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"attacca","params":{"casa":"e5","con":"b","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"r1bqk2r/p4pp1/2pb1n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":37.40241305890702,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"level":4,"percent":60.69620253164557,"pos":"r1bqk2r/p4pp1/2pb1n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"pos":"r1bqk2r/p4pp1/2pb1n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 211: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1

- FEN: `r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.04: Re8 c3 Rxe1 Qxe1 Ne8 a4 a5 Bf4 d5 Nd2
  - +0.09: Nf5 c3 c6 a4 d5 a5 Bd7 Bf4 Bg5 Bxg5
  - +0.14: a5 Nc3 Nf5 d5 d6 Ne4 Be5 a4 c6 Bc4
  - +0.18: c6 Nc3 Nf5 d5 d6 Bf4 Bd7 Qd3 Bxc3 bxc3
  - +0.30: b6 Nc3 Bb7 Qd3 Bg5 Bxg5 Qxg5 Re5 Qf4 Rae1
- Fascia: 2198 partite; vince il Bianco 44.7%, patta 20.4%, vince il Nero 34.9%
- Mosse più giocate: Re8 52.3%, Nf5 38.5%, b6 5.7%, c6 1.2%, Ne8 1.2%
- La tua mossa: **Re8** (regola: migliore)
  - Base (mossa): La torre in e8 tiene d'occhio le case e4 ed e5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: La torre in e8 tiene d'occhio le case e4 ed e5 al centro [[f:1]]. Da e8 la torre controlla una colonna senza pedoni [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d6f5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 52,3% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 47,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e1e8]] [[f:8]], che dà scacco al re [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"e8","pezzo":"r"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"effetto","uci":"f8e8"} [2] {"kind":"colonna","params":{"casa":"e8","colonna":"e","tipo":"aperta"},"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"effetto","uci":"f8e8"} [3] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","type":"migliore","uci":"f8e8"} [5] {"a":"f8e8","b":"d6f5","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":52.27479526842585,"pos":"r1bq1rk1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 b - -","top":true,"type":"frequenza","uci":"f8e8"} [7] {"level":4,"percent":47.693646649260224,"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","type":"migliore","uci":"e1e8"} [9] {"kind":"scacco","params":{"da":"e8","pezzo":"r"},"pos":"r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -","type":"effetto","uci":"e1e8"}

## Posizione 212: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 a6 6. O-O d6 7. Bb3 O-O 8. Nbd2 Be6 9. Bc2 h6 10. Re1 Ng4

- FEN: `r2q1rk1/1pp2pp1/p1npb2p/2b1p3/4P1n1/2PP1N2/PPBN1PPP/R1BQR1K1 w - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - -1.32: Re2 Bxf2+ Rxf2 Ne3 Qe2 Nxc2 Rb1 Bxa2 b4 Bxb1
  - -1.41: Rf1 Bxf2+ Rxf2 Ne3 Qe2 Nxc2 Rb1 Bxa2 b4 Bxb1
  - -1.81: d4 exd4 Re2 dxc3 bxc3 Nge5 Nxe5 dxe5 h3 Qf6
  - -3.14: Qe2 Bxf2+ Kh1 Bxe1 Nxe1 f5 h3 Nf6 Nef3 d5
  - -3.21: Kf1 Bxf2 h3 Ne3+ Rxe3 Bxe3 Qe1 Bf4 Kg1 Qf6
- Fascia: 46 partite; vince il Bianco 41.3%, patta 2.2%, vince il Nero 56.5%
- Mosse più giocate: Re2 73.9%, Rf1 23.9%, d4 2.2%
- Fine della linea: dati-insufficienti

## Posizione 213: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Bd3 Nd5 9. Nf3 Bd6 10. O-O Nf4

- FEN: `r1bqk2r/p4ppp/2pb4/n3p3/5n2/3B1N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-cloud-eval`:
  - +0.07: Nc3 Nxd3 cxd3 O-O Re1 f6 Ne4 c5 b3 Be7
  - +0.07: Re1 Nxd3 cxd3 O-O Nc3 f6 Ne4 c5 b3 Nb7
  - -0.06: Be2 Nxg2 Nc3 Nh4 Ne4 Bc7 d4 Nxf3+ Bxf3 O-O
  - -0.07: b4 Bxb4 Re1 Nxd3 cxd3 O-O Bb2 f6 d4 exd4
  - -0.23: Ne1 O-O Be2 c5 d3 Nxe2+ Qxe2 Nc6 c3 Ba6
- Fascia: 475 partite; vince il Bianco 36.0%, patta 12.0%, vince il Nero 52.0%
- Mosse più giocate: Re1 52.6%, Nc3 20.8%, Be2 17.3%, Be4 6.9%, b4 0.6%
- Fine della linea: copertura

## Posizione 214: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Qf3 Rb8 9. Bxc6+ Nxc6 10. Qxc6+ Nd7

- FEN: `1rbqkb1r/p2n1ppp/2Q5/4p1N1/8/8/PPPP1PPP/RNB1K2R w KQk -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.77: d3 Be7 Nf3 O-O Nc3 Rb4 Nd5 Bb7 Nxe7+ Qxe7
  - -0.97: Nf3 Rb6 Qe4 Be7 O-O Bb7 Qe2 Rg6 d3 O-O
  - -1.29: h4 h6 Nf3 Rb6 Qe4 f5 Qa4 Bd6 Nc3 O-O
  - -1.37: d4 Be7 Nf3 Rb6 Qa4 O-O O-O Bb7 Nbd2 e4
  - -1.46: Nxf7 Kxf7 Qc4+ Ke8 Nc3 Rb4 Qe2 Bb7 a3 Rb6
- Fascia: 506 partite; vince il Bianco 37.2%, patta 4.5%, vince il Nero 58.3%
- Mosse più giocate: d3 47.8%, d4 15.6%, Ne4 11.7%, Nf3 9.5%, Nc3 4.0%
- Fine della linea: copertura

## Posizione 215: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4 10. Ne5 Bd6

- FEN: `r1bqk2r/p4pp1/2pb1n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-eval-archive`:
  - +0.04: d4 exd3 Nxd3 O-O g3 Bf5 O-O Qc7 Bd2 Nc4
  - -0.27: Ng4 Nxg4 Bxg4 Qg5 h3 O-O d3 Qe7 Be2 Bf5
  - -0.28: f4 exf3 Nxf3 O-O d4 Re8 Nc3 Bb7 O-O c5
- Fascia: 1580 partite; vince il Bianco 43.9%, patta 5.7%, vince il Nero 50.4%
- Mosse più giocate: d4 60.7%, Nc4 17.8%, f4 14.4%, Ng4 6.4%, Nxf7 0.3%
- Fine della linea: copertura

## Posizione 216: 1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1 Re8

- FEN: `r1bqr1k1/pppp1ppp/3n1b2/8/3P4/8/PPP2PPP/RNBQRBK1 w - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.14: Rxe8+ Nxe8 c3 d5 Bf4 c6 Nd2 a5 Bd3 Bg5
  - +0.13: c3 Rxe1 Qxe1 Ne8 Bf4 d5 Bd3 g6 Nd2 Ng7
  - +0.10: Bf4 Rxe1 Qxe1 Bxd4 Bxd6 cxd6 c3 Bf6 Bc4 b5
  - +0.05: Re2 Rxe2 Bxe2 Ne8 c3 d5 Nd2 c6 a4 a5
  - 0.00: Nc3 Rxe1 Qxe1 Bxd4 Bf4 Ne8 Nd5 d6 Bg5 f6
- Fascia: 1149 partite; vince il Bianco 36.4%, patta 26.7%, vince il Nero 36.9%
- Mosse più giocate: c3 47.7%, Bf4 29.5%, Rxe8+ 14.0%, Nc3 5.3%, Be3 2.8%
- Fine della linea: copertura
