# Scheda dei fatti (ridotta: linea principale ed errori utili): Indian Defense (Nero, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b4-indian-defense-d2d4` (classica-tattica), albero `b4-indian-defense-d2d4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità 4 cp, popolarità 28.3%, posizioni da imparare 41, copertura alla mossa 5 6.0%, S 0.42, T 0.00
- Pro: Schema più ripetitivo: le tue prime 5 mosse sono le stesse nel 42% delle linee, contro il 12% di «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b4-indian-defense-d2d4","type":"metrica","value":0.4202820915759726} [2] {"metric":"S","treeId":"b4-queen-s-pawn-game-d2d4","type":"metrica","value":0.1163650715915099}
- Contro: Scelta meno comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 28%, contro una del 42% per «Rispondere 1...d5 a 1.d4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b4-indian-defense-d2d4","type":"metrica","value":0.2830560206217083} [2] {"metric":"popularity","treeId":"b4-queen-s-pawn-game-d2d4","type":"metrica","value":0.41558279086391003}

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
- Avversario: **d4** (27.1%, 8936601 partite, solida) — DA SPIEGARE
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
- Fascia: 2527759 partite; vince il Bianco 47.5%, patta 6.4%, vince il Nero 46.1%
- Mosse più giocate: c4 44.9%, Nf3 16.9%, Bf4 16.3%, Nc3 9.8%, e3 4.4%
- Avversario: **c4** (44.9%, 1133883 partite, solida) — DA SPIEGARE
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
- Fascia: 1170869 partite; vince il Bianco 47.4%, patta 6.5%, vince il Nero 46.1%
- Mosse più giocate: e6 36.4%, g6 32.0%, c5 9.1%, e5 7.8%, d5 5.4%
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
- Fascia: 378989 partite; vince il Bianco 46.9%, patta 6.5%, vince il Nero 46.6%
- Mosse più giocate: Nc3 80.0%, Nf3 11.0%, g3 3.2%, e3 1.8%, Bg5 1.0%
- Avversario: **Nc3** (80.0%, 303223 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo bianco esce in c3 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d5]], che attacca il pedone in c4 [[f:3]].
  - Approfondita: Un cavallo in campo, puntato sul centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d7d5]]: il pedone in c4 non ha difensori e finisce sotto tiro [[f:7]][[f:3]]. Siamo nella «Difesa Indiana di Re» («King's Indian Defense») [[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:h2h4]], poco davanti [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"1f603578a1","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"h2h4"} [6] {"a":"h2h4","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 13: 1. d4 Nf6 2. c4 g6 3. Nc3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2
  - +0.52: d6 Nf3 Bg7 e4 O-O Be2 e5 O-O Bg4 d5
  - +0.53: Bg7 e4 d6 Be2 O-O Be3 Na6 h3 e5 d5
- Fascia: 315436 partite; vince il Bianco 46.9%, patta 6.4%, vince il Nero 46.6%
- Mosse più giocate: Bg7 71.7%, d5 23.9%, d6 3.3%, c6 0.5%, c5 0.4%
- La tua mossa: **d5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo pedone in d5 attacca il pedone in c4, che non ha difensori [[f:1]]. E intanto occupi la casa d5, in pieno centro [[f:2]].
  - Approfondita: Ecco il colpo al centro: il pedone in d5 punta il pedone in c4, rimasto senza difesa [[f:1]]. Da d5 controlla anche la casa e4 [[f:2]][[f:3]]. Lasciando d7, apre la strada all'alfiere in c8 e alla donna in d8 [[f:4]]. Questa è la «Difesa Grünfeld» («Grünfeld Defense») [[f:5]]. L'analisi la mette davanti a [[l:P:d7d6]], di poco [[f:6]][[f:7]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [5] {"openingId":"19be6816ef","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"d7d6","distacco":"piccolo","pos":"rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 23: 1. d4 Nf6 2. c4 g6 3. Nc3 d5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Bg7 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Be3 Qa5
  - +0.19: cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Bg4
  - +0.11: h3 Bg7 cxd5 Nxd5 Nf3 O-O e4 Nxc3 bxc3 c5
  - +0.11: Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O
  - +0.08: Bd2 c5 cxd5 Nxd5 e4 Nxc3 Bxc3 cxd4 Bxd4 e5
- Fascia: 82947 partite; vince il Bianco 44.8%, patta 7.8%, vince il Nero 47.4%
- Mosse più giocate: cxd5 44.3%, Nf3 20.5%, e3 11.0%, Bg5 10.0%, Bf4 6.2%
- Avversario: **cxd5** (44.3%, 36713 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende il pedone in d5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6d5]] [[f:2]][[f:3]].
  - Approfondita: Il pedone in c4 lascia il suo posto e prende quello in d5 [[f:1]]. La tua mossa è [[l:Q:f6d5]]: il cavallo si riprende il pedone [[f:3]]. Così il materiale torna uguale e il cavallo arriva al centro [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:g1f3]], appena davanti [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c4d5"} [2] {"level":3,"percent":97.01649175412294,"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [4] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c4d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"}

## Posizione 33: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5

- FEN: `rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.45: Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2
  - +1.90: Bg7 e4 c6 dxc6 O-O e5 Nd5 cxb7 Bxb7 Nf3
  - +1.95: a6 e4 Bg7 Be2 O-O f4 c6 dxc6 Nxc6 d5
  - +2.07: Bf5 f3 c6 e4 Bc8 dxc6 bxc6 Be3 Bg7 Bd3
  - +2.10: c6 dxc6 bxc6 Nf3 Bg7 e4 O-O Bc4 Bg4 Be3
- Fascia: 37235 partite; vince il Bianco 44.2%, patta 8.8%, vince il Nero 47.0%
- Mosse più giocate: Nxd5 99.4%, Bg7 0.5%, c6 0.0%, Qxd5 0.0%, e6 0.0%
- La tua mossa: **Nxd5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo prende il pedone in d5 e il materiale torna uguale [[f:1]]. Attenzione: il Bianco può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Il cavallo si piazza al centro prendendo il pedone [[f:1]]. Siamo nella variante di cambio della Grünfeld («Grünfeld Defense: Exchange Variation») [[f:2]]. L'alternativa [[l:P:f8g7]] resta più indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:e2e4]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"openingId":"684b3847b6","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d5"} [4] {"a":"f6d5","b":"f8g7","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e4"}

## Posizione 46: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 O-O O-O Nc6
  - +0.18: Nf3 Bg7 e4 Nxc3 bxc3 c5 Rb1 O-O Be2 cxd4
  - +0.16: h3 Bg7 Nf3 Bf5 e3 c5 Bc4 Nxc3 bxc3 O-O
- Fascia: 37916 partite; vince il Bianco 44.1%, patta 8.8%, vince il Nero 47.1%
- Mosse più giocate: e4 84.2%, Nf3 5.1%, Nxd5 3.1%, Bd2 2.8%, g3 1.6%
- Avversario: **e4** (84.2%, 31925 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone bianco in e4 attacca il tuo cavallo in d5, che vale più di un pedone [[f:1]]. La tua risposta è [[l:Q:d5c3]] [[f:2]].
  - Approfondita: Il Bianco costruisce il centro e intanto punta il tuo cavallo [[f:1]][[f:3]]. La tua mossa è [[l:Q:d5c3]]: il cavallo prende quello in c3 [[f:2]]. Lasciando e2, il pedone apre la strada all'alfiere in f1 e alla donna in d1 [[f:4]]. Controlla anche f5: se il tuo alfiere in c8 si mette lì, può essere preso [[f:5]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [5] {"kind":"controlla-casa","params":{"casa":"f5","chi":"c8","da":"e4","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e4"}

## Posizione 59: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4

- FEN: `rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.26: Nxc3 bxc3 Bg7 Bg5 c5 Rc1 O-O Nf3 cxd4 cxd4
  - +0.91: Nb6 Be3 Bg7 h3 O-O Nf3 Nc6 Be2 f5 exf5
  - +1.03: Nf6 Nf3 Bg7 Qa4+ Bd7 Qb3 O-O e5 Ne8 Bg5
  - +2.69: Nb4 Qa4+ c6 Qxb4 e5 Qb3 exd4 Bc4 Qe7 Nce2
- Fascia: 31925 partite; vince il Bianco 44.0%, patta 8.8%, vince il Nero 47.2%
- Mosse più giocate: Nxc3 97.7%, Nb6 1.4%, Nf6 0.8%, Nb4 0.0%, Bg7 0.0%
- La tua mossa: **Nxc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo prende il cavallo in c3, e il Bianco può riprendere [[f:1]]. Così il cavallo esce dal tiro del pedone senza ritirarsi.
  - Approfondita: Invece di ritirarti, scambi: il cavallo in d5 prende quello in c3 [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. La ritirata [[l:P:d5b6]] resta più indietro [[f:3]][[f:4]]. Per il Bianco una possibile continuazione è [[l:Q:b2c3]] [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c3"} [3] {"pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c3"} [4] {"a":"d5c3","b":"d5b6","distacco":"sensibile","pos":"rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 63: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.18: bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 Nc6 d5 Ne5
  - -1.76: Qc2 Nxe4 Qxe4 Bg7 Nf3 O-O Bb5 c5 O-O cxd4
  - -2.97: Qd3 Na4 Nf3 Bg7 h4 h5 Qb3 Nb6 a4 a5
  - -3.20: Qf3 Na4 Bb5+ Bd7 Qb3 Nb6 Be2 Bg7 Nf3 O-O
- Fascia: 31202 partite; vince il Bianco 43.8%, patta 8.8%, vince il Nero 47.4%
- Mosse più giocate: bxc3 100.0%, b3 0.0%, Qd3 0.0%, Bc4 0.0%, Nf3 0.0%
- Avversario: **bxc3** (100.0%, 31188 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende il cavallo in c3 con il pedone e il materiale torna uguale [[f:1]]. Il pedone in c3 difende anche il pedone in d4 [[f:2]].
  - Approfondita: Il pedone in b2 prende in c3 [[f:1]]. Da lì difende il pedone in d4, che la tua donna guardava [[f:2]]. La casa b2 si libera e l'alfiere in c1 ha strada [[f:3]]. La tua mossa è [[l:Q:f8g7]], che mette in gioco l'alfiere [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 67: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3

- FEN: `rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.17: Bg7 Be3 c5 Qd2 Qa5 Rc1 cxd4 cxd4 Qxd2+ Bxd2
  - +0.28: c5 Bb5+ Bd7 Bxd7+ Nxd7 Nf3 Bg7 O-O Qa5 Bd2
  - +0.81: Nd7 h4 h5 Bc4 Bg7 Ne2 e5 Bg5 Bf6 f4
- Fascia: 31680 partite; vince il Bianco 43.8%, patta 8.9%, vince il Nero 47.3%
- Mosse più giocate: Bg7 90.1%, c5 9.4%, e5 0.2%, c6 0.2%, Nc6 0.0%
- La tua mossa: **Bg7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere si sistema in g7 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone in g6 aveva fatto spazio, e ora l'alfiere lo occupa [[f:1]]. Da g7 guarda dritto al centro [[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. C'è anche [[l:P:c7c5]], che per l'analisi vale quasi lo stesso [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:g1f3]] [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8g7"} [4] {"pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 69: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.17: Nf3 c5 Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2
  - +0.16: Be3 c5 Qd2 cxd4 cxd4 Nc6 Nf3 Bg4 Rd1 Bxf3
  - +0.14: Rb1 c5 Nf3 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2
- Fascia: 28547 partite; vince il Bianco 43.7%, patta 8.8%, vince il Nero 47.5%
- Mosse più giocate: Nf3 35.5%, Bc4 28.0%, Be3 11.3%, f4 4.0%, Bd3 3.8%
- Avversario: **Nf3** (35.5%, 10124 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo bianco esce in f3 e difende il pedone in d4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:c7c5]], che sfida il centro [[f:3]].
  - Approfondita: Il Bianco rinforza il centro: il cavallo in f3 protegge il pedone in d4, che la tua donna guardava [[f:1]]. Da f3 il cavallo controlla anche la casa e5 [[f:2]][[f:4]]. La tua mossa è [[l:Q:c7c5]], un colpo diretto contro il pedone in d4 [[f:3]]. Il nome della posizione è «Grünfeld Defense: Exchange Variation, Modern Exchange Variation» [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [4] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"openingId":"6cc5c9d889","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"nome"}

## Posizione 71: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3

- FEN: `rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: c5 Rb1 O-O Be2 Bg4 O-O cxd4 cxd4 Bxf3 Bxf3
  - +0.45: Bg4 Qb3 c5 Bb5+ Nc6 d5 a6 dxc6 axb5 cxb7
  - +0.46: O-O Be2 c5 O-O Bg4 Be3 Qa5 Rb1 Qxc3 dxc5
- Fascia: 17398 partite; vince il Bianco 42.7%, patta 9.3%, vince il Nero 48.0%
- Mosse più giocate: c5 73.2%, O-O 22.4%, Bg4 3.0%, Nc6 0.4%, c6 0.4%
- La tua mossa: **c5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo pedone in c5 sfida il pedone bianco in d4 [[f:1]]. Il centro del Bianco non resta in pace.
  - Approfondita: Ecco il contrattacco dal fianco: il pedone in c5 contro il pedone in d4 [[f:1]]. Lasciando c7, apre la strada alla donna in d8 [[f:2]]. L'alternativa [[l:P:c8g4]] resta poco indietro [[f:3]][[f:4]]. Il pedone in d4 adesso è sotto tiro [[f:1]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"c8g4","distacco":"piccolo","pos":"rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 73: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.17: h3 O-O Be2 cxd4 cxd4 Nc6 Be3 Qa5+ Bd2 Qa3
  - +0.16: Be3 Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 cxd4
  - +0.16: Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4
  - +0.08: Bb5+ Nc6 Rb1 O-O d5 Ne5 O-O a6 Be2 Nxf3+
  - 0.00: Bf4 Qa5 Bd2 O-O Be2 Bg4 O-O Rd8 Qc2 Bxf3
- Fascia: 13624 partite; vince il Bianco 42.2%, patta 9.5%, vince il Nero 48.3%
- Mosse più giocate: Be3 33.7%, Bb5+ 19.6%, Bc4 11.1%, Rb1 7.9%, Be2 7.0%
- Avversario: **Be3** (33.7%, 4585 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco esce in e3 e difende il pedone in d4, attaccato dal pedone in c5 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d8a5]] [[f:3]].
  - Approfondita: L'alfiere in e3 entra in gioco e protegge il centro [[f:1]][[f:2]]. Lasciando c1, apre la strada alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:d8a5]]: la donna attacca il pedone in c3, che non ha difensori [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:h2h3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [5] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [6] {"a":"h2h3","b":"c1e3","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P2N2/P4PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"}

## Posizione 75: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3

- FEN: `rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Qa5 Qd2 Nc6 Rb1 cxd4 cxd4 O-O Bd3 Bg4 Qxa5
  - +0.16: Nc6 Rc1 cxd4 cxd4 O-O d5 Ne5 Nxe5 Bxe5 Be2
  - +0.18: Bg4 Rc1 O-O Be2 Qa5 O-O Qxa2 Rb1 Nd7 Rxb7
- Fascia: 5304 partite; vince il Bianco 40.9%, patta 10.0%, vince il Nero 49.0%
- Mosse più giocate: Nc6 36.5%, O-O 25.5%, Qa5 24.3%, Bg4 9.4%, cxd4 4.1%
- La tua mossa: **Qa5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La tua donna esce in a5 e attacca il pedone in c3, che non ha difensori [[f:1]]. Da lì difende anche il pedone in c5 [[f:2]].
  - Approfondita: La donna trova una casa attiva: da a5 punta il pedone in c3 [[f:1]]. Intanto protegge il pedone in c5, che il pedone in d4 stava guardando [[f:2]]. Attacco e difesa in una sola mossa [[f:1]][[f:2]]. L'analisi la mette appena davanti a [[l:P:b8c6]] [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"q","da":"a5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"a5","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"effetto","uci":"d8a5"} [3] {"pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","type":"migliore","uci":"d8a5"} [4] {"a":"d8a5","b":"b8c6","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/6p1/2p5/3PP3/2P1BN2/P4PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 77: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.17: Qd2 Nc6 Rb1 cxd4 cxd4 O-O Qxa5 Nxa5 Bd3 Bg4
  - +0.02: Nd2 O-O Be2 Qxc3 Rc1 Qb4 Rxc5 Nc6 Rc4 Qb2
  - 0.00: Bd2 Bg4 Rb1 Qxa2 d5 Nd7 Ra1 Qb2 Rb1
- Fascia: 1289 partite; vince il Bianco 39.1%, patta 9.5%, vince il Nero 51.4%
- Mosse più giocate: Qd2 62.9%, Qb3 14.0%, Qc2 10.9%, Bd2 6.1%, Rc1 2.4%
- Avversario: **Qd2** (62.9%, 811 partite, solida) — DA SPIEGARE
  - Base (mossa): La donna bianca si mette in d2 e difende il pedone in a2 [[f:1]]. Con l'alfiere già uscito, anche l'arrocco lungo è più vicino [[f:2]].
  - Approfondita: La donna fa un passo per coprire il pedone in a2, che la tua donna guardava [[f:1]]. Libera anche la strada per l'arrocco lungo [[f:2]]. L'analisi la mette appena davanti a [[l:P:f3d2]] [[f:3]][[f:4]]. La tua mossa può essere [[l:Q:e8g8]], l'arrocco corto [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"a5","casa":"a2","chi":"q","con":"q","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"f3d2","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P4PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [6] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"}

## Posizione 79: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2

- FEN: `rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.26: O-O Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+
  - +0.30: Nc6 Rb1 a6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 e6 Bd3
  - +0.38: cxd4 cxd4 Qxd2+ Kxd2 Nc6 Rb1 O-O Bd3 Rd8 d5
  - +0.39: Nd7 Bd3 b6 h4 cxd4 cxd4 Nc5 Bc4 Qxd2+ Nxd2
  - +0.45: Bg4 Rb1 a6 Rxb7 Nc6 Bc4 Rc8 Bd5 Bxf3 gxf3
- Fascia: 863 partite; vince il Bianco 40.7%, patta 10.8%, vince il Nero 48.6%
- Mosse più giocate: Nc6 59.3%, O-O 25.0%, Bg4 10.7%, cxd4 4.5%, Nd7 0.3%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Arrocco corto: il re in g8 e la torre in f8 [[f:1]]. Il re si toglie dal centro e la torre esce dall'angolo.
  - Approfondita: Con l'arrocco il re va al riparo dietro l'alfiere e la torre si avvicina al centro [[f:1]]. Una sola mossa sistema re e torre [[f:1]]. Tra questa mossa e [[l:P:b8c6]] l'analisi vede una differenza minima [[f:2]][[f:3]]. Se il Bianco gioca [[l:Q:a1c1]], la torre va a difendere il pedone in c3 [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"b8c6","distacco":"minimo","pos":"rnb1k2r/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"migliore","uci":"a1c1"} [5] {"kind":"difende","params":{"attaccante":"a5","casa":"c3","chi":"q","con":"r","da":"c1","pezzo":"p","stato":"attaccato"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"a1c1"}

## Posizione 80: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O

- FEN: `rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - +0.26: Rc1 cxd4 cxd4 Qxd2+ Nxd2 Bd7 Rc7 Rc8 Rxc8+ Bxc8
  - 0.00: Rb1 b6 Rc1 Nd7 Bd3 Ba6 Bxa6 Qxa6 Qe2 Qa4
  - 0.00: h4 Nc6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 Rd8 Bc4 Bd7
  - 0.00: Bc4 Bg4 Rb1 Nc6 Rb5 Qc7 d5 Bxf3 gxf3 Nd4
  - -0.13: Bd3 Rd8 Rc1 Bg4 Ng5 Nc6 d5 Ne5 h3 Nxd3+
- Fascia: 296 partite; vince il Bianco 45.6%, patta 9.8%, vince il Nero 44.6%
- Mosse più giocate: Be2 38.5%, Rc1 23.0%, Bc4 15.2%, Rb1 6.1%, Bd3 5.4%
- Avversario: **Be2** (38.5%, 114 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:a1c1]], e questa mossa resta poco indietro [[f:4]][[f:5]]. [[l:P:f1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38,5% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 57,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c5d4]] [[f:8]], che prende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"effetto","uci":"f1e2"} [3] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","type":"migliore","uci":"a1c1"} [5] {"a":"a1c1","b":"f1e2","distacco":"piccolo","pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":38.513513513513516,"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2Q1PPP/R3KB1R w KQ -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":4,"percent":57.91505791505791,"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"migliore","uci":"c5d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"}

## Posizione 81: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O 10. Be2

- FEN: `rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.06: cxd4 cxd4 Qxd2+ Kxd2 Nc6 Rac1 Rd8 Rhd1 Nxd4 Nxd4
  - -0.04: Nc6 Rc1 cxd4 cxd4 Qxd2+ Kxd2 Rd8 Rhd1 Nxd4 Nxd4
  - +0.07: Bg4 Rb1 Bxf3 gxf3 a6 Rc1 e6 d5 exd5 exd5
  - +0.11: Rd8 Rc1 cxd4 cxd4 Qxd2+ Bxd2 b6 Rc7 Na6 Rxc8
  - +0.13: b6 Rc1 Ba6 Bxa6 Nxa6 O-O cxd4 cxd4 Qxd2 Bxd2
- Fascia: 259 partite; vince il Bianco 39.4%, patta 8.9%, vince il Nero 51.7%
- Mosse più giocate: Nc6 57.9%, Rd8 17.0%, Bg4 12.4%, cxd4 11.2%, Nd7 0.8%
- La tua mossa: **cxd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in e3, che vale più del pedone [[f:1]][[f:2]]. Lasciando c5, la mossa dà più spazio alla donna in a5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca l'alfiere in e3, che vale più del pedone [[f:1]][[f:2]]. Lasciando c5, la mossa dà più spazio alla donna in a5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c5d4]] si vede nell'11,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c3d4]] [[f:8]], che prende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"} [2] {"kind":"attacca","params":{"casa":"e3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"b"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"} [3] {"kind":"apre","params":{"pezzi":"qa5"},"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"effetto","uci":"c5d4"} [4] {"pos":"rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"migliore","uci":"c5d4"} [6] {"a":"c5d4","b":"b8c6","distacco":"minimo","pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":11.196911196911197,"pos":"rnb2rk1/pp2ppbp/6p1/q1p5/3PP3/2P1BN2/P2QBPPP/R3K2R b KQ -","type":"frequenza","uci":"c5d4"} [8] {"pos":"rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -","type":"migliore","uci":"c3d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -","type":"effetto","uci":"c3d4"}

## Posizione 82: 1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Be3 Qa5 9. Qd2 O-O 10. Be2 cxd4

- FEN: `rnb2rk1/pp2ppbp/6p1/q7/3pP3/2P1BN2/P2QBPPP/R3K2R w KQ -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - 0.00: cxd4 Qxd2+ Kxd2 Nc6 Rhd1 Rd8 Ke1 Bg4 Rab1 Bxf3
  - -0.40: Nxd4 Rd8 Rd1 b6 O-O Bb7 Bc4 Nd7 Ne6 fxe6
  - -1.09: Bxd4 Rd8 Qe3 e5 Bc5 Na6 Be7 Rd7 Bh4 Nc5
  - -4.53: Bf4 d3 O-O dxe2 Qxe2 Bg4 h3 Bxf3 Qxf3 Nc6
  - -4.63: Bg5 d3 O-O dxe2 Qxe2 Bg4 Bxe7 Re8 Bb4 Qa6
- Fascia: 29 partite; vince il Bianco 37.9%, patta 10.3%, vince il Nero 51.7%
- Mosse più giocate: cxd4 96.6%, Nxd4 3.4%
- Fine della linea: dati-insufficienti
