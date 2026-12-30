# Scheda dei fatti: Queen's Gambit (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w3-queen-s-gambit` (classica-tattica), albero `w3-queen-s-gambit`
- Metriche: solidità -3 cp, popolarità 7.9%, posizioni da imparare 62, copertura alla mossa 5 23.1%, S 0.10, T 0.23
- Pro: Più occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 23%, contro una del 13% per «Partita Scozzese» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23177150901578966} [2] {"metric":"T","treeId":"w3-scotch-game","type":"metrica","value":0.133310620811095}
- Contro: Meno prevedibile: solo il 23% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 38% di «Partita Scozzese» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23069230990267325} [2] {"metric":"coverage5","treeId":"w3-scotch-game","type":"metrica","value":0.37662813975419634}

## Obiettivo e piani

- Linea più giocata dai Maestri: c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bh4 dxc4 e4 g5 Bg3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d5c4 12%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 57%, Bianco Nc3 54%, Bianco Nf3 52%
- Struttura alla fine della linea: {"centralPawns":3,"doubled":["c4","c6"],"halfOpenFiles":["b:d","w:c"],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:c7c6 g1f3 g8f6 b1c3 e7e6 c1g5 h7h6 g5h4 d5c4 e2e4 g7g5 h4g3]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:c7c6 g1f3 g8f6 b1c3 e7e6 c1g5 h7h6 g5h4 d5c4 e2e4 g7g5 h4g3]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbqkb1r/pp3p2/2p1pn1p/6p1/2pPP3/2N2NB1/PP3PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l3`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:22:19.131Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 73748576 partite; vince il Bianco 49.5%, patta 4.3%, vince il Nero 46.2%
- Mosse più giocate: e4 65.5%, d4 23.9%, c4 2.6%, Nf3 2.4%, e3 1.2%
- La tua mossa: **d4** (regola: identita)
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
- Avversario: **d5** (50.8%, 8935564 partite, solida)
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **Nf6** (15.8%, 2774762 partite, solida)
  - Base (mossa): Il Nero sviluppa subito il cavallo: da f6 sorveglia le case d5 ed e4, al centro [[f:1]][[f:2]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]].
  - Approfondita: Il cavallo esce in f6 e controlla d5 ed e4, due delle quattro case centrali [[f:1]][[f:2]]. Il Bianco può rispondere con [[l:Q:c1f4]], che sviluppa l'alfiere [[f:4]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:d7d5]]: un bel pedone al centro [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"057e31846b","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [5] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **e6** (8.7%, 1524282 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Horwitz Defense» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:g8f6]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:e7e6]] si vede nell'8,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:e2e4]], compare nel 24,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"e76ea5f874","pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":8.193213892679045,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":2,"percent":24.73232896011634,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"}
- Avversario: **e5** (6.9%, 1210232 partite, errore-utile: vantaggio)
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
- La tua mossa: **c4** (regola: identita)
  - Base (mossa): Il pedone bianco in c4 sfida il tuo pedone in d5 [[f:1]]. La tua risposta è [[l:Q:c7c6]], che dà sostegno al centro [[f:2]].
  - Approfondita: Il Bianco attacca il centro dal fianco: il pedone in c4 sfida quello in d5 [[f:1]]. La casa c2 si libera e la donna bianca in d1 ha strada [[f:3]]. Questo è il «Gambetto di Donna» («Queen's Gambit») [[f:4]]. La tua mossa è [[l:Q:c7c6]], e così il pedone in d5 è difeso [[f:2]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"}

## Posizione 3: 1. d4 Nf6

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.15: Nf3 e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6
  - +0.12: c4 e6 g3 Bb4+ Nd2 d5 Bg2 O-O Nf3 a5
  - +0.11: Bf4 e6 Nf3 c5 e3 d5 Nbd2 Qb6 Rb1 Bd6
- Fascia: 2771195 partite; vince il Bianco 48.0%, patta 4.5%, vince il Nero 47.5%
- Mosse più giocate: c4 32.4%, Bf4 21.6%, Nf3 15.7%, Nc3 12.9%, e3 7.0%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 16,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"38b3fb75bc","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.56473812659319,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 4: 1. d4 e6

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: e4 d5 Nc3 dxe4 Nxe4 Nd7 Be3 Ngf6 Nxf6+ Nxf6
  - +0.39: Nc3 Nf6 e4 d5 e5 Nfd7 f4 c5 Nf3 Nc6
  - +0.20: c4 Nf6 Nf3 d5 Nc3 Bb4 Bg5 h6 Bxf6 Qxf6
  - +0.13: g3 d5 c4 Bb4+ Bd2 Be7 Nf3 Nf6 Bg2 O-O
  - +0.11: Nf3 d5 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O
- Fascia: 1522341 partite; vince il Bianco 50.6%, patta 4.3%, vince il Nero 45.0%
- Mosse più giocate: c4 26.7%, Bf4 21.2%, e4 20.5%, Nf3 13.9%, e3 6.7%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «French Defense: Normal Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e4]] compare nel 24,7% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:d7d5]], compare nel 57,4% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"openingId":"1575bb65c1","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":24.73232896011634,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"level":2,"percent":57.411016434409866,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 5: 1. d4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +1.13: dxe5 Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O
  - +0.19: e3 exd4 exd4 d5 Nf3 Nc6 Be2 Be7 O-O Nf6
  - +0.15: Nc3 exd4 Qxd4 Nc6 Qe3+ Nge7 Nd5 d6 Nf3 Ne5
- Fascia: 1207698 partite; vince il Bianco 49.0%, patta 3.7%, vince il Nero 47.3%
- Mosse più giocate: dxe5 67.9%, d5 11.6%, e3 4.7%, c3 4.0%, c4 3.3%
- La tua mossa: **dxe5** (regola: punizione)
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
- Avversario: **dxc4** (28.2%, 833520 partite, solida)
  - Base (mossa): Il Nero prende il pedone in c4: è il «Gambetto di Donna accettato» («Queen's Gambit Accepted») [[f:1]][[f:2]]. La tua risposta è [[l:Q:g1f3]] [[f:3]][[f:4]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apre anche la strada alla donna in d8 [[f:5]]. La tua mossa è [[l:Q:g1f3]]: il cavallo difende la casa d4 [[f:3]][[f:4]]. Il Nero poteva anche giocare [[l:P:c7c6]], che l'analisi mette appena davanti [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"openingId":"89dfe6450b","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"d5c4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"}
- Avversario: **e6** (24.4%, 720311 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del pedone in c4, riceve la difesa del pedone in e6 [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del pedone in c4, riceve la difesa del pedone in e6 [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:e7e6]] si gioca nel 13,4% dei casi [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 34,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"441f3ed873","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":13.371163141940148,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":1,"percent":34.754978742447975,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **c6** (18.2%, 539288 partite, solida)
  - Base (mossa): Il pedone in c6 difende il tuo pedone in d5, attaccato dal pedone in c4 [[f:1]]. È la porta della «Difesa Slava» («Slav Defense») [[f:2]].
  - Approfondita: Sostegno prima di tutto: il pedone in d5 era attaccato, e il pedone in c6 lo difende [[f:1]]. La casa c7 si libera e si apre la strada alla donna in d8 [[f:3]]. La posizione si chiama «Difesa Slava» [[f:2]]. Il Bianco può rispondere con [[l:Q:b1c3]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"9a02478e7c","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **Nf6** (15.9%, 469892 partite, solida)
  - Base (mossa): Il cavallo in f6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il cavallo in f6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Marshall Defense» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi preferisce [[l:P:c7c6]], e questa mossa resta poco indietro [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:g8f6]] si vede nel 15,4% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 34,9% delle partite [[f:9]]. L'analisi risponde con [[l:Q:c4d5]] [[f:10]], che prende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"ab1371c6d4","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [8] {"level":1,"percent":15.400507959576961,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":1,"percent":34.85295614124351,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 7: 1. d4 Nf6 2. Nf3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.11: d5 c4 e6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.20: e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.22: g6 c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3
  - +0.23: c6 c4 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.23: b6 g3 e6 c4 Ba6 b3 d5 Bg2 Nbd7 O-O
- Fascia: 496059 partite; vince il Bianco 47.7%, patta 4.8%, vince il Nero 47.5%
- Mosse più giocate: g6 33.5%, d5 29.5%, e6 19.7%, d6 7.6%, c5 3.5%
- Avversario: **g6** (33.5%, 166005 partite, solida)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 33,1% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 23,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"d6a7b54507","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **d5** (29.5%, 146165 partite, solida)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d7d5]] si gioca nel 30,9% dei casi [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nel 27,8% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:10]], che sfida il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"ac94cbc806","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":30.902102317327053,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":27.79561447419145,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [11] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **e6** (19.7%, 97740 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d7d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 19,7% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 28,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.703301421806678,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":28.533871050079124,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **d6** (7.6%, 37902 partite, solida)
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Il pedone in d6 controlla la casa e5: se il cavallo in f3 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Indian Defense: Wade-Tartakower Defense» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. La prima scelta dell'analisi è [[l:P:d7d5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 7,6% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 25,3% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"openingId":"6b797387dd","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":7.640623393588262,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [9] {"level":3,"percent":25.258663987945756,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 8: 1. d4 e6 2. e4

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3
  - +0.46: a6 Bd3 d5 Nc3 c5 dxc5 Bxc5 exd5 exd5 Nxd5
  - +0.53: c5 d5 Nf6 Nc3 d6 dxe6 Bxe6 Nge2 Be7 Nf4
  - +0.53: Be7 e5 d5 Nf3 c5 c3 Bd7 Bd3 Nc6 O-O
  - +0.57: h6 Nc3 d5 Bd3 c5 exd5 exd5 dxc5 Bxc5 Bb5+
- Fascia: 2295727 partite; vince il Bianco 48.4%, patta 4.4%, vince il Nero 47.2%
- Mosse più giocate: d5 67.3%, c5 6.8%, d6 5.6%, c6 4.8%, b6 4.6%
- Avversario: **d5** (67.3%, 1544532 partite, solida)
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Lasciando d7, si apre la linea della donna in d8 [[f:2]].
  - Approfondita: Il pedone nero in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera e la donna ha la linea aperta [[f:2]]. Il pedone controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 9: 1. d4 e5 2. dxe5

- FEN: `rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +1.07: Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O Qd2
  - +1.21: h6 Nf3 Nc6 e4 Nge7 Bf4 Ng6 Bg3 Bb4+ c3
  - +1.24: d6 Nf3 Nc6 Bg5 f6 exf6 Nxf6 Nc3 Be7 e3
  - +1.27: a6 Nf3 Nc6 Nc3 Bb4 Qd3 d5 exd6 Bxd6 Bg5
  - +1.38: f6 e4 Nc6 Nf3 fxe5 Bc4 Nf6 Ng5 d5 Bxd5
- Fascia: 817812 partite; vince il Bianco 49.8%, patta 3.7%, vince il Nero 46.5%
- Mosse più giocate: Nc6 42.6%, d6 28.3%, Bc5 15.1%, f6 6.9%, Qe7 3.8%
- Avversario: **Nc6** (42.6%, 348103 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in c6 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Con questa mossa il cavallo in c6 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 40,3% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 66,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"h7h6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.25639317426932,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":66.44941427050053,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **d6** (28.3%, 231320 partite, solida)
  - Base (mossa): Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Englund Gambit: Hartlaub-Charlick Gambit» [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. La prima scelta dell'analisi è [[l:P:b8c6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d7d6]] si gioca nel 28,3% dei casi [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:e5d6]]: la trovi nel 69,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1f3]] [[f:9]], che difende il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"3122bfd103","pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":28.285229368118834,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":69.15631595336124,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e5d6"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [10] {"kind":"difende","params":{"attaccante":"d6","casa":"e5","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}
- Avversario: **Bc5** (15.1%, 123650 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:f8c5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:b1c3]] [[f:2]], che porta in gioco il cavallo [[f:3]] e controlla le case d5 ed e4 al centro [[f:4]]. Dopo [[l:P:f8c5]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:f8c5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:b1c3]] [[f:2]], che porta in gioco il cavallo [[f:3]] e controlla le case d5 ed e4 al centro [[f:4]]. Dopo [[l:P:f8c5]] il vantaggio del Bianco è chiaro [[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:f8c5]] si vede nel 15,1% delle partite [[f:6]].
  - Fatti: [1] {"minCp":73,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"f8c5"} [2] {"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":3,"percent":15.11961184233051,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"f8c5"}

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
- La tua mossa: **Nf3** (regola: identita)
  - Base (mossa): Il tuo cavallo esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. Il pedone in c4 resta lì: prima metti in gioco un pezzo [[f:2]].
  - Approfondita: Niente fretta di recuperare: prima il cavallo, che protegge il pedone in d4 [[f:1]][[f:2]]. Da f3 controlla anche la casa e5 [[f:3]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:4]]. L'alternativa [[l:P:e2e4]] per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il Nero può rispondere con [[l:Q:a7a6]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"5e294e0adb","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e2e4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 11: 1. d4 d5 2. c4 e6

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.27: Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 O-O
  - +0.14: Nf3 Nf6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 O-O
  - +0.10: cxd5 exd5 Bf4 Bf5 Nc3 Nf6 e3 c6 Rc1 Bd6
  - +0.06: g3 dxc4 Nf3 c5 Bg2 Nc6 Qa4 cxd4 Nxd4 Qxd4
  - +0.04: e3 Nf6 Nf3 Be7 b3 O-O Nc3 c5 dxc5 Bxc5
- Fascia: 889098 partite; vince il Bianco 51.4%, patta 4.8%, vince il Nero 43.8%
- Mosse più giocate: Nc3 51.4%, Nf3 16.9%, cxd5 10.9%, e3 8.2%, a3 5.3%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Queen's Knight Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Queen's Knight Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:g8f6]], compare nel 30,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"d218586d30","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":34.754978742447975,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":30.781570841889117,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 12: 1. d4 d5 2. c4 c6

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.21: Nc3 Nf6 Nf3 e6 Bg5 h6 Bh4 Be7 e3 O-O
  - +0.20: Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 Nbd7
  - +0.18: cxd5 cxd5 Bf4 Nf6 e3 Nc6 Bb5 e6 Nc3 Bd6
  - +0.11: e3 Bf5 Nf3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O Be7
  - +0.08: g3 g6 Bg2 Nf6 Nf3 Bg7 b3 dxc4 bxc4 O-O
- Fascia: 681852 partite; vince il Bianco 50.9%, patta 4.8%, vince il Nero 44.3%
- Mosse più giocate: Nc3 50.6%, Nf3 16.8%, cxd5 12.9%, e3 10.0%, c5 3.7%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo bianco esce in c3 e da lì controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:d5c4]] [[f:3]].
  - Approfondita: Un cavallo in campo che guarda il centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d5c4]]: il pedone lascia il centro e prende quello in c4 [[f:3]]. Così il pedone bianco in c4 sparisce e al suo posto c'è il tuo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], quasi allo stesso livello [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 13: 1. d4 d5 2. c4 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.52: cxd5 g6 Nf3 Bg7 Qa4+ c6 dxc6 Nxc6 Nc3 O-O
  - +0.23: Nf3 e6 Nc3 Nbd7 Bg5 h6 Bh4 Be7 cxd5 Nxd5
  - +0.12: Nc3 dxc4 Nf3 a6 e4 b5 e5 Nd5 a4 e6
- Fascia: 597901 partite; vince il Bianco 54.0%, patta 4.3%, vince il Nero 41.7%
- Mosse più giocate: Nc3 46.0%, cxd5 24.9%, Nf3 11.3%, e3 8.2%, Bg5 3.3%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1f3]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:c4d5]] si gioca nel 19,3% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:f6d5]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 79,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:7]], che attacca il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":19.324310572911365,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [6] {"level":1,"percent":79.42105263157895,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [8] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 14: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 169705 partite; vince il Bianco 46.4%, patta 4.8%, vince il Nero 48.8%
- Mosse più giocate: e3 23.3%, Bf4 20.2%, c4 14.9%, Nc3 13.2%, g3 8.5%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 23,5% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nell'89,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 15: 1. d4 Nf6 2. Nf3 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: c4 e6 Nc3 Be7 Bf4 O-O e3 Nbd7 Be2 dxc4
  - +0.04: e3 c5 Be2 Nc6 O-O cxd4 exd4 Bg4 h3 Bh5
  - +0.01: g3 Bf5 c4 e6 Nc3 h6 Bf4 Nbd7 cxd5 Nxd5
  - 0.00: a3 e6 e3 Be7 Be2 b6 b3 Bb7 Bb2 O-O
  - 0.00: c3 e6 Bf4 Bd6 Bg3 b6 e3 O-O Nbd2 c5
- Fascia: 575978 partite; vince il Bianco 49.2%, patta 5.0%, vince il Nero 45.8%
- Mosse più giocate: e3 30.7%, Bf4 22.4%, c4 12.5%, Nc3 10.0%, g3 7.8%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. In c4 il pedone è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:c2c4]] si vede nel 7,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d5c4]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 24,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":7.53053815039212,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":24.907829104315766,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 16: 1. d4 Nf6 2. Nf3 e6

- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.14: c4 d5 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5
  - +0.11: g3 c5 Bg2 cxd4 O-O d5 Nxd4 e5 Nb3 Be6
  - +0.06: Bf4 d5 e3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O
  - +0.05: e3 d5 Bd3 c5 b3 Be7 O-O O-O Bb2 b6
  - 0.00: b3 c5 e3 b6 Nbd2 cxd4 exd4 Bb7 Bb2 g6
- Fascia: 117534 partite; vince il Bianco 48.6%, patta 4.8%, vince il Nero 46.6%
- Mosse più giocate: e3 28.5%, Bf4 19.9%, c4 13.7%, Bg5 11.1%, Nc3 8.9%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Questa mossa porta alla posizione chiamata «Indian Defense: Anti-Nimzo-Indian» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:c2c4]] si vede nel 13,7% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:d7d5]], che compare nel 41,3% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"b67ea83044","pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [7] {"a":"c2c4","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":13.690506576820324,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [9] {"level":3,"percent":41.29048119869422,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"}

## Posizione 17: 1. d4 Nf6 2. Nf3 d6

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.43: c4 g6 Nc3 Bg7 e4 O-O Be2 e5 O-O Na6
  - +0.35: g3 g6 Bg2 Bg7 O-O Bf5 c4 O-O Be3 Re8
  - +0.32: h3 Nbd7 c4 e5 Qc2 exd4 Nxd4 g6 Nc3 Bg7
- Fascia: 79640 partite; vince il Bianco 48.5%, patta 4.8%, vince il Nero 46.7%
- Mosse più giocate: e3 25.3%, Bf4 19.0%, c4 16.9%, Nc3 11.7%, g3 7.9%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Il pedone in c4 controlla la casa d5: se il cavallo in f6 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c2c4]] si vede nel 16,9% delle partite [[f:7]]. Aspettati [[l:Q:g7g6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 51,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":16.859618282270215,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":3,"percent":51.46352514725873,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"}

## Posizione 18: 1. d4 e6 2. e4 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6
  - +0.23: e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6
  - +0.21: Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd8 O-O Nc6
  - +0.18: exd5 exd5 Nf3 Nf6 Bd3 c5 c3 Be7 dxc5 Bxc5
  - -0.03: Bd3 dxe4 Bxe4 Nf6 Bf3 Be7 Ne2 O-O c4 c5
- Fascia: 1586643 partite; vince il Bianco 47.0%, patta 4.6%, vince il Nero 48.4%
- Mosse più giocate: e5 47.9%, exd5 28.2%, Nc3 16.5%, Nd2 3.2%, Bd3 1.7%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Paulsen Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:b1c3]] si vede nel 18% delle partite [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:c7c5]]: la trovi nel 30,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:10]], che difende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"6115424723","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":17.95140768320599,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":30.576745398118977,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [10] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 19: 1. d4 e5 2. dxe5 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.12: Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 Bb6 Bd3 Be6
  - +0.87: Bf4 g5 Bg3 Bg7 Nc3 Nxe5 Nf3 Nxf3+ exf3 d6
  - +0.49: a3 Nxe5 e4 Bc5 f4 Nc6 Nc3 d5 Nf3 Nf6
  - +0.47: Nc3 Nxe5 e4 Bc5 f4 Nc6 Bd3 d5 Nxd5 Nf6
  - +0.46: e4 Nxe5 Nc3 Bc5 f4 Nc6 Bd3 d5 Nxd5 Nf6
- Fascia: 347896 partite; vince il Bianco 48.9%, patta 3.8%, vince il Nero 47.3%
- Mosse più giocate: Nf3 72.9%, Bf4 10.0%, f4 6.8%, Nc3 3.2%, e4 2.1%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in e5, che il cavallo in c6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in e5, che il cavallo in c6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c1f4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 66,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d8e7]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 56,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1f4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":66.44941427050053,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":56.48221931092232,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 20: 1. d4 e5 2. dxe5 d6

- FEN: `rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.24: Nf3 Nc6 Bg5 f6 exf6 Nxf6 e3 Be7 Nc3 O-O
  - +0.96: exd6 Bxd6 Nc3 Nd7 Nb5 Bc5 Bf4 Bb6 e3 Ngf6
  - +0.96: Bf4 Nc6 Nf3 Bg4 exd6 Qf6 e3 Bxd6 Bxd6 O-O-O
  - +0.36: Nc3 dxe5 Qxd8+ Kxd8 Bd2 c6 f4 exf4 Bxf4 Be6
  - +0.33: g3 dxe5 Qxd8+ Kxd8 Nc3 Bd7 Bd2 Nf6 O-O-O h6
- Fascia: 231224 partite; vince il Bianco 47.6%, patta 3.7%, vince il Nero 48.7%
- Mosse più giocate: exd6 69.2%, Nf3 21.4%, Bf4 3.8%, Nc3 1.9%, e4 1.6%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in e5, che il pedone in d6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in e5, che il pedone in d6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e5d6]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 21,4% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:b8c6]], compare nel 69,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d6","casa":"e5","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e5d6","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":21.405649932532956,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":69.5854931906434,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 21: 1. d4 e5 2. dxe5 Bc5

- FEN: `rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +1.80: Nc3 Nc6 Bf4 f6 Nf3 fxe5 Nxe5 Nf6 Nxc6 bxc6
  - +1.61: Bf4 d5 exd6 cxd6 e3 Nf6 Nd2 Nc6 Be2 O-O
  - +1.52: Nf3 d5 exd6 Nc6 Bg5 Nge7 Nc3 cxd6 a3 Be6
  - +1.47: a3 d5 b4 Bb6 c4 c6 Bb2 Ne7 e3 O-O
  - +1.36: g3 f6 Nf3 Nc6 exf6 Nxf6 Bg2 d5 O-O h6
- Fascia: 123563 partite; vince il Bianco 51.1%, patta 3.6%, vince il Nero 45.3%
- Mosse più giocate: Nf3 52.5%, e3 14.2%, Nc3 12.4%, Bf4 9.0%, e4 3.2%
- La tua mossa: **Nc3** (regola: punizione)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c1f4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:b1c3]] si vede nel 12,4% delle partite [[f:6]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 38% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1f4","distacco":"piccolo","pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":12.420384743005593,"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":38.00378862107257,"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"rnbqk1nr/pppp1ppp/8/2b1P3/8/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 22: 1. d4 d5 2. c4 dxc4 3. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: a6 e3 c5 Bxc4 Nf6 O-O e6 Nbd2 Nbd7 a4
  - +0.22: e6 e3 Nf6 Bxc4 a6 O-O c5 dxc5 Bxc5 Qxd8+
  - +0.25: Nf6 e3 c5 Bxc4 a6 O-O e6 Nbd2 Nbd7 e4
- Fascia: 62426 partite; vince il Bianco 58.1%, patta 4.1%, vince il Nero 37.9%
- Mosse più giocate: Nf6 24.9%, e6 16.2%, Bg4 12.0%, Nc6 10.3%, b5 10.0%
- Avversario: **Nf6** (24.9%, 15535 partite, solida)
  - Base (mossa): Il cavallo nero esce in f6 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:e2e3]] [[f:3]].
  - Approfondita: Il Nero mette in gioco un cavallo puntato sul centro [[f:1]][[f:2]]. La tua mossa nel repertorio è [[l:Q:e2e3]] [[f:3]]. La casa e2 si libera e l'alfiere in f1 ha strada [[f:6]]. Per l'analisi il Nero aveva anche [[l:P:a7a6]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **e6** (16.2%, 10097 partite, solida)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Accepted: Rosenthal Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:e7e6]] si vede nell'11,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:e2e4]], che compare nel 31,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:9]], che lasciando e2 apre la strada all'alfiere in f1 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"2cc9ef7677","pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":11.838228729577716,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":2,"percent":31.506156181480854,"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [10] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **Bg4** (12.0%, 7515 partite, errore-utile: vantaggio)
  - Base (mossa): L'alfiere nero in g4 si fa vedere, ma [[l:P:c8g4]] è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]], che attacca insieme l'alfiere e il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: L'alfiere in g4 sembra attivo, ma è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]]: un doppio attacco, contro l'alfiere in g4 e contro il pedone in c4, entrambi senza difensori [[f:2]][[f:3]]. Dopo la tua mossa il Bianco ha un leggero vantaggio [[f:4]]. Per il Bianco [[l:Q:f3e5]] sta davanti anche a [[l:Q:e2e3]], di poco [[f:5]]. Dopo la tua mossa, una possibile continuazione è [[l:rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -:g4d7]], con l'alfiere che scappa dal cavallo [[f:6]][[f:7]].
  - Fatti: [1] {"minCp":76,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [3] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [7] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}
- Avversario: **Nc6** (10.3%, 6449 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:a7a6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 31,7% delle partite [[f:6]]. Tra giocatori sotto i 1000 la risposta più giocata del Bianco è [[l:Q:e2e4]]: la trovi nel 26,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d4d5]] [[f:8]], che attacca il cavallo in c6 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":1,"percent":31.686115741843295,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":1,"percent":26.85242263592652,"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [9] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"}
- Avversario: **b5** (10.0%, 6268 partite, solida)
  - Base (mossa): Lasciando b7, la mossa dà più spazio all'alfiere in c8 [[f:1]]. Il pedone in b5 difende il pedone in c4, che prima nessun pezzo proteggeva [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Lasciando b7, la mossa dà più spazio all'alfiere in c8 [[f:1]]. Il pedone in b5 difende il pedone in c4, che prima nessun pezzo proteggeva [[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Accepted: Slav Gambit» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:a7a6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:b7b5]] si vede nel 9% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:a2a4]], compare nel 31,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7b5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"p","da":"b5","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7b5"} [3] {"openingId":"2812a98a22","pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"b7b5","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":8.959021515936078,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b7b5"} [8] {"level":2,"percent":31.080745341614907,"pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [9] {"pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"a2a4"}

## Posizione 23: 1. d4 d5 2. c4 e6 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.22: Nf6 cxd5 exd5 Bg5 c6 e3 Bf5 Qf3 Bg6 Bxf6
  - +0.25: Bb4 a3 Bxc3+ bxc3 Nf6 cxd5 exd5 e3 O-O Ne2
  - +0.25: Be7 cxd5 exd5 Bf4 c6 e3 Bf5 Nge2 Nd7 h4
  - +0.29: a6 cxd5 exd5 Nf3 c6 Bf4 Nf6 e3 Nh5 Bg5
  - +0.30: c5 cxd5 exd5 Nf3 Nc6 dxc5 d4 Na4 Bxc5 Nxc5
- Fascia: 459359 partite; vince il Bianco 52.1%, patta 4.7%, vince il Nero 43.1%
- Mosse più giocate: Nf6 52.5%, Bb4 15.4%, c6 8.4%, c5 8.1%, dxc4 7.1%
- Avversario: **Nf6** (52.5%, 241002 partite, solida)
  - Base (mossa): Il cavallo in f6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il cavallo in f6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Normal Defense» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 41,5% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:c1g5]], che compare nel 28,3% delle partite [[f:9]]. L'analisi risponde con [[l:Q:c4d5]] [[f:10]], che prende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"02ea4b74f3","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":41.470673308693556,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":28.32926428064343,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"}
- Avversario: **Bb4** (15.4%, 70875 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:f8b4]] compare nel 15,4% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:g1f3]], che compare nel 29,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:8]], che lasciando e2 apre la strada all'alfiere in f1 e alla donna in d1 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":15.429108823382148,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [7] {"level":3,"percent":29.763387297633876,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [9] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **c6** (8.4%, 38426 partite, solida)
  - Base (mossa): Il pedone in c6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in c6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone in c6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Accelerated Move Order» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. Al primo posto l'analisi mette [[l:P:g8f6]] [[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c7c6]] si vede nell'8,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:g1f3]], che compare nel 44,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"openingId":"bb6127a340","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"level":3,"percent":8.365134894494284,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c7c6"} [8] {"level":3,"percent":44.353269361657254,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"}
- Avversario: **c5** (8.1%, 37262 partite, solida)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Tarrasch» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c7c5]] compare nell'8,1% delle partite tra giocatori da 1400 a 1799 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c4d5]], compare nel 30,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"openingId":"d460bb5032","pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"c7c5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":8.111738313606569,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":3,"percent":30.306841046277665,"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [9] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"}

## Posizione 24: 1. d4 d5 2. c4 c6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: dxc4 e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3
  - +0.22: Nf6 cxd5 cxd5 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+
  - +0.22: e6 Nf3 Nf6 e3 Nbd7 Be2 Bd6 Qc2 O-O O-O
  - +0.47: a6 e4 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bb4+ Bd2
- Fascia: 347638 partite; vince il Bianco 51.5%, patta 4.6%, vince il Nero 43.9%
- Mosse più giocate: Nf6 50.9%, Bf5 17.7%, e6 16.4%, dxc4 7.7%, a6 1.7%
- Avversario: **Nf6** (50.9%, 176792 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d5c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 46,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:g1f3]], compare nel 37,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [6] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":46.38000302576947,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":37.80487804878049,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **Bf5** (17.7%, 61674 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:c8f5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo [[l:P:c8f5]] il vantaggio del Bianco è chiaro [[f:6]].
  - Approfondita: La mossa [[l:P:c8f5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. La risposta migliore è [[l:Q:d1b3]] [[f:3]], che attacca il pedone in b7 [[f:4]] e difende il pedone in c4 [[f:5]]. Dopo [[l:P:c8f5]] il vantaggio del Bianco è chiaro [[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c8f5]] si vede nel 17,7% delle partite [[f:7]].
  - Fatti: [1] {"minCp":125,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"perdita","uci":"c8f5"} [2] {"base":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","line":["d1b3","d8b6","b3b6","a7b6","c4d5"],"points":1,"side":"w","type":"materiale"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d1b3"} [4] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [5] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [6] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [7] {"level":3,"percent":17.74086837457355,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c8f5"}
- Avversario: **e6** (16.4%, 57019 partite, solida)
  - Base (mossa): Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Accelerated Move Order» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d5c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:e7e6]] si vede nel 16,4% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 44,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:9]], che lasciando e2 apre la strada all'alfiere in f1 e alla donna in d1 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"bb6127a340","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [6] {"a":"d5c4","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":16.401831790540736,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":3,"percent":44.353269361657254,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [10] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 25: 1. d4 d5 2. c4 Nf6 3. cxd5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.34: c6 dxc6 Nxc6 Nf3 e5 dxe5 Qxd1+ Kxd1 Ng4 Ke1
  - +0.43: c5 dxc6 Nxc6 Nf3 e5 dxe5 Qxd1+ Kxd1 Ng4 Ke1
  - +0.48: g6 Nf3 Bg7 Qa4+ c6 dxc6 Nxc6 Nc3 O-O e4
- Fascia: 149035 partite; vince il Bianco 57.9%, patta 3.9%, vince il Nero 38.2%
- Mosse più giocate: Nxd5 72.0%, Qxd5 24.5%, Bf5 1.1%, e6 0.9%, c6 0.6%
- Avversario: **Nxd5** (72.0%, 107315 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:f6d5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:g1f3]] [[f:2]], che porta in gioco il cavallo [[f:3]] e controlla la casa e5 al centro [[f:4]]. Dopo [[l:P:f6d5]] il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Giocare [[l:P:f6d5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:g1f3]] [[f:2]], che porta in gioco il cavallo [[f:3]] e controlla la casa e5 al centro [[f:4]]. Dopo [[l:P:f6d5]] il Bianco ha un leggero vantaggio [[f:5]]. Tra giocatori sotto i 1000 [[l:P:f6d5]] si vede nel 79,4% delle partite [[f:6]].
  - Fatti: [1] {"minCp":57,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"f6d5"} [2] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":1,"percent":79.42105263157895,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"f6d5"}
- Avversario: **Qxd5** (24.5%, 36578 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:d8d5]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:b1c3]] [[f:2]], che attacca la donna in d5 [[f:3]] e difende il pedone in a2 [[f:4]]. Dopo [[l:P:d8d5]] il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Giocare [[l:P:d8d5]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:b1c3]] [[f:2]], che attacca la donna in d5 [[f:3]] e difende il pedone in a2 [[f:4]]. Dopo [[l:P:d8d5]] il Bianco ha un leggero vantaggio [[f:5]]. La mossa [[l:P:d8d5]] compare nel 24,3% delle partite tra giocatori da 1000 a 1399 [[f:6]].
  - Fatti: [1] {"minCp":64,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"d8d5"} [2] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":2,"percent":24.311058396002625,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d8d5"}

## Posizione 26: 1. d4 Nf6 2. Nf3 g6 3. e3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 O-O Be2 d6 Nc3 e5 dxe5 dxe5 Qxd8
  - +0.17: d6 c4 Bg7 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5
  - +0.32: e6 Nbd2 d6 Bd3 Bg7 e4 O-O O-O Nc6 Re1
- Fascia: 60216 partite; vince il Bianco 44.4%, patta 5.1%, vince il Nero 50.4%
- Mosse più giocate: Bg7 91.8%, d6 3.7%, d5 3.3%, c5 0.4%, e6 0.2%
- Avversario: **Bg7** (91.8%, 55258 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'89,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 35,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":2,"percent":35.68560292901854,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 27: 1. d4 Nf6 2. Nf3 d5 3. c4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.22: e6 Nc3 Be7 Bf4 O-O e3 b6 Bd3 Ba6 cxd5
  - +0.23: c6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Nd2 dxc4 Bxf6
  - +0.25: dxc4 e3 e6 Bxc4 c5 O-O Nc6 a3 a6 dxc5
  - +0.33: c5 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4 a6 g3
  - +0.56: g6 cxd5 Bg7 Qa4+ c6 dxc6 Nxc6 e3 Bd7 Qb3
- Fascia: 141190 partite; vince il Bianco 52.7%, patta 4.6%, vince il Nero 42.7%
- Mosse più giocate: e6 31.0%, c6 15.4%, dxc4 14.4%, Bg4 10.9%, Bf5 10.7%
- Avversario: **e6** (31.0%, 43751 partite, solida)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c7c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 31% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 35,5% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.987322048303707,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 28: 1. d4 Nf6 2. Nf3 e6 3. c4

- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 d5 O-O
  - +0.14: d5 g3 Bb4+ Bd2 Be7 Bg2 c6 Qc2 b6 O-O
  - +0.24: Be7 g3 d5 Bg2 O-O O-O c6 b3 b6 Bb2
- Fascia: 73213 partite; vince il Bianco 50.3%, patta 5.0%, vince il Nero 44.8%
- Mosse più giocate: d5 41.3%, Bb4+ 17.9%, b6 13.7%, c5 9.9%, Be7 5.5%
- Avversario: **d5** (41.3%, 30230 partite, solida)
  - Base (mossa): Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa apre la strada alla donna in d8 [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:b7b6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d7d5]] compare nel 41,3% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 35,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b6"} [7] {"a":"b7b6","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":41.29048119869422,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 29: 1. d4 Nf6 2. Nf3 d6 3. c4

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.53: g6 Nc3 Bg7 e4 O-O Be2 e5 O-O exd4 Nxd4
  - +0.53: a5 Nc3 g6 e4 Bg7 Be2 O-O Be3 e5 dxe5
  - +0.55: e6 g3 g6 Nc3 Bg7 Bg2 O-O Bf4 Nc6 Rc1
- Fascia: 33105 partite; vince il Bianco 50.4%, patta 4.7%, vince il Nero 44.9%
- Mosse più giocate: g6 51.5%, c6 13.9%, Nbd7 10.2%, Bg4 7.9%, e6 3.3%
- Fine della linea: copertura

## Posizione 30: 1. d4 e6 2. e4 d5 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.29: Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 Be7 Qd2
  - +0.33: Bb4 e5 c5 a3 Ba5 b4 cxd4 Nb5 Bc7 Nxc7+
  - +0.35: Be7 e5 c5 Qg4 Kf8 Nf3 h5 Qf4 b6 h3
  - +0.38: dxe4 Nxe4 Nd7 Be3 Ndf6 Nxf6+ Nxf6 Nf3 Bd6 Bd3
  - +0.45: a6 Bd3 c5 dxc5 Bxc5 exd5 exd5 Nxd5 Bxf2+ Kxf2
- Fascia: 317215 partite; vince il Bianco 50.7%, patta 4.2%, vince il Nero 45.1%
- Mosse più giocate: c5 24.5%, Nf6 22.1%, dxe4 21.8%, Bb4 20.4%, c6 4.3%
- Avversario: **c5** (24.5%, 77572 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c7c5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:e4d5 e6d5 f1b5 b8c6 d4c5]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo [[l:P:c7c5]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:c7c5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:e4d5 e6d5 f1b5 b8c6 d4c5]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. La risposta migliore è [[l:Q:e4d5]] [[f:3]], che prende il pedone in d5 [[f:4]]. Dopo [[l:P:c7c5]] il vantaggio del Bianco è chiaro [[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c7c5]] si gioca nel 24,5% dei casi [[f:6]].
  - Fatti: [1] {"minCp":92,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"perdita","uci":"c7c5"} [2] {"base":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","line":["e4d5","e6d5","f1b5","b8c6","d4c5"],"points":1,"side":"w","type":"materiale"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [5] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":3,"percent":24.454076887915136,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c7c5"}
- Avversario: **Nf6** (22.1%, 69965 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Francese Classica» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:g8f6]] si vede nel 16,3% delle partite [[f:8]]. Aspettati [[l:Q:e4e5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 54,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"a1e7395ef2","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":16.280708819975835,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}
- Avversario: **dxe4** (21.8%, 69084 partite, solida)
  - Base (mossa): Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Francese Rubinstein» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d5e4]] si gioca nel 21,8% dei casi [[f:7]]. Aspettati [[l:Q:c3e4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 79,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [3] {"openingId":"a6caea72eb","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d5e4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":21.778289172958402,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5e4"} [8] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"}
- Avversario: **Bb4** (20.4%, 64829 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:f8b4]] si gioca nel 20,4% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e4e5]], compare nel 30,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"86230a09b8","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":20.43692763583059,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 31: 1. d4 e5 2. dxe5 Nc6 3. Nf3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.06: d5 Bf4 Bc5 e3 Nge7 Nc3 O-O Qd2 Bb6 Be2
  - +1.17: d6 Bg5 f6 exf6 Nxf6 Nc3 Be7 e3 O-O Be2
  - +1.30: Bc5 Nc3 f6 Bf4 fxe5 Nxe5 Nf6 Nxc6 bxc6 e3
  - +1.32: Qe7 Bf4 f6 exf6 Nxf6 Nc3 d6 e3 h6 Bd3
  - +1.35: h6 Nc3 Bb4 Bd2 d5 e3 Nge7 a3 Ba5 Ne2
- Fascia: 257662 partite; vince il Bianco 49.6%, patta 3.8%, vince il Nero 46.6%
- Mosse più giocate: Qe7 72.7%, d6 8.8%, Bc5 7.6%, f6 3.4%, d5 2.2%
- Avversario: **Qe7** (72.7%, 187385 partite, solida)
  - Base (mossa): La donna in e7 tiene d'occhio la casa e5 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Englund, linea principale» [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: La donna in e7 tiene d'occhio la casa e5 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Englund, linea principale» [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. La prima scelta dell'analisi è [[l:P:d7d5]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d8e7]] compare nel 72,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:c1f4]], che compare nel 39,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"e7","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8e7"} [2] {"openingId":"29647f4be8","pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"d8e7","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":72.72512050671034,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [7] {"level":3,"percent":39.11911269823794,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 32: 1. d4 e5 2. dxe5 d6 3. Nf3

- FEN: `rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.55: Nc6 Bg5 f6 exf6 Nxf6 e3 Be7 Bd3 Bg4 Nc3
  - +1.65: Nd7 Bg5 f6 exf6 Ngxf6 e4 Be7 Nc3 O-O Bc4+
  - +1.77: Be6 Nc3 Nc6 Bg5 Be7 Bxe7 Qxe7 exd6 cxd6 Qd2
  - +1.78: Bg4 Bg5 Qd7 Nc3 Nc6 exd6 Bxd6 Nb5 Nge7 Nxd6+
  - +1.89: h6 Nc3 Nc6 Bf4 g5 Bg3 g4 Nd4 Nxe5 Qd2
- Fascia: 53823 partite; vince il Bianco 53.3%, patta 3.9%, vince il Nero 42.8%
- Mosse più giocate: Nc6 69.6%, Bg4 18.1%, dxe5 5.6%, f6 1.3%, Be6 1.2%
- Avversario: **Nc6** (69.6%, 37453 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 69,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e5d6]], che compare nel 43,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1g5]] [[f:8]], che attacca la donna in d8 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":69.5854931906434,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":3,"percent":43.1803813263235,"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5d6"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [9] {"kind":"attacca","params":{"casa":"d8","con":"b","da":"g5","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"}

## Posizione 33: 1. d4 e5 2. dxe5 Bc5 3. Nc3

- FEN: `rnbqk1nr/pppp1ppp/8/2b1P3/8/2N5/PPP1PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-eval-archive`:
  - +1.22: d6 Bf4 Nc6 Nf3 Nge7 a3 Ng6 Bg5 Qd7 exd6
  - +1.24: Nc6 Bf4 d6 Nf3 Nge7 exd6 cxd6 Qd2 O-O a3
  - +1.30: Ne7 Nf3 Nbc6 Na4 Bb6 Nxb6 axb6 h4 h6 h5
- Fascia: 15309 partite; vince il Bianco 58.9%, patta 3.6%, vince il Nero 37.4%
- Mosse più giocate: d6 38.0%, Nc6 29.8%, Ne7 7.4%, f6 6.9%, Qh4 4.7%
- Fine della linea: copertura

## Posizione 34: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.28: e3 a6 Bxc4 c5 O-O e6 dxc5 Qxd1 Rxd1 Bxc5
  - +0.12: Qa4+ Nc6 Qxc4 e5 Nxe5 Nxe5 dxe5 Ng4 Nc3 c6
  - 0.00: Nc3 a6 e4 b5 e5 Nd5 a4 e6 axb5 Bb4
- Fascia: 35917 partite; vince il Bianco 57.2%, patta 4.1%, vince il Nero 38.7%
- Mosse più giocate: Nc3 39.2%, e3 32.8%, g3 11.6%, Qa4+ 6.1%, Bg5 3.5%
- La tua mossa: **e3** (regola: identita)
  - Base (mossa): Lasciando e2, il pedone libera la strada al tuo alfiere in f1 [[f:1]]. Un passo piccolo, con un effetto concreto.
  - Approfondita: Un passo piccolo con un effetto preciso: la casa e2 si libera e l'alfiere in f1 ha la strada aperta [[f:1]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:2]]. L'alternativa [[l:P:d1a4]] resta poco indietro [[f:3]][[f:4]]. Per il Nero una possibile continuazione è [[l:Q:a7a6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"cc64be9b9a","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1a4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 35: 1. d4 d5 2. c4 dxc4 3. Nf3 e6

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.19: e3 a6 Bxc4 Nf6 O-O c5 b3 Nbd7 Bb2 Be7
  - +0.18: Qa4+ Nd7 e4 c5 Bxc4 cxd4 O-O Bc5 b4 Bd6
  - +0.14: g3 c5 Bg2 Nc6 Qa4 cxd4 Nxd4 Qxd4 Bxc6+ Bd7
- Fascia: 29284 partite; vince il Bianco 55.8%, patta 4.6%, vince il Nero 39.6%
- Mosse più giocate: e4 28.6%, e3 25.6%, Nc3 21.5%, g3 11.1%, Qa4+ 5.7%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1a4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e2e3]] compare nel 22,7% delle partite tra giocatori da 1000 a 1399 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:b7b5]], che compare nel 23,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:7]], che sfida il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1a4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":22.718839601956486,"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":23.40028991509629,"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [8] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 36: 1. d4 d5 2. c4 dxc4 3. Nf3 Bg4

- FEN: `rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.96: Ne5 Bd7 Nc3 e6 e4 b5 Qh5 g6 Qf3 Nf6
  - +0.50: e3 e6 Bxc4 Nf6 Nc3 c5 Qa4+ Nbd7 Ne5 cxd4
  - +0.44: Nc3 Bxf3 gxf3 Nd7 e4 Nb6 Be3 e6 Qc2 c6
- Fascia: 8774 partite; vince il Bianco 56.5%, patta 4.1%, vince il Nero 39.4%
- Mosse più giocate: e3 32.3%, Ne5 21.5%, Nc3 12.6%, e4 12.5%, g3 7.6%
- La tua mossa: **Ne5** (regola: punizione)
  - Base (mossa): Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:f3e5]] compare nel 10,3% delle partite tra giocatori da 1000 a 1399 [[f:6]]. Aspettati soprattutto [[l:Q:g4e6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 45,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4d7]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":10.31417941298057,"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":2,"percent":45.85858585858586,"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4e6"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [9] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 37: 1. d4 d5 2. c4 dxc4 3. Nf3 Nc6

- FEN: `r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.52: d5 Nb8 e4 e6 Bxc4 Nf6 O-O exd5 exd5 Be7
  - +0.45: e3 e5 Bxc4 Bb4+ Nc3 exd4 exd4 Nf6 O-O O-O
  - +0.43: Nc3 Nf6 e3 e5 d5 e4 dxc6 Qxd1+ Kxd1 exf3
- Fascia: 34438 partite; vince il Bianco 61.2%, patta 3.8%, vince il Nero 35.1%
- Mosse più giocate: Nc3 26.4%, e4 25.1%, e3 20.5%, d5 17.4%, g3 5.6%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Chigorin Defense, Janowski Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Chigorin Defense, Janowski Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:d4d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:b1c3]] si vede nel 23,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:g8f6]], compare nel 36,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"12c79b2b63","pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [6] {"a":"d4d5","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":1,"percent":23.86882012082357,"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":36.90691778341181,"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"r1bqkbnr/ppp1pppp/2n5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 38: 1. d4 d5 2. c4 dxc4 3. Nf3 b5

- FEN: `rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.36: a4 c6 e3 e6 axb5 cxb5 b3 Nf6 bxc4 bxc4
  - +0.35: e3 c6 a4 e6 axb5 cxb5 b3 Nf6 bxc4 bxc4
  - 0.00: e4 a6 a4 Bb7 axb5 axb5 Rxa8 Bxa8 Nc3 e6
- Fascia: 6276 partite; vince il Bianco 58.0%, patta 3.7%, vince il Nero 38.4%
- Mosse più giocate: a4 43.5%, Nc3 14.3%, g3 13.4%, e3 12.9%, e4 9.3%
- La tua mossa: **a4** (regola: migliore)
  - Base (mossa): Il pedone in a4 attacca il pedone in b5, che nessun pezzo protegge [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone in a4 attacca il pedone in b5, che nessun pezzo protegge [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:a2a4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 31,1% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c7c6]], compare nel 42,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"a2a4"} [2] {"pos":"rnbqkbnr/p1p1pppp/8/1p6/P1pP4/5N2/1P2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"a2a4"} [4] {"a":"a2a4","b":"e2e3","distacco":"minimo","pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":31.080745341614907,"pos":"rnbqkbnr/p1p1pppp/8/1p6/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [6] {"level":2,"percent":42.16,"pos":"rnbqkbnr/p1p1pppp/8/1p6/P1pP4/5N2/1P2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"pos":"rnbqkbnr/p1p1pppp/8/1p6/P1pP4/5N2/1P2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c6"}

## Posizione 39: 1. d4 d5 2. c4 e6 3. Nc3 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: cxd5 exd5 Bg5 Be7 e3 O-O Bd3 h6 Bh4 c6
  - +0.16: Nf3 c5 cxd5 cxd4 Qxd4 exd5 Bg5 Be7 e3 O-O
  - +0.12: Bg5 Be7 cxd5 Nxd5 Bxe7 Qxe7 Rc1 O-O e3 Nxc3
  - 0.00: e3 Be7 b3 O-O Bd3 c5 Nf3 cxd4 exd4 b6
  - 0.00: Bf4 c5 Nf3 cxd4 Nxd4 Nbd7 Qa4 Bc5 Nb3 O-O
- Fascia: 402321 partite; vince il Bianco 51.0%, patta 4.9%, vince il Nero 44.1%
- Mosse più giocate: Bg5 35.1%, Nf3 25.1%, cxd5 14.5%, e3 8.8%, Bf4 6.5%
- La tua mossa: **cxd5** (regola: identita)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c4d5]] compare nell'11,8% delle partite tra giocatori da 1000 a 1399 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:e6d5]], che compare nel 72,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f6d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"openingId":"d14578aed2","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":11.788132218239745,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [7] {"level":2,"percent":72.87591240875912,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"}

## Posizione 40: 1. d4 d5 2. c4 e6 3. Nc3 Bb4

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.32: e3 Nf6 a3 Bxc3+ bxc3 c5 cxd5 exd5 Bd3 O-O
  - +0.29: a3 Bxc3+ bxc3 Nf6 e3 c5 cxd5 exd5 Bd3 b6
  - +0.26: cxd5 exd5 Bf4 c5 dxc5 Nf6 e3 O-O Bd3 Bxc5
- Fascia: 71467 partite; vince il Bianco 53.6%, patta 4.4%, vince il Nero 42.0%
- Mosse più giocate: Nf3 29.8%, Bd2 14.0%, a3 13.3%, cxd5 11.0%, e3 10.0%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a3]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e2e3]] compare nel 10% delle partite tra giocatori da 1400 a 1799 [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 45,6% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c7c5]] [[f:7]], che sfida il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"a2a3","distacco":"minimo","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":10.01161375180153,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":45.594220594220594,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c7c5"} [8] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 41: 1. d4 d5 2. c4 e6 3. Nc3 c6

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: e3 Nf6 Nf3 a6 b3 Bb4 Bd2 Nbd7 Bd3 Bd6
  - +0.21: Nf3 Nf6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O
  - +0.17: e4 dxe4 Nxe4 Bb4+ Bd2 Qxd4 Bxb4 Qxe4+ Ne2 Na6
- Fascia: 104317 partite; vince il Bianco 51.6%, patta 4.8%, vince il Nero 43.7%
- Mosse più giocate: Nf3 44.4%, Bf4 14.0%, cxd5 11.1%, e3 9.6%, e4 8.6%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e2e3]] si gioca nel 9,6% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g8f6]], che compare nel 42,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":9.564117066249988,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":42.41469816272966,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 42: 1. d4 d5 2. c4 e6 3. Nc3 c5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.35: cxd5 exd5 Nf3 Nc6 dxc5 d4 Na4 Bxc5 Nxc5 Qa5+
  - +0.14: e3 Nc6 Nf3 cxd4 Nxd4 Nf6 cxd5 exd5 Be2 Bb4
  - +0.10: Nf3 cxd4 Nxd4 e5 Ndb5 a6 Qa4 Bd7 cxd5 Nf6
  - 0.00: dxc5 d4 Na4 Bd7 b4 Bxa4 Qxa4+ Nd7 Nf3 a5
  - -0.73: Be3 e5 Bd2 cxd4 Nxd5 Nf6 e3 Nxd5 cxd5 Qxd5
- Fascia: 39760 partite; vince il Bianco 51.9%, patta 4.4%, vince il Nero 43.7%
- Mosse più giocate: cxd5 30.3%, Nf3 28.8%, e3 20.1%, dxc5 11.7%, Bf4 5.0%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:e2e3]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c4d5]] compare nel 30,3% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e6d5]], compare nell'84,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"e2e3","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.306841046277665,"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [6] {"level":3,"percent":84.73061325829678,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [7] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 43: 1. d4 d5 2. c4 c6 3. Nc3 Nf6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.27: Nf3 e6 Bg5 h6 Bh4 Be7 e3 O-O Be2 dxc4
  - +0.24: e3 e6 Nf3 Nbd7 Qc2 Bd6 Bd3 dxc4 Bxc4 O-O
  - +0.23: cxd5 cxd5 Nf3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7
- Fascia: 225358 partite; vince il Bianco 50.6%, patta 4.8%, vince il Nero 44.7%
- Mosse più giocate: Nf3 36.5%, Bg5 23.2%, Bf4 11.3%, e3 10.5%, cxd5 9.9%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 37,8% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c8f5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 29,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"68d002883f","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":37.80487804878049,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":29.34180595391158,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 44: 1. d4 d5 2. c4 c6 3. Nc3 Bf5

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +1.45: Qb3 Qb6 Qxb6 axb6 cxd5 Nf6 dxc6 bxc6 f3 Na6
  - +0.80: cxd5 cxd5 Qb3 Nc6 Nf3 Nf6 Qxb7 Bd7 Bf4 Rc8
  - +0.56: Nf3 e6 Qb3 Qc7 Bf4 dxc4 Bxc7 cxb3 e4 Bg6
  - +0.54: f3 e5 dxe5 d4 e4 Be6 Nce2 Qa5+ Bd2 Qxe5
  - +0.46: Bf4 Nf6 Qb3 Nbd7 Nf3 Qb6 c5 Qxb3 axb3 h6
- Fascia: 65533 partite; vince il Bianco 52.0%, patta 4.5%, vince il Nero 43.5%
- Mosse più giocate: Nf3 38.5%, Bf4 17.7%, cxd5 14.3%, e3 11.3%, Qb3 7.9%
- La tua mossa: **Qb3** (regola: punizione)
  - Base (mossa): La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c4d5]], la differenza è sensibile [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d1b3]] si vede nel 7,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d8b6]], compare nel 24,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [3] {"base":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","line":["d1b3","d8b6","b3b6","a7b6","c4d5"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d1b3"} [6] {"a":"d1b3","b":"c4d5","distacco":"sensibile","pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":7.922725954862436,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"d1b3"} [8] {"level":3,"percent":24.802314368370297,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [9] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -","type":"migliore","uci":"d8b6"}

## Posizione 45: 1. d4 d5 2. c4 c6 3. Nc3 e6

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: e3 Nf6 Nf3 a6 b3 Bb4 Bd2 Nbd7 Bd3 Bd6
  - +0.21: Nf3 Nf6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O
  - +0.17: e4 dxe4 Nxe4 Bb4+ Bd2 Qxd4 Bxb4 Qxe4+ Ne2 Na6
- Fascia: 104317 partite; vince il Bianco 51.6%, patta 4.8%, vince il Nero 43.7%
- Mosse più giocate: Nf3 44.4%, Bf4 14.0%, cxd5 11.1%, e3 9.6%, e4 8.6%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e2e3]] si gioca nel 9,6% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g8f6]], che compare nel 42,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":9.564117066249988,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":42.41469816272966,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 46: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.91: Nf3 Bf5 Nbd2 Nf6 Qb3 Qc8 e4 Bxe4 Nxe4 Nxe4
  - +0.66: e4 Nf6 Bd3 e5 dxe5 Ng4 Bb5+ c6 Qxd8+ Kxd8
  - +0.47: a3 Nb6 Nf3 g6 e4 Bg7 a4 a5 Bb5+ c6
- Fascia: 107284 partite; vince il Bianco 58.1%, patta 3.9%, vince il Nero 38.0%
- Mosse più giocate: e4 74.8%, Nf3 11.7%, Nc3 11.3%, e3 1.3%, g3 0.4%
- La tua mossa: **Nf3** (regola: punizione)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:e2e4]], resta poco indietro [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:g1f3]] si vede nel 10,1% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 36,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f7f5]] [[f:8]], che controlla la casa e4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"e2e4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":10.099535500995355,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [7] {"level":1,"percent":36.48989898989899,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f7f5"} [9] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f7f5"}

## Posizione 47: 1. d4 d5 2. c4 Nf6 3. cxd5 Qxd5

- FEN: `rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.98: Nc3 Qd6 Nf3 Bf5 g3 Nc6 a3 Nd5 Bg2 Nxc3
  - +0.73: Nf3 e6 a3 c5 Nc3 Qd8 Bf4 cxd4 Nxd4 Nd5
  - +0.27: e3 e5 Nc3 Bb4 Bd2 Bxc3 Bxc3 Ne4 Nf3 Nc6
  - +0.04: Be3 e5 Nc3 Bb4 Nf3 Qa5 dxe5 Ne4 Bd2 Bxc3
- Fascia: 36757 partite; vince il Bianco 58.0%, patta 3.9%, vince il Nero 38.1%
- Mosse più giocate: Nc3 93.3%, Nf3 4.0%, e3 1.2%, e4 1.0%, Bf4 0.1%
- La tua mossa: **Nc3** (regola: punizione)
  - Base (mossa): Con questa mossa il cavallo in c3 mette sotto tiro la donna in d5, che vale più del cavallo [[f:1]]. Il cavallo in c3 difende il pedone in a2, che la donna in d5 attacca [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il cavallo in c3 mette sotto tiro la donna in d5, che vale più del cavallo [[f:1]]. Il cavallo in c3 difende il pedone in a2, che la donna in d5 attacca [[f:2]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa e4 al centro [[f:3]][[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b1c3]] compare nell'88,5% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:d5a5]], che compare nel 38,5% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:d5d8]] [[f:10]], che mette al sicuro la donna [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"g1f3","distacco":"piccolo","pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":88.46034536242374,"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":38.52272062693724,"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [10] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5d8"} [11] {"kind":"mette-in-salvo","params":{"a":"d8","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"}

## Posizione 48: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.19: c4 O-O Be2 b6 O-O Bb7 Nc3 d5 cxd5 Nxd5
  - 0.00: Be2 d5 b4 O-O O-O a5 c3 Nbd7 a4 Re8
  - 0.00: a3 O-O c4 c5 dxc5 Ne4 Qd5 Nf6
- Fascia: 65080 partite; vince il Bianco 44.6%, patta 5.1%, vince il Nero 50.3%
- Mosse più giocate: Bd3 36.9%, c4 14.7%, Be2 13.1%, b3 6.1%, Nbd2 5.8%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:c2c4]] si gioca nel 9,7% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 64,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che controlla la casa e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"f1e2","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":9.672847525687965,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":64.42875902823376,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 49: 1. d4 Nf6 2. Nf3 d5 3. c4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7
  - +0.08: g3 Bb4+ Bd2 Be7 Bg2 c6 O-O O-O Qc2 Nbd7
  - +0.08: cxd5 exd5 Nc3 c6 Qc2 g6 Bg5 Be7 e3 Bf5
- Fascia: 164252 partite; vince il Bianco 50.6%, patta 5.0%, vince il Nero 44.4%
- Mosse più giocate: Nc3 35.5%, g3 20.8%, Bg5 16.6%, e3 11.2%, cxd5 5.8%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 35,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8b4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"ee00c6724f","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":35.2991191162404,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 50: 1. d4 Nf6 2. Nf3 e6 3. c4 d5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7
  - +0.08: g3 Bb4+ Bd2 Be7 Bg2 c6 O-O O-O Qc2 Nbd7
  - +0.08: cxd5 exd5 Nc3 c6 Qc2 g6 Bg5 Be7 e3 Bf5
- Fascia: 164252 partite; vince il Bianco 50.6%, patta 5.0%, vince il Nero 44.4%
- Mosse più giocate: Nc3 35.5%, g3 20.8%, Bg5 16.6%, e3 11.2%, cxd5 5.8%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 35,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8b4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"ee00c6724f","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":35.2991191162404,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 51: 1. d4 e6 2. e4 d5 3. Nc3 c5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.21: exd5 exd5 Bb5+ Nc6 dxc5 Nf6 Be3 Be7 h3 O-O
  - +1.20: Bb5+ Nc6 exd5 exd5 dxc5 Nf6 Be3 Be7 h3 O-O
  - +0.63: Nf3 cxd4 Bg5 Be7 Bxe7 Qxe7 Nxd4 Nc6 exd5 exd5+
  - +0.42: Nge2 Nf6 exd5 exd5 Bg5 Nc6 Bxf6 gxf6 g3 Bg4
- Fascia: 79352 partite; vince il Bianco 53.8%, patta 4.0%, vince il Nero 42.2%
- Mosse più giocate: exd5 29.2%, Nf3 28.9%, dxc5 12.4%, Be3 10.1%, Bb5+ 8.2%
- La tua mossa: **exd5** (regola: punizione)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1b5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e4d5]] compare nel 29,2% delle partite [[f:5]]. Aspettati [[l:Q:e6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'87,2% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":29.22295594313943,"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":3,"percent":87.15971743625086,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [7] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 52: 1. d4 e6 2. e4 d5 3. Nc3 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7
  - +0.19: Bg5 dxe4 Nxe4 Nbd7 Nf3 h6 Bxf6 Nxf6 Bd3 Nxe4
  - 0.00: Qd3 c5 exd5 exd5 Bg5 cxd4 Qxd4 Be7 Bb5+ Nc6
  - 0.00: exd5 exd5 h3 Bd6 Bd3 O-O Nf3 Re8+ Ne2 c5
  - 0.00: Bd3 c5 Nf3 c4 e5 cxd3 exf6 dxc2 Qxc2 gxf6
- Fascia: 90452 partite; vince il Bianco 47.2%, patta 4.1%, vince il Nero 48.8%
- Mosse più giocate: e5 60.4%, Bg5 19.5%, Bd3 6.6%, exd5 5.8%, f3 2.7%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Ora l'alfiere in f8 non ha più libera la casa d6, controllata dal pedone in e5 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1g5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e4e5]] compare nel 54,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:f6d7]], compare nel 51,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"f8","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"22f762ec32","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"}

## Posizione 53: 1. d4 e6 2. e4 d5 3. Nc3 dxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.36: Nxe4 Nd7 c3 Ngf6 Bd3 Nxe4 Bxe4 Nf6 Bc2 Bd7
  - -0.47: a3 Nf6 Bg5 Be7 Nge2 Nbd7 Ng3 Nb6 Qd2 h6
  - -0.67: h4 Nc6 Nge2 f5 Bg5 Nf6 f3 exf3 gxf3 Bd6
- Fascia: 78084 partite; vince il Bianco 51.1%, patta 4.4%, vince il Nero 44.5%
- Mosse più giocate: Nxe4 79.8%, f3 17.1%, Bf4 0.8%, Bc4 0.6%, Be3 0.5%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 79,8% delle partite [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 38,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"a2a3","distacco":"sensibile","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":3,"percent":38.9200466011,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 54: 1. d4 e6 2. e4 d5 3. Nc3 Bb4

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.40: e5 c5 a3 Ba5 Qg4 Ne7 dxc5 Bxc3+ bxc3 O-O
  - +0.15: exd5 exd5 Bd3 Nf6 a3 Bxc3+ bxc3 O-O Ne2 Re8
  - +0.08: Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6 d5 exd5 Qxd5 Be6
  - 0.00: a3 Bxc3+ bxc3 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6 Bd7
  - 0.00: Qd3 dxe4 Qxe4 Nf6 Qh4 b6 Nf3 Bb7 Bd2 Nbd7
- Fascia: 65241 partite; vince il Bianco 49.7%, patta 4.3%, vince il Nero 46.1%
- Mosse più giocate: e5 30.8%, exd5 19.1%, Bd2 15.8%, Bd3 14.3%, a3 6.4%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Il pedone in e5 controlla la casa d6: se l'alfiere in b4 si mette lì, può essere preso [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e4d5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 30,8% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c7c5]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 49,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8e7]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"b4","da":"e5","pezzo":"b"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"1a4a943f78","pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"e4d5","distacco":"piccolo","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":3,"percent":49.60411910428911,"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [10] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8e7"}

## Posizione 55: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7

- FEN: `r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.65: Nc3 Nxe5 Bf4 d6 Qd4 f6 O-O-O c6 Kb1 h5
  - +1.63: Bg5 Qe6 Bf4 d6 exd6 Qf6 Qc1 Bxd6 Bxd6 Qxd6
  - +1.59: Bf4 d6 exd6 Qf6 Qc1 Bxd6 Bxd6 Qxd6 Qd2 Qxd2+
  - +1.05: e4 d6 Nc3 dxe5 Bb5 a6 Ba4 Qd6 Qe2 b5
  - +0.99: c4 Nxe5 Nc3 d6 e4 c6 Nd4 g6 Be2 Bg7
- Fascia: 208903 partite; vince il Bianco 47.8%, patta 3.7%, vince il Nero 48.5%
- Mosse più giocate: Bf4 39.1%, Nc3 19.4%, Bg5 12.5%, e3 7.7%, Qd5 7.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1g5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b1c3]] compare nel 19,4% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati [[l:Q:c6e5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 93,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1g5","distacco":"minimo","pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.412837537038723,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":93.23227243336446,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [8] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"}

## Posizione 56: 1. d4 e5 2. dxe5 d6 3. Nf3 Nc6

- FEN: `r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +1.42: Bg5 f6 exf6 Nxf6 Nc3 Be7 e3 O-O Be2 Kh8
  - +1.18: exd6 Bxd6 Nc3 Nf6 Nb5 O-O Nxd6 cxd6 c3 Qa5
  - +1.03: Bf4 Bg4 exd6 Qf6 e3 Bxd6 Bxd6 O-O-O Nbd2 Qxd6
- Fascia: 60106 partite; vince il Bianco 51.8%, patta 4.0%, vince il Nero 44.2%
- Mosse più giocate: exd6 43.2%, Bf4 21.8%, Bg5 14.4%, Nc3 8.4%, e4 5.1%
- La tua mossa: **Bg5** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5: da lì attacca la donna in d8, che vale più dell'alfiere [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5: da lì attacca la donna in d8, che vale più dell'alfiere [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e5d6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c1g5]] si gioca nel 14,4% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:f7f6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 58,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d8d7]] [[f:8]], che mette al sicuro la donna [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"attacca","params":{"casa":"d8","con":"b","da":"g5","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [5] {"a":"c1g5","b":"e5d6","distacco":"piccolo","pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":14.426180414600873,"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1g5"} [7] {"level":3,"percent":58.45834294945765,"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f7f6"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"d8d7"} [9] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"g5","con":"b","da":"d8","pezzo":"q"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"d8d7"}

## Posizione 57: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: a6 Bxc4 e6 O-O c5 Re1 Nc6 Nc3 Be7 dxc5
  - +0.20: e6 Bxc4 c5 O-O a6 Re1 Nc6 Nc3 b5 Bd3
  - +0.23: c5 Bxc4 e6 O-O a6 Re1 Nc6 Nc3 Be7 dxc5
- Fascia: 13435 partite; vince il Bianco 59.2%, patta 4.2%, vince il Nero 36.6%
- Mosse più giocate: e6 21.9%, Bg4 18.7%, b5 17.9%, Nc6 14.4%, Be6 7.1%
- Avversario: **e6** (21.9%, 2945 partite, solida)
  - Base (mossa): Il pedone nero in e6 controlla la casa d5 e, lasciando e7, apre la strada all'alfiere in f8 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:b1c3]] [[f:3]][[f:4]].
  - Approfondita: Il Nero rinforza il controllo su d5 [[f:1]]. La casa e7 si libera e fa spazio al suo alfiere in f8 [[f:2]]. Nel repertorio la tua mossa è [[l:Q:b1c3]], un cavallo che guarda d5 ed e4 [[f:3]][[f:4]]. La posizione si chiama «Queen's Gambit Accepted: Normal Variation, Traditional System» [[f:5]]. L'analisi avrebbe messo un filo più su [[l:P:a7a6]]: differenza minima [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"openingId":"7100ed70db","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [7] {"a":"a7a6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 58: 1. d4 d5 2. c4 dxc4 3. Nf3 e6 4. e3

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.12: c5 Bxc4 a6 O-O Nf6 Be2 cxd4 Nxd4 Be7 b3
  - +0.13: Nf6 Bxc4 a6 O-O c5 Be2 cxd4 Nxd4 Be7 b3
  - +0.14: a6 Bxc4 c5 O-O Nf6 b3 cxd4 Nxd4 Be7 Bb2
- Fascia: 8683 partite; vince il Bianco 58.0%, patta 4.7%, vince il Nero 37.3%
- Mosse più giocate: b5 30.4%, Nf6 23.4%, Bb4+ 14.2%, Nc6 6.7%, c5 4.9%
- Fine della linea: copertura

## Posizione 59: 1. d4 d5 2. c4 dxc4 3. Nf3 Bg4 4. Ne5

- FEN: `rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.82: Bd7 Nc3 e6 e4 b5 Qh5 g6 Qf3 Nf6 h4
  - +0.85: Be6 e4 g6 Nc3 Bg7 Bf4 Nf6 d5 Bc8 h3
  - +0.96: Nf6 Nxg4 Nxg4 e4 Nf6 Nc3 e5 Bxc4 Nc6 d5
- Fascia: 1884 partite; vince il Bianco 63.0%, patta 3.6%, vince il Nero 33.5%
- Mosse più giocate: Be6 55.7%, Bf5 15.6%, Nf6 11.0%, Bh5 10.5%, h5 2.2%
- Fine della linea: copertura

## Posizione 60: 1. d4 d5 2. c4 dxc4 3. Nf3 Nc6 4. Nc3

- FEN: `r1bqkbnr/ppp1pppp/2n5/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.42: Nf6 e3 e5 d5 e4 dxc6 Qxd1+ Kxd1 exf3 gxf3
  - +0.97: Qd6 h3 Nf6 e4 e5 d5 Ne7 Nd2 Qd7 Nxc4
  - +0.98: e5 d5 e4 Ng5 Ne5 Ngxe4 a6 Qd4 f6 Bf4
- Fascia: 22225 partite; vince il Bianco 58.7%, patta 3.7%, vince il Nero 37.7%
- Mosse più giocate: Bg4 34.3%, Nf6 22.6%, e6 17.7%, Bf5 8.7%, e5 4.7%
- Fine della linea: copertura

## Posizione 61: 1. d4 d5 2. c4 dxc4 3. Nf3 b5 4. a4

- FEN: `rnbqkbnr/p1p1pppp/8/1p6/P1pP4/5N2/1P2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.35: c6 axb5 cxb5 Nc3 Qb6 b3 e6 bxc4 Bb4 Bd2
  - +0.87: b4 e4 e6 Bxc4 Nf6 Nbd2 Be7 O-O O-O Qc2
  - +0.94: Bb7 axb5 a6 bxa6 Nxa6 Qa4+ c6 Qxc4 e6 g3
- Fascia: 2726 partite; vince il Bianco 60.5%, patta 4.2%, vince il Nero 35.4%
- Mosse più giocate: c6 62.0%, Bd7 12.3%, b4 9.0%, bxa4 5.5%, Ba6 5.2%
- Fine della linea: copertura

## Posizione 62: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.27: Nxd5 e4 Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2
  - +0.30: exd5 Bg5 c6 e3 h6 Bh4 Be7 Bd3 O-O Nge2
  - +1.15: c5 dxc6 Nxc6 Nf3 Bb4 Qd3 O-O e4 e5 Nxe5
  - +1.45: c6 dxe6 Bxe6 e4 Bb4 f3 O-O Ne2 Re8 Kf2
- Fascia: 58579 partite; vince il Bianco 51.9%, patta 5.1%, vince il Nero 42.9%
- Mosse più giocate: exd5 67.3%, Nxd5 31.0%, Bb4 1.3%, Be7 0.1%, e5 0.1%
- Avversario: **exd5** (67.3%, 39402 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:f6d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 72,9% delle partite [[f:7]]. Aspettati [[l:Q:c1g5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 38,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [6] {"a":"f6d5","b":"e6d5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":72.87591240875912,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":2,"percent":38.13866721940097,"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1g5"}
- Avversario: **Nxd5** (31.0%, 18158 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e6d5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:f6d5]] compare nel 31% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e2e4]], compare nel 64,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"e6d5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":30.997456426364394,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f6d5"} [7] {"level":3,"percent":64.06832444675129,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 63: 1. d4 d5 2. c4 e6 3. Nc3 Bb4 4. e3

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.17: c5 cxd5 exd5 dxc5 Nf6 Bb5+ Nc6 Nf3 Bxc5 O-O
  - +0.32: Nf6 Qa4+ Nc6 Bd2 O-O Nf3 dxc4 Bxc4 Bd6 Qc2
  - +0.36: a6 Nf3 Nf6 a3 Bxc3+ bxc3 O-O a4 Re8 Bd3
  - +0.40: h6 Bd2 Nf6 Qa4+ Nc6 a3 Bxc3 Bxc3 O-O Nf3
  - +0.41: c6 Bd3 Nf6 Nf3 O-O O-O dxc4 Bxc4 c5 Qe2
- Fascia: 9828 partite; vince il Bianco 55.7%, patta 4.0%, vince il Nero 40.4%
- Mosse più giocate: Nf6 45.6%, Bxc3+ 28.2%, Nc6 5.7%, c6 4.3%, c5 4.2%
- Fine della linea: copertura

## Posizione 64: 1. d4 d5 2. c4 e6 3. Nc3 c6 4. e3

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Nd7 Nf3 Ngf6 Qc2 Bd6 Bd3 dxc4 Bxc4 O-O O-O
  - +0.22: Bd6 Bd3 Nf6 Nf3 O-O Qc2 dxc4 Bxc4 Nbd7 O-O
  - +0.26: Nf6 Qc2 Bd6 Bd3 O-O Nf3 Na6 a3 dxc4 Bxc4
- Fascia: 17145 partite; vince il Bianco 51.3%, patta 4.9%, vince il Nero 43.8%
- Mosse più giocate: Nf6 42.4%, Bb4 22.0%, Bd6 6.5%, f5 5.4%, a6 5.1%
- Fine della linea: copertura

## Posizione 65: 1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.31: exd5 Nf3 Nc6 dxc5 d4 Na4 Bxc5 Nxc5 Qa5+ Bd2
  - +0.36: cxd4 Qa4+ Bd7 Qxd4 exd5 Qxd5 Nf6 Qb3 Na6 Nf3
  - +0.76: Nf6 dxe6 Bxe6 Nf3 Nc6 e3 Be7 Bb5 O-O dxc5
- Fascia: 12083 partite; vince il Bianco 53.5%, patta 4.3%, vince il Nero 42.2%
- Mosse più giocate: exd5 84.7%, cxd4 14.1%, Nf6 0.7%, c4 0.1%, Qb6 0.1%
- Fine della linea: copertura

## Posizione 66: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: e6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O
  - +0.30: a6 c5 b6 cxb6 Nbd7 a3 Qxb6 Na4 Qa5+ Bd2
  - +0.33: dxc4 a4 e6 e3 c5 Bxc4 Nc6 Qe2 cxd4 exd4
- Fascia: 121727 partite; vince il Bianco 51.2%, patta 4.9%, vince il Nero 44.0%
- Mosse più giocate: Bf5 29.3%, Bg4 23.7%, e6 23.3%, dxc4 7.4%, g6 6.0%
- Avversario: **Bf5** (29.3%, 35689 partite, solida)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:e7e6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. [[l:P:c8f5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 29,3% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 25% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d1b3]] [[f:8]], che attacca il pedone in b7 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"c8f5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":29.318885703254004,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [7] {"level":3,"percent":24.975761101415554,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [9] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1b3"}
- Avversario: **Bg4** (23.7%, 28851 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c8g4]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f3e5]] [[f:2]], che difende il pedone in c4 [[f:3]] e occupa la casa e5 al centro [[f:4]]. Dopo [[l:P:c8g4]] il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Giocare [[l:P:c8g4]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f3e5]] [[f:2]], che difende il pedone in c4 [[f:3]] e occupa la casa e5 al centro [[f:4]]. Dopo [[l:P:c8g4]] il vantaggio è del Bianco, ma è leggero [[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c8g4]] si gioca nel 23,7% dei casi [[f:6]].
  - Fatti: [1] {"minCp":65,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [3] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"n","da":"e5","pezzo":"p","stato":"attaccato"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [5] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":3,"percent":23.701397389239855,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c8g4"}
- Avversario: **e6** (23.3%, 28408 partite, solida)
  - Base (mossa): La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 23,3% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c1g5]], compare nel 51,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"9e3eed4c9e","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":23.33746826915968,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 67: 1. d4 d5 2. c4 c6 3. Nc3 Bf5 4. Qb3

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +1.07: Qb6 Qxb6 axb6 cxd5 Nf6 dxc6 bxc6 Bd2 b5 f3
  - +1.11: Nd7 cxd5 cxd5 Nxd5 Ngf6 Nxf6+ exf6 e3 Bd6 Bd2
  - +1.16: Nf6 Qxb7 Nbd7 Nf3 Rc8 e3 e6 c5 a5 Ba6
- Fascia: 5185 partite; vince il Bianco 64.8%, patta 3.7%, vince il Nero 31.5%
- Mosse più giocate: Qb6 24.8%, b6 18.9%, Qc7 17.4%, Qd7 13.1%, e6 10.2%
- Fine della linea: copertura

## Posizione 68: 1. d4 d5 2. c4 c6 3. Nc3 e6 4. e3

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Nd7 Nf3 Ngf6 Qc2 Bd6 Bd3 dxc4 Bxc4 O-O O-O
  - +0.22: Bd6 Bd3 Nf6 Nf3 O-O Qc2 dxc4 Bxc4 Nbd7 O-O
  - +0.26: Nf6 Qc2 Bd6 Bd3 O-O Nf3 Na6 a3 dxc4 Bxc4
- Fascia: 17145 partite; vince il Bianco 51.3%, patta 4.9%, vince il Nero 43.8%
- Mosse più giocate: Nf6 42.4%, Bb4 22.0%, Bd6 6.5%, f5 5.4%, a6 5.1%
- Fine della linea: copertura

## Posizione 69: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.89: f5 e3 Nc6 Bc4 Nb6 Bb3 e5 Nxe5 Nxe5 dxe5
  - +0.89: Bf5 Nbd2 Nb6 e4 Bg6 h4 h6 Bd3 N8d7 h5
  - +0.94: e6 e4 Bb4+ Nbd2 Nf6 Bd3 Nc6 a3 Be7 Nf1
  - +1.02: Nb6 Nc3 e6 e4 Be7 Be3 O-O Rc1 c5 dxc5
  - +1.03: g6 e4 Nb6 h3 Bg7 Nc3 O-O Be3 Nc6 Bb5
- Fascia: 13413 partite; vince il Bianco 62.2%, patta 3.8%, vince il Nero 34.0%
- Mosse più giocate: Nc6 27.1%, e6 20.3%, Bg4 19.6%, Bf5 15.6%, g6 6.2%
- Avversario: **Nc6** (27.1%, 3636 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:b8c6]] è un errore [[f:1]]. La risposta migliore è [[l:Q:e2e4]] [[f:2]], che attacca il cavallo in d5 [[f:3]] e occupa la casa e4 al centro [[f:4]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: La mossa [[l:P:b8c6]] è un errore [[f:1]]. La risposta migliore è [[l:Q:e2e4]] [[f:2]], che attacca il cavallo in d5 [[f:3]] e occupa la casa e4 al centro [[f:4]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:5]]. La mossa [[l:P:b8c6]] compare nel 34,7% delle partite tra giocatori da 1000 a 1399 [[f:6]].
  - Fatti: [1] {"minCp":61,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"b8c6"} [2] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [3] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [5] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":2,"percent":34.7091264899484,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"}
- Avversario: **e6** (20.3%, 2718 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. La prima scelta dell'analisi è [[l:P:f7f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. La mossa [[l:P:e7e6]] compare nel 20,3% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e2e4]], compare nel 64,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f7f5"} [4] {"a":"f7f5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":20.263923059718184,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":3,"percent":64.17151162790698,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [7] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"}
- Avversario: **Bg4** (19.6%, 2624 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in g4 [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]].
  - Approfondita: Il Nero sviluppa l'alfiere in g4 [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:f7f5]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:c8g4]] compare nel 19,6% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e2e4]], che compare nel 40,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f3e5]] [[f:7]], che attacca l'alfiere in g4 [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f7f5"} [4] {"a":"f7f5","b":"c8g4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":19.56311041526877,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8g4"} [6] {"level":3,"percent":40.43679682329583,"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [7] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [8] {"kind":"attacca","params":{"casa":"g4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 70: 1. d4 d5 2. c4 Nf6 3. cxd5 Qxd5 4. Nc3

- FEN: `rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.97: Qd8 Nf3 e6 e4 c5 d5 exd5 exd5 Bd6 Qe2+
  - +1.00: Qd6 e4 e5 Nf3 exd4 e5 Qe6 Bb5+ Nfd7 O-O
  - +1.00: Qa5 Bd2 Qb6 Qc2 Nc6 Nf3 a6 e3 e6 a3
  - +1.15: Qf5 Nf3 Ne4 e3 Qa5 Qb3 Nxc3 bxc3 e6 Bd3
- Fascia: 34256 partite; vince il Bianco 58.5%, patta 3.9%, vince il Nero 37.6%
- Mosse più giocate: Qd8 50.4%, Qa5 33.9%, Qd6 3.8%, Qc6 2.9%, Qf5 2.5%
- Fine della linea: copertura

## Posizione 71: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: d6 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.12: O-O Be2 d6 Nc3 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.19: Na6 Nc3 O-O Be2 d6 O-O Bf5 Qb3 Qc8 Bd2
- Fascia: 27776 partite; vince il Bianco 45.4%, patta 5.2%, vince il Nero 49.4%
- Mosse più giocate: O-O 59.2%, d6 26.2%, d5 7.2%, c6 1.8%, c5 1.6%
- Avversario: **O-O** (59.2%, 16431 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:d7d6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 59,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":59.155385944700456,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":3,"percent":43.30958036421219,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"migliore","uci":"b1c3"}
- Avversario: **d6** (26.2%, 7283 partite, solida)
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Ora il cavallo in f3 non ha più libera la casa e5, controllata dal pedone in d6 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e8g8]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 26,2% delle partite [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 43,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":26.22047811059908,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":43.859649122807014,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 72: 1. d4 Nf6 2. Nf3 d5 3. c4 e6 4. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.15: c5 cxd5 cxd4 Qxd4 exd5 e4 dxe4 Qxd8+ Kxd8 Ng5
  - +0.15: Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7 Qd4
  - +0.19: Be7 Bf4 O-O e3 b6 Bd3 dxc4 Bxc4 Ba6 Bxa6
- Fascia: 159953 partite; vince il Bianco 51.2%, patta 4.8%, vince il Nero 44.0%
- Mosse più giocate: Bb4 35.3%, c5 15.7%, Be7 15.3%, Nc6 7.9%, c6 7.5%
- Fine della linea: copertura

## Posizione 73: 1. d4 Nf6 2. Nf3 e6 3. c4 d5 4. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.15: c5 cxd5 cxd4 Qxd4 exd5 e4 dxe4 Qxd8+ Kxd8 Ng5
  - +0.15: Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7 Qd4
  - +0.19: Be7 Bf4 O-O e3 b6 Bd3 dxc4 Bxc4 Ba6 Bxa6
- Fascia: 159953 partite; vince il Bianco 51.2%, patta 4.8%, vince il Nero 44.0%
- Mosse più giocate: Bb4 35.3%, c5 15.7%, Be7 15.3%, Nc6 7.9%, c6 7.5%
- Fine della linea: copertura

## Posizione 74: 1. d4 e6 2. e4 d5 3. Nc3 c5 4. exd5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.95: exd5 dxc5 Bxc5 Bb5+ Nd7 Qxd5 Qe7+ Ne4 Bb4+ Kf1
  - +1.56: Nf6 Bb5+ Bd7 dxe6 Bxb5 Nxb5 fxe6 dxc5 Qa5+ Nc3
  - +1.66: cxd4 Bb5+ Bd7 Qxd4 exd5 Bxd7+ Qxd7 Qxd5 Nf6 Qxd7+
- Fascia: 23216 partite; vince il Bianco 60.0%, patta 4.0%, vince il Nero 36.0%
- Mosse più giocate: exd5 87.2%, cxd4 11.6%, Nf6 0.6%, Nc6 0.1%, Qxd5 0.1%
- Avversario: **exd5** (87.2%, 20235 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:g8f6]], che resta più indietro [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'87,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d4c5]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"} [6] {"a":"e6d5","b":"g8f6","distacco":"sensibile","pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":87.15971743625086,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":3,"percent":43.30708661417323,"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [9] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d4c5"}

## Posizione 75: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7 c3
  - +0.66: Ng8 a3 b6 Nf3 c5 Bg5 Be7 h4 h6 Bf4
  - +0.68: Ne4 Nxe4 dxe4 Bc4 Qd7 c3 c5 Ne2 Nc6 O-O
  - +3.04: Be7 exf6 Bxf6 Nf3 c5 dxc5 O-O Be2 Nc6 O-O
  - +3.08: c5 exf6 gxf6 dxc5 Nc6 Nf3 Bxc5 Be2 h5 O-O
- Fascia: 54597 partite; vince il Bianco 47.1%, patta 4.0%, vince il Nero 48.9%
- Mosse più giocate: Nfd7 83.9%, Ne4 10.6%, Ng8 4.9%, Bb4 0.2%, Ng4 0.1%
- Avversario: **Nfd7** (83.9%, 45821 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f6g8]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:f6d7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 51,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:g1f3]], che compare nel 61,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f2f4]] [[f:9]], che difende il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [4] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"} [6] {"a":"f6d7","b":"f6g8","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [8] {"level":2,"percent":61.84830137907837,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [10] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"}

## Posizione 76: 1. d4 e6 2. e4 d5 3. Nc3 dxe4 4. Nxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.32: Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Be3 Ng4 Bd2 c5 Bc3
  - +0.40: Bd7 Bd3 Bc6 Nf3 Nd7 c3 Be7 Bf4 Ngf6 Nxf6+
  - +0.41: Be7 Nf3 Nf6 Bd3 Nxe4 Bxe4 c5 c3 O-O O-O
  - +0.51: a6 Bd3 Nd7 Qe2 Ndf6 Nf3 Nxe4 Bxe4 Nf6 Bg5
  - +0.58: Nf6 Nxf6+ gxf6 Nf3 Nc6 Bc4 Ne7 O-O Bd7 Re1
- Fascia: 73818 partite; vince il Bianco 50.6%, patta 4.8%, vince il Nero 44.6%
- Mosse più giocate: Nf6 38.9%, Nd7 16.6%, Nc6 14.5%, Bd7 8.0%, Be7 6.0%
- Fine della linea: copertura

## Posizione 77: 1. d4 e6 2. e4 d5 3. Nc3 Bb4 4. e5

- FEN: `rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.42: Ne7 a3 Bxc3+ bxc3 c5 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.42: c5 a3 Bxc3+ bxc3 Ne7 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.74: Bd7 a3 Bxc3+ bxc3 c5 Qg4 Qa5 Bd2 g6 dxc5
  - +0.75: Bf8 a3 b6 Nf3 h6 Ne2 c5 Nf4 Qd7 c3
- Fascia: 20587 partite; vince il Bianco 53.7%, patta 4.1%, vince il Nero 42.2%
- Mosse più giocate: c5 49.6%, Bxc3+ 15.3%, Ne7 15.3%, Nc6 8.0%, f6 3.5%
- Fine della linea: copertura

## Posizione 78: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3

- FEN: `r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +1.10: Nxe5 Bf4 Nxf3+ gxf3 c6 Qd2 Nf6 e4 d5 O-O-O
  - +1.95: d6 exd6 Qxd6 Qxd6 Bxd6 Nb5 Bf5 Nxd6+ cxd6 Bf4
  - +2.22: h6 Bf4 g5 Bg3 Qb4 e4 Qxb2 Nd5 Bb4+ Nd2
- Fascia: 41757 partite; vince il Bianco 54.4%, patta 4.6%, vince il Nero 41.0%
- Mosse più giocate: Nxe5 93.2%, f6 2.2%, Qb4 1.3%, d6 1.0%, b6 0.4%
- Avversario: **Nxe5** (93.2%, 38931 partite, solida)
  - Base (mossa): Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:d7d6]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c6e5]] compare nel 93,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:f3e5]], che compare nel 62% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c6e5"} [2] {"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"} [4] {"a":"c6e5","b":"d7d6","distacco":"sensibile","pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":93.23227243336446,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [6] {"level":3,"percent":61.993681452752156,"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [7] {"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [8] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 79: 1. d4 e5 2. dxe5 d6 3. Nf3 Nc6 4. Bg5

- FEN: `r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 37, fonte `lichess-eval-archive`:
  - +1.47: Qd7 exd6 Bxd6 Nc3 h6 Bh4 Nge7 Nb5 Nf5 Nxd6+
  - +1.49: f6 exf6 Nxf6 e3 Be7 Nc3 Be6 Bd3 O-O O-O
  - +1.55: Be7 Bxe7 Qxe7 exd6 cxd6 e3 Nf6 Be2 O-O O-O
- Fascia: 8666 partite; vince il Bianco 59.5%, patta 3.7%, vince il Nero 36.8%
- Mosse più giocate: f6 58.5%, Be7 27.0%, Qd7 9.9%, Nge7 2.6%, Bg4 0.7%
- Fine della linea: copertura

## Posizione 80: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: Bxc4 c5 O-O a6 b3 Nbd7 Bb2 Be7 dxc5 Bxc5
  - +0.10: Nc3 a6 a4 c5 Bxc4 cxd4 exd4 Be7 O-O Nc6
  - +0.03: h3 b5 a4 c6 axb5 cxb5 b3 a5 bxc4 bxc4
- Fascia: 8716 partite; vince il Bianco 54.7%, patta 5.0%, vince il Nero 40.3%
- Mosse più giocate: Bxc4 91.4%, Nc3 5.9%, a3 0.7%, Qa4+ 0.7%, Ne5 0.4%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il tuo cavallo esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. Un altro pezzo in gioco, puntato sul centro.
  - Approfondita: Prima lo sviluppo: il cavallo in c3 guarda il centro [[f:1]][[f:2]]. Il nome della posizione è «Queen's Gambit Declined: Vienna Variation, Quiet Variation» [[f:3]]. Per l'analisi c'è anche [[l:P:f1c4]], appena davanti [[f:4]][[f:5]]. Il Nero può rispondere con [[l:Q:a7a6]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"3e59adbd9b","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [5] {"a":"f1c4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 81: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.27: Bg5 c6 e3 Bf5 Qf3 Bg6 Bxf6 Qxf6 Qxf6 gxf6
  - +0.04: Nf3 c6 Qc2 g6 Bg5 Be7 e3 Bf5 Bd3 Bxd3
  - +0.03: Bf4 Bd6 Bxd6 Qxd6 Qc2 g6 e3 Bf5 Bd3 Bxd3
- Fascia: 82131 partite; vince il Bianco 49.9%, patta 5.0%, vince il Nero 45.0%
- Mosse più giocate: Bg5 50.1%, Nf3 22.7%, Bf4 8.4%, e3 7.1%, g3 4.8%
- La tua mossa: **Bg5** (regola: identita)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Positional Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 38,1% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:f8e7]], che compare nel 41,5% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:10]], che lasciando c7 apre la strada alla donna in d8 [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [4] {"openingId":"ac2e87c49e","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1g5"} [7] {"a":"c1g5","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":38.13866721940097,"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"level":2,"percent":41.47387226440375,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [10] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [11] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 82: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.22: e4 Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+
  - +0.20: Nf3 c5 e4 Nxc3 bxc3 cxd4 cxd4 Bb4+ Bd2 Bxd2+
  - +0.07: e3 c5 Bd3 Nc6 Nf3 Be7 Nxd5 Qxd5 O-O O-O
  - +0.06: g3 c5 Nf3 Nxc3 bxc3 cxd4 cxd4 Bb4+ Bd2 Bxd2+
  - 0.00: Rb1 c5 e4 Nb4 d5 exd5 a3 d4 axb4 dxc3
- Fascia: 21193 partite; vince il Bianco 53.8%, patta 5.0%, vince il Nero 41.2%
- Mosse più giocate: e4 64.1%, Nxd5 15.4%, Nf3 12.3%, e3 2.5%, a3 1.5%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e2e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 64,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d5c3]], compare nel 77,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [6] {"a":"e2e4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":64.06832444675129,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"level":3,"percent":77.92925571112748,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5c3"} [9] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"}

## Posizione 83: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.53: Qb3 Qb6 c5 Qxb3 axb3 h6 e3 g5 b4 Bg7
  - +0.40: cxd5 cxd5 Qb3 Bc8 Bg5 e6 e3 Nc6 Bb5 Bd7
  - +0.24: Nh4 Be6 cxd5 cxd5 Bf4 Qb6 Rb1 Nc6 e3 h6
  - +0.23: e3 e6 Nh4 Bg6 Be2 Be7 O-O Nbd7 g3 a6
  - +0.20: g3 e6 Qb3 Qb6 c5 Qxb3 axb3 Be7 Bf4 Nbd7
- Fascia: 46413 partite; vince il Bianco 50.4%, patta 4.8%, vince il Nero 44.7%
- Mosse più giocate: Bg5 25.0%, e3 20.7%, Bf4 20.5%, cxd5 14.1%, Qb3 9.5%
- La tua mossa: **Qb3** (regola: migliore)
  - Base (mossa): Con questa mossa la donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa la donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d1b3]] si vede nel 9,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d8b6]], compare nel 30,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1b3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1b3"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [5] {"a":"d1b3","b":"c4d5","distacco":"minimo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":9.540430482838861,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d1b3"} [7] {"level":3,"percent":30.54054054054054,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d8b6"}

## Posizione 84: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bg4

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.85: Ne5 Bc8 cxd5 cxd5 Bg5 e6 e3 Be7 Bd3 Bd7
  - +0.56: Qb3 Qb6 Ne5 Be6 c5 Qxb3 axb3 g6 b4 Bg7
  - +0.52: h4 Nbd7 cxd5 Nxd5 e4 Nxc3 bxc3 e5 Be2 Qa5
  - +0.43: h3 Bxf3 gxf3 dxc4 e4 b5 a4 e6 axb5 cxb5
  - +0.39: cxd5 Bxf3 gxf3 cxd5 Qb3 Qd7 Bg5 e6 O-O-O Be7
- Fascia: 30230 partite; vince il Bianco 52.3%, patta 4.5%, vince il Nero 43.1%
- Mosse più giocate: e3 28.6%, Ne5 19.1%, Bg5 15.7%, h3 11.7%, Bf4 10.2%
- La tua mossa: **Ne5** (regola: punizione)
  - Base (mossa): Il cavallo in e5 difende il pedone in c4, che il pedone in d5 attacca, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo in e5 difende il pedone in c4, che il pedone in d5 attacca, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1b3]], resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:f3e5]] si vede nel 19,1% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g4h5]]: la trovi nel 33,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4c8]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"n","da":"e5","pezzo":"p","stato":"attaccato"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"d1b3","distacco":"piccolo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.130003307972213,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":3,"percent":33.350515463917525,"pos":"rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4h5"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g4c8"}

## Posizione 85: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 e6

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: Bg5 h6 Bxf6 Qxf6 e3 g6 Qc2 Nd7 cxd5 exd5
  - +0.15: e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O Bd6
  - +0.03: cxd5 exd5 Bf4 Bf5 e3 Nbd7 Be2 Qb6 Qc1 h6
  - 0.00: g3 dxc4 Bg2 b5 Ne5 a6 O-O Bb7 b3 cxb3
  - 0.00: a4 Bb4 g3 Nbd7 Bg2 b6 O-O O-O Na2 Bd6
- Fascia: 64126 partite; vince il Bianco 50.5%, patta 5.1%, vince il Nero 44.4%
- Mosse più giocate: Bg5 51.3%, e3 17.3%, Bf4 10.5%, cxd5 7.8%, a3 4.0%
- La tua mossa: **Bg5** (regola: migliore)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 51,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 58,1% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":3,"percent":58.09028980487242,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 86: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Nc6

- FEN: `r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +1.50: e4 Nb6 d5 Nb8 a4 e6 a5 N6d7 dxe6 fxe6
  - +0.64: a3 Bf5 Nbd2 Nf6 e3 e6 Bb5 Bd6 Qe2 Ne4
  - +0.44: Nbd2 Nb6 e3 g6 Bb5 Bd7 a4 Bg7 a5 Nc8
- Fascia: 8979 partite; vince il Bianco 63.7%, patta 3.8%, vince il Nero 32.5%
- Mosse più giocate: e4 77.8%, Nc3 11.7%, e3 4.4%, g3 3.0%, a3 1.2%
- La tua mossa: **e4** (regola: punizione)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:3]]. Il pedone in e4 controlla la casa f5: se l'alfiere in c8 si mette lì, può essere preso [[f:4]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], che resta più indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e4]] compare nel 65,4% delle partite [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:d5f6]]: la trovi nel 55,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d5b6]] [[f:10]], che mette al sicuro il cavallo [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [5] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"a2a3","distacco":"sensibile","pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":65.4054054054054,"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"level":2,"percent":55.160796324655436,"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5f6"} [10] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d5b6"} [11] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"e4","con":"p","da":"d5","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5b6"}

## Posizione 87: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 e6

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.81: e4 Bb4+ Bd2 Bxd2+ Qxd2 Nb6 Be2 Bd7 O-O O-O
  - +0.61: a3 c5 e4 Nf6 Nc3 cxd4 Qxd4 Be7 e5 Nd5
  - +0.42: h3 c5 e4 Nf6 Nc3 cxd4 Qxd4 Qxd4 Nxd4 a6
- Fascia: 5504 partite; vince il Bianco 58.8%, patta 4.0%, vince il Nero 37.2%
- Mosse più giocate: e4 64.2%, Nc3 18.0%, e3 5.3%, g3 4.7%, a3 3.5%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e2e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 64,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d5f6]], compare nel 41,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [6] {"a":"e2e4","b":"a2a3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":64.17151162790698,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"level":3,"percent":41.26309827244407,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5f6"} [9] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d5f6"}

## Posizione 88: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Bg4

- FEN: `rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +1.16: Ne5 Bh5 g4 f6 Qa4+ c6 gxh5 fxe5 dxe5 Nd7
  - +0.68: Nc3 Nxc3 bxc3 Nd7 Rb1 e5 Qc2 Be7 h3 Bxf3
  - +0.65: e4 Nb6 Be2 Bxf3 Bxf3 e5 d5 Bc5 O-O O-O
  - +0.56: a3 Nd7 e4 N5b6 Be2 Bxf3 Bxf3 e5 d5 Bd6
  - +0.56: Qb3 Nb6 Nc3 Bxf3 gxf3 e6 a3 c5 dxc5 Bxc5
- Fascia: 3022 partite; vince il Bianco 58.6%, patta 3.8%, vince il Nero 37.6%
- Mosse più giocate: e4 40.4%, Ne5 36.7%, e3 8.1%, Nc3 5.4%, h3 2.3%
- La tua mossa: **Ne5** (regola: migliore)
  - Base (mossa): Il cavallo in e5 attacca l'alfiere in g4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il cavallo in e5 attacca l'alfiere in g4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:f3e5]] compare nel 36,7% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:g4h5]], compare nel 34,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"b1c3","distacco":"piccolo","pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":36.66446062210456,"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":3,"percent":34.146341463414636,"pos":"rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4h5"} [8] {"pos":"rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4h5"}

## Posizione 89: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O

- FEN: `rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.22: Nc3 d5 cxd5 Nxd5 Bc4 Nxc3 bxc3 c5 O-O Qc7
  - +0.21: Be2 d6 Nc3 e5 O-O e4 Nd2 Re8 b4 h5
  - +0.10: h3 d6 Be2 e5 Nc3 a5 O-O Qe7 dxe5 dxe5
  - 0.00: a3 c5 dxc5 a5 Be2 Ne4 Qd5 Nf6
- Fascia: 16419 partite; vince il Bianco 44.6%, patta 5.3%, vince il Nero 50.0%
- Mosse più giocate: Nc3 43.3%, Bd3 22.3%, Be2 17.2%, Nbd2 3.9%, b3 2.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 43,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 65,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1e2","distacco":"minimo","pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.30958036421219,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":65.3171196948021,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d5"}

## Posizione 90: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.31: Nc3 O-O Be2 Na6 O-O Re8 a3 e5 dxe5 dxe5
  - +0.29: Be2 O-O Nc3 Na6 O-O Re8 a3 e5 dxe5 dxe5
  - +0.15: h3 O-O Nc3 e5 Be2 a5 O-O Qe7 dxe5 dxe5
- Fascia: 16872 partite; vince il Bianco 45.3%, patta 5.1%, vince il Nero 49.6%
- Mosse più giocate: Nc3 43.9%, Bd3 18.8%, Be2 16.7%, Nbd2 4.6%, b3 3.2%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1e2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 43,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e8g8]], compare nel 67,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1e2","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.859649122807014,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":67.20526362903948,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 91: 1. d4 e6 2. e4 d5 3. Nc3 c5 4. exd5 exd5

- FEN: `rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.92: dxc5 Bxc5 Bb5+ Nd7 Qxd5 Qe7+ Qe4 a6 Be2 Ngf6
  - +0.87: Bb5+ Nc6 dxc5 Be6 Be3 Nh6 Bd4 Nf5 Nf3 Be7
  - +0.40: Nge2 Nf6 Be3 c4 Bg5 Nbd7 g3 h6 Bf4 Bb4
  - +0.32: Be3 c4 a3 Na6 g3 Nc7 Bg2 Bd6 Nge2 Ne7
  - +0.25: Bf4 Nf6 Nb5 Na6 Nf3 Be7 Be2 O-O O-O Bd7
- Fascia: 29464 partite; vince il Bianco 57.5%, patta 4.0%, vince il Nero 38.4%
- Mosse più giocate: dxc5 43.3%, Nf3 26.4%, Bb5+ 17.1%, Be3 4.6%, Qe2+ 3.8%
- La tua mossa: **dxc5** (regola: migliore)
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1b5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d4c5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 43,3% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8c5]], compare nel 71,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4c5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4c5"} [3] {"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d4c5"} [5] {"a":"d4c5","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.30708661417323,"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [7] {"level":3,"percent":71.25506072874494,"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 92: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: f4 c5 Nf3 cxd4 Nb5 Qa5+ Bd2 Qb6 Nbxd4 Nc6
  - +0.24: Be3 c5 f4 cxd4 Qxd4 Nc6 Qd2 f6 exf6 Nxf6
  - +0.14: Nce2 c5 c3 Nc6 Nf3 Be7 a3 O-O Nf4 Qa5
- Fascia: 48894 partite; vince il Bianco 45.4%, patta 4.0%, vince il Nero 50.6%
- Mosse più giocate: Nf3 48.4%, f4 25.6%, Bd3 5.9%, Bb5 5.0%, a3 3.2%
- La tua mossa: **f4** (regola: migliore)
  - Base (mossa): Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:f2f4]] compare nel 25,6% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c7c5]], che compare nel 77,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [4] {"a":"f2f4","b":"c1e3","distacco":"minimo","pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":25.588006708389578,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f2f4"} [6] {"level":3,"percent":77.38907849829351,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [7] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 93: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5

- FEN: `r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +1.15: Bf4 Nxf3+ gxf3 c6 Qd2 Nf6 e4 d5 O-O-O dxe4
  - +1.08: e4 c6 Nxe5 Qxe5 f4 Qe6 Bd3 Nf6 O-O d6
  - +0.83: Nd5 Nxf3+ gxf3 Qd8 e4 c6 Nc3 Nf6 Be3 d6
- Fascia: 38933 partite; vince il Bianco 53.7%, patta 4.7%, vince il Nero 41.6%
- Mosse più giocate: Nxe5 62.0%, e4 13.2%, Bf4 7.7%, Nd5 6.9%, e3 5.7%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c1f4]] si gioca nel 7,7% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e5f3]], compare nell'88,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"e2e4","distacco":"minimo","pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":7.6849973030591014,"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":3,"percent":88.05253042921204,"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5f3"} [9] {"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e5f3"}

## Posizione 94: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: a6 a4 c5 Bxc4 Nc6 O-O Be7 Qe2 cxd4 Rd1
  - +0.07: c5 Bxc4 a6 Bb3 b5 O-O Bb7 e4 cxd4 Nxd4
  - +0.24: Nbd7 Bxc4 a6 a4 c5 O-O Qc7 Qe2 Bd6 dxc5
- Fascia: 4777 partite; vince il Bianco 56.5%, patta 3.7%, vince il Nero 39.8%
- Mosse più giocate: Bb4 44.3%, Nc6 11.3%, Be7 9.7%, a6 7.1%, c5 6.5%
- Avversario: **Bb4** (44.3%, 2117 partite, solida)
  - Base (mossa): L'alfiere nero esce in b4 e inchioda il tuo cavallo in c3 contro il re [[f:1]][[f:2]]. La tua risposta è [[l:Q:f1c4]] [[f:3]][[f:4]].
  - Approfondita: Un'inchiodatura in piena regola: dietro il cavallo in c3 c'è il tuo re in e1 [[f:2]]. Con la stessa mossa il Nero si avvicina all'arrocco corto [[f:5]]. La tua mossa è [[l:Q:f1c4]], con l'alfiere che prende in c4 [[f:4]]. Per l'analisi il Nero aveva anche [[l:P:a7a6]], di poco davanti [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"level":3,"percent":71.32101300479124,"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [4] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [5] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [7] {"a":"a7a6","b":"f8b4","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"}

## Posizione 95: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.26: c6 e3 Nbd7 Nf3 Be7 Bd3 O-O Qc2 h6 Bh4
  - +0.28: Bb4 e3 h6 Bh4 g5 Bg3 Ne4 Ne2 h5 h3
  - +0.28: Be7 e3 c6 Bd3 Nbd7 Nf3 O-O Qc2 h6 Bh4
  - +0.29: Nbd7 e3 c6 Nf3 Be7 Bd3 O-O Qc2 h6 Bh4
- Fascia: 41760 partite; vince il Bianco 51.7%, patta 4.9%, vince il Nero 43.3%
- Mosse più giocate: Be7 45.8%, c6 15.9%, Bb4 15.4%, Be6 8.0%, Nbd7 4.8%
- Avversario: **Be7** (45.8%, 19110 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 45,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e2e3]], compare nel 54,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":45.76149425287356,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":3,"percent":54.886743073729804,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 96: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5 5. e4

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.20: Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2
  - +0.89: Nf6 Nf3 a6 Bf4 c5 d5 exd5 e5 Ne4 Nxe4
  - +0.91: Nb6 Nf3 Be7 Be3 O-O Be2 c5 dxc5 N6d7 Nb5
  - +1.54: Ne7 Be3 Nd7 Qc2 Nc6 a3 e5 dxe5 Ndxe5 Rd1
- Fascia: 13570 partite; vince il Bianco 56.6%, patta 4.7%, vince il Nero 38.7%
- Mosse più giocate: Nxc3 77.9%, Nf6 11.6%, Nb6 8.3%, Nb4 1.0%, Ne7 0.6%
- Avversario: **Nxc3** (77.9%, 10575 partite, solida)
  - Base (mossa): Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d5f6]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d5c3]] compare nel 77,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b2c3]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"} [5] {"a":"d5c3","b":"d5f6","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":77.92925571112748,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5c3"} [7] {"level":3,"percent":99.96216062813357,"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 97: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5 5. Qb3

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.56: Qb6 c5 Qxb3 axb3 h6 b4 g5 e3 Bg7 b5
  - +0.76: Bc8 Bf4 dxc4 Qxc4 Bf5 g3 e6 Bg2 Nd5 e4
  - +1.08: Nbd7 Qxb7 Rc8 e3 e6 c5 a5 Ba6 Rc7 Qb3
  - +1.30: dxc4 Qxb7 Nbd7 Qxc6 Rc8 Qa4 e6 Ne5 Be7 Nxd7
  - +1.36: Qc8 cxd5 cxd5 Nxd5 Nxd5 Qxd5 Nc6 e3 e6 Qb3
- Fascia: 4440 partite; vince il Bianco 56.8%, patta 4.8%, vince il Nero 38.4%
- Mosse più giocate: Qb6 30.5%, b6 22.7%, Qc7 21.4%, Qd7 8.2%, e6 8.0%
- Fine della linea: copertura

## Posizione 98: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bg4 5. Ne5

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.87: Bc8 cxd5 cxd5 Bf4 e6 e3 Be7 Bd3 Nfd7 Nf3
  - +0.91: Be6 cxd5 Nxd5 e4 Nxc3 bxc3 Nd7 Nc4 b5 Ne3
  - +1.01: Bd7 Bf4 Bc8 e3 Nbd7 Qc2 e6 Be2 Bb4 O-O
  - +1.33: h5 cxd5 Nxd5 Nxg4 hxg4 e4 Nxc3 bxc3 e5 Rb1
  - +1.41: Qc8 f3 Be6 e4 dxe4 fxe4 g6 Be2 Bg7 O-O
- Fascia: 5820 partite; vince il Bianco 58.8%, patta 3.6%, vince il Nero 37.6%
- Mosse più giocate: Bh5 33.4%, Bf5 24.2%, e6 18.5%, Nbd7 12.6%, Be6 5.4%
- Fine della linea: copertura

## Posizione 99: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 e6 5. Bg5

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.14: h6 Bxf6 Qxf6 e3 Nd7 Be2 Be7 O-O O-O Rc1
  - +0.24: Be7 e3 O-O Qc2 Nbd7 cxd5 Nxd5 Bxe7 Qxe7 Nxd5
  - +0.26: Nbd7 cxd5 exd5 Qc2 Be7 e3 O-O Bd3 h6 Bh4
- Fascia: 43305 partite; vince il Bianco 50.9%, patta 5.1%, vince il Nero 44.0%
- Mosse più giocate: Be7 58.1%, Nbd7 14.3%, h6 11.9%, Bb4 8.0%, dxc4 2.8%
- Fine della linea: copertura

## Posizione 100: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Nc6 5. e4

- FEN: `r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +1.23: Nb6 d5 Nb8 a4 a5 Nc3 e6 Be3 Bb4 Bb5+
  - +1.34: Nf6 Nc3 e6 a3 a6 Be3 Ng4 Bf4 Ne7 h3
  - +3.29: Ndb4 d5 Bg4 a3 e6 axb4 exd5 exd5 Nxb4 Nc3
  - +3.43: Bg4 exd5 Qxd5 Be2 Qf5 Nc3 O-O-O Be3 e5 d5
  - +3.58: e5 exd5 Qxd5 Nc3 Bb4 Bd2 Bxc3 Bxc3 exd4 Nxd4
- Fascia: 6979 partite; vince il Bianco 66.0%, patta 3.6%, vince il Nero 30.4%
- Mosse più giocate: Nf6 52.8%, Nb6 35.0%, Ndb4 9.1%, Nf4 1.6%, Bg4 0.7%
- Fine della linea: copertura

## Posizione 101: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 e6 5. e4

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.89: Nf6 Nc3 c5 d5 exd5 exd5 a6 Bf4 Bd6 Qe2+
  - +0.89: Bb4+ Bd2 Bxd2+ Qxd2 Nb6 Nc3 Nc6 Be2 Bd7 O-O
  - +1.00: Nb6 Nc3 Bd6 Be2 Bd7 O-O Nc6 Re1 e5 d5
  - +1.61: Ne7 Be3 Nec6 a3 Bd6 e5 Bf8 Nc3 Nd7 Ng5
  - +1.63: Nb4 a3 N4c6 Nc3 Nd7 Bc4 Be7 O-O e5 Nd5
- Fascia: 3531 partite; vince il Bianco 61.9%, patta 3.8%, vince il Nero 34.3%
- Mosse più giocate: Nf6 41.3%, Nb6 28.9%, Bb4+ 20.5%, Nb4 4.2%, Ne7 3.9%
- Fine della linea: copertura

## Posizione 102: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Bg4 5. Ne5

- FEN: `rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +1.14: Bh5 Qb3 Nb6 Qh3 Bg6 Nxg6 fxg6 e3 Qd7 Qf3
  - +1.27: Bc8 e4 Nf6 Nc3 e6 Be3 Be7 Qc2 a6 O-O-O
  - +1.47: Bf5 Qb3 f6 e4 Bxe4 Qxb7 Nc3 Qb3 Bd5 Qxc3
  - +1.47: Be6 e4 Nf6 Nc3 g6 d5 Bc8 Qa4+ Nfd7 Nxd7
  - +1.53: h5 h3 Bf5 Qb3 e6 Qxb7 Bxb1 a3 Be4 Qxa8
- Fascia: 1107 partite; vince il Bianco 68.7%, patta 3.6%, vince il Nero 27.6%
- Mosse più giocate: Bh5 34.1%, Bf5 32.0%, Be6 15.3%, Nf6 5.2%, h5 4.5%
- Fine della linea: copertura

## Posizione 103: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3

- FEN: `rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d5 cxd5 Nxd5 Bc4 Nb6 Bb3 c5 O-O Bg4 h3
  - +0.10: d6 Be2 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1 Re8 Nd3
  - +0.16: a5 e4 d6 Be2 Na6 O-O e5 Be3 Qe7 c5
  - +0.21: e6 e4 d6 Be3 Ng4 Bg5 f6 Bd2 e5 h3
  - +0.24: Na6 Be2 d6 O-O Bf5 a3 e5 b4 c6 Qb3
- Fascia: 20970 partite; vince il Bianco 44.6%, patta 5.2%, vince il Nero 50.2%
- Mosse più giocate: d6 65.3%, d5 12.5%, c6 6.4%, b6 4.4%, e6 3.1%
- Avversario: **d6** (65.3%, 13697 partite, solida)
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Ora il cavallo in f3 non ha più libera la casa e5, controllata dal pedone in d6 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d7d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 65,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 38,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"d7d6","distacco":"minimo","pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":65.3171196948021,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":38.331823566302,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"}

## Posizione 104: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6 5. Nc3

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.21: O-O Be2 Bf5 O-O Ne4 Nxe4 Bxe4 d5 Bxf3 Bxf3
  - +0.25: Nbd7 Be2 O-O O-O e5 Qc2 Re8 dxe5 Nxe5 Nxe5
  - +0.25: c5 d5 e6 h3 O-O Bd3 Na6 a4 Nb4 e4
- Fascia: 22342 partite; vince il Bianco 46.0%, patta 4.8%, vince il Nero 49.1%
- Mosse più giocate: O-O 67.2%, Bg4 12.0%, Nbd7 7.5%, c6 3.6%, Nc6 2.2%
- Fine della linea: copertura

## Posizione 105: 1. d4 e6 2. e4 d5 3. Nc3 c5 4. exd5 exd5 5. dxc5

- FEN: `rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +1.11: Bxc5 Qxd5 Qe7+ Qe4 Nf6 Bb5+ Nbd7 Qxe7+ Kxe7 Bf4
  - +1.14: Nf6 Be3 Nc6 Bb5 Be7 Nge2 O-O Qd2 a6 Bxc6
  - +1.22: Be6 Be3 Nh6 Nf3 Nf5 Bg5 Be7 Qd2 O-O O-O-O
  - +1.27: Nc6 Qxd5 Be6 Qxd8+ Rxd8 Be3 Nh6 Nb5 Rd7 Nd6+
  - +1.37: d4 Bb5+ Nc6 Qe2+ Be6 Ne4 Qd5 Nh3 Nf6 Nxf6+
- Fascia: 12844 partite; vince il Bianco 58.5%, patta 4.0%, vince il Nero 37.5%
- Mosse più giocate: Bxc5 71.3%, Nf6 12.6%, d4 12.0%, Be6 2.2%, Nc6 1.2%
- Fine della linea: copertura

## Posizione 106: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: Be7 Nf3 c5 a3 O-O Be3 Nc6 dxc5 Nxc5 Be2
  - +0.44: c5 Nf3 Nc6 Be3 a6 Ne2 Qb6 Qc1 cxd4 Nexd4
  - +0.46: a6 Nce2 c5 c3 Be7 Nf3 Nc6 Be3 O-O Qc2
- Fascia: 12892 partite; vince il Bianco 51.1%, patta 4.2%, vince il Nero 44.7%
- Mosse più giocate: c5 77.4%, Bb4 6.1%, a6 3.7%, Be7 3.6%, Nc6 2.4%
- Fine della linea: copertura

## Posizione 107: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Bf4

- FEN: `r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +1.25: Nxf3+ gxf3 Qb4 Qd2 d6 e4 c6 O-O-O Be6 a3
  - +1.28: d6 Qd4 Nxf3+ gxf3 Qf6 Qc4 c6 O-O-O Be6 Qa4
  - +1.60: f6 e4 d6 Qd2 c6 O-O-O Nh6 Bxh6 Nxf3 gxf3
  - +3.35: Ng6 Nd5 Nxf4 Nxe7 Bxe7 e4 d6 e5 a6 g3
  - +4.53: c6 Bxe5 d6 Bf4 Nf6 Qd4 d5 O-O-O Bg4 h3
- Fascia: 3122 partite; vince il Bianco 56.0%, patta 3.6%, vince il Nero 40.5%
- Mosse più giocate: Nxf3+ 88.1%, d6 5.5%, Nc4 1.9%, Nc6 1.5%, f6 1.0%
- Avversario: **Nxf3+** (88.1%, 2749 partite, solida)
  - Base (mossa): Il Nero prende in f3 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Lasciando e5, la mossa apre la strada alla donna in e7 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Il Nero prende in f3 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Lasciando e5, la mossa apre la strada alla donna in e7 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e5f3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'88,1% delle partite [[f:7]]. Aspettati [[l:Q:g2f3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e5f3"} [2] {"kind":"scacco","params":{"da":"f3","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e5f3"} [3] {"kind":"apre","params":{"pezzi":"qe7"},"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e5f3"} [4] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e5f3"} [6] {"a":"e5f3","b":"d7d6","distacco":"minimo","pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":88.05253042921204,"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5f3"} [8] {"level":3,"percent":100,"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g2f3"} [9] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g2f3"}

## Posizione 108: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.42: Bxc4 O-O O-O c5 Qe2 cxd4 exd4 Nc6 Rd1 h6
  - +0.35: Qa4+ Nc6 Bxc4 O-O O-O Bd7 Qc2 Bd6 e4 e5
  - +0.20: Bd2 O-O Bxc4 b6 a3 Be7 O-O Bb7 Qe2 c5
- Fascia: 2922 partite; vince il Bianco 58.8%, patta 3.4%, vince il Nero 37.8%
- Mosse più giocate: Bxc4 71.3%, Bd2 10.3%, Qa4+ 7.3%, a3 6.4%, Ne5 1.9%
- La tua mossa: **Bxc4** (regola: migliore)
  - Base (mossa): Il tuo alfiere prende il pedone in c4 e il materiale torna uguale [[f:1]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:2]].
  - Approfondita: Recuperi il pedone del gambetto e intanto l'alfiere entra in gioco [[f:1]][[f:3]]. Da c4 controlla la casa d5 [[f:4]]. Ti avvicini anche all'arrocco corto [[f:2]]. Con [[l:P:d1a4]] la differenza sarebbe minima [[f:5]][[f:6]]. Per il Nero una possibile continuazione è [[l:Q:e8g8]] [[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"uguale","pezzo":"b","preso":"p","riprende":"no"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"d1a4","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/8/1bpP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 109: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7

- FEN: `rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.32: e3 O-O Bd3 h6 Bh4 c6 Qc2 Re8 Nge2 Nbd7
  - +0.24: Qc2 O-O e3 h6 Bh4 Re8 Nf3 c6 Bd3 Ne4
  - +0.18: Nf3 h6 Bxf6 Bxf6 e3 O-O Qb3 c6 Bd3 Nd7
  - +0.09: Rc1 Bf5 Bxf6 Bxf6 Qb3 c5 Qxd5 cxd4 Qxf5 dxc3
  - 0.00: h3 c5 e3 cxd4 exd4 h6 Bf4 Bf5 Bb5+ Nc6
- Fascia: 22162 partite; vince il Bianco 51.7%, patta 5.0%, vince il Nero 43.3%
- Mosse più giocate: e3 54.9%, Nf3 26.9%, Bxf6 7.8%, Qc2 3.3%, Qb3 2.3%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1c2]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 54,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e8g8]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1c2","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":54.886743073729804,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":43.31502582178867,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 110: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5 5. e4 Nxc3

- FEN: `rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.17: bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2 O-O
  - -2.38: Qc2 Nxa2 Rxa2 Nc6 Bb5 Bd7 Bxc6 Bxc6 Nf3 Bb4+
  - -3.11: Qd3 Na4 Nf3 Bb4+ Bd2 Bxd2+ Qxd2 Bd7 Bd3 Nb6
- Fascia: 10571 partite; vince il Bianco 55.8%, patta 4.9%, vince il Nero 39.3%
- Mosse più giocate: bxc3 100.0%, b3 0.0%
- La tua mossa: **bxc3** (regola: migliore)
  - Base (mossa): Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Lasciando b2, la mossa dà più spazio all'alfiere in c1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Lasciando b2, la mossa dà più spazio all'alfiere in c1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d1c2]], che resta più indietro [[f:5]][[f:6]]. [[l:P:b2c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 100% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 36,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"} [6] {"a":"b2c3","b":"d1c2","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":99.96216062813357,"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"level":3,"percent":36.40013966480447,"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 111: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.18: Be2 Bf5 O-O Ne4 Nxe4 Bxe4 d5 Bf5 Nd4 Bd7
  - +0.13: e4 e5 d5 a5 Bd3 Na6 Bc2 Nd7 h3 f5
  - +0.12: h3 e5 Be2 Na6 O-O c6 dxe5 dxe5 a3 e4
  - +0.11: Bd3 Re8 Be2 Bf5 Nd2 Bc8 b4 e5 dxe5 dxe5
- Fascia: 28702 partite; vince il Bianco 44.8%, patta 4.9%, vince il Nero 50.3%
- Mosse più giocate: Bd3 38.3%, Be2 32.4%, h3 6.0%, b3 3.9%, Bd2 3.8%
- La tua mossa: **Be2** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Semi-Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e3e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:f1e2]] si vede nel 32,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:b8d7]], che compare nel 28,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"openingId":"db6e398566","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"nome"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"e3e4","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":32.429795833042995,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"frequenza","uci":"f1e2"} [8] {"level":3,"percent":28.388770499397758,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"}

## Posizione 112: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Bf4 Nxf3+

- FEN: `r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +1.31: gxf3 Qb4 Qd2 d6 e4 c6 O-O-O Be6 Bxd6 Qxd6
- Fascia: 2749 partite; vince il Bianco 54.6%, patta 3.7%, vince il Nero 41.6%
- Mosse più giocate: gxf3 100.0%
- La tua mossa: **gxf3** (regola: migliore)
  - Base (mossa): Il Bianco prende in f3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il Bianco prende in f3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:4]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]]. È anche la mossa migliore in questa posizione [[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:g2f3]] compare nel 100% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 31,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7b4]] [[f:9]], che attacca insieme l'alfiere in f4, che nessun pezzo protegge, e il pedone in b2, che nessun pezzo protegge [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f3","pezzo":"p"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [3] {"kind":"para-scacco","params":{"a":"f3","modo":"prende","pezzo":"p"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [4] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [5] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g2f3"} [7] {"level":3,"percent":100,"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g2f3"} [8] {"level":3,"percent":31.609613983976693,"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","type":"migliore","uci":"e7b4"} [10] {"kind":"doppio-attacco","params":{"casa1":"f4","casa2":"b2","chi":"","chiPezzo":"","con":"q","da":"b4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","type":"effetto","uci":"e7b4"}

## Posizione 113: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4

- FEN: `rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.38: O-O Qe2 b6 O-O Bb7 Rd1 Nbd7 Bd2 Qe7 a3
  - +0.43: c5 Qe2 O-O O-O Nbd7 a3 Ba5 Rd1 a6 dxc5
  - +0.50: Nbd7 O-O O-O Qe2 c5 a3 Ba5 Rd1 a6 dxc5
  - +0.53: Bd7 O-O c5 a3 Bxc3 bxc3 O-O a4 Qc7 Bd3
  - +0.54: h6 O-O O-O Qe2 Nc6 h3 Qe7 a3 Bd6 Nd2
- Fascia: 7864 partite; vince il Bianco 59.5%, patta 3.7%, vince il Nero 36.7%
- Mosse più giocate: O-O 35.4%, Ne4 24.0%, Bxc3+ 20.6%, Nc6 9.4%, c5 1.7%
- Avversario: **O-O** (35.4%, 2782 partite, solida)
  - Base (mossa): Il Nero fa l'arrocco corto: il re in g8, la torre in f8 [[f:1]]. La tua risposta è [[l:Q:e1g1]] [[f:2]][[f:3]].
  - Approfondita: Il re nero si mette al riparo, con la torre in f8 accanto [[f:1]]. La tua mossa è [[l:Q:e1g1]]: arrocchi anche tu [[f:3]]. Così anche il tuo re lascia il centro, con la torre in f1 accanto [[f:3]]. Per l'analisi il Nero aveva quasi allo stesso livello [[l:P:c7c5]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"level":3,"percent":70.70995362112022,"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [3] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e8g8"} [5] {"a":"e8g8","b":"c7c5","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 114: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3

- FEN: `rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: O-O Bd3 h6 Bh4 Re8 Nge2 a5 h3 c6 Rc1
  - +0.32: h6 Bh4 O-O Bd3 c6 Nge2 Nbd7 O-O Ne4 Bxe7
  - +0.35: c6 Bd3 Nbd7 Nf3 O-O h3 Ne4 Bf4 Ndf6 Qc2
  - +0.37: Nbd7 Nf3 c6 Bd3 O-O h3 Ne4 Bf4 Ndf6 Ne5
  - +0.38: Bg4 Qc2 O-O h3 Be6 Nf3 h6 Bh4 Ne8 Bg3
- Fascia: 12199 partite; vince il Bianco 53.8%, patta 5.0%, vince il Nero 41.2%
- Mosse più giocate: O-O 43.3%, h6 18.0%, c6 13.3%, Nc6 5.6%, Bf5 4.4%
- Fine della linea: copertura

## Posizione 115: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3

- FEN: `rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.14: c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2 O-O Bc4
  - +0.40: Nd7 Rb1 c5 Bd3 Be7 Nf3 cxd4 cxd4 b6 Qe2
  - +0.57: a6 Bd3 c5 Nf3 Be7 d5 O-O O-O b5 c4
  - +0.70: Be7 Qg4 g6 Bc4 c5 Nf3 cxd4 cxd4 Qc7 Bd2
- Fascia: 11456 partite; vince il Bianco 55.7%, patta 4.9%, vince il Nero 39.4%
- Mosse più giocate: Be7 36.4%, Nc6 20.0%, c5 17.0%, c6 5.2%, b6 4.1%
- Fine della linea: copertura

## Posizione 116: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.14: Bf5 Nd2 Bd7 e4 a5 Nf3 e5 Be3 Ng4 Bg5
  - +0.14: e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5 Ne4 Nxe4 Bxe5 Nc3
  - +0.21: e6 O-O c5 Re1 Nc6 h3 Re8 a3 Rb8 d5
- Fascia: 10793 partite; vince il Bianco 47.5%, patta 5.4%, vince il Nero 47.1%
- Mosse più giocate: Nbd7 28.4%, Bg4 13.9%, Nc6 11.9%, c5 10.9%, Re8 9.2%
- Fine della linea: copertura

## Posizione 117: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Bf4 Nxf3+ 6. gxf3

- FEN: `r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +1.42: Qb4 Qd2 d6 e4 c6 O-O-O Be6 Rg1 O-O-O a3
  - +1.42: c6 Qd2 d5 O-O-O Nf6 e4 dxe4 fxe4 Be6 Be2
  - +1.55: d6 e4 Be6 Qd4 a6 h4 Qd7 h5 Ne7 O-O-O
  - +1.72: Qc5 e4 c6 Qd2 d6 Rg1 Be6 O-O-O Nf6 Rg5
  - +1.76: Qd8 Qd4 d6 O-O-O a6 e4 Be6 h4 Ne7 Nd5
- Fascia: 2746 partite; vince il Bianco 54.6%, patta 3.8%, vince il Nero 41.7%
- Mosse più giocate: d6 31.6%, Qb4 25.1%, Nf6 20.0%, c6 12.2%, Qd8 2.3%
- Fine della linea: copertura

## Posizione 118: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O

- FEN: `rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.42: O-O c5 Qe2 cxd4 exd4 h6 Rd1 Nc6 Rd3 Bd7
  - +0.40: Qe2 c5 O-O cxd4 exd4 h6 Rd1 Nc6 h3 Na5
  - +0.39: a3 Bxc3+ bxc3 b6 Bd3 Bb7 O-O c5 Re1 Be4
  - +0.38: Bd3 c5 a3 Ba5 O-O h6 Na4 cxd4 b4 Bc7
  - +0.28: Qc2 b6 O-O Bb7 Rd1 Nbd7 d5 Bxc3 dxe6 Bb4
- Fascia: 2803 partite; vince il Bianco 59.0%, patta 3.6%, vince il Nero 37.4%
- Mosse più giocate: O-O 70.7%, a3 13.4%, Bd2 7.6%, Qc2 2.9%, Bd3 1.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Arrocco corto: il re in g1 e la torre in f1 [[f:1]]. Il re va al riparo e la torre si avvicina al centro.
  - Approfondita: Con l'arrocco il re si sposta di lato, con la torre in f1 accanto [[f:1]]. Una mossa sola sistema re e torre [[f:1]]. Resta sul tavolo anche [[l:P:d1e2]], quasi allo stesso livello [[f:2]][[f:3]]. Il Nero può rispondere con [[l:Q:b7b6]]: lasciando b7, il pedone libera la strada all'alfiere in c8 [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"} [3] {"a":"e1g1","b":"d1e2","distacco":"minimo","pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [4] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"migliore","uci":"b7b6"} [5] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"effetto","uci":"b7b6"}

## Posizione 119: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O

- FEN: `rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.44: b6 a3 Bxc3 bxc3 Bb7 Bd3 c5 Re1 Ne4 Qc2
  - +0.52: c5 Qe2 Nc6 a3 Ba5 Rd1 Qe7 Ne5 Nxe5 dxe5
  - +0.63: Bd7 a3 Bxc3 bxc3 c5 a4 Qc7 Ba3 Rc8 Nd2
  - +0.64: Nbd7 Qe2 c5 a3 Ba5 Rd1 a6 dxc5 Bxc3 c6
  - +0.66: h6 Qe2 Nc6 Rd1 Qe7 a3 Bd6 Nh4 Nd5 g3
- Fascia: 1989 partite; vince il Bianco 59.3%, patta 3.4%, vince il Nero 37.3%
- Mosse più giocate: Nc6 27.2%, Bxc3 15.8%, a6 14.9%, b6 9.6%, c6 7.5%
- Avversario: **Nc6** (27.2%, 542 partite, solida)
  - Base (mossa): Il cavallo nero esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:f1e1]] [[f:3]].
  - Approfondita: Il Nero mette in campo un cavallo che guarda il centro [[f:1]][[f:2]]. Nel repertorio tocca alla torre. La tua risposta è [[l:Q:f1e1]] [[f:3]]. Per l'analisi il Nero aveva di poco meglio in [[l:P:b7b6]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [4] {"pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","type":"migliore","uci":"b7b6"} [5] {"a":"b7b6","b":"b8c6","distacco":"piccolo","pos":"rnbq1rk1/ppp2ppp/4pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 b - -","secondo":false,"type":"confronto"}

## Posizione 120: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6

- FEN: `r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.71: Re1 a6 e4 e5 d5 Na5 Bf1 Re8 Bd2 b6
  - +0.68: Qc2 h6 Rd1 Qe7 a3 Bd6 b4 e5 b5 Na5
  - +0.63: Bb5 Bd7 a3 Bxc3 bxc3 Ne7 a4 c5 Bd3 Bc6
  - +0.53: Qe2 Bd6 Rd1 Qe8 Nb5 a6 Nxd6 cxd6 h3 e5
  - +0.52: h3 b6 Bd2 Bb7 Qe2 Ne7 a3 Bxc3 Bxc3 Ne4
- Fascia: 2654 partite; vince il Bianco 58.7%, patta 3.7%, vince il Nero 37.6%
- Mosse più giocate: a3 46.2%, Qc2 10.9%, Bd2 10.6%, Bd3 6.5%, Re1 6.4%
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): La tua torre si mette in e1, sulla colonna del pedone in e3. Per l'analisi è la prima scelta [[f:1]].
  - Approfondita: Una mossa calma, con la torre che lascia f1 per e1. Si può giocare anche [[l:P:d1c2]]: per l'analisi la differenza è minima [[f:1]][[f:2]]. Il Nero può rispondere con [[l:Q:c6e7]] [[f:3]]. Da e7 il cavallo controlla la casa d5 [[f:4]].
  - Fatti: [1] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -","type":"migliore","uci":"f1e1"} [2] {"a":"f1e1","b":"d1c2","distacco":"minimo","pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [3] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"migliore","uci":"c6e7"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"effetto","uci":"c6e7"}

## Posizione 121: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6 8. Re1

- FEN: `r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.67: Ne7 a3 Bxc3 bxc3 c5 e4 b6 Bd3 h6 e5
  - +0.70: a6 e4 e5 d5 Na5 Bf1 Bd6 Bg5 h6 Bh4
  - +0.70: Bd6 Bb5 Nd7 Ne4 Ne7 Nxd6 cxd6 e4 h6 b3
  - +0.75: Nd5 Qc2 Bd6 Ne4 f5 Nxd6 cxd6 Bd2 Nf6 b4
  - +0.80: h6 e4 e5 d5 Na5 Bf1 Re8 Bd2 b6 Rc1
- Fascia: 171 partite; vince il Bianco 64.3%, patta 1.8%, vince il Nero 33.9%
- Mosse più giocate: a6 25.7%, Re8 16.4%, Bxc3 10.5%, Ne4 9.4%, b6 6.4%
- Avversario: **a6** (25.7%, 44 partite, solida)
  - Base (mossa): Il pedone nero in a6 controlla la casa b5 e la toglie al tuo cavallo in c3 [[f:1]]. La tua risposta è [[l:Q:e3e4]] [[f:2]][[f:3]].
  - Approfondita: Un passetto sul lato: il cavallo in c3 non ha più libera la casa b5 [[f:1]]. La tua mossa è [[l:Q:e3e4]]: un pedone che occupa il centro [[f:3]]. Il Nero ha mosso sul lato, tu rispondi al centro [[f:3]][[f:1]]. La prima scelta dell'analisi per il Nero era [[l:P:c6e7]], con una differenza minima [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"migliore","uci":"e3e4"} [3] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [4] {"pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","type":"migliore","uci":"c6e7"} [5] {"a":"c6e7","b":"a7a6","distacco":"minimo","pos":"r1bq1rk1/ppp2ppp/2n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 b - -","secondo":true,"type":"confronto"}

## Posizione 122: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6 8. Re1 a6

- FEN: `r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.76: e4 e5 d5 Na5 Bf1 Bd6 Bg5 b5 Bh4 h6
  - +0.65: h3 Bd6 e4 e5 d5 Ne7 a4 b6 Bf1 h6
  - +0.60: Bb3 Bd6 e4 e5 dxe5 Nxe5 Bf4 Nxf3+ Qxf3 Bg4
- Fascia: 54 partite; vince il Bianco 61.1%, patta 5.6%, vince il Nero 33.3%
- Mosse più giocate: e4 46.3%, a3 37.0%, Bb3 5.6%, Bd3 5.6%, Bd2 3.7%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il tuo pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, apre la strada all'alfiere in c1 [[f:3]].
  - Approfondita: Ti allarghi al centro: il pedone in e4 si affianca a quello in d4 e guarda d5 [[f:1]][[f:2]]. La casa e3 si libera e anche l'alfiere in c1 ha finalmente strada [[f:3]]. Tra questa mossa e [[l:P:h2h3]] l'analisi vede una differenza minima [[f:4]][[f:5]]. Il Nero può reagire con [[l:Q:e6e5]], che sfida il pedone in d4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"effetto","uci":"e3e4"} [4] {"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","type":"migliore","uci":"e3e4"} [5] {"a":"e3e4","b":"h2h3","distacco":"minimo","pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBP4/2N1PN2/PP3PPP/R1BQR1K1 w - -","secondo":true,"type":"confronto"} [6] {"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBPP3/2N2N2/PP3PPP/R1BQR1K1 b - -","type":"migliore","uci":"e6e5"} [7] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBPP3/2N2N2/PP3PPP/R1BQR1K1 b - -","type":"effetto","uci":"e6e5"}

## Posizione 123: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3 Bb4 6. Bxc4 O-O 7. O-O Nc6 8. Re1 a6 9. e4

- FEN: `r1bq1rk1/1pp2ppp/p1n1pn2/8/1bBPP3/2N2N2/PP3PPP/R1BQR1K1 b - -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.80: e5 d5 Na5 Bf1 Bd6 Bg5 h6 Bh4 b5 h3
  - +1.02: Ne7 Bd3 h6 a3 Bxc3 bxc3 c5 e5 Nfd5 Bd2
  - +1.09: h6 Bb3 Ne7 a3 Ba5 Bc2 Ng6 b4 Bb6 h3
  - +1.29: b5 Bb3 Ne7 Bc2 Ng6 e5 Nd5 Ng5 Nxc3 Qh5
  - +1.40: Ba5 Bb3 h6 e5 Nd5 Qd3 Nde7 Rd1 Nb4 Qe4
- Fascia: 25 partite; vince il Bianco 64.0%, patta 8.0%, vince il Nero 28.0%
- Mosse più giocate: b5 76.0%, Bxc3 12.0%, Ba5 4.0%, Na5 4.0%, h6 4.0%
- Fine della linea: dati-insufficienti
