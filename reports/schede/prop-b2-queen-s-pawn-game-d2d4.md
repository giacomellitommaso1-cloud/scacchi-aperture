# Scheda dei fatti: Queen's Pawn Game (Nero, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:b2-queen-s-pawn-game-d2d4` (sistema), albero `b2-queen-s-pawn-game-d2d4`
- Metriche: solidità -8 cp, popolarità 57.2%, posizioni da imparare 12, copertura alla mossa 5 0.3%, S 0.78, T 0.00
- Pro: Scelta più comune: i giocatori della tua fascia fanno queste mosse di partenza con una frequenza del 57%, contro una del 10% per «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"b2-queen-s-pawn-game-d2d4","type":"metrica","value":0.5721341711635571} [2] {"metric":"popularity","treeId":"b2-indian-defense-d2d4","type":"metrica","value":0.10287150527497141}
- Pro: Schema più ripetitivo: le tue prime 5 mosse sono le stesse nel 78% delle linee, contro il 38% di «Difesa Indiana» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"b2-queen-s-pawn-game-d2d4","type":"metrica","value":0.7784040005454961} [2] {"metric":"S","treeId":"b2-indian-defense-d2d4","type":"metrica","value":0.3777610676047163}

## Obiettivo e piani

Scheda non ancora disponibile per questa apertura.

## Fonti

- `chess-openings`: https://github.com/lichess-org/chess-openings, scaricata il 2026-12-18T01:48:41.547Z, versione 48a8c0e733facfdc9a3723fe882e51ec28014074
- `explorer-l2`: https://explorer.lichess.ovh/lichess, scaricata il 2026-12-18T01:37:51.196Z, versione finestra 2025-12..2026-11
- `lichess-cloud-eval`: https://lichess.org/api/cloud-eval, scaricata il 2026-12-22T19:30:10Z, versione API cloud-eval (risposte salvate in cache)
- `lichess-eval-archive`: https://database.lichess.org/lichess_db_eval.jsonl.zst, scaricata il 2026-12-22T19:26:17Z, versione etag "6b0fc34a-54046f32a"; last-modified Wed, 02 Dec 2026 07:05:46 GMT
- `repertori-l2`: scripts/data-repertori.ts, scaricata il 2026-12-18T01:37:51.196Z, versione data:repertori formato 1

## Posizione 0: posizione iniziale

- FEN: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 75, fonte `lichess-eval-archive`:
  - +0.19: e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6
  - +0.15: d4 Nf6 Nf3 e6 c4 d5 Nc3 Bb4 Qa4+ Nc6
  - +0.14: Nf3 d5 d4 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6
- Fascia: 56666487 partite; vince il Bianco 50.2%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: e4 68.8%, d4 20.9%, Nf3 2.3%, e3 1.9%, c4 1.7%
- Avversario: **d4** (20.9%, 11842812 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:e2e4]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 20,9% delle partite di questa fascia [[f:8]]. Aspettati soprattutto [[l:Q:d7d5]], la risposta più giocata del Nero: compare nel 57,2% delle partite [[f:9]]. L'analisi risponde con [[l:Q:g8f6]] [[f:10]], che porta in gioco il cavallo [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"43219de980","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":20.89914626258727,"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 1: 1. d4

- FEN: `rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.15: Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3
  - +0.21: d5 c4 c6 Nc3 dxc4 e3 b5 a4 b4 Ne4
  - +0.27: c6 e4 d5 e5 Bf5 Nd2 e6 Nb3 a6 c3
- Fascia: 11842813 partite; vince il Bianco 51.0%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: d5 57.2%, Nf6 10.3%, e6 8.2%, e5 7.4%, d6 3.3%
- La tua mossa: **d5** (regola: identita)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d7d5]] compare nel 57,2% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:c1f4]], la risposta più giocata del Bianco: compare nel 26,2% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:10]], che sfida il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"fa4b9fedff","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":26.247542612100737,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [11] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 2: 1. d4 d5

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.27: c4 dxc4 Nf3 Nf6 e3 c5 Bxc4 e6 O-O a6
  - +0.16: Nf3 e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O
  - +0.09: e3 Nf6 c4 e6 Nf3 Be7 Be2 dxc4 O-O c5
  - +0.05: Bf4 c5 e3 cxd4 exd4 Nc6 Nf3 Bf5 c4 e6
  - 0.00: c3 Nf6 Nf3 e6 Bf4 Bd6 e3 O-O Nbd2 c5
- Fascia: 6761753 partite; vince il Bianco 51.5%, patta 4.2%, vince il Nero 44.3%
- Mosse più giocate: Bf4 26.2%, c4 24.8%, Nf3 15.4%, Nc3 12.6%, e3 11.1%
- Avversario: **Bf4** (26.2%, 1774794 partite, solida)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra accelerato» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra accelerato» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c2c4]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:c1f4]] è la scelta più giocata della tua fascia in questa posizione, nel 26,2% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 37,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"c1f4","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":26.247542612100737,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}
- Avversario: **c4** (24.8%, 1675614 partite, solida)
  - Base (mossa): Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Il pedone, in c4, è indifeso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Gambetto di Donna» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:c2c4]] compare nel 24,8% delle partite di questa fascia [[f:8]]. Aspettati soprattutto [[l:Q:d5c4]], la risposta più giocata del Nero: compare nel 39,5% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"statico"} [4] {"openingId":"834d23e5e0","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [7] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":24.780763213326484,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"c2c4"} [9] {"level":2,"percent":39.464422478044355,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5c4"}
- Avversario: **Nf3** (15.4%, 1041352 partite, solida)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Zukertort Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Zukertort Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c2c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:g1f3]] si gioca nel 15,4% dei casi [[f:7]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:b8c6]], che compare nel 37,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 e alla donna in d8 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"aac09b90fc","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":15.40062170268568,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":37.402908075459806,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}
- Avversario: **Nc3** (12.6%, 851703 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:c2c4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:b1c3]] compare nel 12,6% delle partite di questa fascia [[f:7]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 51,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"6c33ec02e1","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":12.59589044438624,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":51.881225904791506,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}
- Avversario: **e3** (11.1%, 748847 partite, solida)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:c2c4]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:e2e3]] si gioca nell'11,1% dei casi [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 30,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b7b6]] [[f:8]], che lasciando b7 apre la strada all'alfiere in c8 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"openingId":"22df539a21","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"e2e3","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":11.074746445189582,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":30.820552603371098,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b7b6"} [9] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b7b6"}

## Posizione 3: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 1771017 partite; vince il Bianco 52.7%, patta 4.2%, vince il Nero 43.1%
- Mosse più giocate: Nc6 37.8%, Nf6 20.4%, Bf5 14.4%, e6 13.4%, c5 2.9%
- La tua mossa: **c5** (regola: identita)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. In c5 il pedone è indifeso [[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Accelerated London System, Steinitz Countergambit» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:c7c5]] compare nel 2,9% delle partite di questa fascia [[f:8]]. La risposta più giocata del Bianco, [[l:Q:e2e3]], compare nel 41,1% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"indifeso","params":{"casa":"c5"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"statico"} [4] {"openingId":"ccf31100a4","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [7] {"a":"c7c5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":2.943393541676901,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [9] {"level":2,"percent":41.06854263713281,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [10] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"}

## Posizione 4: 1. d4 d5 2. c4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.16: c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 e3
  - +0.20: e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 h6 Bh4
  - +0.26: dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6
  - +0.40: c5 cxd5 Qxd5 Nf3 cxd4 Nc3 Qa5 Nxd4 Nf6 a3
  - +0.42: Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4 a3 Bxc3+ bxc3
- Fascia: 1677815 partite; vince il Bianco 54.2%, patta 3.9%, vince il Nero 41.8%
- Mosse più giocate: dxc4 39.5%, e6 17.6%, Nf6 17.5%, c6 12.6%, e5 3.3%
- La tua mossa: **c6** (regola: migliore)
  - Base (mossa): Il pedone in c6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in c6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. Lasciando c7, la mossa apre la strada alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Slava» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:c7c6]] si vede nel 12,6% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:b1c3]], compare nel 43,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [3] {"openingId":"9a02478e7c","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"c7c6"} [6] {"a":"c7c6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":12.592329905263691,"pos":"rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c7c6"} [8] {"level":2,"percent":43.88229795000779,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 5: 1. d4 d5 2. Nf3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.05: e6 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.09: Nf6 c4 e6 Nc3 Bb4 Qa4+ Nc6 e3 O-O Qc2
  - +0.12: c5 c4 Nf6 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4
  - +0.16: Nd7 g3 Nb6 Nc3 Bf5 Nh4 e6 Nxf5 exf5 Qd3
  - +0.17: c6 Bf4 Bf5 c4 dxc4 Nbd2 Nf6 Nxc4 e6 a3
- Fascia: 1244053 partite; vince il Bianco 50.9%, patta 4.3%, vince il Nero 44.8%
- Mosse più giocate: Nc6 37.4%, Nf6 22.2%, e6 11.0%, Bf5 9.9%, Bg4 5.9%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e7e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nella tua fascia [[l:P:g8f6]] si vede nel 22,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco: compare nel 27,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:9]], che sfida il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"ac94cbc806","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":22.15315585429238,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":27.79561447419145,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [10] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 6: 1. d4 d5 2. Nc3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 64, fonte `lichess-eval-archive`:
  - -0.07: Nf6 Bf4 e6 Nb5 Na6 e3 Be7 Nf3 c6 Nc3
  - +0.03: Bf5 f3 Nf6 g4 Bg6 g5 Nh5 e4 dxe4 fxe4
  - +0.09: c5 e4 dxe4 d5 Nf6 Nge2 e6 Nf4 Nxd5 Ncxd5
- Fascia: 875174 partite; vince il Bianco 49.6%, patta 4.3%, vince il Nero 46.1%
- Mosse più giocate: Nf6 51.9%, e6 15.4%, Nc6 13.5%, c6 7.1%, Bf5 5.6%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Queen's Pawn Game: Chigorin Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8f5]], è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:g8f6]] compare nel 51,9% delle partite [[f:8]]. Aspettati [[l:Q:c1f4]]: è la risposta più giocata del Bianco (nel 43,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"6038c084a1","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"c8f5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":51.881225904791506,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":43.801482541633284,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 7: 1. d4 d5 2. e3

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.04: b6 c4 e6 g3 Bb7 Bg2 Nf6 cxd5 exd5 Nh3
  - +0.06: Nf6 c4 e6 Nf3 Nbd7 c5 a5 Nc3 Be7 Bd3
  - +0.09: Nd7 Nf3 Ngf6 b3 c5 Bb2 cxd4 exd4 g6 Nc3
  - +0.09: c6 Bd3 Nf6 Nf3 Bg4 h3 Bh5 Nbd2 e6 c4
  - +0.11: e6 Nf3 Nf6 Bd3 Be7 O-O O-O c4 dxc4 Bxc4
- Fascia: 790187 partite; vince il Bianco 48.3%, patta 4.6%, vince il Nero 47.1%
- Mosse più giocate: Nc6 30.8%, Nf6 24.3%, e6 15.0%, Bf5 12.3%, c6 4.0%
- La tua mossa: **Nf6** (regola: identita)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Apertura di pedone di Donna» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Apertura di pedone di Donna» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:b7b6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nella tua fascia [[l:P:g8f6]] si vede nel 24,3% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 24,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"706720bfed","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b7b6"} [6] {"a":"b7b6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":24.269318528398973,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":24.657334112521916,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 8: 1. d4 d5 2. Bf4 c5

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.06: e3 Nc6 Nf3 cxd4 exd4 Nf6 Nbd2 Qb6 Nb3 Bg4
  - 0.00: Nc3 Nc6 e4 cxd4 exd5 dxc3 dxc6 Qxd1+ Rxd1 bxc6
  - 0.00: c3 Nf6 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: dxc5 e6 e4 Nc6 exd5 exd5 Nc3 Nf6 Nb5 Bxc5
  - -0.04: Nf3 cxd4 c3 dxc3 Nxc3 e6 e4 dxe4 Qxd8+ Kxd8
- Fascia: 52595 partite; vince il Bianco 47.8%, patta 3.5%, vince il Nero 48.6%
- Mosse più giocate: e3 41.1%, c3 22.2%, dxc5 15.7%, Nf3 13.9%, Nc3 4.2%
- Avversario: **e3** (41.1%, 21600 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro del pedone in c5, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro del pedone in c5, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata della tua fascia in questa posizione, nel 41,1% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero: compare nel 40,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8f6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":41.06854263713281,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":40.530267915082966,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 9: 1. d4 d5 2. c4 c6

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.21: Nc3 Nf6 Nf3 e6 Bg5 h6 Bh4 Be7 e3 O-O
  - +0.20: Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Be2 Nbd7
  - +0.18: cxd5 cxd5 Bf4 Nf6 e3 Nc6 Bb5 e6 Nc3 Bd6
  - +0.11: e3 Bf5 Nf3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O Be7
  - +0.08: g3 g6 Bg2 Nf6 Nf3 Bg7 b3 dxc4 bxc4 O-O
- Fascia: 269562 partite; vince il Bianco 51.6%, patta 4.0%, vince il Nero 44.4%
- Mosse più giocate: Nc3 43.9%, Nf3 16.9%, cxd5 12.6%, e3 12.4%, c5 6.9%
- Avversario: **Nc3** (43.9%, 118290 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Slava» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Slava» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b1c3]] compare nel 43,9% delle partite [[f:7]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:g8f6]], che compare nel 46,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d5c4]] [[f:9]], che prende il pedone in c4 senza che si possa riprendere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"openingId":"e5a39e6308","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":43.88229795000779,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":46.38000302576947,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [10] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"}

## Posizione 10: 1. d4 d5 2. Nf3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: c4 e6 Nc3 Be7 Bf4 O-O e3 Nbd7 Be2 dxc4
  - +0.04: e3 c5 Be2 Nc6 O-O cxd4 exd4 Bg4 h3 Bh5
  - +0.01: g3 Bf5 c4 e6 Nc3 h6 Bf4 Nbd7 cxd5 Nxd5
  - 0.00: a3 e6 e3 Be7 Be2 b6 b3 Bb7 Bb2 O-O
  - 0.00: c3 e6 Bf4 Bd6 Bg3 b6 e3 O-O Nbd2 c5
- Fascia: 347598 partite; vince il Bianco 49.9%, patta 4.4%, vince il Nero 45.7%
- Mosse più giocate: e3 27.8%, Bf4 22.6%, Nc3 19.9%, c4 7.5%, g3 6.3%
- Fine della linea: copertura

## Posizione 11: 1. d4 d5 2. Nc3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - 0.00: Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O Be2 c6
  - -0.11: Nf3 c5 dxc5 Nc6 e3 e6 Bd3 Bxc5 O-O O-O
  - -0.14: e3 a6 Nf3 e6 Bd3 c5 dxc5 Nbd7 O-O Nxc5
  - -0.15: Bg5 Nbd7 Nf3 e6 e4 h6 Bxf6 Nxf6 Qd3 c6
- Fascia: 514252 partite; vince il Bianco 49.0%, patta 4.2%, vince il Nero 46.8%
- Mosse più giocate: Bf4 43.8%, Nf3 22.0%, Bg5 11.4%, e3 6.0%, f3 5.9%
- Fine della linea: copertura

## Posizione 12: 1. d4 d5 2. e3 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nf3 c5 Be2 Nc6 O-O Bf5 c4 dxc4 Bxc4 e6
  - +0.04: c4 e6 Nf3 Be7 Nc3 O-O a3 b6 cxd5 exd5
  - 0.00: h3 b6 Bb5+ c6 Be2 e6 Nf3 Nbd7 b3 Ne4
  - 0.00: Be2 e6 Nf3 b6 b3 Bd6 O-O Bb7 c4 O-O
  - -0.03: a3 Bf5 c4 e6 Nf3 Nbd7 Nc3 c6 Nh4 Bg4
- Fascia: 225876 partite; vince il Bianco 46.9%, patta 4.4%, vince il Nero 48.7%
- Mosse più giocate: Nf3 24.7%, c4 16.5%, Bd3 14.4%, Nc3 10.3%, h3 6.0%
- Fine della linea: copertura

## Posizione 13: 1. d4 d5 2. Bf4 c5 3. e3

- FEN: `rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - 0.00: Nf6 Nf3 e6 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7 c3
  - 0.00: Nc6 Nf3 cxd4 exd4 Bf5 c4 e6 Nc3 Bb4 cxd5
  - 0.00: cxd4 exd4 Nc6 Nf3 Bf5 c4 e6 Nc3 Bb4 cxd5
- Fascia: 21574 partite; vince il Bianco 48.2%, patta 3.7%, vince il Nero 48.1%
- Mosse più giocate: Nc6 40.5%, cxd4 23.0%, e6 10.0%, Nf6 9.2%, c4 5.0%
- La tua mossa: **Nf6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:g8f6]] si vede nel 9,2% delle partite [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:c2c3]], che compare nel 47,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":9.214795587280987,"pos":"rnbqkbnr/pp2pppp/8/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}

## Posizione 14: 1. d4 d5 2. c4 c6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: dxc4 e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3
  - +0.22: Nf6 cxd5 cxd5 Bf4 Nc6 e3 Bf5 Qb3 Na5 Bb5+
  - +0.22: e6 Nf3 Nf6 e3 Nbd7 Be2 Bd6 Qc2 O-O O-O
  - +0.47: a6 e4 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bb4+ Bd2
- Fascia: 118978 partite; vince il Bianco 52.7%, patta 3.9%, vince il Nero 43.4%
- Mosse più giocate: Nf6 46.4%, Bf5 15.7%, e6 14.8%, dxc4 14.2%, Be6 1.0%
- La tua mossa: **dxc4** (regola: migliore)
  - Base (mossa): Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c4 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Slava» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:d5c4]] si vede nel 14,2% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e2e4]], la risposta più giocata del Bianco: compare nel 57,9% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e2e3]] [[f:9]], che difende il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5c4"} [3] {"openingId":"d5bf7fa816","pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5c4"} [6] {"a":"d5c4","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":14.216914051337223,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5c4"} [8] {"level":2,"percent":57.91728268698586,"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e2e3"} [10] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e2e3"}

## Posizione 15: 1. d4 d5 2. Bf4 c5 3. e3 Nf6

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - 0.00: Nd2 Nc6 Ngf3 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1 Qc3 Bb5 e6
  - 0.00: dxc5 e6 b4 a5 c3 axb4 cxb4 Bd7 Nd2 b6
- Fascia: 14238 partite; vince il Bianco 44.8%, patta 3.2%, vince il Nero 52.0%
- Mosse più giocate: c3 47.3%, Nf3 21.3%, dxc5 10.8%, c4 4.7%, Bb5+ 4.3%
- Avversario: **c3** (47.3%, 6728 partite, solida)
  - Base (mossa): Lasciando c2, la mossa apre la strada alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Lasciando c2, la mossa apre la strada alla donna in d1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:b1d2]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:c2c3]] compare nel 47,3% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero: compare nel 44,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d8b6]] [[f:7]], che attacca il pedone in b2 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [4] {"a":"b1d2","b":"c2c3","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":47.25382778480123,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [6] {"level":2,"percent":44.79727069938328,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [8] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 16: 1. d4 d5 2. c4 c6 3. Nc3 dxc4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: e3 b5 a4 b4 Ne4 Qd5 Nd2 c3 bxc3 bxc3
  - +0.11: e4 b5 a4 b4 Na2 Nf6 e5 Nd5 Bxc4 e6
  - 0.00: Nf3 b5 a4 b4 Ne4 Nf6 Nxf6+ exf6 e4 Qe7
  - 0.00: a4 e5 dxe5 Qxd1+ Kxd1 Be6 e4 f6 f4 fxe5
  - 0.00: g3 Nf6 Nf3 b5 Bg2 e6 O-O Bb7 Ne5 a6
- Fascia: 26379 partite; vince il Bianco 56.6%, patta 3.9%, vince il Nero 39.5%
- Mosse più giocate: e4 57.9%, e3 17.6%, Nf3 10.9%, Bf4 5.5%, a4 5.4%
- Fine della linea: copertura

## Posizione 17: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3

- FEN: `rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - 0.00: Qb6 Qc2 Nc6 Nf3 g6 h3 Bf5 dxc5 Qxc5 Qb3
  - 0.00: Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2 Nd4 Ne4 Qc1
  - 0.00: e6 Nf3 Bd6 Bb5+ Nc6 O-O O-O Bxc6 bxc6 Bxd6
  - +0.14: Bg4 Nf3 Nc6 Nbd2 e6 Qb3 Qc8 Nh4 Bh5 h3
  - +0.21: Bd7 Nd2 Qb6 Ngf3 e6 Qc2 Bd6 Bxd6 Qxd6 Bd3
- Fascia: 7621 partite; vince il Bianco 45.7%, patta 3.0%, vince il Nero 51.2%
- Mosse più giocate: Nc6 44.8%, e6 14.7%, Qb6 11.5%, cxd4 10.1%, Bf5 7.5%
- La tua mossa: **Qb6** (regola: migliore)
  - Base (mossa): La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La donna in b6 attacca il pedone in b2, che nessun pezzo protegge, e difende il pedone in c5, che il pedone in d4 attacca [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:d8b6]] si gioca nell'11,5% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:d1c2]], la risposta più giocata del Bianco: compare nel 26,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1b3]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"c5","chi":"p","con":"q","da":"b6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d8b6"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d8b6"} [5] {"a":"d8b6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":11.520797795564887,"pos":"rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"d8b6"} [7] {"level":2,"percent":26.704545454545453,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1c2"} [8] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1b3"}

## Posizione 18: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - 0.00: Qb3 c4 Qc2 g6 Nf3 Bf5 Qc1 Nc6 h3 Bg7
  - -0.05: Qc2 Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7
  - -0.11: Qc1 Nc6 Nf3 Nh5 dxc5 Qxc5 Bc7 d4 Be2 dxe3
  - -0.21: Qe2 Nc6 dxc5 Qxc5 Nf3 g6 Nbd2 a6 Qd1 Bg7
  - -0.21: b3 cxd4 exd4 Bf5 Nf3 e6 a4 Nc6 Be2 h6
- Fascia: 880 partite; vince il Bianco 31.9%, patta 1.5%, vince il Nero 66.6%
- Mosse più giocate: Qc2 26.7%, Qb3 25.6%, b3 19.2%, Nf3 6.7%, Nd2 4.7%
- Avversario: **Qc2** (26.7%, 235 partite, solida)
  - Base (mossa): Con questa mossa la donna in c2 difende il pedone in b2, che la donna in b6 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con questa mossa la donna in c2 difende il pedone in b2, che la donna in b6 attacca, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d1b3]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d1c2]] compare nel 26,7% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero (nel 61,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"q","da":"c2","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"c2","pezzo":"q"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"d1c2"} [3] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"d1b3"} [5] {"a":"d1b3","b":"d1c2","distacco":"minimo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":26.704545454545453,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"d1c2"} [7] {"level":2,"percent":61.627906976744185,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 19: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2

- FEN: `rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - -0.21: Nc6 Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 Bd7 Bd3
  - -0.01: g6 a4 Nc6 a5 Qd8 Bb5 Nh5 dxc5 Bg7 Bg3
  - +0.10: Bd7 Nf3 Nh5 Be5 Nc6 h4 Nf6 Nbd2 e6 Bf4
  - +0.14: Nh5 Be5 Nc6 Be2 Nf6 Nf3 g6 dxc5 Qxc5 Bxf6
  - +0.17: e6 a4 Nc6 Be2 Bd7 Nd2 Rc8 Qb1 h6 Qa2
- Fascia: 258 partite; vince il Bianco 31.8%, patta 1.2%, vince il Nero 67.1%
- Mosse più giocate: Nc6 61.6%, e6 8.1%, g6 7.8%, Bf5 6.6%, cxd4 6.2%
- La tua mossa: **Nc6** (regola: migliore)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:g7g6]], resta poco indietro [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 61,6% delle partite [[f:6]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 45,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"g7g6","distacco":"piccolo","pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":61.627906976744185,"pos":"rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":45.412844036697244,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 20: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - 0.00: Nf3 g6 h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5
  - -0.08: Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 e6 Ngf3 Bd7
  - -0.08: Nd2 Nh5 Be5 cxd4 Bxd4 Nxd4 cxd4 e6 Ngf3 Bd7
  - -0.28: Be2 Bf5 dxc5 Bxc2 cxb6 e5 Bg3 axb6 Nf3 Nd7
  - -0.28: Be2 Bf5 dxc5 Bxc2 cxb6 e5 Bg3 axb6 Nf3 Nd7
- Fascia: 218 partite; vince il Bianco 24.8%, patta 1.8%, vince il Nero 73.4%
- Mosse più giocate: Nf3 45.4%, Nd2 27.5%, Bd3 15.6%, b3 2.3%, Na3 1.8%
- Avversario: **Nf3** (45.4%, 99 partite, solida)
  - Base (mossa): Il pedone in d4, sotto il tiro del pedone in c5, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro del pedone in c5, riceve la difesa del cavallo in f3 [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b1d2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:g1f3]] compare nel 45,4% delle partite [[f:7]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:c8f5]], che compare nel 32,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:9]], che lasciando g7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"b1d2","distacco":"minimo","pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":45.412844036697244,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PPQ2PPP/RN2KBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":32.42718446601941,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [9] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g7g6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 21: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3

- FEN: `r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - 0.00: g6 Nbd2 Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3
  - 0.00: Nh5 Be5 f6 dxc5 Qxc5 Bd4 Qa5 b4 Qc7 c4
  - +0.08: cxd4 exd4 Bf5 Qb3 e6 Nbd2 Be7 Nh4 Qxb3 axb3
  - +0.15: Bg4 dxc5 Qxc5 Nbd2 Bxf3 Nxf3 e6 Rc1 Qb6 Bd3
  - +0.21: Bd7 Nbd2 Rc8 dxc5 Qxc5 Qb3 Nh5 Be5 f6 Bd4
- Fascia: 515 partite; vince il Bianco 27.8%, patta 2.7%, vince il Nero 69.5%
- Mosse più giocate: Bf5 32.4%, Nh5 19.2%, g6 17.1%, cxd4 8.2%, Bg4 8.2%
- La tua mossa: **g6** (regola: migliore)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f6h5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:g7g6]] compare nel 17,1% delle partite di questa fascia [[f:5]]. La risposta più giocata del Bianco, [[l:Q:b1d2]], compare nel 40,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"f6h5","distacco":"minimo","pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":17.0873786407767,"pos":"r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R b KQkq -","type":"frequenza","uci":"g7g6"} [6] {"level":2,"percent":40.21739130434783,"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1d2"}

## Posizione 22: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6

- FEN: `r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.01: Nbd2 Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3 f5
  - 0.00: h3 Bg7 Nbd2 O-O Be2 cxd4 exd4 Nh5 Be3 f5
  - -0.08: a4 Bg7 Nbd2 Bf5 dxc5 Qxc5 Qb3 O-O Qb5 Qb6
  - -0.13: Na3 Bg7 Be2 a6 O-O O-O h3 Bf5 Qb3 Qa7
  - -0.22: Be2 Nh5 Be5 f6 Bg3 cxd4 cxd4 e5 Nc3 Bf5
- Fascia: 92 partite; vince il Bianco 23.9%, patta 2.2%, vince il Nero 73.9%
- Mosse più giocate: Nbd2 40.2%, Be2 16.3%, Bd3 13.0%, Ne5 8.7%, h3 7.6%
- Avversario: **Nbd2** (40.2%, 37 partite, solida)
  - Base (mossa): Il Bianco sviluppa il cavallo in d2, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in d2, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b1d2]] compare nel 40,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8g7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1d2"} [4] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"h2h3","distacco":"minimo","pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.21739130434783,"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQ2PPP/RN2KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1d2"} [8] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8g7"} [9] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"}

## Posizione 23: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6 7. Nbd2

- FEN: `r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - 0.00: Bg7 h3 O-O Be2 cxd4 exd4 Nh5 Be3 f5 Nb3
  - +0.04: Nh5 Be5 f6 dxc5 Qxc5 Nb3 Qb6 Bd4 Nxd4 cxd4
  - +0.18: Bf5 dxc5 Qxc5 Qb3 Na5 Qd1 Qc8 Nd4 a6 Qa4+
  - +0.22: cxd4 exd4 Nh5 Be3 Bg7 Be2 Qc7 Nb3 Nf4 Bf1
  - +0.25: Bd7 h3 Bg7 a4 Bf5 dxc5 Qxc5 Qb3 O-O g4
- Fascia: 49 partite; vince il Bianco 26.5%, patta 2.0%, vince il Nero 71.4%
- Mosse più giocate: Bf5 57.1%, Bg7 32.7%, Nh5 10.2%
- La tua mossa: **Bg7** (regola: migliore)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f6h5]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:f8g7]] si vede nel 32,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"f6h5","distacco":"minimo","pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":32.6530612244898,"pos":"r1b1kb1r/pp2pp1p/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R b KQkq -","type":"frequenza","uci":"f8g7"} [7] {"pos":"r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -","type":"migliore","uci":"h2h3"}

## Posizione 24: 1. d4 d5 2. Bf4 c5 3. e3 Nf6 4. c3 Qb6 5. Qc2 Nc6 6. Nf3 g6 7. Nbd2 Bg7

- FEN: `r1b1k2r/pp2ppbp/1qn2np1/2pp4/3P1B2/2P1PN2/PPQN1PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - -0.08: h3 O-O Be2 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.09: h3 O-O Be2 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.10: Be2 O-O h3 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.10: Be2 O-O h3 cxd4 exd4 Nh5 Bh2 Bh6 O-O Nf4
  - -0.13: a4 Bf5 dxc5 Qxc5 Qb3 O-O Qb5 Nd7 Nb3 Bxc3+
- Fascia: 17 partite; vince il Bianco 29.4%, patta 0.0%, vince il Nero 70.6%
- Mosse più giocate: Bd3 35.3%, Be2 23.5%, b3 17.6%, Ne5 11.8%, c4 5.9%
- Fine della linea: dati-insufficienti
