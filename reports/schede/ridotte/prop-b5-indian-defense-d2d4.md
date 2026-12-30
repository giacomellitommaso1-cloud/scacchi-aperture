# Scheda dei fatti (ridotta: linea principale ed errori utili): Indian Defense (Nero, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b5-indian-defense-d2d4` (classica-tattica), albero `b5-indian-defense-d2d4`
- Mosse da spiegare (segnate DA SPIEGARE): 22
- Metriche: solidità 4 cp, popolarità 49.8%, posizioni da imparare 103, copertura alla mossa 5 16.4%, S 0.18, T 0.00
- Pro: Scelta più comune: i giocatori da 2200 in su fanno queste mosse di partenza con una frequenza del 50%, contro una del 31% per «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b5-indian-defense-d2d4","type":"metrica","value":0.49778935503898775} [2] {"metric":"popularity","treeId":"b5-queen-s-pawn-game-d2d4","type":"metrica","value":0.3149429337182792}

## Obiettivo e piani

- Linea più giocata dai Maestri: c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6 Bh4 O-O e3 b6
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 14%, c7c5 6%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nf3 39%, Bianco Nc3 35%, Nero Bb4 13%, Nero Bg7 12%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:c2c4 e7e6 g1f3 d7d5 b1c3 f8e7 c1g5 h7h6 g5h4 e8g8 e2e3 b7b6]]. Qui le due parti sono in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:c2c4 e7e6 g1f3 d7d5 b1c3 f8e7 c1g5 h7h6 g5h4 e8g8 e2e3 b7b6]]. Qui le due parti sono in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l5`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:24:52.458Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l5`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:24:52.458Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 1943189 partite; vince il Bianco 47.5%, patta 9.4%, vince il Nero 43.1%
- Mosse più giocate: e4 53.0%, d4 30.1%, Nf3 7.1%, c4 5.9%, b3 1.1%
- Avversario: **d4** (30.1%, 584671 partite, solida) — DA SPIEGARE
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
- La tua mossa: **Nf6** (regola: identita) — DA SPIEGARE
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
- Avversario: **c4** (53.9%, 156646 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone bianco in c4 controlla la casa d5 [[f:1]]. La tua risposta è [[l:Q:g7g6]], e lasciando g7 apre la strada all'alfiere in f8 [[f:2]].
  - Approfondita: Il pedone in c4 allarga il controllo del Bianco sul centro, puntato su d5 [[f:1]]. La casa c2 si libera e si apre la strada alla donna in d1 [[f:3]]. Se il tuo cavallo in f6 si mette in d5, può essere preso [[f:4]]. La tua mossa è [[l:Q:g7g6]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [4] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 3: 1. d4 Nf6 2. c4

- FEN: `rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: e6 g3 Bb4+ Bd2 Be7 Bg2 O-O Nf3 d5 Qc2
  - +0.24: c6 Nf3 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.32: g6 f3 d6 e4 Bg7 Be3 c5 Nc3 O-O Nge2
  - +0.42: Nc6 Nf3 e6 a3 g6 b4 d6 e3 Bg7 Be2
  - +0.43: d6 Nc3 g6 h3 Bg7 e4 e5 d5 Nbd7 Bd3
- Fascia: 158837 partite; vince il Bianco 47.4%, patta 9.8%, vince il Nero 42.8%
- Mosse più giocate: e6 45.1%, g6 30.0%, c5 12.2%, e5 3.7%, d6 3.4%
- La tua mossa: **g6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il tuo pedone in g6 fa un passo piccolo sul lato. La casa g7 si libera per l'alfiere in f8 [[f:1]].
  - Approfondita: Niente scontro immediato al centro: lasciando g7, il pedone libera una casa sulla strada del tuo alfiere [[f:1]]. Prima il posto per l'alfiere, poi il resto. La posizione ha il nome «Indian Defense: West Indian Defense» [[f:2]]. L'analisi guarda anche a [[l:P:e7e6]], e la differenza è minima [[f:3]][[f:4]]. Se il Bianco spinge sul lato con [[l:Q:h2h4]], sappi che è una delle strade possibili [[f:5]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"02fe1e4433","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [4] {"a":"e7e6","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"}

## Posizione 8: 1. d4 Nf6 2. c4 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.28: h4 c6 Nc3 d5 cxd5 cxd5 Bf4 Bg7 e3 Nc6
  - +0.17: e3 Bg7 Be2 O-O Nf3 b6 O-O Bb7 Nc3 d5
  - +0.17: Nf3 Bg7 Nc3 d5 Qb3 dxc4 Qxc4 O-O e4 a6
  - +0.16: Nc3 d5 Bg5 Ne4 cxd5 Nxg5 h4 Ne4 Nxe4 Qxd5
  - +0.13: h3 Bg7 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5
- Fascia: 48015 partite; vince il Bianco 47.7%, patta 9.5%, vince il Nero 42.8%
- Mosse più giocate: Nc3 77.0%, Nf3 12.4%, g3 5.8%, f3 2.8%, h4 1.2%
- Avversario: **Nc3** (77.0%, 36949 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo bianco esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d5]], che attacca il pedone in c4 [[f:3]].
  - Approfondita: Un cavallo in campo, puntato sul centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d7d5]]: il pedone in c4 non ha difensori e finisce sotto tiro [[f:7]][[f:3]]. Siamo nella «Difesa Indiana di Re» («King's Indian Defense») [[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:h2h4]], poco davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"1f603578a1","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 13: 1. d4 Nf6 2. c4 g6 3. Nc3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2
  - +0.52: d6 Nf3 Bg7 e4 O-O Be2 e5 O-O Bg4 d5
  - +0.53: Bg7 e4 d6 Be2 O-O Be3 Na6 h3 e5 d5
- Fascia: 38054 partite; vince il Bianco 47.8%, patta 9.4%, vince il Nero 42.7%
- Mosse più giocate: Bg7 67.9%, d5 29.4%, d6 2.1%, c5 0.4%, c6 0.1%
- La tua mossa: **d5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo pedone in d5 attacca il pedone in c4, che non ha difensori [[f:1]]. E intanto occupi la casa d5, in pieno centro [[f:2]].
  - Approfondita: Ecco il colpo al centro: il pedone in d5 punta il pedone in c4, rimasto senza difesa [[f:1]]. Da d5 controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:4]]. Questa è la «Difesa Grünfeld» («Grünfeld Defense») [[f:5]]. L'analisi la mette davanti a [[l:P:d7d6]], di poco [[f:6]][[f:7]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"19be6816ef","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 28: 1. d4 Nf6 2. c4 g6 3. Nc3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5
  - +0.19: cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Bg4
  - +0.11: h3 Bg7 cxd5 Nxd5 Nf3 O-O e4 Nxc3 bxc3 c5
  - +0.11: Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O
  - +0.08: Bd2 c5 cxd5 Nxd5 e4 Nxc3 Bxc3 cxd4 Bxd4 e5
- Fascia: 11510 partite; vince il Bianco 46.2%, patta 11.8%, vince il Nero 42.0%
- Mosse più giocate: cxd5 51.5%, Nf3 28.4%, Bg5 6.1%, e3 4.7%, Bf4 4.2%
- Avversario: **cxd5** (51.5%, 5932 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende il pedone in d5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6d5]] [[f:2]][[f:3]].
  - Approfondita: Il pedone in c4 lascia il suo posto e prende quello in d5 [[f:1]]. La tua mossa è [[l:Q:f6d5]]: il cavallo si riprende il pedone [[f:3]]. Così il materiale torna uguale e il cavallo arriva al centro [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"level":3,"percent":97.01649175412294,"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 43: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.45: Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2
  - +1.90: Bg7 e4 c6 dxc6 O-O e5 Nd5 cxb7 Bxb7 Nf3
  - +1.95: a6 e4 Bg7 Be2 O-O f4 c6 dxc6 Nxc6 d5
  - +2.07: Bf5 f3 c6 e4 Bc8 dxc6 bxc6 Be3 Bg7 Bd3
  - +2.10: c6 dxc6 bxc6 Nf3 Bg7 e4 O-O Bc4 Bg4 Be3
- Fascia: 6063 partite; vince il Bianco 45.8%, patta 12.7%, vince il Nero 41.6%
- Mosse più giocate: Nxd5 99.7%, Bg7 0.2%, c6 0.0%
- La tua mossa: **Nxd5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo prende il pedone in d5 e il materiale torna uguale [[f:1]]. Attenzione: il Bianco può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Il cavallo si piazza al centro prendendo il pedone [[f:1]]. Siamo nella variante di cambio della Grünfeld («Grünfeld Defense: Exchange Variation») [[f:2]]. L'alternativa [[l:P:f8g7]] resta più indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:e2e4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"openingId":"684b3847b6","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [4] {"a":"f6d5","b":"f8g7","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 64: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 O-O O-O Nc6
  - +0.18: Nf3 Bg7 e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4
  - +0.16: h3 Bg7 Nf3 Bf5 e3 c5 Bc4 Nxc3 bxc3 O-O
- Fascia: 6222 partite; vince il Bianco 45.9%, patta 12.7%, vince il Nero 41.5%
- Mosse più giocate: e4 78.0%, Bd2 9.7%, Nf3 5.0%, g3 1.9%, Na4 1.6%
- Avversario: **e4** (78.0%, 4851 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone bianco in e4 attacca il tuo cavallo in d5, che vale più di un pedone [[f:1]]. La tua risposta è [[l:Q:d5c3]] [[f:2]].
  - Approfondita: Il Bianco costruisce il centro e intanto punta il tuo cavallo [[f:1]][[f:3]]. La tua mossa è [[l:Q:d5c3]]: il cavallo prende quello in c3 [[f:2]]. Lasciando e2, il pedone apre la strada all'alfiere in f1 e alla donna in d1 [[f:4]]. Controlla anche f5: se il tuo alfiere in c8 si mette lì, può essere preso [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}

## Posizione 85: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.26: Nxc3 bxc3 Bg7 Bg5 c5 Rc1 O-O Nf3 cxd4 cxd4
  - +0.91: Nb6 Be3 Bg7 h3 O-O Nf3 Nc6 Be2 f5 exf5
  - +1.03: Nf6 Nf3 Bg7 Qa4+ Bd7 Qb3 O-O e5 Ne8 Bg5
  - +2.69: Nb4 Qa4+ c6 Qxb4 e5 Qb3 exd4 Bc4 Qe7 Nce2
- Fascia: 4850 partite; vince il Bianco 45.2%, patta 12.5%, vince il Nero 42.3%
- Mosse più giocate: Nxc3 99.5%, Nb6 0.4%, Nf6 0.1%, Nb4 0.0%, Bg7 0.0%
- La tua mossa: **Nxc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo prende il cavallo in c3, e il Bianco può riprendere [[f:1]]. Così il cavallo esce dal tiro del pedone senza ritirarsi.
  - Approfondita: Invece di ritirarti, scambi: il cavallo in d5 prende quello in c3 [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. La ritirata [[l:P:d5b6]] resta più indietro [[f:3]][[f:4]]. Per il Bianco una possibile continuazione è [[l:Q:b2c3]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"} [4] {"a":"d5c3","b":"d5b6","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 109: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.18: bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 Nc6 d5 Ne5
  - -1.76: Qc2 Nxe4 Qxe4 Bg7 Nf3 O-O Bb5 c5 O-O cxd4
  - -2.97: Qd3 Na4 Nf3 Bg7 h4 h5 Qb3 Nb6 a4 a5
  - -3.20: Qf3 Na4 Bb5+ Bd7 Qb3 Nb6 Be2 Bg7 Nf3 O-O
- Fascia: 4827 partite; vince il Bianco 45.2%, patta 12.5%, vince il Nero 42.3%
- Mosse più giocate: bxc3 100.0%, Bc4 0.0%
- Avversario: **bxc3** (100.0%, 4826 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende il cavallo in c3 con il pedone e il materiale torna uguale [[f:1]]. Il pedone in c3 difende anche il pedone in d4 [[f:2]].
  - Approfondita: Il pedone in b2 prende in c3 [[f:1]]. Da lì difende il pedone in d4, che la tua donna guardava [[f:2]]. La casa b2 si libera e l'alfiere in c1 ha strada [[f:3]]. La tua mossa è [[l:Q:f8g7]], che mette in gioco l'alfiere [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 133: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.17: Bg7 Be3 c5 Qd2 Qa5 Rc1 cxd4 cxd4 Qxd2+ Bxd2
  - +0.28: c5 Bb5+ Bd7 Bxd7+ Nxd7 Nf3 Bg7 O-O Qa5 Bd2
  - +0.81: Nd7 h4 h5 Bc4 Bg7 Ne2 e5 Bg5 Bf6 f4
- Fascia: 4932 partite; vince il Bianco 45.3%, patta 12.4%, vince il Nero 42.3%
- Mosse più giocate: Bg7 91.0%, c5 9.0%, e5 0.0%, Qd7 0.0%, Bh6 0.0%
- La tua mossa: **Bg7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere si sistema in g7 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone in g6 aveva fatto spazio, e ora l'alfiere lo occupa [[f:1]]. Da g7 guarda dritto al centro [[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. C'è anche [[l:P:c7c5]], che per l'analisi vale quasi lo stesso [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 148: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.17: Nf3 c5 Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2
  - +0.16: Be3 c5 Qd2 cxd4 cxd4 Nc6 Nf3 Bg4 Rd1 Bxf3
  - +0.14: Rb1 c5 Nf3 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2
- Fascia: 4486 partite; vince il Bianco 45.0%, patta 12.5%, vince il Nero 42.5%
- Mosse più giocate: Bc4 36.3%, Nf3 34.7%, Be3 15.7%, Bb5+ 2.6%, Rb1 2.2%
- Avversario: **Bc4** (36.3%, 1627 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Exchange Variation, Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Grünfeld Defense: Exchange Variation, Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. In questa posizione l'analisi preferisce [[l:P:g1f3]] [[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f1c4]] si vede nel 28% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c7c5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 71,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:e8g8]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"openingId":"6ce06238a2","pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"level":4,"percent":27.96090657512173,"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [7] {"level":4,"percent":71.32674753032387,"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [8] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 163: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.20: O-O Ne2 c5 O-O Nc6 Be3 b6 Rc1 Bb7 Qd2
  - +0.24: c5 Ne2 O-O O-O Nc6 Be3 b6 Qd2 Bb7 Rac1
  - +0.44: a6 Be3 O-O Nf3 c5 O-O Bg4 Be2 b5 h3
  - +0.62: Nc6 Nf3 Na5 Be2 O-O O-O c5 h3 b6 Bf4
  - +0.74: Bd7 Nf3 c5 O-O O-O h3 b5 Be2 Nc6 Be3
- Fascia: 1632 partite; vince il Bianco 44.6%, patta 11.5%, vince il Nero 43.9%
- Mosse più giocate: c5 72.3%, O-O 27.1%, Nc6 0.2%, c6 0.2%, b6 0.1%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:e8g8]] si vede nel 27,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:g1e2]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 72,8% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c1e3]] [[f:7]], che difende il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c7c5","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":27.38526947605352,"pos":"rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq -","type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":72.8310502283105,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [7] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"migliore","uci":"c1e3"} [8] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"c1e3"}

## Posizione 171: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O

- FEN: `rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: Be3 c5 Ne2 Nc6 O-O b6 Bb5 Na5 Rc1 Bd7
  - +0.17: Ne2 c5 Be3 Nc6 O-O b6 Bb5 Na5 Rc1 Bd7
  - 0.00: Rb1 c5 Ne2 Nc6 Be3 cxd4 cxd4 Qa5+ Qd2 Rd8
  - 0.00: h4 c5 Ne2 Nc6 Be3 cxd4 cxd4 Qa5+ Qd2 Qxd2+
  - 0.00: Nf3 c5 Be3 Nc6 O-O cxd4 cxd4 Bg4 d5 Ne5
- Fascia: 442 partite; vince il Bianco 43.0%, patta 10.6%, vince il Nero 46.4%
- Mosse più giocate: Ne2 83.0%, Be3 10.2%, Nf3 5.2%, Ba3 0.5%, f4 0.5%
- Avversario: **Ne2** (83.0%, 367 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in e2 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo esce in e2 e da lì difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:c1e3]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:g1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 72,8% delle partite [[f:7]]. Aspettati [[l:Q:c7c5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'84,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"effetto","uci":"g1e2"} [4] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"g1e2","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":72.8310502283105,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"level":4,"percent":84.72135253600501,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"migliore","uci":"c7c5"}

## Posizione 179: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2

- FEN: `rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.32: c5 O-O Nc6 Be3 b6 Rc1 Bb7 d5 Ne5 Bb3
  - +0.37: Nc6 O-O Na5 Bd3 c5 Be3 b6 Rc1 e5 dxe5
  - +0.52: e5 O-O exd4 cxd4 Nc6 e5 Na5 Bd3 Be6 Ba3
  - +0.52: Qd7 O-O b5 Bd3 c5 d5 e6 dxe6 Qxe6 Nf4
  - +0.61: Re8 O-O Nc6 Bg5 Na5 Bd3 c5 Rb1 a6 Be3
- Fascia: 367 partite; vince il Bianco 44.7%, patta 10.1%, vince il Nero 45.2%
- Mosse più giocate: c5 79.8%, Nc6 13.9%, b6 3.3%, c6 1.6%, a6 0.5%
- La tua mossa: **c5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. In c5 il pedone è indifeso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Grünfeld Defense: Exchange Variation, Spassky Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:c7c5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'84,7% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 66,8% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"statico"} [4] {"openingId":"1dc2db8ec2","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"nome"} [5] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","type":"migliore","uci":"c7c5"} [7] {"a":"c7c5","b":"b8c6","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":84.72135253600501,"pos":"rnbq1rk1/ppp1ppbp/6p1/8/2BPP3/2P5/P3NPPP/R1BQK2R b KQ -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"level":4,"percent":66.76319176319177,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"}

## Posizione 184: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.21: Be3 Nc6 O-O b6 Qd2 Bb7 Rfd1 Na5 Bd3 Rc8
  - +0.17: O-O Nc6 Be3 b6 Qd2 Bb7 Rfd1 Na5 Bd3 Rc8
  - 0.00: d5 Nd7 a4 f5 d6+ Kh8 Bg5 Bf6 Bh6 Bg7
  - 0.00: f3 cxd4 cxd4 Nc6 Be3 Na5 Bd3 Nc6 Bc4
  - 0.00: h4 Nc6 Be3 cxd4 cxd4 Na5 Bb3 h5 O-O Nxb3
- Fascia: 784 partite; vince il Bianco 45.9%, patta 11.7%, vince il Nero 42.3%
- Mosse più giocate: O-O 68.0%, Be3 30.0%, h4 1.0%, Rb1 0.3%, d5 0.3%
- Avversario: **O-O** (68.0%, 533 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c1e3]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e1g1]] compare nel 68% delle partite [[f:5]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 76,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","type":"migliore","uci":"c1e3"} [4] {"a":"c1e3","b":"e1g1","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":67.98469387755102,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQK2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":5,"percent":76.67910447761194,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"migliore","uci":"b8c6"}

## Posizione 189: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O

- FEN: `rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.19: Nc6 Be3 b6 Qd2 Bb7 Rfd1 Rc8 Rac1 e6 Bg5
  - +0.23: e6 d5 exd5 Bxd5 Nd7 Be3 Nf6 Bxc5 Re8 Nf4
  - +0.37: Bg4 f3 Bd7 Rb1 Nc6 Be3 Qc7 h4 cxd4 cxd4
- Fascia: 536 partite; vince il Bianco 44.4%, patta 13.2%, vince il Nero 42.4%
- Mosse più giocate: Nc6 76.7%, cxd4 13.4%, Qc7 3.5%, Qa5 2.1%, Nd7 1.1%
- La tua mossa: **Nc6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8c6]] compare nel 76,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:c1e3]], compare nel 95% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e7e6","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":76.67910447761194,"pos":"rnbq1rk1/pp2ppbp/6p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":5,"percent":95,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"migliore","uci":"c1e3"}

## Posizione 194: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6

- FEN: `r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.25: Be3 b6 Rc1 Bb7 Bb5 Rc8 Qd2 e6 Rfd1 Na5
  - -0.03: dxc5 Qc7 Nf4 Qe5 Qa4 e6 Bb5 Bd7 Nd3 Qf6
  - -0.09: Bd5 Na5 dxc5 Qc7 Be3 e6 Bb3 b6 cxb6 axb6
- Fascia: 420 partite; vince il Bianco 42.4%, patta 13.3%, vince il Nero 44.3%
- Mosse più giocate: Be3 95.0%, Bb2 1.9%, d5 1.9%, dxc5 0.5%, e5 0.5%
- Avversario: **Be3** (95.0%, 399 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in e3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d4c5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:c1e3]] compare nel 95% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c8g4]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 32,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b7b6]] [[f:9]], che difende il pedone in c5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"effetto","uci":"c1e3"} [4] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"d4c5","distacco":"piccolo","pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":95,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P5/P3NPPP/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"level":5,"percent":32.69230769230769,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","top":true,"type":"frequenza","uci":"c8g4"} [9] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"b7b6"} [10] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"p","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"}

## Posizione 199: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3

- FEN: `r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.20: b6 Rc1 Bb7 Bb5 Rc8 Bxc6 Bxc6 d5 Bd7 Qd2
  - +0.21: Na5 Bd3 b6 Rb1 cxd4 cxd4 e6 Qd2 Bb7 Bg5
  - +0.27: Bg4 f3 Bd7 Rb1 Qc7 Bf4 Qc8 d5 Na5 Bd3
  - +0.33: e6 dxc5 Ne5 Qxd8 Rxd8 Bb3 b6 cxb6 Ba6 Rfe1
  - +0.40: cxd4 cxd4 Na5 Bd3 Nc6 e5 Nb4 Be4 Nd5 Qb3
- Fascia: 988 partite; vince il Bianco 43.4%, patta 11.6%, vince il Nero 44.9%
- Mosse più giocate: Bg4 32.7%, b6 23.0%, cxd4 11.3%, Na5 10.8%, Qc7 9.7%
- La tua mossa: **b6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in b6 difende il pedone in c5, che il pedone in d4 attacca [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in b6 difende il pedone in c5, che il pedone in d4 attacca [[f:1]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c6a5]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b7b6]] compare nel 23% delle partite tra giocatori da 2200 in su [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su è [[l:Q:d4c5]], che compare nel 29,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a1c1]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"p","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"b7b6"} [3] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"b7b6"} [5] {"a":"b7b6","b":"c6a5","distacco":"minimo","pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":22.975708502024293,"pos":"r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"frequenza","uci":"b7b6"} [7] {"level":5,"percent":29.74137931034483,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"d4c5"} [8] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"migliore","uci":"a1c1"}

## Posizione 202: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3 b6

- FEN: `r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.25: Rc1 Bb7 Bb5 Rc8 Qd2 Qd6 d5 Ne5 f4 Ng4
  - +0.23: Bb5 Bb7 Rc1 Rc8 Qd2 Qd6 d5 Ne5 f4 Ng4
  - +0.21: Qd2 Bb7 Rfd1 Na5 Bd3 Rc8 Rac1 e6 Bg5 Bf6
  - +0.14: f3 Bb7 Rc1 e6 Qd2 Qe7 Rfd1 Rfd8 Bg5 Bf6
  - +0.13: dxc5 Qc7 Nd4 Ne5 Nb5 Qb8 Be2 bxc5 Rb1 a6
- Fascia: 232 partite; vince il Bianco 34.9%, patta 12.9%, vince il Nero 52.2%
- Mosse più giocate: dxc5 29.7%, Qd2 22.4%, Rc1 15.5%, Rb1 8.2%, f3 5.2%
- Avversario: **dxc5** (29.7%, 69 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:a1c1]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:d4c5]] compare nel 29,7% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:d8c7]], compare nell'87% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"effetto","uci":"d4c5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"effetto","uci":"d4c5"} [3] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"migliore","uci":"a1c1"} [5] {"a":"a1c1","b":"d4c5","distacco":"minimo","pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","secondo":false,"type":"confronto"} [6] {"level":5,"percent":29.74137931034483,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"d4c5"} [7] {"level":5,"percent":86.95652173913044,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","top":true,"type":"frequenza","uci":"d8c7"} [8] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"d8c7"}

## Posizione 205: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3 b6 11. dxc5

- FEN: `r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.11: Qc7 Nd4 Ne5 Nb5 Qb8 Be2 bxc5 f4 Ng4 Bxc5
  - +0.44: Bb7 cxb6 Na5 Bd3 axb6 Rb1 Ba6 Bxa6 Rxa6 Rxb6
  - +0.46: bxc5 Qxd8 Rxd8 Bxc5 Bb7 f3 Na5 Bb5 a6 Ba4
  - +0.57: Bd7 cxb6 axb6 Rb1 Ne5 Bxb6 Qc8 Bd5 Ba4 Qd2
  - +0.67: Na5 Qxd8 Rxd8 Bd5 Bb7 Bxb7 Nxb7 cxb6 axb6 a4
- Fascia: 69 partite; vince il Bianco 26.1%, patta 20.3%, vince il Nero 53.6%
- Mosse più giocate: Qc7 87.0%, bxc5 10.1%, Na5 1.4%, Ne5 1.4%
- La tua mossa: **Qc7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con questa mossa la donna in c7 controlla la casa e5 al centro e difende il cavallo in c6, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa la donna in c7 controlla la casa e5 al centro e difende il cavallo in c6, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c8b7]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d8c7]] è la scelta più giocata tra giocatori da 2200 in su in questa posizione, nell'87% delle partite [[f:6]]. Tra giocatori da 2200 in su la risposta più giocata del Bianco è [[l:Q:c5b6]]: la trovi nel 57,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e2d4]] [[f:8]], che occupa la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"c7","pezzo":"q"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"d8c7"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c6","chi":"","con":"q","da":"c7","pezzo":"n","stato":"scoperto"},"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"effetto","uci":"d8c7"} [3] {"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","type":"migliore","uci":"d8c7"} [5] {"a":"d8c7","b":"c8b7","distacco":"piccolo","pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":86.95652173913044,"pos":"r1bq1rk1/p3ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 b - -","top":true,"type":"frequenza","uci":"d8c7"} [7] {"level":5,"percent":57.377049180327866,"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","top":true,"type":"frequenza","uci":"c5b6"} [8] {"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"migliore","uci":"e2d4"} [9] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -","type":"effetto","uci":"e2d4"}

## Posizione 206: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 O-O 8. Ne2 c5 9. O-O Nc6 10. Be3 b6 11. dxc5 Qc7

- FEN: `r1b2rk1/p1q1ppbp/1pn3p1/2P5/2B1P3/2P1B3/P3NPPP/R2Q1RK1 w - -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.13: Nd4 Ne5 Nb5 Qb8 Be2 bxc5 f4 Ng4 Bxc5 a6
  - 0.00: Bf4 Be5 Bb5 Bb7 cxb6 axb6 Qc1 Na7 Bd3 Nc6
  - 0.00: cxb6 axb6 a4 Ne5 Bb5 Rd8 Qb3 Ng4 Bf4 Be5
  - 0.00: Bb5 Ne5 cxb6 axb6 a4 Rd8 Qb3 Ng4 Bf4 Be5
  - 0.00: Nf4 e6 Nd3 Bb7 f3 Rfd8 Qc2 Na5 Bb5 a6
- Fascia: 61 partite; vince il Bianco 26.2%, patta 21.3%, vince il Nero 52.5%
- Mosse più giocate: cxb6 57.4%, Nd4 36.1%, Rb1 3.3%, Qa4 3.3%
- Fine della linea: copertura
