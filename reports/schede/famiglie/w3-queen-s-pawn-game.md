# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w3-queen-s-pawn-game`
- Mosse da spiegare (segnate DA SPIEGARE): 18
- Metriche: solidità -4 cp, popolarità 23.9%, posizioni da imparare 61, copertura alla mossa 5 21.8%, S 0.13, T 0.18

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6 Bh4 O-O e3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): c2c4 20%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 67%, Bianco Nf3 30%, Bianco Nc3 21%, Nero Bb4 8%, Nero Bg7 7%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:g8f6 c2c4 e7e6 g1f3 d7d5 b1c3 f8e7 c1g5 h7h6 g5h4 e8g8 e2e3]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:g8f6 c2c4 e7e6 g1f3 d7d5 b1c3 f8e7 c1g5 h7h6 g5h4 e8g8 e2e3]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)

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
- La tua mossa: **Nf3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e controlla la casa e5 [[f:1]][[f:2]]. La posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3 [[f:1]]. Da lì sorveglia e5 [[f:2]]. L'analisi preferisce [[l:P:c2c4]], con una differenza minima [[f:4]][[f:5]]. La posizione è in equilibrio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]] [[f:6]]. Lasciando e7, quella mossa apre le linee dell'alfiere in f8 e della donna in d8 [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [7] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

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

## Posizione 6: 1. d4 d5 2. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.05: e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.09: Nf6 c4 e6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.12: c5 c4 Nf6 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4
  - +0.16: Nd7 g3 Nb6 Nc3 Bf5 Nh4 e6 Nxf5 exf5 Qd3
  - +0.17: c6 Bf4 Bf5 c4 dxc4 Nbd2 Nf6 Nxc4 e6 a3
- Fascia: 1666845 partite; vince il Bianco 50.7%, patta 4.8%, vince il Nero 44.5%
- Mosse più giocate: Nc6 26.8%, Nf6 25.8%, e6 13.3%, Bf5 12.2%, Bg4 7.0%
- Avversario: **Nc6** (26.8%, 446093 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo di b8 in c6 [[f:1]]. Da lì guarda d4 ed e5 [[f:2]]. L'analisi preferisce [[l:P:e7e6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:c2c4]], che sfida il pedone in d5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [7] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **Bg4** (7.0%, 116710 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): L'alfiere in g4 è un errore [[f:1]]. Con [[l:Q:f3e5]] il cavallo attacca l'alfiere e occupa il centro [[f:2]][[f:3]][[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g4, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:f3e5]] [[f:2]]. Il cavallo attacca l'alfiere in g4 [[f:3]]. E si piazza al centro, in e5 [[f:4]]. Il Bianco ha un leggero vantaggio [[f:5]].
  - Fatti: [1] {"minCp":56,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [3] {"kind":"attacca","params":{"casa":"g4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [5] {"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 10: 1. d4 d5 2. Nf3 Nc6

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: c4 e6 a3 Nf6 Nc3 Be7 Bf4 Nh5 Bg3 O-O
  - +0.35: e3 Nf6 c4 e6 Be2 dxc4 Nbd2 a6 Nxc4 b5
  - +0.31: a3 Bf5 e3 e6 c4 Nf6 b4 Be7 c5 O-O
- Fascia: 521282 partite; vince il Bianco 52.8%, patta 4.7%, vince il Nero 42.5%
- Mosse più giocate: e3 29.4%, Bf4 24.2%, c4 14.0%, Nc3 10.4%, g3 8.2%
- La tua mossa: **c4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c4 sfida il pedone in d5 [[f:1]]. In c4 però non ha difensori [[f:2]].
  - Approfondita: Il pedone in c4 sfida quello in d5 [[f:1]]. Lasciando c2, apre la strada alla donna in d1 [[f:3]]. Il pedone in c4 per ora è senza difensori [[f:2]]. L'analisi la sceglie per prima, con [[l:P:e2e3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]], con un pedone che difende quello in d5 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"indifeso","params":{"casa":"c4"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"statico"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [8] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 14: 1. d4 d5 2. Nf3 Bg4

- FEN: `rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.61: Ne5 Bc8 c4 e6 Nc3 c6 Bf4 Nd7 Nxd7 Qxd7
  - +0.41: c4 Bxf3 gxf3 dxc4 e3 e6 Nc3 Nf6 Bxc4 Be7
  - +0.25: Nbd2 Nd7 e4 dxe4 Nxe4 e6 Bd3 Ngf6 h3 Bf5
  - +0.25: c3 Nf6 Ne5 Be6 Bf4 Nh5 Be3 Nd7 Nd2 c6
  - +0.21: Bf4 Nd7 Nc3 c6 e4 e6 h3 Bh5 Bd3 dxe4
- Fascia: 116607 partite; vince il Bianco 50.1%, patta 4.7%, vince il Nero 45.3%
- Mosse più giocate: e3 30.6%, Ne5 14.9%, Bf4 14.5%, Nbd2 11.2%, h3 8.0%
- La tua mossa: **Ne5** (regola: punizione) (contesto)
  - Base (mossa): Con questa mossa il cavallo in e5 attacca l'alfiere in g4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa il cavallo in e5 attacca l'alfiere in g4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c2c4]], resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:f3e5]] compare nel 14,9% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g4f5]], che compare nel 32,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4c8]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/3pN3/3P2b1/8/PPP1PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"c2c4","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":14.866174414915056,"pos":"rn1qkbnr/ppp1pppp/8/3p4/3P2b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":3,"percent":32.719505859262256,"pos":"rn1qkbnr/ppp1pppp/8/3pN3/3P2b1/8/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4f5"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/3pN3/3P2b1/8/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4c8"} [9] {"kind":"mette-in-salvo","params":{"a":"c8","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/3pN3/3P2b1/8/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4c8"}

## Posizione 23: 1. d4 d5 2. Nf3 Nc6 3. c4

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.40: e6 Nc3 Nf6 e3 Bd6 c5 Be7 Rb1 a5 a3
  - +0.46: Bg4 cxd5 Bxf3 gxf3 Qxd5 e3 e5 Nc3 Bb4 Bd2
  - +0.52: dxc4 d5 Nb8 e4 Nf6 Bxc4 e6 Nc3 exd5 Nxd5
  - +0.66: e5 Nxe5 Nxe5 dxe5 d4 g3 Ne7 Bg2 Nc6 f4
  - +0.92: Be6 Ng5 Bc8 cxd5 Qxd5 Nc3 Qxd4 Nd5 Qxd1+ Kxd1
- Fascia: 90681 partite; vince il Bianco 57.4%, patta 4.1%, vince il Nero 38.5%
- Mosse più giocate: dxc4 30.9%, e6 24.6%, Nf6 20.0%, Bg4 11.9%, Bf5 6.4%
- Avversario: **dxc4** (30.9%, 28003 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 prende il pedone in c4 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende il pedone in c4 [[f:1]]. Lasciando d5, apre la linea della donna in d8 [[f:3]]. L'analisi preferisce [[l:P:e7e6]], con una differenza minima [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:d4d5]], con il pedone che attacca il cavallo in c6 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"d5c4","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [7] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"}
- Avversario: **Nf6** (20.0%, 18172 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in f6 è un errore [[f:1]]. Con [[l:Q:c4d5]] il Bianco prende il pedone in d5, e il Nero può riprendere [[f:2]][[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:c4d5]] [[f:2]]. Il pedone in c4 prende il pedone in d5, e il Nero può riprendere [[f:3]]. Il Bianco ha un vantaggio chiaro [[f:4]].
  - Fatti: [1] {"minCp":96,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"g8f6"} [2] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c4d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 36: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4

- FEN: `r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.52: d5 Nb8 e4 e6 Bxc4 Nf6 O-O exd5 exd5 Be7
  - +0.45: e3 e5 Bxc4 Bb4+ Nc3 exd4 exd4 Nf6 O-O O-O
  - +0.43: Nc3 Nf6 e3 e5 d5 e4 dxc6 Qxd1+ Kxd1 exf3
- Fascia: 34438 partite; vince il Bianco 61.2%, patta 3.8%, vince il Nero 35.1%
- Mosse più giocate: Nc3 26.4%, e4 25.1%, e3 20.5%, d5 17.4%, g3 5.6%
- La tua mossa: **d5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 attacca il cavallo in c6, che vale più del pedone [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il pedone in d5 attacca il cavallo in c6 [[f:1]]. Controlla anche e6, una delle case dell'alfiere in c8 [[f:3]]. L'analisi la mette al primo posto, con [[l:P:e2e3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c6b8]], con il cavallo che si mette in salvo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [2] {"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"controlla-casa","params":{"casa":"e6","chi":"c8","da":"d5","pezzo":"b"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [5] {"a":"d4d5","b":"e2e3","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c6b8"} [7] {"kind":"mette-in-salvo","params":{"a":"b8","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6b8"}

## Posizione 38: 1. d4 d5 2. Nf3 Nc6 3. c4 Nf6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.36: cxd5 Qxd5 Nc3 Qd6 e4 e5 d5 Nd8 Bg5 c6
  - +0.46: Nc3 e6 a3 Be7 e3 O-O b4 dxc4 Bxc4 Bd6
  - +0.43: e3 e6 Nbd2 a5 a3 Ne4 Be2 f5 Qc2 Bd7
- Fascia: 33758 partite; vince il Bianco 56.7%, patta 4.0%, vince il Nero 39.3%
- Mosse più giocate: Nc3 41.1%, cxd5 22.2%, e3 12.6%, g3 8.8%, Bg5 6.3%
- La tua mossa: **cxd5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b1c3]], la differenza è sensibile [[f:3]][[f:4]]. La mossa [[l:P:c4d5]] compare nel 16,3% delle partite tra giocatori da 1000 a 1399 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:f6d5]], che compare nel 69% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d8d5]] [[f:7]], che prende il pedone in d5 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"b1c3","distacco":"sensibile","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":16.349669461166304,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c4d5"} [6] {"level":2,"percent":68.96629721782402,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d5"} [8] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d5"}

## Posizione 59: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5

- FEN: `r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.64: Nb8 e4 e6 Nc3 Nf6 Bxc4 exd5 Nxd5 Nxd5 O-O
  - +1.75: Na5 Qa4+ c6 Bd2 b6 Bxa5 bxa5 Nc3 e6 Ne5
  - +2.93: Nb4 Qa4+ c6 Qxb4 e6 Qxc4 exd5 Qc2 Nf6 e3
  - +3.37: e6 dxc6 Qxd1+ Kxd1 Ne7 cxb7 Bxb7 Bd2 Nd5 e3
- Fascia: 5981 partite; vince il Bianco 71.8%, patta 3.2%, vince il Nero 25.1%
- Mosse più giocate: Nb4 44.2%, Nb8 34.8%, Na5 17.4%, Ne5 0.8%, Bg4 0.8%
- Avversario: **Nb4** (44.2%, 2642 partite, errore-utile: vantaggio, tattica) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in b4 è un errore [[f:1]]. Con [[l:Q:d1a4]] la donna dà scacco e attacca il cavallo in b4 [[f:2]][[f:3]].
  - Approfondita: Il Nero salta in b4, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:d1a4]] [[f:2]]. È un doppio attacco: scacco al re e cavallo in b4 sotto tiro [[f:3]]. Nella linea che segue il Bianco guadagna materiale [[f:4]]. Il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":229,"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c6b4"} [2] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [3] {"kind":"doppio-attacco","params":{"casa1":"b4","casa2":"","chi":"a4","chiPezzo":"q","con":"q","da":"a4","perche1":"senza-difesa","perche2":"","pezzo1":"n","pezzo2":"","scacco":"si"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1a4"} [4] {"base":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","line":["d1a4","c7c6","a4b4"],"minimo":true,"points":2,"side":"w","type":"materiale"} [5] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 82: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4

- FEN: `r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +2.67: Qa4+ c6 Qxb4 e6 Qxc4 exd5 Qd3 Nf6 g3 Bc5
  - +0.45: e4 e6 Bxc4 Nf6 O-O exd5 exd5 Be7 Nc3 c6
  - -0.24: a3 Nxd5 e4 Nb6 Qc2 Bg4 Be3 c6 Nbd2 Nf6
  - -0.29: Nbd2 Qxd5 a3 Qa5 e4 Nd3+ Bxd3 cxd3 b4 Qa6
  - -0.30: Bg5 Nxd5 e4 h6 Bh4 Nb6 Qc2 Nf6 Nbd2 g5
- Fascia: 2641 partite; vince il Bianco 75.5%, patta 2.7%, vince il Nero 21.7%
- Mosse più giocate: Qa4+ 90.3%, e4 5.1%, Nc3 3.0%, a3 1.2%, Bd2 0.2%
- La tua mossa: **Qa4+** (regola: punizione) — DA SPIEGARE
  - Base (mossa): La donna in a4 dà scacco e attacca il cavallo in b4 [[f:1]]. Il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: La donna esce in a4 con un doppio attacco: scacco al re e cavallo in b4 sotto tiro [[f:1]]. Nella linea che segue il Bianco guadagna materiale [[f:3]]. L'analisi la sceglie per prima: [[l:P:e2e4]] resta più indietro [[f:4]][[f:5]]. Il Bianco ha un vantaggio chiaro [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c7c6]], che sfida il pedone in d5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"b4","casa2":"","chi":"a4","chiPezzo":"q","con":"q","da":"a4","perche1":"senza-difesa","perche2":"","pezzo1":"n","pezzo2":"","scacco":"si"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1a4"} [2] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"base":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","line":["d1a4","c7c6","a4b4"],"minimo":true,"points":2,"side":"w","type":"materiale"} [4] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [5] {"a":"d1a4","b":"e2e4","distacco":"sensibile","pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"c7c6"} [7] {"kind":"sfida-centro","params":{"casa":"d5","da":"c6"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 96: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+

- FEN: `r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +2.76: c6 Qxb4 e6 Qxc4 exd5 Qc2 Nf6 g3 g6 Bg2
  - +3.27: Qd7 Qxb4 e6 Qxc4 exd5 Qc2 Nf6 Bf4 Bb4+ Nbd2
  - +3.41: Bd7 Qxb4 b5 Qa5 Nf6 a4 Rb8 axb5 Rxb5 Qd2
  - +3.58: b5 Qxb5+ c6 Qxb4 cxd5 Qb5+ Qd7 Qxd7+ Bxd7 e4
  - +4.80: Nc6 dxc6 b5 Qxb5 a5 g3 Ba6 Qxa5 e6 Bg2
- Fascia: 2243 partite; vince il Bianco 76.0%, patta 2.8%, vince il Nero 21.2%
- Mosse più giocate: c6 32.1%, Bd7 26.4%, Qd7 20.8%, Nc6 16.1%, b5 4.5%
- Avversario: **c6** (32.1%, 720 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in c6 para lo scacco e sfida il pedone in d5 [[f:1]][[f:2]]. Il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Nero mette il pedone in c6 in mezzo allo scacco [[f:1]]. Intanto sfida il pedone in d5 [[f:2]]. Lasciando c7, apre la linea della donna in d8 [[f:4]]. L'analisi la mette al primo posto: [[l:P:d8d7]] resta più indietro [[f:5]][[f:6]]. Il Bianco ha un vantaggio chiaro [[f:3]]. Nella linea che segue il Bianco guadagna materiale [[f:7]]. Una possibile continuazione per il Bianco è [[l:Q:a4b4]] [[f:8]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"c6","modo":"in-mezzo","pezzo":"p"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"sfida-centro","params":{"casa":"d5","da":"c6"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"c7c6"} [3] {"pos":"r1bqkbnr/pp2pppp/2p5/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"c7c6"} [5] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"d8d7","distacco":"sensibile","pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"base":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","line":["c7c6","a4b4"],"minimo":true,"points":2,"side":"w","type":"materiale"} [8] {"pos":"r1bqkbnr/pp2pppp/2p5/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"a4b4"}

## Posizione 110: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ c6

- FEN: `r1bqkbnr/pp2pppp/2p5/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +2.64: Qxb4 e6 Qxc4 exd5 Qc2 Nf6 e3 Bd6 Nbd2 O-O
  - +0.07: dxc6 Nxc6 e4 Bd7 Qxc4 Nf6 Be2 Rc8 Nc3 e6
  - -0.14: e4 e6 a3 b5 Qd1 Nd3+ Bxd3 cxd3 dxc6 Ne7
  - -0.58: a3 Nxd5 Qxc4 Ngf6 e4 Nb6 Qc2 e5 Be2 Qc7
  - -0.60: Bd2 Nxd5 Qxc4 Nb6 Qc2 Bg4 Ne5 Bh5 e4 Nf6
- Fascia: 719 partite; vince il Bianco 70.8%, patta 2.9%, vince il Nero 26.3%
- Mosse più giocate: Qxb4 98.6%, dxc6 1.3%, e4 0.1%
- La tua mossa: **Qxb4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna prende il cavallo in b4 [[f:1]]. Attacca anche il pedone in c4 [[f:2]].
  - Approfondita: La donna in a4 prende il cavallo in b4 [[f:1]]. Da lì punta il pedone in c4 [[f:2]]. L'analisi la sceglie per prima: [[l:P:d5c6]] resta più indietro [[f:3]][[f:4]]. Il Bianco ha un vantaggio chiaro [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]], con un pedone che attacca quello in d5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b4","conto":"","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pp2pppp/2p5/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"a4b4"} [2] {"kind":"attacca","params":{"casa":"c4","con":"q","da":"b4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2p5/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"a4b4"} [3] {"pos":"r1bqkbnr/pp2pppp/2p5/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"a4b4"} [4] {"a":"a4b4","b":"d5c6","distacco":"sensibile","pos":"r1bqkbnr/pp2pppp/2p5/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pp2pppp/2p5/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pp2pppp/2p5/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"e7e6"} [7] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2p5/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 114: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ c6 6. Qxb4

- FEN: `r1bqkbnr/pp2pppp/2p5/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +2.62: e6 Qxc4 exd5 Qd3 Nf6 g3 Be7 Bg2 O-O Nc3
  - +2.95: cxd5 Qb5+ Qd7 Nc3 e6 Qxd7+ Bxd7 e4 Nf6 exd5
  - +3.58: e5 Qxc4 cxd5 Qb5+ Bd7 Qxd5 Nf6 Qxe5+ Be7 Nc3
  - +3.59: a5 Qxc4 cxd5 Qd4 e6 e4 Nf6 exd5 Bb4+ Nc3
  - +3.79: Qxd5 Nc3 Qh5 e4 e6 Qxc4 e5 Be2 Nf6 O-O
- Fascia: 707 partite; vince il Bianco 70.6%, patta 3.0%, vince il Nero 26.4%
- Mosse più giocate: Qxd5 56.0%, cxd5 24.2%, e6 11.9%, e5 5.0%, a5 0.6%
- Avversario: **Qxd5** (56.0%, 396 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): La donna in d5 è un errore [[f:1]]. Con [[l:Q:b1c3]] il cavallo si sviluppa e attacca la donna [[f:2]][[f:3]][[f:4]].
  - Approfondita: La donna nera arriva al centro, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:b1c3]] [[f:2]]. Il cavallo si sviluppa [[f:4]]. Intanto attacca la donna in d5 [[f:3]]. Il Bianco ha un vantaggio decisivo [[f:5]].
  - Fatti: [1] {"minCp":117,"pos":"r1bqkbnr/pp2pppp/2p5/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"perdita","uci":"d8d5"} [2] {"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"}

## Posizione 118: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ c6 6. Qxb4 Qxd5

- FEN: `r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +3.74: Nc3 Qd8 Qxc4 Nf6 g3 Qa5 Bg2 Be6 Qf4 h6
  - +2.81: Nbd2 b5 e4 a5 Qc3 Qc5 Be2 e6 a4 Nf6
  - +2.75: Qd2 Nf6 Nc3 Qxd2+ Nxd2 b5 a4 b4 Nd1 c3
  - +2.70: e3 b5 Qa5 e6 Be2 Be7 O-O Nf6 Rd1 Qc5
  - +2.67: e4 Qxe4+ Be2 e5 Qc3 Nf6 Nbd2 Qf5 Nxc4 Nd5
- Fascia: 396 partite; vince il Bianco 71.7%, patta 3.3%, vince il Nero 25.0%
- Mosse più giocate: Nc3 85.9%, e3 6.6%, Qd2 5.6%, Be3 0.5%, Bf4 0.5%
- La tua mossa: **Nc3** (regola: punizione) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c3 e attacca la donna in d5 [[f:1]][[f:2]]. Il Bianco ha un vantaggio decisivo [[f:3]].
  - Approfondita: Il cavallo in c3 la attacca [[f:1]][[f:2]]. Controlla anche le case d5 ed e4 [[f:4]]. Nella linea che segue il Bianco guadagna materiale [[f:5]]. L'analisi la mette al primo posto: [[l:P:b1d2]] resta più indietro [[f:6]][[f:7]]. Il Bianco ha un vantaggio decisivo [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:d5e6]] [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"base":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","line":["b1c3","d5d8","b4c4"],"points":1,"side":"w","type":"materiale"} [6] {"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"b1d2","distacco":"sensibile","pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d5e6"}

## Posizione 119: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ c6 6. Qxb4 Qxd5 7. Nc3

- FEN: `r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/2N2N2/PP2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +3.65: Qe6 g3 a5 Qc5 Nf6 Bg2 Nd7 Qd4 Qf6 Qxc4
  - +3.67: Qd6 Qxc4 b5 Qb3 e5 g3 b4 Nd1 f5 Ne3
  - +3.69: Qd8 Qxc4 Nf6 e4 e5 Nxe5 Be6 Qa4 Bd6 Nd3
  - +3.75: Qd7 Qxc4 Nf6 Bf4 b5 Qb3 Qb7 e4 a5 Be2
  - +3.80: Qh5 e4 Nf6 e5 Ng4 Bf4 g5 Bg3 Nh6 Bxc4
- Fascia: 331 partite; vince il Bianco 73.4%, patta 3.6%, vince il Nero 23.0%
- Mosse più giocate: Qe6 28.7%, Qf5 15.1%, Qd8 14.2%, e6 13.3%, Qd7 7.9%
- Avversario: **Qe6** (28.7%, 95 partite, solida) — DA SPIEGARE
  - Base (mossa): La donna si mette al sicuro in e6, lontano dal cavallo in c3 [[f:1]]. Il Bianco ha un vantaggio decisivo [[f:2]].
  - Approfondita: La donna nera, attaccata dal cavallo, ripara in e6 [[f:1]]. Da lì controlla la casa d5 [[f:3]]. L'analisi la mette al primo posto, con [[l:P:d5d6]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un vantaggio decisivo [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:e2e3]] [[f:6]]. Lasciando e2, quella mossa apre la linea dell'alfiere in f1 [[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e6","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d5e6"} [2] {"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"q"},"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d5e6"} [4] {"pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d5e6"} [5] {"a":"d5e6","b":"d5d6","distacco":"minimo","pos":"r1b1kbnr/pp2pppp/2p5/3q4/1Qp5/2N2N2/PP2PPPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"e2e3"} [7] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 120: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ c6 6. Qxb4 Qxd5 7. Nc3 Qe6

- FEN: `r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +3.71: e3 a5 Qxc4 Qxc4 Bxc4 Nf6 a3 e6 e4 Be7
  - +3.67: e4 b5 a4 a5 Qc5 b4 Bxc4 Qd6 Qxd6 exd6
  - +3.60: g3 a5 Qc5 Nf6 Bg2 Nd7 Qd4 f6 Nd2 g6
  - +3.45: Ng5 Qg6 Qxc4 e5 h4 h6 h5 Qf5 g4 Qd7
  - +3.38: Bf4 Nf6 O-O-O Nd5 Rxd5 cxd5 e4 Qd7 Qa5 e6
- Fascia: 94 partite; vince il Bianco 76.6%, patta 3.2%, vince il Nero 20.2%
- Mosse più giocate: e4 45.7%, e3 23.4%, Nd4 16.0%, Bf4 6.4%, Ng5 5.3%
- La tua mossa: **e3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e3 apre la strada all'alfiere: lasciando e2, la linea di f1 è libera [[f:1]]. Il Bianco ha un vantaggio decisivo [[f:2]].
  - Approfondita: La casa e2 si libera e l'alfiere in f1 ha la linea aperta [[f:1]]. Nella linea che segue il Bianco guadagna materiale [[f:3]]. L'analisi la sceglie per prima, con [[l:P:e2e4]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un vantaggio decisivo [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:e6d6]], con la donna che attacca la donna in b4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N1PN2/PP3PPP/R1B1KB1R b KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [3] {"base":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","line":["e2e3","a7a5","b4c4","e6c4","f1c4"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"e2e4","distacco":"minimo","pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N2N2/PP2PPPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N1PN2/PP3PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"e6d6"} [7] {"kind":"attacca","params":{"casa":"b4","con":"q","da":"d6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"q"},"pos":"r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N1PN2/PP3PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"e6d6"}

## Posizione 121: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ c6 6. Qxb4 Qxd5 7. Nc3 Qe6 8. e3

- FEN: `r1b1kbnr/pp2pppp/2p1q3/8/1Qp5/2N1PN2/PP3PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +3.59: Qd6 Qxc4 Nf6 Qb3 a5 e4 e5 Bc4 Qc7 O-O
  - +3.61: a5 Qxc4 Nf6 e4 Qxc4 Bxc4 b5 Bd3 g6 e5
  - +3.84: Qd7 Bxc4 e5 Qb3 Bd6 Ne4 Bc7 O-O Qe7 Bd2
  - +4.02: Qg6 Qxc4 Nf6 e4 Nd7 Qd4 f6 e5 Nxe5 Nxe5
  - +4.14: Qg4 h3 Qg6 Qxc4 Nf6 e4 Nd7 e5 e6 h4
- Fascia: 22 partite; vince il Bianco 77.3%, patta 4.5%, vince il Nero 18.2%
- Mosse più giocate: b5 54.5%, a5 9.1%, Bd7 9.1%, Qg4 9.1%, Qg6 9.1%
- Fine della linea: dati-insufficienti
