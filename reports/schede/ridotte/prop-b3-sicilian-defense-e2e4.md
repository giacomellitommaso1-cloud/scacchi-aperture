# Scheda dei fatti (ridotta: linea principale ed errori utili): Sicilian Defense (Nero, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b3-sicilian-defense-e2e4` (altra), albero `b3-sicilian-defense-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 16
- Metriche: solidità -13 cp, popolarità 14.3%, posizioni da imparare 36, copertura alla mossa 5 11.7%, S 0.17, T 0.00
- Pro: Meno da studiare: le posizioni da imparare sono 36, contro 50 di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":36} [2] {"metric":"theoryLoad","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":50}
- Contro: Scelta meno comune: i giocatori della tua fascia fanno queste mosse di partenza con una frequenza del 14%, contro una del 50% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.1425626640405549} [2] {"metric":"popularity","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.4980530010649465}
- Contro: Meno prevedibile: solo il 12% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 21% di «Rispondere 1...e5 a 1.e4» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b3-sicilian-defense-e2e4","type":"metrica","value":0.11659676685818371} [2] {"metric":"coverage5","treeId":"b3-king-s-pawn-game-e2e4","type":"metrica","value":0.2071792776590041}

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
- `explorer-l3`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:22:19.131Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l3`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:22:19.131Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 73748576 partite; vince il Bianco 49.5%, patta 4.3%, vince il Nero 46.2%
- Mosse più giocate: e4 65.5%, d4 23.9%, c4 2.6%, Nf3 2.4%, e3 1.2%
- Avversario: **e4** (65.5%, 48306652 partite, solida) — DA SPIEGARE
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
- Fascia: 48306652 partite; vince il Bianco 49.3%, patta 4.2%, vince il Nero 46.5%
- Mosse più giocate: e5 49.8%, c5 14.3%, e6 8.9%, c6 8.6%, d5 8.0%
- La tua mossa: **c5** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il Nero non copia il Bianco: il pedone in c5 controlla la casa d4 da fuori [[f:1]]. È l'inizio della Difesa Siciliana («Sicilian Defense») [[f:2]].
  - Approfondita: Invece di mettere un pedone davanti a quello avversario, il Nero usa quello di lato per controllare d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:3]]. Il Bianco risponde più spesso con [[l:Q:g1f3]] [[f:4]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:Q:g1f3 d7d6]], che controlla la casa e5 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 2: 1. e4 c5

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
  - +0.27: Nc3 d6 Nf3 e5 Bc4 Be7 d3 Nc6 O-O Nf6
  - +0.07: Be2 Nc6 Nf3 Nf6 Nc3 e5 O-O Be7 Re1 O-O
- Fascia: 6875548 partite; vince il Bianco 46.8%, patta 4.2%, vince il Nero 49.0%
- Mosse più giocate: Nf3 49.7%, Bc4 15.4%, d4 7.9%, Nc3 7.2%, c3 6.8%
- Avversario: **Nf3** (49.7%, 3417483 partite, solida) — DA SPIEGARE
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
- Fascia: 3443643 partite; vince il Bianco 47.5%, patta 4.3%, vince il Nero 48.1%
- Mosse più giocate: Nc6 48.0%, d6 26.2%, e6 15.4%, g6 4.7%, a6 3.2%
- La tua mossa: **d6** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:Q:f1c4 g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":2,"percent":32.55593877564479,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":2,"percent":30.268928178107213,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 8: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 911450 partite; vince il Bianco 46.8%, patta 4.6%, vince il Nero 48.6%
- Mosse più giocate: d4 41.0%, Bc4 24.7%, Nc3 9.6%, c3 9.4%, Bb5+ 6.6%
- Avversario: **d4** (41.0%, 373338 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco spinge in d4: il pedone occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:3]].
  - Approfondita: Ecco la spinta al centro del Bianco: pedone in d4, con un occhio su e5 [[f:1]][[f:2]]. Lasciando d2, apre anche la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. La tua mossa è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:7]][[f:3]]. L'analisi avrebbe messo un filo più su [[l:P:b1c3]]: differenza minima [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 13: 1. e4 c5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.28: cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4 Bg5 h6 Bh4
  - +0.93: Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2 Nc6 Nb3
  - +0.94: Nd7 d5 g6 Nc3 Bg7 Be2 Ne5 Nxe5 Bxe5 O-O
  - +0.98: Qa5+ Bd2 Qc7 dxc5 Qxc5 Nc3 Nf6 Be3 Qa5 Nd2
- Fascia: 376453 partite; vince il Bianco 48.2%, patta 4.6%, vince il Nero 47.2%
- Mosse più giocate: cxd4 93.3%, Nf6 1.6%, Nc6 1.2%, b6 0.9%, Bg4 0.9%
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
- Fascia: 6020 partite; vince il Bianco 50.0%, patta 4.6%, vince il Nero 45.4%
- Mosse più giocate: dxc5 37.0%, Nc3 35.8%, e5 11.8%, Bd3 4.4%, Bb5+ 2.9%
- Avversario: **dxc5** (37.0%, 2228 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende il pedone in c5, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f6e4]] [[f:2]].
  - Approfondita: Il pedone bianco lascia d4 e prende in c5 [[f:1]]. Tranquillo: quel pedone si può riprendere [[f:1]]. La tua mossa è [[l:Q:f6e4]]: il cavallo se la prende prima con il pedone in e4 [[f:5]]. La prima scelta dell'analisi per il Bianco era [[l:P:b1c3]], con una differenza minima [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4c5"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"d4c5","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"}

## Posizione 37: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.26: Nxe4 cxd6 Nc6 Be3 Nxd6 Nc3 g6 Nb5 Bg7 c3
  - +0.45: Qa5+ Bd2 Qxc5 Nc3 g6 Be3 Qa5 Nd2 Bg7 Nb3
  - +1.34: Nc6 Nc3 Qa5 cxd6 Nxe4 Qd5 Nxc3 Qxa5 Nxa5 Bd2
  - +1.54: Nbd7 Nc3 Nxc5 e5 Nfe4 Nxe4 Nxe4 Qd5 Nc5 exd6
  - +1.85: e6 Nc3 Qa5 cxd6 Nxe4 Qd3 Nxd6 Bf4 Qb4 Qd4
- Fascia: 2220 partite; vince il Bianco 49.2%, patta 4.9%, vince il Nero 45.9%
- Mosse più giocate: Nxe4 57.4%, Qa5+ 24.9%, dxc5 11.3%, Nc6 2.7%, d5 0.9%
- La tua mossa: **Nxe4** (regola: identita) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il pedone in e4 e il materiale torna uguale [[f:1]]. Da lì attacca il pedone in c5, che non ha difensori [[f:2]].
  - Approfondita: Il cavallo arriva al centro e il materiale torna uguale [[f:1]]. Da e4 punta il pedone in c5, senza difesa [[f:2]], e intanto difende il pedone in d6 [[f:3]]. C'è anche [[l:P:d8a5]], poco indietro per l'analisi [[f:4]][[f:5]]. Per il Bianco una possibile continuazione è [[l:Q:c5d6]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"e4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"kind":"difende","params":{"attaccante":"c5","casa":"d6","chi":"p","con":"n","da":"e4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [5] {"a":"f6e4","b":"d8a5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/2P5/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"}

## Posizione 47: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4

- FEN: `rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.29: cxd6 Nc6 Be3 e5 Bd3 Nxd6 Nc3 Be7 Qe2 O-O
  - 0.00: Bb5+ Nc6 cxd6 Nxd6 Ba4 b5 Bb3 e6 O-O Be7
  - -0.09: Be3 Nxc5 Bxc5 dxc5 Qxd8+ Kxd8 Nc3 e6 O-O-O+ Nd7
  - -0.22: b4 e6 Bb2 dxc5 Qxd8+ Kxd8 Bd3 Nf6 b5 Nbd7
  - -0.32: Nc3 Nxc5 Be3 Ne6 h4 h5 Bb5+ Bd7 O-O Nc6
- Fascia: 1274 partite; vince il Bianco 43.6%, patta 5.8%, vince il Nero 50.5%
- Mosse più giocate: cxd6 82.4%, Bb5+ 5.5%, Be3 3.0%, Bc4 1.9%, Bd3 1.4%
- Avversario: **cxd6** (82.4%, 1050 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende il pedone in d6, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:b8c6]] [[f:2]][[f:3]].
  - Approfondita: Il pedone bianco da c5 prende in d6 [[f:1]]. Potresti riprendere subito in d6, ma la tua mossa è [[l:Q:b8c6]], con il cavallo che entra in gioco [[f:1]][[f:2]][[f:3]]. Con quella mossa esce un cavallo [[f:3]]. Per l'analisi il Bianco aveva anche [[l:P:f1b5]], poco indietro [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c5d6"} [2] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c5d6"} [5] {"a":"c5d6","b":"f1b5","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p4/2P5/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"}

## Posizione 57: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6

- FEN: `rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.23: Nc6 Be3 Nxd6 Nc3 e5 Bd3 Be7 Qe2 O-O Rd1
  - +0.39: Nxd6 Bf4 Nc6 Nc3 g6 Nb5 Bg4 Nxd6+ exd6 Be2
  - +0.52: Qxd6 Qxd6 Nxd6 Nc3 Nc6 Nd5 Kd7 Bf4 e6 Nc3
  - +0.56: a6 Qe2 Nxd6 Nc3 Nc6 Bf4 f6 O-O-O e5 Be3
  - +0.72: Bf5 Nd4 Bd7 dxe7 Bxe7 Bd3 Nf6 Nc3 Nc6 Be3
- Fascia: 1050 partite; vince il Bianco 45.0%, patta 5.9%, vince il Nero 49.0%
- Mosse più giocate: Nxd6 41.6%, Nc6 32.2%, Qxd6 14.9%, exd6 5.1%, Qb6 4.2%
- La tua mossa: **Nc6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo cavallo esce in c6 e controlla le case d4 ed e5 [[f:1]][[f:2]]. Così il centro ha un guardiano in più [[f:2]].
  - Approfondita: Prima lo sviluppo: il cavallo in c6 guarda il centro [[f:1]][[f:2]]. L'alternativa [[l:P:e4d6]] resta poco indietro [[f:3]][[f:4]]. Il Bianco può rispondere con [[l:Q:c1e3]] [[f:5]]. Da e3 il pezzo appena uscito difende il pedone in f2 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [4] {"a":"b8c6","b":"e4d6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3P4/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 62: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6

- FEN: `r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.20: Be3 Qxd6 Nbd2 Nf6 Nc4 Qxd1+ Rxd1 e6 Nd6+ Bxd6
  - +0.15: dxe7 Qxd1+ Kxd1 Bxe7 Be3 O-O a3 Rd8+ Kc1 Be6
  - 0.00: c3 Nxd6 Na3 e5 Be3 f6 Qc2 Be6 O-O-O Qa5
  - 0.00: a4 Qxd6 Qxd6 Nxd6 Na3 e5 Be3 f6 Nb5 Nxb5
  - 0.00: Nbd2 Nxd6 Nc4 e5 Be3 Be6 Nxd6+ Bxd6 Ng5 Bd5
- Fascia: 361 partite; vince il Bianco 35.2%, patta 3.6%, vince il Nero 61.2%
- Mosse più giocate: dxe7 26.9%, Bd3 24.4%, Bb5 23.0%, Nc3 6.1%, Bf4 4.4%
- Avversario: **dxe7** (26.9%, 97 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Bianco prende il pedone in e7, e tu puoi riprenderlo [[f:1]]. La tua risposta è lo scambio [[l:Q:d8d1]] [[f:2]].
  - Approfondita: Il pedone bianco prosegue la corsa e prende il pedone in e7 [[f:1]]. Lasciando d6, apre la strada alla donna bianca in d1 [[f:3]]. La tua mossa è [[l:Q:d8d1]], che dà scacco al re [[f:6]]. Appena sopra, per l'analisi, c'era [[l:P:c1e3]] [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d6e7"} [2] {"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d6e7"} [4] {"pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [5] {"a":"c1e3","b":"d6e7","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2nP4/8/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"}

## Posizione 67: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7

- FEN: `r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.10: Qxd1+ Kxd1 Bxe7 Be3 O-O a3 Rd8+ Kc1 Bg4 Bd3
  - +0.89: Bxe7 Qxd8+ Bxd8 Nbd2 Bf5 Nxe4 Bxe4 c3 Bd5 Be2
  - +0.89: Bxe7 Qxd8+ Bxd8 Nbd2 Bf5 Nxe4 Bxe4 c3 Bd5 Be2
  - +0.91: Qxe7 Be2 Qf6 O-O Be7 Nbd2 Nxd2 Qxd2 O-O c3
  - +0.91: Qxe7 Be2 Qf6 O-O Be7 Nbd2 Nxd2 Qxd2 O-O c3
- Fascia: 96 partite; vince il Bianco 32.3%, patta 5.2%, vince il Nero 62.5%
- Mosse più giocate: Qxd1+ 95.8%, Bxe7 3.1%, Qxe7 1.0%
- La tua mossa: **Qxd1+** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La tua donna prende la donna in d1 con scacco [[f:1]][[f:2]]. Il Bianco può riprendere [[f:1]].
  - Approfondita: Scambio di donne, e con lo scacco [[f:1]][[f:2]]. L'analisi preferisce il cambio a [[l:P:f8e7]], che resta più indietro [[f:3]][[f:4]]. Le donne escono di scena insieme [[f:1]]. Il Bianco ha la mossa di re [[l:Q:e1d1]] per rispondere [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"q","preso":"q","riprende":"si"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [2] {"kind":"scacco","params":{"da":"d1","pezzo":"q"},"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8d1"} [3] {"pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d8d1"} [4] {"a":"d8d1","b":"f8e7","distacco":"sensibile","pos":"r1bqkb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"}

## Posizione 68: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+

- FEN: `r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.15: Kxd1 Bxe7 Be3 O-O Kc1 Rd8 a3 Be6 Bd3 Nf6
- Fascia: 88 partite; vince il Bianco 33.0%, patta 5.7%, vince il Nero 61.4%
- Mosse più giocate: Kxd1 100.0%
- Avversario: **Kxd1** (100.0%, 88 partite, solida) — DA SPIEGARE
  - Base (mossa): Il re bianco prende la donna in d1 e così esce dallo scacco [[f:1]][[f:2]]. Muovendosi rinuncia all'arrocco da entrambe le parti [[f:3]].
  - Approfondita: Il Bianco prende la donna con il re [[f:1]][[f:2]]. Il prezzo: addio arrocco, corto e lungo [[f:3]]. La tua mossa è [[l:Q:f8e7]], con l'alfiere che prende il pedone in e7 [[f:5]]. È anche la scelta dell'analisi per il Bianco [[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d1","conto":"","pezzo":"k","preso":"q","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [2] {"kind":"para-scacco","params":{"a":"d1","modo":"re-prende","pezzo":"k"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [3] {"kind":"perde-arrocco","params":{"lato":"entrambi","pezzo":"k"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"effetto","uci":"e1d1"} [4] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBqKB1R w KQkq -","type":"migliore","uci":"e1d1"} [5] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"}

## Posizione 69: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1

- FEN: `r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.21: Bxe7 Be3 O-O a3 Bf6 Kc1 Bf5 Bd3 Bg6 Rd1
  - +1.02: Nxe7 Bb5+ Nc6 Re1 Bf5 Be3 O-O-O+ Ke2 Bb4 c3
  - +1.14: Nxf2+ Ke1 Nxh1 exf8=Q+ Rxf8 Bd3 Bg4 Bd2 O-O-O Bc3
  - +1.44: Kxe7 Be3 Nf6 Bc4 Ng4 Re1 Nxe3+ Rxe3+ Kf6 Nbd2
  - +4.75: f5 exf8=Q+ Rxf8 Ke1 Be6 Be3 O-O-O Nbd2 Nf6 Bd3
- Fascia: 87 partite; vince il Bianco 33.3%, patta 5.7%, vince il Nero 60.9%
- Mosse più giocate: Bxe7 79.3%, Nxf2+ 20.7%
- La tua mossa: **Bxe7** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il tuo alfiere prende il pedone in e7 ed entra in gioco [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Il pedone che era arrivato fino a e7 sparisce, e l'alfiere intanto si sviluppa [[f:1]][[f:2]]. Ti avvicini anche all'arrocco corto [[f:3]]. L'analisi la preferisce a [[l:P:c6e7]], che resta più indietro [[f:4]][[f:5]]. Il Bianco può continuare con [[l:Q:c1e3]] [[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e7","conto":"","pezzo":"b","preso":"p","riprende":"no"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [2] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"effetto","uci":"f8e7"} [4] {"pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c6e7","distacco":"sensibile","pos":"r1b1kb1r/pp2Pppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R b kq -","secondo":true,"type":"confronto"} [6] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"migliore","uci":"c1e3"}

## Posizione 70: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7

- FEN: `r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.06: Be3 O-O Nbd2 Rd8 a3 Nxd2 Nxd2 Bf5 c3 Ne5
  - -0.10: Ke1 O-O c3 Nc5 Nbd2 Re8 Nb3 Bf6+ Kd1 Rd8+
  - -0.62: Ke2 O-O Be3 Rd8 Nbd2 Nc5 Kd1 a6 Bc4 Bf5
  - -1.74: Rg1 Nxf2+ Ke2 Ne4 Be3 Bf5 g4 Bg6 Nc3 Nxc3+
  - -6.27: Bd3 Nxf2+ Ke2 Nxh1 Be3 O-O Nc3 Nb4 Rxh1 Nxd3
- Fascia: 68 partite; vince il Bianco 36.8%, patta 5.9%, vince il Nero 57.4%
- Mosse più giocate: Be3 63.2%, Ke1 13.2%, Ke2 11.8%, Bb5 5.9%, Bd3 2.9%
- Avversario: **Be3** (63.2%, 43 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco esce in e3 e difende il pedone in f2, attaccato dal cavallo in e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:e8g8]] [[f:3]][[f:4]].
  - Approfondita: L'alfiere in e3 entra in gioco e protegge il pedone in f2 [[f:1]][[f:2]]. Da e3 controlla anche la casa d4 [[f:5]]. La tua mossa è [[l:Q:e8g8]]: arrocco corto, con il re in g8 [[f:3]][[f:4]]. Per l'analisi il Bianco aveva anche [[l:P:d1e1]], poco indietro rispetto all'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [2] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [3] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"migliore","uci":"e8g8"} [4] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"effetto","uci":"e8g8"} [5] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"b"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"effetto","uci":"c1e3"} [6] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","type":"migliore","uci":"c1e3"} [7] {"a":"c1e3","b":"d1e1","distacco":"piccolo","pos":"r1b1k2r/pp2bppp/2n5/8/4n3/5N2/PPP2PPP/RNBK1B1R w kq -","secondo":true,"type":"confronto"}

## Posizione 71: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7 8. Be3

- FEN: `r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.18: O-O a3 Rd8+ Kc1 Na5 Nbd2 Bf5 Nd4 Bg6 Bd3
  - +0.37: Bf6 Kc1 Bf5 Nbd2 Nxd2 Bxd2 O-O Bc3 Bxc3 bxc3
  - +0.43: Bg4 Bd3 O-O-O Nd2 Nxd2 Kxd2 Bf6 Kc1 Nb4 Bc4
  - +0.44: Bf5 Bd3 Rd8 Ke2 O-O Nc3 Nxc3+ bxc3 Be6 Rhd1
  - +0.48: Be6 Nbd2 O-O-O Kc1 Nxd2 Bxd2 Bf5 Bb5 Be4 Re1
- Fascia: 43 partite; vince il Bianco 44.2%, patta 9.3%, vince il Nero 46.5%
- Mosse più giocate: O-O 76.7%, Bg4 9.3%, Be6 4.7%, Nb4 2.3%, Bf5 2.3%
- La tua mossa: **O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Arrocco corto: il re in g8 e la torre in f8 [[f:1]]. Il re lascia il centro.
  - Approfondita: Con l'arrocco il re si sposta di lato e la torre si attiva in f8 [[f:1]]. Una sola mossa e hai sistemato re e torre [[f:1]]. C'è anche [[l:P:e7f6]], poco indietro per l'analisi [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:a2a3]] [[f:4]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","type":"migliore","uci":"e8g8"} [3] {"a":"e8g8","b":"e7f6","distacco":"piccolo","pos":"r1b1k2r/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R b kq -","secondo":true,"type":"confronto"} [4] {"pos":"r1b2rk1/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R w - -","type":"migliore","uci":"a2a3"}

## Posizione 72: 1. e4 c5 2. Nf3 d6 3. d4 Nf6 4. dxc5 Nxe4 5. cxd6 Nc6 6. dxe7 Qxd1+ 7. Kxd1 Bxe7 8. Be3 O-O

- FEN: `r1b2rk1/pp2bppp/2n5/8/4n3/4BN2/PPP2PPP/RN1K1B1R w - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.23: a3 Rd8+ Kc1 Be6 Nbd2 Nxd2 Nxd2 Rac8 c3 Na5
  - +0.22: Kc1 Bf5 a3 Bf6 Bd3 Bg6 Rd1 Na5 Nbd2 Nxd2
  - +0.19: Bd3 Nc5 Bc4 Bf5 Kc1 Rfd8 Rd1 Nb4 Rxd8+ Rxd8
  - +0.15: Bb5 Rd8+ Ke2 Nd6 Nc3 Bf6 Bd3 Be6 Ng5 Bc4
  - +0.12: Bc4 Bg4 Kc1 Rfd8 Re1 Bxf3 gxf3 Nxf2 a4 Nh3
- Fascia: 33 partite; vince il Bianco 42.4%, patta 12.1%, vince il Nero 45.5%
- Mosse più giocate: Bd3 63.6%, Nbd2 18.2%, Bb5 12.1%, a3 3.0%, c3 3.0%
- Fine della linea: dati-insufficienti
