# Scheda dei fatti: Queen's Gambit (Bianco, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w4-queen-s-gambit` (classica-tattica), albero `w4-queen-s-gambit`
- Metriche: solidità -3 cp, popolarità 11.6%, posizioni da imparare 115, copertura alla mossa 5 42.8%, S 0.16, T 0.14
- Pro: Meno da studiare: le posizioni da imparare sono 115, contro 161 di «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"w4-queen-s-gambit","type":"metrica","value":115} [2] {"metric":"theoryLoad","treeId":"w4-italian-game","type":"metrica","value":161}
- Pro: Più occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 14%, contro una del 5% per «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1354814281344393} [2] {"metric":"T","treeId":"w4-italian-game","type":"metrica","value":0.054404877565257775}
- Contro: Scelta meno comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 12%, contro una del 18% per «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1161278815335242} [2] {"metric":"popularity","treeId":"w4-italian-game","type":"metrica","value":0.17718150729023743}
- Contro: Meno prevedibile: solo il 43% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 60% di «Partita Italiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w4-queen-s-gambit","type":"metrica","value":0.42837134056941395} [2] {"metric":"coverage5","treeId":"w4-italian-game","type":"metrica","value":0.6011256585904777}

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
- `explorer-l4`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:01.409Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l4`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:01.409Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 33023871 partite; vince il Bianco 49.0%, patta 5.8%, vince il Nero 45.2%
- Mosse più giocate: e4 60.8%, d4 27.1%, c4 3.9%, Nf3 3.3%, f4 1.2%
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
- Fascia: 8936602 partite; vince il Bianco 49.4%, patta 6.2%, vince il Nero 44.4%
- Mosse più giocate: d5 41.6%, Nf6 28.3%, e6 7.8%, e5 4.2%, g6 3.6%
- Avversario: **d5** (41.6%, 3713898 partite, solida)
  - Base (mossa): Il Nero risponde a specchio: il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in d5 si mette davanti a quello bianco [[f:1]]. Da lì sorveglia la casa e4 [[f:2]]. Tra le uscite più comuni del Bianco c'è [[l:Q:c1f4]] [[f:4]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:c7c5]]: subito una sfida al pedone in d4 [[f:5]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":3,"percent":23.587035983715197,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c1f4"} [5] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **Nf6** (28.3%, 2529559 partite, solida)
  - Base (mossa): Il Nero sviluppa subito il cavallo: da f6 sorveglia le case d5 ed e4, al centro [[f:1]][[f:2]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]].
  - Approfondita: Il cavallo esce in f6 e controlla d5 ed e4, due delle quattro case centrali [[f:1]][[f:2]]. Il Bianco può rispondere con [[l:Q:c1f4]], che sviluppa l'alfiere [[f:4]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:d7d5]]: un bel pedone al centro [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"057e31846b","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [5] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **e6** (7.8%, 696023 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Horwitz Defense» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:g8f6]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:e7e6]] si vede nell'8,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:e2e4]], compare nel 24,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"e76ea5f874","pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":8.193213892679045,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":2,"percent":24.73232896011634,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"}
- Avversario: **e5** (4.2%, 375469 partite, errore-utile: vantaggio)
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
- Fascia: 3710969 partite; vince il Bianco 50.5%, patta 6.4%, vince il Nero 43.1%
- Mosse più giocate: c4 42.9%, Bf4 18.2%, Nf3 17.5%, Nc3 7.1%, e3 5.7%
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
- Fascia: 2527759 partite; vince il Bianco 47.5%, patta 6.4%, vince il Nero 46.1%
- Mosse più giocate: c4 44.9%, Nf3 16.9%, Bf4 16.3%, Nc3 9.8%, e3 4.4%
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
- Fascia: 695500 partite; vince il Bianco 50.6%, patta 5.9%, vince il Nero 43.5%
- Mosse più giocate: c4 39.3%, Bf4 16.5%, Nf3 15.8%, e4 14.8%, Nc3 5.4%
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
- Fascia: 375007 partite; vince il Bianco 50.0%, patta 4.8%, vince il Nero 45.2%
- Mosse più giocate: dxe5 73.5%, d5 11.6%, e3 4.0%, c4 2.8%, c3 2.8%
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
- Fascia: 1594033 partite; vince il Bianco 51.3%, patta 6.4%, vince il Nero 42.3%
- Mosse più giocate: e6 35.4%, c6 26.6%, dxc4 16.3%, Nf6 10.9%, e5 4.4%
- Avversario: **e6** (35.4%, 563632 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del pedone in c4, riceve la difesa del pedone in e6 [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del pedone in c4, riceve la difesa del pedone in e6 [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:e7e6]] si gioca nel 13,4% dei casi [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori sotto i 1000 (nel 34,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"441f3ed873","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":13.371163141940148,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":1,"percent":34.754978742447975,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **c6** (26.6%, 423713 partite, solida)
  - Base (mossa): Il pedone in c6 difende il tuo pedone in d5, attaccato dal pedone in c4 [[f:1]]. È la porta della «Difesa Slava» («Slav Defense») [[f:2]].
  - Approfondita: Sostegno prima di tutto: il pedone in d5 era attaccato, e il pedone in c6 lo difende [[f:1]]. La casa c7 si libera e si apre la strada alla donna in d8 [[f:3]]. La posizione si chiama «Difesa Slava» [[f:2]]. Il Bianco può rispondere con [[l:Q:b1c3]] [[f:4]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"9a02478e7c","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **dxc4** (16.3%, 260307 partite, solida)
  - Base (mossa): Il Nero prende il pedone in c4: è il «Gambetto di Donna accettato» («Queen's Gambit Accepted») [[f:1]][[f:2]]. La tua risposta è [[l:Q:g1f3]] [[f:3]][[f:4]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apre anche la strada alla donna in d8 [[f:5]]. La tua mossa è [[l:Q:g1f3]]: il cavallo difende la casa d4 [[f:3]][[f:4]]. Il Nero poteva anche giocare [[l:P:c7c6]], che l'analisi mette appena davanti [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"openingId":"89dfe6450b","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"d5c4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"}
- Avversario: **Nf6** (10.9%, 173752 partite, solida)
  - Base (mossa): Il cavallo in f6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il cavallo in f6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Marshall Defense» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi preferisce [[l:P:c7c6]], e questa mossa resta poco indietro [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:g8f6]] si vede nel 15,4% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 34,9% delle partite [[f:9]]. L'analisi risponde con [[l:Q:c4d5]] [[f:10]], che prende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"ab1371c6d4","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [7] {"a":"c7c6","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [8] {"level":1,"percent":15.400507959576961,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":1,"percent":34.85295614124351,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"}
- Avversario: **e5** (4.4%, 70059 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:e7e5]] è un errore [[f:1]]. In e5 il pedone è indifeso [[f:2]]. Dopo [[l:P:e7e5]] il Bianco ha un leggero vantaggio [[f:6]].
  - Approfondita: La mossa [[l:P:e7e5]] è un errore [[f:1]]. In e5 il pedone è indifeso [[f:2]]. L'avversario ha come mossa migliore [[l:Q:d4e5]] [[f:3]], che prende il pedone in e5 senza che si possa riprendere [[f:4]] e lasciando d4 apre la strada alla donna in d1 [[f:5]]. Dopo [[l:P:e7e5]] il Bianco ha un leggero vantaggio [[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e5]] si gioca nel 4,4% dei casi [[f:7]].
  - Fatti: [1] {"minCp":53,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"e7e5"} [2] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"statico"} [3] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [4] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [5] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [6] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"level":4,"percent":4.395078395491185,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e5"}

## Posizione 7: 1. d4 Nf6 2. Nf3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.11: d5 c4 e6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.20: e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.22: g6 c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3
  - +0.23: c6 c4 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.23: b6 g3 e6 c4 Ba6 b3 d5 Bg2 Nbd7 O-O
- Fascia: 487371 partite; vince il Bianco 47.8%, patta 7.1%, vince il Nero 45.1%
- Mosse più giocate: g6 32.6%, d5 26.5%, e6 23.6%, d6 6.8%, c5 6.2%
- Avversario: **g6** (32.6%, 158680 partite, solida)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 33,1% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 23,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"d6a7b54507","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **d5** (26.5%, 129118 partite, solida)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d7d5]] si gioca nel 30,9% dei casi [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nel 27,8% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:10]], che sfida il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"ac94cbc806","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":30.902102317327053,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":27.79561447419145,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [11] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **e6** (23.6%, 115203 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:d7d5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 19,7% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 28,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.703301421806678,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":28.533871050079124,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **d6** (6.8%, 33336 partite, solida)
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Il pedone in d6 controlla la casa e5: se il cavallo in f3 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Indian Defense: Wade-Tartakower Defense» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. La prima scelta dell'analisi è [[l:P:d7d5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 7,6% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 25,3% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"openingId":"6b797387dd","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":7.640623393588262,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [9] {"level":3,"percent":25.258663987945756,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}
- Avversario: **c5** (6.2%, 30001 partite, solida)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. In c5 il pedone è indifeso [[f:3]]. Questa mossa porta alla posizione chiamata «Indian Defense: Spielmann-Indian» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. La prima scelta dell'analisi è [[l:P:d7d5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c7c5]] si gioca nel 6,2% dei casi [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e2e3]], che compare nel 28% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"statico"} [4] {"openingId":"f2cdc4e772","pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"c7c5","distacco":"piccolo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":6.155680169726964,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [9] {"level":4,"percent":27.999111139328907,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"}

## Posizione 8: 1. d4 e6 2. e4

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3
  - +0.46: a6 Bd3 d5 Nc3 c5 dxc5 Bxc5 exd5 exd5 Nxd5
  - +0.53: c5 d5 Nf6 Nc3 d6 dxe6 Bxe6 Nge2 Be7 Nf4
  - +0.53: Be7 e5 d5 Nf3 c5 c3 Bd7 Bd3 Nc6 O-O
  - +0.57: h6 Nc3 d5 Bd3 c5 exd5 exd5 dxc5 Bxc5 Bb5+
- Fascia: 1449104 partite; vince il Bianco 48.4%, patta 6.1%, vince il Nero 45.5%
- Mosse più giocate: d5 80.3%, c5 4.3%, b6 4.0%, d6 3.4%, c6 3.2%
- Avversario: **d5** (80.3%, 1162980 partite, solida)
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
- Fascia: 275302 partite; vince il Bianco 51.0%, patta 4.8%, vince il Nero 44.2%
- Mosse più giocate: d6 40.5%, Nc6 40.1%, Bc5 8.5%, f6 6.2%, Qe7 2.3%
- Avversario: **d6** (40.5%, 111477 partite, solida)
  - Base (mossa): Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Nel centro il pedone in d6 contesta quello avversario in e5 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Englund Gambit: Hartlaub-Charlick Gambit» [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. La prima scelta dell'analisi è [[l:P:b8c6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d7d6]] si gioca nel 28,3% dei casi [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:e5d6]]: la trovi nel 69,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g1f3]] [[f:9]], che difende il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d6"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"3122bfd103","pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":28.285229368118834,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":69.15631595336124,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e5d6"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [10] {"kind":"difende","params":{"attaccante":"d6","casa":"e5","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}
- Avversario: **Nc6** (40.1%, 110326 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in c6 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Con questa mossa il cavallo in c6 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 40,3% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 66,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"h7h6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.25639317426932,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":66.44941427050053,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 10: 1. d4 d5 2. c4 e6

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.27: Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 O-O
  - +0.14: Nf3 Nf6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 O-O
  - +0.10: cxd5 exd5 Bf4 Bf5 Nc3 Nf6 e3 c6 Rc1 Bd6
  - +0.06: g3 dxc4 Nf3 c5 Bg2 Nc6 Qa4 cxd4 Nxd4 Qxd4
  - +0.04: e3 Nf6 Nf3 Be7 b3 O-O Nc3 c5 dxc5 Bxc5
- Fascia: 694504 partite; vince il Bianco 50.0%, patta 6.8%, vince il Nero 43.2%
- Mosse più giocate: Nc3 59.3%, Nf3 20.7%, cxd5 6.8%, e3 6.2%, a3 2.7%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Queen's Knight Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Queen's Knight Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:g8f6]], compare nel 30,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"d218586d30","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":34.754978742447975,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":30.781570841889117,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 11: 1. d4 d5 2. c4 c6

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.21: Nc3 Nf6 Nf3 e6 Bg5 h6 Bh4 Be7 e3 O-O
  - +0.20: Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 Nbd7
  - +0.18: cxd5 cxd5 Bf4 Nf6 e3 Nc6 Bb5 e6 Nc3 Bd6
  - +0.11: e3 Bf5 Nf3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O Be7
  - +0.08: g3 g6 Bg2 Nf6 Nf3 Bg7 b3 dxc4 bxc4 O-O
- Fascia: 524505 partite; vince il Bianco 50.6%, patta 6.9%, vince il Nero 42.6%
- Mosse più giocate: Nc3 50.2%, Nf3 21.1%, cxd5 14.9%, e3 8.7%, g3 1.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo bianco esce in c3 e da lì controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:d5c4]] [[f:3]].
  - Approfondita: Un cavallo in campo che guarda il centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d5c4]]: il pedone lascia il centro e prende quello in c4 [[f:3]]. Così il pedone bianco in c4 sparisce e al suo posto c'è il tuo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], quasi allo stesso livello [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 12: 1. d4 d5 2. c4 dxc4

- FEN: `rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf3 e6 e3 Nf6 Bxc4 c5 O-O cxd4 exd4 Be7
  - +0.27: e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6 fxe6
  - +0.14: e3 e5 Bxc4 exd4 exd4 Bd6 Nf3 Nf6 O-O O-O
  - +0.07: Nc3 Nf6 e3 e5 Bxc4 exd4 exd4 Bd6 Nf3 O-O
  - 0.00: Qa4+ Nd7 Nf3 a6 Nc3 Rb8 Qxc4 b5 Qd3 Bb7
- Fascia: 260210 partite; vince il Bianco 53.8%, patta 5.6%, vince il Nero 40.6%
- Mosse più giocate: Nc3 32.5%, e3 27.3%, e4 24.5%, Nf3 12.2%, Qa4+ 1.9%
- La tua mossa: **Nf3** (regola: identita)
  - Base (mossa): Il tuo cavallo esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. Il pedone in c4 resta lì: prima metti in gioco un pezzo [[f:2]].
  - Approfondita: Niente fretta di recuperare: prima il cavallo, che protegge il pedone in d4 [[f:1]][[f:2]]. Da f3 controlla anche la casa e5 [[f:3]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:4]]. L'alternativa [[l:P:e2e4]] per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il Nero può rispondere con [[l:Q:a7a6]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"5e294e0adb","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e2e4","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 13: 1. d4 d5 2. c4 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.52: cxd5 g6 Nf3 Bg7 Qa4+ c6 dxc6 Nxc6 Nc3 O-O
  - +0.23: Nf3 e6 Nc3 Nbd7 Bg5 h6 Bh4 Be7 cxd5 Nxd5
  - +0.12: Nc3 dxc4 Nf3 a6 e4 b5 e5 Nd5 a4 e6
- Fascia: 236644 partite; vince il Bianco 54.2%, patta 5.7%, vince il Nero 40.1%
- Mosse più giocate: Nc3 46.9%, cxd5 30.1%, Nf3 11.2%, e3 6.3%, Bg5 1.7%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:g1f3]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:c4d5]] si gioca nel 19,3% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:f6d5]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 79,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:7]], che attacca il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":19.324310572911365,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [6] {"level":1,"percent":79.42105263157895,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [8] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 14: 1. d4 d5 2. c4 e5

- FEN: `rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.69: dxe5 Ne7 cxd5 Qxd5 Qxd5 Nxd5 a3 Nc6 Nf3 h6
  - +0.19: cxd5 Qxd5 Nf3 Nc6 Nc3 Bb4 Bd2 Bxc3 Bxc3 e4
  - +0.17: Nc3 dxc4 e3 Nf6 Bxc4 exd4 exd4 Bd6 Nf3 O-O
  - 0.00: e3 exd4 exd4 Bb4+ Nc3 Nf6 Nf3 O-O Be2 dxc4
  - -0.27: Nf3 e4 Nfd2 c6 Nc3 Be6 Qb3 Qd7 Qa4 Bd6
- Fascia: 70374 partite; vince il Bianco 48.9%, patta 5.7%, vince il Nero 45.3%
- Mosse più giocate: dxe5 64.6%, cxd5 13.1%, e3 11.0%, Nc3 8.1%, Nf3 2.1%
- La tua mossa: **dxe5** (regola: punizione)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c4d5]], resta poco indietro [[f:4]][[f:5]]. [[l:P:d4e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 64,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:d5d4]], che compare nel 93,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8e7]] [[f:8]], che difende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"c4d5","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":64.64603404666495,"pos":"rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":4,"percent":93.81443298969072,"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5d4"} [8] {"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [9] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"n","da":"e7","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8e7"}

## Posizione 15: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 160199 partite; vince il Bianco 47.1%, patta 7.0%, vince il Nero 45.9%
- Mosse più giocate: c4 23.9%, Bf4 19.9%, e3 15.5%, g3 13.7%, Nc3 8.5%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 23,5% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nell'89,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 16: 1. d4 Nf6 2. Nf3 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: c4 e6 Nc3 Be7 Bf4 O-O e3 Nbd7 Be2 dxc4
  - +0.04: e3 c5 Be2 Nc6 O-O cxd4 exd4 Bg4 h3 Bh5
  - +0.01: g3 Bf5 c4 e6 Nc3 h6 Bf4 Nbd7 cxd5 Nxd5
  - 0.00: a3 e6 e3 Be7 Be2 b6 b3 Bb7 Bb2 O-O
  - 0.00: c3 e6 Bf4 Bd6 Bg3 b6 e3 O-O Nbd2 c5
- Fascia: 428532 partite; vince il Bianco 48.5%, patta 7.4%, vince il Nero 44.1%
- Mosse più giocate: e3 27.5%, Bf4 23.3%, c4 20.2%, g3 11.6%, Bg5 7.0%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. In c4 il pedone è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:c2c4]] si vede nel 7,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d5c4]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 24,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":7.53053815039212,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":24.907829104315766,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 17: 1. d4 Nf6 2. Nf3 e6

- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.14: c4 d5 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5
  - +0.11: g3 c5 Bg2 cxd4 O-O d5 Nxd4 e5 Nb3 Be6
  - +0.06: Bf4 d5 e3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O
  - +0.05: e3 d5 Bd3 c5 b3 Be7 O-O O-O Bb2 b6
  - 0.00: b3 c5 e3 b6 Nbd2 cxd4 exd4 Bb7 Bb2 g6
- Fascia: 127039 partite; vince il Bianco 48.3%, patta 7.1%, vince il Nero 44.6%
- Mosse più giocate: e3 26.0%, Bf4 20.4%, c4 20.3%, Bg5 12.0%, g3 11.3%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Questa mossa porta alla posizione chiamata «Indian Defense: Anti-Nimzo-Indian» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1400 a 1799 [[l:P:c2c4]] si vede nel 13,7% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:d7d5]], che compare nel 41,3% delle partite [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"openingId":"b67ea83044","pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [7] {"a":"c2c4","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":13.690506576820324,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [9] {"level":3,"percent":41.29048119869422,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"}

## Posizione 18: 1. d4 Nf6 2. Nf3 d6

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.43: c4 g6 Nc3 Bg7 e4 O-O Be2 e5 O-O Na6
  - +0.35: g3 g6 Bg2 Bg7 O-O Bf5 c4 O-O Be3 Re8
  - +0.32: h3 Nbd7 c4 e5 Qc2 exd4 Nxd4 g6 Nc3 Bg7
- Fascia: 60193 partite; vince il Bianco 48.9%, patta 7.0%, vince il Nero 44.1%
- Mosse più giocate: c4 26.1%, e3 18.6%, Bf4 17.7%, g3 13.0%, Bg5 8.0%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Il pedone in c4 controlla la casa d5: se il cavallo in f6 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c2c4]] si vede nel 16,9% delle partite [[f:7]]. Aspettati [[l:Q:g7g6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 51,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":16.859618282270215,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":3,"percent":51.46352514725873,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"}

## Posizione 19: 1. d4 Nf6 2. Nf3 c5

- FEN: `rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.39: d5 b5 Bg5 b4 Bxf6 exf6 Qd3 Ba6 Qb3 Qc7
  - +0.12: c4 cxd4 Nxd4 e6 Nc3 d5 e3 dxc4 Bxc4 Bc5
  - +0.03: c3 e6 Bf4 Nc6 e3 Qb6 Qb3 Be7 h3 d5
  - +0.03: e3 d5 Be2 Nc6 O-O cxd4 exd4 Bg4 c4 e6
  - +0.02: dxc5 e6 Be3 Na6 Bd4 Bxc5 e3 b6 Be2 Bb7
- Fascia: 31501 partite; vince il Bianco 44.9%, patta 7.0%, vince il Nero 48.2%
- Mosse più giocate: e3 28.0%, d5 24.0%, c3 20.4%, dxc5 8.6%, g3 4.7%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 controlla la casa c6: se il cavallo in b8 si mette lì, può essere preso [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Benoni Defense: Benoni-Indian Defense, Kingside Move Order» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d5 controlla la casa c6: se il cavallo in b8 si mette lì, può essere preso [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Benoni Defense: Benoni-Indian Defense, Kingside Move Order» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c2c4]], resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:d4d5]] compare nel 24% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 32,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b7b5]] [[f:8]], che lasciando b7 apre la strada all'alfiere in c8 [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"c6","chi":"b8","da":"d5","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [2] {"openingId":"706acf7ae1","pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [5] {"a":"d4d5","b":"c2c4","distacco":"piccolo","pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":24.021459636202025,"pos":"rnbqkb1r/pp1ppppp/5n2/2p5/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d4d5"} [7] {"level":4,"percent":32.485673352435526,"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b5"} [9] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7b5"}

## Posizione 20: 1. d4 e6 2. e4 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6
  - +0.23: e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6
  - +0.21: Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd8 O-O Nc6
  - +0.18: exd5 exd5 Nf3 Nf6 Bd3 c5 c3 Be7 dxc5 Bxc5
  - -0.03: Bd3 dxe4 Bxe4 Nf6 Bf3 Be7 Ne2 O-O c4 c5
- Fascia: 1179608 partite; vince il Bianco 47.6%, patta 6.3%, vince il Nero 46.1%
- Mosse più giocate: e5 32.6%, exd5 29.1%, Nc3 22.6%, Nd2 10.7%, Bd3 3.0%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Paulsen Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:b1c3]] si vede nel 18% delle partite [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:c7c5]]: la trovi nel 30,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:10]], che difende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"6115424723","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":17.95140768320599,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":30.576745398118977,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [10] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 21: 1. d4 e5 2. dxe5 d6

- FEN: `rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.24: Nf3 Nc6 Bg5 f6 exf6 Nxf6 e3 Be7 Nc3 O-O
  - +0.96: exd6 Bxd6 Nc3 Nd7 Nb5 Bc5 Bf4 Bb6 e3 Ngf6
  - +0.96: Bf4 Nc6 Nf3 Bg4 exd6 Qf6 e3 Bxd6 Bxd6 O-O-O
  - +0.36: Nc3 dxe5 Qxd8+ Kxd8 Bd2 c6 f4 exf4 Bxf4 Be6
  - +0.33: g3 dxe5 Qxd8+ Kxd8 Nc3 Bd7 Bd2 Nf6 O-O-O h6
- Fascia: 111455 partite; vince il Bianco 49.6%, patta 4.9%, vince il Nero 45.5%
- Mosse più giocate: exd6 62.6%, Nf3 28.1%, Bf4 3.5%, e4 2.6%, Nc3 1.5%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in e5, che il pedone in d6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in e5, che il pedone in d6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e5d6]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:g1f3]] si gioca nel 21,4% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:b8c6]], compare nel 69,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d6","casa":"e5","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e5d6","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":21.405649932532956,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":69.5854931906434,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 22: 1. d4 e5 2. dxe5 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.12: Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 Bb6 Bd3 Be6
  - +0.87: Bf4 g5 Bg3 Bg7 Nc3 Nxe5 Nf3 Nxf3+ exf3 d6
  - +0.49: a3 Nxe5 e4 Bc5 f4 Nc6 Nc3 d5 Nf3 Nf6
  - +0.47: Nc3 Nxe5 e4 Bc5 f4 Nc6 Bd3 d5 Nxd5 Nf6
  - +0.46: e4 Nxe5 Nc3 Bc5 f4 Nc6 Bd3 d5 Nxd5 Nf6
- Fascia: 110290 partite; vince il Bianco 51.1%, patta 4.9%, vince il Nero 44.0%
- Mosse più giocate: Nf3 77.4%, f4 6.6%, Bf4 6.4%, e4 3.1%, Nc3 2.7%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in e5, che il cavallo in c6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in e5, che il cavallo in c6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c1f4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 66,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d8e7]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 56,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1f4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":66.44941427050053,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":56.48221931092232,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 23: 1. d4 d5 2. c4 e6 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.22: Nf6 cxd5 exd5 Bg5 c6 e3 Bf5 Qf3 Bg6 Bxf6
  - +0.25: Bb4 a3 Bxc3+ bxc3 Nf6 cxd5 exd5 e3 O-O Ne2
  - +0.25: Be7 cxd5 exd5 Bf4 c6 e3 Bf5 Nge2 Nd7 h4
  - +0.29: a6 cxd5 exd5 Nf3 c6 Bf4 Nf6 e3 Nh5 Bg5
  - +0.30: c5 cxd5 exd5 Nf3 Nc6 dxc5 d4 Na4 Bxc5 Nxc5
- Fascia: 417926 partite; vince il Bianco 50.1%, patta 6.8%, vince il Nero 43.1%
- Mosse più giocate: Nf6 63.1%, c6 12.0%, Bb4 7.8%, c5 4.6%, a6 3.1%
- Avversario: **Nf6** (63.1%, 263689 partite, solida)
  - Base (mossa): Il cavallo in f6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il cavallo in f6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Normal Defense» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8b4]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 41,5% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:c1g5]], che compare nel 28,3% delle partite [[f:9]]. L'analisi risponde con [[l:Q:c4d5]] [[f:10]], che prende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"02ea4b74f3","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":41.470673308693556,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":28.32926428064343,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"}
- Avversario: **c6** (12.0%, 50030 partite, solida)
  - Base (mossa): Il pedone in c6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in c6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Il pedone in c6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:3]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Accelerated Move Order» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. Al primo posto l'analisi mette [[l:P:g8f6]] [[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c7c6]] si vede nell'8,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:g1f3]], che compare nel 44,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"openingId":"bb6127a340","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"level":3,"percent":8.365134894494284,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c7c6"} [8] {"level":3,"percent":44.353269361657254,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"}
- Avversario: **Bb4** (7.8%, 32705 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:f8b4]] compare nel 15,4% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:g1f3]], che compare nel 29,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:8]], che lasciando e2 apre la strada all'alfiere in f1 e alla donna in d1 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":15.429108823382148,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [7] {"level":3,"percent":29.763387297633876,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [9] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **c5** (4.6%, 19358 partite, solida)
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
- Fascia: 267752 partite; vince il Bianco 50.5%, patta 6.6%, vince il Nero 43.0%
- Mosse più giocate: Nf6 62.8%, e6 16.4%, Bf5 9.4%, dxc4 5.6%, a6 2.0%
- Avversario: **Nf6** (62.8%, 168059 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d5c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 46,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:g1f3]], compare nel 37,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [6] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":46.38000302576947,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":37.80487804878049,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **e6** (16.4%, 43884 partite, solida)
  - Base (mossa): Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in e6 difende il pedone in d5, che il cavallo in c3 attacca [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Accelerated Move Order» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d5c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:e7e6]] si vede nel 16,4% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 44,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:9]], che lasciando e2 apre la strada all'alfiere in f1 e alla donna in d1 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"bb6127a340","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [6] {"a":"d5c4","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":16.401831790540736,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":3,"percent":44.353269361657254,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [10] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **Bf5** (9.4%, 25130 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:c8f5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo [[l:P:c8f5]] il vantaggio del Bianco è chiaro [[f:6]].
  - Approfondita: La mossa [[l:P:c8f5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. La risposta migliore è [[l:Q:d1b3]] [[f:3]], che attacca il pedone in b7 [[f:4]] e difende il pedone in c4 [[f:5]]. Dopo [[l:P:c8f5]] il vantaggio del Bianco è chiaro [[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c8f5]] si vede nel 17,7% delle partite [[f:7]].
  - Fatti: [1] {"minCp":125,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"perdita","uci":"c8f5"} [2] {"base":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","line":["d1b3","d8b6","b3b6","a7b6","c4d5"],"points":1,"side":"w","type":"materiale"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d1b3"} [4] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [5] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [6] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [7] {"level":3,"percent":17.74086837457355,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c8f5"}
- Avversario: **dxc4** (5.6%, 15054 partite, solida)
  - Base (mossa): Il tuo pedone prende il pedone in c4 [[f:1]]. Accetti quello che il Bianco ha messo sul piatto, e l'analisi è d'accordo [[f:2]].
  - Approfondita: Il pedone in d5 lascia il centro e prende quello in c4 [[f:1]]. Lasciando d5, apri anche la strada alla donna in d8 [[f:3]]. Resta sul tavolo anche [[l:P:g8f6]], quasi allo stesso livello [[f:2]][[f:4]]. Se il Bianco gioca [[l:Q:e2e3]], il pedone in e3 difende la casa d4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [4] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [6] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 25: 1. d4 d5 2. c4 dxc4 3. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: a6 e3 c5 Bxc4 Nf6 O-O e6 Nbd2 Nbd7 a4
  - +0.22: e6 e3 Nf6 Bxc4 a6 O-O c5 dxc5 Bxc5 Qxd8+
  - +0.25: Nf6 e3 c5 Bxc4 a6 O-O e6 Nbd2 Nbd7 e4
- Fascia: 31662 partite; vince il Bianco 56.2%, patta 6.2%, vince il Nero 37.7%
- Mosse più giocate: Nf6 33.4%, e6 15.2%, Bg4 8.5%, c6 7.3%, b5 6.9%
- Avversario: **Nf6** (33.4%, 10581 partite, solida)
  - Base (mossa): Il cavallo nero esce in f6 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:e2e3]] [[f:3]].
  - Approfondita: Il Nero mette in gioco un cavallo puntato sul centro [[f:1]][[f:2]]. La tua mossa nel repertorio è [[l:Q:e2e3]] [[f:3]]. La casa e2 si libera e l'alfiere in f1 ha strada [[f:6]]. Per l'analisi il Nero aveva anche [[l:P:a7a6]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **e6** (15.2%, 4816 partite, solida)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Accepted: Rosenthal Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:e7e6]] si vede nell'11,8% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:e2e4]], che compare nel 31,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:9]], che lasciando e2 apre la strada all'alfiere in f1 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"2cc9ef7677","pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":11.838228729577716,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":2,"percent":31.506156181480854,"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [10] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **Bg4** (8.5%, 2697 partite, errore-utile: vantaggio)
  - Base (mossa): L'alfiere nero in g4 si fa vedere, ma [[l:P:c8g4]] è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]], che attacca insieme l'alfiere e il pedone in c4 [[f:2]][[f:3]].
  - Approfondita: L'alfiere in g4 sembra attivo, ma è un errore [[f:1]]. La tua mossa è [[l:Q:f3e5]]: un doppio attacco, contro l'alfiere in g4 e contro il pedone in c4, entrambi senza difensori [[f:2]][[f:3]]. Dopo la tua mossa il Bianco ha un leggero vantaggio [[f:4]]. Per il Bianco [[l:Q:f3e5]] sta davanti anche a [[l:Q:e2e3]], di poco [[f:5]]. Dopo la tua mossa, una possibile continuazione è [[l:rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -:g4d7]], con l'alfiere che scappa dal cavallo [[f:6]][[f:7]].
  - Fatti: [1] {"minCp":76,"pos":"rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [3] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [7] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 26: 1. d4 d5 2. c4 Nf6 3. cxd5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.34: c6 dxc6 Nxc6 Nf3 e5 dxe5 Qxd1+ Kxd1 Ng4 Ke1
  - +0.43: c5 dxc6 Nxc6 Nf3 e5 dxe5 Qxd1+ Kxd1 Ng4 Ke1
  - +0.48: g6 Nf3 Bg7 Qa4+ c6 dxc6 Nxc6 Nc3 O-O e4
- Fascia: 71872 partite; vince il Bianco 58.9%, patta 5.2%, vince il Nero 35.9%
- Mosse più giocate: Nxd5 71.5%, Qxd5 23.1%, c6 1.5%, e6 1.3%, Bf5 1.3%
- Avversario: **Nxd5** (71.5%, 51393 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:f6d5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:g1f3]] [[f:2]], che porta in gioco il cavallo [[f:3]] e controlla la casa e5 al centro [[f:4]]. Dopo [[l:P:f6d5]] il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Giocare [[l:P:f6d5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:g1f3]] [[f:2]], che porta in gioco il cavallo [[f:3]] e controlla la casa e5 al centro [[f:4]]. Dopo [[l:P:f6d5]] il Bianco ha un leggero vantaggio [[f:5]]. Tra giocatori sotto i 1000 [[l:P:f6d5]] si vede nel 79,4% delle partite [[f:6]].
  - Fatti: [1] {"minCp":57,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"f6d5"} [2] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":1,"percent":79.42105263157895,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"f6d5"}
- Avversario: **Qxd5** (23.1%, 16567 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:d8d5]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:b1c3]] [[f:2]], che attacca la donna in d5 [[f:3]] e difende il pedone in a2 [[f:4]]. Dopo [[l:P:d8d5]] il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Giocare [[l:P:d8d5]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:b1c3]] [[f:2]], che attacca la donna in d5 [[f:3]] e difende il pedone in a2 [[f:4]]. Dopo [[l:P:d8d5]] il Bianco ha un leggero vantaggio [[f:5]]. La mossa [[l:P:d8d5]] compare nel 24,3% delle partite tra giocatori da 1000 a 1399 [[f:6]].
  - Fatti: [1] {"minCp":64,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"d8d5"} [2] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":2,"percent":24.311058396002625,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d8d5"}

## Posizione 27: 1. d4 d5 2. c4 e5 3. dxe5

- FEN: `rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.53: Ne7 cxd5 Qxd5 Qxd5 Nxd5 a3 Nc6 Nf3 h6 e4
  - +0.71: d4 Nf3 Nc6 Nbd2 Nge7 Nb3 Ng6 Nbxd4 Ngxe5 Nxe5
  - +0.98: dxc4 Qxd8+ Kxd8 Nc3 Nc6 Nf3 h6 e4 Be6 Be3
  - +1.05: Nc6 cxd5 Nxe5 Nc3 Nf6 Bf4 Ng6 Bg3 Bd6 Nf3
- Fascia: 45493 partite; vince il Bianco 49.5%, patta 5.8%, vince il Nero 44.7%
- Mosse più giocate: d4 93.8%, dxc4 1.5%, Bb4+ 1.2%, Nc6 1.0%, Ne7 1.0%
- Avversario: **d4** (93.8%, 42679 partite, solida)
  - Base (mossa): Ora il cavallo in b1 non ha più libera la casa c3, controllata dal pedone in d4 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Ora il cavallo in b1 non ha più libera la casa c3, controllata dal pedone in d4 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi preferisce [[l:P:g8e7]], e questa mossa resta poco indietro [[f:3]][[f:4]]. [[l:P:d5d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 93,8% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 69,5% delle partite [[f:6]]. L'analisi risponde con [[l:Q:a2a3]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"c3","chi":"b1","da":"d4","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d5d4"} [2] {"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [4] {"a":"g8e7","b":"d5d4","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":93.81443298969072,"pos":"rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5d4"} [6] {"level":4,"percent":69.51039445004335,"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 28: 1. d4 Nf6 2. Nf3 g6 3. e3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 O-O Be2 d6 Nc3 e5 dxe5 dxe5 Qxd8
  - +0.17: d6 c4 Bg7 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5
  - +0.32: e6 Nbd2 d6 Bd3 Bg7 e4 O-O O-O Nc6 Re1
- Fascia: 34613 partite; vince il Bianco 44.0%, patta 6.8%, vince il Nero 49.2%
- Mosse più giocate: Bg7 92.0%, d5 4.0%, d6 2.9%, c5 0.7%, b6 0.2%
- Avversario: **Bg7** (92.0%, 31837 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'89,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 35,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":2,"percent":35.68560292901854,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 29: 1. d4 Nf6 2. Nf3 d5 3. c4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.22: e6 Nc3 Be7 Bf4 O-O e3 b6 Bd3 Ba6 cxd5
  - +0.23: c6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Nd2 dxc4 Bxf6
  - +0.25: dxc4 e3 e6 Bxc4 c5 O-O Nc6 a3 a6 dxc5
  - +0.33: c5 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4 a6 g3
  - +0.56: g6 cxd5 Bg7 Qa4+ c6 dxc6 Nxc6 e3 Bd7 Qb3
- Fascia: 114046 partite; vince il Bianco 51.4%, patta 7.0%, vince il Nero 41.6%
- Mosse più giocate: e6 41.1%, c6 28.0%, dxc4 9.4%, Bf5 6.1%, Bg4 5.8%
- Avversario: **e6** (41.1%, 46888 partite, solida)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c7c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e7e6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 31% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 35,5% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.987322048303707,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **c6** (28.0%, 31908 partite, solida)
  - Base (mossa): Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:c7c6]] compare nel 28% delle partite tra giocatori da 1800 a 2199 [[f:5]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 49,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:e2e3]] [[f:7]], che lasciando e2 apre la strada all'alfiere in f1 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c6"} [2] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"c7c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":27.978184241446435,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c7c6"} [6] {"level":4,"percent":49.87448057233432,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [8] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"}
- Avversario: **dxc4** (9.4%, 10718 partite, solida)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d5 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d5 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Gambetto di Donna accettato» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d5c4]] si gioca nel 9,4% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e3]], compare nel 43,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [3] {"openingId":"35e90f59a7","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"d5c4","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":9.39796222576855,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d5c4"} [8] {"level":4,"percent":43.053729100131505,"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 30: 1. d4 Nf6 2. Nf3 e6 3. c4

- FEN: `rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 d5 O-O
  - +0.14: d5 g3 Bb4+ Bd2 Be7 Bg2 c6 Qc2 b6 O-O
  - +0.24: Be7 g3 d5 Bg2 O-O O-O c6 b3 b6 Bb2
- Fascia: 135270 partite; vince il Bianco 49.0%, patta 7.6%, vince il Nero 43.4%
- Mosse più giocate: d5 44.4%, b6 21.1%, Bb4+ 18.4%, c5 8.8%, Be7 3.0%
- Avversario: **d5** (44.4%, 59999 partite, solida)
  - Base (mossa): Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 attacca il pedone in c4, che nessun pezzo protegge [[f:1]]. Con il pedone in d5 arriva un presidio al centro, che controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, la mossa apre la strada alla donna in d8 [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:b7b6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d7d5]] compare nel 41,3% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 35,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b6"} [7] {"a":"b7b6","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":41.29048119869422,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **b6** (21.1%, 28495 partite, solida)
  - Base (mossa): Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:1]]. Questa mossa porta alla posizione chiamata «Difesa Indiana di Donna» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:1]]. Questa mossa porta alla posizione chiamata «Difesa Indiana di Donna» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b7b6]] compare nel 21,1% delle partite tra giocatori da 1800 a 2199 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g2g3]], che compare nel 40,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a3]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7b6"} [2] {"openingId":"a6000589d8","pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b6"} [5] {"a":"b7b6","b":"d7d5","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":21.065276853700006,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b7b6"} [7] {"level":4,"percent":40.24763589359821,"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"g2g3"} [8] {"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"a2a3"}
- Avversario: **Bb4+** (18.4%, 24901 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì dà scacco al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in b4 e da lì dà scacco al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Difesa Bogo-Indiana» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:b7b6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. La mossa [[l:P:f8b4]] compare nel 18,4% delle partite tra giocatori da 1800 a 2199 [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:c1d2]], che compare nel 64% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:b1d2]] [[f:10]], che porta in gioco il cavallo [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"scacco","params":{"da":"b4","pezzo":"b"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"openingId":"5353cba50b","pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b6"} [7] {"a":"b7b6","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":18.40836844828861,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [9] {"level":4,"percent":64.00305331244225,"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1d2"} [10] {"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1d2"} [11] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"}
- Avversario: **c5** (8.8%, 11839 partite, solida)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi preferisce [[l:P:b7b6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c7c5]] si vede nell'8,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d4d5]], compare nel 40,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b6"} [5] {"a":"b7b6","b":"c7c5","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":8.752125378871886,"pos":"rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c7c5"} [7] {"level":4,"percent":40.80720572057206,"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4d5"} [8] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"}

## Posizione 31: 1. d4 Nf6 2. Nf3 d6 3. c4

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.53: g6 Nc3 Bg7 e4 O-O Be2 e5 O-O exd4 Nxd4
  - +0.53: a5 Nc3 g6 e4 Bg7 Be2 O-O Be3 e5 dxe5
  - +0.55: e6 g3 g6 Nc3 Bg7 Bg2 O-O Bf4 Nc6 Rc1
- Fascia: 32294 partite; vince il Bianco 50.3%, patta 6.7%, vince il Nero 43.0%
- Mosse più giocate: g6 53.0%, Nbd7 17.2%, c6 13.1%, Bg4 6.0%, Bf5 2.5%
- Avversario: **g6** (53.0%, 17128 partite, solida)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:a7a5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 53% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b1c3]], compare nel 66,1% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"a7a5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":53.03771598439339,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":66.09902690326274,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 32: 1. d4 Nf6 2. Nf3 c5 3. d5

- FEN: `rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.37: b5 Bg5 b4 Bxf6 exf6 Qd3 Ba6 Qe4+ Qe7 Qxe7+
  - +0.56: e6 c4 g6 Nc3 exd5 cxd5 d6 h3 Bg7 Bf4
  - +0.58: d6 c4 e6 Nc3 exd5 cxd5 g6 h3 Bg7 Bf4
  - +0.62: g6 Nc3 Bg7 e4 d6 Bc4 O-O O-O Na6 a4
  - +0.62: a6 a4 d6 Nc3 e6 e4 exd5 exd5 Be7 h3
- Fascia: 8376 partite; vince il Bianco 47.7%, patta 5.9%, vince il Nero 46.3%
- Mosse più giocate: d6 32.5%, e6 31.7%, b5 19.7%, g6 12.1%, c4 1.1%
- Avversario: **d6** (32.5%, 2721 partite, solida)
  - Base (mossa): Il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Ora il cavallo in f3 non ha più libera la casa e5, controllata dal pedone in d6 [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. La prima scelta dell'analisi è [[l:P:b7b5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. [[l:P:d7d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 32,5% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c2c4]], compare nel 60,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b5"} [7] {"a":"b7b5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":32.485673352435526,"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"level":4,"percent":60.20687557042896,"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [10] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"}
- Avversario: **e6** (31.7%, 2656 partite, solida)
  - Base (mossa): Il pedone in e6 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in e6 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi preferisce [[l:P:b7b5]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 31,7% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c4]]: la trovi nel 62,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:8]], che difende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"e6"},"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b5"} [5] {"a":"b7b5","b":"e7e6","distacco":"piccolo","pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":31.709646609360075,"pos":"rnbqkb1r/pp1ppppp/5n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":62.5,"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [8] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"difende","params":{"attaccante":"e6","casa":"d5","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 33: 1. d4 e6 2. e4 d5 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.29: Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 Be7 Qd2
  - +0.33: Bb4 e5 c5 a3 Ba5 b4 cxd4 Nb5 Bc7 Nxc7+
  - +0.35: Be7 e5 c5 Qg4 Kf8 Nf3 h5 Qf4 b6 h3
  - +0.38: dxe4 Nxe4 Nd7 Be3 Ndf6 Nxf6+ Nxf6 Nf3 Bd6 Bd3
  - +0.45: a6 Bd3 c5 dxc5 Bxc5 exd5 exd5 Nxd5 Bxf2+ Kxf2
- Fascia: 296555 partite; vince il Bianco 50.3%, patta 6.0%, vince il Nero 43.8%
- Mosse più giocate: Nf6 37.8%, dxe4 23.8%, Bb4 22.7%, c5 8.0%, c6 3.6%
- Avversario: **Nf6** (37.8%, 112155 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Francese Classica» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:g8f6]] si vede nel 16,3% delle partite [[f:8]]. Aspettati [[l:Q:e4e5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 54,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"a1e7395ef2","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":16.280708819975835,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}
- Avversario: **dxe4** (23.8%, 70554 partite, solida)
  - Base (mossa): Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Francese Rubinstein» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d5e4]] si gioca nel 21,8% dei casi [[f:7]]. Aspettati [[l:Q:c3e4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 79,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [3] {"openingId":"a6caea72eb","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d5e4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":21.778289172958402,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5e4"} [8] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"}
- Avversario: **Bb4** (22.7%, 67280 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:f8b4]] si gioca nel 20,4% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e4e5]], compare nel 30,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"86230a09b8","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":20.43692763583059,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 34: 1. d4 e5 2. dxe5 d6 3. Nf3

- FEN: `rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.55: Nc6 Bg5 f6 exf6 Nxf6 e3 Be7 Bd3 Bg4 Nc3
  - +1.65: Nd7 Bg5 f6 exf6 Ngxf6 e4 Be7 Nc3 O-O Bc4+
  - +1.77: Be6 Nc3 Nc6 Bg5 Be7 Bxe7 Qxe7 exd6 cxd6 Qd2
  - +1.78: Bg4 Bg5 Qd7 Nc3 Nc6 exd6 Bxd6 Nb5 Nge7 Nxd6+
  - +1.89: h6 Nc3 Nc6 Bf4 g5 Bg3 g4 Nd4 Nxe5 Qd2
- Fascia: 33580 partite; vince il Bianco 54.8%, patta 5.4%, vince il Nero 39.8%
- Mosse più giocate: Nc6 60.1%, Bg4 33.9%, dxe5 1.5%, f6 1.3%, h6 0.7%
- Avversario: **Nc6** (60.1%, 20183 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 69,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e5d6]], che compare nel 43,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1g5]] [[f:8]], che attacca la donna in d8 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":69.5854931906434,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":3,"percent":43.1803813263235,"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5d6"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [9] {"kind":"attacca","params":{"casa":"d8","con":"b","da":"g5","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"}
- Avversario: **Bg4** (33.9%, 11400 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g4 [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g4 [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:b8c6]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:c8g4]] si vede nel 33,9% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:c1g5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 27,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [4] {"a":"b8c6","b":"c8g4","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":33.948779035139964,"pos":"rnbqkbnr/ppp2ppp/3p4/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8g4"} [6] {"level":4,"percent":27.271929824561404,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [7] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 35: 1. d4 e5 2. dxe5 Nc6 3. Nf3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.06: d5 Bf4 Bc5 e3 Nge7 Nc3 O-O Qd2 Bb6 Be2
  - +1.17: d6 Bg5 f6 exf6 Nxf6 Nc3 Be7 e3 O-O Be2
  - +1.30: Bc5 Nc3 f6 Bf4 fxe5 Nxe5 Nf6 Nxc6 bxc6 e3
  - +1.32: Qe7 Bf4 f6 exf6 Nxf6 Nc3 d6 e3 h6 Bd3
  - +1.35: h6 Nc3 Bb4 Bd2 d5 e3 Nge7 a3 Ba5 Ne2
- Fascia: 86411 partite; vince il Bianco 52.0%, patta 4.9%, vince il Nero 43.0%
- Mosse più giocate: Qe7 72.1%, d6 10.8%, Bc5 6.6%, d5 3.3%, Nge7 2.9%
- Avversario: **Qe7** (72.1%, 62342 partite, solida)
  - Base (mossa): La donna in e7 tiene d'occhio la casa e5 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Englund, linea principale» [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: La donna in e7 tiene d'occhio la casa e5 al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto Englund, linea principale» [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. La prima scelta dell'analisi è [[l:P:d7d5]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d8e7]] compare nel 72,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:c1f4]], che compare nel 39,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1c3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"e7","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8e7"} [2] {"openingId":"29647f4be8","pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"d8e7","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":72.72512050671034,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [7] {"level":3,"percent":39.11911269823794,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [9] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}

## Posizione 36: 1. d4 d5 2. c4 e6 3. Nc3 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.22: cxd5 exd5 Bg5 Be7 e3 O-O Bd3 h6 Bh4 c6
  - +0.16: Nf3 c5 cxd5 cxd4 Qxd4 exd5 Bg5 Be7 e3 O-O
  - +0.12: Bg5 Be7 cxd5 Nxd5 Bxe7 Qxe7 Rc1 O-O e3 Nxc3
  - 0.00: e3 Be7 b3 O-O Bd3 c5 Nf3 cxd4 exd4 b6
  - 0.00: Bf4 c5 Nf3 cxd4 Nxd4 Nbd7 Qa4 Bc5 Nb3 O-O
- Fascia: 399300 partite; vince il Bianco 49.6%, patta 6.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 36.0%, Nf3 25.0%, cxd5 20.5%, e3 7.4%, Bf4 5.3%
- La tua mossa: **cxd5** (regola: identita)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna rifiutato Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c4d5]] compare nell'11,8% delle partite tra giocatori da 1000 a 1399 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:e6d5]], che compare nel 72,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f6d5]] [[f:8]], che prende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"openingId":"d14578aed2","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":11.788132218239745,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c4d5"} [7] {"level":2,"percent":72.87591240875912,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [9] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"}

## Posizione 37: 1. d4 d5 2. c4 e6 3. Nc3 c6

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: e3 Nf6 Nf3 a6 b3 Bb4 Bd2 Nbd7 Bd3 Bd6
  - +0.21: Nf3 Nf6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O
  - +0.17: e4 dxe4 Nxe4 Bb4+ Bd2 Qxd4 Bxb4 Qxe4+ Ne2 Na6
- Fascia: 102115 partite; vince il Bianco 50.6%, patta 6.4%, vince il Nero 42.9%
- Mosse più giocate: Nf3 44.6%, cxd5 13.2%, Bf4 11.9%, e4 11.1%, e3 11.1%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e2e3]] si gioca nel 9,6% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g8f6]], che compare nel 42,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":9.564117066249988,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":42.41469816272966,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 38: 1. d4 d5 2. c4 e6 3. Nc3 Bb4

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.32: e3 Nf6 a3 Bxc3+ bxc3 c5 cxd5 exd5 Bd3 O-O
  - +0.29: a3 Bxc3+ bxc3 Nf6 e3 c5 cxd5 exd5 Bd3 b6
  - +0.26: cxd5 exd5 Bf4 c5 dxc5 Nf6 e3 O-O Bd3 Bxc5
- Fascia: 32891 partite; vince il Bianco 53.5%, patta 5.7%, vince il Nero 40.8%
- Mosse più giocate: Nf3 31.8%, cxd5 14.1%, e3 12.9%, a3 9.9%, Bd2 8.0%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a3]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e2e3]] compare nel 10% delle partite tra giocatori da 1400 a 1799 [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 45,6% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c7c5]] [[f:7]], che sfida il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"a2a3","distacco":"minimo","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":10.01161375180153,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":45.594220594220594,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c7c5"} [8] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 39: 1. d4 d5 2. c4 e6 3. Nc3 c5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.35: cxd5 exd5 Nf3 Nc6 dxc5 d4 Na4 Bxc5 Nxc5 Qa5+
  - +0.14: e3 Nc6 Nf3 cxd4 Nxd4 Nf6 cxd5 exd5 Be2 Bb4
  - +0.10: Nf3 cxd4 Nxd4 e5 Ndb5 a6 Qa4 Bd7 cxd5 Nf6
  - 0.00: dxc5 d4 Na4 Bd7 b4 Bxa4 Qxa4+ Nd7 Nf3 a5
  - -0.73: Be3 e5 Bd2 cxd4 Nxd5 Nf6 e3 Nxd5 cxd5 Qxd5
- Fascia: 20114 partite; vince il Bianco 48.2%, patta 6.5%, vince il Nero 45.4%
- Mosse più giocate: cxd5 41.4%, Nf3 21.7%, e3 21.4%, dxc5 11.1%, Bf4 2.9%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:e2e3]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c4d5]] compare nel 30,3% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e6d5]], compare nell'84,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c4d5"} [4] {"a":"c4d5","b":"e2e3","distacco":"piccolo","pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":30.306841046277665,"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c4d5"} [6] {"level":3,"percent":84.73061325829678,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [7] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 40: 1. d4 d5 2. c4 c6 3. Nc3 Nf6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.27: Nf3 e6 Bg5 h6 Bh4 Be7 e3 O-O Be2 dxc4
  - +0.24: e3 e6 Nf3 Nbd7 Qc2 Bd6 Bd3 dxc4 Bxc4 O-O
  - +0.23: cxd5 cxd5 Nf3 Nc6 Bf4 Bf5 Qb3 Na5 Qa4+ Bd7
- Fascia: 207811 partite; vince il Bianco 49.6%, patta 6.7%, vince il Nero 43.7%
- Mosse più giocate: Nf3 41.1%, Bg5 19.8%, cxd5 12.1%, e3 10.9%, Bf4 9.7%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 37,8% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c8f5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 29,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"68d002883f","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":37.80487804878049,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":29.34180595391158,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 41: 1. d4 d5 2. c4 c6 3. Nc3 e6

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: e3 Nf6 Nf3 a6 b3 Bb4 Bd2 Nbd7 Bd3 Bd6
  - +0.21: Nf3 Nf6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O
  - +0.17: e4 dxe4 Nxe4 Bb4+ Bd2 Qxd4 Bxb4 Qxe4+ Ne2 Na6
- Fascia: 102115 partite; vince il Bianco 50.6%, patta 6.4%, vince il Nero 42.9%
- Mosse più giocate: Nf3 44.6%, cxd5 13.2%, Bf4 11.9%, e4 11.1%, e3 11.1%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e2e3]] si gioca nel 9,6% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g8f6]], che compare nel 42,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":9.564117066249988,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":42.41469816272966,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 42: 1. d4 d5 2. c4 c6 3. Nc3 Bf5

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +1.45: Qb3 Qb6 Qxb6 axb6 cxd5 Nf6 dxc6 bxc6 f3 Na6
  - +0.80: cxd5 cxd5 Qb3 Nc6 Nf3 Nf6 Qxb7 Bd7 Bf4 Rc8
  - +0.56: Nf3 e6 Qb3 Qc7 Bf4 dxc4 Bxc7 cxb3 e4 Bg6
  - +0.54: f3 e5 dxe5 d4 e4 Be6 Nce2 Qa5+ Bd2 Qxe5
  - +0.46: Bf4 Nf6 Qb3 Nbd7 Nf3 Qb6 c5 Qxb3 axb3 h6
- Fascia: 27144 partite; vince il Bianco 54.7%, patta 5.7%, vince il Nero 39.5%
- Mosse più giocate: Nf3 32.2%, cxd5 22.5%, Bf4 15.1%, Qb3 11.4%, e3 9.6%
- La tua mossa: **Qb3** (regola: punizione)
  - Base (mossa): La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1b3 d8b6 b3b6 a7b6 c4d5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c4d5]], la differenza è sensibile [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d1b3]] si vede nel 7,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d8b6]], compare nel 24,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d1b3"} [3] {"base":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","line":["d1b3","d8b6","b3b6","a7b6","c4d5"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d1b3"} [6] {"a":"d1b3","b":"c4d5","distacco":"sensibile","pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":7.922725954862436,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"d1b3"} [8] {"level":3,"percent":24.802314368370297,"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [9] {"pos":"rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -","type":"migliore","uci":"d8b6"}

## Posizione 43: 1. d4 d5 2. c4 c6 3. Nc3 dxc4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3
  - +0.11: e4 b5 a4 b4 Na2 Nf6 e5 Nd5 Bxc4 e6
  - 0.00: Nf3 b5 a4 b4 Ne4 Nf6 Nxf6+ exf6 e4 Qe7
  - 0.00: a4 e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5
  - 0.00: g3 Nf6 Nf3 b5 Bg2 e6 O-O Bb7 Ne5 a6
- Fascia: 25734 partite; vince il Bianco 51.3%, patta 5.4%, vince il Nero 43.3%
- Mosse più giocate: a4 40.7%, e4 33.1%, e3 15.6%, Nf3 5.9%, Bf4 3.0%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:e2e3]] compare nel 15,6% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:b7b5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 62,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"e2e4","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":15.636900598430092,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":62.44520214320507,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b7b5"}

## Posizione 44: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.28: e3 a6 Bxc4 c5 O-O e6 dxc5 Qxd1 Rxd1 Bxc5
  - +0.12: Qa4+ Nc6 Qxc4 e5 Nxe5 Nxe5 dxe5 Ng4 Nc3 c6
  - 0.00: Nc3 a6 e4 b5 e5 Nd5 a4 e6 axb5 Bb4
- Fascia: 21292 partite; vince il Bianco 53.5%, patta 6.6%, vince il Nero 39.9%
- Mosse più giocate: e3 43.1%, Nc3 33.9%, g3 12.0%, Qa4+ 5.7%, Bg5 1.5%
- La tua mossa: **e3** (regola: identita)
  - Base (mossa): Lasciando e2, il pedone libera la strada al tuo alfiere in f1 [[f:1]]. Un passo piccolo, con un effetto concreto.
  - Approfondita: Un passo piccolo con un effetto preciso: la casa e2 si libera e l'alfiere in f1 ha la strada aperta [[f:1]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:2]]. L'alternativa [[l:P:d1a4]] resta poco indietro [[f:3]][[f:4]]. Per il Nero una possibile continuazione è [[l:Q:a7a6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"cc64be9b9a","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1a4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 45: 1. d4 d5 2. c4 dxc4 3. Nf3 e6

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.19: e3 a6 Bxc4 Nf6 O-O c5 b3 Nbd7 Bb2 Be7
  - +0.18: Qa4+ Nd7 e4 c5 Bxc4 cxd4 O-O Bc5 b4 Bd6
  - +0.14: g3 c5 Bg2 Nc6 Qa4 cxd4 Nxd4 Qxd4 Bxc6+ Bd7
- Fascia: 14319 partite; vince il Bianco 55.3%, patta 5.9%, vince il Nero 38.8%
- Mosse più giocate: e3 30.4%, e4 21.6%, Nc3 21.6%, g3 13.9%, Qa4+ 7.2%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1a4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e2e3]] compare nel 22,7% delle partite tra giocatori da 1000 a 1399 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:b7b5]], che compare nel 23,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:7]], che sfida il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1a4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":22.718839601956486,"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":23.40028991509629,"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7b5"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [8] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 46: 1. d4 d5 2. c4 dxc4 3. Nf3 Bg4

- FEN: `rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.96: Ne5 Bd7 Nc3 e6 e4 b5 Qh5 g6 Qf3 Nf6
  - +0.50: e3 e6 Bxc4 Nf6 Nc3 c5 Qa4+ Nbd7 Ne5 cxd4
  - +0.44: Nc3 Bxf3 gxf3 Nd7 e4 Nb6 Be3 e6 Qc2 c6
- Fascia: 3122 partite; vince il Bianco 59.1%, patta 4.9%, vince il Nero 36.0%
- Mosse più giocate: Ne5 36.0%, e3 32.3%, Nc3 9.5%, e4 7.2%, g3 6.2%
- La tua mossa: **Ne5** (regola: punizione)
  - Base (mossa): Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa il cavallo in e5 attacca insieme l'alfiere in g4, che nessun pezzo protegge, e il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:f3e5]] compare nel 10,3% delle partite tra giocatori da 1000 a 1399 [[f:6]]. Aspettati soprattutto [[l:Q:g4e6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 45,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4d7]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"g4","casa2":"c4","chi":"","chiPezzo":"","con":"n","da":"e5","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"e2e3","distacco":"piccolo","pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":10.31417941298057,"pos":"rn1qkbnr/ppp1pppp/8/8/2pP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":2,"percent":45.85858585858586,"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4e6"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4d7"} [9] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"n","da":"g4","pezzo":"b"},"pos":"rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 47: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.91: Nf3 Bf5 Nbd2 Nf6 Qb3 Qc8 e4 Bxe4 Nxe4 Nxe4
  - +0.66: e4 Nf6 Bd3 e5 dxe5 Ng4 Bb5+ c6 Qxd8+ Kxd8
  - +0.47: a3 Nb6 Nf3 g6 e4 Bg7 a4 a5 Bb5+ c6
- Fascia: 51387 partite; vince il Bianco 59.2%, patta 5.2%, vince il Nero 35.6%
- Mosse più giocate: e4 74.9%, Nf3 15.2%, Nc3 8.9%, g3 0.5%, e3 0.3%
- La tua mossa: **Nf3** (regola: punizione)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:e2e4]], resta poco indietro [[f:4]][[f:5]]. Tra giocatori sotto i 1000 [[l:P:g1f3]] si vede nel 10,1% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 36,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f7f5]] [[f:8]], che controlla la casa e4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"e2e4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":10.099535500995355,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [7] {"level":1,"percent":36.48989898989899,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f7f5"} [9] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f7f5"}

## Posizione 48: 1. d4 d5 2. c4 Nf6 3. cxd5 Qxd5

- FEN: `rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.98: Nc3 Qd6 Nf3 Bf5 g3 Nc6 a3 Nd5 Bg2 Nxc3
  - +0.73: Nf3 e6 a3 c5 Nc3 Qd8 Bf4 cxd4 Nxd4 Nd5
  - +0.27: e3 e5 Nc3 Bb4 Bd2 Bxc3 Bxc3 Ne4 Nf3 Nc6
  - +0.04: Be3 e5 Nc3 Bb4 Nf3 Qa5 dxe5 Ne4 Bd2 Bxc3
- Fascia: 16675 partite; vince il Bianco 59.4%, patta 5.1%, vince il Nero 35.5%
- Mosse più giocate: Nc3 93.8%, Nf3 5.0%, e4 0.6%, e3 0.5%, a3 0.1%
- La tua mossa: **Nc3** (regola: punizione)
  - Base (mossa): Con questa mossa il cavallo in c3 mette sotto tiro la donna in d5, che vale più del cavallo [[f:1]]. Il cavallo in c3 difende il pedone in a2, che la donna in d5 attacca [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il cavallo in c3 mette sotto tiro la donna in d5, che vale più del cavallo [[f:1]]. Il cavallo in c3 difende il pedone in a2, che la donna in d5 attacca [[f:2]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa e4 al centro [[f:3]][[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b1c3]] compare nell'88,5% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:d5a5]], che compare nel 38,5% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:d5d8]] [[f:10]], che mette al sicuro la donna [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"g1f3","distacco":"piccolo","pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":88.46034536242374,"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":38.52272062693724,"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [10] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5d8"} [11] {"kind":"mette-in-salvo","params":{"a":"d8","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"}

## Posizione 49: 1. d4 d5 2. c4 e5 3. dxe5 d4

- FEN: `rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.74: a3 Ne7 f4 a5 Nf3 Nec6 g3 h5 h3 Bf5
  - +0.68: Nd2 Nc6 Ngf3 Nge7 Nb3 Ng6 Nbxd4 Ngxe5 Nxe5 Nxe5
  - +0.65: Nf3 Nc6 a3 g6 Bg5 Qd7 Bf4 Bg7 g3 f6
  - +0.48: g3 Nc6 Nf3 Nge7 Bg2 Ng6 O-O Ngxe5 Nxe5 Nxe5
  - +0.17: h3 Nc6 Nf3 Bf5 a3 Nge7 b4 Ng6 Bb2 Ngxe5
- Fascia: 42667 partite; vince il Bianco 48.9%, patta 5.8%, vince il Nero 45.2%
- Mosse più giocate: Nf3 69.5%, a3 11.8%, e3 10.0%, e4 2.6%, f4 1.8%
- La tua mossa: **Nf3** (regola: identita)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:1]][[f:2]]. Da f3 il cavallo protegge il pedone in e5, che prima era senza protezione [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:1]][[f:2]]. Da f3 il cavallo protegge il pedone in e5, che prima era senza protezione [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Albin Countergambit, Normal Line» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. La prima scelta dell'analisi è [[l:P:a2a3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,5% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b8c6]], compare nell'80% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e5","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"8aee2c01d5","pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"a2a3"} [7] {"a":"a2a3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [8] {"level":4,"percent":69.51039445004335,"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"level":4,"percent":80.02023950075898,"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 50: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.19: c4 O-O Be2 b6 O-O Bb7 Nc3 d5 cxd5 Nxd5
  - 0.00: Be2 d5 b4 O-O O-O a5 c3 Nbd7 a4 Re8
  - 0.00: a3 O-O c4 c5 dxc5 Ne4 Qd5 Nf6
- Fascia: 34798 partite; vince il Bianco 44.1%, patta 6.7%, vince il Nero 49.2%
- Mosse più giocate: Bd3 38.3%, Be2 19.7%, c4 14.9%, b3 7.7%, Nbd2 4.9%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:c2c4]] si gioca nel 9,7% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 64,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che controlla la casa e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"f1e2","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":9.672847525687965,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":64.42875902823376,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 51: 1. d4 Nf6 2. Nf3 d5 3. c4 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7
  - +0.08: g3 Bb4+ Bd2 Be7 Bg2 c6 O-O O-O Qc2 Nbd7
  - +0.08: cxd5 exd5 Nc3 c6 Qc2 g6 Bg5 Be7 e3 Bf5
- Fascia: 216885 partite; vince il Bianco 50.1%, patta 7.5%, vince il Nero 42.4%
- Mosse più giocate: Nc3 38.0%, g3 31.7%, Bg5 13.5%, e3 7.4%, cxd5 4.5%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 35,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8b4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"ee00c6724f","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":35.2991191162404,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 52: 1. d4 Nf6 2. Nf3 d5 3. c4 c6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.24: e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 dxc4 Nxg6 hxg6
  - +0.21: Nc3 e6 Bg5 Be7 e3 h6 Bh4 O-O Bd3 dxc4
  - +0.21: g3 Bg4 Bg2 e6 Qb3 Qb6 h3 Bxf3 Bxf3 Be7
  - +0.13: cxd5 cxd5 Nc3 Nc6 Bf4 Bf5 e3 e6 Be2 Bb4
  - +0.13: Qb3 dxc4 Qxc4 Bf5 g3 e6 Bg2 Be7 Nc3 Nbd7
- Fascia: 116715 partite; vince il Bianco 50.9%, patta 7.4%, vince il Nero 41.7%
- Mosse più giocate: Nc3 49.9%, g3 18.5%, e3 12.7%, cxd5 6.0%, Bg5 4.0%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Slav Defense: Quiet Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:1]]. Questa mossa porta alla posizione chiamata «Slav Defense: Quiet Variation» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e2e3]] si gioca nel 12,7% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:c8g4]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 35,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8f5]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"448d3c285c","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":12.65047337531594,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":35.05363488426156,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [9] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"}

## Posizione 53: 1. d4 Nf6 2. Nf3 d5 3. c4 dxc4

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.28: e3 a6 Bxc4 c5 O-O e6 dxc5 Qxd1 Rxd1 Bxc5
  - +0.12: Qa4+ Nc6 Qxc4 e5 Nxe5 Nxe5 dxe5 Ng4 Nc3 c6
  - 0.00: Nc3 a6 e4 b5 e5 Nd5 a4 e6 axb5 Bb4
- Fascia: 21292 partite; vince il Bianco 53.5%, patta 6.6%, vince il Nero 39.9%
- Mosse più giocate: e3 43.1%, Nc3 33.9%, g3 12.0%, Qa4+ 5.7%, Bg5 1.5%
- La tua mossa: **e3** (regola: identita)
  - Base (mossa): Lasciando e2, il pedone libera la strada al tuo alfiere in f1 [[f:1]]. Un passo piccolo, con un effetto concreto.
  - Approfondita: Un passo piccolo con un effetto preciso: la casa e2 si libera e l'alfiere in f1 ha la strada aperta [[f:1]]. Il nome della posizione è «Queen's Gambit Accepted: Normal Variation» [[f:2]]. L'alternativa [[l:P:d1a4]] resta poco indietro [[f:3]][[f:4]]. Per il Nero una possibile continuazione è [[l:Q:a7a6]] [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"cc64be9b9a","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1a4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 54: 1. d4 Nf6 2. Nf3 e6 3. c4 d5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: Nc3 Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7
  - +0.08: g3 Bb4+ Bd2 Be7 Bg2 c6 O-O O-O Qc2 Nbd7
  - +0.08: cxd5 exd5 Nc3 c6 Qc2 g6 Bg5 Be7 e3 Bf5
- Fascia: 216885 partite; vince il Bianco 50.1%, patta 7.5%, vince il Nero 42.4%
- Mosse più giocate: Nc3 38.0%, g3 31.7%, Bg5 13.5%, e3 7.4%, cxd5 4.5%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Three Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 35,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8b4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 35,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"ee00c6724f","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":35.536857998684944,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":35.2991191162404,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8b4"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 55: 1. d4 Nf6 2. Nf3 e6 3. c4 b6

- FEN: `rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.23: a3 Bb7 Bf4 Bd6 Bxd6 cxd6 Nc3 d5 e3 O-O
  - +0.17: g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 O-O O-O c6
  - +0.17: Nc3 Bb4 e3 O-O Bd3 d5 O-O c5 dxc5 dxc4
  - +0.10: e3 Bb7 Bd3 d5 O-O Bd6 b3 O-O cxd5 Nxd5
  - +0.06: Qc2 Bb7 Nc3 Bb4 Bd2 O-O e3 Bxc3 Bxc3 Ne4
- Fascia: 29398 partite; vince il Bianco 47.9%, patta 7.8%, vince il Nero 44.3%
- Mosse più giocate: g3 40.2%, Nc3 32.3%, a3 10.3%, Bg5 8.2%, e3 5.2%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Ora l'alfiere in f8 non ha più libera la casa b4, controllata dal pedone in a3 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Indian Defense: Petrosian Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora l'alfiere in f8 non ha più libera la casa b4, controllata dal pedone in a3 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Indian Defense: Petrosian Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:a2a3]] si gioca nel 10,3% dei casi [[f:6]]. Aspettati [[l:Q:c8b7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'84,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b4","chi":"f8","da":"a3","pezzo":"b"},"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"a2a3"} [2] {"openingId":"1afaa346f4","pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"a2a3"} [5] {"a":"a2a3","b":"g2g3","distacco":"minimo","pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":10.320429961221851,"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"a2a3"} [7] {"level":4,"percent":84.11682892906815,"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8b7"} [8] {"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8b7"}

## Posizione 56: 1. d4 Nf6 2. Nf3 e6 3. c4 Bb4+

- FEN: `rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.23: Nbd2 O-O a3 Bxd2+ Bxd2 d6 Qc2 Qe7 e3 e5
  - +0.13: Bd2 Bxd2+ Qxd2 O-O g3 d5 Bg2 c6 Qc2 b6
  - -0.07: Nc3 O-O e3 d6 Qc2 e5 Bd2 Re8 h3 a5
  - -0.32: Nfd2 O-O e3 d5 Be2 b6 O-O Bb7 Nc3 Nbd7
  - -5.36: Qd2 Bxd2+ Bxd2 c5 dxc5 Na6 g3 Nxc5 Bg2 d5
- Fascia: 24891 partite; vince il Bianco 48.5%, patta 7.7%, vince il Nero 43.8%
- Mosse più giocate: Bd2 64.0%, Nc3 20.9%, Nbd2 14.9%, Nfd2 0.1%, Qd2 0.1%
- La tua mossa: **Nbd2** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in d2: da lì ferma lo scacco [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Bogo-Indian Defense: Grünfeld Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in d2: da lì ferma lo scacco [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Bogo-Indian Defense: Grünfeld Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1d2]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:b1d2]] compare nel 14,9% delle partite tra giocatori da 1800 a 2199 [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e8g8]], che compare nel 35,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:b7b6]] [[f:9]], che lasciando b7 apre la strada all'alfiere in c8 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"para-scacco","params":{"a":"d2","modo":"in-mezzo","pezzo":"n"},"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"openingId":"cd07bc06d0","pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"c1d2","distacco":"minimo","pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":14.9210558033024,"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1d2"} [8] {"level":4,"percent":35.44438531133582,"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7b6"} [10] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7b6"}

## Posizione 57: 1. d4 Nf6 2. Nf3 e6 3. c4 c5

- FEN: `rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.57: d5 b5 dxe6 fxe6 cxb5 d5 Bf4 Bd6 Bxd6 Qxd6
  - +0.12: e3 cxd4 exd4 Bb4+ Nc3 d5 cxd5 exd5 Bb5+ Nc6
  - +0.04: Nc3 cxd4 Nxd4 d5 e3 Nc6 cxd5 exd5 Bb5 Bd7
  - 0.00: a3 cxd4 Nxd4 Be7 Nc3 O-O Bf4 Nh5 Bd2 Nf6
  - 0.00: g3 cxd4 Nxd4 d5 Bg2 e5 Nf3 d4 e3 Nc6
- Fascia: 14544 partite; vince il Bianco 49.5%, patta 6.6%, vince il Nero 43.9%
- Mosse più giocate: d5 40.8%, Nc3 19.8%, e3 19.7%, g3 10.3%, Bg5 6.3%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Seguendo la linea [[l:P:d4d5 b7b5 d5e6 f7e6 c4b5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Ora il cavallo in b8 non ha più libera la casa c6, controllata dal pedone in d5 [[f:1]]. Seguendo la linea [[l:P:d4d5 b7b5 d5e6 f7e6 c4b5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e2e3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d4d5]] compare nel 40,8% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e6d5]]: la trovi nel 64,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b7b5]] [[f:8]], che lasciando b7 apre la strada all'alfiere in c8 [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"c6","chi":"b8","da":"d5","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [2] {"base":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","line":["d4d5","b7b5","d5e6","f7e6","c4b5"],"points":1,"side":"w","type":"materiale"} [3] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [5] {"a":"d4d5","b":"e2e3","distacco":"piccolo","pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":40.80720572057206,"pos":"rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4d5"} [7] {"level":4,"percent":64.28045186640472,"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b7b5"} [9] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b7b5"}

## Posizione 58: 1. d4 Nf6 2. Nf3 d6 3. c4 g6

- FEN: `rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.66: Nc3 Bg7 e4 O-O Be2 e5 O-O h6 Re1 Qe7
  - +0.50: h3 Bg7 Nc3 O-O e4 e5 d5 Nh5 a3 Qe7
  - +0.42: g3 Bg7 Bg2 O-O O-O c6 Nc3 Bf5 Be3 d5
  - +0.29: e3 Bg7 Be2 O-O Nc3 e5 O-O Bf5 Qb3 b6
  - +0.13: Qb3 c5 dxc5 dxc5 Nc3 Nc6 g3 Bg7 Bg2 Nd4
- Fascia: 20964 partite; vince il Bianco 49.5%, patta 6.6%, vince il Nero 43.8%
- Mosse più giocate: Nc3 66.1%, g3 20.8%, e3 4.0%, Bg5 3.3%, Bf4 1.9%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:h2h3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 66,1% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8g7]], compare nel 95,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"h2h3","distacco":"piccolo","pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":66.09902690326274,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":95.44361576394832,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 59: 1. d4 Nf6 2. Nf3 c5 3. d5 d6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.70: c4 e6 Nc3 exd5 cxd5 g6 e4 Bg7 Nd2 O-O
  - +0.59: Nc3 e6 e4 Be7 Be2 exd5 exd5 O-O O-O Na6
  - +0.56: a4 e6 e4 exd5 exd5 Be7 Bb5+ Bd7 O-O O-O
- Fascia: 3287 partite; vince il Bianco 48.6%, patta 6.2%, vince il Nero 45.2%
- Mosse più giocate: c4 60.2%, Nc3 22.5%, g3 5.0%, Bg5 4.4%, Bf4 2.2%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in c4 difende il pedone in d5, che il cavallo in f6 attacca [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in c4 difende il pedone in d5, che il cavallo in f6 attacca [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c2c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 60,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:g7g6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 40,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e7e6]] [[f:8]], che sfida il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"d5","chi":"n","con":"p","da":"c4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":60.20687557042896,"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [7] {"level":4,"percent":40.535766853105685,"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [9] {"kind":"sfida-centro","params":{"casa":"d5","da":"e6"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 60: 1. d4 Nf6 2. Nf3 c5 3. d5 e6

- FEN: `rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.39: Nc3 Nxd5 Nxd5 exd5 Qxd5 Nc6 e4 Be7 Bc4 O-O
  - +0.38: c4 b5 dxe6 fxe6 cxb5 d5 Nc3 Nbd7 e4 d4
  - 0.00: dxe6 fxe6 Bf4 Nc6 c4 Nh5 Bd2 Nf6
  - 0.00: Bg5 Qa5+ c3 Nxd5 e4 Nf6 e5 Ne4 Bf4 Qc7
  - -0.30: e4 Nxe4 c4 Be7 Bd3 Nf6 Nc3 d6 O-O O-O
- Fascia: 2816 partite; vince il Bianco 47.2%, patta 5.4%, vince il Nero 47.4%
- Mosse più giocate: c4 62.5%, dxe6 19.2%, Nc3 13.0%, d6 3.4%, Bg5 1.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il pedone in d5, sotto il tiro del pedone in e6, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d5, sotto il tiro del pedone in e6, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b1c3]] si vede nel 13% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e6d5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 52,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f6d5]] [[f:9]], che prende il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"e6","casa":"d5","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":12.997159090909092,"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":4,"percent":52.55198487712666,"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [9] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f6d5"} [10] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f6d5"}

## Posizione 61: 1. d4 e6 2. e4 d5 3. Nc3 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7
  - +0.19: Bg5 dxe4 Nxe4 Nbd7 Nf3 h6 Bxf6 Nxf6 Bd3 Nxe4
  - 0.00: Qd3 c5 exd5 exd5 Bg5 cxd4 Qxd4 Be7 Bb5+ Nc6
  - 0.00: exd5 exd5 h3 Bd6 Bd3 O-O Nf3 Re8+ Ne2 c5
  - 0.00: Bd3 c5 Nf3 c4 e5 cxd3 exf6 dxc2 Qxc2 gxf6
- Fascia: 127649 partite; vince il Bianco 47.7%, patta 5.8%, vince il Nero 46.5%
- Mosse più giocate: e5 54.7%, Bg5 29.8%, exd5 5.9%, Bd3 5.2%, f3 1.9%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Ora l'alfiere in f8 non ha più libera la casa d6, controllata dal pedone in e5 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1g5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e4e5]] compare nel 54,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:f6d7]], compare nel 51,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"f8","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"22f762ec32","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"}

## Posizione 62: 1. d4 e6 2. e4 d5 3. Nc3 dxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.36: Nxe4 Nd7 c3 Ngf6 Bd3 Nxe4 Bxe4 Nf6 Bc2 Bd7
  - -0.47: a3 Nf6 Bg5 Be7 Nge2 Nbd7 Ng3 Nb6 Qd2 h6
  - -0.67: h4 Nc6 Nge2 f5 Bg5 Nf6 f3 exf3 gxf3 Bd6
- Fascia: 74314 partite; vince il Bianco 51.0%, patta 6.9%, vince il Nero 42.1%
- Mosse più giocate: Nxe4 87.0%, f3 11.7%, Bc4 0.3%, Be3 0.3%, Bf4 0.3%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 79,8% delle partite [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 38,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"a2a3","distacco":"sensibile","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":3,"percent":38.9200466011,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 63: 1. d4 e6 2. e4 d5 3. Nc3 Bb4

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.40: e5 c5 a3 Ba5 Qg4 Ne7 dxc5 Bxc3+ bxc3 O-O
  - +0.15: exd5 exd5 Bd3 Nf6 a3 Bxc3+ bxc3 O-O Ne2 Re8
  - +0.08: Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6 d5 exd5 Qxd5 Be6
  - 0.00: a3 Bxc3+ bxc3 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6 Bd7
  - 0.00: Qd3 dxe4 Qxe4 Nf6 Qh4 b6 Nf3 Bb7 Bd2 Nbd7
- Fascia: 67585 partite; vince il Bianco 50.5%, patta 5.7%, vince il Nero 43.8%
- Mosse più giocate: e5 48.3%, exd5 18.0%, Bd3 12.8%, a3 5.5%, Bd2 4.8%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Il pedone in e5 controlla la casa d6: se l'alfiere in b4 si mette lì, può essere preso [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e4d5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 30,8% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c7c5]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 49,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8e7]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"b4","da":"e5","pezzo":"b"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"1a4a943f78","pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"e4d5","distacco":"piccolo","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":3,"percent":49.60411910428911,"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [10] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8e7"}

## Posizione 64: 1. d4 e5 2. dxe5 d6 3. Nf3 Nc6

- FEN: `r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +1.42: Bg5 f6 exf6 Nxf6 Nc3 Be7 e3 O-O Be2 Kh8
  - +1.18: exd6 Bxd6 Nc3 Nf6 Nb5 O-O Nxd6 cxd6 c3 Qa5
  - +1.03: Bf4 Bg4 exd6 Qf6 e3 Bxd6 Bxd6 O-O-O Nbd2 Qxd6
- Fascia: 29521 partite; vince il Bianco 53.5%, patta 5.4%, vince il Nero 41.1%
- Mosse più giocate: exd6 33.1%, Bg5 23.4%, Bf4 21.9%, e4 7.9%, Nc3 6.6%
- La tua mossa: **Bg5** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5: da lì attacca la donna in d8, che vale più dell'alfiere [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5: da lì attacca la donna in d8, che vale più dell'alfiere [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e5d6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c1g5]] si gioca nel 14,4% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:f7f6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 58,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d8d7]] [[f:8]], che mette al sicuro la donna [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"attacca","params":{"casa":"d8","con":"b","da":"g5","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [5] {"a":"c1g5","b":"e5d6","distacco":"piccolo","pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":14.426180414600873,"pos":"r1bqkbnr/ppp2ppp/2np4/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1g5"} [7] {"level":3,"percent":58.45834294945765,"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f7f6"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"d8d7"} [9] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"g5","con":"b","da":"d8","pezzo":"q"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"d8d7"}

## Posizione 65: 1. d4 e5 2. dxe5 d6 3. Nf3 Bg4

- FEN: `rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +1.45: Nc3 Nc6 Bg5 Qd7 exd6 Bxd6 Nb5 Nge7 Nxd6+ cxd6
  - +1.35: Bg5 Qd7 Nc3 Nc6 exd6 Bxd6 Nb5 Nge7 Nxd6+ cxd6
  - +1.24: h3 Bxf3 exf3 Nc6 exd6 Bxd6 Qe2+ Nge7 Nc3 Be5
- Fascia: 11400 partite; vince il Bianco 53.3%, patta 5.6%, vince il Nero 41.1%
- Mosse più giocate: Bg5 27.3%, Bf4 22.4%, exd6 17.0%, e4 7.3%, Nc3 6.5%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1g5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:b1c3]] si vede nel 6,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b8c6]], compare nell'84,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1g5","distacco":"minimo","pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":6.508771929824561,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":84.34343434343434,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/6b1/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 66: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7

- FEN: `r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.65: Nc3 Nxe5 Bf4 d6 Qd4 f6 O-O-O c6 Kb1 h5
  - +1.63: Bg5 Qe6 Bf4 d6 exd6 Qf6 Qc1 Bxd6 Bxd6 Qxd6
  - +1.59: Bf4 d6 exd6 Qf6 Qc1 Bxd6 Bxd6 Qxd6 Qd2 Qxd2+
  - +1.05: e4 d6 Nc3 dxe5 Bb5 a6 Ba4 Qd6 Qe2 b5
  - +0.99: c4 Nxe5 Nc3 d6 e4 c6 Nd4 g6 Be2 Bg7
- Fascia: 67233 partite; vince il Bianco 52.0%, patta 4.9%, vince il Nero 43.1%
- Mosse più giocate: Bf4 30.9%, Nc3 21.2%, Qd5 12.4%, Bg5 12.0%, e3 6.0%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1g5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b1c3]] compare nel 19,4% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Aspettati [[l:Q:c6e5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 93,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1g5","distacco":"minimo","pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.412837537038723,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":93.23227243336446,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [8] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"}

## Posizione 67: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.27: Nxd5 e4 Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2
  - +0.30: exd5 Bg5 c6 e3 h6 Bh4 Be7 Bd3 O-O Nge2
  - +1.15: c5 dxc6 Nxc6 Nf3 Bb4 Qd3 O-O e4 e5 Nxe5
  - +1.45: c6 dxe6 Bxe6 e4 Bb4 f3 O-O Ne2 Re8 Kf2
- Fascia: 82116 partite; vince il Bianco 51.5%, patta 6.9%, vince il Nero 41.6%
- Mosse più giocate: exd5 79.3%, Nxd5 20.1%, Bb4 0.3%, Be7 0.1%, e5 0.1%
- Avversario: **exd5** (79.3%, 65123 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:f6d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 72,9% delle partite [[f:7]]. Aspettati [[l:Q:c1g5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 38,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [6] {"a":"f6d5","b":"e6d5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":72.87591240875912,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":2,"percent":38.13866721940097,"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1g5"}
- Avversario: **Nxd5** (20.1%, 16474 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e6d5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:f6d5]] compare nel 31% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e2e4]], compare nel 64,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"e6d5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":30.997456426364394,"pos":"rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f6d5"} [7] {"level":3,"percent":64.06832444675129,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 68: 1. d4 d5 2. c4 e6 3. Nc3 c6 4. e3

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Nd7 Nf3 Ngf6 Qc2 Bd6 Bd3 dxc4 Bxc4 O-O O-O
  - +0.22: Bd6 Bd3 Nf6 Nf3 O-O Qc2 dxc4 Bxc4 Nbd7 O-O
  - +0.26: Nf6 Qc2 Bd6 Bd3 O-O Nf3 Na6 a3 dxc4 Bxc4
- Fascia: 16371 partite; vince il Bianco 50.1%, patta 6.7%, vince il Nero 43.1%
- Mosse più giocate: Nf6 51.9%, f5 10.8%, Bd6 10.0%, Bb4 9.0%, a6 4.5%
- Avversario: **Nf6** (51.9%, 8503 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b8d7]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nel 62,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [5] {"a":"b8d7","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":51.9394050455073,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":62.622104381802956,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 69: 1. d4 d5 2. c4 e6 3. Nc3 Bb4 4. e3

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.17: c5 cxd5 exd5 dxc5 Nf6 Bb5+ Nc6 Nf3 Bxc5 O-O
  - +0.32: Nf6 Qa4+ Nc6 Bd2 O-O Nf3 dxc4 Bxc4 Bd6 Qc2
  - +0.36: a6 Nf3 Nf6 a3 Bxc3+ bxc3 O-O a4 Re8 Bd3
  - +0.40: h6 Bd2 Nf6 Qa4+ Nc6 a3 Bxc3 Bxc3 O-O Nf3
  - +0.41: c6 Bd3 Nf6 Nf3 O-O O-O dxc4 Bxc4 c5 Qe2
- Fascia: 4975 partite; vince il Bianco 54.5%, patta 5.9%, vince il Nero 39.6%
- Mosse più giocate: Nf6 51.7%, Bxc3+ 19.4%, c5 5.8%, c6 5.5%, Ne7 5.4%
- Avversario: **Nf6** (51.7%, 2574 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g1f3]], che compare nel 27,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a2a3]] [[f:9]], che attacca l'alfiere in b4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"g8f6","distacco":"minimo","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":51.73869346733668,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":27.46288798920378,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a3"} [10] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"a3","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"a2a3"}

## Posizione 70: 1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.31: exd5 Nf3 Nc6 dxc5 d4 Na4 Bxc5 Nxc5 Qa5+ Bd2
  - +0.36: cxd4 Qa4+ Bd7 Qxd4 exd5 Qxd5 Nf6 Qb3 Na6 Nf3
  - +0.76: Nf6 dxe6 Bxe6 Nf3 Nc6 e3 Be7 Bb5 O-O dxc5
- Fascia: 8357 partite; vince il Bianco 48.8%, patta 6.7%, vince il Nero 44.5%
- Mosse più giocate: exd5 72.1%, cxd4 26.8%, Nf6 0.8%, c4 0.1%, e5 0.1%
- Fine della linea: copertura

## Posizione 71: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: e6 e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O
  - +0.30: a6 c5 b6 cxb6 Nbd7 a3 Qxb6 Na4 Qa5+ Bd2
  - +0.33: dxc4 a4 e6 e3 c5 Bxc4 Nc6 Qe2 cxd4 exd4
- Fascia: 144121 partite; vince il Bianco 50.7%, patta 7.0%, vince il Nero 42.3%
- Mosse più giocate: e6 32.1%, Bf5 23.3%, Bg4 14.5%, dxc4 12.6%, g6 7.3%
- Avversario: **e6** (32.1%, 46278 partite, solida)
  - Base (mossa): La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Difesa Semi-Slava» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a7a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:e7e6]] compare nel 23,3% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c1g5]], compare nel 51,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"9e3eed4c9e","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"a7a6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":23.33746826915968,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"}
- Avversario: **Bf5** (23.3%, 33598 partite, solida)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:e7e6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. [[l:P:c8f5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 29,3% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 25% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d1b3]] [[f:8]], che attacca il pedone in b7 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"c8f5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":29.318885703254004,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [7] {"level":3,"percent":24.975761101415554,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [9] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1b3"}
- Avversario: **Bg4** (14.5%, 20910 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c8g4]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f3e5]] [[f:2]], che difende il pedone in c4 [[f:3]] e occupa la casa e5 al centro [[f:4]]. Dopo [[l:P:c8g4]] il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Giocare [[l:P:c8g4]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:f3e5]] [[f:2]], che difende il pedone in c4 [[f:3]] e occupa la casa e5 al centro [[f:4]]. Dopo [[l:P:c8g4]] il vantaggio è del Bianco, ma è leggero [[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c8g4]] si gioca nel 23,7% dei casi [[f:6]].
  - Fatti: [1] {"minCp":65,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [3] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"n","da":"e5","pezzo":"p","stato":"attaccato"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [5] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":3,"percent":23.701397389239855,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c8g4"}
- Avversario: **dxc4** (12.6%, 18114 partite, solida)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d5 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. La casa d5 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Two Knights Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:e7e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:d5c4]] si vede nel 12,6% delle partite [[f:7]]. Aspettati [[l:Q:a2a4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 48% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d5c4"} [3] {"openingId":"8c0667670d","pos":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"d5c4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":12.568605546728095,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"d5c4"} [8] {"level":4,"percent":48.017553707200086,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"}
- Avversario: **g6** (7.3%, 10467 partite, solida)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Slav Defense: Schlechter Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Slav Defense: Schlechter Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:e7e6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:g7g6]] compare nel 7,3% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati soprattutto [[l:Q:c1g5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 30,5% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"2b3f82a8c3","pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":7.26264735881655,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [7] {"level":4,"percent":30.477815699658706,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 72: 1. d4 d5 2. c4 c6 3. Nc3 e6 4. e3

- FEN: `rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Nd7 Nf3 Ngf6 Qc2 Bd6 Bd3 dxc4 Bxc4 O-O O-O
  - +0.22: Bd6 Bd3 Nf6 Nf3 O-O Qc2 dxc4 Bxc4 Nbd7 O-O
  - +0.26: Nf6 Qc2 Bd6 Bd3 O-O Nf3 Na6 a3 dxc4 Bxc4
- Fascia: 16371 partite; vince il Bianco 50.1%, patta 6.7%, vince il Nero 43.1%
- Mosse più giocate: Nf6 51.9%, f5 10.8%, Bd6 10.0%, Bb4 9.0%, a6 4.5%
- Avversario: **Nf6** (51.9%, 8503 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b8d7]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nel 62,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [5] {"a":"b8d7","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":51.9394050455073,"pos":"rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":62.622104381802956,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 73: 1. d4 d5 2. c4 c6 3. Nc3 Bf5 4. Qb3

- FEN: `rn1qkbnr/pp2pppp/2p5/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +1.07: Qb6 Qxb6 axb6 cxd5 Nf6 dxc6 bxc6 Bd2 b5 f3
  - +1.11: Nd7 cxd5 cxd5 Nxd5 Ngf6 Nxf6+ exf6 e3 Bd6 Bd2
  - +1.16: Nf6 Qxb7 Nbd7 Nf3 Rc8 e3 e6 c5 a5 Ba6
- Fascia: 3084 partite; vince il Bianco 66.3%, patta 5.0%, vince il Nero 28.6%
- Mosse più giocate: Qb6 31.9%, b6 16.9%, dxc4 14.5%, Qd7 13.2%, Qc7 9.5%
- Fine della linea: copertura

## Posizione 74: 1. d4 d5 2. c4 c6 3. Nc3 dxc4 4. e3

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3 Nb1
  - +0.46: e5 Bxc4 exd4 exd4 Nf6 Nf3 Be7 O-O O-O Re1
  - +0.48: Be6 Nf3 Nf6 Be2 Bf5 Bxc4 e6 O-O Be7 Nh4
  - +0.57: e6 Bxc4 b5 Bd3 a6 Nf3 c5 Ne5 Bb7 Be4
  - +0.58: Nd7 Bxc4 e5 Nf3 exd4 Qxd4 Qf6 O-O Bc5 Qd1
- Fascia: 4106 partite; vince il Bianco 52.5%, patta 6.6%, vince il Nero 41.0%
- Mosse più giocate: b5 62.4%, Nf6 12.5%, Bf5 10.8%, e6 4.8%, Be6 4.4%
- Fine della linea: copertura

## Posizione 75: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: a6 Bxc4 e6 O-O c5 Re1 Nc6 Nc3 Be7 dxc5
  - +0.20: e6 Bxc4 c5 O-O a6 Re1 Nc6 Nc3 b5 Bd3
  - +0.23: c5 Bxc4 e6 O-O a6 Re1 Nc6 Nc3 Be7 dxc5
- Fascia: 9702 partite; vince il Bianco 55.1%, patta 7.2%, vince il Nero 37.7%
- Mosse più giocate: e6 34.7%, Bg4 18.4%, b5 13.3%, a6 7.0%, c5 6.3%
- Avversario: **e6** (34.7%, 3366 partite, solida)
  - Base (mossa): Il pedone nero in e6 controlla la casa d5 e, lasciando e7, apre la strada all'alfiere in f8 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:b1c3]] [[f:3]][[f:4]].
  - Approfondita: Il Nero rinforza il controllo su d5 [[f:1]]. La casa e7 si libera e fa spazio al suo alfiere in f8 [[f:2]]. Nel repertorio la tua mossa è [[l:Q:b1c3]], un cavallo che guarda d5 ed e4 [[f:3]][[f:4]]. La posizione si chiama «Queen's Gambit Accepted: Normal Variation, Traditional System» [[f:5]]. L'analisi avrebbe messo un filo più su [[l:P:a7a6]]: differenza minima [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"openingId":"7100ed70db","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [7] {"a":"a7a6","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 76: 1. d4 d5 2. c4 dxc4 3. Nf3 e6 4. e3

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.12: c5 Bxc4 a6 O-O Nf6 Be2 cxd4 Nxd4 Be7 b3
  - +0.13: Nf6 Bxc4 a6 O-O c5 Be2 cxd4 Nxd4 Be7 b3
  - +0.14: a6 Bxc4 c5 O-O Nf6 b3 cxd4 Nxd4 Be7 Bb2
- Fascia: 4755 partite; vince il Bianco 56.9%, patta 6.5%, vince il Nero 36.6%
- Mosse più giocate: Nf6 32.7%, b5 26.7%, Bb4+ 8.6%, a6 8.3%, c5 7.8%
- Fine della linea: copertura

## Posizione 77: 1. d4 d5 2. c4 dxc4 3. Nf3 Bg4 4. Ne5

- FEN: `rn1qkbnr/ppp1pppp/8/4N3/2pP2b1/8/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.82: Bd7 Nc3 e6 e4 b5 Qh5 g6 Qf3 Nf6 h4
  - +0.85: Be6 e4 g6 Nc3 Bg7 Bf4 Nf6 d5 Bc8 h3
  - +0.96: Nf6 Nxg4 Nxg4 e4 Nf6 Nc3 e5 Bxc4 Nc6 d5
- Fascia: 1125 partite; vince il Bianco 64.5%, patta 4.1%, vince il Nero 31.4%
- Mosse più giocate: Be6 44.9%, Bh5 20.6%, Bf5 17.6%, Nf6 12.1%, h5 1.2%
- Fine della linea: copertura

## Posizione 78: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.89: f5 e3 Nc6 Bc4 Nb6 Bb3 e5 Nxe5 Nxe5 dxe5
  - +0.89: Bf5 Nbd2 Nb6 e4 Bg6 h4 h6 Bd3 N8d7 h5
  - +0.94: e6 e4 Bb4+ Nbd2 Nf6 Bd3 Nc6 a3 Be7 Nf1
  - +1.02: Nb6 Nc3 e6 e4 Be7 Be3 O-O Rc1 c5 dxc5
  - +1.03: g6 e4 Nb6 h3 Bg7 Nc3 O-O Be3 Nc6 Bb5
- Fascia: 8777 partite; vince il Bianco 62.9%, patta 4.9%, vince il Nero 32.2%
- Mosse più giocate: Bg4 19.7%, e6 19.4%, Nc6 19.0%, Bf5 17.0%, g6 12.5%
- Avversario: **Bg4** (19.7%, 1727 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in g4 [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]].
  - Approfondita: Il Nero sviluppa l'alfiere in g4 [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:f7f5]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:c8g4]] compare nel 19,6% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e2e4]], che compare nel 40,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f3e5]] [[f:7]], che attacca l'alfiere in g4 [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f7f5"} [4] {"a":"f7f5","b":"c8g4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":19.56311041526877,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8g4"} [6] {"level":3,"percent":40.43679682329583,"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [7] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [8] {"kind":"attacca","params":{"casa":"g4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"}
- Avversario: **e6** (19.4%, 1704 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. La prima scelta dell'analisi è [[l:P:f7f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. La mossa [[l:P:e7e6]] compare nel 20,3% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e2e4]], compare nel 64,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f7f5"} [4] {"a":"f7f5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":20.263923059718184,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":3,"percent":64.17151162790698,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [7] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"}
- Avversario: **Nc6** (19.0%, 1669 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:b8c6]] è un errore [[f:1]]. La risposta migliore è [[l:Q:e2e4]] [[f:2]], che attacca il cavallo in d5 [[f:3]] e occupa la casa e4 al centro [[f:4]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: La mossa [[l:P:b8c6]] è un errore [[f:1]]. La risposta migliore è [[l:Q:e2e4]] [[f:2]], che attacca il cavallo in d5 [[f:3]] e occupa la casa e4 al centro [[f:4]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:5]]. La mossa [[l:P:b8c6]] compare nel 34,7% delle partite tra giocatori da 1000 a 1399 [[f:6]].
  - Fatti: [1] {"minCp":61,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"perdita","uci":"b8c6"} [2] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [3] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [5] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":2,"percent":34.7091264899484,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"}
- Avversario: **Bf5** (17.0%, 1494 partite, solida)
  - Base (mossa): L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:f7f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c8f5]] si gioca nel 17% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b1d2]], compare nel 38% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f7f5"} [5] {"a":"f7f5","b":"c8f5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":17.021761421898145,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":4,"percent":38.01385681293303,"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [8] {"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1d2"}

## Posizione 79: 1. d4 d5 2. c4 Nf6 3. cxd5 Qxd5 4. Nc3

- FEN: `rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.97: Qd8 Nf3 e6 e4 c5 d5 exd5 exd5 Bd6 Qe2+
  - +1.00: Qd6 e4 e5 Nf3 exd4 e5 Qe6 Bb5+ Nfd7 O-O
  - +1.00: Qa5 Bd2 Qb6 Qc2 Nc6 Nf3 a6 e3 e6 a3
  - +1.15: Qf5 Nf3 Ne4 e3 Qa5 Qb3 Nxc3 bxc3 e6 Bd3
- Fascia: 15640 partite; vince il Bianco 59.8%, patta 5.1%, vince il Nero 35.2%
- Mosse più giocate: Qd8 56.1%, Qa5 34.5%, Qh5 4.3%, Qd6 1.6%, Qf5 1.4%
- Avversario: **Qd8** (56.1%, 8775 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in c3: in d8 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in c3: in d8 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d5d6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d5d8]] compare nel 56,1% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:e2e4]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 69,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1f3]] [[f:8]], che difende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d8","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"d8","pezzo":"q"},"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5d8"} [5] {"a":"d5d8","b":"d5d6","distacco":"minimo","pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":56.10613810741688,"pos":"rnb1kb1r/ppp1pppp/5n2/3q4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5d8"} [7] {"level":4,"percent":69.31360614289727,"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 80: 1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3

- FEN: `rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.65: Nc6 a3 Nge7 b4 Ng6 Bb2 a5 b5 Ncxe5 Nxe5
  - +1.23: Bb4+ Nbd2 c5 a3 Bxd2+ Qxd2 Nc6 e3 Bg4 Be2
  - +1.25: c5 e3 Nc6 Bd3 Nge7 O-O Ng6 exd4 cxd4 Be4
- Fascia: 29645 partite; vince il Bianco 50.5%, patta 6.0%, vince il Nero 43.5%
- Mosse più giocate: Nc6 80.0%, c5 11.8%, Bb4+ 6.2%, Bc5 1.1%, Bg4 0.5%
- Avversario: **Nc6** (80.0%, 23722 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d1, riceve la difesa del cavallo in c6 [[f:1]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d1, riceve la difesa del cavallo in c6 [[f:1]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f8b4]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8c6]] compare nell'80% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:a2a3]]: la trovi nel 28,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:b1d2]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d1","casa":"d4","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"f8b4","distacco":"sensibile","pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":80.02023950075898,"pos":"rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":4,"percent":28.42362289450813,"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"a2a3"} [9] {"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1d2"} [10] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 81: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: d6 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.12: O-O Be2 d6 Nc3 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.19: Na6 Nc3 O-O Be2 d6 O-O Bf5 Qb3 Qc8 Bd2
- Fascia: 14422 partite; vince il Bianco 44.2%, patta 6.4%, vince il Nero 49.4%
- Mosse più giocate: O-O 58.3%, d6 26.9%, d5 7.7%, c5 3.1%, c6 1.7%
- Avversario: **O-O** (58.3%, 8411 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:d7d6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 59,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":59.155385944700456,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":3,"percent":43.30958036421219,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"migliore","uci":"b1c3"}
- Avversario: **d6** (26.9%, 3885 partite, solida)
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Ora il cavallo in f3 non ha più libera la casa e5, controllata dal pedone in d6 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e8g8]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 26,2% delle partite [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 43,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":26.22047811059908,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":43.859649122807014,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **d5** (7.7%, 1105 partite, solida)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:d7d6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. La mossa [[l:P:d7d5]] compare nel 7,7% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1c3]]: la trovi nel 54,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c4d5]] [[f:9]], che prende il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"d7d5","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":7.66190542227153,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":54.158699808795404,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c4d5"} [10] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"}

## Posizione 82: 1. d4 Nf6 2. Nf3 d5 3. c4 e6 4. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.15: c5 cxd5 cxd4 Qxd4 exd5 e4 dxe4 Qxd8+ Kxd8 Ng5
  - +0.15: Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7 Qd4
  - +0.19: Be7 Bf4 O-O e3 b6 Bd3 dxc4 Bxc4 Ba6 Bxa6
- Fascia: 183755 partite; vince il Bianco 49.9%, patta 7.1%, vince il Nero 43.1%
- Mosse più giocate: Be7 27.2%, Bb4 23.1%, c6 14.3%, c5 14.0%, Nbd7 4.6%
- Avversario: **Be7** (27.2%, 50010 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 27,2% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 33,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c1f4]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":27.215585970449784,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":33.056930467023435,"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [9] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"}
- Avversario: **Bb4** (23.1%, 42472 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Ragozin Defense» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f8b4]] si gioca nel 23,1% dei casi [[f:8]]. Aspettati [[l:Q:c1g5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 38,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"openingId":"5e8ee08f4e","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [7] {"a":"c7c5","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":23.113384669804905,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [9] {"level":4,"percent":38.25675409189509,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [10] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 83: 1. d4 Nf6 2. Nf3 d5 3. c4 c6 4. e3

- FEN: `rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: Bf5 Nc3 e6 Nh4 Be4 f3 Bg6 Qb3 Qb6 Nxg6
  - +0.24: a6 Be2 Bf5 Nc3 e6 Nh4 Be4 O-O Be7 f3
  - +0.27: e6 Nbd2 Be7 Bd3 O-O O-O Nbd7 b3 b6 Bb2
- Fascia: 30111 partite; vince il Bianco 48.7%, patta 7.8%, vince il Nero 43.6%
- Mosse più giocate: Bg4 35.1%, e6 25.2%, Bf5 22.9%, g6 7.0%, a6 3.6%
- Avversario: **Bg4** (35.1%, 10555 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in g4: da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Quiet Variation, Pin Defense» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g4: da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Quiet Variation, Pin Defense» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:c8f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8g4]] compare nel 35,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b1c3]], compare nel 25,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [3] {"openingId":"7519d2c855","pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"c8g4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":35.05363488426156,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"level":4,"percent":25.493850167722698,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **e6** (25.2%, 7602 partite, solida)
  - Base (mossa): La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:c8f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. La mossa [[l:P:e7e6]] compare nel 25,2% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:b1c3]], che compare nel 46,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b2b3]] [[f:7]], che difende il pedone in c4 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [4] {"a":"c8f5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":25.246587625784596,"pos":"rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":46.76882404778224,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b2b3"} [8] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"p","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b2b3"}

## Posizione 84: 1. d4 Nf6 2. Nf3 d5 3. c4 dxc4 4. e3

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/2pP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.18: a6 Bxc4 e6 O-O c5 Re1 Nc6 Nc3 Be7 dxc5
  - +0.20: e6 Bxc4 c5 O-O a6 Re1 Nc6 Nc3 b5 Bd3
  - +0.23: c5 Bxc4 e6 O-O a6 Re1 Nc6 Nc3 Be7 dxc5
- Fascia: 9702 partite; vince il Bianco 55.1%, patta 7.2%, vince il Nero 37.7%
- Mosse più giocate: e6 34.7%, Bg4 18.4%, b5 13.3%, a6 7.0%, c5 6.3%
- Fine della linea: copertura

## Posizione 85: 1. d4 Nf6 2. Nf3 e6 3. c4 d5 4. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.15: c5 cxd5 cxd4 Qxd4 exd5 e4 dxe4 Qxd8+ Kxd8 Ng5
  - +0.15: Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7 Qd4
  - +0.19: Be7 Bf4 O-O e3 b6 Bd3 dxc4 Bxc4 Ba6 Bxa6
- Fascia: 183755 partite; vince il Bianco 49.9%, patta 7.1%, vince il Nero 43.1%
- Mosse più giocate: Be7 27.2%, Bb4 23.1%, c6 14.3%, c5 14.0%, Nbd7 4.6%
- Avversario: **Be7** (27.2%, 50010 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 27,2% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c1g5]]: la trovi nel 33,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c1f4]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":27.215585970449784,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":33.056930467023435,"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [9] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"}
- Avversario: **Bb4** (23.1%, 42472 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Ragozin Defense» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f8b4]] si gioca nel 23,1% dei casi [[f:8]]. Aspettati [[l:Q:c1g5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 38,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"openingId":"5e8ee08f4e","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [7] {"a":"c7c5","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":23.113384669804905,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [9] {"level":4,"percent":38.25675409189509,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [10] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"}

## Posizione 86: 1. d4 Nf6 2. Nf3 e6 3. c4 b6 4. a3

- FEN: `rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.11: Bb7 Bf4 c5 Nc3 cxd4 Qxd4 Nc6 Qd3 Nh5 Bg5
  - +0.26: Ba6 Qc2 Bb7 Nc3 c5 e4 cxd4 Nxd4 Bc5 Nb3
  - +0.32: Be7 d5 Ba6 e3 O-O Bd3 c6 e4 cxd5 cxd5
  - +0.36: d5 cxd5 exd5 Nc3 Bb7 Qc2 Be7 Bf4 O-O e3
  - +0.37: c6 Nc3 d5 cxd5 exd5 Qc2 g6 Bg5 Be7 Bh6
- Fascia: 3595 partite; vince il Bianco 52.0%, patta 7.5%, vince il Nero 40.5%
- Mosse più giocate: Bb7 84.1%, Ba6 5.7%, c5 2.4%, a5 2.3%, d5 2.2%
- Avversario: **Bb7** (84.1%, 3024 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in b7, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in b7, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8a6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c8b7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'84,1% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 71,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b7","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8b7"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"b7","pezzo":"b"},"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8b7"} [3] {"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8b7"} [5] {"a":"c8b7","b":"c8a6","distacco":"minimo","pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":84.11682892906815,"pos":"rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8b7"} [7] {"level":4,"percent":71.78461538461538,"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [9] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 87: 1. d4 Nf6 2. Nf3 e6 3. c4 Bb4+ 4. Nbd2

- FEN: `rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP1NPPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.35: b6 a3 Bxd2+ Bxd2 Bb7 e3 Ne4 Bd3 d6 Qc2
  - +0.35: Be7 e4 d5 e5 Nfd7 Bd3 c5 O-O Nc6 Re1
  - +0.40: d6 a3 Bxd2+ Qxd2 O-O b3 b6 g3 Bb7 Bg2
  - +0.40: d5 Qa4+ Nc6 a3 Be7 Qc2 dxc4 Qxc4 O-O e4
  - +0.43: O-O a3 Bxd2+ Bxd2 Qe7 Qc2 d6 Bc3 Nbd7 e3
- Fascia: 3758 partite; vince il Bianco 52.8%, patta 7.3%, vince il Nero 39.8%
- Mosse più giocate: O-O 35.4%, b6 16.8%, c5 14.4%, d5 14.1%, Ne4 9.4%
- Fine della linea: copertura

## Posizione 88: 1. d4 Nf6 2. Nf3 e6 3. c4 c5 4. d5

- FEN: `rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.35: b5 dxe6 fxe6 cxb5 d5 Bg5 h6 Bh4 c4 e3
  - +0.51: g6 Nc3 d6 e4 Bg7 Be2 exd5 exd5 Bg4 O-O
  - +0.58: d6 Nc3 g6 e4 Bg7 Be2 O-O O-O exd5 exd5
  - +0.60: exd5 cxd5 d6 Nc3 g6 Nd2 Bg7 e4 O-O Be2
  - +0.81: a6 Nc3 d6 a4 exd5 cxd5 Qe7 Bf4 Nbd7 h3
- Fascia: 8144 partite; vince il Bianco 50.8%, patta 5.8%, vince il Nero 43.4%
- Mosse più giocate: exd5 64.3%, d6 19.9%, b5 10.8%, g6 1.1%, Bd6 0.7%
- Fine della linea: copertura

## Posizione 89: 1. d4 Nf6 2. Nf3 d6 3. c4 g6 4. Nc3

- FEN: `rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.44: Bg7 e4 O-O h3 e5 d5 Nh5 g3 f5 exf5
  - +0.58: a5 e4 Bg7 Be2 O-O Be3 e5 dxe5 dxe5 Qc2
  - +0.59: Na6 g3 Bg7 Bg2 O-O O-O Bf5 Ne1 Qc8 e4
- Fascia: 24537 partite; vince il Bianco 49.1%, patta 6.5%, vince il Nero 44.4%
- Mosse più giocate: Bg7 95.4%, Nbd7 1.2%, c6 1.2%, Bg4 0.8%, Bf5 0.7%
- Avversario: **Bg7** (95.4%, 23419 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 95,4% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e4]], compare nel 47% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"a7a5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":95.44361576394832,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":47.02450603456923,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 90: 1. d4 Nf6 2. Nf3 c5 3. d5 d6 4. c4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2pP4/2P5/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.50: e6 Nc3 exd5 cxd5 g6 e4 Bg7 Be2 Bg4 O-O
  - +0.58: a6 Nc3 b5 cxb5 axb5 Nxb5 g6 Nc3 Bg7 e4
  - +0.66: g6 Nc3 e6 e4 exd5 exd5 Bg4 Bg5 Nbd7 h3
- Fascia: 3397 partite; vince il Bianco 48.0%, patta 6.0%, vince il Nero 46.0%
- Mosse più giocate: g6 40.5%, b5 18.1%, e6 16.6%, e5 8.2%, Bg4 4.8%
- Fine della linea: copertura

## Posizione 91: 1. d4 Nf6 2. Nf3 c5 3. d5 e6 4. Nc3

- FEN: `rnbqkb1r/pp1p1ppp/4pn2/2pP4/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.33: Nxd5 Nxd5 exd5 Qxd5 Nc6 Bg5 Qb6 Ne5 Nxe5 Qxe5+
  - +0.38: exd5 Nxd5 Nxd5 Qxd5 Nc6 Bg5 Qb6 Ne5 Nxe5 Qxe5+
  - +0.68: d6 e4 exd5 exd5 Be7 Bc4 O-O O-O Re8 h3
  - +0.69: b5 dxe6 fxe6 Nxb5 d5 Nc3 d4 Nb1 Bd6 Bg5
- Fascia: 529 partite; vince il Bianco 48.2%, patta 6.6%, vince il Nero 45.2%
- Mosse più giocate: exd5 52.6%, d6 23.4%, b5 5.5%, a6 5.3%, g6 3.0%
- Fine della linea: copertura

## Posizione 92: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7 c3
  - +0.66: Ng8 a3 b6 Nf3 c5 Bg5 Be7 h4 h6 Bf4
  - +0.68: Ne4 Nxe4 dxe4 Bc4 Qd7 c3 c5 Ne2 Nc6 O-O
  - +3.04: Be7 exf6 Bxf6 Nf3 c5 dxc5 O-O Be2 Nc6 O-O
  - +3.08: c5 exf6 gxf6 dxc5 Nc6 Nf3 Bxc5 Be2 h5 O-O
- Fascia: 69763 partite; vince il Bianco 47.3%, patta 5.2%, vince il Nero 47.5%
- Mosse più giocate: Nfd7 92.6%, Ng8 4.8%, Ne4 2.5%, c5 0.0%, Bb4 0.0%
- Avversario: **Nfd7** (92.6%, 64593 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f6g8]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:f6d7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 51,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:g1f3]], che compare nel 61,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f2f4]] [[f:9]], che difende il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [4] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"} [6] {"a":"f6d7","b":"f6g8","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [8] {"level":2,"percent":61.84830137907837,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [10] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"}

## Posizione 93: 1. d4 e6 2. e4 d5 3. Nc3 dxe4 4. Nxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.32: Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Be3 Ng4 Bd2 c5 Bc3
  - +0.40: Bd7 Bd3 Bc6 Nf3 Nd7 c3 Be7 Bf4 Ngf6 Nxf6+
  - +0.41: Be7 Nf3 Nf6 Bd3 Nxe4 Bxe4 c5 c3 O-O O-O
  - +0.51: a6 Bd3 Nd7 Qe2 Ndf6 Nf3 Nxe4 Bxe4 Nf6 Bg5
  - +0.58: Nf6 Nxf6+ gxf6 Nf3 Nc6 Bc4 Ne7 O-O Bd7 Re1
- Fascia: 95229 partite; vince il Bianco 50.4%, patta 7.5%, vince il Nero 42.2%
- Mosse più giocate: Nf6 35.4%, Nd7 32.4%, Bd7 12.4%, Be7 6.8%, Nc6 5.0%
- Avversario: **Nf6** (35.4%, 33714 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:b8d7]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 35,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e4f6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [6] {"a":"b8d7","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":35.40308099423495,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":37.15769173713099,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"}

## Posizione 94: 1. d4 e6 2. e4 d5 3. Nc3 Bb4 4. e5

- FEN: `rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.42: Ne7 a3 Bxc3+ bxc3 c5 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.42: c5 a3 Bxc3+ bxc3 Ne7 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.74: Bd7 a3 Bxc3+ bxc3 c5 Qg4 Qa5 Bd2 g6 dxc5
  - +0.75: Bf8 a3 b6 Nf3 h6 Ne2 c5 Nf4 Qd7 c3
- Fascia: 32673 partite; vince il Bianco 51.4%, patta 5.4%, vince il Nero 43.2%
- Mosse più giocate: c5 72.1%, Ne7 14.3%, Bxc3+ 4.9%, Nc6 1.9%, Qd7 1.5%
- Avversario: **c5** (72.1%, 23562 partite, solida)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro, e difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro, e difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. La prima scelta dell'analisi è [[l:P:g8e7]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:c7c5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 72,1% delle partite [[f:8]]. Aspettati [[l:Q:a2a3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 69,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"b4","chi":"","con":"p","da":"c5","pezzo":"b","stato":"scoperto"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"21e743ad99","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [7] {"a":"g8e7","b":"c7c5","distacco":"minimo","pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":72.11459002846387,"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"level":4,"percent":69.82934284258788,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a3"} [10] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 95: 1. d4 e5 2. dxe5 d6 3. Nf3 Nc6 4. Bg5

- FEN: `r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 37, fonte `lichess-eval-archive`:
  - +1.47: Qd7 exd6 Bxd6 Nc3 h6 Bh4 Nge7 Nb5 Nf5 Nxd6+
  - +1.49: f6 exf6 Nxf6 e3 Be7 Nc3 Be6 Bd3 O-O O-O
  - +1.55: Be7 Bxe7 Qxe7 exd6 cxd6 e3 Nf6 Be2 O-O O-O
- Fascia: 6909 partite; vince il Bianco 59.8%, patta 5.2%, vince il Nero 35.0%
- Mosse più giocate: f6 50.3%, Qd7 26.6%, Be7 20.5%, Nge7 1.8%, Bg4 0.4%
- Avversario: **f6** (50.3%, 3473 partite, solida)
  - Base (mossa): Il pedone in f6 attacca l'alfiere in g5, che vale più del pedone, e sfida il pedone avversario in e5, al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il pedone in f6 attacca l'alfiere in g5, che vale più del pedone, e sfida il pedone avversario in e5, al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. L'analisi preferisce [[l:P:d8d7]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f7f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 50,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e5f6]], compare nel 99,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"f6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f7f6"} [2] {"kind":"sfida-centro","params":{"casa":"e5","da":"f6"},"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"f7f6"} [3] {"pos":"r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"d8d7"} [5] {"a":"d8d7","b":"f7f6","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":50.26776668114054,"pos":"r1bqkbnr/ppp2ppp/2np4/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f7f6"} [7] {"level":4,"percent":99.22257414339188,"pos":"r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5f6"} [8] {"pos":"r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e5f6"}

## Posizione 96: 1. d4 e5 2. dxe5 d6 3. Nf3 Bg4 4. Nc3

- FEN: `rn1qkbnr/ppp2ppp/3p4/4P3/6b1/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +1.28: Nc6 Bg5 Qc8 exd6 Bxd6 h3 Bxf3 exf3 Nge7 Qd3
  - +1.67: Be7 exd6 Bxd6 Qd4 Nf6 Ne4 Bf5 Nxd6+ cxd6 Qe3+
  - +1.68: Be6 Bf4 Nc6 e3 Nxe5 Nxe5 dxe5 Bxe5 c6 Qxd8+
  - +1.70: h6 Qd4 Qd7 Qe4 Nc6 exd6+ Be6 Ne5 Qxd6 Nxc6
  - +1.75: Bxf3 exf3 Nd7 exd6 Bxd6 Bd2 Qe7+ Qe2 O-O-O Qxe7
- Fascia: 792 partite; vince il Bianco 56.3%, patta 6.8%, vince il Nero 36.9%
- Mosse più giocate: Nc6 84.3%, Bxf3 10.4%, a6 2.5%, c6 1.0%, Nd7 0.6%
- Fine della linea: copertura

## Posizione 97: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3

- FEN: `r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +1.10: Nxe5 Bf4 Nxf3+ gxf3 c6 Qd2 Nf6 e4 d5 O-O-O
  - +1.95: d6 exd6 Qxd6 Qxd6 Bxd6 Nb5 Bf5 Nxd6+ cxd6 Bf4
  - +2.22: h6 Bf4 g5 Bg3 Qb4 e4 Qxb2 Nd5 Bb4+ Nd2
- Fascia: 14601 partite; vince il Bianco 55.0%, patta 5.7%, vince il Nero 39.4%
- Mosse più giocate: Nxe5 96.3%, f6 1.3%, Qb4 0.6%, d6 0.4%, b6 0.3%
- Avversario: **Nxe5** (96.3%, 14057 partite, solida)
  - Base (mossa): Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: Con la presa del pedone in e5 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:d7d6]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c6e5]] compare nel 93,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:f3e5]], che compare nel 62% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c6e5"} [2] {"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"} [4] {"a":"c6e5","b":"d7d6","distacco":"sensibile","pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":93.23227243336446,"pos":"r1b1kbnr/ppppqppp/2n5/4P3/8/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [6] {"level":3,"percent":61.993681452752156,"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [7] {"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [8] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 98: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.27: Bg5 c6 e3 Bf5 Qf3 Bg6 Bxf6 Qxf6 Qxf6 gxf6
  - +0.04: Nf3 c6 Qc2 g6 Bg5 Be7 e3 Bf5 Bd3 Bxd3
  - +0.03: Bf4 Bd6 Bxd6 Qxd6 Qc2 g6 e3 Bf5 Bd3 Bxd3
- Fascia: 96159 partite; vince il Bianco 49.9%, patta 7.2%, vince il Nero 42.9%
- Mosse più giocate: Bg5 65.3%, Nf3 16.0%, Bf4 6.9%, g3 4.8%, e3 3.3%
- La tua mossa: **Bg5** (regola: identita)
  - Base (mossa): Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in g5: da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Positional Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 38,1% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:f8e7]], che compare nel 41,5% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c7c6]] [[f:10]], che lasciando c7 apre la strada alla donna in d8 [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1g5"} [4] {"openingId":"ac2e87c49e","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1g5"} [7] {"a":"c1g5","b":"g1f3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":38.13866721940097,"pos":"rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [9] {"level":2,"percent":41.47387226440375,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [10] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [11] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 99: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.22: e4 Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+
  - +0.20: Nf3 c5 e4 Nxc3 bxc3 cxd4 cxd4 Bb4+ Bd2 Bxd2+
  - +0.07: e3 c5 Bd3 Nc6 Nf3 Be7 Nxd5 Qxd5 O-O O-O
  - +0.06: g3 c5 Nf3 Nxc3 bxc3 cxd4 cxd4 Bb4+ Bd2 Bxd2+
  - 0.00: Rb1 c5 e4 Nb4 d5 exd5 a3 d4 axb4 dxc3
- Fascia: 18027 partite; vince il Bianco 53.5%, patta 6.4%, vince il Nero 40.1%
- Mosse più giocate: e4 79.0%, Nf3 10.0%, Nxd5 5.7%, g3 1.4%, e3 1.2%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e2e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 64,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d5c3]], compare nel 77,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [6] {"a":"e2e4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":64.06832444675129,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"level":3,"percent":77.92925571112748,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5c3"} [9] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"}

## Posizione 100: 1. d4 d5 2. c4 e6 3. Nc3 c6 4. e3 Nf6

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.17: Nf3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O Bd6
  - +0.14: Qc2 a6 Nf3 c5 cxd5 exd5 Be2 cxd4 Nxd4 Bd6
  - +0.09: Bd3 dxc4 Bxc4 b5 Bd3 a6 Nf3 c5 a4 b4
  - +0.08: Be2 dxc4 Bxc4 b5 Bd3 a6 Nf3 c5 a4 b4
  - 0.00: Bd2 Be7 Nf3 O-O Qc2 b6 e4 dxe4 Nxe4 Nbd7
- Fascia: 28664 partite; vince il Bianco 48.6%, patta 7.0%, vince il Nero 44.4%
- Mosse più giocate: Nf3 62.6%, a3 10.2%, Bd3 9.5%, cxd5 5.2%, Bd2 3.6%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Main Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Main Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 62,6% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8d7]]: la trovi nel 26,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f8d6]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"d59f87d7a1","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":62.622104381802956,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":26.466085477354877,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8d6"} [10] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8d6"}

## Posizione 101: 1. d4 d5 2. c4 e6 3. Nc3 Bb4 4. e3 Nf6

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.32: a3 Bxc3+ bxc3 c5 cxd5 exd5 Bd3 O-O Ne2 b6
  - +0.21: Qa4+ Nc6 Bd2 O-O Nf3 dxc4 Bxc4 Bd6 Rd1 e5
  - +0.12: Nf3 O-O Be2 dxc4 O-O c5 Bxc4 cxd4 exd4 Nc6
- Fascia: 16302 partite; vince il Bianco 51.6%, patta 6.2%, vince il Nero 42.1%
- Mosse più giocate: Nf3 27.5%, Bd2 23.7%, a3 15.7%, Bd3 11.8%, cxd5 6.0%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in a3 mette sotto tiro l'alfiere in b4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con questa mossa il pedone in a3 mette sotto tiro l'alfiere in b4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1a4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:a2a3]] si gioca nel 15,7% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b4c3]], che compare nell'87% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b4e7]] [[f:7]], che mette al sicuro l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"a3","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a3"} [4] {"a":"a2a3","b":"d1a4","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":15.654520917678813,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"a2a3"} [6] {"level":4,"percent":87.02469619756958,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b4c3"} [7] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b4e7"} [8] {"kind":"mette-in-salvo","params":{"a":"e7","attaccante":"a3","con":"p","da":"b4","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4e7"}

## Posizione 102: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 e6

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: Bg5 h6 Bxf6 Qxf6 e3 g6 Qc2 Nd7 cxd5 exd5
  - +0.15: e3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O Bd6
  - +0.03: cxd5 exd5 Bf4 Bf5 e3 Nbd7 Be2 Qb6 Qc1 h6
  - 0.00: g3 dxc4 Bg2 b5 Ne5 a6 O-O Bb7 b3 cxb3
  - 0.00: a4 Bb4 g3 Nbd7 Bg2 b6 O-O O-O Na2 Bd6
- Fascia: 99084 partite; vince il Bianco 49.9%, patta 7.1%, vince il Nero 43.0%
- Mosse più giocate: Bg5 53.7%, e3 18.8%, Bf4 8.5%, cxd5 7.2%, g3 5.8%
- La tua mossa: **Bg5** (regola: migliore)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 51,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 58,1% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:9]], che attacca l'alfiere in g5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":51.347347409786984,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":3,"percent":58.09028980487242,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [10] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 103: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.53: Qb3 Qb6 c5 Qxb3 axb3 h6 e3 g5 b4 Bg7
  - +0.40: cxd5 cxd5 Qb3 Bc8 Bg5 e6 e3 Nc6 Bb5 Bd7
  - +0.24: Nh4 Be6 cxd5 cxd5 Bf4 Qb6 Rb1 Nc6 e3 h6
  - +0.23: e3 e6 Nh4 Bg6 Be2 Be7 O-O Nbd7 g3 a6
  - +0.20: g3 e6 Qb3 Qb6 c5 Qxb3 axb3 Be7 Bf4 Nbd7
- Fascia: 38623 partite; vince il Bianco 52.0%, patta 7.0%, vince il Nero 41.0%
- Mosse più giocate: cxd5 22.5%, Bg5 20.8%, Bf4 16.5%, e3 16.0%, Qb3 15.5%
- La tua mossa: **Qb3** (regola: migliore)
  - Base (mossa): Con questa mossa la donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con questa mossa la donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e difende il pedone in c4, che il pedone in d5 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d1b3]] si vede nel 9,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d8b6]], compare nel 30,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1b3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"q","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1b3"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1b3"} [5] {"a":"d1b3","b":"c4d5","distacco":"minimo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":9.540430482838861,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d1b3"} [7] {"level":3,"percent":30.54054054054054,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d8b6"}

## Posizione 104: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bg4

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.85: Ne5 Bc8 cxd5 cxd5 Bg5 e6 e3 Be7 Bd3 Bd7
  - +0.56: Qb3 Qb6 Ne5 Be6 c5 Qxb3 axb3 g6 b4 Bg7
  - +0.52: h4 Nbd7 cxd5 Nxd5 e4 Nxc3 bxc3 e5 Be2 Qa5
  - +0.43: h3 Bxf3 gxf3 dxc4 e4 b5 a4 e6 axb5 cxb5
  - +0.39: cxd5 Bxf3 gxf3 cxd5 Qb3 Qd7 Bg5 e6 O-O-O Be7
- Fascia: 21501 partite; vince il Bianco 53.6%, patta 6.2%, vince il Nero 40.3%
- Mosse più giocate: Ne5 34.5%, e3 21.3%, Bg5 13.5%, Bf4 8.3%, cxd5 7.7%
- La tua mossa: **Ne5** (regola: punizione)
  - Base (mossa): Il cavallo in e5 difende il pedone in c4, che il pedone in d5 attacca, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo in e5 difende il pedone in c4, che il pedone in d5 attacca, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1b3]], resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:f3e5]] si vede nel 19,1% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g4h5]]: la trovi nel 33,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g4c8]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"n","da":"e5","pezzo":"p","stato":"attaccato"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"d1b3","distacco":"piccolo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.130003307972213,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":3,"percent":33.350515463917525,"pos":"rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4h5"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g4c8"}

## Posizione 105: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 dxc4

- FEN: `rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: a4 e6 e3 c5 Bxc4 cxd4 exd4 Nc6 Qe2 Be7
  - 0.00: e4 b5 Be2 e6 O-O Bb7 b3 Bb4 Qc2 cxb3
  - 0.00: g3 e6 Bg2 b5 Ne5 a6 Nxc6 Qb6 Ne5 Bb7
- Fascia: 19597 partite; vince il Bianco 49.1%, patta 6.4%, vince il Nero 44.6%
- Mosse più giocate: a4 48.0%, e4 31.6%, e3 11.5%, Bg5 3.8%, g3 2.4%
- La tua mossa: **a4** (regola: migliore)
  - Base (mossa): Questa mossa porta alla posizione chiamata «Slav Defense: Alapin Variation» [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Questa mossa porta alla posizione chiamata «Slav Defense: Alapin Variation» [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:e2e4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a2a4]] compare nel 48% delle partite [[f:5]]. Aspettati [[l:Q:c8f5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 61,5% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"openingId":"70a4b80061","pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","type":"nome"} [2] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"a2a4"} [4] {"a":"a2a4","b":"e2e4","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":48.017553707200086,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"a2a4"} [6] {"level":4,"percent":61.51656840821305,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [7] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 106: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 g6

- FEN: `rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.48: h3 a6 Qb3 b5 cxd5 cxd5 Bg5 Be6 e3 Nc6
  - +0.38: cxd5 cxd5 Bf4 Nc6 e3 Nh5 Be5 f6 Bg3 Bg7
  - +0.36: e3 Bg7 Be2 O-O O-O Re8 h3 e6 Qc2 Nbd7
- Fascia: 11720 partite; vince il Bianco 49.3%, patta 7.6%, vince il Nero 43.1%
- Mosse più giocate: Bg5 30.5%, Bf4 21.7%, e3 16.3%, cxd5 15.1%, g3 7.0%
- La tua mossa: **h3** (regola: migliore)
  - Base (mossa): Il pedone in h3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il pedone in h3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c4d5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h2h3]] si gioca nel 3,7% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8g7]]: la trovi nel 96,1% delle partite [[f:6]]. L'analisi risponde con [[l:Q:e7e6]] [[f:7]], che lasciando e7 apre la strada all'alfiere in f8 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"h3","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"h2h3"} [2] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N1P/PP2PPP1/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":3.6518771331058018,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [6] {"level":4,"percent":96.06741573033707,"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N1P/PP2PPP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N1P/PP2PPP1/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [8] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N1P/PP2PPP1/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 107: 1. d4 d5 2. c4 c6 3. Nc3 e6 4. e3 Nf6

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.17: Nf3 a6 b3 Bb4 Bd2 Nbd7 Bd3 O-O O-O Bd6
  - +0.14: Qc2 a6 Nf3 c5 cxd5 exd5 Be2 cxd4 Nxd4 Bd6
  - +0.09: Bd3 dxc4 Bxc4 b5 Bd3 a6 Nf3 c5 a4 b4
  - +0.08: Be2 dxc4 Bxc4 b5 Bd3 a6 Nf3 c5 a4 b4
  - 0.00: Bd2 Be7 Nf3 O-O Qc2 b6 e4 dxe4 Nxe4 Nbd7
- Fascia: 28664 partite; vince il Bianco 48.6%, patta 7.0%, vince il Nero 44.4%
- Mosse più giocate: Nf3 62.6%, a3 10.2%, Bd3 9.5%, cxd5 5.2%, Bd2 3.6%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Main Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Semi-Slav Defense: Main Line» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 62,6% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8d7]]: la trovi nel 26,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f8d6]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"d59f87d7a1","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":62.622104381802956,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":26.466085477354877,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8d6"} [10] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8d6"}

## Posizione 108: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.19: Bxc4 c5 O-O a6 b3 Nbd7 Bb2 Be7 dxc5 Bxc5
  - +0.10: Nc3 a6 a4 c5 Bxc4 cxd4 exd4 Be7 O-O Nc6
  - +0.03: h3 b5 a4 c6 axb5 cxb5 b3 a5 bxc4 bxc4
- Fascia: 6644 partite; vince il Bianco 52.8%, patta 7.9%, vince il Nero 39.4%
- Mosse più giocate: Bxc4 96.1%, Nc3 3.0%, a3 0.2%, Nbd2 0.2%, g3 0.1%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il tuo cavallo esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. Un altro pezzo in gioco, puntato sul centro.
  - Approfondita: Prima lo sviluppo: il cavallo in c3 guarda il centro [[f:1]][[f:2]]. Il nome della posizione è «Queen's Gambit Declined: Vienna Variation, Quiet Variation» [[f:3]]. Per l'analisi c'è anche [[l:P:f1c4]], appena davanti [[f:4]][[f:5]]. Il Nero può rispondere con [[l:Q:a7a6]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"3e59adbd9b","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [5] {"a":"f1c4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 109: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Bg4

- FEN: `rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +1.16: Ne5 Bh5 g4 f6 Qa4+ c6 gxh5 fxe5 dxe5 Nd7
  - +0.68: Nc3 Nxc3 bxc3 Nd7 Rb1 e5 Qc2 Be7 h3 Bxf3
  - +0.65: e4 Nb6 Be2 Bxf3 Bxf3 e5 d5 Bc5 O-O O-O
  - +0.56: a3 Nd7 e4 N5b6 Be2 Bxf3 Bxf3 e5 d5 Bd6
  - +0.56: Qb3 Nb6 Nc3 Bxf3 gxf3 e6 a3 c5 dxc5 Bxc5
- Fascia: 1961 partite; vince il Bianco 63.2%, patta 5.2%, vince il Nero 31.6%
- Mosse più giocate: Ne5 48.7%, e4 35.6%, Nc3 5.6%, e3 4.1%, Qb3 2.5%
- La tua mossa: **Ne5** (regola: migliore)
  - Base (mossa): Il cavallo in e5 attacca l'alfiere in g4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il cavallo in e5 attacca l'alfiere in g4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:f3e5]] compare nel 36,7% delle partite tra giocatori da 1400 a 1799 [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:g4h5]], compare nel 34,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"b1c3","distacco":"piccolo","pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":36.66446062210456,"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":3,"percent":34.146341463414636,"pos":"rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4h5"} [8] {"pos":"rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g4h5"}

## Posizione 110: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 e6

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.81: e4 Bb4+ Bd2 Bxd2+ Qxd2 Nb6 Be2 Bd7 O-O O-O
  - +0.61: a3 c5 e4 Nf6 Nc3 cxd4 Qxd4 Be7 e5 Nd5
  - +0.42: h3 c5 e4 Nf6 Nc3 cxd4 Qxd4 Qxd4 Nxd4 a6
- Fascia: 3201 partite; vince il Bianco 59.7%, patta 6.0%, vince il Nero 34.2%
- Mosse più giocate: e4 70.1%, Nc3 19.5%, g3 3.8%, a3 2.9%, e3 1.9%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e2e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 64,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d5f6]], compare nel 41,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [6] {"a":"e2e4","b":"a2a3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":64.17151162790698,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [8] {"level":3,"percent":41.26309827244407,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5f6"} [9] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d5f6"}

## Posizione 111: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Nc6

- FEN: `r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +1.50: e4 Nb6 d5 Nb8 a4 e6 a5 N6d7 dxe6 fxe6
  - +0.64: a3 Bf5 Nbd2 Nf6 e3 e6 Bb5 Bd6 Qe2 Ne4
  - +0.44: Nbd2 Nb6 e3 g6 Bb5 Bd7 a4 Bg7 a5 Nc8
- Fascia: 4331 partite; vince il Bianco 66.6%, patta 4.2%, vince il Nero 29.2%
- Mosse più giocate: e4 86.7%, Nc3 8.2%, g3 2.2%, e3 1.1%, a3 0.8%
- La tua mossa: **e4** (regola: punizione)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 [[f:3]]. Il pedone in e4 controlla la casa f5: se l'alfiere in c8 si mette lì, può essere preso [[f:4]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], che resta più indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e4]] compare nel 65,4% delle partite [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:d5f6]]: la trovi nel 55,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d5b6]] [[f:10]], che mette al sicuro il cavallo [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [5] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"a2a3","distacco":"sensibile","pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":65.4054054054054,"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"level":2,"percent":55.160796324655436,"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5f6"} [10] {"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d5b6"} [11] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"e4","con":"p","da":"d5","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d5b6"}

## Posizione 112: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Bf5

- FEN: `rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.71: Nbd2 Nf6 g3 Nc6 Bg2 g6 Qa4 Qd7 Qb3 Nxd4
  - +0.38: a3 e6 Nbd2 Nf6 g3 Be7 Bg2 c6 b3 Nbd7
  - +0.37: Qb3 e6 Nc3 Bb4 a3 Ba5 Bd2 Nxc3 e3 c6
  - +0.36: Nc3 e6 Qb3 Bb4 a3 Ba5 Bd2 Nxc3 e3 c6
  - +0.19: g3 Nb4 Na3 g6 Bg2 Bg7 Bd2 a5 Qc1 O-O
- Fascia: 2165 partite; vince il Bianco 62.6%, patta 4.3%, vince il Nero 33.1%
- Mosse più giocate: Nbd2 38.0%, Nc3 35.9%, Qb3 18.5%, g3 2.0%, a3 1.7%
- La tua mossa: **Nbd2** (regola: migliore)
  - Base (mossa): Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:a2a3]], resta poco indietro [[f:4]][[f:5]]. [[l:P:b1d2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f5g6]], che compare nel 28,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d5f6]] [[f:8]], che controlla le case d5 ed e4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"a2a3","distacco":"piccolo","pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":38.01385681293303,"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"level":4,"percent":28.102189781021895,"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [8] {"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d5f6"} [9] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d5f6"}

## Posizione 113: 1. d4 d5 2. c4 Nf6 3. cxd5 Qxd5 4. Nc3 Qd8

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +1.19: Nf3 e6 e4 a6 Be3 b5 Bd3 Bb7 O-O Nbd7
  - +0.77: Bf4 e6 Nf3 Bb4 Qc2 c5 dxc5 Qa5 Bd2 Qxc5
  - +0.66: a3 c5 d5 e6 e4 exd5 exd5 Bd6 Qe2+ Be7
  - +0.64: h4 c5 d5 e6 e4 exd5 exd5 Bd6 Qe2+ Kf8
  - +0.58: h3 c5 d5 e6 e4 exd5 exd5 Bd6 Qe2+ Be7
- Fascia: 10679 partite; vince il Bianco 59.8%, patta 5.5%, vince il Nero 34.7%
- Mosse più giocate: e4 69.3%, Nf3 20.7%, Bg5 2.8%, Bf4 2.5%, g3 1.9%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c1f4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g1f3]] si gioca nel 20,7% dei casi [[f:7]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 34,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1f4","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":20.70418578518588,"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":34.13506012950972,"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 114: 1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6

- FEN: `r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.65: Nbd2 Nge7 Nb3 Ng6 Nbxd4 Ngxe5 Nxe5 Nxe5 e3 Bc5
  - +0.56: g3 Nge7 Bg2 Ng6 O-O Ngxe5 Nxe5 Nxe5 Qa4+ Bd7
  - +0.55: a3 Nge7 b4 Ng6 Bb2 a5 b5 Ncxe5 Qxd4 Qxd4
  - +0.27: Bf4 Nge7 g3 Ng6 Bg2 Bg4 Nbd2 Qd7 a3 O-O-O
  - +0.16: h3 Nge7 e3 Nf5 exd4 Nfxd4 Be3 Bb4+ Nc3 Nxf3+
- Fascia: 24163 partite; vince il Bianco 49.5%, patta 6.2%, vince il Nero 44.3%
- Mosse più giocate: a3 28.4%, e3 21.4%, g3 19.2%, Nbd2 10.9%, Bf4 7.8%
- La tua mossa: **Nbd2** (regola: identita)
  - Base (mossa): Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Da d2 il cavallo protegge il pedone in c4, che prima era senza protezione [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Da d2 il cavallo protegge il pedone in c4, che prima era senza protezione [[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Albin Countergambit, Modern Line» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:b1d2]] si vede nel 10,9% delle partite [[f:8]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 31,3% delle partite [[f:9]]. L'analisi risponde con [[l:Q:g8e7]] [[f:10]], che porta in gioco il cavallo [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"n","da":"d2","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1d2"} [4] {"openingId":"d65e6a332a","pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1d2"} [7] {"a":"b1d2","b":"g2g3","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":10.855440135744733,"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1d2"} [9] {"level":4,"percent":31.308749096167755,"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [10] {"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8e7"} [11] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8e7"}

## Posizione 115: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O

- FEN: `rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.22: Nc3 d5 cxd5 Nxd5 Bc4 Nxc3 bxc3 c5 O-O Qc7
  - +0.21: Be2 d6 Nc3 e5 O-O e4 Nd2 Re8 b4 h5
  - +0.10: h3 d6 Be2 e5 Nc3 a5 O-O Qe7 dxe5 dxe5
  - 0.00: a3 c5 dxc5 a5 Be2 Ne4 Qd5 Nf6
- Fascia: 8409 partite; vince il Bianco 43.6%, patta 6.6%, vince il Nero 49.9%
- Mosse più giocate: Nc3 42.6%, Be2 21.8%, Bd3 19.9%, Nbd2 5.7%, b3 2.0%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 43,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 65,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1e2","distacco":"minimo","pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.30958036421219,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":65.3171196948021,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d5"}

## Posizione 116: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.31: Nc3 O-O Be2 Na6 O-O Re8 a3 e5 dxe5 dxe5
  - +0.29: Be2 O-O Nc3 Na6 O-O Re8 a3 e5 dxe5 dxe5
  - +0.15: h3 O-O Nc3 e5 Be2 a5 O-O Qe7 dxe5 dxe5
- Fascia: 8449 partite; vince il Bianco 43.5%, patta 6.2%, vince il Nero 50.3%
- Mosse più giocate: Nc3 47.5%, Be2 17.9%, Bd3 16.9%, Nbd2 5.3%, h3 2.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1e2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 43,9% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e8g8]], compare nel 67,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1e2","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.859649122807014,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":67.20526362903948,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 117: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-eval-archive`:
  - +0.49: cxd5 O-O Be2 Nxd5 O-O Nc6 e4 Nb6 Be3 Bg4
  - +0.22: Qa4+ Qd7 Qxd7+ Nbxd7 Nc3 c5 cxd5 O-O a4 cxd4
  - +0.21: Nc3 O-O cxd5 Nxd5 Bc4 Nxc3 bxc3 c5 O-O Qc7
- Fascia: 4184 partite; vince il Bianco 46.6%, patta 8.0%, vince il Nero 45.4%
- Mosse più giocate: Nc3 54.2%, cxd5 16.3%, Be2 6.1%, Nbd2 6.0%, Bd3 5.0%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c4, la mossa apre la strada all'alfiere in f1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c4, la mossa apre la strada all'alfiere in f1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1a4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c4d5]] si gioca nel 16,3% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f6d5]], che compare nell'83,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [2] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c4d5"} [3] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"d1a4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":16.324091778202675,"pos":"rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c4d5"} [7] {"level":4,"percent":83.26118326118326,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 118: 1. d4 Nf6 2. Nf3 d5 3. c4 e6 4. Nc3 Be7

- FEN: `rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Bf4 O-O e3 Nbd7 c5 Nh5 b4 c6 Bd3 a5
  - +0.13: g3 Nbd7 Bg2 O-O Qd3 b6 cxd5 Nxd5 O-O Bb7
  - +0.13: Bg5 O-O e3 h6 Bh4 b6 Be2 Bb7 Bxf6 Bxf6
  - +0.06: cxd5 exd5 Bg5 c6 e3 Bf5 Nh4 Be6 Bd3 Nbd7
  - +0.05: a3 O-O Bf4 b6 e3 c5 dxc5 bxc5 Be2 Bb7
- Fascia: 54751 partite; vince il Bianco 48.1%, patta 7.5%, vince il Nero 44.4%
- Mosse più giocate: Bg5 33.1%, Bf4 32.0%, e3 16.5%, g3 6.4%, cxd5 6.3%
- La tua mossa: **Bf4** (regola: identita)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Harrwitz Attack» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:c1f4]] si vede nel 32% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e8g8]], compare nel 55,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"583f77b188","pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [7] {"a":"c1f4","b":"g2g3","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":32.01950649303209,"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [9] {"level":4,"percent":55.20464067031905,"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [10] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 119: 1. d4 Nf6 2. Nf3 d5 3. c4 e6 4. Nc3 Bb4

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: Bg5 h6 Bxf6 Qxf6 Qb3 c5 cxd5 exd5 a3 Bxc3+
  - +0.10: cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7 e3 Qa5
  - +0.08: e3 O-O Be2 b6 O-O Bb7 a3 Bd6 Qc2 c5
- Fascia: 50710 partite; vince il Bianco 52.4%, patta 6.4%, vince il Nero 41.2%
- Mosse più giocate: Bg5 38.3%, e3 14.0%, cxd5 8.0%, Bd2 7.9%, a3 7.5%
- La tua mossa: **Bg5** (regola: migliore)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h6]], compare nel 31,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":38.25675409189509,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":4,"percent":31.808973751131415,"pos":"rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [9] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 120: 1. d4 Nf6 2. Nf3 d5 3. c4 c6 4. e3 Bg4

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.30: Nc3 e6 h3 Bxf3 Qxf3 Bb4 Bd3 O-O O-O Nbd7
  - +0.28: h3 Bxf3 Qxf3 e6 Nc3 Bb4 Bd3 O-O O-O Nbd7
  - +0.24: Qb3 Qb6 Ne5 Bf5 f3 e6 g4 Bxb1 Rxb1 Nfd7
  - +0.15: Bd3 e6 Nbd2 Be7 O-O O-O b3 Bf5 Qc2 Bxd3
- Fascia: 13415 partite; vince il Bianco 48.9%, patta 7.9%, vince il Nero 43.1%
- Mosse più giocate: Nc3 25.5%, Be2 18.2%, h3 14.7%, Nbd2 13.9%, Qb3 11.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:h2h3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 25,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 78,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"h2h3","distacco":"minimo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":25.493850167722698,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":4,"percent":78.27446076899031,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 121: 1. d4 Nf6 2. Nf3 d5 3. c4 c6 4. e3 e6

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.23: b3 c5 Bb2 cxd4 Nxd4 Bb4+ Nd2 Ne4 Nf3 O-O
  - +0.22: Nbd2 Be7 Bd3 O-O O-O b6 b3 Bb7 Bb2 c5
  - +0.18: Bd3 dxc4 Bxc4 c5 O-O a6 e4 b5 Be2 Nxe4
  - +0.18: Qc2 Bd6 b3 O-O Bb2 b6 Bd3 c5 dxc5 bxc5
  - +0.08: Nc3 Nbd7 Be2 Bd6 Qc2 O-O O-O Re8 b3 Qe7
- Fascia: 20426 partite; vince il Bianco 49.2%, patta 7.3%, vince il Nero 43.5%
- Mosse più giocate: Nc3 46.8%, Bd3 13.9%, Nbd2 9.5%, a3 8.9%, Be2 5.3%
- La tua mossa: **b3** (regola: migliore)
  - Base (mossa): Il pedone in b3 difende il pedone in c4, che il pedone in d5 attacca [[f:1]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in b3 difende il pedone in c4, che il pedone in d5 attacca [[f:1]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b1d2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:b2b3]] si gioca nel 4,9% dei casi [[f:6]]. Aspettati [[l:Q:b8d7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 24,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"c4","chi":"p","con":"p","da":"b3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b2b3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b2b3"} [3] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/1P2PN2/P4PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b2b3"} [5] {"a":"b2b3","b":"b1d2","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":4.915304024282777,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b2b3"} [7] {"level":4,"percent":24.360189573459714,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/1P2PN2/P4PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/1P2PN2/P4PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8d7"}

## Posizione 122: 1. d4 Nf6 2. Nf3 e6 3. c4 d5 4. Nc3 Be7

- FEN: `rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: Bf4 O-O e3 Nbd7 c5 Nh5 b4 c6 Bd3 a5
  - +0.13: g3 Nbd7 Bg2 O-O Qd3 b6 cxd5 Nxd5 O-O Bb7
  - +0.13: Bg5 O-O e3 h6 Bh4 b6 Be2 Bb7 Bxf6 Bxf6
  - +0.06: cxd5 exd5 Bg5 c6 e3 Bf5 Nh4 Be6 Bd3 Nbd7
  - +0.05: a3 O-O Bf4 b6 e3 c5 dxc5 bxc5 Be2 Bb7
- Fascia: 54751 partite; vince il Bianco 48.1%, patta 7.5%, vince il Nero 44.4%
- Mosse più giocate: Bg5 33.1%, Bf4 32.0%, e3 16.5%, g3 6.4%, cxd5 6.3%
- La tua mossa: **Bf4** (regola: identita)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Harrwitz Attack» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g2g3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:c1f4]] si vede nel 32% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e8g8]], compare nel 55,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"openingId":"583f77b188","pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [7] {"a":"c1f4","b":"g2g3","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":32.01950649303209,"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [9] {"level":4,"percent":55.20464067031905,"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [10] {"pos":"rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 123: 1. d4 Nf6 2. Nf3 e6 3. c4 d5 4. Nc3 Bb4

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.13: Bg5 h6 Bxf6 Qxf6 Qb3 c5 cxd5 exd5 a3 Bxc3+
  - +0.10: cxd5 exd5 Bg5 h6 Bh4 c5 dxc5 Nbd7 e3 Qa5
  - +0.08: e3 O-O Be2 b6 O-O Bb7 a3 Bd6 Qc2 c5
- Fascia: 50710 partite; vince il Bianco 52.4%, patta 6.4%, vince il Nero 41.2%
- Mosse più giocate: Bg5 38.3%, e3 14.0%, cxd5 8.0%, Bd2 7.9%, a3 7.5%
- La tua mossa: **Bg5** (regola: migliore)
  - Base (mossa): L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in g5 e da lì inchioda il cavallo in f6 alla donna [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1g5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h6]], compare nel 31,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1g5"} [6] {"a":"c1g5","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":38.25675409189509,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":4,"percent":31.808973751131415,"pos":"rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [9] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 124: 1. d4 Nf6 2. Nf3 e6 3. c4 b6 4. a3 Bb7

- FEN: `rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.16: Bf4 c5 Nc3 cxd4 Qxd4 Nc6 Qd3 Nh5 Bg5 Be7
  - +0.11: Nc3 d5 Bg5 Be7 e3 O-O Rc1 c5 dxc5 bxc5
  - 0.00: e3 d5 Nc3 Nbd7 cxd5 exd5 Ne5 a6 f4 c5
  - 0.00: Bg5 Be7 Nc3 c5 dxc5 h6 Bh4 bxc5 e3 Ne4
- Fascia: 3250 partite; vince il Bianco 52.1%, patta 7.4%, vince il Nero 40.4%
- Mosse più giocate: Nc3 71.8%, e3 13.6%, Bf4 4.1%, g3 3.9%, Bg5 3.7%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c1f4]] si vede nel 4,1% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 30,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP1B2/P4N2/1P2PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [5] {"a":"c1f4","b":"b1c3","distacco":"minimo","pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":4.061538461538461,"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [7] {"level":4,"percent":30.23255813953488,"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP1B2/P4N2/1P2PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP1B2/P4N2/1P2PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP1B2/P4N2/1P2PPPP/RN1QKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 125: 1. d4 Nf6 2. Nf3 d6 3. c4 g6 4. Nc3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: e4 O-O Be2 e5 O-O a5 Be3 Bg4 dxe5 Bxf3
  - +0.33: h3 O-O e4 e5 d5 Nh5 g3 f5 a3 Na6
  - +0.33: g3 O-O Bg2 c5 d5 e6 O-O exd5 cxd5 Re8
  - +0.19: e3 O-O Be2 Bf5 O-O Ne4 Nxe4 Bxe4 Nd2 Bf5
  - +0.07: a3 Bf5 e3 O-O Bd3 Bxd3 Qxd3 Nbd7 O-O e5
- Fascia: 59822 partite; vince il Bianco 48.3%, patta 6.5%, vince il Nero 45.3%
- Mosse più giocate: e4 47.0%, Bg5 18.8%, g3 10.5%, e3 8.1%, Bf4 7.9%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:6]].
  - Approfondita: Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:3]]. Ora l'alfiere in c8 non ha più libera la casa f5, controllata dal pedone in e4 [[f:4]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Normal Variation, Rare Defenses» [[f:5]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:h2h3]], anche se la differenza tra le due è piccola [[f:7]][[f:8]]. [[l:P:e2e4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 47% delle partite [[f:9]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e8g8]], compare nel 77% delle partite ed è anche quella dell'analisi [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"e2e4"} [5] {"openingId":"b97d82da85","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"nome"} [6] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"e2e4"} [8] {"a":"e2e4","b":"h2h3","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":47.02450603456923,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [10] {"level":4,"percent":77.00213878326996,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [11] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 126: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: f4 c5 Nf3 cxd4 Nb5 Qa5+ Bd2 Qb6 Nbxd4 Nc6
  - +0.24: Be3 c5 f4 cxd4 Qxd4 Nc6 Qd2 f6 exf6 Nxf6
  - +0.14: Nce2 c5 c3 Nc6 Nf3 Be7 a3 O-O Nf4 Qa5
- Fascia: 69278 partite; vince il Bianco 46.7%, patta 5.2%, vince il Nero 48.1%
- Mosse più giocate: f4 48.9%, Nf3 25.4%, Nce2 10.9%, Bd3 4.2%, Bb5 2.4%
- La tua mossa: **f4** (regola: migliore)
  - Base (mossa): Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:f2f4]] compare nel 25,6% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c7c5]], che compare nel 77,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [4] {"a":"f2f4","b":"c1e3","distacco":"minimo","pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":25.588006708389578,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f2f4"} [6] {"level":3,"percent":77.38907849829351,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [7] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 127: 1. d4 e6 2. e4 d5 3. Nc3 dxe4 4. Nxe4 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.64: Nxf6+ gxf6 Nf3 Nc6 Bc4 Rg8 Bf4 Bd7 Bg3 Ne7
  - +0.28: Bd3 Nbd7 Nxf6+ Nxf6 Nf3 c5 Be3 Qc7 Qe2 Bd7
  - +0.11: Bg5 Nbd7 Nf3 h6 Nxf6+ Nxf6 Be3 Bd6 Bd3 O-O
  - +0.04: Qd3 Nbd7 Nf3 Be7 Bf4 Nd5 Bd2 b6 O-O-O Bb7
  - 0.00: Bb5+ Bd7 Nxf6+ Qxf6 Bxd7+ Nxd7 Nf3 Bd6 Qe2 Qf5
- Fascia: 33705 partite; vince il Bianco 52.9%, patta 6.5%, vince il Nero 40.6%
- Mosse più giocate: Nxf6+ 37.2%, Bg5 31.4%, Bd3 13.8%, Ng3 10.1%, Ng5 4.1%
- La tua mossa: **Nxf6+** (regola: migliore)
  - Base (mossa): Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f1d3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:e4f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 37,2% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:d8f6]]: la trovi nel 91,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g7f6]] [[f:8]], che prende il cavallo in f6 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [2] {"kind":"scacco","params":{"da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"} [5] {"a":"e4f6","b":"f1d3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":37.15769173713099,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [7] {"level":4,"percent":91.74920127795528,"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8f6"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g7f6"} [9] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g7f6"}

## Posizione 128: 1. d4 e6 2. e4 d5 3. Nc3 Bb4 4. e5 c5

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.46: a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Bd3 cxd4 Ne2 dxc3
  - +0.20: Bd2 Ne7 a3 Bxc3 bxc3 Qc7 Bd3 Bd7 a4 Nbc6
  - +0.12: Nf3 Ne7 a3 Bxc3+ bxc3 b6 Bb5+ Bd7 Bd3 Bc8
- Fascia: 23556 partite; vince il Bianco 50.6%, patta 5.5%, vince il Nero 43.9%
- Mosse più giocate: a3 69.8%, Nf3 10.0%, Bd2 5.9%, Be3 3.6%, Qg4 3.4%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Il pedone in a3 attacca l'alfiere in b4, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in a3 attacca l'alfiere in b4, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c1d2]], resta poco indietro [[f:4]][[f:5]]. [[l:P:a2a3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b4c3]], che compare nel 60,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b4a5]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"a3","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"openingId":"f0fe528d65","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a3"} [5] {"a":"a2a3","b":"c1d2","distacco":"piccolo","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":69.82934284258788,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a3"} [7] {"level":4,"percent":60.068093385214006,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b4c3"} [8] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b4a5"} [9] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"a3","con":"p","da":"b4","pezzo":"b"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4a5"}

## Posizione 129: 1. d4 e5 2. dxe5 d6 3. Nf3 Nc6 4. Bg5 f6

- FEN: `r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +1.77: exf6 Nxf6 e3 Be7 Nc3 Be6 Bd3 Qd7 O-O O-O-O
  - -0.02: Bd2 dxe5 Nc3 Be6 e4 Bc5 Na4 Bd6 Be3 Nge7
  - -0.04: Be3 dxe5 Qxd8+ Nxd8 Nc3 Ne6 h4 h5 Nd2 b6
  - -0.10: Bc1 dxe5 Qxd8+ Nxd8 e4 Ne6 Nc3 Bc5 Na4 Bd6
  - -0.30: Bf4 dxe5 Qxd8+ Kxd8 Bg3 h5 h4 e4 Ng1 Nd4
- Fascia: 3473 partite; vince il Bianco 60.6%, patta 4.6%, vince il Nero 34.8%
- Mosse più giocate: exf6 99.2%, Bh4 0.5%, Bf4 0.1%, Bxf6 0.1%, exd6 0.0%
- La tua mossa: **exf6** (regola: migliore)
  - Base (mossa): Il Bianco prende in f6 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]].
  - Approfondita: Il Bianco prende in f6 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]]. L'analisi la preferisce alla mossa [[l:P:g5d2]], che resta più indietro [[f:3]][[f:4]]. [[l:P:e5f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,2% delle partite [[f:5]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 74% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"effetto","uci":"e5f6"} [2] {"pos":"r1bqkbnr/ppp3pp/2np1P2/6B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -","type":"migliore","uci":"e5f6"} [4] {"a":"e5f6","b":"g5d2","distacco":"sensibile","pos":"r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":99.22257414339188,"pos":"r1bqkbnr/ppp3pp/2np1p2/4P1B1/8/5N2/PPP1PPPP/RN1QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5f6"} [6] {"level":4,"percent":74.02145549434618,"pos":"r1bqkbnr/ppp3pp/2np1P2/6B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"r1bqkbnr/ppp3pp/2np1P2/6B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 130: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5

- FEN: `r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +1.15: Bf4 Nxf3+ gxf3 c6 Qd2 Nf6 e4 d5 O-O-O dxe4
  - +1.08: e4 c6 Nxe5 Qxe5 f4 Qe6 Bd3 Nf6 O-O d6
  - +0.83: Nd5 Nxf3+ gxf3 Qd8 e4 c6 Nc3 Nf6 Be3 d6
- Fascia: 14059 partite; vince il Bianco 54.6%, patta 5.7%, vince il Nero 39.7%
- Mosse più giocate: Nxe5 53.9%, e4 19.5%, Bf4 9.4%, Nd5 9.0%, e3 5.2%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando c1, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c1f4]] si gioca nel 7,7% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e5f3]], compare nell'88,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"e2e4","distacco":"minimo","pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":7.6849973030591014,"pos":"r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":3,"percent":88.05253042921204,"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5f3"} [9] {"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e5f3"}

## Posizione 131: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5

- FEN: `rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.26: c6 e3 Nbd7 Nf3 Be7 Bd3 O-O Qc2 h6 Bh4
  - +0.28: Bb4 e3 h6 Bh4 g5 Bg3 Ne4 Ne2 h5 h3
  - +0.28: Be7 e3 c6 Bd3 Nbd7 Nf3 O-O Qc2 h6 Bh4
  - +0.29: Nbd7 e3 c6 Nf3 Be7 Bd3 O-O Qc2 h6 Bh4
- Fascia: 63195 partite; vince il Bianco 51.5%, patta 7.2%, vince il Nero 41.3%
- Mosse più giocate: Be7 51.0%, c6 25.5%, Bb4 7.7%, Nbd7 7.7%, Be6 4.2%
- Avversario: **Be7** (51.0%, 32213 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 45,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e2e3]], compare nel 54,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":45.76149425287356,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":3,"percent":54.886743073729804,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **c6** (25.5%, 16092 partite, solida)
  - Base (mossa): Lasciando c7, la mossa apre la strada alla donna in d8 [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Positional Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Lasciando c7, la mossa apre la strada alla donna in d8 [[f:1]]. Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in c6 [[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Positional Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c7c6]] compare nel 25,5% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 65,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"openingId":"5b42f35c14","pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":25.464039876572514,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c7c6"} [8] {"level":4,"percent":65.7373646715656,"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **Bb4** (7.7%, 4869 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f8b4]] si gioca nel 7,7% dei casi [[f:7]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 54,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"f8b4","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":7.704723474958462,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":4,"percent":54.4156862745098,"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **Nbd7** (7.7%, 4855 partite, solida)
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:b8d7]] compare nel 7,7% delle partite tra giocatori da 1800 a 2199 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e3]], compare nel 61,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"b8d7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":7.682569823561991,"pos":"rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"b8d7"} [7] {"level":4,"percent":61.86194494397566,"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 132: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5 5. e4

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.20: Nxc3 bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2
  - +0.89: Nf6 Nf3 a6 Bf4 c5 d5 exd5 e5 Ne4 Nxe4
  - +0.91: Nb6 Nf3 Be7 Be3 O-O Be2 c5 dxc5 N6d7 Nb5
  - +1.54: Ne7 Be3 Nd7 Qc2 Nc6 a3 e5 dxe5 Ndxe5 Rd1
- Fascia: 14247 partite; vince il Bianco 54.6%, patta 6.4%, vince il Nero 39.0%
- Mosse più giocate: Nxc3 74.0%, Nf6 16.9%, Nb6 8.0%, Nb4 0.4%, Ne7 0.4%
- Avversario: **Nxc3** (74.0%, 10548 partite, solida)
  - Base (mossa): Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d5f6]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d5c3]] compare nel 77,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b2c3]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"} [5] {"a":"d5c3","b":"d5f6","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":77.92925571112748,"pos":"rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5c3"} [7] {"level":3,"percent":99.96216062813357,"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 133: 1. d4 d5 2. c4 e6 3. Nc3 c6 4. e3 Nf6 5. Nf3

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: Bd6 Bd3 dxc4 Bxc4 b5 Bd3 Nbd7 O-O O-O Qc2
  - +0.17: Nbd7 Qc2 Bd6 Bd3 dxc4 Bxc4 b5 Bd3 O-O O-O
  - +0.18: a6 b3 Bb4 Bd2 Nbd7 Bd3 Bd6 O-O O-O Qc2
  - +0.20: Be7 Bd3 dxc4 Bxc4 c5 O-O O-O dxc5 Qxd1 Rxd1
  - +0.28: b6 Bd3 Bb7 O-O Nbd7 Qe2 Be7 b3 O-O Bb2
- Fascia: 47030 partite; vince il Bianco 49.8%, patta 7.1%, vince il Nero 43.0%
- Mosse più giocate: Nbd7 26.5%, Bd6 23.5%, Be7 22.6%, Bb4 16.3%, a6 2.9%
- Fine della linea: copertura

## Posizione 134: 1. d4 d5 2. c4 e6 3. Nc3 Bb4 4. e3 Nf6 5. a3

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.22: Be7 cxd5 exd5 Bd3 O-O Nge2 c6 O-O Re8 Kh1
  - +0.27: Bxc3+ bxc3 c6 Nf3 O-O a4 Re8 Ba3 b6 cxd5
  - +0.38: Bd6 c5 Be7 b4 b6 Nf3 c6 Bd2 O-O Be2
  - +0.63: Bf8 Nf3 c5 cxd5 exd5 Bd3 Nbd7 O-O Be7 Bc2
- Fascia: 2551 partite; vince il Bianco 51.5%, patta 5.8%, vince il Nero 42.6%
- Mosse più giocate: Bxc3+ 87.0%, Be7 8.0%, Ba5 2.8%, Bd6 1.8%, O-O 0.1%
- Avversario: **Bxc3+** (87.0%, 2220 partite, solida)
  - Base (mossa): Il Nero prende in c3 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b4e7]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b4c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'87% delle partite [[f:6]]. Aspettati [[l:Q:b2c3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4c3"} [2] {"kind":"scacco","params":{"da":"c3","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4c3"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b4e7"} [5] {"a":"b4e7","b":"b4c3","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":87.02469619756958,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/P1N1P3/1P3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b4c3"} [7] {"level":4,"percent":100,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 135: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 e6 5. Bg5

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.14: h6 Bxf6 Qxf6 e3 Nd7 Be2 Be7 O-O O-O Rc1
  - +0.24: Be7 e3 O-O Qc2 Nbd7 cxd5 Nxd5 Bxe7 Qxe7 Nxd5
  - +0.26: Nbd7 cxd5 exd5 Qc2 Be7 e3 O-O Bd3 h6 Bh4
- Fascia: 61597 partite; vince il Bianco 49.7%, patta 7.1%, vince il Nero 43.2%
- Mosse più giocate: Be7 55.7%, Nbd7 21.7%, h6 7.5%, dxc4 5.4%, Bb4 4.7%
- Avversario: **Be7** (55.7%, 34283 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:h7h6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 55,7% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'85,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [5] {"a":"h7h6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":55.65693134405897,"pos":"rnbqkb1r/pp3ppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":85.5430448629536,"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 136: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5 5. Qb3

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.56: Qb6 c5 Qxb3 axb3 h6 b4 g5 e3 Bg7 b5
  - +0.76: Bc8 Bf4 dxc4 Qxc4 Bf5 g3 e6 Bg2 Nd5 e4
  - +1.08: Nbd7 Qxb7 Rc8 e3 e6 c5 a5 Ba6 Rc7 Qb3
  - +1.30: dxc4 Qxb7 Nbd7 Qxc6 Rc8 Qa4 e6 Ne5 Be7 Nxd7
  - +1.36: Qc8 cxd5 cxd5 Nxd5 Nxd5 Qxd5 Nc6 e3 e6 Qb3
- Fascia: 5991 partite; vince il Bianco 56.7%, patta 6.9%, vince il Nero 36.4%
- Mosse più giocate: Qb6 51.2%, b6 18.3%, Qc7 10.4%, Qd7 6.1%, Qc8 4.7%
- Avversario: **Qb6** (51.2%, 3069 partite, solida)
  - Base (mossa): La donna in b6 tiene d'occhio la casa d4 al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La donna in b6 tiene d'occhio la casa d4 al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:f5c8]], resta poco indietro [[f:3]][[f:4]]. [[l:P:d8b6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,2% delle partite [[f:5]]. Aspettati [[l:Q:c4c5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 43,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"q"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d8b6"} [2] {"pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d8b6"} [4] {"a":"d8b6","b":"f5c8","distacco":"piccolo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":51.22684026039058,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [6] {"level":4,"percent":43.86473429951691,"pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c4c5"} [7] {"pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"c4c5"}

## Posizione 137: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bg4 5. Ne5

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3pN3/2PP2b1/2N5/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.87: Bc8 cxd5 cxd5 Bf4 e6 e3 Be7 Bd3 Nfd7 Nf3
  - +0.91: Be6 cxd5 Nxd5 e4 Nxc3 bxc3 Nd7 Nc4 b5 Ne3
  - +1.01: Bd7 Bf4 Bc8 e3 Nbd7 Qc2 e6 Be2 Bb4 O-O
  - +1.33: h5 cxd5 Nxd5 Nxg4 hxg4 e4 Nxc3 bxc3 e5 Rb1
  - +1.41: Qc8 f3 Be6 e4 dxe4 fxe4 g6 Be2 Bg7 O-O
- Fascia: 7452 partite; vince il Bianco 59.1%, patta 5.6%, vince il Nero 35.4%
- Mosse più giocate: Bh5 38.6%, Bf5 23.7%, e6 18.3%, Nbd7 7.7%, Be6 4.5%
- Fine della linea: copertura

## Posizione 138: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 dxc4 5. a4

- FEN: `rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.28: Bf5 Ne5 Nbd7 Nxc4 Nb6 Ne5 a5 e3 Nbd7 Nc4
  - +0.28: e6 e3 c5 Bxc4 cxd4 exd4 Bd6 O-O O-O Qe2
  - +0.39: a5 e4 Bg4 Bxc4 e6 Be3 Bb4 Qd3 Nbd7 Nd2
- Fascia: 9838 partite; vince il Bianco 50.6%, patta 7.7%, vince il Nero 41.7%
- Mosse più giocate: Bf5 61.5%, Nd5 8.7%, e6 8.6%, Bg4 7.6%, a6 3.2%
- Avversario: **Bf5** (61.5%, 6052 partite, solida)
  - Base (mossa): L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Czech Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Slav Defense: Czech Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c8f5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 61,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e2e3]], che compare nel 59,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f3e5]] [[f:9]], che attacca il pedone in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8f5"} [3] {"openingId":"b22855322c","pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":61.51656840821305,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"level":4,"percent":59.18134377038486,"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [10] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 139: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 g6 5. h3

- FEN: `rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/2N2N1P/PP2PPP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: e6 Bg5 Nbd7 e3 Qa5 Nd2 Bg7 Be2 O-O cxd5
  - +0.39: Bg7 cxd5 cxd5 Bf4 O-O e3 Qb6 a3 Bd7 Rb1
  - +0.47: dxc4 a4 Nd5 e4 Nxc3 bxc3 b5 h4 h5 Be2
- Fascia: 534 partite; vince il Bianco 53.0%, patta 6.9%, vince il Nero 40.1%
- Mosse più giocate: Bg7 96.1%, dxc4 2.4%, a6 0.6%, e6 0.6%, Bf5 0.2%
- Fine della linea: copertura

## Posizione 140: 1. d4 d5 2. c4 c6 3. Nc3 e6 4. e3 Nf6 5. Nf3

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.16: Bd6 Bd3 dxc4 Bxc4 b5 Bd3 Nbd7 O-O O-O Qc2
  - +0.17: Nbd7 Qc2 Bd6 Bd3 dxc4 Bxc4 b5 Bd3 O-O O-O
  - +0.18: a6 b3 Bb4 Bd2 Nbd7 Bd3 Bd6 O-O O-O Qc2
  - +0.20: Be7 Bd3 dxc4 Bxc4 c5 O-O O-O dxc5 Qxd1 Rxd1
  - +0.28: b6 Bd3 Bb7 O-O Nbd7 Qe2 Be7 b3 O-O Bb2
- Fascia: 47030 partite; vince il Bianco 49.8%, patta 7.1%, vince il Nero 43.0%
- Mosse più giocate: Nbd7 26.5%, Bd6 23.5%, Be7 22.6%, Bb4 16.3%, a6 2.9%
- Fine della linea: copertura

## Posizione 141: 1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Nc3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/2pP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - 0.00: a6 a4 c5 Bxc4 Nc6 O-O Be7 Qe2 cxd4 Rd1
  - +0.07: c5 Bxc4 a6 Bb3 b5 O-O Bb7 e4 cxd4 Nxd4
  - +0.24: Nbd7 Bxc4 a6 a4 c5 O-O Qc7 Qe2 Bd6 dxc5
- Fascia: 2848 partite; vince il Bianco 52.3%, patta 7.3%, vince il Nero 40.4%
- Mosse più giocate: Bb4 25.4%, c5 19.1%, a6 17.2%, Be7 14.7%, Nc6 5.7%
- Fine della linea: copertura

## Posizione 142: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Bg4 5. Ne5

- FEN: `rn1qkb1r/ppp1pppp/8/3nN3/3P2b1/8/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +1.14: Bh5 Qb3 Nb6 Qh3 Bg6 Nxg6 fxg6 e3 Qd7 Qf3
  - +1.27: Bc8 e4 Nf6 Nc3 e6 Be3 Be7 Qc2 a6 O-O-O
  - +1.47: Bf5 Qb3 f6 e4 Bxe4 Qxb7 Nc3 Qb3 Bd5 Qxc3
  - +1.47: Be6 e4 Nf6 Nc3 g6 d5 Bc8 Qa4+ Nfd7 Nxd7
  - +1.53: h5 h3 Bf5 Qb3 e6 Qxb7 Bxb1 a3 Be4 Qxa8
- Fascia: 955 partite; vince il Bianco 69.3%, patta 4.0%, vince il Nero 26.7%
- Mosse più giocate: Bh5 45.3%, Bf5 31.8%, Be6 9.1%, Bd7 3.5%, Nf6 3.4%
- Fine della linea: copertura

## Posizione 143: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 e6 5. e4

- FEN: `rnbqkb1r/ppp2ppp/4p3/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.89: Nf6 Nc3 c5 d5 exd5 exd5 a6 Bf4 Bd6 Qe2+
  - +0.89: Bb4+ Bd2 Bxd2+ Qxd2 Nb6 Nc3 Nc6 Be2 Bd7 O-O
  - +1.00: Nb6 Nc3 Bd6 Be2 Bd7 O-O Nc6 Re1 e5 d5
  - +1.61: Ne7 Be3 Nec6 a3 Bd6 e5 Bf8 Nc3 Nd7 Ng5
  - +1.63: Nb4 a3 N4c6 Nc3 Nd7 Bc4 Be7 O-O e5 Nd5
- Fascia: 2244 partite; vince il Bianco 62.2%, patta 5.2%, vince il Nero 32.6%
- Mosse più giocate: Nf6 55.3%, Nb6 22.7%, Bb4+ 17.8%, Ne7 2.4%, Nb4 1.6%
- Fine della linea: copertura

## Posizione 144: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Nc6 5. e4

- FEN: `r1bqkb1r/ppp1pppp/2n5/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +1.23: Nb6 d5 Nb8 a4 a5 Nc3 e6 Be3 Bb4 Bb5+
  - +1.34: Nf6 Nc3 e6 a3 a6 Be3 Ng4 Bf4 Ne7 h3
  - +3.29: Ndb4 d5 Bg4 a3 e6 axb4 exd5 exd5 Nxb4 Nc3
  - +3.43: Bg4 exd5 Qxd5 Be2 Qf5 Nc3 O-O-O Be3 e5 d5
  - +3.58: e5 exd5 Qxd5 Nc3 Bb4 Bd2 Bxc3 Bxc3 exd4 Nxd4
- Fascia: 3752 partite; vince il Bianco 67.4%, patta 4.1%, vince il Nero 28.5%
- Mosse più giocate: Nf6 52.6%, Nb6 43.0%, Ndb4 3.3%, Nf4 0.5%, Bg4 0.5%
- Fine della linea: copertura

## Posizione 145: 1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. Nf3 Bf5 5. Nbd2

- FEN: `rn1qkb1r/ppp1pppp/8/3n1b2/3P4/5N2/PP1NPPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - +0.71: Nf6 g3 Nc6 Bg2 g6 Qb3 Nxd4 Qa4+ Nc6 Nd4
  - +0.72: Nb6 e4 Bg4 Qc2 e6 a3 N8d7 Nb3 c6 Be3
  - +0.95: Bd7 e4 Nb6 Bd3 e6 O-O Be7 Qe2 Nc6 b3
  - +0.97: Bg4 Ne5 Bc8 e4 Nf6 Bb5+ Nbd7 O-O e6 Qc2
  - +1.27: Bc8 e4 Nb6 Nb3 a5 a4 e6 Bd2 Bb4 Bxb4
- Fascia: 822 partite; vince il Bianco 70.0%, patta 2.6%, vince il Nero 27.5%
- Mosse più giocate: Bg6 28.1%, e6 26.5%, Nf6 21.2%, Nb4 6.7%, Nc6 5.2%
- Fine della linea: copertura

## Posizione 146: 1. d4 d5 2. c4 Nf6 3. cxd5 Qxd5 4. Nc3 Qd8 5. Nf3

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.95: e6 e4 c5 d5 exd5 exd5 a6 Bf4 Bd6 Qe2+
  - +1.05: c5 e4 e6 d5 exd5 exd5 Bd6 Qe2+ Kf8 Be3
  - +1.09: a6 e4 e6 Bf4 c5 d5 exd5 e5 Ne4 Nxe4
  - +1.10: g6 e4 Bg7 Bc4 O-O e5 Ne8 O-O c6 Ng5
  - +1.20: c6 e4 Bg4 Be3 e6 Qb3 Qb6 Nd2 Bh5 f3
- Fascia: 3243 partite; vince il Bianco 62.7%, patta 5.4%, vince il Nero 31.9%
- Mosse più giocate: e6 34.1%, Bf5 18.2%, Bg4 17.8%, c6 8.8%, Nc6 7.3%
- Fine della linea: copertura

## Posizione 147: 1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. Nbd2

- FEN: `r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP1NPPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.65: Nge7 Nb3 Ng6 Nbxd4 Ngxe5 Nxe5 Nxe5 e3 Bc5 Bd2
  - +0.79: a5 a3 Nge7 h4 Ng6 Nb3 Ngxe5 Nxe5 Nxe5 Qxd4
  - +0.89: Nh6 h3 f6 exf6 Qxf6 a3 Nf7 b4 Bf5 Bb2
- Fascia: 2766 partite; vince il Bianco 53.4%, patta 6.1%, vince il Nero 40.5%
- Mosse più giocate: Bg4 31.3%, Nge7 28.4%, Bb4 16.3%, Be6 8.0%, Bf5 7.4%
- Fine della linea: copertura

## Posizione 148: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3

- FEN: `rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d5 cxd5 Nxd5 Bc4 Nb6 Bb3 c5 O-O Bg4 h3
  - +0.10: d6 Be2 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1 Re8 Nd3
  - +0.16: a5 e4 d6 Be2 Na6 O-O e5 Be3 Qe7 c5
  - +0.21: e6 e4 d6 Be3 Ng4 Bg5 f6 Bd2 e5 h3
  - +0.24: Na6 Be2 d6 O-O Bf5 a3 e5 b4 c6 Qb3
- Fascia: 11751 partite; vince il Bianco 43.3%, patta 7.0%, vince il Nero 49.7%
- Mosse più giocate: d6 66.1%, d5 15.9%, c6 5.9%, c5 4.6%, b6 3.3%
- Avversario: **d6** (66.1%, 7764 partite, solida)
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Ora il cavallo in f3 non ha più libera la casa e5, controllata dal pedone in d6 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d7d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 65,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 38,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"d7d6","distacco":"minimo","pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":65.3171196948021,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":38.331823566302,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"}
- Avversario: **d5** (15.9%, 1869 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7d5]] si gioca nel 15,9% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1e2]], che compare nel 26,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c4d5]] [[f:9]], che prende il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"d7d6","distacco":"minimo","pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":15.905029359203471,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"frequenza","uci":"d7d5"} [8] {"level":4,"percent":26.40440838818307,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [9] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"c4d5"} [10] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"c4d5"}

## Posizione 149: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6 5. Nc3

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.21: O-O Be2 Bf5 O-O Ne4 Nxe4 Bxe4 d5 Bxf3 Bxf3
  - +0.25: Nbd7 Be2 O-O O-O e5 Qc2 Re8 dxe5 Nxe5 Nxe5
  - +0.25: c5 d5 e6 h3 O-O Bd3 Na6 a4 Nb4 e4
- Fascia: 13169 partite; vince il Bianco 44.1%, patta 7.1%, vince il Nero 48.8%
- Mosse più giocate: O-O 73.5%, Nbd7 8.4%, Bg4 6.8%, c6 3.9%, Nc6 2.4%
- Avversario: **O-O** (73.5%, 9682 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 73,5% delle partite [[f:5]]. Aspettati [[l:Q:f1e2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 39,2% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"b8d7","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":73.52114815096058,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":39.15137614678899,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"}

## Posizione 150: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d5 5. cxd5

- FEN: `rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.42: O-O Be2 Nxd5 O-O c5 dxc5 Nc6 Qa4 Bd7 Qc4
  - +0.42: Nxd5 Be2 O-O O-O c5 dxc5 Nc6 Qa4 Bd7 Qc4
  - +0.53: Qxd5 Nc3 Qd8 Bb5+ c6 Be2 c5 d5 O-O e4
  - +0.66: a6 Be2 O-O O-O Bf5 h3 Nxd5 Nbd2 Nf6 b3
  - +0.74: Qd6 Bb5+ Bd7 Be2 Nxd5 Nbd2 O-O O-O a5 Re1
- Fascia: 693 partite; vince il Bianco 51.1%, patta 7.6%, vince il Nero 41.3%
- Mosse più giocate: Nxd5 83.3%, Qxd5 10.5%, O-O 5.8%, c6 0.1%, Bg4 0.1%
- Avversario: **Nxd5** (83.3%, 577 partite, solida)
  - Base (mossa): Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti all'alfiere in g7 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti all'alfiere in g7 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:e8g8]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f6d5]] compare nell'83,3% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1c3]]: la trovi nel 34,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e3e4]] [[f:8]], che attacca il cavallo in d5 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"bg7"},"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e8g8"} [5] {"a":"e8g8","b":"f6d5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":83.26118326118326,"pos":"rnbqk2r/ppp1ppbp/5np1/3P4/3P4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":4,"percent":34.60410557184751,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e3e4"} [9] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e3e4"}

## Posizione 151: 1. d4 Nf6 2. Nf3 d5 3. c4 e6 4. Nc3 Be7 5. Bf4

- FEN: `rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.10: O-O e3 b6 Bd3 dxc4 Bxc4 Ba6 Qe2 Bxc4 Qxc4
  - +0.15: c5 dxc5 Bxc5 Qc2 Nc6 e3 Bd6 Bxd6 Qxd6 cxd5
  - +0.20: b6 Qc2 Bb7 e3 O-O Rd1 h6 a3 Bd6 Bg3
  - +0.22: dxc4 e3 a6 Bxc4 b5 Be2 Nbd7 Ne5 Nxe5 Bxe5
  - +0.26: a6 e3 dxc4 Bxc4 b5 Be2 Nbd7 Ne5 Nxe5 Bxe5
- Fascia: 18618 partite; vince il Bianco 49.8%, patta 7.2%, vince il Nero 43.0%
- Mosse più giocate: O-O 55.2%, a6 17.4%, c6 14.9%, Nbd7 2.7%, b6 2.5%
- Fine della linea: copertura

## Posizione 152: 1. d4 Nf6 2. Nf3 d5 3. c4 e6 4. Nc3 Bb4 5. Bg5

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.10: h6 Bxf6 Qxf6 Qa4+ Nc6 e3 O-O Rc1 Rd8 cxd5
  - +0.20: dxc4 e4 c5 Bxc4 cxd4 Nxd4 Qa5 Bd2 Qc5 Bb5+
  - +0.27: Nbd7 e3 c5 cxd5 exd5 dxc5 Qa5 Rc1 Bxc3+ bxc3
  - +0.42: O-O e3 c5 cxd5 exd5 dxc5 Bxc3+ bxc3 Be6 Qd4
- Fascia: 23201 partite; vince il Bianco 53.0%, patta 6.5%, vince il Nero 40.5%
- Mosse più giocate: h6 31.8%, O-O 25.1%, Nbd7 12.5%, Bxc3+ 10.0%, c6 6.3%
- Fine della linea: copertura

## Posizione 153: 1. d4 Nf6 2. Nf3 d5 3. c4 c6 4. e3 Bg4 5. Nc3

- FEN: `rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.35: e6 h3 Bh5 g4 Bg6 Ne5 Nbd7 h4 dxc4 Nxg6
  - +0.39: Nbd7 cxd5 Nxd5 h3 Bh5 e4 Nxc3 bxc3 Qc7 Rb1
  - +0.41: g6 Bd2 Bg7 cxd5 cxd5 Qb3 O-O Qxb7 Nbd7 Be2
  - +0.46: a6 h3 Bxf3 Qxf3 e6 Bd2 Bb4 O-O-O Nbd7 Kb1
  - +0.51: Bxf3 Qxf3 e6 Bd3 Nbd7 O-O Be7 b3 O-O Bb2
- Fascia: 9597 partite; vince il Bianco 48.8%, patta 7.3%, vince il Nero 43.9%
- Mosse più giocate: e6 78.3%, Nbd7 10.3%, Bxf3 4.3%, Ne4 2.3%, dxc4 1.4%
- Avversario: **e6** (78.3%, 7512 partite, solida)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 78,3% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:f1e2]], che compare nel 28,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:7]], che attacca l'alfiere in g4 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"b8d7","distacco":"minimo","pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":78.27446076899031,"pos":"rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [6] {"level":4,"percent":28.876431297709924,"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [8] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"h2h3"}

## Posizione 154: 1. d4 Nf6 2. Nf3 d5 3. c4 c6 4. e3 e6 5. b3

- FEN: `rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/1P2PN2/P4PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.32: Nbd7 Bb2 Ne4 Nbd2 f5 Be2 Bd6 O-O O-O Qc1
  - +0.33: b6 Bd3 Bd6 Nc3 O-O O-O Bb7 Bb2 c5 cxd5
  - +0.34: Bd6 Bb2 b6 Nc3 Bb7 Bd3 O-O O-O c5 cxd5
  - +0.36: c5 Bb2 cxd4 Nxd4 Be7 Be2 dxc4 Bxc4 Qa5+ Nd2
- Fascia: 1055 partite; vince il Bianco 56.8%, patta 6.5%, vince il Nero 36.7%
- Mosse più giocate: Nbd7 24.4%, Bb4+ 21.3%, Bd6 21.2%, Be7 18.1%, Ne4 4.2%
- Fine della linea: copertura

## Posizione 155: 1. d4 Nf6 2. Nf3 e6 3. c4 d5 4. Nc3 Be7 5. Bf4

- FEN: `rnbqk2r/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.10: O-O e3 b6 Bd3 dxc4 Bxc4 Ba6 Qe2 Bxc4 Qxc4
  - +0.15: c5 dxc5 Bxc5 Qc2 Nc6 e3 Bd6 Bxd6 Qxd6 cxd5
  - +0.20: b6 Qc2 Bb7 e3 O-O Rd1 h6 a3 Bd6 Bg3
  - +0.22: dxc4 e3 a6 Bxc4 b5 Be2 Nbd7 Ne5 Nxe5 Bxe5
  - +0.26: a6 e3 dxc4 Bxc4 b5 Be2 Nbd7 Ne5 Nxe5 Bxe5
- Fascia: 18618 partite; vince il Bianco 49.8%, patta 7.2%, vince il Nero 43.0%
- Mosse più giocate: O-O 55.2%, a6 17.4%, c6 14.9%, Nbd7 2.7%, b6 2.5%
- Fine della linea: copertura

## Posizione 156: 1. d4 Nf6 2. Nf3 e6 3. c4 d5 4. Nc3 Bb4 5. Bg5

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.10: h6 Bxf6 Qxf6 Qa4+ Nc6 e3 O-O Rc1 Rd8 cxd5
  - +0.20: dxc4 e4 c5 Bxc4 cxd4 Nxd4 Qa5 Bd2 Qc5 Bb5+
  - +0.27: Nbd7 e3 c5 cxd5 exd5 dxc5 Qa5 Rc1 Bxc3+ bxc3
  - +0.42: O-O e3 c5 cxd5 exd5 dxc5 Bxc3+ bxc3 Be6 Qd4
- Fascia: 23201 partite; vince il Bianco 53.0%, patta 6.5%, vince il Nero 40.5%
- Mosse più giocate: h6 31.8%, O-O 25.1%, Nbd7 12.5%, Bxc3+ 10.0%, c6 6.3%
- Fine della linea: copertura

## Posizione 157: 1. d4 Nf6 2. Nf3 e6 3. c4 b6 4. a3 Bb7 5. Bf4

- FEN: `rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP1B2/P4N2/1P2PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: c5 Nc3 cxd4 Qxd4 Nc6 Qd3 Nh5 Bg5 Be7 Bxe7
  - +0.17: Be7 Nc3 O-O d5 Re8 e3 Nh5 d6 cxd6 Bxd6
  - +0.19: Bd6 Bg3 Bxg3 hxg3 O-O Nc3 c5 e3 d5 cxd5
- Fascia: 215 partite; vince il Bianco 55.8%, patta 5.6%, vince il Nero 38.6%
- Mosse più giocate: Be7 30.2%, d5 19.5%, c5 16.7%, d6 15.8%, Ne4 4.7%
- Fine della linea: copertura

## Posizione 158: 1. d4 Nf6 2. Nf3 d6 3. c4 g6 4. Nc3 Bg7 5. e4

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.45: O-O Be2 e5 O-O a5 Be3 Bg4 dxe5 Bxf3 exf6
  - +0.53: Bg4 Be2 Nbd7 Be3 e5 O-O O-O d5 a5 Kh1
  - +0.55: Na6 h3 O-O Bg5 c6 Rc1 e5 d5 Qb6 Rb1
  - +0.57: a5 Be3 O-O Be2 Ng4 Bg5 h6 Bh4 Nf6 h3
  - +0.68: Nbd7 Be2 O-O O-O e5 Be3 h6 d5 a5 Nd2
- Fascia: 100992 partite; vince il Bianco 48.2%, patta 6.3%, vince il Nero 45.6%
- Mosse più giocate: O-O 77.0%, Bg4 7.8%, Nbd7 6.9%, Nc6 2.4%, c6 2.2%
- Avversario: **O-O** (77.0%, 77766 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8g4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 77% delle partite [[f:5]]. Aspettati [[l:Q:f1e2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 48,5% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c8g4","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":77.00213878326996,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":48.50417970391818,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"}

## Posizione 159: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: Be7 Nf3 c5 a3 O-O Be3 Nc6 dxc5 Nxc5 Be2
  - +0.44: c5 Nf3 Nc6 Be3 a6 Ne2 Qb6 Qc1 cxd4 Nexd4
  - +0.46: a6 Nce2 c5 c3 Be7 Nf3 Nc6 Be3 O-O Qc2
- Fascia: 34441 partite; vince il Bianco 49.5%, patta 5.8%, vince il Nero 44.8%
- Mosse più giocate: c5 87.7%, a6 4.8%, Be7 2.0%, Bb4 1.4%, g6 1.3%
- Avversario: **c5** (87.7%, 30210 partite, solida)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:f8e7]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c7c5]] compare nell'87,7% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nell'82,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c1e3]] [[f:8]], che difende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":87.71522313521675,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [7] {"level":4,"percent":82.17968548594999,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 160: 1. d4 e6 2. e4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+

- FEN: `rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.55: gxf6 Nf3 Nc6 Bc4 Na5 Bd3 b6 Qe2 Bb7 Bf4
  - +0.68: Qxf6 Nf3 h6 Bd3 Bd6 Qe2 Bd7 O-O Nc6 c3
  - +5.30: Ke7 Ne4 Ke8 Nf3 c5 Nxc5 Bxc5 dxc5 Qxd1+ Kxd1
- Fascia: 12520 partite; vince il Bianco 58.9%, patta 6.4%, vince il Nero 34.7%
- Mosse più giocate: Qxf6 91.7%, gxf6 8.2%, Ke7 0.0%
- Fine della linea: copertura

## Posizione 161: 1. d4 e6 2. e4 d5 3. Nc3 Bb4 4. e5 c5 5. a3

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.35: Ba5 b4 cxd4 Nb5 Bc7 Nxc7+ Qxc7 f4 Bd7 Bb2
  - +0.45: Bxc3+ bxc3 Ne7 Qg4 Nf5 Bd3 h5 Qf4 Qh4 Qxh4
  - +0.94: cxd4 axb4 dxc3 Qg4 cxb2 Bxb2 Qe7 Bd3 f5 Qf4
- Fascia: 16448 partite; vince il Bianco 51.7%, patta 5.5%, vince il Nero 42.8%
- Mosse più giocate: Bxc3+ 60.1%, cxd4 26.0%, Ba5 13.0%, Qa5 0.9%, c4 0.0%
- Avversario: **Bxc3+** (60.1%, 9880 partite, solida)
  - Base (mossa): Il Nero prende in c3 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:b4a5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b4c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 60,1% delle partite [[f:6]]. Aspettati [[l:Q:b2c3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4c3"} [2] {"kind":"scacco","params":{"da":"c3","pezzo":"b"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4c3"} [3] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b4a5"} [5] {"a":"b4a5","b":"b4c3","distacco":"minimo","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":60.068093385214006,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b4c3"} [7] {"level":4,"percent":100,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 162: 1. d4 e5 2. dxe5 d6 3. Nf3 Nc6 4. Bg5 f6 5. exf6

- FEN: `r1bqkbnr/ppp3pp/2np1P2/6B1/8/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +1.30: Nxf6 e3 Be6 Nc3 Be7 Be2 O-O O-O Kh8 Qd2
  - +1.50: gxf6 Bf4 Bg7 Nc3 f5 g3 Bxc3+ bxc3 Nf6 Nd4
  - +2.04: Qd7 fxg7 Bxg7 c3 Nf6 g3 Qf7 Bg2 Bd7 Nbd2
  - +4.63: Nge7 fxe7 Bxe7 Qd5 Bxg5 Qxg5 Qxg5 Nxg5 O-O Nc3
  - +4.74: Nce7 fxe7 Bxe7 Bf4 g5 Bg3 g4 Nd4 Nf6 e3
- Fascia: 3449 partite; vince il Bianco 60.6%, patta 4.6%, vince il Nero 34.7%
- Mosse più giocate: Nxf6 74.0%, gxf6 25.9%, g6 0.1%, h6 0.1%
- Fine della linea: copertura

## Posizione 163: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Bf4

- FEN: `r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +1.25: Nxf3+ gxf3 Qb4 Qd2 d6 e4 c6 O-O-O Be6 a3
  - +1.28: d6 Qd4 Nxf3+ gxf3 Qf6 Qc4 c6 O-O-O Be6 Qa4
  - +1.60: f6 e4 d6 Qd2 c6 O-O-O Nh6 Bxh6 Nxf3 gxf3
  - +3.35: Ng6 Nd5 Nxf4 Nxe7 Bxe7 e4 d6 e5 a6 g3
  - +4.53: c6 Bxe5 d6 Bf4 Nf6 Qd4 d5 O-O-O Bg4 h3
- Fascia: 1364 partite; vince il Bianco 57.8%, patta 4.5%, vince il Nero 37.7%
- Mosse più giocate: Nxf3+ 87.6%, d6 7.5%, Ng6 1.5%, Nc4 1.0%, f6 0.9%
- Avversario: **Nxf3+** (87.6%, 1195 partite, solida)
  - Base (mossa): Il Nero prende in f3 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Lasciando e5, la mossa apre la strada alla donna in e7 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Il Nero prende in f3 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Lasciando e5, la mossa apre la strada alla donna in e7 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:e5f3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'88,1% delle partite [[f:7]]. Aspettati [[l:Q:g2f3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e5f3"} [2] {"kind":"scacco","params":{"da":"f3","pezzo":"n"},"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e5f3"} [3] {"kind":"apre","params":{"pezzi":"qe7"},"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"effetto","uci":"e5f3"} [4] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e5f3"} [6] {"a":"e5f3","b":"d7d6","distacco":"minimo","pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":88.05253042921204,"pos":"r1b1kbnr/ppppqppp/8/4n3/5B2/2N2N2/PPP1PPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5f3"} [8] {"level":3,"percent":100,"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g2f3"} [9] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g2f3"}

## Posizione 164: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7

- FEN: `rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.32: e3 O-O Bd3 h6 Bh4 c6 Qc2 Re8 Nge2 Nbd7
  - +0.24: Qc2 O-O e3 h6 Bh4 Re8 Nf3 c6 Bd3 Ne4
  - +0.18: Nf3 h6 Bxf6 Bxf6 e3 O-O Qb3 c6 Bd3 Nd7
  - +0.09: Rc1 Bf5 Bxf6 Bxf6 Qb3 c5 Qxd5 cxd4 Qxf5 dxc3
  - 0.00: h3 c5 e3 cxd4 exd4 h6 Bf4 Bf5 Bb5+ Nc6
- Fascia: 35326 partite; vince il Bianco 51.4%, patta 7.4%, vince il Nero 41.2%
- Mosse più giocate: e3 72.2%, Nf3 13.7%, Qc2 8.4%, Bxf6 2.9%, Qb3 1.1%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1c2]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 54,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e8g8]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1c2","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":54.886743073729804,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":3,"percent":43.31502582178867,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 165: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6

- FEN: `rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.20: e3 Bf5 Qf3 Bg6 Bxf6 Qxf6 Qxf6 gxf6 h4 h5
  - +0.14: Qc2 h6 Bh4 Be6 e3 Nbd7 Bd3 g5 Bg3 Nh5
  - +0.01: f3 Bb4 e3 O-O a3 Bxc3+ bxc3 h6 Bh4 Re8
  - 0.00: Qb3 h6 Bh4 Be7 e3 Qb6 Bd3 Na6 Nf3 Qxb3
  - -0.01: Bh4 Qb6 Qd2 Be7 e3 O-O Bd3 Ne4 Bxe4 Bxh4
- Fascia: 17827 partite; vince il Bianco 49.3%, patta 7.4%, vince il Nero 43.3%
- Mosse più giocate: e3 65.7%, Qc2 13.7%, Nf3 13.5%, e4 3.0%, a3 1.1%
- La tua mossa: **Qc2** (regola: identita)
  - Base (mossa): Da c2 la donna controlla la casa e4 al centro [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da c2 la donna controlla la casa e4 al centro [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Reshevsky Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:e2e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d1c2]] si gioca nel 13,7% dei casi [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 51,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:b8d7]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [3] {"openingId":"ed9f69bee2","pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [6] {"a":"e2e3","b":"d1c2","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":13.703932237617098,"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"frequenza","uci":"d1c2"} [8] {"level":4,"percent":51.4527027027027,"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","type":"migliore","uci":"b8d7"} [10] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 166: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Bb4

- FEN: `rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.30: e3 h6 Bh4 g5 Bg3 h5 Qb3 Bxc3+ bxc3 h4
  - +0.21: Qb3 c5 dxc5 Nc6 O-O-O Qa5 Bxf6 gxf6 Nxd5 Qxc5+
  - +0.08: a3 Bxc3+ bxc3 c5 dxc5 O-O e3 h6 Bh4 Re8
- Fascia: 6375 partite; vince il Bianco 53.9%, patta 5.7%, vince il Nero 40.4%
- Mosse più giocate: e3 54.4%, Nf3 12.3%, a3 8.3%, Qc2 7.1%, Qb3 6.4%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d1b3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 54,4% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 35,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:h7h6]] [[f:7]], che attacca l'alfiere in g5 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1b3","distacco":"minimo","pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":54.4156862745098,"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":4,"percent":35.83981561509651,"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"h7h6"} [8] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 167: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Nbd7

- FEN: `r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.25: e3 Be7 Bd3 O-O Nf3 c6 O-O Ne8 Bxe7 Qxe7
  - +0.22: Qc2 Be7 e3 O-O Bd3 h6 Bh4 Re8 Nf3 c6
  - +0.14: Nf3 Bb4 Nd2 c6 e3 O-O Bd3 Re8 O-O Nf8
  - +0.12: a3 Be7 e3 O-O Nf3 c6 Bd3 Ne4 Bf4 Ndf6
  - +0.10: Rc1 Be7 e3 O-O Bd3 c6 Qc2 Re8 h3 Nf8
- Fascia: 7229 partite; vince il Bianco 45.7%, patta 6.9%, vince il Nero 47.3%
- Mosse più giocate: e3 61.9%, Nxd5 19.1%, Nf3 9.7%, Qc2 3.2%, a3 2.4%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 e alla donna in d1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1c2]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e2e3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 61,9% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c7c6]]: la trovi nel 58% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f8e7]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"d1c2","distacco":"minimo","pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":61.86194494397566,"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":4,"percent":58.01289175372305,"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 168: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5 5. e4 Nxc3

- FEN: `rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.17: bxc3 c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2 O-O
  - -2.38: Qc2 Nxa2 Rxa2 Nc6 Bb5 Bd7 Bxc6 Bxc6 Nf3 Bb4+
  - -3.11: Qd3 Na4 Nf3 Bb4+ Bd2 Bxd2+ Qxd2 Bd7 Bd3 Nb6
- Fascia: 10545 partite; vince il Bianco 53.2%, patta 6.8%, vince il Nero 40.0%
- Mosse più giocate: bxc3 99.9%, b3 0.1%, Qc2 0.0%
- La tua mossa: **bxc3** (regola: migliore)
  - Base (mossa): Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Lasciando b2, la mossa dà più spazio all'alfiere in c1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in c3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Lasciando b2, la mossa dà più spazio all'alfiere in c1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d1c2]], che resta più indietro [[f:5]][[f:6]]. [[l:P:b2c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 100% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 36,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"} [6] {"a":"b2c3","b":"d1c2","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":99.96216062813357,"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"level":3,"percent":36.40013966480447,"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 169: 1. d4 d5 2. c4 e6 3. Nc3 Bb4 4. e3 Nf6 5. a3 Bxc3+

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.10: bxc3 c5 cxd5 exd5 Bd3 b6 Ne2 O-O O-O Ba6
  - -2.65: Ke2 Ba5 b4 Bxb4 Qa4+ Bd7 Qxb4 c5 Qb2 dxc4
  - -4.04: Bd2 Bxd2+ Qxd2 Nbd7 O-O-O Qe7 Nf3 c5 g4 O-O
  - -6.78: Qd2 Bxd2+ Bxd2 Ne4 Nf3 b6 Bd3 Bb7 O-O O-O
- Fascia: 2218 partite; vince il Bianco 50.8%, patta 5.9%, vince il Nero 43.4%
- Mosse più giocate: bxc3 100.0%
- La tua mossa: **bxc3** (regola: migliore)
  - Base (mossa): Con la presa dell'alfiere in c3 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con la presa dell'alfiere in c3 il materiale dei due colori torna uguale [[f:1]]. Il pezzo preso era quello che dava scacco al re [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e1e2]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:b2c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 100% delle partite [[f:6]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 52% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"para-scacco","params":{"a":"c3","modo":"prende","pezzo":"p"},"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1P1P3/5PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"} [5] {"a":"b2c3","b":"e1e2","distacco":"sensibile","pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":100,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1b1P3/1P3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [7] {"level":4,"percent":52.020021451555245,"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1P1P3/5PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1P1P3/5PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 170: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 e6 5. Bg5 Be7

- FEN: `rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.25: e3 Nbd7 cxd5 exd5 Bd3 Nf8 Qc2 Ne6 Bh4 g6
  - +0.12: cxd5 exd5 e3 Bf5 Nh4 Bd7 Bd3 Ne4 Bxe7 Qxe7
  - 0.00: Qb3 dxc4 Qxc4 O-O e4 b5 Qd3 Ba6 e5 b4
- Fascia: 39877 partite; vince il Bianco 51.3%, patta 7.2%, vince il Nero 41.5%
- Mosse più giocate: e3 85.5%, cxd5 4.9%, Bxf6 3.4%, c5 1.3%, Qc2 1.2%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c4d5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nell'85,5% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 39,1% delle partite [[f:6]]. L'analisi risponde con [[l:Q:h7h6]] [[f:7]], che attacca l'alfiere in g5 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c4d5","distacco":"minimo","pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":85.5430448629536,"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":4,"percent":39.14922813036021,"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"migliore","uci":"h7h6"} [8] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 171: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5 5. Qb3 Qb6

- FEN: `rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.43: c5 Qc7 Bf4 Qc8 Nh4 Be6 h3 Nbd7 Qc2 b6
  - +0.29: cxd5 Qxb3 axb3 Nxd5 e4 Nxc3 exf5 Ne4 Bd3 Nf6
  - +0.14: h3 dxc4 Qxc4 h6 g3 Nbd7 Bg2 e6 Nd2 a5
  - 0.00: Qxb6 axb6 cxd5 Nxd5 Nxd5 cxd5 Bf4 f6 e3 Nc6
  - 0.00: h4 Na6 e3 Qxb3 axb3 Nb4 Ra4 a5 Be2 Nd7
- Fascia: 3105 partite; vince il Bianco 53.3%, patta 8.4%, vince il Nero 38.3%
- Mosse più giocate: c5 43.9%, Qxb6 23.9%, cxd5 19.3%, e3 3.9%, Bf4 3.8%
- La tua mossa: **c5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in c5 mette sotto tiro la donna in b6, che vale più del pedone [[f:1]]. Lasciando c4, la mossa dà più spazio alla donna in b3 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con questa mossa il pedone in c5 mette sotto tiro la donna in b6, che vale più del pedone [[f:1]]. Lasciando c4, la mossa dà più spazio alla donna in b3 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c4d5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c4c5]] compare nel 43,9% delle partite [[f:6]]. Aspettati [[l:Q:b6b3]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 79,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b6","con":"p","da":"c5","perche":"vale-di-piu","pezzo":"q"},"pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c4c5"} [2] {"kind":"apre","params":{"pezzi":"qb3"},"pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c4c5"} [3] {"pos":"rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"c4c5"} [5] {"a":"c4c5","b":"c4d5","distacco":"minimo","pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":43.86473429951691,"pos":"rn2kb1r/pp2pppp/1qp2n2/3p1b2/2PP4/1QN2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c4c5"} [7] {"level":4,"percent":79.27994121969141,"pos":"rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b3"} [8] {"pos":"rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"b6b3"}

## Posizione 172: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 dxc4 5. a4 Bf5

- FEN: `rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: Ne5 Nbd7 Nxc4 Nb6 Ne5 a5 f3 Nfd7 Nxd7 Bxd7
  - +0.21: e3 e6 Bxc4 Bb4 O-O O-O Qe2 Bg6 Ne5 Nbd7
  - +0.10: Nh4 e6 Nxf5 exf5 e3 Bb4 Bxc4 O-O h3 Nbd7
- Fascia: 6132 partite; vince il Bianco 47.8%, patta 8.7%, vince il Nero 43.5%
- Mosse più giocate: e3 59.2%, Ne5 17.4%, Bg5 11.5%, Bf4 6.4%, Nh4 2.5%
- La tua mossa: **Ne5** (regola: migliore)
  - Base (mossa): Il cavallo in e5 attacca il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Czech Variation, Krause Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in e5 attacca il pedone in c4, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Slav Defense: Czech Variation, Krause Attack» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f3e5]] compare nel 17,4% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 48,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:b8d7]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"openingId":"aaaf4084a7","pos":"rn1qkb1r/pp2pppp/2p2n2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"rn1qkb1r/pp2pppp/2p2n2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"e2e3","distacco":"minimo","pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":17.416829745596868,"pos":"rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [8] {"level":4,"percent":48.74184529356943,"pos":"rn1qkb1r/pp2pppp/2p2n2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rn1qkb1r/pp2pppp/2p2n2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8d7"} [10] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1qkb1r/pp2pppp/2p2n2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 173: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.18: Be2 Bf5 O-O Ne4 Nxe4 Bxe4 d5 Bf5 Nd4 Bd7
  - +0.13: e4 e5 d5 a5 Bd3 Na6 Bc2 Nd7 h3 f5
  - +0.12: h3 e5 Be2 Na6 O-O c6 dxe5 dxe5 a3 e4
  - +0.11: Bd3 Re8 Be2 Bf5 Nd2 Bc8 b4 e5 dxe5 dxe5
- Fascia: 17440 partite; vince il Bianco 43.2%, patta 7.0%, vince il Nero 49.8%
- Mosse più giocate: Be2 39.2%, Bd3 37.3%, h3 6.7%, b3 3.4%, g3 3.2%
- La tua mossa: **Be2** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Semi-Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e3e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:f1e2]] si vede nel 32,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:b8d7]], che compare nel 28,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"openingId":"db6e398566","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"nome"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"e3e4","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":32.429795833042995,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"frequenza","uci":"f1e2"} [8] {"level":3,"percent":28.388770499397758,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"}

## Posizione 174: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d5

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: cxd5 Nxd5 Bc4 Nb6 Bb3 c5 O-O Bg4 dxc5 N6d7
  - 0.00: Qb3 e6 Be2 b6 O-O dxc4 Qxc4 Ba6 Qa4 Bxe2
  - 0.00: Bd2 e6 h3 c5 cxd5 cxd4 Nxd4 exd5 Be2 Nc6
  - 0.00: Be2 c5 dxc5 dxc4 O-O Qa5 Qd4 Be6 Ng5 Nc6
  - -0.03: h3 c5 Be2 cxd4 exd4 Nc6 O-O dxc4 Bxc4 Na5
- Fascia: 13066 partite; vince il Bianco 42.6%, patta 8.5%, vince il Nero 49.0%
- Mosse più giocate: Be2 26.4%, cxd5 20.4%, Bd3 20.1%, b3 7.0%, h3 6.3%
- La tua mossa: **cxd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa c4 si libera e si allunga la linea davanti all'alfiere in f1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa c4 si libera e si allunga la linea davanti all'alfiere in f1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1b3]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c4d5]] compare nel 20,4% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:f6d5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 99,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"c4d5"} [2] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"c4d5"} [3] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"c4d5"} [5] {"a":"c4d5","b":"d1b3","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":20.43471605694168,"pos":"rnbq1rk1/ppp1ppbp/5np1/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"frequenza","uci":"c4d5"} [7] {"level":4,"percent":99.66555183946488,"pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"f6d5"}

## Posizione 175: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6 5. Nc3 O-O

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.18: Be2 Bf5 O-O Ne4 Nxe4 Bxe4 d5 Bf5 Nd4 Bd7
  - +0.13: e4 e5 d5 a5 Bd3 Na6 Bc2 Nd7 h3 f5
  - +0.12: h3 e5 Be2 Na6 O-O c6 dxe5 dxe5 a3 e4
  - +0.11: Bd3 Re8 Be2 Bf5 Nd2 Bc8 b4 e5 dxe5 dxe5
- Fascia: 17440 partite; vince il Bianco 43.2%, patta 7.0%, vince il Nero 49.8%
- Mosse più giocate: Be2 39.2%, Bd3 37.3%, h3 6.7%, b3 3.4%, g3 3.2%
- La tua mossa: **Be2** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Semi-Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e3e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:f1e2]] si vede nel 32,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:b8d7]], che compare nel 28,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"openingId":"db6e398566","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"nome"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"e3e4","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":32.429795833042995,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"frequenza","uci":"f1e2"} [8] {"level":3,"percent":28.388770499397758,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"}

## Posizione 176: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d5 5. cxd5 Nxd5

- FEN: `rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.56: e4 Nb6 a4 a5 Bb5+ c6 Be2 O-O h3 Na6
  - +0.34: h3 c5 e4 Nc7 d5 f5 Nc3 fxe4 Ng5 Bxc3+
  - +0.31: Be2 c5 e4 Nb6 d5 f5 Bb5+ Bd7 Ng5 O-O
  - +0.26: Bb5+ c6 Be2 c5 e4 Nb6 d5 f5 Bb5+ Bd7
  - +0.12: Bc4 Nb6 Bb3 O-O O-O c5 Nc3 Bg4 dxc5 N6d7
- Fascia: 682 partite; vince il Bianco 50.1%, patta 8.7%, vince il Nero 41.2%
- Mosse più giocate: Nc3 34.6%, e4 22.6%, Bc4 19.6%, Be2 9.1%, a3 5.9%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in e4 attacca il cavallo in d5, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Ora l'alfiere in c8 non ha più libera la casa f5, controllata dal pedone in e4 [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:h2h3]], resta poco indietro [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:e3e4]] si vede nel 22,6% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d5b6]], compare nel 65,8% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e3e4"} [2] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e3e4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e3e4"} [4] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e3e4"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e3e4"} [7] {"a":"e3e4","b":"h2h3","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":22.58064516129032,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3P4/4PN2/PP3PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"e3e4"} [9] {"level":4,"percent":65.80645161290323,"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5b6"} [10] {"pos":"rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d5b6"}

## Posizione 177: 1. d4 Nf6 2. Nf3 d5 3. c4 c6 4. e3 Bg4 5. Nc3 e6

- FEN: `rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.27: h3 Bxf3 Qxf3 Bb4 Bd3 O-O O-O Nbd7 Qe2 Re8
  - +0.16: Bd2 Nbd7 Qb3 Qb6 Nh4 Be7 h3 Bh5 g4 Bg6
  - +0.12: cxd5 exd5 Bd3 Bh5 Qb3 Qb6 Qxb6 axb6 Nh4 b5
- Fascia: 8384 partite; vince il Bianco 48.0%, patta 7.2%, vince il Nero 44.8%
- Mosse più giocate: Be2 28.9%, h3 24.2%, cxd5 14.9%, Bd3 9.1%, a3 8.2%
- La tua mossa: **h3** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c1d2]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h2h3]] si gioca nel 24,2% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g4h5]], compare nel 73% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"h2h3"} [2] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN1P/PP3PP1/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"c1d2","distacco":"minimo","pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":24.188931297709924,"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN2/PP3PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [6] {"level":4,"percent":72.97830374753451,"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN1P/PP3PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4h5"} [7] {"pos":"rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN1P/PP3PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"g4h5"}

## Posizione 178: 1. d4 Nf6 2. Nf3 d6 3. c4 g6 4. Nc3 Bg7 5. e4 O-O

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.45: Be2 Na6 O-O e5 Bg5 h6 Be3 Ng4 Bc1 exd4
  - +0.33: Bd3 a5 h3 e5 Be3 Nh5 O-O Nc6 Bg5 Bf6
  - +0.30: Rb1 e5 d5 Nh5 g3 f5 exf5 Bxf5 Ng5 Na6
  - +0.29: h3 e5 d5 Nh5 g3 f5 Be2 fxe4 Nxe4 Nf6
  - +0.26: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 e5 Be2 Nc6
- Fascia: 107065 partite; vince il Bianco 47.2%, patta 6.2%, vince il Nero 46.5%
- Mosse più giocate: Be2 48.5%, Bd3 19.3%, h3 16.6%, Be3 5.5%, Bg5 5.1%
- La tua mossa: **Be2** (regola: migliore)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Orthodox Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1d3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1e2]] compare nel 48,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e7e5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 32,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"openingId":"58f343bc64","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","type":"nome"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"f1d3","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":48.50417970391818,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [8] {"level":4,"percent":32.38394451311633,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"e7e5"}

## Posizione 179: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5

- FEN: `rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.27: Be3 cxd4 Qxd4 Bc5 Qd2 Nc6 Bxc5 Nxc5 Nf3 Bd7
  - +0.26: Nf3 Nc6 Be3 a6 Ne2 Be7 h4 cxd4 Nexd4 Nc5
  - 0.00: Nce2 Be7 Nf3 O-O c3 Nc6 Be3 f6 g3 Qb6
- Fascia: 31032 partite; vince il Bianco 48.7%, patta 5.9%, vince il Nero 45.4%
- Mosse più giocate: Nf3 82.2%, Be3 10.9%, Nce2 3.2%, dxc5 1.8%, Bb5 0.9%
- La tua mossa: **Be3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3: da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3: da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1e3]] si gioca nel 10,9% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 57,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c5d4]] [[f:9]], che prende il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [4] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":10.882315029646817,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":57.165395740205106,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"migliore","uci":"c5d4"} [10] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"c5d4"}

## Posizione 180: 1. d4 e6 2. e4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.45: bxc3 Ne7 Qg4 cxd4 Bd3 Qc7 Ne2 dxc3 Qxg7 Rg8
  - -4.36: Bd2 Bxd2+ Qxd2 Nc6 Nf3 Bd7 b4 cxd4 b5 Na5
  - -5.40: Ke2 Bxd4 Nf3 Nc6 Nxd4 Nxd4+ Ke1 Qh4 Be3 Qe4
  - -6.73: Qd2 Bxd2+ Bxd2 Nc6 O-O-O cxd4 Nf3 Qc7 Re1 Bd7
- Fascia: 9879 partite; vince il Bianco 51.2%, patta 5.8%, vince il Nero 43.0%
- Mosse più giocate: bxc3 100.0%
- La tua mossa: **bxc3** (regola: migliore)
  - Base (mossa): Il Bianco prende in c3 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il Bianco prende in c3 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la preferisce alla mossa [[l:P:c1d2]], che resta più indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b2c3]] compare nel 100% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8e7]], compare nel 34,3% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"para-scacco","params":{"a":"c3","modo":"prende","pezzo":"p"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"openingId":"05e24d4549","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"} [7] {"a":"b2c3","b":"c1d2","distacco":"sensibile","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":100,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [9] {"level":4,"percent":34.25602078545019,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8e7"} [10] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"}

## Posizione 181: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Bf4 Nxf3+

- FEN: `r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +1.31: gxf3 Qb4 Qd2 d6 e4 c6 O-O-O Be6 Bxd6 Qxd6
- Fascia: 1195 partite; vince il Bianco 57.0%, patta 4.5%, vince il Nero 38.5%
- Mosse più giocate: gxf3 100.0%
- La tua mossa: **gxf3** (regola: migliore)
  - Base (mossa): Il Bianco prende in f3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il Bianco prende in f3 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:4]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]]. È anche la mossa migliore in questa posizione [[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:g2f3]] compare nel 100% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 31,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7b4]] [[f:9]], che attacca insieme l'alfiere in f4, che nessun pezzo protegge, e il pedone in b2, che nessun pezzo protegge [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f3","pezzo":"p"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [3] {"kind":"para-scacco","params":{"a":"f3","modo":"prende","pezzo":"p"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [4] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"effetto","uci":"g2f3"} [5] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","type":"migliore","uci":"g2f3"} [7] {"level":3,"percent":100,"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2n2/PPP1PPPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"g2f3"} [8] {"level":3,"percent":31.609613983976693,"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","type":"migliore","uci":"e7b4"} [10] {"kind":"doppio-attacco","params":{"casa1":"f4","casa2":"b2","chi":"","chiPezzo":"","con":"q","da":"b4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"p","scacco":"no"},"pos":"r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -","type":"effetto","uci":"e7b4"}

## Posizione 182: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3

- FEN: `rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: O-O Bd3 h6 Bh4 Re8 Nge2 a5 h3 c6 Rc1
  - +0.32: h6 Bh4 O-O Bd3 c6 Nge2 Nbd7 O-O Ne4 Bxe7
  - +0.35: c6 Bd3 Nbd7 Nf3 O-O h3 Ne4 Bf4 Ndf6 Qc2
  - +0.37: Nbd7 Nf3 c6 Bd3 O-O h3 Ne4 Bf4 Ndf6 Ne5
  - +0.38: Bg4 Qc2 O-O h3 Be6 Nf3 h6 Bh4 Ne8 Bg3
- Fascia: 25529 partite; vince il Bianco 52.2%, patta 7.5%, vince il Nero 40.2%
- Mosse più giocate: O-O 49.6%, c6 22.4%, h6 12.4%, Bf5 4.5%, Nbd7 2.6%
- Avversario: **O-O** (49.6%, 12652 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 49,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1d3]], compare nell'80% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":49.559324689568726,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":79.99257057949481,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"migliore","uci":"f1d3"}
- Avversario: **c6** (22.4%, 5712 partite, solida)
  - Base (mossa): La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Positional Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:1]]. Il pedone in c6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Positional Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:e8g8]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c7c6]] si vede nel 22,4% delle partite [[f:7]]. Aspettati [[l:Q:f1d3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 77,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"openingId":"d5092e6b7f","pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e8g8"} [6] {"a":"e8g8","b":"c7c6","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":22.37455442829723,"pos":"rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c7c6"} [8] {"level":4,"percent":77.32445184568415,"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 183: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 6. Qc2

- FEN: `rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.18: Nbd7 e3 Be7 h3 g6 Nf3 Nh5 Bxe7 Qxe7 Be2
  - +0.19: h6 Bh4 g6 e3 Bf5 Bd3 Bxd3 Qxd3 Nbd7 Nge2
  - +0.22: Be7 e3 Nbd7 Bd3 Nh5 Bxe7 Qxe7 Nge2 g6 O-O-O
- Fascia: 2960 partite; vince il Bianco 54.0%, patta 6.7%, vince il Nero 39.3%
- Mosse più giocate: Be7 51.5%, Bd6 13.7%, h6 13.5%, Nbd7 7.7%, Bb4 3.7%
- Avversario: **Be7** (51.5%, 1523 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:b8d7]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,5% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e2e3]], compare nel 91,8% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","type":"migliore","uci":"b8d7"} [5] {"a":"b8d7","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":51.4527027027027,"pos":"rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":91.83074989526602,"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 184: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Bb4 6. e3

- FEN: `rnbqk2r/ppp2ppp/5n2/3p2B1/1b1P4/2N1P3/PP3PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: h6 Bh4 g5 Bg3 Ne4 Ne2 h5 h4 Bg4 Qb3
  - +0.32: O-O Bd3 Nbd7 Ne2 h6 Bh4 c6 O-O Re8 Qc2
  - +0.36: Nbd7 Bd3 O-O Ne2 h6 Bh4 c6 O-O Re8 Qc2
  - +0.39: c6 Bd3 h6 Bh4 Be7 Nge2 O-O O-O Nbd7 a4
  - +0.41: Be7 Nf3 c6 Bd3 Be6 Qb3 Qb6 Qc2 h6 Bf4
- Fascia: 3471 partite; vince il Bianco 57.2%, patta 5.7%, vince il Nero 37.1%
- Mosse più giocate: O-O 35.8%, h6 22.9%, c6 12.0%, Bf5 5.5%, Nc6 5.3%
- Fine della linea: copertura

## Posizione 185: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Nbd7 6. e3

- FEN: `r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.31: Be7 Bd3 c6 Nf3 Nf8 Ne5 N6d7 Bxe7 Qxe7 Nxd7
  - +0.31: c6 Bd3 Be7 Nf3 Nf8 O-O Bg4 h3 Bh5 Bxf6
  - +0.34: h6 Bf4 Bb4 Bd3 O-O Ne2 c6 a3 Be7 h3
  - +0.39: Bb4 Bd3 O-O Ne2 Re8 O-O c6 h3 Nf8 Qc2
  - +0.44: Nb6 Bd3 Be7 Nge2 c6 O-O O-O Qc2 h6 Bf4
- Fascia: 4499 partite; vince il Bianco 52.5%, patta 7.5%, vince il Nero 40.0%
- Mosse più giocate: c6 58.0%, Be7 30.8%, Bb4 6.6%, h6 2.2%, c5 0.9%
- Fine della linea: copertura

## Posizione 186: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3

- FEN: `rnbqkb1r/ppp2ppp/4p3/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.14: c5 Nf3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2 O-O Bc4
  - +0.40: Nd7 Rb1 c5 Bd3 Be7 Nf3 cxd4 cxd4 b6 Qe2
  - +0.57: a6 Bd3 c5 Nf3 Be7 d5 O-O O-O b5 c4
  - +0.70: Be7 Qg4 g6 Bc4 c5 Nf3 cxd4 cxd4 Qc7 Bd2
- Fascia: 10804 partite; vince il Bianco 53.0%, patta 6.8%, vince il Nero 40.3%
- Mosse più giocate: c5 35.0%, Be7 34.2%, Nc6 9.5%, b6 5.3%, g6 4.5%
- Fine della linea: copertura

## Posizione 187: 1. d4 d5 2. c4 e6 3. Nc3 Bb4 4. e3 Nf6 5. a3 Bxc3+ 6. bxc3

- FEN: `rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/P1P1P3/5PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.25: O-O cxd5 exd5 Bd3 c5 Ne2 Bg4 Rb1 Qd7 f3
  - +0.26: c5 cxd5 exd5 Bd3 O-O Ne2 Re8 O-O Nc6 Rb1
  - +0.28: c6 a4 O-O Nf3 b6 Ba3 Re8 cxd5 cxd5 Bb5
- Fascia: 2797 partite; vince il Bianco 50.6%, patta 6.1%, vince il Nero 43.3%
- Mosse più giocate: O-O 52.0%, Ne4 12.6%, c6 10.3%, c5 5.8%, Nc6 5.3%
- Fine della linea: copertura

## Posizione 188: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 e6 5. Bg5 Be7 6. e3

- FEN: `rnbqk2r/pp2bppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.15: h6 Bf4 Nbd7 cxd5 Nxd5 Nxd5 exd5 Bd3 Qa5+ Nd2
  - +0.16: O-O cxd5 Nxd5 Bxe7 Qxe7 Bd3 Nxc3 bxc3 Nd7 O-O
  - +0.18: Nbd7 Bd3 O-O O-O h6 Bh4 dxc4 Bxc4 b6 Qb3
  - +0.25: Ne4 Bxe7 Qxe7 Bd3 Nxc3 bxc3 O-O O-O b6 e4
  - +0.35: a6 cxd5 exd5 Bd3 O-O O-O Nbd7 h3 Re8 Re1
- Fascia: 43725 partite; vince il Bianco 51.8%, patta 7.4%, vince il Nero 40.8%
- Mosse più giocate: O-O 39.1%, Nbd7 30.6%, h6 17.3%, Ne4 2.7%, a6 2.5%
- Fine della linea: copertura

## Posizione 189: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5 5. Qb3 Qb6 6. c5

- FEN: `rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.56: Qxb3 axb3 g6 e3 Ne4 b4 Bg7 Nh4 Be6 Bd3
  - +0.63: Qc7 Bf4 Qc8 Nh4 Be6 h3 Nbd7 Qa3 h6 Nf3
  - +4.00: Qd8 Qxb7 Nbd7 Qxc6 g6 Nxd5 Nxd5 Qxd5 Be6 Qg5
  - +5.83: Bc2 Qxc2 Qc7 e4 Nxe4 Nxe4 dxe4 Qxe4 Nd7 Bc4
  - +6.30: Qa5 Qxb7 g5 Qxa8 Qc7 Bxg5 Bg7 e3 Nh5 Ba6
- Fascia: 1361 partite; vince il Bianco 58.3%, patta 8.6%, vince il Nero 33.1%
- Mosse più giocate: Qxb3 79.3%, Qc7 20.4%, Qd8 0.1%, a6 0.1%, Qa6 0.1%
- Avversario: **Qxb3** (79.3%, 1079 partite, solida)
  - Base (mossa): Il Nero prende in b3 una donna con una sua donna, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in b3 una donna con una sua donna, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b6c7]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b6b3]] compare nel 79,3% delle partite [[f:5]]. Aspettati [[l:Q:a2b3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 99,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b3","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"b6b3"} [2] {"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"b6b3"} [4] {"a":"b6b3","b":"b6c7","distacco":"minimo","pos":"rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":79.27994121969141,"pos":"rn2kb1r/pp2pppp/1qp2n2/2Pp1b2/3P4/1QN2N2/PP2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b3"} [6] {"level":4,"percent":99.81464318813717,"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"a2b3"} [7] {"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"a2b3"}

## Posizione 190: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 dxc4 5. a4 Bf5 6. Ne5

- FEN: `rn1qkb1r/pp2pppp/2p2n2/4Nb2/P1pP4/2N5/1P2PPPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.23: Nbd7 Nxc4 Nb6 Ne5 a5 e3 Nbd7 Nc4 Bg6 Be2
  - +0.27: Qc7 g3 Nbd7 Nxc4 e5 dxe5 Nxe5 Bf4 Nfd7 Bg2
  - +0.28: e6 f3 Bb4 e4 Bxe4 fxe4 Nxe4 Bd2 Qxd4 Nxe4
- Fascia: 1073 partite; vince il Bianco 53.7%, patta 7.5%, vince il Nero 38.9%
- Mosse più giocate: e6 48.7%, Nbd7 44.4%, Na6 2.4%, Qc7 1.5%, Nd5 0.9%
- Fine della linea: copertura

## Posizione 191: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.14: Bf5 Nd2 Bd7 e4 a5 Nf3 e5 Be3 Ng4 Bg5
  - +0.14: e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5 Ne4 Nxe4 Bxe5 Nc3
  - +0.21: e6 O-O c5 Re1 Nc6 h3 Re8 a3 Rb8 d5
- Fascia: 7677 partite; vince il Bianco 46.0%, patta 7.6%, vince il Nero 46.4%
- Mosse più giocate: Nbd7 36.8%, Nc6 16.2%, c5 13.1%, Bg4 8.3%, c6 6.4%
- Avversario: **Nbd7** (36.8%, 2825 partite, solida)
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c8f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:b8d7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 79,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e3e4]] [[f:8]], che occupa la casa e4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"c8f5"} [5] {"a":"c8f5","b":"b8d7","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":36.79822847466458,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"level":4,"percent":79.09203211859173,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e3e4"} [9] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"}
- Avversario: **Nc6** (16.2%, 1242 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Semi-Classical Variation, Hollywood Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Semi-Classical Variation, Hollywood Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c8f5]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b8c6]] si vede nel 16,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 74,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8c6"} [3] {"openingId":"42552e0894","pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"nome"} [4] {"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"b8c6","distacco":"piccolo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":16.178194607268466,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"frequenza","uci":"b8c6"} [8] {"level":4,"percent":74.2756183745583,"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"}

## Posizione 192: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d5 6. cxd5

- FEN: `rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.21: Nxd5 Bc4 Nxc3 bxc3 c5 O-O Qc7 Qe2 Nc6 Ba3
  - +0.96: c5 dxc6
  - +0.97: Bf5 Qb3 c5 dxc6 Nxc6 Be2 Rb8 O-O b5 Bd2
- Fascia: 2691 partite; vince il Bianco 42.8%, patta 9.2%, vince il Nero 48.0%
- Mosse più giocate: Nxd5 99.7%, Bg4 0.1%, c6 0.1%, Be6 0.0%, e6 0.0%
- Avversario: **Nxd5** (99.7%, 2682 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d5 e il conto del materiale torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada all'alfiere in g7 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c7c5]], che resta più indietro [[f:4]][[f:5]]. [[l:P:f6d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1c4]], compare nel 45,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"bg7"},"pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"f6d5"} [3] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"c7c5","distacco":"sensibile","pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":99.66555183946488,"pos":"rnbq1rk1/ppp1ppbp/5np1/3P4/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":4,"percent":45.627376425855516,"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1c4"}

## Posizione 193: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6 5. Nc3 O-O 6. Be2

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.14: Bf5 Nd2 Bd7 e4 a5 Nf3 e5 Be3 Ng4 Bg5
  - +0.14: e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5 Ne4 Nxe4 Bxe5 Nc3
  - +0.21: e6 O-O c5 Re1 Nc6 h3 Re8 a3 Rb8 d5
- Fascia: 7677 partite; vince il Bianco 46.0%, patta 7.6%, vince il Nero 46.4%
- Mosse più giocate: Nbd7 36.8%, Nc6 16.2%, c5 13.1%, Bg4 8.3%, c6 6.4%
- Avversario: **Nbd7** (36.8%, 2825 partite, solida)
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c8f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:b8d7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 79,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e3e4]] [[f:8]], che occupa la casa e4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"c8f5"} [5] {"a":"c8f5","b":"b8d7","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":36.79822847466458,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"level":4,"percent":79.09203211859173,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e3e4"} [9] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"}

## Posizione 194: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d5 5. cxd5 Nxd5 6. e4

- FEN: `rnbqk2r/ppp1ppbp/6p1/3n4/3PP3/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.52: Nb6 a4 a5 Bb5+ c6 Be2 Na6 O-O O-O h3
  - +0.60: Nf6 Nc3 O-O Be2 c5 d5 e6 Bg5 h6 Be3
  - +3.10: Nb4 Qa4+ N8c6 a3 Bd7 axb4 Nxd4 b5 Nxf3+ gxf3
  - +3.75: O-O exd5 Qxd5 Be2 Nc6 Nc3 Qa5 O-O Rd8 d5
  - +3.75: Be6 exd5 Bxd5 Nc3 O-O Nxd5 Qxd5 Be3 Nc6 Qa4
- Fascia: 155 partite; vince il Bianco 66.5%, patta 3.2%, vince il Nero 30.3%
- Mosse più giocate: Nb6 65.8%, Nf6 32.3%, Nb4 1.9%
- Fine della linea: copertura

## Posizione 195: 1. d4 Nf6 2. Nf3 d5 3. c4 c6 4. e3 Bg4 5. Nc3 e6 6. h3

- FEN: `rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/2N1PN1P/PP3PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.23: Bh5 g4 Bg6 Ne5 Nbd7 h4 dxc4 Nxg6 hxg6 g5
  - +0.25: Bf5 g4 Bg6 Ne5 Nbd7 h4 dxc4 Nxg6 hxg6 g5
  - +0.27: Bxf3 Qxf3 Bb4 Bd3 O-O O-O Re8 Qd1 Bf8 Qc2
  - +4.56: Nbd7 hxg4 Nxg4 Be2 Ndf6 cxd5 exd5 Ne5 Nxe5 dxe5
  - +4.59: Be7 hxg4 Nxg4 Bd3 Nd7 cxd5 cxd5 e4 dxe4 Nxe4
- Fascia: 2028 partite; vince il Bianco 49.4%, patta 6.9%, vince il Nero 43.7%
- Mosse più giocate: Bh5 73.0%, Bxf3 24.3%, Bf5 2.7%, Bd6 0.0%
- Fine della linea: copertura

## Posizione 196: 1. d4 Nf6 2. Nf3 d6 3. c4 g6 4. Nc3 Bg7 5. e4 O-O 6. Be2

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.45: Na6 O-O e5 Be3 Qe7 d5 Ng4 Bg5 f6 Bh4
  - +0.50: e5 O-O Na6 Be3 Qe7 d5 Ng4 Bg5 f6 Bh4
  - +0.53: a5 O-O e5 Be3 Bg4 d5 Na6 a3 Bd7 Nd2
  - +0.61: Bg4 O-O e5 d5 a5 h3 Bxf3 Bxf3 Nbd7 Qc2
  - +0.66: a6 O-O e5 dxe5 dxe5 Qxd8 Rxd8 Bg5 Be6 Nxe5
- Fascia: 58248 partite; vince il Bianco 50.0%, patta 6.6%, vince il Nero 43.4%
- Mosse più giocate: e5 32.4%, Nbd7 21.0%, Nc6 13.3%, c5 9.1%, Bg4 8.5%
- Fine della linea: copertura

## Posizione 197: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3

- FEN: `rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.31: cxd4 Qxd4 Nc6 Qd2 f6 exf6 Nxf6 Nf3 Bb4 Bd3
  - +0.31: Nc6 Nf3 a6 Ne2 Be7 c3 cxd4 Nexd4 Nc5 Be2
  - +0.33: a6 Nf3 Nc6 Ne2 Be7 c3 cxd4 Nexd4 Nc5 Be2
  - +0.39: Be7 Nf3 Nc6 Qd2 a6 Bd3 b5 Qf2 c4 Be2
  - +0.43: Qb6 Nf3 a6 Na4 Qc7 dxc5 Nxc5 Nxc5 Bxc5 Bxc5
- Fascia: 3803 partite; vince il Bianco 46.6%, patta 5.6%, vince il Nero 47.8%
- Mosse più giocate: Nc6 57.2%, cxd4 27.3%, Qb6 10.7%, a6 2.3%, c4 0.8%
- Avversario: **Nc6** (57.2%, 2174 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c5d4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 57,2% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'81,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":57.165395740205106,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":81.42726440988106,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **cxd4** (27.3%, 1039 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c5d4]] si vede nel 27,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e3d4]], che compare nell'85,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d1d4]] [[f:8]], che prende il pedone in d4 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"c5d4"} [3] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":27.320536418616882,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"frequenza","uci":"c5d4"} [7] {"level":4,"percent":85.35645472061657,"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"d1d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"}

## Posizione 198: 1. d4 e6 2. e4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.40: Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2 dxc3 f4
  - +0.42: Qc7 Qg4 Ne7 Qxg7 Rg8 Qxh7 cxd4 Ne2 dxc3 f4
  - +0.59: Qa5 Bd2 Qa4 Qg4 Kf8 h4 Nc6 h5 h6 Qf4
- Fascia: 10007 partite; vince il Bianco 51.2%, patta 5.8%, vince il Nero 43.0%
- Mosse più giocate: Ne7 34.3%, Nc6 18.4%, Qc7 16.3%, Qa5 11.9%, c4 9.2%
- Fine della linea: copertura

## Posizione 199: 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Bf4 Nxf3+ 6. gxf3

- FEN: `r1b1kbnr/ppppqppp/8/8/5B2/2N2P2/PPP1PP1P/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +1.42: Qb4 Qd2 d6 e4 c6 O-O-O Be6 Rg1 O-O-O a3
  - +1.42: c6 Qd2 d5 O-O-O Nf6 e4 dxe4 fxe4 Be6 Be2
  - +1.55: d6 e4 Be6 Qd4 a6 h4 Qd7 h5 Ne7 O-O-O
  - +1.72: Qc5 e4 c6 Qd2 d6 Rg1 Be6 O-O-O Nf6 Rg5
  - +1.76: Qd8 Qd4 d6 O-O-O a6 e4 Be6 h4 Ne7 Nd5
- Fascia: 1195 partite; vince il Bianco 57.0%, patta 4.5%, vince il Nero 38.5%
- Mosse più giocate: d6 33.7%, c6 28.8%, Qb4 16.7%, Nf6 15.7%, Qd8 1.1%
- Fine della linea: copertura

## Posizione 200: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O

- FEN: `rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.24: Bd3 h6 Bh4 Re8 Nge2 c6 Qc2 Nbd7 O-O a5
  - +0.22: Qc2 h6 Bh4 Re8 Bd3 c5 dxc5 Nc6 Rd1 d4
  - +0.20: Nf3 h6 Bh4 c6 Bd3 Ne4 Bxe7 Qxe7 Qc2 Re8
- Fascia: 13460 partite; vince il Bianco 51.6%, patta 7.5%, vince il Nero 40.9%
- Mosse più giocate: Bd3 80.0%, Nf3 11.4%, Qc2 5.5%, h3 0.9%, Qb3 0.6%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da d3 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da d3 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'80% delle partite [[f:6]]. Aspettati [[l:Q:h7h6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 33,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"d1c2","distacco":"minimo","pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":79.99257057949481,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"level":4,"percent":33.605796024521645,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"h7h6"} [8] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"h7h6"}

## Posizione 201: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 c6

- FEN: `rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.31: Bd3 Nbd7 h3 O-O Bf4 Re8 Nf3 Nf8 O-O Ng6
  - +0.22: Qc2 Nbd7 Nf3 Nh5 Bxe7 Qxe7 Be2 g6 O-O O-O
  - +0.08: Nf3 h6 Bf4 Bf5 Nh4 Bh7 Bd3 Ne4 Nf3 Nd7
  - 0.00: h3 Bf5 Nf3 O-O Bd3 Bxd3 Qxd3 Nbd7 O-O Re8
  - 0.00: Qb1 O-O Bd3 h6 Bh4 c5 Nge2 cxd4 Nxd4 Nc6
- Fascia: 10809 partite; vince il Bianco 50.9%, patta 8.0%, vince il Nero 41.1%
- Mosse più giocate: Bd3 77.3%, Nf3 11.5%, Qc2 7.9%, h3 1.5%, Bxf6 0.6%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d1c2]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1d3]] compare nel 77,3% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 40,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8d7]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"d1c2","distacco":"minimo","pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":77.32445184568415,"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"level":4,"percent":40.093323761665474,"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQkq -","type":"migliore","uci":"b8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 202: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 6. Qc2 Be7

- FEN: `rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.20: e3 O-O Bd3 h6 Bh4 Re8 Nge2 Nbd7 O-O a5
  - +0.11: Nf3 g6 e3 Bf5 Bd3 Bxd3 Qxd3 O-O Qc2 Nbd7
  - +0.10: h3 h6 Bf4 c5 Nf3 Nc6 Rd1 Nxd4 Nxd4 cxd4
  - +0.05: Rc1 g6 e3 Bf5 Qd2 Nbd7 f3 Nb6 Bh6 Bd6
  - 0.00: a3 g6 Qd2 Bf5 Bh6 Nbd7 e3 Ng4 Bf4 Ngf6
- Fascia: 2387 partite; vince il Bianco 53.7%, patta 7.3%, vince il Nero 39.0%
- Mosse più giocate: e3 91.8%, Nf3 6.8%, h3 0.4%, O-O-O 0.3%, Rc1 0.2%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge il pedone in d4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa e2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Da e3 il pedone protegge il pedone in d4, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 91,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 43,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"d4","chi":"","con":"p","da":"e3","pezzo":"p","stato":"scoperto"},"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PPQ2PPP/R3KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"g1f3","distacco":"minimo","pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":91.83074989526602,"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N5/PPQ1PPPP/R3KBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":4,"percent":43.1011826544021,"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PPQ2PPP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PPQ2PPP/R3KBNR b KQkq -","type":"migliore","uci":"b8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PPQ2PPP/R3KBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 203: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5 5. Qb3 Qb6 6. c5 Qxb3

- FEN: `rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.55: axb3 g6 Bf4 Bg7 e3 Nfd7 Bc7 O-O h3 Rc8
  - -5.29: e4 Qc2 exf5 Qxf5 Be2 g6 O-O Bg7 b4 O-O
  - -5.57: g4 Qc2 gxf5 Qxf5 h4 Qc2 a4 Na6 Bg2 e6
  - -6.99: e3 Qb4 h3 Nbd7 a3 Qa5 Nh4 Be6 b4 Qc7
  - -7.24: h3 Qc2 e3 Ne4 Nxe4 dxe4 Ne5 Nd7 Nc4 e5
- Fascia: 1079 partite; vince il Bianco 58.6%, patta 9.5%, vince il Nero 32.0%
- Mosse più giocate: axb3 99.8%, a3 0.1%, Nh4 0.1%
- La tua mossa: **axb3** (regola: migliore)
  - Base (mossa): Con la presa della donna in b3 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con la presa della donna in b3 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e2e4]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a2b3]] compare nel 99,8% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8d7]], che compare nel 36,8% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g7g6]] [[f:7]], che lasciando g7 apre la strada all'alfiere in f8 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b3","conto":"uguale","pezzo":"p","preso":"q","riprende":"no"},"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"a2b3"} [2] {"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1PN2N2/1P2PPPP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"a2b3"} [4] {"a":"a2b3","b":"e2e4","distacco":"sensibile","pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":99.81464318813717,"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1qN2N2/PP2PPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"a2b3"} [6] {"level":4,"percent":36.82795698924731,"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1PN2N2/1P2PPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1PN2N2/1P2PPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"g7g6"} [8] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1PN2N2/1P2PPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 204: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nbd7

- FEN: `r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.26: e4 e5 O-O Qe7 Be3 Nxe4 Nxe4 exd4 Nxd4 Qxe4
  - +0.23: O-O e5 e4 Qe7 dxe5 Nxe5 Bg5 Be6 Nxe5 dxe5
  - +0.19: b4 e5 O-O exd4 exd4 Re8 Re1 Nf8 h3 d5
- Fascia: 3238 partite; vince il Bianco 44.7%, patta 7.3%, vince il Nero 48.1%
- Mosse più giocate: O-O 79.1%, b3 3.4%, h3 3.0%, e4 2.7%, Bd2 2.6%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e3e4]] si gioca nel 2,7% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e5]], compare nel 68,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [4] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e3e4"} [6] {"a":"e3e4","b":"e1g1","distacco":"minimo","pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":2.7486102532427426,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"frequenza","uci":"e3e4"} [8] {"level":4,"percent":68.11594202898551,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"e7e5"}

## Posizione 205: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nc6

- FEN: `r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-eval-archive`:
  - +0.32: O-O e5 d5 Ne7 e4 a5 a3 Nd7 Be3 f5
  - +0.31: h3 a5 d5 Nb4 e4 Re8 Be3 e6 Nd2 b6
  - +0.27: d5 Nb8 e4 e6 Be3 Re8 Nd2 a6 Rc1 c6
- Fascia: 1415 partite; vince il Bianco 44.0%, patta 7.1%, vince il Nero 48.8%
- Mosse più giocate: O-O 74.3%, a3 10.9%, d5 4.4%, h3 3.4%, b3 2.8%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 74,3% delle partite [[f:5]]. Aspettati [[l:Q:e7e5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 64,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"h2h3","distacco":"minimo","pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":74.2756183745583,"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":64.55223880597015,"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"e7e5"} [7] {"pos":"r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 b - -","type":"migliore","uci":"e7e5"}

## Posizione 206: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d5 6. cxd5 Nxd5

- FEN: `rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.16: Bc4 Nxc3 bxc3 c5 O-O b6 Qe2 Nc6 Ba3 Qc7
  - 0.00: Qb3 Nxc3 bxc3 c5 Be2 Qc7 O-O Nc6 Ba3 Na5
  - 0.00: Be2 c5 Qb3 Nb4 O-O Be6 Qd1 N8c6 dxc5 Qxd1
- Fascia: 3682 partite; vince il Bianco 43.3%, patta 9.2%, vince il Nero 47.5%
- Mosse più giocate: Bc4 45.6%, Be2 16.1%, Bd3 11.6%, Nxd5 9.3%, e4 6.6%
- La tua mossa: **Bc4** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1b3]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1c4]] compare nel 45,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:d5c3]], che compare nel 58,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d5b6]] [[f:9]], che attacca l'alfiere in c4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1c4"} [4] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1c4"} [6] {"a":"f1c4","b":"d1b3","distacco":"piccolo","pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":45.627376425855516,"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"level":4,"percent":58.30367734282325,"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"d5c3"} [9] {"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQ -","type":"migliore","uci":"d5b6"} [10] {"kind":"attacca","params":{"casa":"c4","con":"n","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/6p1/3n4/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQ -","type":"effetto","uci":"d5b6"}

## Posizione 207: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6 5. Nc3 O-O 6. Be2 Nbd7

- FEN: `r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.26: e4 e5 O-O Qe7 Be3 Nxe4 Nxe4 exd4 Nxd4 Qxe4
  - +0.23: O-O e5 e4 Qe7 dxe5 Nxe5 Bg5 Be6 Nxe5 dxe5
  - +0.19: b4 e5 O-O exd4 exd4 Re8 Re1 Nf8 h3 d5
- Fascia: 3238 partite; vince il Bianco 44.7%, patta 7.3%, vince il Nero 48.1%
- Mosse più giocate: O-O 79.1%, b3 3.4%, h3 3.0%, e4 2.7%, Bd2 2.6%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e3e4]] si gioca nel 2,7% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e5]], compare nel 68,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [4] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e3e4"} [6] {"a":"e3e4","b":"e1g1","distacco":"minimo","pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":2.7486102532427426,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"frequenza","uci":"e3e4"} [8] {"level":4,"percent":68.11594202898551,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"e7e5"}

## Posizione 208: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.19: Nf3 cxd4 Nxd4 Qb6 Qd2 Qxb2 Rb1 Qa3 Bb5 Nxd4
  - 0.00: Nge2 Be7 dxc5 Bxc5 Qd2 Bxe3 Qxe3 Ndxe5 fxe5 d4
  - -0.18: dxc5 Bxc5 Bxc5 Nxc5 a3 O-O b4 Ne4 Nxe4 dxe4
- Fascia: 2186 partite; vince il Bianco 45.3%, patta 5.5%, vince il Nero 49.2%
- Mosse più giocate: Nf3 81.4%, Bb5 9.0%, dxc5 5.0%, Nce2 1.2%, Qd2 0.8%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «French Defense: Steinitz Variation, Boleslavsky Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «French Defense: Steinitz Variation, Boleslavsky Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:g1e2]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nell'81,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d8b6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 36,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c5d4]] [[f:9]], che attacca insieme il cavallo in c3, che vale più del pedone, e l'alfiere in e3, che nessun pezzo protegge [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"58f3adb8de","pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"g1e2","distacco":"piccolo","pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":81.42726440988106,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":36.82897862232779,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [9] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"c5d4"} [10] {"kind":"doppio-attacco","params":{"casa1":"c3","casa2":"e3","chi":"","chiPezzo":"","con":"p","da":"d4","perche1":"vale-di-piu","perche2":"senza-difesa","pezzo1":"n","pezzo2":"b","scacco":"no"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"c5d4"}

## Posizione 209: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 cxd4

- FEN: `rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.14: Qxd4 Bc5 Qd2 Nc6 Bxc5 Nxc5 O-O-O Bd7 Nf3 Qb6
  - -0.16: Bxd4 Nc6 Nf3 Nxd4 Qxd4 Bc5 Qd2 a6 O-O-O Nb6
  - -3.86: Nxd5 dxe3 Nxe3 Nb6 Qf3 Bc5 a3 Qd4 Nd1 g5
- Fascia: 1038 partite; vince il Bianco 47.6%, patta 5.7%, vince il Nero 46.7%
- Mosse più giocate: Bxd4 85.4%, Qxd4 14.5%, Nf3 0.2%
- La tua mossa: **Qxd4** (regola: migliore)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e5, che il cavallo in d7 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e5, che il cavallo in d7 attacca [[f:1]][[f:2]]. La donna in d4 tiene d'occhio le case d5 ed e4 al centro [[f:3]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:e3d4]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. La mossa [[l:P:d1d4]] compare nel 14,5% delle partite tra giocatori da 1800 a 2199 [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 79,7% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"d4","pezzo":"q"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [5] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"d1d4"} [7] {"a":"d1d4","b":"e3d4","distacco":"piccolo","pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":14.450867052023122,"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"frequenza","uci":"d1d4"} [9] {"level":4,"percent":79.74683544303798,"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 210: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3

- FEN: `rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.24: h6 Bh4 c6 Qc2 Re8 Nge2 Nbd7 O-O a5 a3
  - +0.27: Nbd7 Nf3 c6 Qc2 h6 Bh4 Re8 O-O Ne4 Bxe4
  - +0.29: c6 Qc2 h6 Bh4 Nbd7 Nf3 Re8 O-O Ne4 Bxe4
- Fascia: 10766 partite; vince il Bianco 52.1%, patta 7.4%, vince il Nero 40.5%
- Mosse più giocate: h6 33.6%, c6 27.6%, Nbd7 9.1%, b6 5.6%, Bg4 5.5%
- Avversario: **h6** (33.6%, 3618 partite, solida)
  - Base (mossa): Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il pedone in h6 attacca l'alfiere in g5, che vale più del pedone [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:h7h6]] compare nel 33,6% delle partite [[f:5]]. Aspettati [[l:Q:g5h4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'81,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"h7h6"} [4] {"a":"h7h6","b":"b8d7","distacco":"minimo","pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":33.605796024521645,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":81.89106994747027,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","top":true,"type":"frequenza","uci":"g5h4"} [7] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g5h4"}
- Avversario: **c6** (27.6%, 2976 partite, solida)
  - Base (mossa): Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Il pedone in c6 controlla la casa b5: se il cavallo in c3 si mette lì, può essere preso [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:h7h6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c7c6]] si gioca nel 27,6% dei casi [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g1e2]], che compare nel 38% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1c2]] [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"c7c6"} [2] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"c7c6"} [3] {"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"h7h6"} [5] {"a":"h7h6","b":"c7c6","distacco":"minimo","pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":27.642578487832065,"pos":"rnbq1rk1/ppp1bppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"frequenza","uci":"c7c6"} [7] {"level":4,"percent":38.004413619167714,"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"d1c2"}

## Posizione 211: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 c6 7. Bd3

- FEN: `rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.22: Nbd7 h3 O-O Qc2 Re8 Nf3 Ne4 Bf4 Ndf6 O-O
  - +0.25: a5 a3 O-O Nf3 Nh5 Bxe7 Qxe7 O-O Bg4 h3
  - +0.28: O-O Nf3 Be6 O-O Nbd7 Qc2 Re8 h3 Rc8 Bf4
- Fascia: 8358 partite; vince il Bianco 51.6%, patta 7.9%, vince il Nero 40.5%
- Mosse più giocate: O-O 40.1%, h6 23.3%, Nbd7 15.0%, Bg4 10.9%, Be6 7.0%
- Fine della linea: copertura

## Posizione 212: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 6. Qc2 Be7 7. e3

- FEN: `rnbqk2r/pp2bppp/2p2n2/3p2B1/3P4/2N1P3/PPQ2PPP/R3KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.27: Nbd7 h3 Ne4 Bxe7 Qxe7 Bd3 Nd6 b4 Nb6 Nf3
  - +0.29: h6 Bh4 O-O Bd3 Re8 Nge2 Nbd7 O-O Nh5 Bxe7
  - +0.30: O-O Bd3 h6 Bh4 Re8 Nge2 Nbd7 O-O Nh5 Bxe7
- Fascia: 3044 partite; vince il Bianco 54.1%, patta 7.4%, vince il Nero 38.4%
- Mosse più giocate: O-O 43.1%, h6 21.9%, Nbd7 13.7%, Be6 7.6%, Bg4 7.5%
- Fine della linea: copertura

## Posizione 213: 1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. Nf3 Bf5 5. Qb3 Qb6 6. c5 Qxb3 7. axb3

- FEN: `rn2kb1r/pp2pppp/2p2n2/2Pp1b2/3P4/1PN2N2/1P2PPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.54: g6 e3 Ne4 Nh4 Be6 Bd3 Bg7 b4 f5 Bd2
  - +0.60: Ne4 e3 g6 Nh4 Be6 Bd3 Bg7 b4 f5 Bd2
  - +0.69: a6 b4 g6 e3 Ne4 Rg1 h5 Nh4 Nxc3 bxc3
  - +0.72: h6 b4 g5 b5 Bg7 e3 O-O b4 e6 Ne5
  - +0.79: Nfd7 e3 e6 b4 Be7 b5 O-O Bd2 h5 h3
- Fascia: 1116 partite; vince il Bianco 58.7%, patta 9.5%, vince il Nero 31.8%
- Mosse più giocate: Nbd7 36.8%, e6 31.3%, Na6 10.8%, a6 7.7%, h6 3.5%
- Fine della linea: copertura

## Posizione 214: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nbd7 7. e4

- FEN: `r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.27: e5 O-O Qe7 Be3 exd4 Nxd4 Nxe4 Nxe4 Qxe4 Nb5
  - +0.45: a6 O-O c6 Qc2 Qc7 a4 a5 Ne1 e5 d5
  - +0.48: b6 Be3 e5 O-O exd4 Nxd4 Bb7 f3 c6 Nb3
  - +0.48: c6 Qc2 a6 O-O Qc7 a4 a5 Ne1 e5 d5
  - +0.49: h6 h3 e5 d5 Nc5 Qc2 Nh5 Be3 b6 b4
- Fascia: 138 partite; vince il Bianco 50.7%, patta 7.2%, vince il Nero 42.0%
- Mosse più giocate: e5 68.1%, c5 13.0%, b6 5.8%, Re8 5.8%, c6 4.3%
- Avversario: **e5** (68.1%, 94 partite, solida)
  - Base (mossa): Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in e5 sfida il pedone avversario in d4, al centro [[f:1]]. Ora l'alfiere in c1 non ha più libera la casa f4, controllata dal pedone in e5 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:a7a6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:e7e5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 68,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:d4d5]]: la trovi nel 51% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e1g1]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"e7e5"} [3] {"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"e7e5"} [5] {"a":"e7e5","b":"a7a6","distacco":"piccolo","pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":68.11594202898551,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"e7e5"} [7] {"level":4,"percent":51,"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"d4d5"} [8] {"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"}

## Posizione 215: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nc6 7. O-O

- FEN: `r1bq1rk1/ppp1ppbp/2np1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.30: e5 d5 Ne7 e4 a5 Ne1 Nd7 f3 f5 Be3
  - +0.39: e6 a3 a5 d5 exd5 cxd5 Ne7 e4 c6 Re1
  - +0.41: Nd7 Rb1 e5 a3 exd4 exd4 Nf6 d5 Ne7 Re1
  - +0.42: Re8 a3 a5 d5 Nb8 e4 e6 Qc2 Na6 Be3
  - +0.48: a5 d5 Nb4 e4 e6 Be3 Re8 a3 Na6 Qc2
- Fascia: 1340 partite; vince il Bianco 44.7%, patta 7.6%, vince il Nero 47.7%
- Mosse più giocate: e5 64.6%, Bg4 8.8%, Nd7 7.2%, Re8 5.4%, a6 4.3%
- Fine della linea: copertura

## Posizione 216: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d5 6. cxd5 Nxd5 7. Bc4

- FEN: `rnbq1rk1/ppp1ppbp/6p1/3n4/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.14: Nb6 Bb3 c5 O-O cxd4 exd4 Bg4 d5 N8d7 h3
  - +0.18: Nxc3 bxc3 c5 O-O Nc6 Ba3 b6 Qe2 Na5 Bd3
  - +0.22: c6 O-O Nxc3 bxc3 c5 Qe2 Nc6 Rd1 Qc7 Ba3
  - +0.54: e6 h4 Nf6 Qe2 Nc6 Bd2 b6 O-O Na5 Bd3
  - +0.77: Nf6 O-O c5 dxc5 Qa5 Nb5 Ne4 Qc2 Nxc5 Bd2
- Fascia: 1686 partite; vince il Bianco 50.5%, patta 8.1%, vince il Nero 41.5%
- Mosse più giocate: Nxc3 58.3%, Nb6 18.5%, c6 13.3%, e6 5.2%, Be6 3.3%
- Fine della linea: copertura

## Posizione 217: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 d6 5. Nc3 O-O 6. Be2 Nbd7 7. e4

- FEN: `r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.27: e5 O-O Qe7 Be3 exd4 Nxd4 Nxe4 Nxe4 Qxe4 Nb5
  - +0.45: a6 O-O c6 Qc2 Qc7 a4 a5 Ne1 e5 d5
  - +0.48: b6 Be3 e5 O-O exd4 Nxd4 Bb7 f3 c6 Nb3
  - +0.48: c6 Qc2 a6 O-O Qc7 a4 a5 Ne1 e5 d5
  - +0.49: h6 h3 e5 d5 Nc5 Qc2 Nh5 Be3 b6 b4
- Fascia: 138 partite; vince il Bianco 50.7%, patta 7.2%, vince il Nero 42.0%
- Mosse più giocate: e5 68.1%, c5 13.0%, b6 5.8%, Re8 5.8%, c6 4.3%
- Fine della linea: copertura

## Posizione 218: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.21: cxd4 Nxd4 Qb6 Qd2 Qxb2 Rb1 Qa3 Bb5 Nxd4 Bxd4
  - +0.29: Qc7 Qd2 a6 a3 b5 Bd3 Be7 O-O O-O Kh1
  - +0.31: Be7 Qd2 a6 Bd3 b5 Qf2 c4 Be2 b4 Na4
  - +0.32: a6 Ne2 Be7 h4 Qb6 Qc1 cxd4 Nexd4 Nc5 h5
  - +0.41: Rb8 Bd3 Nxd4 Nxd4 cxd4 Bxd4 Bc5 Be2 Qb6 Bxc5
- Fascia: 16840 partite; vince il Bianco 50.0%, patta 6.1%, vince il Nero 44.0%
- Mosse più giocate: Qb6 36.8%, cxd4 31.5%, a6 14.4%, Be7 11.0%, c4 1.5%
- Fine della linea: copertura

## Posizione 219: 1. d4 e6 2. e4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 cxd4 7. Qxd4

- FEN: `rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.15: Nc6 Qd2 Bc5 Nf3 Qb6 Bxc5 Nxc5 O-O-O Bd7 a3
  - +0.15: Bc5 Qd2 Nc6 Nf3 Qb6 Bxc5 Nxc5 O-O-O Bd7 a3
  - +0.32: Qa5 Nf3 Nc6 Qd2 Bb4 a3 Nc5 Rb1 Bxc3 Qxc3
  - +0.34: Be7 Nf3 Nc6 Qd2 Qa5 h4 f6 Nb5 Qxd2+ Kxd2
  - +0.39: a6 Qd2 Nc6 Nf3 Bc5 O-O-O Qa5 Kb1 Qb6 Bxc5
- Fascia: 158 partite; vince il Bianco 67.7%, patta 5.7%, vince il Nero 26.6%
- Mosse più giocate: Nc6 79.7%, Bc5 17.1%, a6 1.3%, Be7 1.3%, f6 0.6%
- Fine della linea: copertura

## Posizione 220: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6

- FEN: `rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.14: Bh4 Re8 Nge2 Nbd7 O-O c6 Qc2 a5 Rac1 b5
  - 0.00: Bf4 c5 Nge2 Nc6 O-O cxd4 Nxd4 Nxd4 exd4 Bd6
  - -0.08: Bxf6 Bxf6 Qc2 Re8 Nf3 Nc6 Qa4 Ne7 O-O c6
  - -0.27: h4 c5 dxc5 Nc6 Nge2 Bxc5 Qa4 Be6 Nf4 Bb4
  - -4.07: Bxh6 gxh6 Nge2 c5 O-O Nc6 Qd2 Re8 Rad1 cxd4
- Fascia: 3617 partite; vince il Bianco 50.9%, patta 8.2%, vince il Nero 40.9%
- Mosse più giocate: Bh4 81.9%, Bf4 10.7%, Bxf6 5.6%, h4 1.5%, Nge2 0.1%
- La tua mossa: **Bh4** (regola: migliore)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del pedone in h6 e in h4 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g5f4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g5h4]] compare nell'81,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c7c6]], compare nel 34% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"effetto","uci":"g5h4"} [2] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g5h4"} [4] {"a":"g5h4","b":"g5f4","distacco":"minimo","pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":81.89106994747027,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","top":true,"type":"frequenza","uci":"g5h4"} [6] {"level":4,"percent":33.95282344531809,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"c7c6"}

## Posizione 221: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 c6

- FEN: `rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.33: Qc2 h6 Bh4 Nh5 Bxe7 Qxe7 Nge2 Re8 h3 a5
  - +0.32: Nf3 Nbd7 O-O Ne4 Bf4 Ndf6 Ne5 Bd6 h3 Qc7
  - +0.29: Nge2 Re8 O-O a5 h3 Nbd7 Qc2 b5 Nb1 Bb7
  - +0.28: h3 Re8 Bf4 Nbd7 Nf3 Nf8 Bh2 Bd6 Bxd6 Qxd6
  - +0.22: Bf4 g6 Bh6 Re8 Nf3 Nh5 O-O Nd7 Qd2 Ng7
- Fascia: 6344 partite; vince il Bianco 51.5%, patta 7.4%, vince il Nero 41.1%
- Mosse più giocate: Nge2 38.0%, Qc2 36.0%, Nf3 17.1%, h3 6.4%, Rc1 0.6%
- La tua mossa: **Qc2** (regola: identita)
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Reshevsky Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Questa mossa porta alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Reshevsky Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:d1c2]] si vede nel 36% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h6]], compare nel 67,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"effetto","uci":"d1c2"} [2] {"openingId":"2385451ad4","pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"d1c2"} [5] {"a":"d1c2","b":"g1f3","distacco":"minimo","pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":35.98675914249685,"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"frequenza","uci":"d1c2"} [7] {"level":4,"percent":67.29176814417926,"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR b KQ -","top":true,"type":"frequenza","uci":"h7h6"} [8] {"pos":"rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"migliore","uci":"h7h6"}

## Posizione 222: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nbd7 7. e4 e5

- FEN: `r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.31: O-O exd4 Nxd4 Re8 f3 c6 Kh1 a6 Bg5 h6
  - +0.22: d5 Nc5 Qc2 Nh5 Bg5 f6 Be3 f5 Bxc5 dxc5
  - +0.07: Bg5 h6 Be3 Ng4 Bc1 f5 exf5 exd4 Nd5 Nc5
  - 0.00: dxe5 Nxe5 Nxe5 dxe5 O-O c6 Qa4 Qe7 h3 Be6
  - 0.00: Qc2 exd4 Nxd4 Ng4 Bxg4 Bxd4 Bh6 Re8 Bxd7 Bxd7
- Fascia: 100 partite; vince il Bianco 49.0%, patta 7.0%, vince il Nero 44.0%
- Mosse più giocate: d5 51.0%, O-O 30.0%, dxe5 8.0%, Be3 6.0%, Bg5 4.0%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d4d5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e1g1]] si gioca nel 30% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e5d4]]: la trovi nel 46,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f8e8]] [[f:7]], che difende il pedone in e5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d4d5","distacco":"minimo","pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":30,"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ -","type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":46.391752577319586,"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 b - -","type":"migliore","uci":"f8e8"} [8] {"kind":"difende","params":{"attaccante":"d4","casa":"e5","chi":"p","con":"r","da":"e8","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 b - -","type":"effetto","uci":"f8e8"}

## Posizione 223: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4

- FEN: `rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.29: c6 Nge2 Nbd7 O-O Ne4 Bxe7 Qxe7 Nxe4 dxe4 Bc4
  - +0.30: Re8 Nge2 a5 O-O c6 a3 Nbd7 Qc2 Nf8 Bg3
  - +0.36: Nbd7 Nf3 c6 Qc2 Re8 O-O Ne4 Bxe4 Bxh4 Bh7+
- Fascia: 4197 partite; vince il Bianco 51.8%, patta 7.9%, vince il Nero 40.3%
- Mosse più giocate: c6 34.0%, b6 11.0%, Nbd7 10.6%, Be6 9.9%, Nc6 8.2%
- Avversario: **c6** (34.0%, 1425 partite, solida)
  - Base (mossa): Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:1]]. Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in c6 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e8]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c7c6]] compare nel 34% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1e2]], compare nel 48,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"c7c6"} [2] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"effetto","uci":"c7c6"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","type":"migliore","uci":"c7c6"} [5] {"a":"c7c6","b":"f8e8","distacco":"minimo","pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":33.95282344531809,"pos":"rnbq1rk1/ppp1bpp1/5n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR b KQ -","top":true,"type":"frequenza","uci":"c7c6"} [7] {"level":4,"percent":48.5273492286115,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g1e2"}

## Posizione 224: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 c6 8. Qc2

- FEN: `rnbq1rk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR b KQ -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.35: h6 Bh4 Re8 Nge2 Nbd7 O-O Nh5 Bxe7 Qxe7 Rab1
  - +0.39: Nbd7 h3 Re8 Nf3 Ne4 Bf4 Ndf6 O-O Bd6 Ne5
  - +0.41: Re8 Nf3 h6 Bf4 Be6 O-O Nbd7 h3 a6 Rfd1
- Fascia: 4106 partite; vince il Bianco 53.8%, patta 7.7%, vince il Nero 38.6%
- Mosse più giocate: h6 67.3%, Nbd7 23.9%, g6 5.1%, Re8 1.1%, Bg4 0.8%
- Fine della linea: copertura

## Posizione 225: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nbd7 7. e4 e5 8. O-O

- FEN: `r1bq1rk1/pppn1pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.29: Re8 d5 Nc5 Bg5 h6 Bxf6 Bxf6 b4 Nd7 Nd2
  - +0.34: exd4 Nxd4 Re8 f3 c6 Kh1 a6 Bg5 h6 Bh4
  - +0.49: Qe8 Be3 Ng4 Bg5 h6 Bc1 Qe7 Re1 a5 h3
  - +0.49: b6 Be3 Qe7 dxe5 dxe5 Qc2 c6 Rfd1 Ng4 Bg5
  - +0.49: Qe7 Be3 exd4 Nxd4 c6 Bg5 Nc5 f3 Re8 Qc2
- Fascia: 97 partite; vince il Bianco 50.5%, patta 13.4%, vince il Nero 36.1%
- Mosse più giocate: exd4 46.4%, Re8 14.4%, c6 11.3%, Ne8 6.2%, h6 6.2%
- Fine della linea: copertura

## Posizione 226: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6

- FEN: `rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.28: Nge2 Nbd7 O-O Ne4 Bxe7 Qxe7 Bxe4 dxe4 h3 Nf6
  - +0.27: Qc2 Re8 Nge2 Nbd7 O-O Nh5 Bxe7 Qxe7 Rab1 a5
  - +0.26: Rc1 Ne4 Bxe7 Qxe7 Bxe4 dxe4 Nge2 Nd7 O-O Nf6
  - +0.24: h3 Ne4 Bxe7 Qxe7 Bxe4 dxe4 Nge2 Nd7 O-O Nf6
  - +0.22: Bg3 Re8 Nf3 Nh5 Be5 Nd7 h3 Nxe5 dxe5 g6
- Fascia: 2852 partite; vince il Bianco 50.4%, patta 9.0%, vince il Nero 40.6%
- Mosse più giocate: Nge2 48.5%, Qc2 26.5%, Nf3 15.2%, h3 5.0%, f3 2.2%
- La tua mossa: **Qc2** (regola: identita)
  - Base (mossa): Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Reshevsky Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Queen's Gambit Declined: Exchange Variation, Reshevsky Variation» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:g1e2]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d1c2]] si gioca nel 26,5% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b8d7]], che compare nel 30,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f6h5]] [[f:8]], che lasciando f6 apre la strada all'alfiere in e7 [[f:9]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"effetto","uci":"d1c2"} [2] {"openingId":"1bfa5823a7","pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"d1c2","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":26.4726507713885,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PP3PPP/R2QK1NR w KQ -","type":"frequenza","uci":"d1c2"} [7] {"level":4,"percent":30.74064242102469,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [8] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"migliore","uci":"f6h5"} [9] {"kind":"apre","params":{"pezzi":"be7"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"effetto","uci":"f6h5"}

## Posizione 227: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6 9. Qc2

- FEN: `rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.19: Nh5 Bxe7 Qxe7 Nge2 Re8 h3 a5 O-O Nd7 Rae1
  - +0.20: Re8 Nge2 Nbd7 O-O Nh5 Bxe7 Qxe7 Qd2 Nf8 Rae1
  - +0.25: Nbd7 Nf3 Re8 O-O Ne4 Bxe4 Bxh4 Bh7+ Kf8 Nxh4
- Fascia: 3767 partite; vince il Bianco 52.5%, patta 7.5%, vince il Nero 40.0%
- Mosse più giocate: Nbd7 30.7%, Re8 26.6%, Be6 19.1%, Na6 5.2%, Bg4 3.5%
- Avversario: **Nbd7** (30.7%, 1158 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da d7 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da d7 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:f6h5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8d7]] compare nel 30,7% delle partite [[f:6]]. Aspettati [[l:Q:g1e2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 57,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","type":"migliore","uci":"f6h5"} [5] {"a":"f6h5","b":"b8d7","distacco":"minimo","pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":30.74064242102469,"pos":"rnbq1rk1/pp2bpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"level":4,"percent":57.247602932882124,"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"migliore","uci":"g1e2"}

## Posizione 228: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6 9. Qc2 Nbd7

- FEN: `r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.32: Nge2 Re8 O-O Nh5 Bxe7 Qxe7 Rab1 a5 a3 Qg5
  - +0.28: Nf3 Re8 O-O Ne4 Bxe4 Bxh4 Bh7+ Kf8 Nxh4 Qxh4
  - +0.21: a3 Re8 Nge2 Nh5 Bxe7 Qxe7 O-O g6 Rae1 Ndf6
  - +0.20: h3 Re8 Nge2 a5 O-O b5 Nb1 Bb7 a4 Rc8
  - +0.14: Rc1 Nh5 Bxe7 Qxe7 Nge2 Nb6 O-O Re8 Nd1 Bd7
- Fascia: 1773 partite; vince il Bianco 52.8%, patta 7.4%, vince il Nero 39.8%
- Mosse più giocate: Nge2 57.2%, Nf3 38.1%, f3 2.1%, h3 1.6%, a3 0.2%
- La tua mossa: **Nge2** (regola: migliore)
  - Base (mossa): Il cavallo esce dalla casa di partenza e si sistema in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce dalla casa di partenza e si sistema in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 57,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f8e8]], che compare nel 57,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b7b5]] [[f:8]], che lasciando b7 apre la strada all'alfiere in c8 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"effetto","uci":"g1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"effetto","uci":"g1e2"} [3] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"g1f3","distacco":"minimo","pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":57.247602932882124,"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ2PPP/R3K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [7] {"level":4,"percent":57.70218228498074,"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","top":true,"type":"frequenza","uci":"f8e8"} [8] {"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","type":"migliore","uci":"b7b5"} [9] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -","type":"effetto","uci":"b7b5"}

## Posizione 229: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 h6 8. Bh4 c6 9. Qc2 Nbd7 10. Nge2

- FEN: `r1bq1rk1/pp1nbpp1/2p2n1p/3p4/3P3B/2NBP3/PPQ1NPPP/R3K2R b KQ -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.22: b5 O-O a5 a3 Re8 Rfc1 Ba6 h3 Qb6 Qd1
  - +0.23: a5 O-O Re8 a3 Nf8 Bg3 Ne6 h3 Bf8 Rfe1
  - +0.25: Re8 O-O a5 Rac1 Nh5 Bxe7 Qxe7 Qd2 Nb6 Nd1
  - +0.33: a6 O-O Nh5 Bxe7 Qxe7 Rae1 Re8 Na4 a5 h3
  - +0.34: Nb6 h3 Re8 Bg3 Bd6 O-O Bxg3 Nxg3 Bd7 Rfe1
- Fascia: 1558 partite; vince il Bianco 52.5%, patta 7.0%, vince il Nero 40.5%
- Mosse più giocate: Re8 57.7%, Nb6 6.2%, c5 5.1%, Nh5 4.9%, b6 4.8%
- Fine della linea: copertura
