# Scheda dei fatti (ridotta: linea principale ed errori utili): Ruy Lopez (Bianco, livello 5)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w5-ruy-lopez` (classica-tattica), albero `w5-ruy-lopez`
- Mosse da spiegare (segnate DA SPIEGARE): 21
- Metriche: solidità -1 cp, popolarità 16.5%, posizioni da imparare 357, copertura alla mossa 5 77.0%, S 0.20, T 0.02
- Pro: Più prevedibile: il 77% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 69% di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w5-ruy-lopez","type":"metrica","value":0.770186074355935} [2] {"metric":"coverage5","treeId":"w5-queen-s-gambit","type":"metrica","value":0.68795553526792}
- Contro: Più da studiare: le posizioni da imparare sono 357, contro 285 di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"w5-ruy-lopez","type":"metrica","value":357} [2] {"metric":"theoryLoad","treeId":"w5-queen-s-gambit","type":"metrica","value":285}

## Obiettivo e piani

- Linea più giocata dai Maestri: a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d2d4 7%, d4e5 5%
- Arrocco corto o lungo a 12 semimosse dalla chiave, sui rami con reach >= 5% che ci arrivano (reach totale 0.14583): Bianco 100%, Nero 100%
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 79%, Bianco Ba4 65%, Bianco Bb3 39%, Nero Be7 37%, Bianco Bc6 12%, Nero Ne4 11%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3]]. Qui le due parti sono in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3]]. Qui le due parti sono in equilibrio [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"}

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
- La tua mossa: **e4** (regola: identita) — DA SPIEGARE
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
- Avversario: **c5** (35.7%, 367920 partite, solida) — DA SPIEGARE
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
- La tua mossa: **Nf3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo esce in f3 e controlla d4 ed e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d6]], che controlla la casa e5 [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo verso il centro, sulle case d4 ed e5 [[f:1]][[f:2]]. Molti Neri giocano [[l:Q:b8c6]], che è la scelta più frequente [[f:4]]. Il repertorio usa invece [[l:Q:d7d6]]: protegge il pedone in c5 e sorveglia e5 [[f:5]][[f:3]]. Lasciando d7, apre anche la strada all'alfiere in c8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [6] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 8: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 250194 partite; vince il Bianco 47.3%, patta 9.2%, vince il Nero 43.5%
- Mosse più giocate: d6 37.6%, Nc6 32.7%, e6 19.0%, g6 6.6%, a6 2.7%
- Avversario: **d6** (37.6%, 93988 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":3,"percent":24.68451368698228,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":40.960886499533714,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 14: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 94040 partite; vince il Bianco 47.6%, patta 9.0%, vince il Nero 43.4%
- Mosse più giocate: d4 69.8%, Bb5+ 12.5%, c3 6.9%, Bc4 3.6%, Nc3 3.4%
- La tua mossa: **Nc3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:b1c3]] si gioca nel 23,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":23.076144700227673,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":35.44834490958013,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 28: 1. e4 c5 2. Nf3 d6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: a6 d4 cxd4 Nxd4 Nf6 Be2 e5 Nb3 Be7 O-O
  - +0.18: Nf6 d4 cxd4 Nxd4 a6 Be2 e5 Nb3 Be7 O-O
  - +0.22: e5 Bc4 Nc6 d3 h6 O-O Be7 Nd5 Nf6 c3
- Fascia: 3771 partite; vince il Bianco 48.5%, patta 8.1%, vince il Nero 43.5%
- Mosse più giocate: Nf6 62.7%, Nc6 16.5%, a6 9.0%, g6 5.0%, e6 3.1%
- Avversario: **Nf6** (62.7%, 2364 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 37,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d2d4]], compare nel 31,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":37.93417971157402,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":3,"percent":31.93430307211714,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 42: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.14: d4 cxd4 Nxd4 a6 Be3 e5 Nb3 Be7 f3 Be6
  - +0.02: Be2 e5 Bc4 Be7 d3 O-O Bg5 Ne8 Bxe7 Qxe7
  - 0.00: a3 a6 d4 cxd4 Nxd4 e5 Nb3 Be6 Be3 Be7
  - 0.00: Bc4 a6 d4 cxd4 Nxd4 e6 a4 Be7 Be3 O-O
  - 0.00: Bb5+ Bd7 a4 a6 Be2 Nc6 d4 cxd4 Nxd4 g6
- Fascia: 2660 partite; vince il Bianco 47.6%, patta 8.4%, vince il Nero 43.9%
- Mosse più giocate: d4 50.4%, Bc4 12.6%, e5 11.8%, Bb5+ 9.2%, d3 7.1%
- La tua mossa: **d4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:d2d4]] si vede nel 24% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":23.977866584691053,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 79: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 1743 partite; vince il Bianco 48.5%, patta 8.0%, vince il Nero 43.5%
- Mosse più giocate: cxd4 98.6%, Qa5 0.7%, a6 0.2%, Bg4 0.2%, Nc6 0.1%
- Avversario: **cxd4** (98.6%, 1718 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 116: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 1718 partite; vince il Bianco 48.3%, patta 8.0%, vince il Nero 43.7%
- Mosse più giocate: Nxd4 90.2%, Qxd4 9.5%, Bb5+ 0.3%, Bc4 0.1%
- La tua mossa: **Nxd4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 166: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 55471 partite; vince il Bianco 47.7%, patta 8.5%, vince il Nero 43.8%
- Mosse più giocate: a6 64.4%, g6 21.8%, Nc6 10.6%, e6 1.9%, e5 0.9%
- Avversario: **a6** (64.4%, 35698 partite, solida) — DA SPIEGARE
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 216: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 36126 partite; vince il Bianco 48.5%, patta 7.9%, vince il Nero 43.5%
- Mosse più giocate: Bg5 25.2%, Be3 18.3%, Be2 12.0%, Bc4 10.8%, f3 9.9%
- La tua mossa: **Be3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c1e3]] compare nel 19,4% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e5]]: la trovi nel 53% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"openingId":"aa8479a2db","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":19.353765602626595,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":53.00695148801425,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 268: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.35: e6 Be2 Be7 Qd2 O-O g4 d5 e5 Ne4 Nxe4
  - +0.36: e5 Nb3 Be6 f3 Nbd7 g4 Be7 Qd2 b5 O-O-O
  - +0.39: Ng4 Bc1 Nf6 f3 e6 Be3 h5 Bd3 Be7 O-O
  - +0.39: Nc6 h3 e5 Nb3 Be6 Qf3 Rc8 O-O-O Na5 Nd5
  - +0.48: Qc7 Qd2 e5 Nb3 Be6 f3 h5 O-O-O Nbd7 Kb1
- Fascia: 6662 partite; vince il Bianco 49.6%, patta 8.1%, vince il Nero 42.3%
- Mosse più giocate: e5 69.6%, e6 16.2%, Ng4 7.4%, g6 2.1%, b5 2.0%
- Avversario: **e5** (69.6%, 4636 partite, solida) — DA SPIEGARE
  - Base (mossa): Il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Ora l'alfiere in e3 non ha più libera la casa f4, controllata dal pedone in e5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e5]] compare nel 53% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d4b3]], compare nel 70,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"e3","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"e7e5","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":53.00695148801425,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [8] {"level":4,"percent":70.74309185959672,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d4b3"}

## Posizione 320: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: Nb3 Be6 Qd3 Be7 Be2 O-O O-O Nbd7 a4 Rc8
  - +0.15: Nf3 Nc6 g3 Be7 Bg2 b5 O-O O-O Nd5 Nxd5
  - 0.00: Nde2 Be6 g3 Ng4 Nd5 Nxe3 Nxe3 Nd7 c4 Rc8
  - -0.39: Nf5 d5 Bg5 d4 Bxf6 Qxf6 Nd5 Qc6 Ng3 h5
  - -2.41: f3 exd4 Qxd4 Be6 O-O-O Nc6 Qd2 Rc8 Kb1 Be7
- Fascia: 4634 partite; vince il Bianco 49.1%, patta 8.4%, vince il Nero 42.6%
- Mosse più giocate: Nb3 79.8%, Nf3 17.9%, Nde2 1.2%, Nf5 0.8%, f3 0.2%
- La tua mossa: **Nb3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti all'alfiere in e3 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti all'alfiere in e3 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4f3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d4b3]] compare nel 70,7% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c8e6]]: la trovi nel 65,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"e5","con":"p","da":"d4","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b3","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [3] {"kind":"apre","params":{"pezzi":"be3 qd1"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d4b3"} [6] {"a":"d4b3","b":"d4f3","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":70.74309185959672,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [8] {"level":4,"percent":65.68825252196551,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [10] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 379: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.25: Be7 Be2 Be6 O-O O-O Nd5 Nxd5 exd5 Bf5 Qd2
  - +0.26: Be6 Qd2 Be7 f3 h5 Be2 Nbd7 Nd5 Bxd5 exd5
  - +0.48: Qc7 Be2 Nbd7 a4 Be7 O-O O-O f3 b6 Nb1
- Fascia: 3701 partite; vince il Bianco 48.8%, patta 7.8%, vince il Nero 43.4%
- Mosse più giocate: Be6 66.9%, Be7 31.0%, Ng4 0.6%, b5 0.5%, Nc6 0.5%
- Avversario: **Be6** (66.9%, 2475 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero porta in gioco l'alfiere: da e6 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da e6 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:f8e7]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8e6]] compare nel 65,7% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f2f3]]: la trovi nel 46,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1d2]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"c8e6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"c8e6"} [3] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c8e6","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":65.68825252196551,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [7] {"level":4,"percent":46.8661108386464,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f3"} [8] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"}

## Posizione 438: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Qd2 Nbd7 f3 h5 Nd5 Bxd5 exd5 g6 O-O-O Nb6
  - +0.19: f3 h5 Nd5 Bxd5 exd5 Nbd7 Qd2 g6 Be2 Qc7
  - +0.18: h3 Be7 f4 Nc6 f5 Bxb3 axb3 d5 exd5 Nb4
  - +0.16: Be2 Be7 Qd3 Nc6 a3 O-O Nd5 Rc8 Nb6 Rb8
  - +0.16: Qd3 Be7 Be2 O-O O-O Nbd7 a4 Rc8 a5 Qc7
- Fascia: 2481 partite; vince il Bianco 48.7%, patta 8.4%, vince il Nero 42.9%
- Mosse più giocate: f3 55.2%, Qd2 19.7%, Be2 12.4%, h3 4.6%, Bd3 2.5%
- La tua mossa: **Qd2** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f2f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d1d2]] si gioca nel 18,4% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8e7]], compare nel 57,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"f2f3","distacco":"minimo","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":18.36194212849436,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"frequenza","uci":"d1d2"} [6] {"level":4,"percent":57.21925133689839,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 483: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.19: Be7 f3 h5 Nd5 Nxd5 exd5 Bf5 Be2 a5 a4
  - +0.19: Nbd7 f3 h5 Nd5 Bxd5 exd5 g6 O-O-O Nb6 Qa5
  - +0.30: Qc7 h3 h5 f4 Nbd7 O-O-O b5 Kb1 Be7 g3
  - +0.41: h6 f3 Nbd7 O-O-O b5 Kb1 Be7 h4 h5 a3
  - +0.49: h5 f4 Be7 O-O-O Ng4 g3 Nxe3 Qxe3 Nd7 Kb1
- Fascia: 488 partite; vince il Bianco 54.1%, patta 9.6%, vince il Nero 36.3%
- Mosse più giocate: Be7 51.4%, Nbd7 38.7%, Ng4 2.9%, h5 2.7%, Nc6 1.6%
- Avversario: **Be7** (51.4%, 251 partite, solida) — DA SPIEGARE
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8d7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f8e7]] compare nel 51,4% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:f2f3]], compare nel 53,5% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"b8d7","distacco":"minimo","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":51.434426229508205,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":5,"percent":53.46534653465347,"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f3"} [8] {"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","type":"migliore","uci":"f2f3"}

## Posizione 528: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2 Be7

- FEN: `rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.17: f3 h5 O-O-O Nbd7 Kb1 Rc8 h3 b5 Bd3 h4
  - +0.15: Be2 Nbd7 a4 Nb6 a5 Nc4 Bxc4 Bxc4 f3 Rc8
  - +0.09: O-O-O Ng4 Kb1 Nd7 g3 b5 Nd5 Nxe3 Nxe3 Qb6
  - +0.07: f4 b5 O-O-O O-O fxe5 dxe5 Qxd8 Rxd8 Rxd8+ Bxd8
  - +0.03: h3 O-O O-O-O b5 f4 b4 Nd5 Bxd5 exd5 a5
- Fascia: 303 partite; vince il Bianco 53.5%, patta 8.3%, vince il Nero 38.3%
- Mosse più giocate: f3 53.5%, O-O-O 38.6%, Be2 4.6%, f4 2.3%, Rd1 0.3%
- La tua mossa: **f3** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in f3 [[f:1]]. Lasciando f2, la mossa apre la strada all'alfiere in e3 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in f3 [[f:1]]. Lasciando f2, la mossa apre la strada all'alfiere in e3 [[f:2]]. Il pedone in f3 controlla la casa g4: se l'alfiere in e6 si mette lì, può essere preso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:f2f3]] compare nel 53,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori da 2200 in su: compare nel 33,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h7h5]] [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"kind":"apre","params":{"pezzi":"be3"},"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [3] {"kind":"controlla-casa","params":{"casa":"g4","chi":"e6","da":"f3","pezzo":"b"},"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [4] {"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","type":"migliore","uci":"f2f3"} [6] {"a":"f2f3","b":"f1e2","distacco":"minimo","pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":5,"percent":53.46534653465347,"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f3"} [8] {"level":5,"percent":33.70786516853933,"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"h7h5"}

## Posizione 558: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2 Be7 9. f3

- FEN: `rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.17: h5 Nd5 Nxd5 exd5 Bf5 Be2 a5 a4 O-O O-O
  - +0.34: O-O O-O-O Nbd7 g4 b5 g5 Nh5 Nd5 Bxd5 exd5
  - +0.40: Nbd7 g4 O-O O-O-O b5 g5 Nh5 Nd5 Bxd5 exd5
  - +0.50: Qc7 g4 O-O O-O-O Nbd7 Kb1 b5 g5 Nh5 Nd5
- Fascia: 2403 partite; vince il Bianco 47.2%, patta 7.8%, vince il Nero 45.0%
- Mosse più giocate: O-O 33.7%, h5 30.9%, Nbd7 28.1%, b5 2.5%, d5 2.0%
- Avversario: **O-O** (33.7%, 810 partite, solida) — DA SPIEGARE
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:h7h5]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e8g8]] compare nel 33,7% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:e1c1]], compare nell'86,3% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","type":"migliore","uci":"h7h5"} [4] {"a":"h7h5","b":"e8g8","distacco":"piccolo","pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":33.70786516853933,"pos":"rn1qk2r/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":5,"percent":86.31578947368422,"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -","top":true,"type":"frequenza","uci":"e1c1"} [7] {"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -","type":"migliore","uci":"e1c1"}

## Posizione 588: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2 Be7 9. f3 O-O

- FEN: `rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.26: O-O-O Nbd7 g4 b5 g5 Nh5 Kb1 Nb6 Na5 Qc7
  - 0.00: a3 a5 Bb5 Na6 O-O-O Nc7 Bb6 d5 Nc5 Bxc5
  - 0.00: a4 Nbd7 g4 Qc7 h4 Nc5 g5 Nxb3 cxb3 Nh5
  - 0.00: h4 Nbd7 g4 b5 a4 bxa4 Rxa4 Nb6 Rxa6 Rxa6
  - 0.00: Be2 Nbd7 Nd5 Bxd5 exd5 Rc8 Na5 Qc7 c4 Bd8
- Fascia: 950 partite; vince il Bianco 46.5%, patta 6.9%, vince il Nero 46.5%
- Mosse più giocate: O-O-O 86.3%, g4 9.2%, Nd5 1.8%, Be2 1.7%, h4 0.3%
- La tua mossa: **O-O-O** (regola: migliore) — DA SPIEGARE
  - Base (mossa): Con l'arrocco il re lascia il centro per c1 e la torre gli si mette accanto, in d1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per c1 e la torre gli si mette accanto, in d1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:e1c1]] compare nell'86,3% delle partite [[f:5]]. Aspettati [[l:Q:b8d7]]: è la risposta più giocata del Nero tra giocatori da 2200 in su (nel 58,5% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -","type":"effetto","uci":"e1c1"} [2] {"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -","type":"migliore","uci":"e1c1"} [4] {"a":"e1c1","b":"a2a3","distacco":"piccolo","pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":86.31578947368422,"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ -","top":true,"type":"frequenza","uci":"e1c1"} [6] {"level":5,"percent":58.54241338112306,"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -","type":"migliore","uci":"b8d7"}

## Posizione 615: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2 Be7 9. f3 O-O 10. O-O-O

- FEN: `rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.38: Nbd7 g4 b5 g5 Nh5 Kb1 Nb6 Na5 Qc7 h4
  - +0.50: b5 Nd5 Nxd5 exd5 Bd7 Na5 Qc7 Kb1 Be8 c4
  - +0.52: Qc7 g4 Nbd7 g5 Nh5 Kb1 b5 Nd5 Bxd5 exd5
  - +0.71: h5 Rg1 a5 a4 Na6 h3 Nb4 g4 Qc7 g5
  - +0.83: Kh8 Kb1 Nbd7 Nd5 Nxd5 exd5 Bf5 g4 Bg6 h4
- Fascia: 837 partite; vince il Bianco 48.0%, patta 6.7%, vince il Nero 45.3%
- Mosse più giocate: Nbd7 58.5%, a5 17.2%, b5 15.5%, Nc6 3.6%, Qc7 3.6%
- Avversario: **Nbd7** (58.5%, 490 partite, solida) — DA SPIEGARE
  - Base (mossa): Con questa mossa entra in gioco il cavallo, che ora è in d7 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa entra in gioco il cavallo, che ora è in d7 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b7b5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:b8d7]] compare nel 58,5% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 2200 in su, [[l:Q:g2g4]], compare nell'83% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -","type":"effetto","uci":"b8d7"} [2] {"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -","type":"migliore","uci":"b8d7"} [4] {"a":"b8d7","b":"b7b5","distacco":"minimo","pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -","secondo":true,"type":"confronto"} [5] {"level":5,"percent":58.54241338112306,"pos":"rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R b - -","top":true,"type":"frequenza","uci":"b8d7"} [6] {"level":5,"percent":83.03693570451436,"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","top":true,"type":"frequenza","uci":"g2g4"} [7] {"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","type":"migliore","uci":"g2g4"}

## Posizione 642: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2 Be7 9. f3 O-O 10. O-O-O Nbd7

- FEN: `r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -`
- Valutazione (dal Bianco), profondità 43, fonte `lichess-cloud-eval`:
  - +0.45: g4 b5 g5 Nh5 Kb1 Nb6 Na5 Rc8 a3 Qc7
  - +0.26: Kb1 b5 g4 b4 Na4 Rb8 g5 Nh5 Nc1 a5
  - +0.07: Rg1 b5 g4 Nb6 g5 Nh5 Kb1 Nc4 Bxc4 bxc4
  - +0.07: a3 h5 Kb1 Rc8 h3 h4 Bg5 b5 Bxh4 Nxe4
  - 0.00: h4 b5 Kb1 Qc7 Nd5 Bxd5 exd5 Nb6 Bxb6 Qxb6
- Fascia: 731 partite; vince il Bianco 46.1%, patta 6.8%, vince il Nero 47.1%
- Mosse più giocate: g4 83.0%, Kb1 10.7%, Nd5 2.6%, h4 2.2%, Qf2 1.1%
- La tua mossa: **g4** (regola: migliore) — DA SPIEGARE
  - Base (mossa): La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: La casa g2 si libera e si allunga la linea davanti all'alfiere in f1 [[f:1]]. Il pedone in g4 controlla la casa h5: se il cavallo in f6 si mette lì, può essere preso [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c1b1]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 2200 in su è la mossa più giocata qui: [[l:P:g2g4]] compare nell'83% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 2200 in su, [[l:Q:b7b5]], compare nell'88,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","type":"effetto","uci":"g2g4"} [2] {"kind":"controlla-casa","params":{"casa":"h5","chi":"f6","da":"g4","pezzo":"n"},"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","type":"effetto","uci":"g2g4"} [3] {"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P1P1/1NN1BP2/PPPQ3P/2KR1B1R b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","type":"migliore","uci":"g2g4"} [5] {"a":"g2g4","b":"c1b1","distacco":"piccolo","pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","secondo":true,"type":"confronto"} [6] {"level":5,"percent":83.03693570451436,"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - -","top":true,"type":"frequenza","uci":"g2g4"} [7] {"level":5,"percent":88.69047619047619,"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P1P1/1NN1BP2/PPPQ3P/2KR1B1R b - -","top":true,"type":"frequenza","uci":"b7b5"} [8] {"pos":"r2q1rk1/1p1nbppp/p2pbn2/4p3/4P1P1/1NN1BP2/PPPQ3P/2KR1B1R b - -","type":"migliore","uci":"b7b5"}

## Posizione 660: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2 Be7 9. f3 O-O 10. O-O-O Nbd7 11. g4

- FEN: `r2q1rk1/1p1nbppp/p2pbn2/4p3/4P1P1/1NN1BP2/PPPQ3P/2KR1B1R b - -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.41: b5 g5 b4 Ne2 Ne8 f4 a5 f5 a4 fxe6
  - +0.46: Qc7 g5 Nh5 Kb1 b5 Nd5 Bxd5 exd5 Nb6 Na5
  - +0.75: Rc8 Kb1 b5 g5 Nh5 Nd5 Bxd5 exd5 Nb6 Na5
  - +0.83: Kh8 g5 Nh5 Rg1 b5 Kb1 Qc7 Nd5 Bxd5 exd5
  - +0.85: Nb6 h4 Rc8 Kb1 h5 gxh5 Nxh5 Rg1 Nc4 Bxc4
- Fascia: 672 partite; vince il Bianco 48.2%, patta 7.6%, vince il Nero 44.2%
- Mosse più giocate: b5 88.7%, Rc8 4.6%, Qc7 4.6%, Nb6 1.5%, d5 0.1%
- Fine della linea: copertura
