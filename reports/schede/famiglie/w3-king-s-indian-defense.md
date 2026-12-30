# Scheda dei fatti (ridotta: linea principale ed errori utili): King's Indian Defense (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Famiglia non proposta, albero `w3-king-s-indian-defense`
- Mosse da spiegare (segnate DA SPIEGARE): 17
- Metriche: solidità 7 cp, popolarità 5.6%, posizioni da imparare 60, copertura alla mossa 5 22.4%, S 0.10, T 0.25

## Obiettivo e piani

- Linea più giocata dai Maestri: Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 35%, c4d5 19%, e7e5 14%, c7c5 5%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Bg7 90%, Bianco Nf3 42%, Bianco Be2 30%, Nero Nd5 19%, Nero Nc3 16%, Nero Nc6 6%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 b2b4]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7 b2b4]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Fatti: [1] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bq1rk1/ppp1npbp/3p1np1/3Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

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
- La tua mossa: **c4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone bianco in c4 sfida il tuo pedone in d5 [[f:1]]. La tua risposta è [[l:Q:c7c6]], che dà sostegno al centro [[f:2]].
  - Approfondita: Il Bianco attacca il centro dal fianco: il pedone in c4 sfida quello in d5 [[f:1]]. La casa c2 si libera e la donna bianca in d1 ha strada [[f:3]]. Questo è il «Gambetto di Donna» («Queen's Gambit») [[f:4]]. La tua mossa è [[l:Q:c7c6]], e così il pedone in d5 è difeso [[f:2]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"}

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

## Posizione 6: 1. d4 d5 2. c4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 e3
  - +0.20: e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 h6 Bh4
  - +0.26: dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6
  - +0.40: c5 cxd5 Qxd5 Nf3 cxd4 Nc3 Qa5 Nxd4 Nf6 a3
  - +0.42: Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4 a3 Bxc3+ bxc3
- Fascia: 2957787 partite; vince il Bianco 53.2%, patta 4.5%, vince il Nero 42.4%
- Mosse più giocate: dxc4 28.2%, e6 24.4%, c6 18.2%, Nf6 15.9%, Bf5 3.7%
- Avversario: **dxc4** (28.2%, 833520 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero prende il pedone in c4: è il «Gambetto di Donna accettato» («Queen's Gambit Accepted») [[f:1]][[f:2]]. La tua risposta è [[l:Q:g1f3]] [[f:3]][[f:4]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apre anche la strada alla donna in d8 [[f:5]]. La tua mossa è [[l:Q:g1f3]]: il cavallo difende la casa d4 [[f:3]][[f:4]]. Il Nero poteva anche giocare [[l:P:c7c6]], che l'analisi mette appena davanti [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"openingId":"89dfe6450b","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"d5c4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"}

## Posizione 10: 1. d4 d5 2. c4 dxc4

- FEN: `rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf3 e6 e3 Nf6 Bxc4 c5 O-O cxd4 exd4 Be7
  - +0.27: e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6 fxe6
  - +0.14: e3 e5 Bxc4 exd4 exd4 Bd6 Nf3 Nf6 O-O O-O
  - +0.07: Nc3 Nf6 e3 e5 Bxc4 exd4 exd4 Bd6 Nf3 O-O
  - 0.00: Qa4+ Nd7 Nf3 a6 Nc3 Rb8 Qxc4 b5 Qd3 Bb7
- Fascia: 833089 partite; vince il Bianco 56.0%, patta 4.2%, vince il Nero 39.9%
- Mosse più giocate: e4 34.1%, Nc3 28.0%, e3 25.9%, Nf3 7.5%, Qa4+ 2.4%
- La tua mossa: **Nf3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. Il pedone in c4 resta lì: prima metti in gioco un pezzo [[f:2]].
  - Approfondita: Niente fretta di recuperare: prima il cavallo, che protegge il pedone in d4 [[f:1]][[f:2]]. Da f3 controlla anche la casa e5 [[f:3]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:4]]. L'alternativa [[l:P:e2e4]] per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il Nero può rispondere con [[l:Q:a7a6]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"5e294e0adb","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e2e4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 22: 1. d4 d5 2. c4 dxc4 3. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: a6 e3 c5 Bxc4 Nf6 O-O e6 Nbd2 Nbd7 a4
  - +0.22: e6 e3 Nf6 Bxc4 a6 O-O c5 dxc5 Bxc5 Qxd8+
  - +0.25: Nf6 e3 c5 Bxc4 a6 O-O e6 Nbd2 Nbd7 e4
- Fascia: 62426 partite; vince il Bianco 58.1%, patta 4.1%, vince il Nero 37.9%
- Mosse più giocate: Nf6 24.9%, e6 16.2%, Bg4 12.0%, Nc6 10.3%, b5 10.0%
- Avversario: **Nf6** (24.9%, 15535 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo nero esce in f6 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:e2e3]] [[f:3]].
  - Approfondita: Il Nero mette in gioco un cavallo puntato sul centro [[f:1]][[f:2]]. La tua mossa nel repertorio è [[l:Q:e2e3]] [[f:3]]. La casa e2 si libera e l'alfiere in f1 ha strada [[f:6]]. Per l'analisi il Nero aveva anche [[l:P:a7a6]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **Bg4** (12.0%, 7515 partite, errore-utile: vantaggio) — DA SPIEGARE
  - Base (mossa): L'alfiere nero in g4 si fa vedere, ma [[l:P:c8g4]] è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]], che attacca insieme l'alfiere e il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: L'alfiere in g4 sembra attivo, ma è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]]: un doppio attacco, contro l'alfiere in g4 e contro il pedone in c4, entrambi senza difensori [[f:2]][[f:3]]. Dopo la tua mossa il Bianco ha un leggero vantaggio [[f:4]]. Per il Bianco [[l:Q:f3e5]] sta davanti anche a [[l:Q:e2e3]], di poco [[f:5]]. Dopo la tua mossa, una possibile continuazione è [[l:rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -:g4d7]], con l'alfiere che scappa dal cavallo [[f:6]][[f:7]].
  - Fatti: [1] {"minCp":76,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [3] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [7] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 34: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.28: e3 a6 Bxc4 c5 O-O e6 dxc5 Qxd1 Rxd1 Bxc5
  - +0.12: Qa4+ Nc6 Qxc4 e5 Nxe5 Nxe5 dxe5 Ng4 Nc3 c6
  - 0.00: Nc3 a6 e4 b5 e5 Nd5 a4 e6 axb5 Bb4
- Fascia: 35917 partite; vince il Bianco 57.2%, patta 4.1%, vince il Nero 38.7%
- Mosse più giocate: Nc3 39.2%, e3 32.8%, g3 11.6%, Qa4+ 6.1%, Bg5 3.5%
- La tua mossa: **e3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Lasciando e2, il pedone libera la strada al tuo alfiere in f1 [[f:1]]. Un passo piccolo, con un effetto concreto.
  - Approfondita: Un passo piccolo con un effetto preciso: la casa e2 si libera e l'alfiere in f1 ha la strada aperta [[f:1]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:2]]. L'alternativa [[l:P:d1a4]] resta poco indietro [[f:3]][[f:4]]. Per il Nero una possibile continuazione è [[l:Q:a7a6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"cc64be9b9a","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1a4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 36: 1. d4 d5 2. c4 dxc4 3. Nf3 Bg4

- FEN: `rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.96: Ne5 Bd7 Nc3 e6 e4 b5 Qh5 g6 Qf3 Nf6
  - +0.50: e3 e6 Bxc4 Nf6 Nc3 c5 Qa4+ Nbd7 Ne5 cxd4
  - +0.44: Nc3 Bxf3 gxf3 Nd7 e4 Nb6 Be3 e6 Qc2 c6
- Fascia: 8774 partite; vince il Bianco 56.5%, patta 4.1%, vince il Nero 39.4%
- Mosse più giocate: e3 32.3%, Ne5 21.5%, Nc3 12.6%, e4 12.5%, g3 7.6%
- La tua mossa: **Ne5** (regola: punizione) (contesto)
  - Base (mossa): Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:f3e5]] compare nel 10,3% delle partite tra giocatori da 1000 a 1399 [[f:6]]. Aspettati soprattutto [[l:Q:g4e6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 45,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4d7]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":10.31417941298057,"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":2,"percent":45.85858585858586,"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4e6"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [9] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 57: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: a6 Bxc4 e6 O-O c5 Re1 Nc6 Nc3 Be7 dxc5
  - +0.20: e6 Bxc4 c5 O-O a6 Re1 Nc6 Nc3 b5 Bd3
  - +0.23: c5 Bxc4 e6 O-O a6 Re1 Nc6 Nc3 Be7 dxc5
- Fascia: 13435 partite; vince il Bianco 59.2%, patta 4.2%, vince il Nero 36.6%
- Mosse più giocate: e6 21.9%, Bg4 18.7%, b5 17.9%, Nc6 14.4%, Be6 7.1%
- Avversario: **e6** (21.9%, 2945 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone nero in e6 controlla la casa d5 e, lasciando e7, apre la strada all'alfiere in f8 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:b1c3]] [[f:3]][[f:4]].
  - Approfondita: Il Nero rinforza il controllo su d5 [[f:1]]. La casa e7 si libera e fa spazio al suo alfiere in f8 [[f:2]]. Nel repertorio la tua mossa è [[l:Q:b1c3]], un cavallo che guarda d5 ed e4 [[f:3]][[f:4]]. La posizione si chiama «Queen's Gambit Accepted: Normal Variation, Traditional System» [[f:5]]. L'analisi avrebbe messo un filo più su [[l:P:a7a6]]: differenza minima [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"openingId":"7100ed70db","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [7] {"a":"a7a6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 80: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: Bxc4 c5 O-O a6 b3 Nbd7 Bb2 Be7 dxc5 Bxc5
  - +0.10: Nc3 a6 a4 c5 Bxc4 cxd4 exd4 Be7 O-O Nc6
  - +0.03: h3 b5 a4 c6 axb5 cxb5 b3 a5 bxc4 bxc4
- Fascia: 8716 partite; vince il Bianco 54.7%, patta 5.0%, vince il Nero 40.3%
- Mosse più giocate: Bxc4 91.4%, Nc3 5.9%, a3 0.7%, Qa4+ 0.7%, Ne5 0.4%
- La tua mossa: **Bxc4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere riprende in c4 e il materiale torna uguale [[f:1]]. L'arrocco corto del Bianco è più vicino [[f:2]].
  - Approfondita: L'alfiere di f1 prende il pedone in c4, e il materiale torna uguale [[f:1]]. Con la stessa mossa si sviluppa [[f:3]]. Da c4 controlla la casa d5 [[f:4]]. Tra il re e la torre non restano pezzi, quindi l'arrocco corto si avvicina [[f:2]]. L'analisi la mette al primo posto, con [[l:P:b1c3]] quasi allo stesso livello [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]]. Una possibile continuazione per il Nero è [[l:Q:c7c5]], che sfida il pedone in d4 [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 93: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: c5 O-O a6 b3 Nbd7 Bb2 Be7 a4 O-O a5
  - +0.17: a6 O-O c5 b3 Nbd7 Bb2 Be7 a4 O-O a5
  - +0.22: Be7 O-O a6 Bd3 Nbd7 e4 b5 Nc3 Bb7 e5
  - +0.31: Bb4+ Bd2 Bxd2+ Nbxd2 O-O Qc2 b6 O-O Bb7 Rad1
  - +0.43: Nbd7 O-O c5 Qe2 a6 a4 Qc7 e4 cxd4 e5
- Fascia: 23491 partite; vince il Bianco 55.0%, patta 5.1%, vince il Nero 39.9%
- Mosse più giocate: Bb4+ 26.8%, Nc6 17.3%, Be7 15.4%, Bd6 11.1%, c5 6.6%
- Avversario: **Bb4+** (26.8%, 6307 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere in b4 si sviluppa e dà scacco [[f:1]][[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4 con scacco [[f:1]][[f:2]]. L'arrocco corto si avvicina, perché tra re e torre non restano pezzi [[f:4]]. L'analisi preferisce [[l:P:c7c5]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:c1d2]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"scacco","params":{"da":"b4","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8b4"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"f8b4","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c1d2"}

## Posizione 106: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 Bb4+

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.42: Bd2 Bxd2+ Nbxd2 O-O Qc2 b6 O-O Bb7 Rad1 h6
  - +0.37: Nc3 O-O O-O b6 Qe2 Bb7 Rd1 Nbd7 a3 Bxc3
  - +0.36: Nbd2 O-O a3 Be7 e4 Nfd7 Qe2 c5 dxc5 Nxc5
- Fascia: 6309 partite; vince il Bianco 58.5%, patta 4.9%, vince il Nero 36.6%
- Mosse più giocate: Bd2 53.0%, Nc3 40.7%, Nbd2 6.2%, Qd2 0.1%, Ke2 0.0%
- La tua mossa: **Bd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere in d2 para lo scacco e attacca l'alfiere in b4 [[f:1]][[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco risponde con l'alfiere in d2 [[f:4]]. Si mette in mezzo allo scacco [[f:1]]. Intanto attacca l'alfiere in b4 [[f:2]]. L'analisi la sceglie per prima, con [[l:P:b1c3]] quasi allo stesso livello [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:3]]. Una possibile continuazione per il Nero è [[l:Q:b4d2]] [[f:7]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"d2","modo":"in-mezzo","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c1d2"} [2] {"kind":"attacca","params":{"casa":"b4","con":"b","da":"d2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c1d2"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP1B1PPP/RN1QK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"kind":"sviluppa","params":{"a":"d2","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c1d2"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c1d2"} [6] {"a":"c1d2","b":"b1c3","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP1B1PPP/RN1QK2R b KQkq -","type":"migliore","uci":"b4d2"}

## Posizione 111: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 Bb4+ 6. Bd2

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP1B1PPP/RN1QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.42: Bxd2+ Nbxd2 O-O O-O b6 Qc2 Bb7 Rad1 h6 Rfe1
  - +0.57: Be7 Qe2 O-O Nc3 c5 dxc5 Nc6 O-O Bxc5 Rad1
  - +0.61: a5 O-O b6 Ne5 O-O Qf3 Nd5 a3 Bxd2 Nxd2
- Fascia: 3343 partite; vince il Bianco 57.8%, patta 5.7%, vince il Nero 36.5%
- Mosse più giocate: Bxd2+ 78.4%, Nc6 7.5%, Bd6 4.2%, a5 2.5%, Qd6 2.5%
- Avversario: **Bxd2+** (78.4%, 2620 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere prende l'alfiere in d2 con scacco, e il Bianco può riprendere [[f:1]][[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere in b4 prende l'alfiere in d2, e il Bianco può riprendere [[f:1]]. La mossa dà anche scacco [[f:2]]. L'analisi la mette al primo posto, con [[l:P:b4e7]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:3]]. Una possibile continuazione per il Bianco è [[l:Q:b1d2]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d2","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP1B1PPP/RN1QK2R b KQkq -","type":"effetto","uci":"b4d2"} [2] {"kind":"scacco","params":{"da":"d2","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP1B1PPP/RN1QK2R b KQkq -","type":"effetto","uci":"b4d2"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP1B1PPP/RN1QK2R b KQkq -","type":"migliore","uci":"b4d2"} [5] {"a":"b4d2","b":"b4e7","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/4PN2/PP1B1PPP/RN1QK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","type":"migliore","uci":"b1d2"}

## Posizione 116: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 Bb4+ 6. Bd2 Bxd2+

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.59: Nbxd2 O-O O-O b6 Re1 Bb7 Rc1 h6 a3 c5
  - +0.30: Qxd2 b6 Nc3 Bb7 Qe2 a6 e4 b5 Bd3 Nbd7
  - +0.16: Nfxd2 Nbd7 O-O O-O Nc3 c5 dxc5 Nxc5 b4 Ncd7
  - -0.18: Kxd2 O-O Ke2 b6 Re1 Bb7 Kf1 Qe7 Nc3 c5
  - -3.97: Ke2 Bb4 a3 Bd6 Nbd2 Nc6 g4 e5 dxe5 Nxe5
- Fascia: 2620 partite; vince il Bianco 57.4%, patta 6.0%, vince il Nero 36.6%
- Mosse più giocate: Nbxd2 79.8%, Qxd2 19.5%, Nfxd2 0.6%
- La tua mossa: **Nbxd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo riprende in d2: para lo scacco e il materiale torna uguale [[f:1]][[f:2]]. Difende anche l'alfiere in c4 [[f:3]].
  - Approfondita: Il cavallo di b1 prende l'alfiere in d2, e il materiale torna uguale [[f:1]]. Così lo scacco è parato [[f:2]]. Il cavallo si sviluppa e copre l'alfiere in c4 [[f:4]][[f:3]]. Controlla pure la casa e4 [[f:5]]. L'analisi la mette al primo posto, con [[l:P:d1d2]] poco indietro [[f:6]][[f:7]]. Il Bianco ha un leggero vantaggio [[f:8]]. Una possibile continuazione per il Nero è [[l:Q:b7b6]], che apre la linea all'alfiere in c8 lasciando b7 [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d2","conto":"uguale","pezzo":"n","preso":"b","riprende":"no"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"para-scacco","params":{"a":"d2","modo":"prende","pezzo":"n"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"n","da":"d2","pezzo":"b","stato":"scoperto"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","type":"effetto","uci":"b1d2"} [4] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","type":"effetto","uci":"b1d2"} [5] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","type":"effetto","uci":"b1d2"} [6] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","type":"migliore","uci":"b1d2"} [7] {"a":"b1d2","b":"d1d2","distacco":"piccolo","pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1b1PPP/RN1QK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [9] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R b KQkq -","type":"migliore","uci":"b7b6"} [10] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R b KQkq -","type":"effetto","uci":"b7b6"}

## Posizione 117: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 Bb4+ 6. Bd2 Bxd2+ 7. Nbxd2

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.49: b6 O-O O-O Rc1 Bb7 Re1 h6 h3 c5 dxc5
  - +0.51: O-O Rc1 b6 O-O Bb7 Re1 h6 h3 a5 a3
  - +0.59: Nbd7 O-O O-O Rc1 b6 e4 Bb7 Re1 h6 e5
  - +0.60: a5 Rc1 O-O O-O b6 Bb5 Bb7 Ne5 Qd5 Qf3
  - +0.64: Qe7 Rc1 O-O O-O b6 Ne5 Bb7 Be2 c5 dxc5
- Fascia: 3238 partite; vince il Bianco 58.1%, patta 5.1%, vince il Nero 36.8%
- Mosse più giocate: O-O 73.0%, Nc6 12.9%, h6 2.5%, a6 2.4%, Bd7 2.4%
- Avversario: **O-O** (73.0%, 2364 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero arrocca corto: re in g8 e torre in f8 [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Re in g8 e torre in f8: il Nero arrocca [[f:1]]. L'analisi preferisce [[l:P:b7b6]], con una differenza minima [[f:3]][[f:4]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:a1c1]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R b KQkq -","type":"migliore","uci":"b7b6"} [4] {"a":"b7b6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R w KQ -","type":"migliore","uci":"a1c1"}

## Posizione 118: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 Bb4+ 6. Bd2 Bxd2+ 7. Nbxd2 O-O

- FEN: `rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R w KQ -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.47: Rc1 b6 O-O Bb7 Re1 h6 h3 a5 Bb5 c6
  - +0.46: O-O b6 Re1 Bb7 Rc1 h6 h3 a5 Bb5 c6
  - +0.39: a3 b6 O-O Bb7 Re1 c5 dxc5 bxc5 Rc1 h6
- Fascia: 2392 partite; vince il Bianco 56.9%, patta 5.4%, vince il Nero 37.6%
- Mosse più giocate: O-O 82.1%, Qc2 4.4%, Qb3 1.8%, Ne5 1.8%, e4 1.6%
- La tua mossa: **Rc1** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La torre in c1 sta sulla colonna c, che è semiaperta [[f:1]]. Il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La torre in c1 lavora sulla colonna c, che è semiaperta [[f:1]]. Il prezzo è la rinuncia all'arrocco lungo [[f:3]]. L'analisi la mette al primo posto, con [[l:P:e1g1]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:b7b6]] [[f:6]]. Lasciando b7, quella mossa apre la linea dell'alfiere in c8 [[f:7]].
  - Fatti: [1] {"kind":"colonna","params":{"casa":"c1","colonna":"c","tipo":"semiaperta"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R w KQ -","type":"effetto","uci":"a1c1"} [2] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/2RQK2R b K -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R w KQ -","type":"effetto","uci":"a1c1"} [4] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R w KQ -","type":"migliore","uci":"a1c1"} [5] {"a":"a1c1","b":"e1g1","distacco":"minimo","pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/R2QK2R w KQ -","secondo":true,"type":"confronto"} [6] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/2RQK2R b K -","type":"migliore","uci":"b7b6"} [7] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/2RQK2R b K -","type":"effetto","uci":"b7b6"}

## Posizione 119: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 Bb4+ 6. Bd2 Bxd2+ 7. Nbxd2 O-O 8. Rc1

- FEN: `rnbq1rk1/ppp2ppp/4pn2/8/2BP4/4PN2/PP1N1PPP/2RQK2R b K -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.52: b6 O-O Bb7 Re1 a5 Bb5 c6 Ba4 Na6 Ne5
  - +0.58: Nbd7 O-O b6 Re1 Bb7 e4 Rc8 e5 Nd5 Ne4
  - +0.63: Qe7 O-O b6 Ne5 Bb7 Be2 Rc8 Bf3 Bd5 Qa4
  - +0.64: a5 O-O b6 Qa4 Bb7 Rfd1 Nc6 Bb5 Na7 Bf1
  - +0.77: Bd7 Bd3 a6 Qb3 Bb5 Bxb5 axb5 Qxb5 Rxa2 Qxb7
- Fascia: 45 partite; vince il Bianco 57.8%, patta 4.4%, vince il Nero 37.8%
- Mosse più giocate: Nc6 40.0%, c6 24.4%, b6 13.3%, a6 6.7%, Nbd7 6.7%
- Fine della linea: dati-insufficienti
