# Scheda dei fatti (ridotta: linea principale ed errori utili): Queen's Gambit (Bianco, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w5-queen-s-gambit` (altra), albero `w5-queen-s-gambit`
- Mosse da spiegare (segnate DA SPIEGARE): 13
- Metriche: solidità -3 cp, popolarità 16.4%, posizioni da imparare 285, copertura alla mossa 5 68.8%, S 0.25, T 0.00
- Pro: Meno da studiare: le posizioni da imparare sono 285, contro 357 di «Partita Spagnola» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"w5-queen-s-gambit","type":"metrica","value":285} [2] {"metric":"theoryLoad","treeId":"w5-ruy-lopez","type":"metrica","value":357}
- Contro: Meno prevedibile: solo il 69% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 77% di «Partita Spagnola» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w5-queen-s-gambit","type":"metrica","value":0.68795553526792} [2] {"metric":"coverage5","treeId":"w5-ruy-lopez","type":"metrica","value":0.770186074355935}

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
- `explorer-l5`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:52.458Z, versione finestra 2025-12..2026-11
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l5`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:52.458Z, versione data:repertori formato 1
- `stockfish-pipeline`: https://www.npmjs.com/package/stockfish, scaricata il 2026-12-22T19:32:22Z, versione 19.0.2 (variante full single-thread)

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 1943189 partite; vince il Bianco 47.5%, patta 9.4%, vince il Nero 43.1%
- Mosse più giocate: e4 53.0%, d4 30.1%, Nf3 7.1%, c4 5.9%, b3 1.1%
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
- Fascia: 584671 partite; vince il Bianco 47.6%, patta 9.7%, vince il Nero 42.7%
- Mosse più giocate: Nf6 49.8%, d5 31.5%, e6 4.8%, f5 2.5%, g6 2.4%
- Avversario: **Nf6** (49.8%, 291043 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa subito il cavallo: da f6 sorveglia le case d5 ed e4, al centro [[f:1]][[f:2]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]].
  - Approfondita: Il cavallo esce in f6 e controlla d5 ed e4, due delle quattro case centrali [[f:1]][[f:2]]. Il Bianco può rispondere con [[l:Q:c1f4]], che sviluppa l'alfiere [[f:4]]. Con questa mossa nasce la Difesa Indiana («Indian Defense») [[f:3]]. Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:d7d5]]: un bel pedone al centro [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"057e31846b","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [5] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 2: 1. d4 Nf6

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.15: Nf3 e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6
  - +0.12: c4 e6 g3 Bb4+ Nd2 d5 Bg2 O-O Nf3 a5
  - +0.11: Bf4 e6 Nf3 c5 e3 d5 Nbd2 Qb6 Rb1 Bd6
- Fascia: 290874 partite; vince il Bianco 47.3%, patta 9.7%, vince il Nero 43.0%
- Mosse più giocate: c4 53.9%, Nf3 20.8%, Bf4 10.9%, Nc3 7.0%, Bg5 4.2%
- La tua mossa: **Nf3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 16,6% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"38b3fb75bc","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.56473812659319,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 5: 1. d4 Nf6 2. Nf3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.11: d5 c4 e6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.20: e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.22: g6 c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3
  - +0.23: c6 c4 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.23: b6 g3 e6 c4 Ba6 b3 d5 Bg2 Nbd7 O-O
- Fascia: 68949 partite; vince il Bianco 46.9%, patta 10.4%, vince il Nero 42.6%
- Mosse più giocate: g6 30.9%, e6 27.2%, d5 24.1%, c5 8.9%, d6 4.4%
- Avversario: **g6** (30.9%, 21272 partite, solida) — DA SPIEGARE
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 33,1% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 23,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"d6a7b54507","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 8: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 21445 partite; vince il Bianco 46.9%, patta 10.7%, vince il Nero 42.4%
- Mosse più giocate: c4 31.4%, Bf4 18.4%, g3 17.0%, Bg5 9.0%, Nc3 7.7%
- La tua mossa: **e3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e2e3]] compare nel 23,5% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nell'89,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 18: 1. d4 Nf6 2. Nf3 g6 3. e3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 O-O Be2 d6 Nc3 e5 dxe5 dxe5 Qxd8
  - +0.17: d6 c4 Bg7 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5
  - +0.32: e6 Nbd2 d6 Bd3 Bg7 e4 O-O O-O Nc6 Re1
- Fascia: 1987 partite; vince il Bianco 45.4%, patta 10.6%, vince il Nero 43.9%
- Mosse più giocate: Bg7 94.0%, d5 3.3%, d6 1.6%, c5 0.7%, b6 0.4%
- Avversario: **Bg7** (94.0%, 1868 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'89,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 35,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":2,"percent":35.68560292901854,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 28: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.19: c4 O-O Be2 b6 O-O Bb7 Nc3 d5 cxd5 Nxd5
  - 0.00: Be2 d5 b4 O-O O-O a5 c3 Nbd7 a4 Re8
  - 0.00: a3 O-O c4 c5 dxc5 Ne4 Qd5 Nf6
- Fascia: 1936 partite; vince il Bianco 45.0%, patta 10.5%, vince il Nero 44.5%
- Mosse più giocate: Be2 32.3%, Bd3 31.6%, c4 17.3%, b3 9.7%, Nbd2 2.5%
- La tua mossa: **c4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:c2c4]] si gioca nel 9,7% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 64,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che controlla la casa e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"f1e2","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":9.672847525687965,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":64.42875902823376,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 58: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: d6 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.12: O-O Be2 d6 Nc3 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.19: Na6 Nc3 O-O Be2 d6 O-O Bf5 Qb3 Qc8 Bd2
- Fascia: 798 partite; vince il Bianco 45.6%, patta 8.9%, vince il Nero 45.5%
- Mosse più giocate: O-O 72.2%, d6 17.3%, d5 4.4%, c5 2.8%, b6 1.6%
- Avversario: **O-O** (72.2%, 576 partite, solida) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:d7d6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 59,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [4] {"a":"d7d6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":59.155385944700456,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":3,"percent":43.30958036421219,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"migliore","uci":"b1c3"}

## Posizione 88: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O

- FEN: `rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.22: Nc3 d5 cxd5 Nxd5 Bc4 Nxc3 bxc3 c5 O-O Qc7
  - +0.21: Be2 d6 Nc3 e5 O-O e4 Nd2 Re8 b4 h5
  - +0.10: h3 d6 Be2 e5 Nc3 a5 O-O Qe7 dxe5 dxe5
  - 0.00: a3 c5 dxc5 a5 Be2 Ne4 Qd5 Nf6
- Fascia: 576 partite; vince il Bianco 44.1%, patta 8.9%, vince il Nero 47.0%
- Mosse più giocate: Be2 41.5%, Nc3 34.4%, Bd3 13.7%, b4 2.8%, g3 2.1%
- La tua mossa: **Nc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in c3 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 43,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 65,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"effetto","uci":"b1c3"} [3] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"f1e2","distacco":"minimo","pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.30958036421219,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R w KQ -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":65.3171196948021,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"d7d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d5"}

## Posizione 147: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3

- FEN: `rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d5 cxd5 Nxd5 Bc4 Nb6 Bb3 c5 O-O Bg4 h3
  - +0.10: d6 Be2 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1 Re8 Nd3
  - +0.16: a5 e4 d6 Be2 Na6 O-O e5 Be3 Qe7 c5
  - +0.21: e6 e4 d6 Be3 Ng4 Bg5 f6 Bd2 e5 h3
  - +0.24: Na6 Be2 d6 O-O Bf5 a3 e5 b4 c6 Qb3
- Fascia: 559 partite; vince il Bianco 41.7%, patta 10.0%, vince il Nero 48.3%
- Mosse più giocate: d6 59.4%, d5 21.3%, c5 12.5%, b6 2.7%, c6 2.3%
- Avversario: **d6** (59.4%, 332 partite, solida) — DA SPIEGARE
  - Base (mossa): Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Da d6 il pedone controlla la casa e5 al centro [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Ora il cavallo in f3 non ha più libera la casa e5, controllata dal pedone in d6 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d7d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 65,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 38,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f1e2]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [3] {"kind":"controlla-casa","params":{"casa":"e5","chi":"f3","da":"d6","pezzo":"n"},"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","type":"migliore","uci":"d7d5"} [6] {"a":"d7d5","b":"d7d6","distacco":"minimo","pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":65.3171196948021,"pos":"rnbq1rk1/ppppppbp/5np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQ -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":38.331823566302,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [10] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"}

## Posizione 206: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.18: Be2 Bf5 O-O Ne4 Nxe4 Bxe4 d5 Bf5 Nd4 Bd7
  - +0.13: e4 e5 d5 a5 Bd3 Na6 Bc2 Nd7 h3 f5
  - +0.12: h3 e5 Be2 Na6 O-O c6 dxe5 dxe5 a3 e4
  - +0.11: Bd3 Re8 Be2 Bf5 Nd2 Bc8 b4 e5 dxe5 dxe5
- Fascia: 664 partite; vince il Bianco 44.9%, patta 9.5%, vince il Nero 45.6%
- Mosse più giocate: Be2 59.8%, Bd3 23.5%, h3 5.7%, b3 3.3%, g3 2.1%
- La tua mossa: **Be2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Questa mossa porta alla posizione chiamata «King's Indian Defense: Semi-Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e3e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:f1e2]] si vede nel 32,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:b8d7]], che compare nel 28,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"openingId":"db6e398566","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"nome"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"migliore","uci":"f1e2"} [6] {"a":"f1e2","b":"e3e4","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":32.429795833042995,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ -","type":"frequenza","uci":"f1e2"} [8] {"level":3,"percent":28.388770499397758,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"}

## Posizione 270: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.14: Bf5 Nd2 Bd7 e4 a5 Nf3 e5 Be3 Ng4 Bg5
  - +0.14: e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5 Ne4 Nxe4 Bxe5 Nc3
  - +0.21: e6 O-O c5 Re1 Nc6 h3 Re8 a3 Rb8 d5
- Fascia: 495 partite; vince il Bianco 46.9%, patta 9.9%, vince il Nero 43.2%
- Mosse più giocate: Nbd7 44.8%, Nc6 18.2%, c5 15.6%, b6 4.4%, c6 4.0%
- Avversario: **Nbd7** (44.8%, 222 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c8f5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:b8d7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 79,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e3e4]] [[f:8]], che occupa la casa e4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"effetto","uci":"b8d7"} [3] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"c8f5"} [5] {"a":"c8f5","b":"b8d7","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":36.79822847466458,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"level":4,"percent":79.09203211859173,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e3e4"} [9] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"}

## Posizione 334: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nbd7

- FEN: `r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.26: e4 e5 O-O Qe7 Be3 Nxe4 Nxe4 exd4 Nxd4 Qxe4
  - +0.23: O-O e5 e4 Qe7 dxe5 Nxe5 Bg5 Be6 Nxe5 dxe5
  - +0.19: b4 e5 O-O exd4 exd4 Re8 Re1 Nf8 h3 d5
- Fascia: 238 partite; vince il Bianco 46.6%, patta 11.8%, vince il Nero 41.6%
- Mosse più giocate: O-O 86.6%, e4 4.2%, b3 2.9%, b4 2.9%, h3 1.7%
- La tua mossa: **e4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e3, la mossa apre la strada all'alfiere in c1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e3e4]] si gioca nel 2,7% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e5]], compare nel 68,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"effetto","uci":"e3e4"} [4] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"migliore","uci":"e3e4"} [6] {"a":"e3e4","b":"e1g1","distacco":"minimo","pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":2.7486102532427426,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PP4/2N1PN2/PP2BPPP/R1BQK2R w KQ -","type":"frequenza","uci":"e3e4"} [8] {"level":4,"percent":68.11594202898551,"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -","type":"migliore","uci":"e7e5"}

## Posizione 386: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4 O-O 5. Nc3 d6 6. Be2 Nbd7 7. e4

- FEN: `r1bq1rk1/pppnppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.27: e5 O-O Qe7 Be3 exd4 Nxd4 Nxe4 Nxe4 Qxe4 Nb5
  - +0.45: a6 O-O c6 Qc2 Qc7 a4 a5 Ne1 e5 d5
  - +0.48: b6 Be3 e5 O-O exd4 Nxd4 Bb7 f3 c6 Nb3
  - +0.48: c6 Qc2 a6 O-O Qc7 a4 a5 Ne1 e5 d5
  - +0.49: h6 h3 e5 d5 Nc5 Qc2 Nh5 Be3 b6 b4
- Fascia: 11 partite; vince il Bianco 90.9%, patta 0.0%, vince il Nero 9.1%
- Mosse più giocate: e5 72.7%, b6 9.1%, c5 9.1%, c6 9.1%
- Fine della linea: dati-insufficienti
