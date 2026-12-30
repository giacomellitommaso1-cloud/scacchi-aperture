# Scheda dei fatti: French Defense (Nero, livello 1)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b1-french-defense-e2e4` (altra), albero `b1-french-defense-e2e4`
- Metriche: solidità -28 cp, popolarità 5.0%, posizioni da imparare 9, copertura alla mossa 5 0.6%, S 0.35, T 0.00
- Contro: Scelta meno comune: i giocatori sotto i 1000 fanno queste mosse di partenza con una frequenza del 5%, contro una del 67% per «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b1-french-defense-e2e4","type":"metrica","value":0.04984078432677194} [2] {"metric":"popularity","treeId":"b1-king-s-pawn-game-e2e4","type":"metrica","value":0.6685961068726441}
- Contro: Meno prevedibile: solo meno dell'1% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 9% di «Rispondere 1...e5 a 1.e4» (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:e2e4]]) [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"b1-french-defense-e2e4","type":"metrica","value":0.005667468378810147} [2] {"metric":"coverage5","treeId":"b1-king-s-pawn-game-e2e4","type":"metrica","value":0.0914843234665891}

## Obiettivo e piani

- Linea più giocata dai Maestri: d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 89%, c7c5 39%, e4d5 11%, e6d5 5%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nc3 45%, Nero Nf6 28%, Bianco Nd2 28%, Nero Bb4 20%, Nero Nd7 18%, Bianco Nf3 16%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":["c2","c3"],"halfOpenFiles":["w:b"],"isolated":["a3"],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:d2d4 d7d5 b1c3 f8b4 e4e5 c7c5 a2a3 b4c3 b2c3 g8e7 d1g4 e8g8]]. Qui il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:d2d4 d7d5 b1c3 f8b4 e4e5 c7c5 a2a3 b4c3 b2c3 g8e7 d1g4 e8g8]]. Qui il Bianco ha un leggero vantaggio [[f:1]]. Alla fine di questa linea il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Fatti: [1] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/pp2nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l1`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:23:10.377Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `lichess-masters`: https://explorer.lichess.ovh/masters, scaricata il 2026-12-22T16:29:51.217Z, versione Opening Explorer, /masters (archivio dei Maestri)
- `repertori-l1`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:23:10.377Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 21991758 partite; vince il Bianco 49.3%, patta 5.4%, vince il Nero 45.4%
- Mosse più giocate: e4 69.7%, d4 17.9%, e3 3.0%, Nf3 2.6%, c4 1.1%
- Avversario: **e4** (69.7%, 15329833 partite, solida)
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
- Fascia: 15329835 partite; vince il Bianco 50.2%, patta 5.1%, vince il Nero 44.7%
- Mosse più giocate: e5 66.9%, d5 9.6%, e6 5.0%, c5 3.6%, c6 3.6%
- La tua mossa: **e6** (regola: identita)
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. È la mossa che porta alla Difesa Francese («French Defense») [[f:2]].
  - Approfondita: Il Nero non mette il pedone in e5: lo ferma un passo prima, da dove guarda d5 [[f:1]]. Lasciando e7, allunga la strada davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Il Bianco può mettere un secondo pedone al centro con [[l:Q:d2d4]] [[f:4]]. Se il Bianco gioca [[l:Q:d2d4]], la tua mossa è [[l:rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:d7d5]], che va a sfidare il pedone in e4 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"f5eca3f72a","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 2: 1. e4 e6

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6
  - +0.46: Nc3 c5 Nf3 a6 d4 cxd4 Nxd4 b5 Bd3 Bb7
  - +0.22: Nf3 d5 e5 c5 c3 d4 Na3 Nc6 Bd3 f5
  - +0.14: h3 d5 exd5 exd5 Nf3 Bd6 d4 Nf6 Bd3 O-O
  - 0.00: c3 d5 e5 d4 Nf3 Nc6 cxd4 Nge7 d5 Nxd5
- Fascia: 758475 partite; vince il Bianco 48.4%, patta 5.2%, vince il Nero 46.4%
- Mosse più giocate: Nf3 33.9%, d4 23.2%, Bc4 9.2%, Nc3 9.2%, Qh5 4.7%
- Avversario: **Nf3** (33.9%, 256981 partite, solida)
  - Base (mossa): Il cavallo bianco esce in f3 e controlla le case d4 ed e5 [[f:1]][[f:2]]. La tua risposta è [[l:Q:d7d5]], che sfida il pedone in e4 [[f:3]].
  - Approfondita: Il Bianco mette in gioco un cavallo, che da f3 guarda il centro [[f:1]][[f:2]]. La tua mossa è [[l:Q:d7d5]]: un pedone che sfida quello in e4 [[f:3]]. Il cavallo bianco tiene d'occhio e5 e d4, tu intanto chiedi conto a e4 [[f:2]][[f:3]]. La posizione ha un nome: Difesa Francese, variante del cavallo («French Defense: Knight Variation») [[f:4]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"f39a0e50b5","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"}
- Avversario: **d4** (23.2%, 176037 partite, solida)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il Bianco mette un secondo pedone al centro, in d4 [[f:1]]. Da lì controlla e5 [[f:2]]. Controlla anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. L'analisi la sceglie per prima, con [[l:P:b1c3]] quasi allo stesso livello [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]]. Una possibile continuazione per il Nero è [[l:Q:d7d5]] [[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [8] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 3: 1. e4 e6 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.11: d5 exd5 exd5 d4 Nc6 Nc3 Nf6 h3 Bd6 Bd3
  - +0.30: c5 Nc3 a6 d4 cxd4 Nxd4 Qc7 Bd3 Nf6 Qe2
  - +0.39: a6 d4 d5 Nc3 Bb4 e5 Bd7 h4 Be7 Ne2
- Fascia: 268370 partite; vince il Bianco 49.5%, patta 5.0%, vince il Nero 45.5%
- Mosse più giocate: d5 37.7%, Nf6 13.9%, Nc6 7.6%, Bc5 7.3%, d6 5.4%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone in d5 sfida il pedone bianco in e4, proprio al centro [[f:1]]. Lasciando d7, apre la strada alla donna in d8 [[f:2]].
  - Approfondita: Il pedone in d5 sfida subito il pedone in e4 [[f:1]]. Da d5 controlla anche la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. La risposta più giocata del Bianco è lo scambio [[l:Q:e4d5]] [[f:4]]. Se il Bianco gioca [[l:Q:e4d5]], la tua mossa è [[l:rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -:e6d5]]: riprendi, e il materiale torna uguale [[f:5]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"level":2,"percent":45.18231763348779,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [5] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e6d5"}

## Posizione 4: 1. e4 e6 2. d4

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3
  - +0.46: a6 Bd3 d5 Nc3 c5 dxc5 Bxc5 exd5 exd5 Nxd5
  - +0.53: c5 d5 Nf6 Nc3 d6 dxe6 Bxe6 Nge2 Be7 Nf4
  - +0.53: Be7 e5 d5 Nf3 c5 c3 Bd7 Bd3 Nc6 O-O
  - +0.57: h6 Nc3 d5 Bd3 c5 exd5 exd5 dxc5 Bxc5 Bb5+
- Fascia: 267530 partite; vince il Bianco 50.7%, patta 5.2%, vince il Nero 44.0%
- Mosse più giocate: d5 38.0%, Qh4 10.9%, Nf6 9.4%, d6 6.7%, Nc6 6.6%
- La tua mossa: **d5** (regola: identita)
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Lasciando d7, si apre la linea della donna in d8 [[f:2]].
  - Approfondita: Il pedone nero in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera e la donna ha la linea aperta [[f:2]]. Il pedone controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 5: 1. e4 e6 2. Nf3 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.14: e5 c5 c3 d4 Na3 Nc6 Bd3 f5 exf6 Nxf6
  - +0.11: exd5 exd5 d4 Nc6 Be2 Bd6 Nc3 Nce7 Nb5 Nf6
  - 0.00: Nc3 d4 Ne2 c5 c3 Nf6 e5 Nfd7 cxd4 cxd4
  - -0.11: d3 dxe4 dxe4 Qxd1+ Kxd1 Nf6 Bd3 Nfd7 Bf4 Bd6
  - -0.21: Bb5+ c6 Bd3 dxe4 Bxe4 Nf6 Nc3 Nxe4 Nxe4 c5
- Fascia: 105811 partite; vince il Bianco 45.6%, patta 4.8%, vince il Nero 49.6%
- Mosse più giocate: exd5 33.8%, Nc3 19.7%, e5 15.4%, d3 9.8%, Ne5 5.2%
- Avversario: **exd5** (33.8%, 35785 partite, solida)
  - Base (mossa): Il Bianco scambia in d5: prende un pedone, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:e6d5]] [[f:2]].
  - Approfondita: Il pedone bianco lascia e4 e prende quello in d5 [[f:1]]. La ripresa c'è, quindi niente paura [[f:1]]. La tua mossa è [[l:Q:e6d5]], con il pedone in e6 che pareggia il conto [[f:3]]. È la risposta che si vede di più, più di quattro volte su cinque [[f:2]]. Lasciando e6, apre anche la strada all'alfiere in c8 [[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"level":2,"percent":85.90757101728687,"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [3] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e6d5"} [4] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e6d5"}
- Avversario: **Nc3** (19.7%, 20794 partite, solida)
  - Base (mossa): Il pedone in e4, sotto il tiro del pedone in d5, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in e4, sotto il tiro del pedone in d5, riceve la difesa del cavallo in c3 [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «French Defense: Two Knights Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:e4e5]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori sotto i 1000 [[l:P:b1c3]] si vede nel 19,7% delle partite [[f:8]]. Tra giocatori sotto i 1000 la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 23,6% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d5d4]] [[f:10]], che attacca il cavallo in c3 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"4a0a3de2c9","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e4e5"} [7] {"a":"e4e5","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":1,"percent":19.652021056411904,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":1,"percent":23.580331283152724,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d5d4"} [11] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d5d4"}

## Posizione 6: 1. e4 e6 2. d4 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6
  - +0.23: e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6
  - +0.21: Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd8 O-O Nc6
  - +0.18: exd5 exd5 Nf3 Nf6 Bd3 c5 c3 Be7 dxc5 Bxc5
  - -0.03: Bd3 dxe4 Bxe4 Nf6 Bf3 Be7 Ne2 O-O c4 c5
- Fascia: 112237 partite; vince il Bianco 47.4%, patta 5.0%, vince il Nero 47.6%
- Mosse più giocate: e5 31.6%, exd5 26.8%, Nc3 23.6%, f3 4.3%, Nf3 3.6%
- Avversario: **e5** (31.6%, 35488 partite, solida)
  - Base (mossa): Il pedone in e5 si toglie dall'attacco del pedone in d5 [[f:1]]. Controlla anche la casa d6 [[f:2]].
  - Approfondita: Invece di scambiare, il Bianco spinge in e5 e mette al sicuro il pedone [[f:1]]. Da e5 controlla d6: se l'alfiere in f8 si mette lì, può essere preso [[f:2]]. L'analisi preferisce [[l:P:b1c3]], con una differenza minima [[f:3]][[f:4]]. La posizione è in equilibrio [[f:5]]. Una possibile continuazione per il Nero è [[l:Q:c8d7]], che sviluppa l'alfiere [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"f8","da":"e5","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [4] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8d7"} [7] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8d7"}
- Avversario: **exd5** (26.8%, 30123 partite, solida)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Francese Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Francese Cambio» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:b1c3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:e4d5]] compare nel 26,8% delle partite tra giocatori sotto i 1000 [[f:6]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:e6d5]], compare nell'81,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"openingId":"73c5f43fca","pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"e4d5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":1,"percent":26.838743017008653,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e4d5"} [7] {"level":1,"percent":81.6864120722748,"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 7: 1. e4 e6 2. Nf3 d5 3. exd5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.16: exd5 d4 Nc6 Nc3 a6 Bd3 Nb4 O-O Bd6 Be2
  - +0.81: Qxd5 d4 Nf6 Nc3 Qd6 Bd3 Bd7 Qe2 Bc6 O-O
  - +1.22: Nf6 Bb5+ c6 dxc6 bxc6 Be2 c5 O-O Nc6 Bb5
  - +1.64: Be7 dxe6 Bxe6 d4 c5 Bb5+ Nc6 O-O Nf6 dxc5
- Fascia: 35942 partite; vince il Bianco 47.0%, patta 5.1%, vince il Nero 47.9%
- Mosse più giocate: exd5 81.7%, Qxd5 14.5%, Nf6 1.0%, c5 0.5%, e5 0.5%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Riprendi in d5 con il pedone e il materiale torna uguale [[f:1]]. Da lì il pedone controlla la casa e4 [[f:2]].
  - Approfondita: Il tuo pedone prende quello in d5 e il materiale torna uguale [[f:1]]. Da d5 tiene d'occhio e4 [[f:2]]. Lasciando e6, apre anche la strada all'alfiere in c8 [[f:3]]. L'analisi la preferisce a [[l:P:d8d5]], che resta più indietro [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e6d5"} [5] {"a":"e6d5","b":"d8d5","distacco":"sensibile","pos":"rnbqkbnr/ppp2ppp/4p3/3P4/8/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 8: 1. e4 e6 2. Nf3 d5 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - -0.07: d4 Ne2 c5 c3 Nf6 e5 Nfd7 cxd4 cxd4 Nexd4
  - 0.00: Nf6 e5 Nfd7 d4 c5 Ne2 cxd4 Nexd4 Nc6 Bf4
  - +0.26: Be7 d4 Nf6 Bd3 c5 exd5 exd5 dxc5 O-O Be3
- Fascia: 30729 partite; vince il Bianco 45.8%, patta 4.8%, vince il Nero 49.3%
- Mosse più giocate: Nf6 23.6%, dxe4 21.1%, c5 13.8%, d4 10.0%, Nc6 7.4%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 attacca il cavallo in c3, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in d4 attacca il cavallo in c3, che vale più del pedone [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:d5d4]] si gioca nel 10% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:c3b5]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 38,5% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c3e2]] [[f:7]], che mette al sicuro il cavallo [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d5d4"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3pP3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d5d4"} [4] {"a":"d5d4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":9.967782876110515,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"d5d4"} [6] {"level":1,"percent":38.5498687664042,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3pP3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3b5"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3pP3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c3e2"} [8] {"kind":"mette-in-salvo","params":{"a":"e2","attaccante":"d4","con":"p","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3pP3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c3e2"}

## Posizione 9: 1. e4 e6 2. d4 d5 3. e5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.17: Bd7 c3 c5 Be2 Nc6 Nf3 cxd4 cxd4 Nge7 O-O
  - +0.18: c5 c3 Bd7 Nf3 Nc6 Be2 Nge7 O-O Ng6 Na3
  - +0.22: Ne7 c3 c5 Nf3 Nbc6 h4 cxd4 cxd4 Qb6 Bd3
  - +0.38: a6 c3 c5 Bd3 Bd7 Nf3 Nc6 a3 Qb6 dxc5
  - +0.52: Nh6 Bxh6 gxh6 Nf3 c5 Bb5+ Bd7 Bxd7+ Nxd7 c3
- Fascia: 59844 partite; vince il Bianco 52.4%, patta 4.3%, vince il Nero 43.2%
- Mosse più giocate: Nc6 31.8%, c5 30.8%, Bb4+ 9.7%, f6 8.3%, c6 3.9%
- La tua mossa: **Bd7** (regola: identita)
  - Base (mossa): L'alfiere di c8 esce in d7 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: L'alfiere di c8 si sviluppa in d7 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. Anche [[l:P:c7c5]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Bianco è [[l:Q:f1e2]], che mette in gioco un alfiere [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8d7"} [2] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c8d7"} [4] {"a":"c8d7","b":"c7c5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1e2"} [6] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 10: 1. e4 e6 2. d4 d5 3. exd5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: exd5 Nf3 Nc6 Bb5 Bd6 c4 dxc4 d5 a6 Ba4
  - +0.49: Qxd5 Nc3 Qd8 Nf3 Nf6 Bg5 Be7 Qe2 Nd5 Bxe7
  - +0.94: Nf6 dxe6 Bxe6 Nf3 c5 Bb5+ Nc6 O-O Qb6 Nc3
- Fascia: 30218 partite; vince il Bianco 45.9%, patta 5.9%, vince il Nero 48.3%
- Mosse più giocate: exd5 81.7%, Qxd5 14.2%, Bb4+ 0.8%, Nf6 0.8%, c5 0.5%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. La casa e6 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d8d5]], resta poco indietro [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nell'81,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:b1c3]], che compare nel 25,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e6d5"} [6] {"a":"e6d5","b":"d8d5","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":81.6864120722748,"pos":"rnbqkbnr/ppp2ppp/4p3/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":1,"percent":25.8411214953271,"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [10] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 11: 1. e4 e6 2. Nf3 d5 3. exd5 exd5

- FEN: `rnbqkbnr/ppp2ppp/8/3p4/8/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.17: d4 Nc6 Nc3 Nge7 Be2 h6 h3 g5 h4 g4
  - +0.10: h3 Bd6 d4 Nf6 Bd3 O-O O-O Re8 Nc3 c6
  - 0.00: Be2 Nf6 d4 Bd6 Bg5 O-O O-O Re8 c4 dxc4
  - 0.00: c3 Nf6 d4 Bd6 Bd3 Qe7+ Be2 O-O O-O Bg4
  - -0.06: a3 Nf6 d4 Bd6 c4 c6 cxd5 Nxd5 Bd3 Qe7+
- Fascia: 29317 partite; vince il Bianco 45.5%, patta 5.2%, vince il Nero 49.3%
- Mosse più giocate: Nc3 24.8%, d4 21.2%, Qe2+ 18.3%, Bb5+ 11.6%, Ne5 7.9%
- Avversario: **d4** (21.2%, 6211 partite, solida)
  - Base (mossa): Il pedone bianco in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, dà spazio all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Con il pedone in d4 davanti al tuo in d5, la posizione si chiama Francese, variante di cambio («French Defense: Exchange Variation») [[f:4]]. Il pedone bianco occupa il centro e guarda e5 [[f:1]][[f:2]]. Controlla anche c5: se il tuo alfiere in f8 si mette lì, può essere preso [[f:5]]. La tua mossa è [[l:Q:b8c6]], un cavallo che esce e controlla d4 ed e5 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/8/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/8/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/8/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"6d700bb478","pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/8/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [6] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [7] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 12: 1. e4 e6 2. Nf3 d5 3. Nc3 d4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3pP3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: Ne2 c5 c3 Nf6 e5 Nfd7 cxd4 cxd4 Nexd4 Nxe5
  - -0.19: Nb5 c5 a4 Nc6 Bc4 a6 Na3 Bd6 O-O Nge7
  - -0.21: Nb1 c5 Bc4 Bd6 d3 Ne7 a4 h6 Na3 a6
  - -0.46: Na4 a6 b3 c5 g3 b5 Nb2 Bb7 Qe2 Nf6
  - -2.30: Bb5+ c6 Be2 dxc3 bxc3 c5 O-O Be7 d4 Nf6
- Fascia: 3048 partite; vince il Bianco 41.2%, patta 3.8%, vince il Nero 55.0%
- Mosse più giocate: Nb5 38.5%, Nxd4 22.8%, Ne2 18.1%, Bb5+ 8.4%, Na4 6.0%
- Fine della linea: copertura

## Posizione 13: 1. e4 e6 2. d4 d5 3. e5 Bd7

- FEN: `rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Be2 c5 c3 Nc6 Nf3 Nge7 O-O cxd4 cxd4 Nf5
  - +0.26: Nf3 c5 c3 Nc6 Be2 Nge7 O-O Ng6 g3 f6
  - +0.18: c3 c5 Be2 Nc6 Nf3 Nge7 O-O Ng6 g3 f6
  - +0.18: a3 c5 c3 Nc6 Nf3 c4 Be2 f6 exf6 Nxf6
  - 0.00: Bd3 c5 dxc5 Nc6 Nf3 Bxc5 Nbd2 Qc7 Nb3 Nxe5
- Fascia: 667 partite; vince il Bianco 55.5%, patta 3.0%, vince il Nero 41.5%
- Mosse più giocate: Nf3 44.7%, Nc3 16.5%, c3 8.2%, Bd3 5.5%, f4 4.8%
- Fine della linea: copertura

## Posizione 14: 1. e4 e6 2. d4 d5 3. exd5 exd5

- FEN: `rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.14: Nf3 Nc6 Be2 Bd6 O-O Nge7 Nbd2 O-O Re1 Ng6
  - +0.14: Bd3 Bd6 Nf3 Ne7 O-O O-O Nc3 c6 Ne2 Bf5
  - +0.08: h3 Nc6 Nf3 a6 Nc3 Be6 Bd3 Bd6 Ne2 Nb4
- Fascia: 27820 partite; vince il Bianco 44.5%, patta 6.0%, vince il Nero 49.4%
- Mosse più giocate: Nc3 25.8%, Qe2+ 22.6%, Nf3 18.3%, Bb5+ 11.3%, c4 4.6%
- Fine della linea: copertura

## Posizione 15: 1. e4 e6 2. Nf3 d5 3. exd5 exd5 4. d4

- FEN: `rnbqkbnr/ppp2ppp/8/3p4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.09: Nc6 Bd3 Bd6 O-O Nge7 b3 O-O c4 Ng6 Bg5
  - +0.19: Bd6 c4 dxc4 Bxc4 Nf6 Qe2+ Qe7 Qxe7+ Bxe7 O-O
  - +0.19: Nf6 Bd3 Bg4 h3 Bh5 O-O Be7 Re1 O-O Bg5
  - +0.20: Be6 Bd3 Nf6 O-O Bd6 Re1 O-O h3 Re8 Nc3
  - +0.21: Be7 h3 h6 Bd3 Nf6 O-O O-O Bf4 c5 c3
- Fascia: 11763 partite; vince il Bianco 51.1%, patta 5.1%, vince il Nero 43.7%
- Mosse più giocate: Nf6 26.0%, Nc6 21.6%, Qe7+ 12.3%, c5 10.5%, Bb4+ 5.9%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il cavallo esce in c6 e da lì controlla le case d4 ed e5 [[f:1]][[f:2]]. Il tuo cavallo entra in gioco e guarda il centro.
  - Approfondita: Cavallo in c6 e il Nero comincia a tirare fuori i pezzi [[f:1]]. Da lì guarda d4, dove sta il pedone bianco, ed e5 [[f:2]]. Tra le risposte più comuni del Bianco c'è [[l:Q:b1c3]], un altro cavallo in campo [[f:3]][[f:4]]. Se il Bianco gioca [[l:Q:b1c3]], la tua mossa è [[l:r1bqkbnr/ppp2ppp/2n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -:a7a6]] [[f:5]]. Il pedone in a6 toglie al cavallo la casa b5 [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/8/3p4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"level":3,"percent":22.9257340922071,"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [4] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"}

## Posizione 16: 1. e4 e6 2. Nf3 d5 3. exd5 exd5 4. d4 Nc6

- FEN: `r1bqkbnr/ppp2ppp/2n5/3p4/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.14: Bd3 Bd6 O-O Nge7 c3 Bf5 Bxf5 Nxf5 Re1+ Nce7
  - +0.13: Be2 Bd6 O-O Nf6 Bg5 Be6 c4 O-O c5 Be7
  - +0.12: Nc3 Nge7 h3 Ng6 a3 Be6 Be3 h6 h4 Bd6
  - +0.08: h3 a6 Nc3 Be6 Bf4 Bd6 Qd2 Nf6 Bd3 Nb4
  - +0.08: Bb5 Bd6 c4 dxc4 d5 a6 Ba4 b5 dxc6 bxa4
- Fascia: 4625 partite; vince il Bianco 49.4%, patta 5.5%, vince il Nero 45.1%
- Mosse più giocate: Nc3 33.5%, Bb5 16.9%, Bg5 9.4%, Qe2+ 9.4%, Bd3 5.8%
- Avversario: **Nc3** (33.5%, 1549 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:a7a6]] [[f:3]].
  - Approfondita: Il cavallo bianco in c3 guarda il tuo pedone in d5 [[f:1]][[f:2]]. La tua mossa è [[l:Q:a7a6]], un piccolo passo sul lato [[f:3]]. Il motivo è concreto: da a6 il pedone controlla b5, e quella casa non è più libera per il cavallo [[f:3]]. Così il cavallo bianco che guarda d5 non può usare la casa b5 [[f:2]][[f:3]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"}

## Posizione 17: 1. e4 e6 2. Nf3 d5 3. exd5 exd5 4. d4 Nc6 5. Nc3

- FEN: `r1bqkbnr/ppp2ppp/2n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.17: a6 a3 Nf6 Bd3 Bd6 Bg5 Qe7+ Qe2 Qxe2+ Kxe2
  - +0.22: Nf6 Bb5 Bb4 Bxc6+ bxc6 O-O O-O Ne5 Bxc3 bxc3
  - +0.25: Nge7 Be2 Nf5 O-O Bb4 Bb5 O-O Ne2 Bd6 c3
  - +0.31: Bb4 Bd3 Nf6 O-O O-O h3 h6 Re1 Bd6 Nb5
  - +0.39: Bg4 Be2 Bb4 h3 Bf5 O-O Nge7 a3 Bxc3 bxc3
- Fascia: 4375 partite; vince il Bianco 52.5%, patta 5.6%, vince il Nero 41.9%
- Mosse più giocate: Nf6 36.7%, Bb4 13.7%, Bg4 11.0%, Qe7+ 10.1%, Bf5 7.9%
- La tua mossa: **a6** (regola: migliore)
  - Base (mossa): Il pedone in a6 toglie al cavallo in c3 la casa b5 [[f:1]]. Una mossa piccola con un bersaglio preciso.
  - Approfondita: Il pedone in a6 mette un cartello di divieto su b5: per il cavallo in c3 quella casa non è più libera [[f:1]]. È la prima scelta dell'analisi, ma sviluppare il cavallo con [[l:P:g8f6]] vale quasi lo stesso [[f:2]][[f:3]]. Il Bianco può rispondere con [[l:Q:f1e2]] [[f:4]]. Con quella mossa mette in gioco l'alfiere [[f:5]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [3] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"pos":"r1bqkbnr/1pp2ppp/p1n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [5] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/1pp2ppp/p1n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1e2"}

## Posizione 18: 1. e4 e6 2. Nf3 d5 3. exd5 exd5 4. d4 Nc6 5. Nc3 a6

- FEN: `r1bqkbnr/1pp2ppp/p1n5/3p4/3P4/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.16: Be2 Bb4 O-O Nge7 Be3 Bd6 Qd2 O-O Rae1 Be6
  - +0.15: a3 Be6 Bd3 Bd6 O-O Nge7 h3 Ng6 Ne2 Qd7
  - +0.13: Bd3 Nb4 O-O Bd6 Be2 Ne7 Bg5 f6 Bh4 Nbc6
  - +0.06: h3 Be6 Bd3 Nb4 O-O Nxd3 Qxd3 Bd6 Ng5 Qd7
  - 0.00: Bf4 Bb4 Ne5 Nge7 Nxc6 Nxc6 Qd2 Be6 O-O-O O-O
- Fascia: 69 partite; vince il Bianco 46.4%, patta 11.6%, vince il Nero 42.0%
- Mosse più giocate: Bg5 23.2%, Bd3 17.4%, Qe2+ 13.0%, Ne5 11.6%, Nxd5 7.2%
- Fine della linea: dati-insufficienti
