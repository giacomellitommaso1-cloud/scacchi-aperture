# Scheda dei fatti: King's Pawn Game (Nero, livello 1)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b1-king-s-pawn-game-e2e4` (classica-tattica), albero `b1-king-s-pawn-game-e2e4`
- Metriche: solidità -1 cp, popolarità 66.9%, posizioni da imparare 17, copertura alla mossa 5 9.1%, S 0.42, T 0.01
- Pro: Scelta più comune: i giocatori sotto i 1000 fanno queste mosse di partenza con una frequenza del 67%, contro una del 5% per «Difesa Francese» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b1-king-s-pawn-game-e2e4","type":"metrica","value":0.6685961068726441} [2] {"metric":"popularity","treeId":"b1-french-defense-e2e4","type":"metrica","value":0.04984078432677194}
- Pro: Più prevedibile: il 9% delle partite segue le tue linee fino alla tua 5ª mossa, contro meno dell'1% di «Difesa Francese» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b1-king-s-pawn-game-e2e4","type":"metrica","value":0.0914843234665891} [2] {"metric":"coverage5","treeId":"b1-french-defense-e2e4","type":"metrica","value":0.005667468378810147}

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
- `explorer-l1`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:23:10.377Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l1`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:23:10.377Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 21991758 partite; vince il Bianco 49.3%, patta 5.4%, vince il Nero 45.4%
- Mosse più giocate: e4 69.7%, d4 17.9%, e3 3.0%, Nf3 2.6%, c4 1.1%
- Avversario: **e4** (69.7%, 15329833 partite, solida)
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
- Fascia: 15329835 partite; vince il Bianco 50.2%, patta 5.1%, vince il Nero 44.7%
- Mosse più giocate: e5 66.9%, d5 9.6%, e6 5.0%, c5 3.6%, c6 3.6%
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
- Fascia: 10205714 partite; vince il Bianco 50.5%, patta 5.1%, vince il Nero 44.4%
- Mosse più giocate: Nf3 52.7%, Bc4 14.3%, Qh5 10.6%, Nc3 5.9%, d4 5.0%
- Avversario: **Nf3** (52.7%, 5376584 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **Bc4** (14.3%, 1459573 partite, solida)
  - Base (mossa): L'alfiere esce in c4 e controlla la casa d5 [[f:1]][[f:2]]. È l'Apertura dell'Alfiere (Bishop's Opening) [[f:3]].
  - Approfondita: Il Bianco comincia dall'alfiere in c4 [[f:1]]. Da lì guarda d5 [[f:2]]. L'analisi preferisce [[l:P:g1f3]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"940ddf1d4d","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"f1c4","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **Qh5** (10.6%, 1082745 partite, solida)
  - Base (mossa): La donna in h5 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Con questa mossa si arriva alla posizione chiamata «King's Pawn Game: Wayward Queen Attack» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in h5 attacca il pedone in e5, che nessun pezzo protegge [[f:1]]. Con questa mossa si arriva alla posizione chiamata «King's Pawn Game: Wayward Queen Attack» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:g1f3]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:d1h5]] si gioca nel 10,6% dei casi [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori sotto i 1000 (nel 28,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"q","da":"h5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d1h5"} [2] {"openingId":"75d3d63b06","pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"d1h5","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":1,"percent":10.609203824445796,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d1h5"} [7] {"level":1,"percent":28.436052335769602,"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 3: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 5370451 partite; vince il Bianco 52.0%, patta 5.0%, vince il Nero 43.0%
- Mosse più giocate: Nc6 52.7%, Nf6 17.6%, d6 9.0%, Bc5 6.8%, f6 3.4%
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
- Fascia: 1453620 partite; vince il Bianco 50.9%, patta 4.8%, vince il Nero 44.3%
- Mosse più giocate: Nf6 34.1%, Bc5 17.6%, Nc6 17.1%, Qh4 5.9%, d6 4.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4 [[f:1]]. Controlla anche la casa d5 [[f:2]].
  - Approfondita: Il cavallo in f6 punta il pedone in e4 [[f:1]][[f:3]]. Controlla le case d5 ed e4 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b8c6]] poco indietro [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:b1c3]], che difende il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"b1c3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 5: 1. e4 e5 2. Qh5

- FEN: `rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 63, fonte `lichess-eval-archive`:
  - -0.26: Nc6 Bc4 g6 Qd1 Bg7 d3 Na5 Nc3 d6 Be3
  - -0.23: d6 Bc4 g6 Qd1 Bg7 d3 Nf6 Nf3 c6 O-O
  - 0.00: Nf6 Qxe5+ Be7 Qf4 O-O Nc3 Nc6 e5 Nh5 Qf3
- Fascia: 1079109 partite; vince il Bianco 50.4%, patta 5.0%, vince il Nero 44.6%
- Mosse più giocate: Nc6 28.4%, Nf6 25.8%, g6 15.3%, d6 7.5%, Qf6 7.0%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, che la donna in h5 attacca [[f:1]]. Il Nero sviluppa il cavallo in c6, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c6 difende il pedone in e5, che la donna in h5 attacca [[f:1]]. Il Nero sviluppa il cavallo in c6, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 28,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:f1c4]], compare nel 63,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"h5","casa":"e5","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"d7d6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":28.436052335769602,"pos":"rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":1,"percent":63.63231107134142,"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"f1c4"}

## Posizione 6: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 2862585 partite; vince il Bianco 49.7%, patta 4.8%, vince il Nero 45.4%
- Mosse più giocate: Bc4 38.9%, Nc3 30.1%, d4 10.9%, Bb5 9.8%, d3 3.0%
- Avversario: **Bc4** (38.9%, 1113033 partite, solida)
  - Base (mossa): L'alfiere bianco esce in c4, controlla la casa d5 e spiana la strada all'arrocco [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove guarda la casa d5 [[f:1]][[f:2]]. Tra il re e la torre non restano pezzi e l'arrocco corto è più vicino [[f:3]]. Il repertorio risponde con [[l:Q:g8f6]]: il cavallo attacca il pedone in e4, che non ha difensori [[f:4]]. È anche la scelta più frequente in questa posizione [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"level":2,"percent":36.779757082116674,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}
- Avversario: **Nc3** (30.1%, 861135 partite, solida)
  - Base (mossa): Anche il secondo cavallo entra in gioco: da c3 protegge il pedone in e4 e guarda la casa d5 [[f:1]][[f:2]][[f:3]]. Nasce così la «Partita dei Tre Cavalli» («Three Knights Opening») [[f:7]].
  - Approfondita: Il cavallo esce in c3, protegge e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. Il Nero risponde più spesso con [[l:Q:g8f6]] [[f:4]]. Anche quel cavallo controlla il centro [[f:5]]. Se il Nero gioca [[l:Q:g8f6]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -:d2d4]], che apre il gioco [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [5] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [7] {"openingId":"8dd17036a8","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"}
- Avversario: **d4** (10.9%, 312038 partite, solida)
  - Base (mossa): Il tuo pedone in d4 sfida subito il pedone in e5 [[f:1]]. È il colpo che definisce la «Partita Scozzese» («Scotch Game») [[f:2]].
  - Approfondita: Al centro si fa sul serio: il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apri la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Controlli anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:5]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"openingId":"85f4186ace","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 7: 1. e4 e5 2. Bc4 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.08: Nc3 Bc5 Nf3 d6 O-O O-O d4 exd4 Nxd4 Bg4
  - 0.00: d3 c6 Nf3 d5 Bb3 Bd6 Nc3 O-O O-O dxe4
  - -0.11: d4 exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Nc6 O-O O-O
  - -0.14: Qf3 c6 Nc3 b5 Bb3 b4 Na4 d6 Ne2 c5
  - -0.25: Qe2 Bc5 Nf3 O-O d3 c6 Be3 Bxe3 fxe3 d5
- Fascia: 497187 partite; vince il Bianco 46.0%, patta 4.7%, vince il Nero 49.4%
- Mosse più giocate: Nf3 30.3%, Nc3 17.3%, Qf3 15.9%, d3 13.2%, Nh3 3.4%
- Fine della linea: copertura

## Posizione 8: 1. e4 e5 2. Qh5 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.26: Bc4 g6 Qf3 Nf6 Ne2 Bg7 d3 d6 Nbc3 O-O
  - -0.92: Qd1 Nf6 Nc3 d5 exd5 Nxd5 Nf3 Bg4 Bb5 Nxc3
  - -0.92: Nc3 Nf6 Qd1 d5 exd5 Nxd5 Nf3 Nxc3 bxc3 e4
- Fascia: 307325 partite; vince il Bianco 43.2%, patta 3.8%, vince il Nero 53.0%
- Mosse più giocate: Bc4 63.6%, Bb5 10.7%, Nf3 9.0%, Nc3 3.6%, d3 2.6%
- Avversario: **Bc4** (63.6%, 195558 partite, solida)
  - Base (mossa): L'alfiere in c4 attacca il pedone in f7, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:1]]. Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]].
  - Approfondita: L'alfiere in c4 attacca il pedone in f7, che, una volta preso, non può essere ripreso, perché la presa darebbe scacco [[f:1]]. Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Nero, ma è leggero [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:h5d1]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:f1c4]] compare nel 63,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:g7g6]], compare nel 64% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f7","con":"b","da":"c4","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","type":"effetto","uci":"f1c4"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","scale":"leggero-vantaggio","side":"b","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"h5d1","distacco":"sensibile","pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":63.63231107134142,"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":1,"percent":63.980381996394605,"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","type":"migliore","uci":"g7g6"}

## Posizione 9: 1. e4 e5 2. Nf3 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: Nf6 d3 Bc5 O-O d6 c3 a5 Re1 O-O h3
  - +0.10: Bc5 d3 Nf6 O-O d6 Re1 O-O c3 a5 Bb3
  - +0.35: Be7 d4 exd4 Nxd4 Nf6 Nc3 d6 O-O O-O Re1
  - +0.39: d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1
- Fascia: 1163307 partite; vince il Bianco 51.8%, patta 4.4%, vince il Nero 43.8%
- Mosse più giocate: Nf6 43.6%, Bc5 26.4%, h6 5.9%, d6 5.5%, Nd4 2.9%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Contrattacco: il cavallo in f6 punta subito il pedone in e4, che nessun pezzo protegge [[f:1]]. E mentre lo fa, si sviluppa e guarda d5 [[f:2]][[f:3]].
  - Approfondita: Invece di aspettare, il Nero risponde colpo su colpo: il cavallo attacca e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche la casa d5 [[f:2]][[f:3]]. Il Bianco ha tre strade frequenti: [[l:Q:f3g5]], che punta f7 [[f:4]]. Poi [[l:Q:d2d3]], che protegge e4 con un pedone [[f:5]][[f:6]]. Infine [[l:Q:b1c3]], che fa uscire l'altro cavallo [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:f3g5]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:d7d5]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [5] {"level":2,"percent":26.94721024775068,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [7] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 10: 1. e4 e5 2. Nf3 Nc6 3. Nc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.44: Bb4 Nd5 Nf6 Nxb4 Nxb4 d4 exd4 e5 Ne4 Nxd4
  - +0.56: Be7 d4 exd4 Nxd4 Nf6 Nxc6 dxc6 Qxd8+ Bxd8 Bf4
- Fascia: 962891 partite; vince il Bianco 47.5%, patta 5.4%, vince il Nero 47.1%
- Mosse più giocate: Nf6 61.9%, Bc5 18.1%, d6 5.8%, Bb4 5.4%, Nd4 1.4%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero sviluppa il cavallo in f6 e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]], che sfida subito il pedone in e5 [[f:3]].
  - Approfondita: Il cavallo nero entra in gioco e controlla d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d2d4]]: il pedone sfida quello in e5 [[f:4]][[f:3]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:5]]. Molti giocano invece [[l:Q:f1c4]] o [[l:Q:f1b5]], ma il repertorio apre il centro [[f:6]][[f:7]][[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [5] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [6] {"level":2,"percent":45.48394046181425,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"level":2,"percent":18.950867754629307,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}

## Posizione 11: 1. e4 e5 2. Nf3 Nc6 3. d4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5
  - +0.45: Nxd4 Nxd4 exd4 Qxd4 Qf6 Qc4 c6 Nc3 b5 Qd3
  - +0.72: Bd6 c3 exd4 cxd4 Bb4+ Nc3 d5 exd5 Qxd5 Be2
  - +0.76: d6 d5 Nb8 Be3 Nf6 Bd3 g6 h3 Bg7 c4
  - +0.81: d5 Nxe5 dxe4 Bb5 Bd7 Bxc6 Bxc6 O-O Bd6 Nxc6
- Fascia: 341518 partite; vince il Bianco 52.4%, patta 4.6%, vince il Nero 43.0%
- Mosse più giocate: exd4 40.6%, d6 14.6%, Nf6 13.4%, d5 6.9%, f6 6.9%
- La tua mossa: **exd4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in d4, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f3d4]] [[f:2]].
  - Approfondita: Il pedone nero in e5 prende il pedone in d4 [[f:1]]. La tua mossa è [[l:Q:f3d4]], con il cavallo che prende in d4 [[f:2]]. Così il materiale torna uguale [[f:2]]. Per l'analisi il Nero aveva anche [[l:P:c6d4]], poco indietro [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 12: 1. e4 e5 2. Qh5 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - -0.32: g6 Qf3 Nf6 Ne2 Bg7 d3 d6 Nbc3 O-O a3
  - -0.01: Qe7 d3 Nf6 Qd1 Na5 Nc3 c6 Bb3 d5 exd5
  - +0.14: Qf6 Nc3 Bc5 Nf3 g6 Qg5 Nd4 Qxf6 Nxf6 Nxd4
  - +0.27: Nh6 Nc3 d6 Qd1 Be7 d3 Ng4 a3 O-O Nge2
  - +1.42: d5 Bxd5 Qf6 Bxc6+ bxc6 d3 Bd6 Nf3 h6 Nfd2
- Fascia: 274034 partite; vince il Bianco 49.4%, patta 3.4%, vince il Nero 47.2%
- Mosse più giocate: g6 64.0%, Nf6 11.2%, Nh6 9.7%, Qe7 6.4%, Qf6 3.2%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in g6 mette sotto tiro la donna in h5, che vale più del pedone [[f:1]]. Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con questa mossa il pedone in g6 mette sotto tiro la donna in h5, che vale più del pedone [[f:1]]. Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d8e7]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:g7g6]] compare nel 64% delle partite [[f:6]]. Aspettati [[l:Q:h5f3]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nell'80,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"h5","con":"p","da":"g6","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","type":"effetto","uci":"g7g6"} [3] {"pos":"r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"d8e7","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":63.980381996394605,"pos":"r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":1,"percent":80.54231040029308,"pos":"r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq -","top":true,"type":"frequenza","uci":"h5f3"} [8] {"pos":"r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq -","type":"migliore","uci":"h5f3"}

## Posizione 13: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.10: d3 Bc5 O-O O-O Nc3 h6 h3 d6 Na4 Bb6
  - 0.00: d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6
  - 0.00: Qe2 Bc5 d3 O-O O-O Na5 Nxe5 d5 exd5 Re8
  - 0.00: Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5
  - 0.00: Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O O-O
- Fascia: 589147 partite; vince il Bianco 52.0%, patta 4.5%, vince il Nero 43.5%
- Mosse più giocate: Ng5 34.5%, Nc3 26.8%, d3 19.2%, O-O 9.3%, d4 3.7%
- Avversario: **Ng5** (34.5%, 203454 partite, solida)
  - Base (mossa): Il cavallo in g5 punta il pedone in f7: se lo prende, il re non può riprendere [[f:1]]. Niente panico: la risposta è [[l:Q:d7d5]], che colpisce l'alfiere in c4 [[f:2]].
  - Approfondita: Il Bianco punta f7, il pedone protetto dal solo re, che qui non riuscirebbe a riprendere [[f:1]]. Lo stesso cavallo dà anche un difensore al pedone in e4 [[f:3]]. La tua mossa è [[l:Q:d7d5]]: il pedone attacca l'alfiere in c4 e sfida il pedone in e4 [[f:2]][[f:4]]. Attento a [[l:Q:f8c5]]: sembra una mossa di sviluppo, ma è un errore [[f:5]][[f:6]]. In quel caso una possibile continuazione è [[l:r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -:c4f7]], con l'alfiere che prende in f7 dando scacco, e poi [[l:r1bqk2r/pppp1Bpp/2n2n2/2b1p1N1/4P3/8/PPPP1PPP/RNBQK2R b KQkq -:e8e7]] [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [2] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"g5","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [4] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"minCp":87,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f8c5"} [6] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [7] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4f7"} [8] {"kind":"scacco","params":{"da":"f7","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4f7"}

## Posizione 14: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 868962 partite; vince il Bianco 49.1%, patta 5.7%, vince il Nero 45.3%
- Mosse più giocate: Bc4 51.3%, Bb5 16.6%, d4 12.6%, d3 8.5%, Nxe5 2.1%
- Avversario: **Bc4** (51.3%, 445721 partite, solida)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Italian Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:d2d4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:f1c4]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 51,3% delle partite [[f:8]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:f8c5]]: la trovi nel 53,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"701e255f87","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"f1c4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":1,"percent":51.29349729907637,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"level":1,"percent":53.811411981690604,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"}

## Posizione 15: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O
  - -0.06: Bc4 Bb4+ c3 dxc3 O-O Nf6 e5 d5 exf6 dxc4
  - -0.25: c3 dxc3 Nxc3 Bb4 Bd3 d6 O-O Bxc3 bxc3 Nf6
  - -0.31: Nbd2 Be7 Nb3 Nf6 Bd3 d5 e5 Ne4 O-O Bg4
- Fascia: 146595 partite; vince il Bianco 50.2%, patta 4.5%, vince il Nero 45.3%
- Mosse più giocate: Nxd4 68.1%, Bc4 10.5%, Ng5 10.3%, c3 4.8%, Bg5 2.0%
- Fine della linea: copertura

## Posizione 16: 1. e4 e5 2. Qh5 Nc6 3. Bc4 g6

- FEN: `r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq -`
- Valutazione (dal Bianco), profondità 62, fonte `lichess-eval-archive`:
  - -0.22: Qf3 Nf6 Ne2 Bg7 Nbc3 O-O d3 d6 O-O h6
  - -0.26: Qd1 Bg7 d3 Na5 Nc3 d6 Be3 Nf6 Nf3 O-O
  - -0.42: Qe2 Nd4 Qd1 b5 Be2 Nf6 d3 d5 Nf3 Nxf3+
- Fascia: 174697 partite; vince il Bianco 42.4%, patta 3.6%, vince il Nero 54.0%
- Mosse più giocate: Qf3 80.5%, Qg4 4.2%, Qd1 3.4%, Qe2 3.1%, Qxe5+ 2.6%
- Fine della linea: copertura

## Posizione 17: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3
  - +1.06: Bc5 Bxf7+ Ke7 Bc4 Rf8 Nc3 h6 Nf3 d6 O-O
  - +2.36: Qe7 Bxf7+ Kd8 Bb3 Ke8 Nf7 Rg8 Nc3 Nd4 Ng5
- Fascia: 205804 partite; vince il Bianco 56.9%, patta 3.9%, vince il Nero 39.2%
- Mosse più giocate: d5 46.3%, Qe7 14.9%, Bc5 11.3%, Nxe4 7.0%, h6 5.6%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 attacca l'alfiere in c4 e sfida il pedone in e4: due problemi in una mossa per il Bianco [[f:1]][[f:2]]. È la scelta migliore contro il cavallo in g5 [[f:3]].
  - Approfondita: Ecco l'antidoto: il pedone attacca l'alfiere in c4, che vale più del pedone, e insieme sfida il pedone in e4 [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. La risposta che arriva quasi sempre è [[l:Q:e4d5]] [[f:5]][[f:6]]. Se il Bianco gioca [[l:Q:e4d5]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -:c6a5]], con il cavallo che va sull'alfiere [[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"level":2,"percent":94.18180908982941,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [7] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"}

## Posizione 18: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O Bg4 Bxc6+
  - +0.05: Bc5 d3 a6 O-O d6 a3 Nd4 h3 O-O Nxd4
  - +0.22: Be7 O-O O-O d3 d6 a4 Na5 Ba2 c5 Bd2
- Fascia: 640327 partite; vince il Bianco 50.2%, patta 5.3%, vince il Nero 44.5%
- Mosse più giocate: Bc5 53.8%, Bb4 10.9%, d6 8.7%, d5 5.9%, Nxe4 4.8%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende il pedone in e4 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f6, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:f6e4]] si vede nel 4,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori sotto i 1000, [[l:Q:c3e4]], compare nell'87,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":4.812697262492445,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"frequenza","uci":"f6e4"} [7] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"}

## Posizione 19: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nh3 Bc5
  - -1.53: Bb5 dxe4 Bxc6+ bxc6 Qe2 Bg4 Qa6 Qd7 Nc3 Nd5
  - -1.85: Bb3 Nxe4 Nxe4 dxe4 O-O Qd6 f3 exf3 Qxf3 f6
  - -2.02: Be2 dxe4 Nc3 Bf5 d3 exd3 cxd3 h6 Nge4 Qe7
  - -2.69: Bf1 dxe4 Nc3 Bg4 Be2 Bxe2 Qxe2 Nd4 Qd1 Nd5
- Fascia: 95138 partite; vince il Bianco 49.7%, patta 3.7%, vince il Nero 46.6%
- Mosse più giocate: exd5 84.9%, Bxd5 5.8%, Bb3 3.8%, Nxf7 2.4%, Bb5 1.6%
- Avversario: **exd5** (84.9%, 80797 partite, solida)
  - Base (mossa): Il Bianco prende in d5 e il suo pedone ora punta il cavallo in c6 [[f:1]][[f:2]]. La tua mossa è [[l:Q:c6a5]]: riprendere con il cavallo, con [[l:Q:f6d5]], è un errore [[f:3]][[f:4]][[f:5]].
  - Approfondita: Il pedone bianco si piazza in d5 e da lì disturba il cavallo in c6 [[f:1]][[f:2]]. La mossa [[l:Q:f6d5]] è un errore [[f:4]]. Il guaio si vede in [[l:r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -:g5f7]], con il cavallo bianco che prende il pedone in f7 [[f:6]]. La tua mossa è [[l:Q:c6a5]]: il cavallo si salva e attacca l'alfiere in c4 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6a5"} [4] {"minCp":63,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f6d5"} [5] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [6] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f7"} [7] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [8] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"}

## Posizione 20: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4 Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - -0.21: Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O
  - -0.50: Qe2 Nxc3 bxc3 d6 d4 Be7 dxe5 O-O Bf4 Bg4
  - -0.71: O-O Nxc3 dxc3 f6 b4 Ne7 Re1 d6 a4 Bd7
  - -1.23: d4 Nxc3 bxc3 d5 Bb5 e4 Ne5 Bd7 Qh5 g6
  - -1.32: Nd5 Nd6 Bb3 e4 Ng1 a5 a3 Nd4 Ba2 c6
- Fascia: 30815 partite; vince il Bianco 39.0%, patta 4.1%, vince il Nero 56.8%
- Mosse più giocate: Nxe4 87.5%, d3 3.6%, O-O 3.3%, Nxe5 1.8%, Ng5 1.2%
- Avversario: **Nxe4** (87.5%, 26977 partite, solida)
  - Base (mossa): Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in e4 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d1e2]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'87,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:d7d5]], compare nell'89,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"d1e2","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":87.54502677267566,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 21: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 h4 h6 Qh5
  - +0.29: b5 Bf1 Nxd5 Bxb5 Bb7 Qh5 Qd7 d4 a6 Bxc6
  - +0.44: Nd4 c3 b5 Bf1 Nxd5 cxd4 Qxg5 Bxb5+ Kd8 O-O
  - +0.62: Nb4 d6 Nbd5 dxc7 Qxc7 Bb5+ Bd7 Bxd7+ Qxd7 O-O
  - +0.63: Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4
- Fascia: 80726 partite; vince il Bianco 51.9%, patta 3.6%, vince il Nero 44.5%
- Mosse più giocate: Nxd5 67.3%, Na5 14.1%, Nd4 9.2%, Bg4 1.7%, h6 1.4%
- La tua mossa: **Na5** (regola: migliore)
  - Base (mossa): Il cavallo scappa dal pedone e intanto punta l'alfiere in c4, che nessuno difende [[f:1]][[f:2]]. Riprendere invece subito il pedone in d5 con [[l:P:f6d5]] per l'analisi è un errore [[f:3]][[f:4]][[f:5]].
  - Approfondita: Il cavallo si toglie dall'attacco in a5 e si trasforma in attaccante: ora è l'alfiere in c4 a essere nei guai [[f:1]][[f:2]]. Perché non [[l:P:f6d5]]? Perché l'analisi la segna come un errore [[f:4]]. Il guaio si vede nella risposta del Bianco, [[l:r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -:g5f7]] [[f:6]]. La risposta più frequente del Bianco è lo scacco [[l:Q:c4b5]] [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:c4b5]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:c7c6]] [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [2] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6a5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6a5"} [4] {"minCp":63,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f6d5"} [5] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [6] {"kind":"cattura","params":{"casa":"f7","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f7"} [7] {"level":2,"percent":58.672290482303325,"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4b5"} [8] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [9] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4 Nxe4 5. Nxe4

- FEN: `r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.10: d5 Bd3 dxe4 Bxe4 Bd6 d4 exd4 O-O O-O Bg5
  - +3.60: Bb4 a3 Ba5 Bd5 Ne7 Ba2 d5 Nxe5 Ng6 Nxg6
  - +3.78: Na5 Bd5 c6 Nxe5 cxd5 Nxf7 Qe7 Nd6+ Kd8 Qh5
  - +3.93: Be7 Bd5 Nb4 Bb3 d5 Nxe5 Nc6 Nxf7 Kxf7 Qh5+
  - +4.06: d6 Bd5 Ne7 Bb3 Ng6 Nc3 a5 a4 d5 Qe2
- Fascia: 27264 partite; vince il Bianco 39.6%, patta 4.2%, vince il Nero 56.2%
- Mosse più giocate: d5 89.7%, Nd4 1.9%, f5 1.6%, Bb4 1.1%, Nb4 1.0%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d5 attacca insieme l'alfiere in c4, che nessun pezzo protegge, e il cavallo in e4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Difesa dei Due Cavalli» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], che resta più indietro [[f:7]][[f:8]]. [[l:P:d7d5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'89,7% delle partite [[f:9]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:c4d5]]: la trovi nel 47,6% delle partite [[f:10]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"c4","casa2":"e4","chi":"","chiPezzo":"","con":"p","da":"d5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"eefd590bd2","pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","type":"nome"} [6] {"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [8] {"a":"d7d5","b":"f8b4","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":1,"percent":89.71904342723005,"pos":"r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"level":1,"percent":47.58484836048755,"pos":"r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c4d5"}

## Posizione 23: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5

- FEN: `r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - 0.00: Bb5+ c6 dxc6 bxc6 Bd3 Nd5 h4 h6 Qh5 Qf6
  - -0.26: d3 h6 Nf3 e4 Nd4 Bc5 c3 O-O O-O Re8
  - -0.67: Be2 h6 Nf3 e4 Nd4 Qxd5 Nb3 Nxb3 axb3 Qg5
  - -0.74: b3 h6 Nf3 e4 Ne5 Bd6 Bb5+ c6 dxc6 O-O
  - -0.85: Qe2 Nxc4 Qxc4 Qxd5 Qxd5 Nxd5 d3 Nb4 Kd1 Nc6
- Fascia: 11355 partite; vince il Bianco 39.7%, patta 3.7%, vince il Nero 56.6%
- Mosse più giocate: Bb5+ 49.7%, Bb3 11.6%, d3 9.5%, d6 7.3%, b3 5.0%
- Avversario: **Bb5+** (49.7%, 5645 partite, solida)
  - Base (mossa): L'alfiere scappa in b5 e dà scacco al re [[f:1]][[f:2]]. Tu fermi lo scacco con [[l:Q:c7c6]], che attacca proprio l'alfiere [[f:3]][[f:4]].
  - Approfondita: Il Bianco salva l'alfiere in b5 e nello stesso momento ti mette sotto scacco [[f:1]][[f:2]]. La risposta da ricordare è [[l:Q:c7c6]]: chiude la diagonale e attacca l'alfiere, che vale più del pedone [[f:3]][[f:4]]. È anche la scelta più frequente [[f:5]]. Dopo la tua [[l:Q:c7c6]], il Bianco quasi sempre prende in c6, con [[l:r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -:d5c6]] [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b5","attaccante":"a5","con":"n","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c4b5"} [3] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [4] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [5] {"level":2,"percent":73.74306044256784,"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c7c6"} [6] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [7] {"level":2,"percent":96.60125172377214,"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d5c6"}

## Posizione 24: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bc4 Nxe4 5. Nxe4 d5

- FEN: `r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Bd3 dxe4 Bxe4 Bd6 O-O O-O Re1 Bg4 c3 Kh8
  - -1.19: Bxd5 Qxd5 Nc3 Qd6 d3 Bg4 h3 Bh5 Ne4 Qd5
  - -1.42: d4 dxc4 d5 Nd4 O-O Qxd5 Nxd4 Qxd4 Qf3 Qb6
- Fascia: 24367 partite; vince il Bianco 35.8%, patta 4.1%, vince il Nero 60.1%
- Mosse più giocate: Bxd5 47.6%, Bd3 10.8%, Bb5 9.5%, Bb3 7.6%, Nxe5 5.6%
- Fine della linea: copertura

## Posizione 25: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+

- FEN: `r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O Nf4 Re1
  - +0.23: Bd7 Qe2 Be7 Nf3 Nxd5 Nxe5 c6 Bd3 Be6 O-O
  - +1.44: Nd7 Ne6 fxe6 dxe6 h5 Qe2 Bd6 Nc3 Qe7 exd7+
- Fascia: 5640 partite; vince il Bianco 42.3%, patta 4.0%, vince il Nero 53.7%
- Mosse più giocate: c6 72.8%, Bd7 25.0%, Nd7 1.3%, Ke7 0.4%, Nc6 0.4%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 ferma lo scacco e attacca l'alfiere in b5 [[f:1]][[f:2]]. Se il Bianco gioca [[l:Q:d5c6]], la tua mossa è [[l:r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:b7c6]]: riprendi il pedone [[f:3]][[f:4]].
  - Approfondita: Parare uno scacco e attaccare nello stesso momento: il pedone si mette in mezzo e intanto punta l'alfiere in b5 [[f:1]][[f:2]]. Lasciando c7, apre una strada anche alla donna in d8 [[f:5]]. Il Bianco quasi sempre gioca [[l:Q:d5c6]], e il suo pedone in c6 attacca b7 [[f:3]][[f:6]]. Se il Bianco gioca [[l:Q:d5c6]], la tua mossa è [[l:r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -:b7c6]]: riprendi il pedone e torni ad attaccare l'alfiere [[f:4]][[f:7]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [3] {"level":2,"percent":96.60125172377214,"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d5c6"} [4] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [5] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c6"} [6] {"kind":"attacca","params":{"casa":"b7","con":"p","da":"c6","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [7] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"}

## Posizione 26: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6

- FEN: `r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.12: dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 Nc3 O-O Be2 f5
  - -1.27: Be2 cxd5 Nf3 Nc6 d4 e4 Ne5 Bd6 Nxc6 bxc6
  - -1.73: Bd3 cxd5 Be2 Bd6 d3 O-O O-O h6 Nf3 Qc7
  - -1.77: Bf1 cxd5 Be2 Bd6 d3 O-O O-O h6 Nf3 Qc7
  - -2.15: Ba4 h6 Nf3 e4 dxc6 bxc6 Ng1 Bc5 d4 exd3
- Fascia: 4103 partite; vince il Bianco 40.8%, patta 3.8%, vince il Nero 55.4%
- Mosse più giocate: dxc6 88.2%, Ba4 6.0%, Bd3 3.2%, Be2 0.6%, Bc4 0.4%
- Avversario: **dxc6** (88.2%, 3619 partite, solida)
  - Base (mossa): Il Bianco prende in c6, e il suo pedone ora guarda b7 [[f:1]][[f:2]]. La tua mossa è [[l:Q:b7c6]]: ti riprendi il pedone [[f:3]].
  - Approfondita: Il pedone bianco entra in c6 e da lì punta b7 [[f:1]]. Se prendesse in b7, non potresti riprendere perché la presa darebbe scacco [[f:2]]. Per questo si riprende subito con [[l:Q:b7c6]], come succede in nove partite su dieci [[f:4]][[f:3]]. Il nuovo pedone in c6 attacca l'alfiere in b5 [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [2] {"kind":"attacca","params":{"casa":"b7","con":"p","da":"c6","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp3ppp/2p2n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d5c6"} [3] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"level":2,"percent":90.2364003866772,"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [5] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"}

## Posizione 27: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6

- FEN: `r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: bxc6 Bd3 Nd5 h4 h6 Qh5 Qf6 Ne4 Qe6 Ng5
  - +0.39: Nxc6 d3 Bc5 O-O O-O Bxc6 bxc6 Nd2 h6 Ngf3
  - +3.67: Ke7 Qe2 Nxc6 Bxc6 bxc6 Qxe5+ Be6 O-O Qd5 Re1
  - +4.20: Nd7 cxd7+ Bxd7 Nxf7 Kxf7 Qf3+ Ke8 Qh5+ g6 Qxe5+
  - +5.71: Bd7 cxd7+ Nxd7 Qg4 Nc6 Bc4 f5 Qxf5 Qf6 Qxf6
- Fascia: 3617 partite; vince il Bianco 41.7%, patta 3.6%, vince il Nero 54.7%
- Mosse più giocate: bxc6 91.7%, Nxc6 6.0%, Bg4 0.4%, Qd5 0.4%, b6 0.3%
- La tua mossa: **bxc6** (regola: migliore)
  - Base (mossa): Riprendi il pedone in c6 e intanto attacchi l'alfiere in b5 [[f:1]][[f:2]]. Due risultati con una sola mossa, mica male [[f:1]][[f:2]].
  - Approfondita: Che bella ripresa: il pedone torna in c6 e da lì costringe l'alfiere in b5 a occuparsi di sé [[f:1]][[f:2]]. Lasciando b7, fa anche spazio all'alfiere in c8 [[f:3]]. La risposta più comune è [[l:Q:b5a4]], che però è un errore [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:b5a4]], la tua mossa è [[l:r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -:h7h6]], e il cavallo in g5 è sotto attacco [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"c6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"level":2,"percent":50.136445592320065,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5a4"} [5] {"minCp":150,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"b5a4"} [6] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 28: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6

- FEN: `r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Bd3 Nd5 Nf3 Bd6 O-O Nf4 Nc3 Nxd3 cxd3 O-O
  - 0.00: Be2 h6 Nf3 e4 Ne5 Bd6 d4 exd3 Nxd3 O-O
  - 0.00: Qf3 cxb5 Qxa8 Be7 O-O O-O d4 exd4 Qf3 h6
  - -0.35: Bf1 h6 Nh3 Nb7 Nc3 Bc5 Be2 O-O O-O Bxh3
  - -1.50: Ba4 h6 Nh3 Qd4 Nc3 Bg4 f3 Bxh3 gxh3 Qh4+
- Fascia: 3307 partite; vince il Bianco 40.8%, patta 3.5%, vince il Nero 55.6%
- Mosse più giocate: Ba4 42.4%, Bd3 19.7%, Bxc6+ 12.4%, Qf3 8.2%, Be2 6.8%
- Avversario: **Ba4** (42.4%, 1403 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Il Bianco ritira l'alfiere in a4, ma è un errore [[f:1]]. La risposta è [[l:Q:h7h6]], che attacca il cavallo in g5 [[f:2]][[f:3]]. Secondo l'analisi il Nero ha un vantaggio chiaro [[f:4]].
  - Approfondita: È la ritirata più frequente, ma l'analisi la considera un errore [[f:1]][[f:5]]. La risposta da ricordare è [[l:Q:h7h6]]: il pedone attacca il cavallo in g5, che vale molto più del pedone [[f:2]][[f:3]]. Il cavallo si toglie dai guai in f3 [[f:6]]. Una possibile continuazione è [[l:r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -:g5f3]] e poi la tua [[l:r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -:e5e4]], con un'altra spinta che lo colpisce ancora [[f:7]]. Il risultato per il Nero è un vantaggio chiaro [[f:4]].
  - Fatti: [1] {"minCp":150,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"b5a4"} [2] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"h7h6"} [3] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [4] {"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"level":2,"percent":50.136445592320065,"pos":"r1bqkb1r/p4ppp/2p2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5a4"} [6] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [7] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"}

## Posizione 29: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4

- FEN: `r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - -2.30: h6 Nf3 e4 Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3
  - +0.41: Bg4 f3 Bc8 d3 h6 Ne4 Nxe4 fxe4 Bc5 Qe2
  - +0.57: Bc5 Nc3 Bg4 f3 Bf5 Qe2 O-O g4 Bd7 Nce4
  - +0.80: Be7 d3 h6 Nf3 e4 dxe4 Qxd1+ Kxd1 Nxe4 Be3
  - +0.89: Qb6 Qe2 Bg4 Qxe5+ Kd7 O-O Re8 Qc3 Bc5 b4
- Fascia: 1397 partite; vince il Bianco 41.1%, patta 2.7%, vince il Nero 56.2%
- Mosse più giocate: h6 37.7%, Bc5 18.8%, Nd5 7.3%, Bg4 7.2%, Ng4 4.4%
- La tua mossa: **h6** (regola: punizione)
  - Base (mossa): Il pedone in h6 caccia il cavallo, che vale molto più del pedone [[f:1]]. Ora il Nero ha un vantaggio chiaro [[f:2]].
  - Approfondita: Con un piccolo passo il pedone in h6 obbliga il cavallo in g5 a scegliere una casa [[f:1]]. Il Nero ha un vantaggio chiaro [[f:2]]. Il Bianco di solito ripiega con [[l:Q:g5f3]] [[f:3]][[f:4]]. Se il Bianco gioca [[l:Q:g5f3]], la tua mossa è [[l:r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -:e5e4]]: il pedone va subito addosso al cavallo [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4ppp/2p2n2/n3p1N1/B7/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [3] {"level":2,"percent":75.55985958116452,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"g5f3"} [4] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [5] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"}

## Posizione 30: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - -1.61: Nh3 Bg4 f3 Bxh3 gxh3 Bc5 Nc3 O-O Qe2 Nh5
  - -1.81: Nf3 e4 Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3 Bxh3
  - -2.27: Nxf7 Kxf7 O-O Bd6 d3 Rf8 Nd2 Kg8 h3 c5
  - -2.50: d3 hxg5 Bxg5 Bg4 Qxg4 Nxg4 Bxd8 Kxd8 Nd2 Kc7
  - -2.81: Nc3 hxg5 a3 Qc7 d3 g4 O-O Nb7 b4 Nd8
- Fascia: 526 partite; vince il Bianco 32.5%, patta 1.5%, vince il Nero 66.0%
- Mosse più giocate: Nf3 67.1%, b4 11.2%, Ne4 6.7%, Nxf7 5.1%, Nh3 3.4%
- Avversario: **Nf3** (67.1%, 353 partite, solida)
  - Base (mossa): Il cavallo torna in f3, al sicuro, e da lì punta il pedone in e5 [[f:1]][[f:2]]. Non serve difenderlo: con [[l:Q:e5e4]] il pedone avanza e attacca il cavallo [[f:3]].
  - Approfondita: Il Bianco rimette il cavallo in f3 e attacca il pedone in e5, rimasto senza difensori [[f:1]][[f:2]]. Nonostante questo, il Nero ha un vantaggio chiaro [[f:4]]. La tua mossa è [[l:Q:e5e4]]: il pedone scappa e nello stesso tempo colpisce il cavallo [[f:5]][[f:3]]. È anche la scelta più frequente in questa posizione [[f:6]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"h6","con":"p","da":"g5","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [2] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p1N1/B7/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"g5f3"} [3] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [4] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [5] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"f3","con":"n","da":"e5","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [6] {"level":2,"percent":69.22090413594101,"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5e4"}

## Posizione 31: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -2.23: e4 Qe2 Be6 Ng1 Bc5 b4 Bxb4 Bb3 Bc8 Qe3
  - -0.24: Ba6 d3 e4 Nfd2 Bc5 Nb3 Bb6 O-O O-O Nc3
  - +0.45: Bc5 O-O Ba6 d4 Bxf1 Qxf1 e4 dxc5 exf3 Qe1+
  - +0.72: Be6 c3 e4 Nd4 Bd7 O-O c5 Nf5 g6 Ng3
  - +0.76: Be7 d3 e4 dxe4 Qxd1+ Kxd1 Nxe4 Be3 Bg4 Nd2
- Fascia: 356 partite; vince il Bianco 36.8%, patta 1.4%, vince il Nero 61.8%
- Mosse più giocate: e4 68.0%, Bc5 9.6%, Bg4 8.1%, Bd6 5.3%, Bd7 1.4%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone si salva attaccando: da e4 colpisce il cavallo in f3 [[f:1]][[f:2]]. Il Nero ha un vantaggio chiaro [[f:3]].
  - Approfondita: Ancora una volta un pedone caccia il cavallo, e intanto si toglie lui stesso dall'attacco [[f:1]][[f:2]]. Il Nero ha un vantaggio chiaro [[f:3]]. Se il Bianco avanza con [[l:Q:f3e5]], è un errore [[f:4]]. Se il Bianco gioca [[l:Q:f3e5]], la tua mossa è [[l:r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -:d8d4]], che colpisce insieme l'alfiere in a4 e il cavallo in e5 [[f:5]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e4","attaccante":"f3","con":"n","da":"e5","pezzo":"p"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [2] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3p3/B7/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5e4"} [3] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"b","type":"valutazione"} [4] {"minCp":142,"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"f3e5"} [5] {"kind":"doppio-attacco","params":{"casa1":"a4","casa2":"e5","chi":"","chiPezzo":"","con":"q","da":"d4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8d4"}

## Posizione 32: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3 e4

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -1.93: Ng1 Bc5 d4 exd3 cxd3 Qb6 Nh3 Bxh3 gxh3 Bxf2+
  - -2.18: Qe2 Be6 Ne5 Qd4 Bxc6+ Nxc6 Qb5 Bc5 Qxc6+ Ke7
  - -2.60: Nc3 exf3 Qxf3 Be7 d3 O-O O-O Bd7 Qg3 Kh8
  - -2.71: Nh4 Ng4 g3 Qd4 O-O Qxa4 d4 Bb4 Nd2 Nf6
  - -2.73: O-O exf3 Qxf3 Be7 a3 O-O b4 Nc4 Qe2 Nd6
- Fascia: 242 partite; vince il Bianco 26.9%, patta 2.1%, vince il Nero 71.1%
- Mosse più giocate: Ne5 60.3%, Qe2 16.1%, Nd4 12.4%, Nh4 6.6%, Ng1 3.3%
- Avversario: **Ne5** (60.3%, 146 partite, errore-utile: vantaggio, tattica)
  - Base (errore-avversario): Il cavallo in e5 è un errore [[f:1]]. Con [[l:Q:d8d4]] la donna punta insieme l'alfiere in a4 e il cavallo in e5 [[f:2]]. Una possibile continuazione è [[l:r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -:c2c3]], poi la tua [[l:r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/2P5/PP1P1PPP/RNBQK2R b KQkq -:d4e5]], e il Nero vince un pezzo [[f:3]].
  - Approfondita: Il cavallo bianco si piazza in e5, ma l'analisi dice che è un errore [[f:1]]. La risposta è [[l:Q:d8d4]]: la donna punta insieme l'alfiere in a4 e il cavallo in e5, entrambi senza difensori [[f:2]]. Con una sola mossa il Bianco non riesce a salvare tutto, e qualcosa resta indietro [[f:2]]. Per esempio, dopo [[l:r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -:c2c3]] la tua donna prende il cavallo con [[l:r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/2P5/PP1P1PPP/RNBQK2R b KQkq -:d4e5]] [[f:4]]. Lì il Nero vince un pezzo [[f:3]]. Secondo l'analisi il vantaggio del Nero è decisivo [[f:5]].
  - Fatti: [1] {"minCp":142,"pos":"r1bqkb1r/p4pp1/2p2n1p/n7/B3p3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"perdita","uci":"f3e5"} [2] {"kind":"doppio-attacco","params":{"casa1":"a4","casa2":"e5","chi":"","chiPezzo":"","con":"q","da":"d4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8d4"} [3] {"base":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","line":["d8d4","c2c3","d4e5"],"points":3,"side":"b","type":"materiale"} [4] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/2P5/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d4e5"} [5] {"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-decisivo","side":"b","type":"valutazione"}

## Posizione 33: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3 e4 10. Ne5

- FEN: `r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - -3.35: Qd4 c3 Qxe5 Qe2 Bd6 d4 Qe7 O-O O-O Re1
  - -0.48: Bd6 d4 O-O O-O c5 c3 Ba6 Re1 Qc7 Na3
  - 0.00: Qc7 d4 Bd6 Nc3 Ba6 Ng4 Nxg4 Qxg4 O-O Bb3
  - +0.20: Bc5 d4 exd3 O-O O-O Nc3 Bd4 Nxc6 Nxc6 Bxc6
  - +0.27: Bb7 Nc3 Bd6 Ng4 O-O O-O Re8 d3 Nxg4 Qxg4
- Fascia: 146 partite; vince il Bianco 28.8%, patta 1.4%, vince il Nero 69.9%
- Mosse più giocate: Qd4 63.7%, Bd6 17.1%, Qd5 5.5%, Qd6 3.4%, Bb7 2.7%
- La tua mossa: **Qd4** (regola: punizione)
  - Base (mossa): La donna in d4 colpisce insieme l'alfiere in a4 e il cavallo in e5, che nessuno protegge [[f:1]]. Il Nero ha un vantaggio decisivo [[f:2]].
  - Approfondita: Due bersagli, una sola mossa per salvarli: questo è il doppio attacco [[f:1]]. Se il Bianco gioca [[l:Q:c2c3]], la tua mossa è [[l:r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/2P5/PP1P1PPP/RNBQK2R b KQkq -:d4e5]] e vinci un pezzo [[f:3]]. Ma nella pratica arriva quasi sempre lo scacco [[l:Q:a4c6]] oppure il cavallo bianco che prende in c6, [[l:Q:e5c6]] [[f:4]][[f:5]][[f:6]][[f:7]]. Se il Bianco gioca [[l:Q:a4c6]], puoi togliere l'alfiere con il tuo cavallo: [[l:r1b1kb1r/p4pp1/2B2n1p/n3N3/3qp3/8/PPPP1PPP/RNBQK2R b KQkq -:a5c6]] [[f:8]][[f:9]]. Se il Bianco gioca [[l:Q:e5c6]], puoi prendere l'alfiere in a4 con la donna: [[l:r1b1kb1r/p4pp1/2N2n1p/n7/B2qp3/8/PPPP1PPP/RNBQK2R b KQkq -:d4a4]] [[f:10]]. In entrambi i casi il vantaggio del Nero resta decisivo [[f:11]][[f:12]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"a4","casa2":"e5","chi":"","chiPezzo":"","con":"q","da":"d4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8d4"} [2] {"pos":"r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-decisivo","side":"b","type":"valutazione"} [3] {"base":"r1bqkb1r/p4pp1/2p2n1p/n3N3/B3p3/8/PPPP1PPP/RNBQK2R b KQkq -","line":["d8d4","c2c3","d4e5"],"points":3,"side":"b","type":"materiale"} [4] {"level":1,"percent":39.130434782608695,"pos":"r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"a4c6"} [5] {"level":1,"percent":45.65217391304348,"pos":"r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e5c6"} [6] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e5c6"} [7] {"kind":"scacco","params":{"da":"c6","pezzo":"b"},"pos":"r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"a4c6"} [8] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"b","riprende":"si"},"pos":"r1b1kb1r/p4pp1/2B2n1p/n3N3/3qp3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a5c6"} [9] {"kind":"para-scacco","params":{"a":"c6","modo":"prende","pezzo":"n"},"pos":"r1b1kb1r/p4pp1/2B2n1p/n3N3/3qp3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a5c6"} [10] {"kind":"cattura","params":{"casa":"a4","conto":"","pezzo":"q","preso":"b","riprende":"no"},"pos":"r1b1kb1r/p4pp1/2N2n1p/n7/B2qp3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d4a4"} [11] {"pos":"r1b1kb1r/p4pp1/2B2n1p/n3N3/3qp3/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-decisivo","side":"b","type":"valutazione"} [12] {"pos":"r1b1kb1r/p4pp1/2N2n1p/n7/B2qp3/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"vantaggio-decisivo","side":"b","type":"valutazione"}

## Posizione 34: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Ba4 h6 9. Nf3 e4 10. Ne5 Qd4

- FEN: `r1b1kb1r/p4pp1/2p2n1p/n3N3/B2qp3/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - -3.93: f4 Bc5 Qe2 Qxa4 b3 Qb5 c4 Qb6 Bb2 O-O
  - -3.97: c3 Qxe5 Qe2 Qc7 b4 Nb7 d3 a5 a3 Bd6
  - -3.98: Qe2 Qxe5 c3 Qc7 b4 Nb7 d3 Bd6 Nd2 O-O
  - -4.17: Nxf7 Kxf7 c3 Qd5 h3 Ba6 d4 exd3 O-O Bd6
  - -4.27: O-O Bd6 Bxc6+ Nxc6 Nxc6 Qb6 d3 O-O Nxa7 Qxa7
- Fascia: 92 partite; vince il Bianco 21.7%, patta 2.2%, vince il Nero 76.1%
- Mosse più giocate: Nxc6 45.7%, Bxc6+ 39.1%, f4 4.3%, b4 2.2%, Nf3 2.2%
- Fine della linea: copertura
