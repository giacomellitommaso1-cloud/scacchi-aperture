# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Pawn Game (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w2-queen-s-pawn-game`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -4 cp, popolarità 20.9%, posizioni da imparare 27, copertura alla mossa 5 9.9%, S 0.15, T 0.20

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
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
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
- Fascia: 11842813 partite; vince il Bianco 51.0%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: d5 57.2%, Nf6 10.3%, e6 8.2%, e5 7.4%, d6 3.3%
- Avversario: **d5** (57.2%, 6775678 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **e5** (7.4%, 880480 partite, errore-utile: vantaggio) — DA SPIEGARE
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
- Fascia: 6761753 partite; vince il Bianco 51.5%, patta 4.2%, vince il Nero 44.3%
- Mosse più giocate: Bf4 26.2%, c4 24.8%, Nf3 15.4%, Nc3 12.6%, e3 11.1%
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
- Fascia: 876823 partite; vince il Bianco 50.7%, patta 3.7%, vince il Nero 45.6%
- Mosse più giocate: dxe5 60.3%, d5 8.9%, e3 6.8%, Nf3 6.5%, c3 5.3%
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
- Fascia: 1244053 partite; vince il Bianco 50.9%, patta 4.3%, vince il Nero 44.8%
- Mosse più giocate: Nc6 37.4%, Nf6 22.2%, e6 11.0%, Bf5 9.9%, Bg4 5.9%
- Avversario: **Nc6** (37.4%, 465312 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo di b8 in c6 [[f:1]]. Da lì guarda d4 ed e5 [[f:2]]. L'analisi preferisce [[l:P:e7e6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:c2c4]], che sfida il pedone in d5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [7] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 10: 1. d4 d5 2. Nf3 Nc6

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: c4 e6 a3 Nf6 Nc3 Be7 Bf4 Nh5 Bg3 O-O
  - +0.35: e3 Nf6 c4 e6 Be2 dxc4 Nbd2 a6 Nxc4 b5
  - +0.31: a3 Bf5 e3 e6 c4 Nf6 b4 Be7 c5 O-O
- Fascia: 524500 partite; vince il Bianco 51.5%, patta 4.4%, vince il Nero 44.1%
- Mosse più giocate: e3 27.9%, Bf4 23.9%, Nc3 20.2%, c4 7.8%, g3 6.3%
- La tua mossa: **c4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c4 sfida il pedone in d5 [[f:1]]. In c4 però non ha difensori [[f:2]].
  - Approfondita: Il pedone in c4 sfida quello in d5 [[f:1]]. Lasciando c2, apre la strada alla donna in d1 [[f:3]]. Il pedone in c4 per ora è senza difensori [[f:2]]. L'analisi la sceglie per prima, con [[l:P:e2e3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:e7e6]], con un pedone che difende quello in d5 [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"indifeso","params":{"casa":"c4"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"statico"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [8] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 18: 1. d4 d5 2. Nf3 Nc6 3. c4

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.40: e6 Nc3 Nf6 e3 Bd6 c5 Be7 Rb1 a5 a3
  - +0.46: Bg4 cxd5 Bxf3 gxf3 Qxd5 e3 e5 Nc3 Bb4 Bd2
  - +0.52: dxc4 d5 Nb8 e4 Nf6 Bxc4 e6 Nc3 exd5 Nxd5
  - +0.66: e5 Nxe5 Nxe5 dxe5 d4 g3 Ne7 Bg2 Nc6 f4
  - +0.92: Be6 Ng5 Bc8 cxd5 Qxd5 Nc3 Qxd4 Nd5 Qxd1+ Kxd1
- Fascia: 54607 partite; vince il Bianco 57.9%, patta 3.6%, vince il Nero 38.5%
- Mosse più giocate: dxc4 42.1%, Nf6 20.1%, e6 17.3%, Bf5 6.2%, Bg4 5.7%
- Avversario: **dxc4** (42.1%, 23016 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 prende il pedone in c4 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende il pedone in c4 [[f:1]]. Lasciando d5, apre la linea della donna in d8 [[f:3]]. L'analisi preferisce [[l:P:e7e6]], con una differenza minima [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione è [[l:Q:d4d5]], con il pedone che attacca il cavallo in c6 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"d5c4","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [7] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"}
- Avversario: **Nf6** (20.1%, 10965 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in f6 è un errore [[f:1]]. Con [[l:Q:c4d5]] il Bianco prende il pedone in d5, e il Nero può riprendere [[f:2]][[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:c4d5]] [[f:2]]. Il pedone in c4 prende il pedone in d5, e il Nero può riprendere [[f:3]]. Il Bianco ha un vantaggio chiaro [[f:4]].
  - Fatti: [1] {"minCp":96,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"g8f6"} [2] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c4d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 26: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4

- FEN: `r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.52: d5 Nb8 e4 e6 Bxc4 Nf6 O-O exd5 exd5 Be7
  - +0.45: e3 e5 Bxc4 Bb4+ Nc3 exd4 exd4 Nf6 O-O O-O
  - +0.43: Nc3 Nf6 e3 e5 d5 e4 dxc6 Qxd1+ Kxd1 exf3
- Fascia: 31769 partite; vince il Bianco 59.9%, patta 3.6%, vince il Nero 36.5%
- Mosse più giocate: e4 27.3%, Nc3 25.7%, e3 21.8%, d5 10.9%, g3 7.2%
- La tua mossa: **d5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d5 attacca il cavallo in c6, che vale più del pedone [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il pedone in d5 attacca il cavallo in c6 [[f:1]]. Controlla anche e6, una delle case dell'alfiere in c8 [[f:3]]. L'analisi la mette al primo posto, con [[l:P:e2e3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c6b8]], con il cavallo che si mette in salvo [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [2] {"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"controlla-casa","params":{"casa":"e6","chi":"c8","da":"d5","pezzo":"b"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [5] {"a":"d4d5","b":"e2e3","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c6b8"} [7] {"kind":"mette-in-salvo","params":{"a":"b8","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6b8"}

## Posizione 27: 1. d4 d5 2. Nf3 Nc6 3. c4 Nf6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.36: cxd5 Qxd5 Nc3 Qd6 e4 e5 d5 Nd8 Bg5 c6
  - +0.46: Nc3 e6 a3 Be7 e3 O-O b4 dxc4 Bxc4 Bd6
  - +0.43: e3 e6 Nbd2 a5 a3 Ne4 Be2 f5 Qc2 Bd7
- Fascia: 27077 partite; vince il Bianco 55.7%, patta 3.8%, vince il Nero 40.5%
- Mosse più giocate: Nc3 40.6%, cxd5 16.3%, e3 15.6%, g3 8.7%, Bg5 5.5%
- La tua mossa: **cxd5** (regola: punizione) (contesto)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b1c3]], la differenza è sensibile [[f:3]][[f:4]]. La mossa [[l:P:c4d5]] compare nel 16,3% delle partite tra giocatori da 1000 a 1399 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:f6d5]], che compare nel 69% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d8d5]] [[f:7]], che prende il pedone in d5 senza che si possa riprendere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"b1c3","distacco":"sensibile","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":16.349669461166304,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c4d5"} [6] {"level":2,"percent":68.96629721782402,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d5"} [8] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d5"}

## Posizione 33: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5

- FEN: `r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.64: Nb8 e4 e6 Nc3 Nf6 Bxc4 exd5 Nxd5 Nxd5 O-O
  - +1.75: Na5 Qa4+ c6 Bd2 b6 Bxa5 bxa5 Nc3 e6 Ne5
  - +2.93: Nb4 Qa4+ c6 Qxb4 e6 Qxc4 exd5 Qc2 Nf6 e3
  - +3.37: e6 dxc6 Qxd1+ Kxd1 Ne7 cxb7 Bxb7 Bd2 Nd5 e3
- Fascia: 3445 partite; vince il Bianco 71.3%, patta 2.3%, vince il Nero 26.4%
- Mosse più giocate: Nb4 53.0%, Na5 23.5%, Nb8 17.0%, Ne5 2.3%, Bg4 1.1%
- Avversario: **Nb4** (53.0%, 1825 partite, errore-utile: vantaggio, tattica) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in b4 è un errore [[f:1]]. Con [[l:Q:d1a4]] la donna dà scacco e attacca il cavallo in b4 [[f:2]][[f:3]].
  - Approfondita: Il Nero salta in b4, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:d1a4]] [[f:2]]. È un doppio attacco: scacco al re e cavallo in b4 sotto tiro [[f:3]]. Nella linea che segue il Bianco guadagna materiale [[f:4]]. Il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":229,"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c6b4"} [2] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [3] {"kind":"doppio-attacco","params":{"casa1":"b4","casa2":"","chi":"a4","chiPezzo":"q","con":"q","da":"a4","perche1":"senza-difesa","perche2":"","pezzo1":"n","pezzo2":"","scacco":"si"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1a4"} [4] {"base":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","line":["d1a4","c7c6","a4b4"],"minimo":true,"points":2,"side":"w","type":"materiale"} [5] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}
- Avversario: **Na5** (23.5%, 811 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (errore-avversario): Il cavallo in a5 è un errore [[f:1]]. Con [[l:Q:d1a4]] la donna dà scacco e attacca il cavallo in a5 [[f:2]][[f:3]].
  - Approfondita: Il Nero porta il cavallo sul bordo, in a5, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:d1a4]] [[f:2]]. È un doppio attacco: scacco al re e cavallo in a5 sotto tiro [[f:3]]. Il Bianco ha un vantaggio chiaro [[f:4]].
  - Fatti: [1] {"minCp":111,"pos":"r1bqkbnr/ppp1pppp/2n5/3P4/2p5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c6a5"} [2] {"pos":"r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [3] {"kind":"doppio-attacco","params":{"casa1":"a5","casa2":"","chi":"a4","chiPezzo":"q","con":"q","da":"a4","perche1":"senza-difesa","perche2":"","pezzo1":"n","pezzo2":"","scacco":"si"},"pos":"r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1a4"} [4] {"pos":"r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 40: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4

- FEN: `r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +2.67: Qa4+ c6 Qxb4 e6 Qxc4 exd5 Qd3 Nf6 g3 Bc5
  - +0.45: e4 e6 Bxc4 Nf6 O-O exd5 exd5 Be7 Nc3 c6
  - -0.24: a3 Nxd5 e4 Nb6 Qc2 Bg4 Be3 c6 Nbd2 Nf6
  - -0.29: Nbd2 Qxd5 a3 Qa5 e4 Nd3+ Bxd3 cxd3 b4 Qa6
  - -0.30: Bg5 Nxd5 e4 h6 Bh4 Nb6 Qc2 Nf6 Nbd2 g5
- Fascia: 1824 partite; vince il Bianco 72.2%, patta 1.8%, vince il Nero 26.0%
- Mosse più giocate: Qa4+ 83.8%, e4 7.0%, Nc3 3.8%, a3 3.0%, Bd2 1.0%
- La tua mossa: **Qa4+** (regola: punizione) — DA SPIEGARE
  - Base (mossa): La donna in a4 dà scacco e attacca il cavallo in b4 [[f:1]]. Il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: La donna esce in a4 con un doppio attacco: scacco al re e cavallo in b4 sotto tiro [[f:1]]. Nella linea che segue il Bianco guadagna materiale [[f:3]]. L'analisi la sceglie per prima: [[l:P:e2e4]] resta più indietro [[f:4]][[f:5]]. Il Bianco ha un vantaggio chiaro [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:c7c6]], che sfida il pedone in d5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"b4","casa2":"","chi":"a4","chiPezzo":"q","con":"q","da":"a4","perche1":"senza-difesa","perche2":"","pezzo1":"n","pezzo2":"","scacco":"si"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1a4"} [2] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"base":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","line":["d1a4","c7c6","a4b4"],"minimo":true,"points":2,"side":"w","type":"materiale"} [4] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [5] {"a":"d1a4","b":"e2e4","distacco":"sensibile","pos":"r1bqkbnr/ppp1pppp/8/3P4/1np5/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"c7c6"} [7] {"kind":"sfida-centro","params":{"casa":"d5","da":"c6"},"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 41: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Na5

- FEN: `r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +1.56: Qa4+ c6 Bd2 b6 Bxa5 bxa5 Nc3 e6 Ne5 Bb4
  - +0.89: b4 cxb3 axb3 e6 Rxa5 Bb4+ Bd2 Bxa5 Bxa5 Nf6
  - +0.60: e4 b5 Bd2 c6 b4 cxd5 bxa5 dxe4 Ng5 Nf6
  - +0.34: Bf4 b6 Nc3 e6 Nb5 Bb4+ Nd2 Bd6 Nxd6+ cxd6
  - +0.32: Nc3 e6 Bg5 f6 Qa4+ c6 dxc6 Nxc6 Bd2 Bd7
- Fascia: 809 partite; vince il Bianco 70.1%, patta 3.2%, vince il Nero 26.7%
- Mosse più giocate: Qa4+ 74.7%, e4 11.1%, Nc3 5.7%, Bd2 3.7%, b4 3.3%
- La tua mossa: **Qa4+** (regola: punizione) (contesto)
  - Base (mossa): Con questa mossa la donna in a4 dà scacco al re e insieme attacca il cavallo in a5, che nessun pezzo protegge [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: Con questa mossa la donna in a4 dà scacco al re e insieme attacca il cavallo in a5, che nessun pezzo protegge [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b2b4]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d1a4]] compare nel 74,7% delle partite [[f:5]]. Aspettati [[l:Q:c7c6]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 36,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"a5","casa2":"","chi":"a4","chiPezzo":"q","con":"q","da":"a4","perche1":"senza-difesa","perche2":"","pezzo1":"n","pezzo2":"","scacco":"si"},"pos":"r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1a4"} [2] {"pos":"r1bqkbnr/ppp1pppp/8/n2P4/Q1p5/5N2/PP2PPPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1a4"} [4] {"a":"d1a4","b":"b2b4","distacco":"sensibile","pos":"r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":74.66007416563659,"pos":"r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1a4"} [6] {"level":2,"percent":36.689419795221845,"pos":"r1bqkbnr/ppp1pppp/8/n2P4/Q1p5/5N2/PP2PPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"pos":"r1bqkbnr/ppp1pppp/8/n2P4/Q1p5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"c7c6"}

## Posizione 43: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+

- FEN: `r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +2.76: c6 Qxb4 e6 Qxc4 exd5 Qc2 Nf6 g3 g6 Bg2
  - +3.27: Qd7 Qxb4 e6 Qxc4 exd5 Qc2 Nf6 Bf4 Bb4+ Nbd2
  - +3.41: Bd7 Qxb4 b5 Qa5 Nf6 a4 Rb8 axb5 Rxb5 Qd2
  - +3.58: b5 Qxb5+ c6 Qxb4 cxd5 Qb5+ Qd7 Qxd7+ Bxd7 e4
  - +4.80: Nc6 dxc6 b5 Qxb5 a5 g3 Ba6 Qxa5 e6 Bg2
- Fascia: 1469 partite; vince il Bianco 74.6%, patta 1.6%, vince il Nero 23.8%
- Mosse più giocate: Bd7 35.5%, c6 25.7%, Nc6 19.3%, Qd7 16.0%, b5 3.5%
- Avversario: **Bd7** (35.5%, 521 partite, errore-utile: vantaggio, tattica) — DA SPIEGARE
  - Base (errore-avversario): L'alfiere in d7 è un errore [[f:1]]. Con [[l:Q:a4b4]] la donna prende il cavallo in b4 [[f:2]][[f:3]].
  - Approfondita: Il Nero para lo scacco con l'alfiere in d7, ma l'analisi la considera un errore [[f:1]]. La risposta è [[l:Q:a4b4]] [[f:2]]. La donna prende il cavallo in b4, e il Nero non può riprendere subito [[f:3]]. Il cavallo in b4 non ha difensori [[f:4]]. Nella linea il Bianco guadagna materiale [[f:5]]. Il Bianco ha un vantaggio decisivo [[f:6]].
  - Fatti: [1] {"minCp":65,"pos":"r1bqkbnr/ppp1pppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"perdita","uci":"c8d7"} [2] {"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"a4b4"} [3] {"kind":"cattura","params":{"casa":"b4","conto":"","pezzo":"q","preso":"n","riprende":"no"},"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"a4b4"} [4] {"kind":"indifeso","params":{"casa":"b4"},"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"statico"} [5] {"base":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","line":["a4b4"],"points":3,"side":"w","type":"materiale"} [6] {"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"}

## Posizione 46: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7

- FEN: `r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +3.52: Qxb4 b5 Qa5 Nf6 a4 Rb8 axb5 Rxb5 Qd2 Rxd5
  - -1.03: Qd1 e6 dxe6 Bxe6 Nbd2 Qd6 a3 Qa6 Ne4 Nc6
  - -4.38: Qa5 Nc2+ Kd1 Nxa1 e4 c6 Qxd8+ Rxd8 Bxc4 Nf6
  - -5.41: a3 Bxa4 axb4 Bb3 Nc3 Nf6 Bd2 e6 dxe6 fxe6
  - -5.82: Bd2 Bxa4 Bxb4 Nf6 Bd2 Nxd5 a3 Qd6 Nc3 Nxc3
- Fascia: 518 partite; vince il Bianco 72.2%, patta 1.4%, vince il Nero 26.4%
- Mosse più giocate: Qxb4 100.0%
- La tua mossa: **Qxb4** (regola: punizione) — DA SPIEGARE
  - Base (mossa): La donna prende il cavallo in b4 [[f:1]]. Poi guarda i pedoni in b7 e c4 [[f:2]].
  - Approfondita: La donna in a4 prende il cavallo in b4 [[f:1]]. Da b4 punta insieme il pedone in b7 e il pedone in c4, senza difensori [[f:2]]. Intanto è al sicuro dall'alfiere in d7 [[f:3]]. L'analisi la mette al primo posto: [[l:P:a4d1]] resta più indietro [[f:4]][[f:5]]. Il Bianco ha un vantaggio decisivo [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:b7b5]], che mette al sicuro il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b4","conto":"","pezzo":"q","preso":"n","riprende":"no"},"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"a4b4"} [2] {"kind":"doppio-attacco","params":{"casa1":"b7","casa2":"c4","chi":"","chiPezzo":"","con":"q","da":"b4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"p","pezzo2":"p","scacco":"no"},"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"a4b4"} [3] {"kind":"mette-in-salvo","params":{"a":"b4","attaccante":"d7","con":"b","da":"a4","pezzo":"q"},"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"a4b4"} [4] {"pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"a4b4"} [5] {"a":"a4b4","b":"a4d1","distacco":"sensibile","pos":"r2qkbnr/pppbpppp/8/3P4/Qnp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [7] {"pos":"r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"b7b5"} [8] {"kind":"mette-in-salvo","params":{"a":"b5","attaccante":"b4","con":"q","da":"b7","pezzo":"p"},"pos":"r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"b7b5"}

## Posizione 47: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7 6. Qxb4

- FEN: `r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +3.28: b5 Qa5 Nf6 a4 Rb8 axb5 Rxb5 Qd2 Rxd5 Qc2
  - +3.64: e6 Qxc4 b5 Qd3 exd5 Qxd5 Nf6 Qd3 Bb4+ Bd2
  - +3.73: Nf6 Qxc4 c6 dxc6 Bxc6 Ne5 Qa5+ Qc3 Qa4 Nxc6
  - +3.74: c6 Qxc4 Nf6 dxc6 Bxc6 Nc3 e6 e4 Rc8 Be2
  - +3.91: e5 Qxc4 Bd6 e4 Nf6 Be2 O-O O-O b5 Qc2
- Fascia: 505 partite; vince il Bianco 71.5%, patta 1.4%, vince il Nero 27.1%
- Mosse più giocate: e6 38.0%, e5 16.8%, Nf6 14.9%, b5 13.7%, a5 4.6%
- Avversario: **e6** (38.0%, 192 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e6 sfida il pedone in d5 [[f:1]]. Il Bianco ha un vantaggio decisivo [[f:2]].
  - Approfondita: Il pedone in e6 sfida quello in d5 [[f:1]]. Lasciando e7, apre le linee dell'alfiere in f8 e della donna in d8 [[f:3]]. L'analisi preferisce [[l:P:b7b5]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un vantaggio decisivo [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:b4c4]] [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"e6"},"pos":"r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"b7b5"} [5] {"a":"b7b5","b":"e7e6","distacco":"piccolo","pos":"r2qkbnr/pppbpppp/8/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b4c4"}

## Posizione 48: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7 6. Qxb4 e6

- FEN: `r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +3.75: Qxc4 b5 Qb3 exd5 e4 a6 Nc3 dxe4 Ne5 Qe7
  - +3.11: Qd2 Nf6 dxe6 Bxe6 e3 Bd6 Be2 Qd7 Nc3 O-O-O
  - +3.03: Qa5 a6 dxe6 Bxe6 Nc3 b5 Bf4 Nf6 g3 Be7
  - +2.84: Qxb7 Rb8 Qxa7 exd5 g3 Nf6 Bg2 Bb4+ Bd2 Be7
  - +2.05: Qc3 exd5 e4 Qe7 Qe5 dxe4 Qxe7+ Nxe7 Ne5 Be6
- Fascia: 191 partite; vince il Bianco 66.5%, patta 1.6%, vince il Nero 31.9%
- Mosse più giocate: Qxc4 77.0%, Qxb7 12.0%, dxe6 7.3%, e4 2.6%, Nc3 1.0%
- La tua mossa: **Qxc4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna prende il pedone in c4 [[f:1]]. Si mette al sicuro dall'alfiere in f8 [[f:2]].
  - Approfondita: La donna in b4 prende il pedone in c4 [[f:1]]. Con la stessa mossa si toglie dall'attacco dell'alfiere in f8 [[f:2]]. Difende anche il pedone in d5, attaccato dal pedone in e6 [[f:3]]. Controlla le case d4 ed e4 [[f:4]]. L'analisi la mette al primo posto: [[l:P:b4d2]] resta più indietro [[f:5]][[f:6]]. Il Bianco ha un vantaggio decisivo [[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b4c4"} [2] {"kind":"mette-in-salvo","params":{"a":"c4","attaccante":"f8","con":"b","da":"b4","pezzo":"q"},"pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b4c4"} [3] {"kind":"difende","params":{"attaccante":"e6","casa":"d5","chi":"p","con":"q","da":"c4","pezzo":"p","stato":"attaccato"},"pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b4c4"} [4] {"kind":"controlla-centro","params":{"case":"d4 e4","da":"c4","pezzo":"q"},"pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b4c4"} [5] {"pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b4c4"} [6] {"a":"b4c4","b":"b4d2","distacco":"sensibile","pos":"r2qkbnr/pppb1ppp/4p3/3P4/1Qp5/5N2/PP2PPPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r2qkbnr/pppb1ppp/4p3/3P4/2Q5/5N2/PP2PPPP/RNB1KB1R b KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"}

## Posizione 49: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7 6. Qxb4 e6 7. Qxc4

- FEN: `r2qkbnr/pppb1ppp/4p3/3P4/2Q5/5N2/PP2PPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +3.81: b5 Qd4 exd5 e4 a6 exd5 Nf6 Nc3 Bd6 Bg5
  - +3.82: exd5 Qxd5 Nf6 Qb3 Bc5 Nc3 O-O Bg5 h6 Bxf6
  - +3.96: c6 dxe6 Bxe6 Qc2 Nf6 Bd2 Bd6 Nc3 Qe7 g3
  - +4.07: Nf6 dxe6 Bxe6 Qc2 Qd7 e4 Bb4+ Bd2 Bxd2+ Nbxd2
  - +4.09: Ne7 e4 exd5 exd5 Ng6 Nc3 Be7 Be3 O-O Qb3
- Fascia: 146 partite; vince il Bianco 74.0%, patta 1.4%, vince il Nero 24.7%
- Mosse più giocate: exd5 71.2%, b5 9.6%, Nf6 9.6%, a5 3.4%, a6 2.1%
- Avversario: **exd5** (71.2%, 104 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e6 prende il pedone in d5, e il Bianco può riprendere [[f:1]]. Il Bianco ha un vantaggio decisivo [[f:2]].
  - Approfondita: Il Nero prende il pedone in d5 [[f:1]]. Lasciando e6, apre la linea dell'alfiere in d7 [[f:3]]. L'analisi preferisce [[l:P:b7b5]], con una differenza minima [[f:4]][[f:5]]. Il Bianco ha un vantaggio decisivo [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:c4d5]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r2qkbnr/pppb1ppp/4p3/3P4/2Q5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"e6d5"} [2] {"pos":"r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [3] {"kind":"apre","params":{"pezzi":"bd7"},"pos":"r2qkbnr/pppb1ppp/4p3/3P4/2Q5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"r2qkbnr/pppb1ppp/4p3/3P4/2Q5/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"b7b5"} [5] {"a":"b7b5","b":"e6d5","distacco":"minimo","pos":"r2qkbnr/pppb1ppp/4p3/3P4/2Q5/5N2/PP2PPPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c4d5"}

## Posizione 50: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7 6. Qxb4 e6 7. Qxc4 exd5

- FEN: `r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +3.78: Qxd5 Nf6 Qc4 Bd6 g3 O-O Bg2 h6 O-O a5
  - +3.12: Qc2 Nf6 Nc3 Bb4 a3 Ba5 b4 Bb6 e3 O-O
  - +2.96: Qd3 Nf6 g3 Be7 Nc3 c6 Bg2 O-O O-O h6
  - +2.78: Qb3 Nf6 Nc3 c6 g3 Bc5 Bg2 O-O O-O Bb6
  - +2.67: Qd4 Nf6 Nc3 c6 Bg5 Be7 e3 h6 Bxf6 Bxf6
- Fascia: 103 partite; vince il Bianco 77.7%, patta 1.9%, vince il Nero 20.4%
- Mosse più giocate: Qxd5 96.1%, Qd4 1.9%, Qc2 1.0%, Qc3 1.0%
- La tua mossa: **Qxd5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La donna prende il pedone in d5 [[f:1]]. Attacca anche il pedone in b7 [[f:2]].
  - Approfondita: La donna in c4 prende il pedone in d5 [[f:1]]. Dal centro punta il pedone in b7 [[f:2]]. Controlla anche e5 [[f:3]]. L'analisi la sceglie per prima: [[l:P:c4c2]] resta più indietro [[f:4]][[f:5]]. Il Bianco ha un vantaggio decisivo [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]], con il cavallo che attacca la donna [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c4d5"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d5","pezzo":"q"},"pos":"r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c4d5"} [4] {"pos":"r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"c4c2","distacco":"sensibile","pos":"r2qkbnr/pppb1ppp/8/3p4/2Q5/5N2/PP2PPPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [7] {"pos":"r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"g8f6"} [8] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","perche":"vale-di-piu","pezzo":"q"},"pos":"r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 51: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7 6. Qxb4 e6 7. Qxc4 exd5 8. Qxd5

- FEN: `r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +3.78: Nf6 Qc4 Bd6 g3 O-O Bg2 Re8 O-O h6 Nc3
  - +3.87: Bb4+ Bd2 Nf6 Qb3 Bc5 Be3 Bd6 g3 Ng4 Bh3
  - +3.95: Bd6 Qe4+ Ne7 Nc3 O-O g3 Bc6 Qc2 Nd5 Bg2
  - +4.04: Ne7 Qb3 Nc6 Nc3 Bb4 g3 Be6 Qc2 Qf6 Bg2
  - +4.06: c6 Qe4+ Be6 Qc2 Nf6 Bd2 Bd6 g3 O-O Bg2
- Fascia: 99 partite; vince il Bianco 77.8%, patta 2.0%, vince il Nero 20.2%
- Mosse più giocate: Bb4+ 35.4%, Nf6 27.3%, c6 11.1%, Be6 8.1%, Bc6 6.1%
- Avversario: **Bb4+** (35.4%, 35 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere in b4 sviluppa un pezzo e dà scacco [[f:1]][[f:2]]. Il Bianco ha comunque un vantaggio decisivo [[f:3]].
  - Approfondita: L'alfiere di f8 esce in b4 [[f:1]]. La mossa arriva con lo scacco al re bianco [[f:2]]. L'analisi preferisce [[l:P:g8f6]], con una differenza minima [[f:4]][[f:5]]. Il Bianco ha un vantaggio decisivo [[f:3]]. Una possibile continuazione è [[l:Q:c1d2]], con l'alfiere che attacca quello in b4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"scacco","params":{"da":"b4","pezzo":"b"},"pos":"r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"r2qkbnr/pppb1ppp/8/3Q4/8/5N2/PP2PPPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c1d2"} [7] {"kind":"attacca","params":{"casa":"b4","con":"b","da":"d2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1d2"}

## Posizione 52: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7 6. Qxb4 e6 7. Qxc4 exd5 8. Qxd5 Bb4+

- FEN: `r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +7.13: Bd2 Nf6 Qe5+ Be7 Bb4 Be6 Nc3 O-O Bxe7 Qxe7
  - +7.13: Nc3 Nf6 Qe5+ Be7 Bf4 O-O e3 Bb4 Bg5 Re8
  - +6.54: Nbd2 Nf6 Qe5+ Be7 e3 O-O Be2 Re8 O-O Bd6
  - +5.57: Nfd2 Nf6 Qe5+ Be7 e3 O-O Nc3 Bd6 Qd4 Re8
  - -6.73: Qd2 Bxd2+ Nbxd2 Nf6 e3 O-O b3 Qe7 Bb2 Rfd8
- Fascia: 35 partite; vince il Bianco 82.9%, patta 0.0%, vince il Nero 17.1%
- Mosse più giocate: Bd2 68.6%, Nc3 28.6%, Nbd2 2.9%
- La tua mossa: **Bd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere in d2 para lo scacco e attacca l'alfiere in b4 [[f:1]][[f:2]]. Il Bianco ha un vantaggio decisivo [[f:3]].
  - Approfondita: L'alfiere esce in d2 [[f:4]]. Si mette in mezzo e para lo scacco [[f:1]]. E attacca l'alfiere in b4 [[f:2]]. L'analisi la mette al primo posto, con [[l:P:b1c3]] quasi allo stesso livello [[f:5]][[f:6]]. Il Bianco ha un vantaggio decisivo [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"d2","modo":"in-mezzo","pezzo":"b"},"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1d2"} [2] {"kind":"attacca","params":{"casa":"b4","con":"b","da":"d2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1d2"} [3] {"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP1BPPPP/RN2KB1R b KQkq -","scale":"vantaggio-decisivo","side":"w","type":"valutazione"} [4] {"kind":"sviluppa","params":{"a":"d2","da":"c1","pezzo":"b"},"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1d2"} [5] {"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c1d2"} [6] {"a":"c1d2","b":"b1c3","distacco":"minimo","pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP2PPPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP1BPPPP/RN2KB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 53: 1. d4 d5 2. Nf3 Nc6 3. c4 dxc4 4. d5 Nb4 5. Qa4+ Bd7 6. Qxb4 e6 7. Qxc4 exd5 8. Qxd5 Bb4+ 9. Bd2

- FEN: `r2qk1nr/pppb1ppp/8/3Q4/1b6/5N2/PP1BPPPP/RN2KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +3.74: Nf6 Qb3 a5 e3 O-O Be2 Qe7 Qc2 Bc6 a3
  - +4.12: Ne7 Qe5 c5 e3 O-O Bc3 Bxc3+ Nxc3 Bc6 Be2
  - +4.17: Bd6 Qe4+ Qe7 Nc3 Nf6 Qxe7+ Bxe7 e3 O-O Be2
  - +4.19: a5 Ne5 Be6 Qxb7 Ne7 Qb5+ c6 Nxc6 Nxc6 Qxc6+
  - +4.21: Bxd2+ Nbxd2 Nf6 Qc5 Qe7 Qxe7+ Kxe7 e3 Rhd8 h3
- Fascia: 24 partite; vince il Bianco 75.0%, patta 0.0%, vince il Nero 25.0%
- Mosse più giocate: Bxd2+ 37.5%, Nf6 37.5%, c6 8.3%, Bc6 8.3%, Bd6 4.2%
- Fine della linea: dati-insufficienti
