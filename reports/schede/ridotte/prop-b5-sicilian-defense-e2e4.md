# Scheda dei fatti (ridotta: linea principale ed errori utili): Sicilian Defense (Nero, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b5-sicilian-defense-e2e4` (altra), albero `b5-sicilian-defense-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 20
- Metriche: solidità -13 cp, popolarità 35.7%, posizioni da imparare 143, copertura alla mossa 5 35.7%, S 0.38, T 0.00
- Pro: Scelta più comune: i giocatori da 2200 in su fanno queste mosse di partenza con una frequenza del 36%, contro una del 24% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":0.3570711085101365} [2] {"metric":"popularity","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":0.23766599410122255}
- Pro: Meno da studiare: le posizioni da imparare sono 143, contro 188 di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":143} [2] {"metric":"theoryLoad","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":188}
- Pro: Schema più ripetitivo: le tue prime 5 mosse sono le stesse nel 38% delle linee, contro il 20% di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b5-sicilian-defense-e2e4","type":"metrica","value":0.38340066848606946} [2] {"metric":"S","treeId":"b5-king-s-pawn-game-e2e4","type":"metrica","value":0.19602880653615823}

## Obiettivo e piani

- Linea più giocata dai Maestri: Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 58%, c5d4 56%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nf3 83%, Bianco Nd4 55%, Bianco Nc3 43%, Nero Nf6 36%, Nero Nc6 22%, Bianco Be3 7%
- Struttura alla fine della linea: {"centralPawns":3,"doubled":[],"halfOpenFiles":["b:c","w:d"],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1e3 e7e5 d4b3 c8e6]]. Qui il vantaggio è del Bianco, ma è leggero [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1e3 e7e5 d4b3 c8e6]]. Qui il vantaggio è del Bianco, ma è leggero [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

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
- Avversario: **e4** (53.0%, 1030383 partite, solida) — DA SPIEGARE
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
- Fascia: 1030383 partite; vince il Bianco 47.2%, patta 9.1%, vince il Nero 43.7%
- Mosse più giocate: c5 35.7%, e5 23.8%, c6 13.0%, e6 12.0%, d5 4.4%
- La tua mossa: **c5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Nero non copia il Bianco: il pedone in c5 controlla la casa d4 da fuori [[f:1]]. È l'inizio della Difesa Siciliana («Sicilian Defense») [[f:2]].
  - Approfondita: Invece di mettere un pedone davanti a quello avversario, il Nero usa quello di lato per controllare d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:3]]. Il Bianco risponde più spesso con [[l:Q:g1f3]] [[f:4]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:d7d6]], che controlla la casa e5 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 2: 1. e4 c5

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
  - +0.27: Nc3 d6 Nf3 e5 Bc4 Be7 d3 Nc6 O-O Nf6
  - +0.07: Be2 Nc6 Nf3 Nf6 Nc3 e5 O-O Be7 Re1 O-O
- Fascia: 367645 partite; vince il Bianco 47.2%, patta 9.1%, vince il Nero 43.7%
- Mosse più giocate: Nf3 67.7%, Nc3 10.8%, c3 7.7%, d4 6.3%, f4 1.3%
- Avversario: **Nf3** (67.7%, 248896 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e controlla d4 ed e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d6]], che controlla la casa e5 [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo verso il centro, sulle case d4 ed e5 [[f:1]][[f:2]]. Molti Neri giocano [[l:Q:b8c6]], che è la scelta più frequente [[f:4]]. Il repertorio usa invece [[l:Q:d7d6]]: protegge il pedone in c5 e sorveglia e5 [[f:5]][[f:3]]. Lasciando d7, apre anche la strada all'alfiere in c8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [6] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 3: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 250194 partite; vince il Bianco 47.3%, patta 9.2%, vince il Nero 43.5%
- Mosse più giocate: d6 37.6%, Nc6 32.7%, e6 19.0%, g6 6.6%, a6 2.7%
- La tua mossa: **d6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":3,"percent":24.68451368698228,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":40.960886499533714,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 7: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 94040 partite; vince il Bianco 47.6%, patta 9.0%, vince il Nero 43.4%
- Mosse più giocate: d4 69.8%, Bb5+ 12.5%, c3 6.9%, Bc4 3.6%, Nc3 3.4%
- Avversario: **d4** (69.8%, 65651 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco spinge in d4: il pedone occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:3]].
  - Approfondita: Ecco la spinta al centro del Bianco: pedone in d4, con un occhio su e5 [[f:1]][[f:2]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:b1c3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 11: 1. e4 c5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.28: cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.93: Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2 Nc6 Nb3
  - +0.94: Nd7 d5 g6 Nc3 Bg7 Be2 Ne5 Nxe5 Bxe5 O-O
  - +0.98: Qa5+ Bd2 Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2
- Fascia: 65707 partite; vince il Bianco 47.9%, patta 8.7%, vince il Nero 43.3%
- Mosse più giocate: cxd4 98.9%, Nf6 0.8%, c4 0.1%, Nc6 0.0%, Bg4 0.0%
- La tua mossa: **Nf6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo esce in f6 e attacca il pedone in e4, che non ha difensori [[f:1]][[f:2]]. Un contrattacco al centro.
  - Approfondita: Invece di pensare al pedone in d4, contrattacchi: il cavallo in f6 punta il pedone in e4, rimasto senza difesa [[f:1]]. Da f6 il cavallo controlla le case d5 ed e4 [[f:2]][[f:3]]. Non è l'unica strada: [[l:P:c5d4]] è quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco può difendersi sviluppando, con [[l:Q:b1c3]] [[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c5d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 25: 1. e4 c5 2. Nf3 d6 3. d4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.39: Nc3 cxd4 Nxd4 a6 f3 e5 Nb3 Be6 Be3 Be7
  - +0.33: dxc5 Nxe4 cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7
  - +0.20: Bb5+ Bd7 Bxd7+ Qxd7 dxc5 Nxe4 cxd6 Nxd6 Nc3 Nc6
  - +0.10: Bd3 cxd4 Nxd4 Nc6 Nxc6 bxc6 O-O g6 h3 Bg7
  - 0.00: e5 dxe5 Bb5+ Bd7 Bxd7+ Qxd7 dxe5 Qxd1+ Kxd1 Nd5
- Fascia: 549 partite; vince il Bianco 44.6%, patta 11.8%, vince il Nero 43.5%
- Mosse più giocate: Nc3 72.7%, dxc5 15.3%, Bd3 4.9%, e5 3.3%, Bb5+ 2.9%
- Avversario: **Nc3** (72.7%, 399 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 34,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":34.35840707964602,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 39: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 1743 partite; vince il Bianco 48.5%, patta 8.0%, vince il Nero 43.5%
- Mosse più giocate: cxd4 98.6%, Qa5 0.7%, a6 0.2%, Bg4 0.2%, Nc6 0.1%
- La tua mossa: **cxd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 62: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 1718 partite; vince il Bianco 48.3%, patta 8.0%, vince il Nero 43.7%
- Mosse più giocate: Nxd4 90.2%, Qxd4 9.5%, Bb5+ 0.3%, Bc4 0.1%
- Avversario: **Nxd4** (90.2%, 1549 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 85: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 55471 partite; vince il Bianco 47.7%, patta 8.5%, vince il Nero 43.8%
- Mosse più giocate: a6 64.4%, g6 21.8%, Nc6 10.6%, e6 1.9%, e5 0.9%
- La tua mossa: **a6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 107: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 36126 partite; vince il Bianco 48.5%, patta 7.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 25.2%, Be3 18.3%, Be2 12.0%, Bc4 10.8%, f3 9.9%
- Avversario: **Bg5** (25.2%, 9103 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g5 [[f:1]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:c1e3]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1g5]] compare nel 20% delle partite [[f:7]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 70,6% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g5","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1g5"} [3] {"openingId":"ab24ebbd12","pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"c1g5","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":20.04078739929707,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"level":4,"percent":70.62190370833534,"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 129: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.02: e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6
  - +0.25: Nbd7 Qd2 e6 f3 h6 Be3 b5 a3 Bb7 O-O-O
  - +0.39: Nc6 Qd2 e6 O-O-O Be7 f4 Qc7 Kb1 Nxd4 Qxd4
- Fascia: 9105 partite; vince il Bianco 49.1%, patta 6.9%, vince il Nero 44.1%
- Mosse più giocate: e6 74.2%, Nbd7 20.2%, e5 3.5%, Nc6 0.6%, b5 0.4%
- La tua mossa: **e6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8d7]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 70,6% delle partite [[f:6]]. Aspettati [[l:Q:f2f4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 52,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"e4a267ace4","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"b8d7","distacco":"piccolo","pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":70.62190370833534,"pos":"rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":4,"percent":52.33703974965044,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f4"}

## Posizione 150: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: f4 h6 Bh4 Qb6 a3 Nc6 Bf2 Qc7 Qf3 e5
  - 0.00: f3 b5 Qd2 Be7 O-O-O h6 Be3 b4 Na4 Qa5
  - 0.00: Qd2 Be7 f3 b5 O-O-O h6 Be3 b4 Na4 Qa5
  - 0.00: Qf3 Nbd7 Be2 Qc7 a4 b6 O-O Be7 Rad1 O-O
  - 0.00: Be2 Be7 O-O O-O a4 d5 exd5 Nxd5 Bxe7 Nxe7
- Fascia: 6805 partite; vince il Bianco 49.0%, patta 6.8%, vince il Nero 44.2%
- Mosse più giocate: f4 77.3%, Qd2 7.7%, Qf3 5.4%, Qe2 2.4%, Bc4 1.9%
- Avversario: **f4** (77.3%, 5262 partite, solida) — DA SPIEGARE
  - Base (mossa): Con questa mossa il pedone in f4 controlla la casa e5 al centro e difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa il pedone in f4 controlla la casa e5 al centro e difende l'alfiere in g5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Najdorf» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f2f3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f2f4]] compare nel 52,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8e7]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 67,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d8b6]] [[f:9]], che attacca il pedone in b2 [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"g5","chi":"","con":"p","da":"f4","pezzo":"b","stato":"scoperto"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f4"} [3] {"openingId":"9229bdf2c0","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f4"} [6] {"a":"f2f4","b":"f2f3","distacco":"piccolo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":52.33703974965044,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f4"} [8] {"level":4,"percent":67.22656995609849,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [10] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 171: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Qb6 Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6
  - +0.13: h6 Bh4 Qb6 a3 Nbd7 Be2 Be7 Bf2 Qc7 Bf3
  - +0.15: Nbd7 Qe2 h6 Bh4 e5 O-O-O exd4 e5 dxe5 fxe5
  - +0.33: Be7 Qf3 h6 Bh4 Nbd7 O-O-O Qc7 Be2 b5 Bxf6
  - +0.46: Bd7 Qf3 Nc6 O-O-O Nxd4 Rxd4 Qb6 Rd2 O-O-O f5
- Fascia: 5262 partite; vince il Bianco 50.0%, patta 7.0%, vince il Nero 43.0%
- Mosse più giocate: Be7 56.1%, Qb6 14.8%, h6 12.0%, Nbd7 10.3%, b5 3.8%
- La tua mossa: **Qb6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con questa mossa la donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:d8b6]] si vede nel 10% delle partite [[f:7]]. Aspettati [[l:Q:d1d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 46,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b6","pezzo":"q"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [3] {"openingId":"4e442442a4","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"nome"} [4] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [6] {"a":"d8b6","b":"h7h6","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":10.008271298593879,"pos":"rnbqkb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"d8b6"} [8] {"level":4,"percent":46.36015325670498,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [9] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"}

## Posizione 192: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.08: Qd2 Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6
  - 0.00: Nb3 Nbd7 Qd2 Qc7 O-O-O b5 a3 Be7 Kb1 Rb8
  - 0.00: Qd3 Qxb2 Rb1 Qa3 f5 Be7 fxe6 fxe6 Be2 Qa5
- Fascia: 777 partite; vince il Bianco 44.9%, patta 7.7%, vince il Nero 47.4%
- Mosse più giocate: Qd2 60.0%, Nb3 21.1%, a3 8.4%, Qd3 4.8%, Bxf6 3.9%
- Avversario: **Qd2** (60.0%, 466 partite, solida) — DA SPIEGARE
  - Base (mossa): Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:d4b3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:d1d2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 46,4% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b6b2]], compare nell'84,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"d4b3","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":46.36015325670498,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d2"} [6] {"level":4,"percent":84.71074380165288,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b2"} [7] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b6b2"}

## Posizione 213: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2

- FEN: `rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.10: Qxb2 Rb1 Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2
  - +0.43: Nc6 Bxf6 gxf6 Nb3 Qc7 O-O-O b5 Kb1 h5 Ne2
  - +0.58: Nbd7 O-O-O Qc7 Be2 Be7 g4 h6 Bxf6 Nxf6 h4
  - +0.72: h6 Bxf6 gxf6 O-O-O h5 Bc4 Nc6 Nxc6 Qxc6 Bb3
  - +0.73: Qc7 Bxf6 gxf6 O-O-O Nc6 Nxc6 Qxc6 Be2 h5 Rhf1
- Fascia: 466 partite; vince il Bianco 44.6%, patta 8.6%, vince il Nero 46.8%
- Mosse più giocate: Qxb2 85.0%, Nc6 11.6%, Be7 1.7%, Nbd7 1.3%, e5 0.2%
- La tua mossa: **Qxb2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Nero prende in b2 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna attacca la torre in a1, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in b2 un pedone con la donna senza che l'avversario possa riprendere subito: da lì la donna attacca la torre in a1, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b8c6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b6b2]] compare nell'84,7% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:a1b1]], compare nel 90,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"b2","conto":"","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"b6b2"} [2] {"kind":"attacca","params":{"casa":"a1","con":"q","da":"b2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"b6b2"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"b6b2"} [5] {"a":"b6b2","b":"b8c6","distacco":"piccolo","pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":84.71074380165288,"pos":"rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"b6b2"} [7] {"level":4,"percent":90.22801302931596,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"a1b1"} [8] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"a1b1"}

## Posizione 228: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.05: Rb1 Qa3 f5 Be7 fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7
  - 0.00: Nb3 Qa3 Bxf6 gxf6 Be2 Bd7 O-O Nc6 Qe3 Bg7
  - -0.37: Rd1 Nbd7 Be2 Be7 O-O h6 Bh4 O-O Kh1 Bd8
- Fascia: 396 partite; vince il Bianco 46.0%, patta 8.6%, vince il Nero 45.5%
- Mosse più giocate: Rb1 90.9%, Nb3 8.8%, Rd1 0.3%
- Avversario: **Rb1** (90.9%, 360 partite, solida) — DA SPIEGARE
  - Base (mossa): La torre si toglie dall'attacco della donna in b2: in b1 è al sicuro, e da lì attacca la donna in b2, che vale più della torre [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: La torre si toglie dall'attacco della donna in b2: in b1 è al sicuro, e da lì attacca la donna in b2, che vale più della torre [[f:1]][[f:2]]. Da b1 la torre controlla una colonna senza pedoni del Bianco [[f:3]]. Spostando la torre, il Bianco rinuncia all'arrocco dalla parte della donna [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4b3]], è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a1b1]] compare nel 90,2% delle partite [[f:8]]. Aspettati [[l:Q:b2a3]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 99,6% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b1","attaccante":"b2","con":"q","da":"a1","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [2] {"kind":"attacca","params":{"casa":"b2","con":"r","da":"b1","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [3] {"kind":"colonna","params":{"casa":"b1","colonna":"b","tipo":"semiaperta"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [4] {"kind":"perde-arrocco","params":{"lato":"lungo","pezzo":"r"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"effetto","uci":"a1b1"} [5] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","type":"migliore","uci":"a1b1"} [7] {"a":"a1b1","b":"d4b3","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":90.22801302931596,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"a1b1"} [9] {"level":4,"percent":99.63898916967509,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b2a3"} [10] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"b2a3"}

## Posizione 243: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: Qa3 f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 O-O
  - +1.99: Nxe4 Rxb2 Nxd2 Kxd2 d5 Bh4 Bd6 Bg3 b5 Bd3
  - +4.17: Qxb1+ Nxb1 Nxe4 Qa5 Nxg5 Qc7 Nd7 fxg5 d5 h4
  - +6.25: Qxc3 Qxc3 Nbd7 Bxf6 gxf6 Bxa6 Be7 Bb5 Bd8 O-O
  - +6.72: Qxa2 Nxa2 Be7 Nc3 Nbd7 g3 O-O Bg2 a5 Rb5
- Fascia: 360 partite; vince il Bianco 45.3%, patta 8.6%, vince il Nero 46.1%
- Mosse più giocate: Qa3 100.0%
- La tua mossa: **Qa3** (regola: identita) — DA SPIEGARE
  - Base (mossa): Così la donna si toglie dall'attacco della torre in b1 e in a3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Così la donna si toglie dall'attacco della torre in b1 e in a3 è al sicuro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f6e4]], che resta più indietro [[f:4]][[f:5]]. [[l:P:b2a3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,6% delle partite [[f:6]]. Aspettati [[l:Q:f4f5]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 30,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a3","attaccante":"b1","con":"r","da":"b2","pezzo":"q"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"b2a3"} [2] {"openingId":"8e140f7b1c","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"nome"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"b2a3"} [5] {"a":"b2a3","b":"f6e4","distacco":"sensibile","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":99.63898916967509,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b2a3"} [7] {"level":4,"percent":30.852994555353902,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4f5"} [8] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4f5"}

## Posizione 252: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - 0.00: f5 Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 O-O O-O
  - 0.00: e5 dxe5 fxe5 h6 Bh4 g5 exf6 gxh4 Be2 Qa5
  - 0.00: Be2 Be7 e5 dxe5 fxe5 Nfd7 Rb3 Bxg5 Qxg5 Qa5
- Fascia: 360 partite; vince il Bianco 45.3%, patta 8.6%, vince il Nero 46.1%
- Mosse più giocate: f5 40.6%, e5 31.1%, Bxf6 11.9%, Be2 7.5%, Bc4 4.4%
- Avversario: **f5** (40.6%, 146 partite, solida) — DA SPIEGARE
  - Base (mossa): La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La casa f4 si libera e si allunga la linea davanti all'alfiere in g5 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:f4f5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 30,9% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 39,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f8e7]] [[f:7]], che difende il cavallo in f6 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bg5"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"effetto","uci":"f4f5"} [2] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f4f5"} [4] {"a":"f4f5","b":"e4e5","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":30.852994555353902,"pos":"rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f4f5"} [6] {"level":4,"percent":39.411764705882355,"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"}

## Posizione 261: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. f5

- FEN: `rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - 0.00: Be7 fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7 Bxe6 Nc5 Bb3
  - +0.12: Nc6 fxe6 fxe6 Nxc6 bxc6 Be2 Be7 e5 dxe5 Bxf6
  - +0.35: b5 fxe6 Bxe6 Bxf6 gxf6 Nd5 Qc5 Nb3 Qa7 Nxf6+
- Fascia: 146 partite; vince il Bianco 46.6%, patta 12.3%, vince il Nero 41.1%
- Mosse più giocate: Nc6 57.5%, Be7 28.8%, e5 4.8%, h6 4.1%, Qa5 1.4%
- La tua mossa: **Be7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): L'alfiere esce in e7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in e7 e da lì difende il cavallo in f6, che l'alfiere in g5 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f8e7]] si gioca nel 32,9% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f5e6]], compare nel 78,6% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"difende","params":{"attaccante":"g5","casa":"f6","chi":"b","con":"b","da":"e7","pezzo":"n","stato":"attaccato"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"effetto","uci":"f8e7"} [4] {"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"migliore","uci":"f8e7"} [6] {"a":"f8e7","b":"b8c6","distacco":"minimo","pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":32.94117647058823,"pos":"rnb1kb1r/1p3ppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R b Kkq -","type":"frequenza","uci":"f8e7"} [8] {"level":4,"percent":78.57142857142857,"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","top":true,"type":"frequenza","uci":"f5e6"} [9] {"pos":"rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -","type":"migliore","uci":"f5e6"}

## Posizione 270: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. Nc3 cxd4 5. Nxd4 a6 6. Bg5 e6 7. f4 Qb6 8. Qd2 Qxb2 9. Rb1 Qa3 10. f5 Be7

- FEN: `rnb1k2r/1p2bppp/p2ppn2/5PB1/3NP3/q1N5/P1PQ2PP/1R2KB1R w Kkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.07: fxe6 Bxe6 Nxe6 fxe6 Bc4 Nbd7 Bxe6 Nc5 Bb3 Rc8
  - -0.39: Be2 e5 Nb3 Nbd7 O-O b5 Qe1 d5 exd5 O-O
  - -0.52: Bd3 e5 Nb3 Nbd7 Qe2 d5 Bxf6 Nxf6 Nxd5 O-O
  - -0.54: Bc4 e5 Nb3 Nbd7 O-O Rb8 Qe1 b5 Bc1 Qb4
  - -0.61: Be3 b5 Bd3 b4 Rb3 Qa5 fxe6 fxe6 Nd1 e5
- Fascia: 42 partite; vince il Bianco 54.8%, patta 9.5%, vince il Nero 35.7%
- Mosse più giocate: fxe6 95.2%, Bc4 2.4%, Be2 2.4%
- Fine della linea: dati-insufficienti
