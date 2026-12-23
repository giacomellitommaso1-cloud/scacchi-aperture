# Scheda dei fatti: Queen's Pawn Game: Accelerated London System (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w2-queen-s-pawn-game-accelerated-london-system` (altra), albero `w2-queen-s-pawn-game-accelerated-london-system`
- Metriche: solidità -19 cp, popolarità 5.5%, posizioni da imparare 26, copertura alla mossa 5 7.9%, S 0.18, T 0.07
- Contro: Meno prevedibile: solo l'8% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 26% di «Partita dei Tre Cavalli» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w2-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.07853100231253073} [2] {"metric":"coverage5","treeId":"w2-three-knights-opening","type":"metrica","value":0.26395548475399866}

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
- Fascia: 11842813 partite; vince il Bianco 51.0%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: d5 57.2%, Nf6 10.3%, e6 8.2%, e5 7.4%, d6 3.3%
- Avversario: **d5** (57.2%, 6775678 partite, solida)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Donna» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d7d5]] compare nel 57,2% delle partite [[f:8]]. Aspettati soprattutto [[l:Q:c1f4]], la risposta più giocata del Bianco: compare nel 26,2% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:10]], che sfida il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"fa4b9fedff","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":57.213417116355714,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":26.247542612100737,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [10] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [11] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **Nf6** (10.3%, 1218288 partite, solida)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Indiana» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Indiana» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:g8f6]] si gioca nel 10,3% dei casi [[f:7]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:c1f4]], che compare nel 25% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"057e31846b","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d7d5","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":10.287150527497142,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":24.980320320205045,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [10] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"}
- Avversario: **e6** (8.2%, 970307 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Horwitz Defense» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:g8f6]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Nella tua fascia [[l:P:e7e6]] si vede nell'8,2% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:e2e4]], compare nel 24,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"e76ea5f874","pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"e7e6","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":8.193213892679045,"pos":"rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":2,"percent":24.73232896011634,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"}
- Avversario: **e5** (7.4%, 880480 partite, errore-utile: vantaggio)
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
- Fascia: 6761753 partite; vince il Bianco 51.5%, patta 4.2%, vince il Nero 44.3%
- Mosse più giocate: Bf4 26.2%, c4 24.8%, Nf3 15.4%, Nc3 12.6%, e3 11.1%
- La tua mossa: **Bf4** (regola: identita)
  - Base (mossa): Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra accelerato» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in f4, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sistema Londra accelerato» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c2c4]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:c1f4]] è la scelta più giocata della tua fascia in questa posizione, nel 26,2% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 37,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"c1f4"} [3] {"openingId":"cde9791948","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"c1f4","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":26.247542612100737,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 3: 1. d4 Nf6

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.15: Nf3 e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6
  - +0.12: c4 e6 g3 Bb4+ Nd2 d5 Bg2 O-O Nf3 a5
  - +0.11: Bf4 e6 Nf3 c5 e3 d5 Nbd2 Qb6 Rb1 Bd6
- Fascia: 1215721 partite; vince il Bianco 47.8%, patta 4.0%, vince il Nero 48.2%
- Mosse più giocate: Bf4 25.0%, c4 20.6%, Nf3 16.6%, Nc3 14.7%, e3 8.7%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Indian Defense: Knights Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 16,6% delle partite di questa fascia [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:g7g6]]: la trovi nel 33,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"38b3fb75bc","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":16.56473812659319,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [9] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 4: 1. d4 e6

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: e4 d5 Nc3 dxe4 Nxe4 Nd7 Be3 Ngf6 Nxf6+ Nxf6
  - +0.39: Nc3 Nf6 e4 d5 e5 Nfd7 f4 c5 Nf3 Nc6
  - +0.20: c4 Nf6 Nf3 d5 Nc3 Bb4 Bg5 h6 Bxf6 Qxf6
  - +0.13: g3 d5 c4 Bb4+ Bd2 Be7 Nf3 Nf6 Bg2 O-O
  - +0.11: Nf3 d5 c4 Nf6 Nc3 Bb4 Qa4+ Nc6 e3 O-O
- Fascia: 968166 partite; vince il Bianco 51.4%, patta 4.0%, vince il Nero 44.6%
- Mosse più giocate: e4 24.7%, Bf4 23.4%, c4 16.6%, Nf3 14.0%, e3 7.6%
- La tua mossa: **e4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «French Defense: Normal Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e2e4]] compare nel 24,7% delle partite [[f:8]]. La risposta più giocata del Nero, [[l:Q:d7d5]], compare nel 57,4% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"openingId":"1575bb65c1","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":24.73232896011634,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"level":2,"percent":57.411016434409866,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 5: 1. d4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +1.13: dxe5 Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O
  - +0.19: e3 exd4 exd4 d5 Nf3 Nc6 Be2 Be7 O-O Nf6
  - +0.15: Nc3 exd4 Qxd4 Nc6 Qe3+ Nge7 Nd5 d6 Nf3 Ne5
- Fascia: 876823 partite; vince il Bianco 50.7%, patta 3.7%, vince il Nero 45.6%
- Mosse più giocate: dxe5 60.3%, d5 8.9%, e3 6.8%, Nf3 6.5%, c3 5.3%
- La tua mossa: **dxe5** (regola: punizione)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, senza che l'avversario possa riprendere subito [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e2e3]], la differenza è sensibile [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d4e5]] compare nel 60,3% delle partite [[f:6]]. La risposta più giocata del Nero, [[l:Q:b8c6]], compare nel 40,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"e2e3","distacco":"sensibile","pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":60.26860609267777,"pos":"rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":2,"percent":40.25639317426932,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 6: 1. d4 d5 2. Bf4

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Nf6 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - 0.00: Nf6 e3 c5 Nf3 Nc6 Nbd2 Qb6 dxc5 Qxb2 Rb1
  - +0.05: e6 e3 c5 Nf3 Nf6 c3 Qb6 Qb3 Be7 Nbd2
  - +0.08: Bf5 e3 Nf6 Nf3 e6 c4 Bd6 Bxd6 cxd6 cxd5
  - +0.16: g6 e3 Bg7 c3 Nf6 Nd2 c5 Ngf3 O-O Be2
- Fascia: 1771017 partite; vince il Bianco 52.7%, patta 4.2%, vince il Nero 43.1%
- Mosse più giocate: Nc6 37.8%, Nf6 20.4%, Bf5 14.4%, e6 13.4%, c5 2.9%
- Avversario: **Nc6** (37.8%, 669996 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c5]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 37,8% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco (nel 57,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":37.83114447800332,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":2,"percent":57.45396331242625,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **Nf6** (20.4%, 360813 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nella tua fascia [[l:P:g8f6]] si vede nel 20,4% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nel 58,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":20.373209291610415,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":2,"percent":58.43445399451574,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}
- Avversario: **Bf5** (14.4%, 255698 partite, solida)
  - Base (mossa): L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce in f5 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:c7c5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c8f5]] compare nel 14,4% delle partite di questa fascia [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco (nel 58,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"c8f5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":14.437919003600754,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":2,"percent":58.137158961913336,"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **e6** (13.4%, 237342 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nelle partite di questa fascia la mossa [[l:P:e7e6]] si gioca nel 13,4% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco: compare nel 56,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":13.401452385832545,"pos":"rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":2,"percent":56.28851239355712,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 7: 1. d4 Nf6 2. Nf3

- FEN: `rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.11: d5 c4 e6 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.20: e6 c4 d5 Nc3 Bb4 cxd5 exd5 Bg5 h6 Qa4+
  - +0.22: g6 c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3
  - +0.23: c6 c4 d5 Nc3 e6 Bg5 h6 Bh4 Be7 e3
  - +0.23: b6 g3 e6 c4 Ba6 b3 d5 Bg2 Nbd7 O-O
- Fascia: 234408 partite; vince il Bianco 47.4%, patta 4.2%, vince il Nero 48.4%
- Mosse più giocate: g6 33.1%, d5 30.9%, e6 13.0%, Nc6 8.3%, d6 7.7%
- Avversario: **g6** (33.1%, 77485 partite, solida)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «East Indian Defense» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi preferisce [[l:P:d7d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata della tua fascia in questa posizione, nel 33,1% delle partite [[f:6]]. Aspettati [[l:Q:e2e3]]: è la risposta più giocata del Bianco (nel 23,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"d6a7b54507","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":33.05561243643562,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **d5** (30.9%, 72437 partite, solida)
  - Base (mossa): Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e controlla la casa e4 [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Queen's Pawn Game: Symmetrical Variation» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite di questa fascia la mossa [[l:P:d7d5]] si gioca nel 30,9% dei casi [[f:8]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:e2e3]]: la trovi nel 27,8% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:10]], che sfida il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"ac94cbc806","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":30.902102317327053,"pos":"rnbqkb1r/pppppppp/5n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":27.79561447419145,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [11] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 8: 1. d4 e6 2. e4

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3
  - +0.46: a6 Bd3 d5 Nc3 c5 dxc5 Bxc5 exd5 exd5 Nxd5
  - +0.53: c5 d5 Nf6 Nc3 d6 dxe6 Bxe6 Nge2 Be7 Nf4
  - +0.53: Be7 e5 d5 Nf3 c5 c3 Bd7 Bd3 Nc6 O-O
  - +0.57: h6 Nc3 d5 Bd3 c5 exd5 exd5 dxc5 Bxc5 Bb5+
- Fascia: 1152460 partite; vince il Bianco 50.0%, patta 4.0%, vince il Nero 46.0%
- Mosse più giocate: d5 57.4%, d6 5.9%, c5 5.9%, Qh4 4.9%, c6 4.7%
- Avversario: **d5** (57.4%, 661639 partite, solida)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. La casa d7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. La casa d7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Questa mossa porta alla posizione chiamata «Difesa Francese» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:a7a6]], resta poco indietro [[f:6]][[f:7]]. [[l:P:d7d5]] è la scelta più giocata della tua fascia in questa posizione, nel 57,4% delle partite [[f:8]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:e4e5]], che compare nel 51,9% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"444bdfcd75","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [7] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":57.411016434409866,"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":51.87148845155577,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"}

## Posizione 9: 1. d4 e5 2. dxe5

- FEN: `rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +1.07: Nc6 Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 O-O Qd2
  - +1.21: h6 Nf3 Nc6 e4 Nge7 Bf4 Ng6 Bg3 Bb4+ c3
  - +1.24: d6 Nf3 Nc6 Bg5 f6 exf6 Nxf6 Nc3 Be7 e3
  - +1.27: a6 Nf3 Nc6 Nc3 Bb4 Qd3 d5 exd6 Bxd6 Bg5
  - +1.38: f6 e4 Nc6 Nf3 fxe5 Bc4 Nf6 Ng5 d5 Bxd5
- Fascia: 525365 partite; vince il Bianco 51.5%, patta 3.7%, vince il Nero 44.8%
- Mosse più giocate: Nc6 40.3%, d6 17.6%, Bc5 16.6%, f6 11.6%, Qe7 5.1%
- Avversario: **Nc6** (40.3%, 211493 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in c6 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Con questa mossa il cavallo in c6 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h7h6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 40,3% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco (nel 66,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"h7h6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.25639317426932,"pos":"rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":66.44941427050053,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 10: 1. d4 d5 2. Bf4 Nc6

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: e3 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 e6 Nd2 Bd6
  - +0.24: Nc3 a6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Nf6
  - +0.23: a3 f6 Bg3 e5 dxe5 fxe5 e4 dxe4 Qxd8+ Kxd8
  - +0.21: Nf3 Bg4 c4 e6 e3 Nf6 c5 Nh5 Nbd2 Nxf4
  - +0.09: c4 dxc4 Nf3 Nf6 e3 e5 Bxe5 Bb4+ Nfd2 b5
- Fascia: 677123 partite; vince il Bianco 53.5%, patta 4.2%, vince il Nero 42.3%
- Mosse più giocate: e3 57.5%, Nf3 24.1%, Nc3 10.4%, c3 5.9%, a3 0.4%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa apre la strada all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e2e3]] compare nel 57,5% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 40,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":57.45396331242625,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":40.1230723300871,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 11: 1. d4 d5 2. Bf4 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nd2 c5 e3 e6 Ngf3 Qb6 Rb1 cxd4 exd4 Bd7
  - +0.10: Nf3 c5 e3 e6 Nbd2 Qb6 Rb1 Bd7 dxc5 Bxc5
  - +0.10: e3 e6 Nf3 c5 Nbd2 Qb6 Rb1 cxd4 exd4 Bd7
  - 0.00: c3 c5 e3 Nc6 Nd2 Bf5 Ngf3 Qb6 dxc5 Qxb2
  - 0.00: h3 c5 e3 cxd4 exd4 Bf5 Nf3 Nc6 Bb5 Rc8
- Fascia: 433970 partite; vince il Bianco 51.8%, patta 4.3%, vince il Nero 43.9%
- Mosse più giocate: e3 58.4%, Nf3 23.0%, Nc3 11.4%, h3 1.8%, Nd2 1.5%
- La tua mossa: **Nd2** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da d2 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da d2 controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:b1d2]] compare nell'1,5% delle partite di questa fascia [[f:6]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:b8c6]], che compare nel 40,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":1.5100122128257714,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"b1d2"} [7] {"level":2,"percent":40.867440439828954,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 12: 1. d4 d5 2. Bf4 Bf5

- FEN: `rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.17: e3 Nf6 c4 e6 Nf3 Bd6 Bxd6 cxd6 cxd5 Nxd5
  - +0.17: c4 e6 e3 Nf6 Nf3 Bd6 Bxd6 cxd6 cxd5 Nxd5
  - +0.17: Nf3 e6 e3 Nf6 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5
  - +0.12: Nd2 e6 e3 Bd6 Bxd6 Qxd6 Ngf3 Nf6 c4 O-O
  - +0.05: c3 e6 e3 Bd6 Bxd6 cxd6 Ne2 Nf6 Ng3 Bg6
- Fascia: 255470 partite; vince il Bianco 52.1%, patta 4.3%, vince il Nero 43.7%
- Mosse più giocate: e3 58.1%, Nf3 22.6%, Nc3 11.8%, c4 2.2%, c3 1.9%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:1]]. Da e3 il pedone protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata della tua fascia in questa posizione, nel 58,1% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 47,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8f6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"p","da":"e3","pezzo":"b","stato":"scoperto"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":58.137158961913336,"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":47.08772875872064,"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 13: 1. d4 d5 2. Bf4 e6

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nf3 Nf6 e3 c5 c3 Be7 Nbd2 O-O Ne5 Nfd7
  - +0.07: e3 Nf6 Nf3 c5 c3 Qb6 Qc2 Bd6 Bg3 h6
  - 0.00: c3 Nf6 e3 Bd6 Nf3 O-O Bd3 c5 O-O Nc6
- Fascia: 316132 partite; vince il Bianco 52.0%, patta 4.1%, vince il Nero 43.8%
- Mosse più giocate: e3 56.3%, Nf3 28.2%, Nc3 9.4%, a3 1.6%, c3 1.5%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:g1f3]] compare nel 28,2% delle partite di questa fascia [[f:6]]. La risposta più giocata del Nero, [[l:Q:f8d6]], compare nel 23,1% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"e2e3","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":28.201827084888592,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [7] {"level":2,"percent":23.085257470826807,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -","type":"migliore","uci":"f8d6"}

## Posizione 14: 1. d4 Nf6 2. Nf3 g6

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.22: e3 Bg7 c4 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.18: c4 Bg7 e3 O-O Be2 c5 d5 d6 Nc3 e6
  - +0.14: g3 Bg7 Bg2 c6 O-O d5 c4 O-O cxd5 cxd5
- Fascia: 81313 partite; vince il Bianco 44.9%, patta 4.2%, vince il Nero 50.9%
- Mosse più giocate: e3 23.5%, Nc3 21.4%, Bf4 20.1%, c4 8.5%, Bg5 7.9%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e2e3]] compare nel 23,5% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero (nell'89,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e2e3"} [2] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e2e3"} [4] {"a":"e2e3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":23.484559664506293,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 15: 1. d4 Nf6 2. Nf3 d5

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.17: c4 e6 Nc3 Be7 Bf4 O-O e3 Nbd7 Be2 dxc4
  - +0.04: e3 c5 Be2 Nc6 O-O cxd4 exd4 Bg4 h3 Bh5
  - +0.01: g3 Bf5 c4 e6 Nc3 h6 Bf4 Nbd7 cxd5 Nxd5
  - 0.00: a3 e6 e3 Be7 Be2 b6 b3 Bb7 Bb2 O-O
  - 0.00: c3 e6 Bf4 Bd6 Bg3 b6 e3 O-O Nbd2 c5
- Fascia: 347598 partite; vince il Bianco 49.9%, patta 4.4%, vince il Nero 45.7%
- Mosse più giocate: e3 27.8%, Bf4 22.6%, Nc3 19.9%, c4 7.5%, g3 6.3%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. In c4 il pedone è indifeso [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e2e3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:c2c4]] si vede nel 7,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d5c4]], la risposta più giocata del Nero: compare nel 24,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che lasciando e7 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"indifeso","params":{"casa":"c4"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"statico"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":7.53053815039212,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":24.907829104315766,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d5c4"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 16: 1. d4 e6 2. e4 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6
  - +0.23: e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6
  - +0.21: Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd8 O-O Nc6
  - +0.18: exd5 exd5 Nf3 Nf6 Bd3 c5 c3 Be7 dxc5 Bxc5
  - -0.03: Bd3 dxe4 Bxe4 Nf6 Bf3 Be7 Ne2 O-O c4 c5
- Fascia: 685417 partite; vince il Bianco 48.0%, patta 4.0%, vince il Nero 48.0%
- Mosse più giocate: e5 51.9%, exd5 23.0%, Nc3 18.0%, f3 1.4%, Bd3 1.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Paulsen Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia [[l:P:b1c3]] si vede nel 18% delle partite [[f:8]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:c7c5]]: la trovi nel 30,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:10]], che difende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"6115424723","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":17.95140768320599,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":30.576745398118977,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [10] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 17: 1. d4 e5 2. dxe5 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.12: Nf3 d5 Bf4 Bc5 e3 Nge7 Nc3 Bb6 Bd3 Be6
  - +0.87: Bf4 g5 Bg3 Bg7 Nc3 Nxe5 Nf3 Nxf3+ exf3 d6
  - +0.49: a3 Nxe5 e4 Bc5 f4 Nc6 Nc3 d5 Nf3 Nf6
  - +0.47: Nc3 Nxe5 e4 Bc5 f4 Nc6 Bd3 d5 Nxd5 Nf6
  - +0.46: e4 Nxe5 Nc3 Bc5 f4 Nc6 Bd3 d5 Nxd5 Nf6
- Fascia: 211275 partite; vince il Bianco 48.3%, patta 3.6%, vince il Nero 48.1%
- Mosse più giocate: Nf3 66.4%, Bf4 14.2%, f4 11.3%, Nc3 2.0%, e6 1.8%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in e5, che il cavallo in c6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in e5, che il cavallo in c6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c1f4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:g1f3]] compare nel 66,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d8e7]], la risposta più giocata del Nero: compare nel 56,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che occupa la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"e5","chi":"n","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1f4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":66.44941427050053,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":56.48221931092232,"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8e7"} [9] {"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 18: 1. d4 d5 2. Bf4 Nc6 3. e3

- FEN: `r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.32: Nf6 Nd2 Bf5 Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3
  - +0.42: e6 c4 Nf6 Nc3 Bb4 Rc1 O-O a3 Bxc3+ Rxc3
  - +0.45: Bf5 c4 Nf6 Nf3 e6 Nc3 Bb4 Rc1 O-O a3
- Fascia: 388552 partite; vince il Bianco 53.2%, patta 4.2%, vince il Nero 42.5%
- Mosse più giocate: Nf6 40.1%, Bf5 26.9%, e6 10.4%, f6 8.5%, a6 6.4%
- Avversario: **Nf6** (40.1%, 155899 partite, solida)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata della tua fascia in questa posizione, nel 40,1% delle partite [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:g1f3]], che compare nel 38,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b1d2]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":40.1230723300871,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":2,"percent":38.772357923968684,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [9] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"}
- Avversario: **Bf5** (26.9%, 104400 partite, solida)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da f5 controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:c8f5]] si gioca nel 26,9% dei casi [[f:7]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 29% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c2c4]] [[f:9]], che sfida il pedone in d5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [4] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"c8f5","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":26.868990508348944,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [8] {"level":2,"percent":28.971134462158748,"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [10] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"}
- Avversario: **e6** (10.4%, 40513 partite, solida)
  - Base (mossa): Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. La mossa [[l:P:e7e6]] compare nel 10,4% delle partite di questa fascia [[f:5]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:g1f3]], che compare nel 44,1% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c2c4]] [[f:7]], che sfida il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [4] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":10.4266610389343,"pos":"r1bqkbnr/ppp1pppp/2n5/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":2,"percent":44.145109199629076,"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [8] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 19: 1. d4 d5 2. Bf4 Nf6 3. Nd2

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Qb6 Ngf3 Nc6 dxc5 Qxb2 Rb1 Qc3 Bb5
  - +0.03: Bf5 e3 e6 Ngf3 Nbd7 c3 h6 Qb3 Qc8 h3
  - +0.07: e6 Ngf3 c5 e3 Qb6 Rb1 cxd4 exd4 Bd7 c3
- Fascia: 6548 partite; vince il Bianco 49.8%, patta 4.7%, vince il Nero 45.5%
- Mosse più giocate: Nc6 40.9%, e6 21.3%, Bf5 18.6%, g6 4.3%, c5 3.9%
- Avversario: **Nc6** (40.9%, 2676 partite, solida)
  - Base (mossa): Il cavallo in c6 attacca il pedone in d4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c6 attacca il pedone in d4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da c6 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:c7c5]], e questa mossa resta poco indietro [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata della tua fascia in questa posizione, nel 40,9% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:e2e3]], compare nel 46,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [6] {"a":"c7c5","b":"b8c6","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":40.867440439828954,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":46.286701208981,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [9] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"}
- Avversario: **e6** (21.3%, 1396 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. La mossa [[l:P:e7e6]] compare nel 21,3% delle partite di questa fascia [[f:5]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco: compare nel 49,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g1f3]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [4] {"a":"c7c5","b":"e7e6","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":21.319486866218693,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":2,"percent":49.9184339314845,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [8] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"}
- Avversario: **Bf5** (18.6%, 1221 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c7c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:c8f5]] compare nel 18,6% delle partite di questa fascia [[f:6]]. Aspettati soprattutto [[l:Q:e2e3]], la risposta più giocata del Bianco: compare nel 48,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g1f3]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"migliore","uci":"c7c5"} [5] {"a":"c7c5","b":"c8f5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":18.646915088576666,"pos":"rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR b KQkq -","type":"frequenza","uci":"c8f5"} [7] {"level":2,"percent":48.12076401725201,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [8] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [9] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"}

## Posizione 20: 1. d4 d5 2. Bf4 Bf5 3. e3

- FEN: `rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.10: Nf6 Bd3 Bxd3 cxd3 e6 Nc3 c6 Nf3 Nh5 Bg5
  - +0.15: e6 Nf3 Nf6 Nbd2 Nbd7 c4 Be7 Be2 c5 O-O
  - +0.19: Nd7 c4 e6 Nd2 Ngf6 Ngf3 Be7 Be2 O-O O-O
- Fascia: 148355 partite; vince il Bianco 52.3%, patta 4.3%, vince il Nero 43.4%
- Mosse più giocate: e6 47.1%, Nc6 21.0%, Nf6 17.6%, a6 6.6%, c6 1.8%
- Avversario: **e6** (47.1%, 69857 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Da e6 il pedone protegge l'alfiere in f5, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:1]]. Da e6 il pedone protegge l'alfiere in f5, che prima era senza protezione [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e7e6]] compare nel 47,1% delle partite [[f:6]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 42,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f5","chi":"","con":"p","da":"e6","pezzo":"b","stato":"scoperto"},"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":47.08772875872064,"pos":"rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":2,"percent":42.19466086159487,"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 21: 1. d4 d5 2. Bf4 e6 3. Nf3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.12: Bd6 Bxd6 Qxd6 c4 Nf6 e3 O-O Nc3 dxc4 Bxc4
  - +0.12: c5 e3 Nf6 Nbd2 Qb6 Rb1 Bd6 dxc5 Qxc5 Be2
  - +0.14: Nf6 Nbd2 c5 e3 Qb6 Rb1 Bd6 dxc5 Qxc5 Be2
  - +0.22: a6 e3 c5 Nbd2 Nd7 c3 Ngf6 Ne5 Qb6 Rb1
  - +0.28: h6 e3 Nf6 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5 Bc4
- Fascia: 136598 partite; vince il Bianco 52.5%, patta 4.1%, vince il Nero 43.3%
- Mosse più giocate: Bd6 23.1%, Nf6 19.2%, c5 18.9%, Nc6 13.8%, h6 5.2%
- Fine della linea: copertura

## Posizione 22: 1. d4 Nf6 2. Nf3 g6 3. e3

- FEN: `rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: Bg7 c4 O-O Be2 d6 Nc3 e5 dxe5 dxe5 Qxd8
  - +0.17: d6 c4 Bg7 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5
  - +0.32: e6 Nbd2 d6 Bd3 Bg7 e4 O-O O-O Nc6 Re1
- Fascia: 31283 partite; vince il Bianco 43.4%, patta 4.4%, vince il Nero 52.1%
- Mosse più giocate: Bg7 89.8%, d6 4.9%, d5 3.4%, e6 0.4%, Nc6 0.3%
- Avversario: **Bg7** (89.8%, 28104 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata della tua fascia in questa posizione, nell'89,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f1d3]], la risposta più giocata del Bianco: compare nel 35,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"d7d6","distacco":"minimo","pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":89.83793114471118,"pos":"rnbqkb1r/pppppp1p/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":2,"percent":35.68560292901854,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 23: 1. d4 Nf6 2. Nf3 d5 3. c4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.22: e6 Nc3 Be7 Bf4 O-O e3 b6 Bd3 Ba6 cxd5
  - +0.23: c6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Nd2 dxc4 Bxf6
  - +0.25: dxc4 e3 e6 Bxc4 c5 O-O Nc6 a3 a6 dxc5
  - +0.33: c5 cxd5 cxd4 Qxd4 Qxd5 Nc3 Qxd4 Nxd4 a6 g3
  - +0.56: g6 cxd5 Bg7 Qa4+ c6 dxc6 Nxc6 e3 Bd7 Qb3
- Fascia: 73776 partite; vince il Bianco 53.5%, patta 3.9%, vince il Nero 42.7%
- Mosse più giocate: dxc4 24.9%, e6 22.1%, Nc6 15.8%, Bf5 10.4%, c6 8.8%
- Fine della linea: copertura

## Posizione 24: 1. d4 e6 2. e4 d5 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.29: Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 Be7 Qd2
  - +0.33: Bb4 e5 c5 a3 Ba5 b4 cxd4 Nb5 Bc7 Nxc7+
  - +0.35: Be7 e5 c5 Qg4 Kf8 Nf3 h5 Qf4 b6 h3
  - +0.38: dxe4 Nxe4 Nd7 Be3 Ndf6 Nxf6+ Nxf6 Nf3 Bd6 Bd3
  - +0.45: a6 Bd3 c5 dxc5 Bxc5 exd5 exd5 Nxd5 Bxf2+ Kxf2
- Fascia: 168844 partite; vince il Bianco 50.0%, patta 3.9%, vince il Nero 46.1%
- Mosse più giocate: c5 30.6%, dxe4 19.5%, Bb4 16.3%, Nf6 16.3%, Nc6 5.9%
- Fine della linea: copertura

## Posizione 25: 1. d4 e5 2. dxe5 Nc6 3. Nf3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.06: d5 Bf4 Bc5 e3 Nge7 Nc3 O-O Qd2 Bb6 Be2
  - +1.17: d6 Bg5 f6 exf6 Nxf6 Nc3 Be7 e3 O-O Be2
  - +1.30: Bc5 Nc3 f6 Bf4 fxe5 Nxe5 Nf6 Nxc6 bxc6 e3
  - +1.32: Qe7 Bf4 f6 exf6 Nxf6 Nc3 d6 e3 h6 Bd3
  - +1.35: h6 Nc3 Bb4 Bd2 d5 e3 Nge7 a3 Ba5 Ne2
- Fascia: 148082 partite; vince il Bianco 49.4%, patta 3.5%, vince il Nero 47.1%
- Mosse più giocate: Qe7 56.5%, d6 11.4%, f6 8.9%, Bc5 8.7%, d5 4.7%
- Fine della linea: copertura

## Posizione 26: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.29: Nd2 Bf5 c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5
  - +0.28: a3 Bg4 Nf3 e6 c4 Bd6 Bg5 h6 Bh4 Be7
  - +0.27: Nf3 Bg4 Nbd2 e6 h3 Bxf3 Qxf3 Bd6 c3 Bxf4
  - +0.18: Bd3 Nb4 Bb5+ c6 Ba4 Bf5 a3 Na6 Nd2 e6
  - +0.15: Bb5 e6 c3 Bd6 Nf3 O-O Nbd2 Ne7 Bd3 c5
- Fascia: 243426 partite; vince il Bianco 53.4%, patta 4.4%, vince il Nero 42.2%
- Mosse più giocate: Nf3 38.8%, Bd3 18.2%, c3 14.8%, Bb5 8.0%, Nc3 5.7%
- La tua mossa: **Nd2** (regola: migliore)
  - Base (mossa): Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a2a3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:b1d2]] si vede nel 4,6% delle partite [[f:6]]. Aspettati [[l:Q:c8f5]]: è la risposta più giocata del Nero (nel 39,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d2","pezzo":"n"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"a2a3","distacco":"minimo","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":4.5668909648106615,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"b1d2"} [7] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 27: 1. d4 d5 2. Bf4 Nc6 3. e3 Bf5

- FEN: `r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.46: c4 Nf6 Nc3 e6 Nf3 a6 h3 Ne4 Nd2 Nxc3
  - +0.36: a3 Nf6 Nd2 e6 c4 h6 Bg3 Bd6 Ngf3 O-O
  - +0.33: Nd2 e6 c4 Nf6 a3 h6 Bg3 Bd6 Ngf3 O-O
  - +0.32: Nf3 e6 a3 Bd6 Bg3 Nf6 c4 O-O Nc3 Rc8
  - +0.26: Bd3 Bxd3 Qxd3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 h6
- Fascia: 135421 partite; vince il Bianco 53.2%, patta 4.2%, vince il Nero 42.7%
- Mosse più giocate: Nf3 29.0%, Bd3 21.5%, c3 18.0%, c4 8.0%, Bb5 7.7%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:a2a3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:c2c4]] si vede nell'8% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:e7e6]]: la trovi nel 35,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:8]], che difende il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"a2a3","distacco":"minimo","pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":8.029035378560193,"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"c2c4"} [7] {"level":2,"percent":35.18950961020298,"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 28: 1. d4 d5 2. Bf4 Nc6 3. e3 e6

- FEN: `r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.45: c4 Nf6 Nf3 Bd6 Bg3 O-O Nbd2 b6 Rc1 Bb7
  - +0.45: Nf3 Bd6 Bg3 Nf6 c4 O-O Nbd2 b6 Rc1 Bb7
  - +0.25: c3 Bd6 Nf3 Nf6 Nbd2 O-O Ne5 Nd7 Ndf3 f6
  - +0.21: a3 Bd6 Nf3 Bxf4 exf4 b6 Bd3 Nce7 Nbd2 Nh6
  - +0.16: Bg3 h5 Nf3 h4 Bf4 Bd6 Nc3 a6 Qd2 Nf6
- Fascia: 62546 partite; vince il Bianco 54.2%, patta 4.2%, vince il Nero 41.6%
- Mosse più giocate: Nf3 44.1%, c3 15.6%, Bd3 15.0%, Bb5 8.8%, Nc3 4.9%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Nel centro il pedone in c4 contesta quello avversario in d5 [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:c2c4]] si gioca nel 4,1% dei casi [[f:6]]. La risposta più giocata del Nero, [[l:Q:g8f6]], compare nel 28% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":4.108975793815752,"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"c2c4"} [7] {"level":2,"percent":27.951535643843332,"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"r1bqkbnr/ppp2ppp/2n1p3/3p4/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 29: 1. d4 d5 2. Bf4 Nf6 3. Nd2 Nc6

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.29: e3 Bf5 c4 e6 Rc1 Be7 a3 O-O Be2 Bd6
  - +0.24: c3 Bf5 e3 e6 Ngf3 Bd6 Qb3 Rb8 Bxd6 cxd6
  - +0.13: Ngf3 Nh5 Be3 e6 c4 Be7 g3 Nf6 Bh3 a5
  - -0.08: Nb3 Bg4 Nf3 e6 e3 Bd6 h3 Bh5 Bb5 Nd7
  - -0.26: Ndf3 Nh5 Bd2 g6 e3 Bg7 Bb5 O-O Bxc6 bxc6
- Fascia: 2895 partite; vince il Bianco 51.1%, patta 4.7%, vince il Nero 44.2%
- Mosse più giocate: e3 46.3%, c3 29.8%, Ngf3 20.3%, c4 1.0%, Nb3 0.4%
- La tua mossa: **e3** (regola: migliore)
  - Base (mossa): Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d4, sotto il tiro del cavallo in c6, riceve la difesa del pedone in e3 [[f:1]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e2e3]] è la scelta più giocata della tua fascia in questa posizione, nel 46,3% delle partite [[f:6]]. Aspettati [[l:Q:c8f5]]: è la risposta più giocata del Nero (nel 39,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"p","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [2] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"e2e3"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"e2e3"} [5] {"a":"e2e3","b":"c2c3","distacco":"minimo","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":46.286701208981,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e3"} [7] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 30: 1. d4 d5 2. Bf4 Nf6 3. Nd2 e6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.13: Ngf3 c5 e3 Qb6 Rb1 Bd6 Bxd6 Qxd6 dxc5 Qxc5
  - +0.07: e3 c5 Ngf3 Qb6 Rb1 cxd4 exd4 Bd7 c3 Bb5
  - 0.00: c3 Bd6 e3 O-O Ngf3 c5 dxc5 Bxc5 Bd3 Nbd7
  - -0.11: h3 c5 c3 Nc6 e3 Bd6 Bxd6 Qxd6 Ngf3 O-O
  - -0.14: a4 Bd6 Bxd6 Qxd6 Ngf3 c5 e3 O-O c3 Nc6
- Fascia: 1839 partite; vince il Bianco 52.4%, patta 4.5%, vince il Nero 43.2%
- Mosse più giocate: e3 49.9%, Ngf3 33.1%, c3 9.1%, h3 2.2%, c4 1.6%
- La tua mossa: **Ngf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in d4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Il cavallo in f3 difende il pedone in d4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e2e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:g1f3]] si vede nel 33,1% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f8d6]], la risposta più giocata del Nero: compare nel 27,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c5]] [[f:9]], che sfida il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"d4","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"e2e3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":33.06144643828168,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":27.114686040477427,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"migliore","uci":"c7c5"} [10] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 31: 1. d4 d5 2. Bf4 Nf6 3. Nd2 Bf5

- FEN: `rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.20: Ngf3 e6 e3 Bd6 Ne5 h6 Be2 Nfd7 c4 Nxe5
  - +0.10: c4 c5 Ngf3 e6 e3 Nc6 cxd5 exd5 dxc5 Bxc5
  - +0.08: e3 e6 Ngf3 Bd6 Ne5 h6 Be2 Nfd7 c4 Nxe5
  - 0.00: c3 e6 Ngf3 Bd6 Bxd6 Qxd6 e3 h6 c4 O-O
  - -0.05: a3 e6 c4 c5 Qb3 Qb6 Ngf3 Nc6 e3 cxd4
- Fascia: 1623 partite; vince il Bianco 45.5%, patta 5.5%, vince il Nero 48.9%
- Mosse più giocate: e3 48.1%, Ngf3 21.9%, c3 19.8%, c4 3.3%, h3 2.4%
- La tua mossa: **Ngf3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Da f3 il cavallo protegge il pedone in d4, che prima era senza protezione [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Da f3 il cavallo protegge il pedone in d4, che prima era senza protezione [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g1f3]] compare nel 21,9% delle partite di questa fascia [[f:7]]. La risposta più giocata del Nero, [[l:Q:e7e6]], compare nel 51,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"d4","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":21.873074553296366,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/8/PPPNPPPP/R2QKBNR w KQkq -","type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":51.15699537201851,"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 32: 1. d4 d5 2. Bf4 Bf5 3. e3 e6

- FEN: `rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.24: Nf3 Bd6 Bxd6 cxd6 c4 Nf6 cxd5 Nxd5 Nbd2 Bg6
  - +0.24: c4 Nf6 Nf3 Bd6 Bxd6 cxd6 cxd5 Nxd5 Nbd2 Bg6
  - +0.16: Nd2 Bd6 Bxd6 Qxd6 c4 Nf6 Be2 O-O Ngf3 c6
  - +0.10: c3 Bd6 Bxd6 Qxd6 c4 c6 Nf3 Nf6 Qb3 Nbd7
  - 0.00: Bd3 Bxd3 cxd3 c5 dxc5 Bxc5 Nf3 Nc6 O-O Nf6
- Fascia: 69824 partite; vince il Bianco 51.9%, patta 4.4%, vince il Nero 43.7%
- Mosse più giocate: Nf3 42.2%, Bd3 23.0%, c3 10.8%, c4 7.5%, Nc3 4.1%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in f3, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata della tua fascia in questa posizione, nel 42,2% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 27,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":42.19466086159487,"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":2,"percent":27.935593664092156,"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 33: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7

- FEN: `rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.19: c4 O-O Be2 b6 O-O Bb7 Nc3 d5 cxd5 Nxd5
  - 0.00: Be2 d5 b4 O-O O-O a5 c3 Nbd7 a4 Re8
  - 0.00: a3 O-O c4 c5 dxc5 Ne4 Qd5 Nf6
- Fascia: 33868 partite; vince il Bianco 43.8%, patta 4.4%, vince il Nero 51.8%
- Mosse più giocate: Bd3 35.7%, Nc3 11.6%, c4 9.7%, Bc4 9.4%, Be2 8.5%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Ora il cavallo in f6 non ha più libera la casa d5, controllata dal pedone in c4 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:c2c4]] si gioca nel 9,7% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero: compare nel 64,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che controlla la casa e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"f6","da":"c4","pezzo":"n"},"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [4] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [6] {"a":"c2c4","b":"f1e2","distacco":"piccolo","pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":9.672847525687965,"pos":"rnbqk2r/ppppppbp/5np1/8/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [8] {"level":2,"percent":64.42875902823376,"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 34: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.30: Bf5 c4 e6 Ngf3 Bd6 Bg5 O-O Be2 h6 Bh4
  - +0.31: Bg4 Be2 Bxe2 Nxe2 e6 O-O Bd6 c4 O-O Qc2
  - +0.39: a6 c4 Bf5 Ngf3 e6 Rc1 Bd6 Ne5 O-O Be2
  - +0.39: e6 Ngf3 Bd6 Bg3 O-O c4 b6 Rc1 Bb7 Bd3
  - +0.40: h6 Ngf3 e6 Bg3 Bd6 c4 O-O Rc1 Re8 Ne5
- Fascia: 12448 partite; vince il Bianco 53.5%, patta 4.4%, vince il Nero 42.1%
- Mosse più giocate: Bf5 39.5%, e6 27.3%, Bg4 14.2%, Ne4 4.0%, e5 3.5%
- Avversario: **Bf5** (39.5%, 4921 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in f5, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8g4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:c8f5]] compare nel 39,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c2c3]], la risposta più giocata del Bianco: compare nel 37,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a2a3]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"c8f5"} [4] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"c8g4","distacco":"minimo","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":39.53245501285347,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"level":2,"percent":37.73508866200967,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [9] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"a2a3"}
- Avversario: **e6** (27.3%, 3402 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi preferisce [[l:P:c8f5]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e7e6]] compare nel 27,3% delle partite di questa fascia [[f:5]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 45,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"c8f5"} [4] {"a":"c8f5","b":"e7e6","distacco":"minimo","pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":27.32969151670951,"pos":"r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -","type":"frequenza","uci":"e7e6"} [6] {"level":2,"percent":45.64789287120914,"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 35: 1. d4 d5 2. Bf4 Nc6 3. e3 Bf5 4. c4

- FEN: `r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.36: Nf6 Nc3 e6 a3 a6 Bg5 dxc4 Bxc4 h6 Bxf6
  - +0.48: e6 cxd5 exd5 Nc3 Nf6 Rc1 a6 Bd3 Bxd3 Qxd3
  - +0.55: dxc4 Nc3 e6 Bxc4 Bd6 Nge2 Nf6 Bg5 Be7 O-O
  - +1.06: e5 Bxe5 Nxe5 dxe5 Bb4+ Nc3 Bxc3+ bxc3 Ne7 Qb3
  - +1.24: a5 cxd5 Nb4 Nc3 Nf6 g4 Bxg4 f3 Bd7 e4
- Fascia: 11134 partite; vince il Bianco 56.3%, patta 3.6%, vince il Nero 40.1%
- Mosse più giocate: e6 35.2%, dxc4 26.3%, Nb4 19.1%, Nf6 14.0%, e5 1.2%
- Avversario: **e6** (35.2%, 3918 partite, solida)
  - Base (mossa): Il pedone in e6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in e6 difende il pedone in d5, che il pedone in c4 attacca [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e7e6]] compare nel 35,2% delle partite [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:b1c3]], che compare nel 32,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a3]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c4","casa":"d5","chi":"p","con":"p","da":"e6","pezzo":"p","stato":"attaccato"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"e7e6","distacco":"minimo","pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":35.18950961020298,"pos":"r2qkbnr/ppp1pppp/2n5/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":2,"percent":32.35086064607404,"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 36: 1. d4 d5 2. Bf4 Nc6 3. e3 e6 4. c4

- FEN: `r1bqkbnr/ppp2ppp/2n1p3/3p4/2PP1B2/4P3/PP3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.34: Nf6 Nc3 Bd6 Bxd6 Qxd6 c5 Qe7 Bb5 Bd7 Nf3
  - +0.41: Bd6 Bxd6 Qxd6 Nf3 Nf6 c5 Qe7 Bb5 Bd7 Nc3
  - +0.50: a6 Nf3 Nf6 Nc3 Bd6 Bg3 h6 Rc1 O-O a3
  - +0.51: Bb4+ Nd2 Bd6 Bxd6 Qxd6 Ngf3 Nf6 a3 O-O b4
  - +0.52: dxc4 Bxc4 Nf6 Nf3 Bd6 Bg3 Ne7 Nc3 Ned5 Qe2
- Fascia: 3549 partite; vince il Bianco 56.2%, patta 3.7%, vince il Nero 40.1%
- Mosse più giocate: Nf6 28.0%, Bb4+ 22.2%, dxc4 19.8%, Bd6 14.2%, g5 3.4%
- Fine della linea: copertura

## Posizione 37: 1. d4 d5 2. Bf4 Nf6 3. Nd2 Nc6 4. e3

- FEN: `r1bqkb1r/ppp1pppp/2n2n2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.30: Bf5 c4 e6 Ngf3 Bd6 Bg5 O-O Be2 h6 Bh4
  - +0.31: Bg4 Be2 Bxe2 Nxe2 e6 O-O Bd6 c4 O-O Qc2
  - +0.39: a6 c4 Bf5 Ngf3 e6 Rc1 Bd6 Ne5 O-O Be2
  - +0.39: e6 Ngf3 Bd6 Bg3 O-O c4 b6 Rc1 Bb7 Bd3
  - +0.40: h6 Ngf3 e6 Bg3 Bd6 c4 O-O Rc1 Re8 Ne5
- Fascia: 12448 partite; vince il Bianco 53.5%, patta 4.4%, vince il Nero 42.1%
- Mosse più giocate: Bf5 39.5%, e6 27.3%, Bg4 14.2%, Ne4 4.0%, e5 3.5%
- Fine della linea: copertura

## Posizione 38: 1. d4 d5 2. Bf4 Nf6 3. Nd2 e6 4. Ngf3

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - 0.00: c5 e3 Qb6 Rb1 cxd4 exd4 Bd7 c3 Bb5 h4
  - 0.00: Bd6 Bg5 c5 e4 Be7 exd5 Nxd5 Bxe7 Qxe7 Bc4
  - +0.11: Be7 e3 O-O Be2 Nh5 Be5 c5 dxc5 Nc6 Bd6
  - +0.12: a5 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5 e4 Ne7 Rc1
- Fascia: 3854 partite; vince il Bianco 52.9%, patta 4.3%, vince il Nero 42.8%
- Mosse più giocate: Bd6 27.1%, c5 18.0%, Nc6 16.5%, Bb4 13.8%, Be7 10.0%
- Fine della linea: copertura

## Posizione 39: 1. d4 d5 2. Bf4 Nf6 3. Nd2 Bf5 4. Ngf3

- FEN: `rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/5N2/PPPNPPPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.12: e6 e3 Nbd7 c4 Be7 Be2 O-O O-O c5 Nh4
  - +0.15: Nbd7 e3 e6 c4 Be7 Be2 O-O O-O c5 Nh4
  - +0.16: a5 c4 e6 e3 Nbd7 h3 c6 Qb3 Qc8 Bd3
  - +0.21: Nc6 e3 e6 c4 Bd6 Bg5 O-O Rc1 h6 Bh4
  - +0.23: h6 c4 e6 e3 Nbd7 Qb3 Qc8 Bd3 Bxd3 Qxd3
- Fascia: 2809 partite; vince il Bianco 49.9%, patta 4.1%, vince il Nero 46.0%
- Mosse più giocate: e6 51.2%, Nc6 29.3%, Nbd7 8.4%, h6 2.8%, c5 1.8%
- Fine della linea: copertura

## Posizione 40: 1. d4 d5 2. Bf4 Bf5 3. e3 e6 4. Nf3

- FEN: `rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.14: Nf6 c4 Bd6 Bxd6 cxd6 cxd5 Nxd5 Nbd2 Bg6 Bc4
  - +0.18: Bd6 Bxd6 cxd6 c4 Nf6 cxd5 Nxd5 Nbd2 Bg6 Bc4
  - +0.20: c6 Nbd2 Nd7 Be2 a5 c4 Ngf6 Nh4 Be4 O-O
  - +0.26: Nd7 c4 Ngf6 Qb3 dxc4 Bxc4 Nb6 Be2 a5 Qd1
  - +0.26: Nc6 a3 Bd6 Bg3 Nce7 c4 Nf6 Nc3 c6 Bxd6
- Fascia: 53473 partite; vince il Bianco 51.1%, patta 4.4%, vince il Nero 44.5%
- Mosse più giocate: Nf6 27.9%, Bd6 19.4%, Nc6 16.1%, c5 7.0%, Bb4+ 6.2%
- Fine della linea: copertura

## Posizione 41: 1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. c4

- FEN: `rnbqk2r/ppppppbp/5np1/8/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: d6 Nc3 O-O Be2 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.12: O-O Be2 d6 Nc3 e5 dxe5 dxe5 Nxe5 Qxd1+ Bxd1
  - +0.19: Na6 Nc3 O-O Be2 d6 O-O Bf5 Qb3 Qc8 Bd2
- Fascia: 12184 partite; vince il Bianco 45.3%, patta 4.4%, vince il Nero 50.3%
- Mosse più giocate: O-O 64.4%, d6 21.5%, d5 6.5%, c6 1.6%, e6 1.6%
- Fine della linea: copertura

## Posizione 42: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.30: a3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.30: c4 e6 a3 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8
  - +0.27: Ngf3 e6 c4 Bd6 Bg3 O-O a3 Ne7 Be2 b6
  - +0.25: Bb5 e6 c4 Bd6 Bg5 Be7 Ngf3 O-O Bxc6 bxc6
  - +0.24: Rc1 e6 c4 Bd6 Bxd6 Qxd6 a3 O-O Ngf3 a5
- Fascia: 7444 partite; vince il Bianco 51.1%, patta 4.2%, vince il Nero 44.8%
- Mosse più giocate: c3 37.7%, Ngf3 30.9%, c4 10.9%, Bb5 6.3%, Bd3 6.2%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Ora il cavallo in c6 non ha più libera la casa b4, controllata dal pedone in a3 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Ora il cavallo in c6 non ha più libera la casa b4, controllata dal pedone in a3 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite di questa fascia la mossa [[l:P:a2a3]] si gioca nel 2,9% dei casi [[f:5]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero (nel 70,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"a2a3"} [4] {"a":"a2a3","b":"c2c4","distacco":"minimo","pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":2.9285330467490596,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"frequenza","uci":"a2a3"} [6] {"level":2,"percent":70.33248081841433,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 43: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 e6

- FEN: `r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.34: Ngf3 Bd6 Bg3 O-O c4 b6 Be2 Ne7 O-O h6
  - +0.25: c3 Bd6 Ngf3 O-O Bd3 Qe7 Ne5 Nd7 Nxd7 Bxd7
  - +0.21: c4 Bd6 Bg3 e5 c5 Be7 Bb5 exd4 exd4 O-O
  - +0.13: Bb5 Bd6 Ngf3 O-O c3 Ne7 Bd3 c5 Bxd6 Qxd6
  - +0.12: Bg3 h5 Bh4 Be7 Ngf3 e5 Bb5 Nd7 Bxe7 Qxe7
- Fascia: 5078 partite; vince il Bianco 55.3%, patta 4.5%, vince il Nero 40.1%
- Mosse più giocate: Ngf3 45.6%, c3 27.1%, Bd3 13.2%, c4 5.0%, Bb5 4.5%
- La tua mossa: **Ngf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in d4, che il cavallo in c6 attacca [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in d4, che il cavallo in c6 attacca [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:g1f3]] compare nel 45,6% delle partite [[f:7]]. Aspettati [[l:Q:f8d6]]: è la risposta più giocata del Nero (nel 40,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4PN2/PPPN1PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c2c3","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":45.64789287120914,"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":40.8403809016448,"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4PN2/PPPN1PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4PN2/PPPN1PPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8d6"}

## Posizione 44: 1. d4 d5 2. Bf4 Nc6 3. e3 Bf5 4. c4 e6

- FEN: `r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.50: a3 h6 Nc3 Nf6 Nf3 dxc4 Bxc4 Bd6 Bg3 Ne7
  - +0.44: cxd5 exd5 Nc3 Nf6 Nf3 Bb4 Bd3 Bxc3+ bxc3 Bxd3
  - +0.44: Nc3 Nf6 a3 h6 Nf3 dxc4 Bxc4 Bd6 Bg3 O-O
  - +0.33: Nd2 Nf6 a3 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 O-O
  - 0.00: Qa4 dxc4 Nc3 Nf6 Nf3 Nd5 Ne5 Nxf4 exf4 Bb4
- Fascia: 4241 partite; vince il Bianco 54.5%, patta 3.6%, vince il Nero 41.9%
- Mosse più giocate: Nc3 32.4%, Qb3 15.4%, Nf3 14.9%, c5 13.2%, cxd5 12.4%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Il pedone in a3 controlla la casa b4: se il cavallo in c6 si mette lì, può essere preso [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone in a3 controlla la casa b4: se il cavallo in c6 si mette lì, può essere preso [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c4d5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a2a3]] compare nel 6,4% delle partite di questa fascia [[f:5]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:g8f6]], che compare nel 38,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d5c4]] [[f:7]], che prende il pedone in c4 [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"a3","pezzo":"n"},"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/P3P3/1P3PPP/RN1QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"migliore","uci":"a2a3"} [4] {"a":"a2a3","b":"c4d5","distacco":"minimo","pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":6.413581702428672,"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/4P3/PP3PPP/RN1QKBNR w KQkq -","type":"frequenza","uci":"a2a3"} [6] {"level":2,"percent":38.801261829652994,"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/P3P3/1P3PPP/RN1QKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/P3P3/1P3PPP/RN1QKBNR b KQkq -","type":"migliore","uci":"d5c4"} [8] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/P3P3/1P3PPP/RN1QKBNR b KQkq -","type":"effetto","uci":"d5c4"}

## Posizione 45: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3

- FEN: `r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - -0.11: e6 c4 dxc4 Bxc4 Bd6 Bg5 h6 Bh4 g5 Bg3
  - +0.14: a6 c4 e6 Ngf3 Bd6 Bg5 Be7 Rc1 h6 Bh4
  - +0.17: h6 c4 e6 Rc1 Bd6 Bxd6 Qxd6 Qb3 Nd8 Be2
  - +0.18: Nd7 Ngf3 e6 c4 Bd6 Bxd6 cxd6 cxd5 exd5 Be2
  - +0.20: a5 c4 e6 Qb3 Bd6 Bxd6 Qxd6 c5 Qd7 Qxb7
- Fascia: 391 partite; vince il Bianco 52.4%, patta 2.6%, vince il Nero 45.0%
- Mosse più giocate: e6 70.3%, Ne4 6.9%, a6 3.8%, g6 3.8%, h6 3.6%
- Avversario: **e6** (70.3%, 275 partite, solida)
  - Base (mossa): Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Da e6 il pedone protegge l'alfiere in f5, che prima era senza protezione [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Da e6 il pedone protegge l'alfiere in f5, che prima era senza protezione [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:a7a6]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:e7e6]] è la scelta più giocata della tua fascia in questa posizione, nel 70,3% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 46,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che sfida il pedone in d5 [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f5","chi":"","con":"p","da":"e6","pezzo":"b","stato":"scoperto"},"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"a7a6","distacco":"piccolo","pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":70.33248081841433,"pos":"r2qkb1r/ppp1pppp/2n2n2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":2,"percent":46.22356495468278,"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 46: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 e6 5. Ngf3

- FEN: `r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/4PN2/PPPN1PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.35: Bd6 c3 h6 Bd3 Nd7 Bxd6 cxd6 e4 dxe4 Nxe4
  - +0.41: h6 Rc1 Bd6 Bg3 O-O c4 Re8 Ne5 Ne4 Nxe4
  - +0.41: h6 Rc1 Bd6 Bg3 O-O c4 Re8 Ne5 Ne4 Nxe4
  - +0.43: Be7 Bg3 Nh5 Bd3 g6 a3 Nb8 Be5 f6 Bg3
  - +0.43: Be7 Bg3 Nh5 Bd3 g6 a3 Nb8 Be5 f6 Bg3
- Fascia: 15017 partite; vince il Bianco 56.9%, patta 4.0%, vince il Nero 39.1%
- Mosse più giocate: Bd6 40.8%, Bb4 28.8%, Be7 8.4%, Ne4 5.0%, h6 3.8%
- Fine della linea: copertura

## Posizione 47: 1. d4 d5 2. Bf4 Nc6 3. e3 Bf5 4. c4 e6 5. a3

- FEN: `r2qkbnr/ppp2ppp/2n1p3/3p1b2/2PP1B2/P3P3/1P3PPP/RN1QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.33: dxc4 Bxc4 Bd6 Bg3 h5 Nf3 h4 Bxd6 cxd6 h3
  - +0.38: Bd6 Bxd6 Qxd6 Nf3 a6 Nbd2 Nf6 Rc1 O-O b4
  - +0.39: Nf6 Nc3 h6 Nf3 Bd6 Bxd6 cxd6 cxd5 Nxd5 Nxd5
  - +0.39: Be7 Nc3 Nf6 Rc1 O-O Nf3 Rc8 cxd5 Nxd5 Nxd5
  - +0.42: h6 cxd5 exd5 Nc3 Nf6 Nf3 Bd6 Be5 Be6 Bxd6
- Fascia: 634 partite; vince il Bianco 57.4%, patta 3.9%, vince il Nero 38.6%
- Mosse più giocate: Nf6 38.8%, dxc4 20.8%, Bd6 20.8%, a6 2.2%, Nge7 2.2%
- Fine della linea: copertura

## Posizione 48: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6

- FEN: `r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.39: c4 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 Rc8 Ng3 Bg6
  - +0.35: Ngf3 Bd6 Bg3 Ne7 c4 c6 Be2 Ne4 Bxd6 Qxd6
  - +0.16: Bd3 Bxd3 cxd3 Bd6 Bg3 O-O Rc1 Ne7 Ngf3 h6
  - +0.13: Bg3 h5 Bh4 Ne7 c4 Ng6 Bxf6 Qxf6 Qb3 O-O-O
  - +0.05: Ne2 Bd6 c4 e5 dxe5 Bxe5 Nf3 Bxf4 Nxf4 d4
- Fascia: 331 partite; vince il Bianco 54.1%, patta 2.7%, vince il Nero 43.2%
- Mosse più giocate: Ngf3 46.2%, c4 20.2%, Bb5 8.8%, h3 6.9%, c3 6.0%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il pedone in c4 sfida il pedone avversario in d5, al centro [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:c2c4]] compare nel 20,2% delle partite di questa fascia [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:f8d6]]: la trovi nel 49,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d5c4]] [[f:8]], che prende il pedone in c4 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d5","da":"c4"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"g1f3","distacco":"minimo","pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":20.241691842900302,"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/3P1B2/P3P3/1PPN1PPP/R2QKBNR w KQkq -","type":"frequenza","uci":"c2c4"} [7] {"level":2,"percent":49.166666666666664,"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"d5c4"} [9] {"kind":"cattura","params":{"casa":"c4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"d5c4"}

## Posizione 49: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6 6. c4

- FEN: `r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.27: dxc4 Ngf3 Na5 Ne5 Bd6 Bxc4 Bxe5 Bxe5 Nxc4 Qa4+
  - +0.32: Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 O-O Nc3 Be4 Qb3
  - +0.42: h6 Rc1 Bd6 Bxd6 cxd6 cxd5 exd5 Ne2 O-O Nc3
  - +0.45: Be7 Ngf3 O-O Be2 a5 O-O Bd6 Bg5 h6 Bh4
  - +0.46: a6 Ngf3 Bd6 Bg3 O-O Be2 h6 Bh4 a5 Rc1
- Fascia: 120 partite; vince il Bianco 70.0%, patta 1.7%, vince il Nero 28.3%
- Mosse più giocate: Bd6 49.2%, dxc4 25.0%, Be7 9.2%, Ne4 4.2%, a6 3.3%
- Avversario: **Bd6** (49.2%, 59 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in d6, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in d6, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:d5c4]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:f8d6]] compare nel 49,2% delle partite [[f:7]]. Aspettati [[l:Q:f4d6]]: è la risposta più giocata del Bianco (nel 39% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"d5c4"} [6] {"a":"d5c4","b":"f8d6","distacco":"minimo","pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":49.166666666666664,"pos":"r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"level":2,"percent":38.983050847457626,"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f4d6"} [9] {"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"f4d6"}

## Posizione 50: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6 6. c4 Bd6

- FEN: `r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.31: Bxd6 Qxd6 c5 Qe7 Bb5 O-O Ngf3 Nd8 O-O c6
  - +0.23: Bg5 h6
  - +0.10: cxd5 exd5 Bxd6 Qxd6 Rc1 O-O Qb3 Ne7 Ngf3 c6
  - +0.09: Ne2 Bd3 Bg5 dxc4 Nc3 Bxf1 Rxf1 O-O Nxc4 Rb8
  - +0.08: Bg3 Bxg3 hxg3 e5 dxe5 Nxe5 Ngf3 Nxc4 Nxc4 dxc4
- Fascia: 59 partite; vince il Bianco 67.8%, patta 3.4%, vince il Nero 28.8%
- Mosse più giocate: Bxd6 39.0%, Bg3 37.3%, Bg5 10.2%, c5 6.8%, cxd5 3.4%
- La tua mossa: **Bxd6** (regola: migliore)
  - Base (mossa): Il Bianco prende in d6 un alfiere con un suo alfiere, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Bianco prende in d6 un alfiere con un suo alfiere, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f4g5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:f4d6]] compare nel 39% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:d8d6]] [[f:6]], che prende l'alfiere in d6 senza che si possa riprendere [[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d6","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"effetto","uci":"f4d6"} [2] {"pos":"r2qk2r/ppp2ppp/2nBpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","type":"migliore","uci":"f4d6"} [4] {"a":"f4d6","b":"f4g5","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":38.983050847457626,"pos":"r2qk2r/ppp2ppp/2nbpn2/3p1b2/2PP1B2/P3P3/1P1N1PPP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"f4d6"} [6] {"pos":"r2qk2r/ppp2ppp/2nBpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"migliore","uci":"d8d6"} [7] {"kind":"cattura","params":{"casa":"d6","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"r2qk2r/ppp2ppp/2nBpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR b KQkq -","type":"effetto","uci":"d8d6"}

## Posizione 51: 1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nd2 Bf5 5. a3 e6 6. c4 Bd6 7. Bxd6

- FEN: `r2qk2r/ppp2ppp/2nBpn2/3p1b2/2PP4/P3P3/1P1N1PPP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.25: Qxd6 c5 Qe7 Bb5 O-O Bxc6 bxc6 Ngf3 Rfb8 b4
  - +0.39: cxd6 cxd5 exd5 Ne2 O-O Nc3 Be4 Qb3 Na5 Qb4
  - +3.07: Bg4 f3 cxd6 fxg4 h6 cxd5 Nxd5 Qf3 O-O Bd3
  - +3.44: Nxd4 Bxc7 Qxc7 exd4 O-O-O Ngf3 g5 Rc1 Kb8 Be2
  - +3.74: dxc4 Bg3 b5 Rc1 O-O Ngf3 Ne4 Be2 Nxd2 Qxd2
- Fascia: 23 partite; vince il Bianco 60.9%, patta 0.0%, vince il Nero 39.1%
- Mosse più giocate: Qxd6 87.0%, cxd6 13.0%
- Fine della linea: dati-insufficienti
