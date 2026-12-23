# Scheda dei fatti: Queen's Pawn Game: Accelerated London System (Bianco, livello 1)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w1-queen-s-pawn-game-accelerated-london-system` (classica-tattica), albero `w1-queen-s-pawn-game-accelerated-london-system`
- Metriche: solidità -19 cp, popolarità 3.7%, posizioni da imparare 11, copertura alla mossa 5 2.7%, S 0.29, T 0.11
- Contro: Scelta meno comune: i giocatori della tua fascia fanno queste mosse di partenza con una frequenza del 4%, contro una dell'11% per «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.037090418529330905} [2] {"metric":"popularity","treeId":"w1-three-knights-opening","type":"metrica","value":0.11047229272058502}
- Contro: Meno prevedibile: solo il 3% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 17% di «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.02713630646996216} [2] {"metric":"coverage5","treeId":"w1-three-knights-opening","type":"metrica","value":0.16620767707680367}
- Contro: Cambi mosse più spesso: le tue prime 5 mosse sono le stesse solo nel 29% delle linee, contro il 54% di «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.2850610501251969} [2] {"metric":"S","treeId":"w1-three-knights-opening","type":"metrica","value":0.5430484628728836}

## Obiettivo e piani

Scheda non ancora disponibile per questa apertura.

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l1`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T02:23:10.377Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `repertori-l1`: scripts/data-repertori.ts, scaricata il 2026-12-18T02:23:10.377Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 21991758 partite; vince il Bianco 49.3%, patta 5.4%, vince il Nero 45.4%
- Mosse più giocate: e4 69.7%, d4 17.9%, e3 3.0%, Nf3 2.6%, c4 1.1%
- La tua mossa: **d4** (regola: identita)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:e2e4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 20,9% delle partite di questa fascia [[f:8]]. Aspettati soprattutto [[l:Q:d7d5]], la risposta più giocata del Nero: compare nel 57,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:g8f6]] [[f:10]], che porta in gioco il cavallo [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"43219de980","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":20.89914626258727,"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 3934830 partite; vince il Bianco 49.1%, patta 5.7%, vince il Nero 45.2%
- Mosse più giocate: d5 55.8%, e5 10.7%, e6 9.1%, Nf6 6.2%, Nc6 5.5%
- Avversario: **d5** (55.8%, 2196884 partite, solida)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d7d5]] compare nel 57,2% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:c1f4]], la risposta più giocata del Bianco: compare nel 26,2% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:10]], che sfida il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"fa4b9fedff","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":26.247542612100737,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [11] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **e5** (10.7%, 419312 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:e7e5]] è un errore [[f:1]]. Il pedone in e5 è indifeso, e con [[l:Q:d4e5]] il Bianco lo prende e guadagna materiale [[f:2]][[f:3]][[f:4]][[f:5]]. Dopo [[l:P:e7e5]] il Bianco ha un vantaggio chiaro [[f:6]].
  - Approfondita: Giocare [[l:P:e7e5]] è un errore [[f:1]]. Il pedone in e5 è indifeso, e con [[l:Q:d4e5]] il Bianco lo prende e guadagna materiale [[f:2]][[f:3]][[f:4]][[f:5]]. Dopo [[l:P:e7e5]] il Bianco ha un vantaggio chiaro [[f:6]]. Nelle partite di questa fascia la mossa [[l:P:e7e5]] si gioca nel 7,4% dei casi [[f:7]].
  - Fatti: [1] {"minCp":98,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"perdita","uci":"e7e5"} [2] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [4] {"kind":"indifeso","params":{"casa":"e5"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"statico"} [5] {"base":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","line":["d4e5"],"points":1,"side":"w","type":"materiale"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [7] {"level":2,"percent":7.4347201125273195,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e5"}

## Posizione 2: 1. d4 d5

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.27: c4 dxc4 Nf3 Nf6 e3 c5 Bxc4 e6 O-O a6
  - +0.16: Nf3 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O
  - +0.09: e3 Nf6 c4 e6 Nf3 Be7 Be2 dxc4 O-O c5
  - +0.05: Bf4 c5 e3 cxd4 exd4 Nc6 Nf3 Bf5 c4 e6
  - 0.00: c3 Nf6 Nf3 e6 Bf4 Bd6 e3 O-O Nbd2 c5
- Fascia: 2185245 partite; vince il Bianco 48.5%, patta 5.6%, vince il Nero 45.8%
- Mosse più giocate: Bf4 20.7%, Nc3 19.4%, Nf3 15.2%, e3 15.2%, c4 12.8%
- La tua mossa: **Bf4** (regola: identita)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra accelerato» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra accelerato» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c2c4]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:c1f4]] è la scelta più giocata della tua fascia in questa posizione, nel 26,2% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 37,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"c1f4","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":26.247542612100737,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 3: 1. d4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +1.13: dxe5 Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O
  - +0.19: e3 exd4 exd4 d5 Nf3 Nc6 Be2 Be7 O-O Nf6
  - +0.15: Nc3 exd4 Qxd4 Nc6 Qe3+ Nge7 Nd5 d6 Nf3 Ne5
- Fascia: 415861 partite; vince il Bianco 52.4%, patta 5.9%, vince il Nero 41.7%
- Mosse più giocate: dxe5 53.0%, Nf3 12.6%, e3 10.2%, e4 5.6%, c3 5.4%
- La tua mossa: **dxe5** (regola: punizione)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e2e3]], la differenza è sensibile [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d4e5]] compare nel 60,3% delle partite [[f:6]]. La risposta più giocata del Nero, [[l:Q:b8c6]], compare nel 40,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"e2e3","distacco":"sensibile","pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":60.26860609267777,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":2,"percent":40.25639317426932,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 4: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 450816 partite; vince il Bianco 52.8%, patta 4.8%, vince il Nero 42.3%
- Mosse più giocate: Nc6 38.3%, Nf6 17.1%, Bf5 14.4%, e6 12.1%, f6 3.3%
- Avversario: **Nc6** (38.3%, 172628 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c5]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 37,8% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco (nel 57,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":57.45396331242625,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **Nf6** (17.1%, 76903 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nella tua fascia [[l:P:g8f6]] si vede nel 20,4% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nel 58,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":20.373209291610415,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":2,"percent":58.43445399451574,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}
- Avversario: **Bf5** (14.4%, 64883 partite, solida)
  - Base (mossa): L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c8f5]] compare nel 14,4% delle partite di questa fascia [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco (nel 58,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"c8f5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":14.437919003600754,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":2,"percent":58.137158961913336,"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **e6** (12.1%, 54741 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite di questa fascia la mossa [[l:P:e7e6]] si gioca nel 13,4% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco: compare nel 56,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":13.401452385832545,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":2,"percent":56.28851239355712,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 5: 1. d4 e5 2. dxe5

- FEN: `rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +1.07: Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O Qd2
  - +1.21: h6 Nf3 Nc6 e4 Nge7 Bf4 Ng6 Bg3 Bb4+ c3
  - +1.24: d6 Nf3 Nc6 Bg5 f6 exf6 Nxf6 Nc3 Be7 e3
  - +1.27: a6 Nf3 Nc6 Nc3 Bb4 Qd3 d5 exd6 Bxd6 Bg5
  - +1.38: f6 e4 Nc6 Nf3 fxe5 Bc4 Nf6 Ng5 d5 Bxd5
- Fascia: 217948 partite; vince il Bianco 53.4%, patta 6.2%, vince il Nero 40.4%
- Mosse più giocate: Nc6 24.8%, Bc5 17.5%, f6 12.4%, d6 11.0%, Bb4+ 9.7%
- Fine della linea: copertura

## Posizione 6: 1. d4 d5 2. Bf4 Nc6

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: e3 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 e6 Nd2 Bd6
  - +0.24: Nc3 a6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Nf6
  - +0.23: a3 f6 Bg3 e5 dxe5 fxe5 e4 dxe4 Qxd8+ Kxd8
  - +0.21: Nf3 Bg4 c4 e6 e3 Nf6 c5 Nh5 Nbd2 Nxf4
  - +0.09: c4 dxc4 Nf3 Nf6 e3 e5 Bxe5 Bb4+ Nfd2 b5
- Fascia: 176091 partite; vince il Bianco 51.8%, patta 4.6%, vince il Nero 43.6%
- Mosse più giocate: e3 54.7%, Nf3 22.9%, Nc3 12.4%, c3 6.5%, Qd3 0.6%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e2e3]] compare nel 57,5% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 40,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":57.45396331242625,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":40.1230723300871,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 7: 1. d4 d5 2. Bf4 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nd2 c5 e3 e6 Ngf3 Qb6 Rb1 cxd4 exd4 Bd7
  - +0.10: Nf3 c5 e3 e6 Nbd2 Qb6 Rb1 Bd7 dxc5 Bxc5
  - +0.10: e3 e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7
  - 0.00: c3 c5 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: h3 c5 e3 cxd4 exd4 Bf5 Nf3 Nc6 Bb5 Rc8
- Fascia: 86041 partite; vince il Bianco 51.5%, patta 4.5%, vince il Nero 43.9%
- Mosse più giocate: e3 54.7%, Nf3 21.0%, Nc3 14.0%, Nd2 1.9%, c3 1.8%
- La tua mossa: **Nd2** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da d2 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da d2 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b1d2]] compare nell'1,5% delle partite di questa fascia [[f:6]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:b8c6]], che compare nel 40,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":1.5100122128257714,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"b1d2"} [7] {"level":2,"percent":40.867440439828954,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 8: 1. d4 d5 2. Bf4 Bf5

- FEN: `rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.17: e3 Nf6 c4 e6 Nf3 Bd6 Bxd6 cxd6 cxd5 Nxd5
  - +0.17: c4 e6 e3 Nf6 Nf3 Bd6 Bxd6 cxd6 cxd5 Nxd5
  - +0.17: Nf3 e6 e3 Nf6 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5
  - +0.12: Nd2 e6 e3 Bd6 Bxd6 Qxd6 Ngf3 Nf6 c4 O-O
  - +0.05: c3 e6 e3 Bd6 Bxd6 cxd6 Ne2 Nf6 Ng3 Bg6
- Fascia: 64768 partite; vince il Bianco 53.5%, patta 5.4%, vince il Nero 41.1%
- Mosse più giocate: e3 53.7%, Nf3 19.9%, Nc3 15.6%, c3 2.6%, Nd2 2.0%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata della tua fascia in questa posizione, nel 58,1% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 47,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8f6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":58.137158961913336,"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":47.08772875872064,"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 9: 1. d4 d5 2. Bf4 e6

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nf3 Nf6 e3 c5 c3 Be7 Nbd2 O-O Ne5 Nfd7
  - +0.07: e3 Nf6 Nf3 c5 c3 Qb6 Qc2 Bd6 Bg3 h6
  - 0.00: c3 Nf6 e3 Bd6 Nf3 O-O Bd3 c5 O-O Nc6
- Fascia: 67585 partite; vince il Bianco 53.1%, patta 4.6%, vince il Nero 42.3%
- Mosse più giocate: e3 54.3%, Nf3 24.8%, Nc3 12.6%, c3 2.4%, Qd3 0.8%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:g1f3]] compare nel 28,2% delle partite di questa fascia [[f:6]]. La risposta più giocata del Nero, [[l:Q:f8d6]], compare nel 23,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"e2e3","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":28.201827084888592,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [7] {"level":2,"percent":23.085257470826807,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8d6"}

## Posizione 10: 1. d4 d5 2. Bf4 Nc6 3. e3

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.32: Nf6 Nd2 Bf5 Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3
  - +0.42: e6 c4 Nf6 Nc3 Bb4 Rc1 O-O a3 Bxc3+ Rxc3
  - +0.45: Bf5 c4 Nf6 Nf3 e6 Nc3 Bb4 Rc1 O-O a3
- Fascia: 96095 partite; vince il Bianco 52.0%, patta 4.6%, vince il Nero 43.4%
- Mosse più giocate: Nf6 41.0%, Bf5 22.8%, e6 12.5%, f6 8.3%, e5 5.9%
- Avversario: **Nf6** (41.0%, 39409 partite, solida)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata della tua fascia in questa posizione, nel 40,1% delle partite [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:g1f3]], che compare nel 38,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":40.1230723300871,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":2,"percent":38.772357923968684,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}
- Avversario: **Bf5** (22.8%, 21936 partite, solida)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:c8f5]] si gioca nel 26,9% dei casi [[f:7]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 29% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c2c4]] [[f:9]], che sfida il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [4] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"c8f5","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":26.868990508348944,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [8] {"level":2,"percent":28.971134462158748,"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [10] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 11: 1. d4 d5 2. Bf4 Nf6 3. Nd2

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Qb6 Ngf3 Nc6 dxc5 Qxb2 Rb1 Qc3 Bb5
  - +0.03: Bf5 e3 e6 Ngf3 Nbd7 c3 h6 Qb3 Qc8 h3
  - +0.07: e6 Ngf3 c5 e3 Qb6 Rb1 cxd4 exd4 Bd7 c3
- Fascia: 1650 partite; vince il Bianco 50.6%, patta 4.5%, vince il Nero 44.8%
- Mosse più giocate: Nc6 45.3%, e6 17.9%, Bf5 12.8%, Nh5 4.2%, Ne4 3.4%
- Avversario: **Nc6** (45.3%, 748 partite, solida)
  - Base (mossa): Il cavallo in c6 attacca il pedone in d4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c6 attacca il pedone in d4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:c7c5]], e questa mossa resta poco indietro [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata della tua fascia in questa posizione, nel 40,9% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:e2e3]], compare nel 46,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"b8c6","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":40.867440439828954,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":46.286701208981,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 12: 1. d4 d5 2. Bf4 Bf5 3. e3

- FEN: `rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.10: Nf6 Bd3 Bxd3 cxd3 e6 Nc3 c6 Nf3 Nh5 Bg5
  - +0.15: e6 Nf3 Nf6 Nbd2 Nbd7 c4 Be7 Be2 c5 O-O
  - +0.19: Nd7 c4 e6 Nd2 Ngf6 Ngf3 Be7 Be2 O-O O-O
- Fascia: 34688 partite; vince il Bianco 54.1%, patta 5.2%, vince il Nero 40.7%
- Mosse più giocate: e6 46.0%, Nc6 26.7%, Nf6 13.4%, c6 2.2%, Qd7 2.1%
- Fine della linea: copertura

## Posizione 13: 1. d4 d5 2. Bf4 e6 3. Nf3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.12: Bd6 Bxd6 Qxd6 c4 Nf6 e3 O-O Nc3 dxc4 Bxc4
  - +0.12: c5 e3 Nf6 Nbd2 Qb6 Rb1 Bd6 dxc5 Qxc5 Be2
  - +0.14: Nf6 Nbd2 c5 e3 Qb6 Rb1 Bd6 dxc5 Qxc5 Be2
  - +0.22: a6 e3 c5 Nbd2 Nd7 c3 Ngf6 Ne5 Qb6 Rb1
  - +0.28: h6 e3 Nf6 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5 Bc4
- Fascia: 26960 partite; vince il Bianco 54.9%, patta 4.4%, vince il Nero 40.7%
- Mosse più giocate: Bd6 19.6%, Nc6 17.6%, Nf6 17.2%, Bb4+ 11.8%, c5 8.2%
- Fine della linea: copertura

## Posizione 14: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.29: Nd2 Bf5 c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5
  - +0.28: a3 Bg4 Nf3 e6 c4 Bd6 Bg5 h6 Bh4 Be7
  - +0.27: Nf3 Bg4 Nbd2 e6 h3 Bxf3 Qxf3 Bd6 c3 Bxf4
  - +0.18: Bd3 Nb4 Bb5+ c6 Ba4 Bf5 a3 Na6 Nd2 e6
  - +0.15: Bb5 e6 c3 Bd6 Nf3 O-O Nbd2 Ne7 Bd3 c5
- Fascia: 59588 partite; vince il Bianco 51.8%, patta 4.7%, vince il Nero 43.4%
- Mosse più giocate: Nf3 34.7%, Bd3 22.9%, c3 15.8%, Bb5 7.9%, Nc3 6.8%
- La tua mossa: **Nd2** (regola: migliore)
  - Base (mossa): Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a2a3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:b1d2]] si vede nel 4,6% delle partite [[f:6]]. Aspettati [[l:Q:c8f5]]: è la risposta più giocata del Nero (nel 39,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"a2a3","distacco":"minimo","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":4.5668909648106615,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"b1d2"} [7] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 15: 1. d4 d5 2. Bf4 Nc6 3. e3 Bf5

- FEN: `r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.46: c4 Nf6 Nc3 e6 Nf3 a6 h3 Ne4 Nd2 Nxc3
  - +0.36: a3 Nf6 Nd2 e6 c4 h6 Bg3 Bd6 Ngf3 O-O
  - +0.33: Nd2 e6 c4 Nf6 a3 h6 Bg3 Bd6 Ngf3 O-O
  - +0.32: Nf3 e6 a3 Bd6 Bg3 Nf6 c4 O-O Nc3 Rc8
  - +0.26: Bd3 Bxd3 Qxd3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 h6
- Fascia: 31166 partite; vince il Bianco 51.1%, patta 4.5%, vince il Nero 44.4%
- Mosse più giocate: Nf3 28.8%, Bd3 24.1%, c3 14.7%, Bb5 7.5%, Nc3 7.0%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a2a3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:c2c4]] si vede nell'8% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 35,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:8]], che difende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"a2a3","distacco":"minimo","pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":8.029035378560193,"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"c2c4"} [7] {"level":2,"percent":35.18950961020298,"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 16: 1. d4 d5 2. Bf4 Nf6 3. Nd2 Nc6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.29: e3 Bf5 c4 e6 Rc1 Be7 a3 O-O Be2 Bd6
  - +0.24: c3 Bf5 e3 e6 Ngf3 Bd6 Qb3 Rb8 Bxd6 cxd6
  - +0.13: Ngf3 Nh5 Be3 e6 c4 Be7 g3 Nf6 Bh3 a5
  - -0.08: Nb3 Bg4 Nf3 e6 e3 Bd6 h3 Bh5 Bb5 Nd7
  - -0.26: Ndf3 Nh5 Bd2 g6 e3 Bg7 Bb5 O-O Bxc6 bxc6
- Fascia: 880 partite; vince il Bianco 49.2%, patta 4.1%, vince il Nero 46.7%
- Mosse più giocate: e3 48.9%, c3 26.5%, Ngf3 17.7%, Nb3 1.6%, c4 1.1%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata della tua fascia in questa posizione, nel 46,3% delle partite [[f:6]]. Aspettati [[l:Q:c8f5]]: è la risposta più giocata del Nero (nel 39,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"c2c3","distacco":"minimo","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":46.286701208981,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 17: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.30: Bf5 c4 e6 Ngf3 Bd6 Bg5 O-O Be2 h6 Bh4
  - +0.31: Bg4 Be2 Bxe2 Nxe2 e6 O-O Bd6 c4 O-O Qc2
  - +0.39: a6 c4 Bf5 Ngf3 e6 Rc1 Bd6 Ne5 O-O Be2
  - +0.39: e6 Ngf3 Bd6 Bg3 O-O c4 b6 Rc1 Bb7 Bd3
  - +0.40: h6 Ngf3 e6 Bg3 Bd6 c4 O-O Rc1 Re8 Ne5
- Fascia: 3231 partite; vince il Bianco 50.7%, patta 4.0%, vince il Nero 45.2%
- Mosse più giocate: Bf5 31.0%, Bg4 23.7%, e6 23.0%, e5 6.7%, Ne4 5.4%
- Avversario: **Bf5** (31.0%, 1000 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8g4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:c8f5]] compare nel 39,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c2c3]], la risposta più giocata del Bianco: compare nel 37,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a2a3]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [4] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"c8g4","distacco":"minimo","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"level":2,"percent":37.73508866200967,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 18: 1. d4 d5 2. Bf4 Nc6 3. e3 Bf5 4. c4

- FEN: `r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.36: Nf6 Nc3 e6 a3 a6 Bg5 dxc4 Bxc4 h6 Bxf6
  - +0.48: e6 cxd5 exd5 Nc3 Nf6 Rc1 a6 Bd3 Bxd3 Qxd3
  - +0.55: dxc4 Nc3 e6 Bxc4 Bd6 Nge2 Nf6 Bg5 Be7 O-O
  - +1.06: e5 Bxe5 Nxe5 dxe5 Bb4+ Nc3 Bxc3+ bxc3 Ne7 Qb3
  - +1.24: a5 cxd5 Nb4 Nc3 Nf6 g4 Bxg4 f3 Bd7 e4
- Fascia: 1556 partite; vince il Bianco 52.8%, patta 3.2%, vince il Nero 44.0%
- Mosse più giocate: dxc4 38.9%, e6 23.5%, Nb4 19.8%, Nf6 11.8%, Qd7 1.7%
- Fine della linea: copertura

## Posizione 19: 1. d4 d5 2. Bf4 Nf6 3. Nd2 Nc6 4. e3

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.30: Bf5 c4 e6 Ngf3 Bd6 Bg5 O-O Be2 h6 Bh4
  - +0.31: Bg4 Be2 Bxe2 Nxe2 e6 O-O Bd6 c4 O-O Qc2
  - +0.39: a6 c4 Bf5 Ngf3 e6 Rc1 Bd6 Ne5 O-O Be2
  - +0.39: e6 Ngf3 Bd6 Bg3 O-O c4 b6 Rc1 Bb7 Bd3
  - +0.40: h6 Ngf3 e6 Bg3 Bd6 c4 O-O Rc1 Re8 Ne5
- Fascia: 3231 partite; vince il Bianco 50.7%, patta 4.0%, vince il Nero 45.2%
- Mosse più giocate: Bf5 31.0%, Bg4 23.7%, e6 23.0%, e5 6.7%, Ne4 5.4%
- Fine della linea: copertura

## Posizione 20: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.30: a3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.30: c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.27: Ngf3 e6 c4 Bd6 Bg3 O-O a3 Ne7 Be2 b6
  - +0.25: Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3 O-O Bxc6 bxc6
  - +0.24: Rc1 e6 c4 Bd6 Bxd6 Qxd6 a3 O-O Ngf3 a5
- Fascia: 1900 partite; vince il Bianco 47.8%, patta 4.6%, vince il Nero 47.6%
- Mosse più giocate: c3 40.5%, Ngf3 31.6%, Bd3 11.2%, c4 4.7%, Bb5 4.5%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Ora il cavallo in c6 non ha più libera la casa b4, controllata dal pedone in a3 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Ora il cavallo in c6 non ha più libera la casa b4, controllata dal pedone in a3 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite di questa fascia la mossa [[l:P:a2a3]] si gioca nel 2,9% dei casi [[f:5]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero (nel 70,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"a2a3"} [4] {"a":"a2a3","b":"c2c4","distacco":"minimo","pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":2.9285330467490596,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"frequenza","uci":"a2a3"} [6] {"level":2,"percent":70.33248081841433,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 21: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.11: e6 c4 dxc4 Bxc4 Bd6 Bg5 h6 Bh4 g5 Bg3
  - +0.14: a6 c4 e6 Ngf3 Bd6 Bg5 Be7 Rc1 h6 Bh4
  - +0.17: h6 c4 e6 Rc1 Bd6 Bxd6 Qxd6 Qb3 Nd8 Be2
  - +0.18: Nd7 Ngf3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Be2
  - +0.20: a5 c4 e6 Qb3 Bd6 Bxd6 Qxd6 c5 Qd7 Qxb7
- Fascia: 24 partite; vince il Bianco 58.3%, patta 4.2%, vince il Nero 37.5%
- Mosse più giocate: e6 75.0%, e5 8.3%, a6 4.2%, Qd7 4.2%, Nh5 4.2%
- Fine della linea: dati-insufficienti
