# Scheda dei fatti (ridotta: linea principale ed errori utili): Sicilian Defense (Nero, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b2-sicilian-defense-e2e4` (classica-tattica), albero `b2-sicilian-defense-e2e4`
- Mosse da spiegare (segnate DA SPIEGARE): 14
- Metriche: solidità -13 cp, popolarità 7.7%, posizioni da imparare 21, copertura alla mossa 5 3.2%, S 0.21, T 0.03
- Contro: Scelta meno comune: i giocatori da 1000 a 1399 fanno queste mosse di partenza con una frequenza dell'8%, contro una del 60% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b2-sicilian-defense-e2e4","type":"metrica","value":0.07667651391690104} [2] {"metric":"popularity","treeId":"b2-king-s-pawn-game-e2e4","type":"metrica","value":0.600237314154908}
- Contro: Meno prevedibile: solo il 3% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 16% di «Rispondere 1...e5 a 1.e4» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b2-sicilian-defense-e2e4","type":"metrica","value":0.03234844586458836} [2] {"metric":"coverage5","treeId":"b2-king-s-pawn-game-e2e4","type":"metrica","value":0.1583041145372115}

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
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l2`: scripts/data-repertori.ts, scaricata il 2026-12-18T01:37:51.196Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
- Avversario: **e4** (68.8%, 38973655 partite, solida) — DA SPIEGARE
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
- Fascia: 38973655 partite; vince il Bianco 50.3%, patta 4.0%, vince il Nero 45.7%
- Mosse più giocate: e5 60.0%, d5 9.5%, c5 7.7%, e6 6.6%, c6 6.4%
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
- Fascia: 2980059 partite; vince il Bianco 46.6%, patta 3.7%, vince il Nero 49.7%
- Mosse più giocate: Nf3 40.9%, Bc4 19.0%, d4 11.7%, Nc3 9.3%, c3 3.8%
- Avversario: **Nf3** (40.9%, 1218378 partite, solida) — DA SPIEGARE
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
- Fascia: 1229375 partite; vince il Bianco 48.1%, patta 3.7%, vince il Nero 48.2%
- Mosse più giocate: Nc6 47.5%, d6 24.2%, e6 13.8%, g6 5.2%, a6 2.8%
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
- Fascia: 303278 partite; vince il Bianco 47.2%, patta 3.9%, vince il Nero 48.9%
- Mosse più giocate: Bc4 32.6%, d4 30.3%, Nc3 16.0%, Bb5+ 6.8%, c3 5.1%
- Avversario: **Bc4** (32.6%, 98735 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco si mette in c4, guarda d5 e libera la strada all'arrocco [[f:1]][[f:2]][[f:3]]. Tu rispondi con [[l:Q:g8f6]] e vai sul pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove controlla la casa d5 [[f:1]][[f:2]]. Ora tra il re e la torre non restano pezzi e l'arrocco corto è pronto [[f:3]]. La risposta del repertorio è [[l:Q:g8f6]]: il cavallo esce e attacca e4, che nessun pezzo protegge [[f:5]][[f:4]]. È anche la mossa più giocata qui [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [6] {"level":2,"percent":33.943120558686594,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}

## Posizione 11: 1. e4 c5 2. Nf3 d6 3. Bc4

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nc3 e6 O-O a6 d4 cxd4 Nxd4 Be7 a4
  - +0.13: e6 O-O Nf6 Re1 Nc6 Bf1 Be7 c3 e5 d4
  - +0.23: a6 O-O Nf6 Re1 e6 Bf1 Be7 c3 O-O d4
  - +0.28: Nc6 d4 cxd4 Nxd4 e5 Nf3 Be6 Bd5 Nf6 c4
  - +0.33: g6 d4 cxd4 Nxd4 Bg7 Be3 Nf6 f3 d5 Bb5+
- Fascia: 130592 partite; vince il Bianco 46.8%, patta 3.7%, vince il Nero 49.5%
- Mosse più giocate: Nf6 33.9%, Nc6 21.3%, e6 19.0%, g6 5.9%, a6 5.6%
- La tua mossa: **Nf6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f6 e attacca subito il pedone in e4, che nessuno protegge [[f:1]]. Il Nero sviluppa e nello stesso tempo mette il Bianco al lavoro [[f:2]].
  - Approfondita: Il cavallo in f6 attacca il pedone in e4 e guarda anche la casa d5 [[f:1]][[f:3]]. Il Bianco può proteggere quel pedone con [[l:Q:b1c3]] o con [[l:Q:d2d3]] [[f:4]][[f:5]][[f:6]][[f:7]]. Occhio anche a [[l:Q:f3g5]], che attacca il pedone in f7 [[f:9]]. Se il Bianco gioca [[l:Q:f3g5]], una possibile continuazione è [[l:rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:e7e6]] [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"level":3,"percent":29.442465591270565,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [5] {"level":3,"percent":32.197316172909915,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [7] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [8] {"level":3,"percent":14.574881358485692,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"f3g5"} [9] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [10] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p3N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 17: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.07: Nc3 a6 d4 cxd4 Nxd4 e6 O-O Be7 a4 Nc6
  - 0.00: c3 Nxe4 Qa4+ Nd7 Bxf7+ Kxf7 Qxe4 Nf6 Qc4+ e6
  - -0.02: Qe2 Nc6 h3 g6 O-O Bg7 Rd1 O-O d4 cxd4
  - -0.05: d3 e6 O-O Be7 a4 Nc6 Bb3 Na5 Ba2 a6
  - -0.13: Bb5+ Bd7 Bxd7+ Qxd7 d3 e6 h3 Be7 Bf4 Nc6
- Fascia: 44934 partite; vince il Bianco 45.6%, patta 3.7%, vince il Nero 50.7%
- Mosse più giocate: Nc3 28.1%, Ng5 25.3%, d3 24.5%, O-O 7.2%, e5 5.9%
- Avversario: **Nc3** (28.1%, 12627 partite, solida) — DA SPIEGARE
  - Base (mossa): Il cavallo in c3 protegge il pedone in e4 e controlla d5 [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:e7e6]], che sorveglia d5 con un pedone [[f:4]].
  - Approfondita: Esce il secondo cavallo, in c3: serve a difendere e4 e a guardare d5 [[f:1]][[f:2]][[f:3]]. Molti giocatori qui fanno [[l:Q:g7g6]], ma è un errore [[f:5]][[f:6]]. Il guaio si vede in [[l:rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -:e4e5]], con il pedone bianco che avanza [[f:7]]. Tu invece gioca [[l:Q:e7e6]], con il pedone che controlla d5 [[f:4]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [5] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [7] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"migliore","uci":"e4e5"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 23: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: e6 d4 cxd4 Nxd4 Be7 a4 O-O O-O Nc6 Be3
  - 0.00: a6 d4 cxd4 Nxd4 e6 a4 Nc6 Be3 Be7 O-O
  - +0.21: Qc7 O-O a6 Nd5 Nxd5 exd5 g6 Be2 Bg7 d4
- Fascia: 29987 partite; vince il Bianco 45.5%, patta 4.0%, vince il Nero 50.5%
- Mosse più giocate: g6 37.5%, e6 20.2%, Nc6 14.9%, a6 12.1%, Bg4 5.7%
- La tua mossa: **e6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. Meglio di [[l:P:g7g6]], la scelta più popolare, che per l'analisi è un errore [[f:2]][[f:3]][[f:4]].
  - Approfondita: Da e6 il pedone si mette di guardia alla casa d5 [[f:1]]. Se ti viene voglia di [[l:P:g7g6]], sappi che è la mossa più giocata qui ma che l'analisi la giudica un errore [[f:2]][[f:3]]. Il Bianco può continuare con [[l:Q:d2d3]] [[f:5]]. Anche quel pedone dà un difensore a e4 [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"level":2,"percent":37.4862440390836,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [3] {"minCp":58,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"perdita","uci":"g7g6"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"level":2,"percent":36.38965653375444,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"}

## Posizione 29: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.13: d4 cxd4 Nxd4 a6 a4 Be7 O-O O-O Be3 Nc6
  - +0.04: a4 Nc6 d4 d5 exd5 exd5 Bb5 Be7 O-O O-O
  - 0.00: Be2 a6 d4 cxd4 Nxd4 Qc7 a4 b6 f4 Bb7
  - 0.00: O-O a6 d4 b5 Bd3 cxd4 Nxd4 Be7 a4 b4
- Fascia: 10132 partite; vince il Bianco 43.7%, patta 4.1%, vince il Nero 52.2%
- Mosse più giocate: d3 36.4%, O-O 28.1%, d4 17.5%, e5 8.9%, Ng5 2.2%
- Avversario: **d3** (36.4%, 3687 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d3 protegge il pedone in e4, attaccato dal cavallo in f6 [[f:1]]. La risposta è [[l:Q:a7a6]], che toglie al cavallo bianco la casa b5 [[f:2]].
  - Approfondita: Il Bianco difende e4 con un pedone [[f:1]]. Lasciando d2, dà anche più spazio al suo alfiere in c1 [[f:3]]. La mossa del repertorio è [[l:Q:a7a6]]: il pedone controlla b5, dove il cavallo in c3 non potrà più stare tranquillo [[f:2]]. Molti però preferiscono [[l:Q:f8e7]] [[f:5]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"a7a6"} [3] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","type":"effetto","uci":"d2d3"} [4] {"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"level":2,"percent":36.68331252600915,"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"}

## Posizione 35: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3

- FEN: `rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - -0.19: a6 a4 Be7 O-O Nc6 Re1 h6 h3 O-O Bb3
  - -0.13: Be7 a4 a6 O-O Nc6 h3 O-O Re1 h6 Bb3
  - -0.09: Bd7 O-O Nc6 d4 cxd4 Nxd4 Be7 Be3 a6 Bd3
  - -0.08: Nc6 d4 cxd4 Nxd4 Be7 O-O O-O Be3 Qc7 Bd3
  - -0.05: Qc7 a4 a6 O-O Be7 h3 b6 Ba2 Bb7 Re1
- Fascia: 4806 partite; vince il Bianco 43.4%, patta 4.0%, vince il Nero 52.6%
- Mosse più giocate: Be7 36.7%, a6 20.2%, Nc6 15.4%, d5 10.9%, g6 9.5%
- La tua mossa: **a6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in a6 toglie al cavallo in c3 la casa b5 [[f:1]]. Un passettino che gli chiude una porta in faccia [[f:1]].
  - Approfondita: Il pedone avanza di un passo sul bordo e controlla la casa b5: il cavallo in c3 lì non può più fermarsi senza farsi prendere [[f:1]]. Una risposta possibile è [[l:Q:c1g5]], che inchioda il cavallo in f6 alla donna [[f:2]][[f:3]]. Niente paura: l'alfiere si può subito disturbare. Se il Bianco gioca [[l:Q:c1g5]], la tua mossa è [[l:rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -:h7h6]] [[f:4]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"level":2,"percent":38,"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [3] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1g5"} [4] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"h7h6"}

## Posizione 37: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.11: a3 b5 Ba2 Nbd7 O-O Bb7 Re1 Be7 Ne2 O-O
  - -0.17: a4 Nc6 O-O Be7 h3 h6 Re1 O-O Bb3 Na5
  - -0.17: Bb3 Nc6 Ne2 Na5 c3 Nxb3 axb3 Be7 Ng3 b5
  - -0.24: Ne2 b5 Bb3 Qc7 Ng3 Be7 Qe2 O-O O-O Nc6
  - -0.29: O-O b5 Bb3 Be7 Ne2 Qc7 c3 Bb7 Bc2 c4
- Fascia: 1850 partite; vince il Bianco 40.6%, patta 3.9%, vince il Nero 55.5%
- Mosse più giocate: Bg5 38.0%, O-O 16.1%, a3 10.8%, a4 7.8%, Be3 7.1%
- Avversario: **Bg5** (38.0%, 703 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere bianco esce in g5 e inchioda il cavallo in f6 alla donna [[f:1]]. Attaccalo subito con [[l:Q:h7h6]]: il pedone vale meno dell'alfiere [[f:2]].
  - Approfondita: Il cavallo in f6 ora è inchiodato: se si muove, dietro c'è la donna [[f:1]]. La tua mossa è [[l:Q:h7h6]]: il pedone attacca l'alfiere in g5 [[f:2]]. È la prima scelta dell'analisi [[f:3]]. Puoi giocare anche [[l:Q:f8e7]], che fa uscire l'alfiere ma lascia in pace quello bianco [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g5","dietro":"d8","pezzo":"n","su":"f6"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -","type":"effetto","uci":"c1g5"} [2] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"h7h6"} [3] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"h7h6"} [4] {"level":2,"percent":66.79536679536679,"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [5] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 39: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5

- FEN: `rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 31, fonte `lichess-cloud-eval`:
  - -0.52: h6 Bxf6 Qxf6 d4 b5 Bd3 Nd7 O-O Be7 e5
  - -0.50: b5 Bb3 Be7 O-O h6 Bd2 O-O a4 b4 Ne2
  - -0.28: Be7 a4 Nc6 h3 h6 Bf4 b6 Bg3 Bb7 O-O
  - -0.18: Nc6 d4 cxd4 Nxd4 Bd7 O-O Be7 a4 O-O Be3
  - -0.18: Bd7 a4 Be7 h3 h6 Be3 Bc6 Bf4 d5 exd5
- Fascia: 777 partite; vince il Bianco 41.8%, patta 3.5%, vince il Nero 54.7%
- Mosse più giocate: Be7 66.8%, b5 13.6%, h6 6.6%, Nbd7 6.2%, Nc6 3.3%
- La tua mossa: **h6** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in h6 attacca l'alfiere, che vale molto più del pedone [[f:1]]. Ora tocca al Bianco scegliere: ritirata o scambio.
  - Approfondita: Con un passo il pedone mette l'alfiere davanti a una scelta [[f:1]]. È la prima scelta dell'analisi [[f:2]]. Il Bianco può ritirarsi in h4, con [[l:Q:g5h4]] [[f:3]]. Oppure può scambiare l'alfiere con il cavallo in f6, con [[l:Q:g5f6]] [[f:4]]. Se il Bianco gioca [[l:Q:g5f6]], una possibile continuazione è [[l:rnbqkb1r/1p3pp1/p2ppB1p/2p5/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -:d8f6]]: la donna riprende [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g5","con":"p","da":"h6","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqkb1r/1p3ppp/p2ppn2/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"h7h6"} [3] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"effetto","uci":"g5h4"} [4] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"effetto","uci":"g5f6"} [5] {"pos":"rnbqkb1r/1p3pp1/p2ppB1p/2p5/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"d8f6"} [6] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"rnbqkb1r/1p3pp1/p2ppB1p/2p5/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"d8f6"}

## Posizione 40: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5 h6

- FEN: `rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - -0.49: Bxf6 Qxf6 d4 b5 Bd3 cxd4 Ne2 Be7 O-O Bb7
  - -0.51: Bd2 b5 Bb3 d5 exd5 exd5 a3 Be7 h3 O-O
  - -0.58: Bc1 b5 Bb3 d5 exd5 exd5 a3 d4 Ne2 Bd6
  - -0.60: Bh4 g5 Bg3 Nh5 Ne2 Nxg3 hxg3 Bg7 c3 b5
  - -0.66: Bf4 g5 Bg3 Nh5 Ne2 Nxg3 hxg3 Bg7 c3 b5
- Fascia: 51 partite; vince il Bianco 51.0%, patta 2.0%, vince il Nero 47.1%
- Mosse più giocate: Bh4 49.0%, Bxf6 45.1%, e5 3.9%, Be3 2.0%
- Avversario: **Bh4** (49.0%, 25 partite, solida) — DA SPIEGARE
  - Base (mossa): L'alfiere si ritira in h4, al sicuro [[f:1]]. Continua a dargli la caccia con [[l:Q:g7g5]] [[f:2]].
  - Approfondita: Il Bianco mette al sicuro l'alfiere in h4 [[f:1]]. La tua risposta è [[l:Q:g7g5]], che lo attacca di nuovo [[f:3]][[f:2]]. Puoi vedere anche [[l:Q:f8e7]], che sviluppa un pezzo senza cacciare l'alfiere [[f:4]]. Con [[l:Q:g7g5]] invece l'inseguimento va avanti [[f:2]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h4","attaccante":"h6","con":"p","da":"g5","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p3B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"effetto","uci":"g5h4"} [2] {"kind":"attacca","params":{"casa":"h4","con":"p","da":"g5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"g7g5"} [3] {"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"migliore","uci":"g7g5"} [4] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 41: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5 h6 7. Bh4

- FEN: `rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - -0.64: g5 Bg3 Nh5 Ne2 Nxg3 hxg3 b5 Bb3 Nd7 c3
  - -0.54: b5 Bb3 Bb7 a4 g5 Bg3 c4 Ba2 b4 Ne2
  - -0.46: Nc6 O-O b5 Bb3 Be7 a4 b4 Ne2 O-O Re1
  - -0.38: Bd7 h3 Nc6 Bg3 g5 Qd2 Rg8 Bh2 b5 Bb3
  - -0.30: Be7 a4 Bd7 O-O Nc6 d4 cxd4 Nxd4 Rc8 Bb3
- Fascia: 26 partite; vince il Bianco 53.8%, patta 0.0%, vince il Nero 46.2%
- Mosse più giocate: Be7 42.3%, g5 30.8%, b5 11.5%, Nc6 11.5%, g6 3.8%
- La tua mossa: **g5** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in g5 insegue l'alfiere in h4, che vale molto più del pedone [[f:1]]. Ora l'alfiere bianco è sotto attacco [[f:1]].
  - Approfondita: Il secondo pedone avanzato continua la caccia: l'alfiere in h4 è di nuovo sotto attacco [[f:1]]. Una possibile continuazione è che il Bianco ripieghi con [[l:Q:h4g3]] [[f:2]][[f:3]]. In quel caso una possibile continuazione è [[l:rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P3/2NP1NB1/PPP2PPP/R2QK2R b KQkq -:f6h5]], con il tuo cavallo che avanza sul bordo [[f:2]]. Qui finisce la parte da memorizzare: ricorda come i tuoi pedoni hanno inseguito l'alfiere [[f:1]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"h4","con":"p","da":"g5","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqkb1r/1p3pp1/p2ppn1p/2p5/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQkq -","type":"effetto","uci":"g7g5"} [2] {"pos":"rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P2B/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"migliore","uci":"h4g3"} [3] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"g5","con":"p","da":"h4","pezzo":"b"},"pos":"rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P2B/2NP1N2/PPP2PPP/R2QK2R w KQkq -","type":"effetto","uci":"h4g3"}

## Posizione 42: 1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. Nc3 e6 5. d3 a6 6. Bg5 h6 7. Bh4 g5

- FEN: `rnbqkb1r/1p3p2/p2ppn1p/2p3p1/2B1P2B/2NP1N2/PPP2PPP/R2QK2R w KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - -0.64: Bg3 Nh5 Ne2 Nxg3 hxg3 Bg7 c3 b5 Bb3 Bb7
  - -1.77: e5 gxh4 exf6 Qxf6 Qe2 Be7 Bb3 b5 O-O-O Bb7
  - -2.21: Nxg5 hxg5 Bxg5 Be7 Bb3 Nc6 h4 b5 h5 Bb7
  - -3.09: Bxg5 hxg5 Nxg5 b5 Bb3 Nh7 Nxf7 Kxf7 Qh5+ Kg7
  - -3.17: Bxe6 Bxe6 Bg3 Nc6 h4 g4 Nd2 Bg7 O-O Nh5
- Fascia: 8 partite; vince il Bianco 50.0%, patta 0.0%, vince il Nero 50.0%
- Mosse più giocate: Bg3 100.0%
- Fine della linea: dati-insufficienti
